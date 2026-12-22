'use strict';
// XLG Duo 2.0, Windows, standard Spicetify config. Only change our own extension.
const fs=require('node:fs'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const {createHash,randomUUID}=require('node:crypto');
const name='xlg-duo.js';
const originalV1='88b4a16442ee2da2f6651bc4d556c48947e49901dbe96eae9126bf5561c9a10c';
const isV1=bytes=>bytes&&createHash('sha256').update(bytes).digest('hex')===originalV1;
function readFile(file){
 let stat;
 try{stat=fs.lstatSync(file)}catch(e){if(e.code==='ENOENT')return null;throw e}
 if(!stat.isFile()||stat.isSymbolicLink())throw Error('目標並非一般檔案，已停止。');
 return fs.readFileSync(file);
}
const same=(a,b)=>a===b||(a!==null&&b!==null&&a.equals(b));
function swap(file,old,data){
 if(same(old,data))return;
 if(!same(readFile(file),old))throw Error('檔案已變更，已停止以保留現有內容。');
 if(data===null){fs.unlinkSync(file);return}
 const temp=file+'.'+randomUUID()+'.tmp';
 fs.writeFileSync(temp,data,{flag:'wx'});
 try{
  if(!same(readFile(temp),data)||!same(readFile(file),old))throw Error('檔案驗證失敗。');
  if(old===null)fs.copyFileSync(temp,file,fs.constants.COPYFILE_EXCL);
  else fs.renameSync(temp,file);
 }finally{if(fs.existsSync(temp))fs.unlinkSync(temp)}
}
function setup(dir,mode,cli){
 if(!['install','restore','remove'].includes(mode))throw Error('Unknown command.');
 const config=path.join(dir,'config-xpui.ini');
 const folder=path.join(dir,'Extensions'),target=path.join(folder,name);
 const backup=path.join(dir,'XLG-Duo-backup','xlg-duo-v1.js.bak');
 if(!fs.existsSync(config))throw Error('找不到預設的 Spicetify 設定，請確認路徑。');
 function enabled(){
  return fs.readFileSync(config,'utf8').split(/\r?\n/).some(line=>
   /^\s*extensions\s*=/i.test(line)&&line.slice(line.indexOf('=')+1).split('|').some(item=>item.trim().toLowerCase()===name));
 }
 function enable(state){
  cli('config','extensions',state?name:name+'-');
  if(enabled()!==state)throw Error('設定沒有生效，請檢查 Spicetify 設定路徑。');
 }
 const old=readFile(target),fresh=fs.readFileSync(path.join(__dirname,name));
 const was=enabled(),want=mode!=='remove';
 if(old&&!old.equals(fresh)&&!isV1(old))throw Error('偵測到不同的同名檔案，未覆蓋或刪除。請先確認檔案來源。');
 if(mode==='remove'&&!old&&!was){console.log('XLG Duo 已移除。');return}
 if(mode==='install'&&isV1(old)){
  fs.mkdirSync(path.dirname(backup),{recursive:true});
  const stored=readFile(backup);
  if(stored&&!same(stored,old))throw Error('舊版備份的內容不同，已保留原檔並停止。');
  swap(backup,stored,old);
  if(!isV1(readFile(backup)))throw Error('備份失敗，停止升級。');
  console.log('已備份 XLG Duo 1.0。');
 }
 const desired=mode==='restore'?readFile(backup):fresh;
 if(mode==='restore'&&!isV1(desired))throw Error('找不到有效的 XLG Duo 1.0 備份。只有從原版 1.0 升級後才可還原。');
 if(want)fs.mkdirSync(folder,{recursive:true});
 let fileChanged=false,applyStarted=false;
 try{
  if(want&&!same(old,desired)){swap(target,old,desired);fileChanged=true}
  if(was!==want)enable(want);
  console.log('正在套用設定，Spotify 可能重新啟動。');
  applyStarted=true;cli('apply');
  if(!want&&old)swap(target,old,null);
 }catch(e){
  try{
   if(fileChanged)swap(target,desired,old);
   if(was!==want&&enabled()!==was)enable(was);
   if(applyStarted)cli('apply');
  }catch(err){console.error('無法完整還原或重新套用，請檢查上方訊息。',err.message)}
  throw e;
 }
 console.log(({install:'已安裝 XLG Duo 2.0。',restore:'已還原 XLG Duo 1.0。',remove:'已移除 XLG Duo。'})[mode]+' 可關閉此視窗。');
}
module.exports=setup;
if(require.main===module){
 try{setup(path.join(process.env.APPDATA,'spicetify'),process.argv[2],(...args)=>execFileSync('spicetify.exe',args,{stdio:'inherit',windowsHide:true}))}
 catch(e){console.error(e.message);process.exitCode=1}
}
