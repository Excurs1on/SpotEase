'use strict';
// Orbit 3.0, Windows, standard Spicetify config. Only change our own extension.
const fs=require('node:fs'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const {createHash,randomUUID}=require('node:crypto');
const name='orbit.js';
const known=new Set(["aac64540bb10ba30bb6dd1b91b388f829d71736cd8d3eb1b5855977cb76f933e","0bc3dd17acea2a46af19b43e38e659246a84d76476a042d242a2d44d578a99e6", "21f09782be92aa55c8f71d8a0b5551b6b6e664b9ed9e8adef13499ad36322787", "bf2c8b6d959f4e7d48c0960938dac488777eb28a4dd80e2f449a28098650cb67", "d346e4f6e267ec051caf63cb46b262245911bbc4cf9169a8aa7910a4759d5fe9", "dd9d5f3b47047b8159fefea3c91061fdaf8844324d94130b68fe150f37d343f6", "1ea615b5c8787717b5c676b0f71b50e58fe2efbc52195a5594ebf33295faeeb4"]);
const isOld=bytes=>bytes&&known.has(createHash('sha256').update(bytes).digest('hex'));
function readFile(file){
 let stat;
 try{stat=fs.lstatSync(file)}catch(e){if(e.code==='ENOENT')return null;throw e}
 if(!stat.isFile()||stat.isSymbolicLink())throw Error('目标不是普通文件，已停止。');
 return fs.readFileSync(file);
}
const same=(a,b)=>a===b||(a!==null&&b!==null&&a.equals(b));
function swap(file,old,data){
 if(same(old,data))return;
 if(!same(readFile(file),old))throw Error('文件已更改，已保留现有内容。');
 if(data===null){fs.unlinkSync(file);return}
 const temp=file+'.'+randomUUID()+'.tmp';
 fs.writeFileSync(temp,data,{flag:'wx'});
 try{
  if(!same(readFile(temp),data)||!same(readFile(file),old))throw Error('文件验证失败。');
  if(old===null)fs.copyFileSync(temp,file,fs.constants.COPYFILE_EXCL);
  else fs.renameSync(temp,file);
 }finally{if(fs.existsSync(temp))fs.unlinkSync(temp)}
}
function setup(dir,mode,cli){
 if(!['install','restore','remove'].includes(mode))throw Error('Unknown command.');
 const config=path.join(dir,'config-xpui.ini');
 const folder=path.join(dir,'Extensions'),target=path.join(folder,name);
 const backup=path.join(dir,'OrbitBackup','before-studio.js.bak');
 if(!fs.existsSync(config))throw Error('找不到默认 Spicetify 配置，请检查路径。');
 function enabled(){
  return fs.readFileSync(config,'utf8').split(/\r?\n/).some(line=>
   /^\s*extensions\s*=/i.test(line)&&line.slice(line.indexOf('=')+1).split('|').some(item=>item.trim().toLowerCase()===name));
 }
 function enable(state){
  cli('config','extensions',state?name:name+'-');
  if(enabled()!==state)throw Error('设置没有生效，请检查 Spicetify 配置路径。');
 }
 const old=readFile(target),fresh=fs.readFileSync(path.join(__dirname,name));
 const was=enabled(),want=mode!=='remove';
 if(old&&!old.equals(fresh)&&!isOld(old))throw Error('发现不同的同名文件，未覆盖或删除。请确认文件来源。');
 if(mode==='remove'&&old&&!old.equals(fresh))throw Error('请用当前已安装版本的移除工具。');
 if(mode==='remove'&&!old&&!was){console.log('Orbit 已移除。');return}
 if(mode==='install'&&isOld(old)){
  fs.mkdirSync(path.dirname(backup),{recursive:true});
  const stored=readFile(backup);
  if(stored&&!same(stored,old))throw Error('已有不同的旧版备份，已保留原文件。');
  swap(backup,stored,old);
  if(!isOld(readFile(backup)))throw Error('备份失败，升级已停止。');
  console.log('已备份旧版 Orbit。');
 }
 const desired=mode==='restore'?readFile(backup):fresh;
 if(mode==='restore'&&!isOld(desired))throw Error('找不到有效的旧版 Orbit 备份。仅从原版 Orbit 升级后可恢复。');
 if(want)fs.mkdirSync(folder,{recursive:true});
 let fileChanged=false,applyStarted=false;
 try{
  if(want&&!same(old,desired)){swap(target,old,desired);fileChanged=true}
  if(was!==want)enable(want);
  console.log('正在应用设置，Spotify 可能重启。');
  applyStarted=true;cli('apply');
  if(!want&&old)swap(target,old,null);
 }catch(e){
  try{
   if(fileChanged)swap(target,desired,old);
   if(was!==want&&enabled()!==was)enable(was);
   if(applyStarted)cli('apply');
  }catch(err){console.error('未能完整恢复或重新应用设置，请检查上方消息。',err.message)}
  throw e;
 }
 console.log(({install:'已安装 Orbit 3.0。',restore:'已还原旧版 Orbit。',remove:'已移除 Orbit。'})[mode]+' 可以关闭窗口。');
}
module.exports=setup;
if(require.main===module){
 try{setup(path.join(process.env.APPDATA,'spicetify'),process.argv[2],(...args)=>execFileSync('spicetify.exe',args,{stdio:'inherit',windowsHide:true}))}
 catch(e){console.error(e.message);process.exitCode=1}
}
