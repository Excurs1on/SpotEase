'use strict';
// Only the bundled version and the exact v1.0 client are eligible for automatic upgrade.
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const {execFileSync}=require('node:child_process');
const file='netease-tw.js', legacy='50d654853727b492049f5ae2413ed2533f171d3c95e9701109ce61d4a64900c5';
function oldVersion(bytes){
  return createHash('sha256').update(bytes.toString('utf8').replace(/\r\n/g,'\n')).digest('hex')===legacy;
}
function install(profile,cli){
  const config=path.join(profile,'config-xpui.ini');
  const extensions=path.join(profile,'Extensions');
  const target=path.join(extensions,file);
  const client=fs.readFileSync(path.join(__dirname,file));
  const isEnabled=()=>fs.readFileSync(config,'utf8').split(/\r?\n/).some(line=>
    /^\s*extensions\s*=/i.test(line) && line.slice(line.indexOf('=')+1).split('|').some(s=>s.trim().toLowerCase()===file));
  const enabled=isEnabled();
  const old=fs.existsSync(target)?fs.readFileSync(target):null;
  const different=!old?.equals(client);
  if(old && different){
    if(!oldVersion(old))throw Error('這份 netease-tw.js 與 1.0 原版不同，已保留你的檔案。');
    const backupDir=path.join(profile,'NeteaseTWBackup');
    fs.mkdirSync(backupDir,{recursive:true});
    const backup=path.join(backupDir,'netease-tw-1.0.js.bak');
    if(!fs.existsSync(backup))fs.writeFileSync(backup,old,{flag:'wx'});
    if(!fs.readFileSync(backup).equals(old))throw Error('已有不同的備份，已停止升級。');
    console.log('已備份原版 1.0。');
  }
  fs.mkdirSync(extensions,{recursive:true});
  let written=false,added=false;
  try{
    if(different){
      if(old && !fs.readFileSync(target).equals(old))throw Error('原檔剛被修改，已暫停。');
      fs.writeFileSync(target,client,{flag:old?'w':'wx'});
      written=true;
      if(!fs.readFileSync(target).equals(client))throw Error('寫入未完成。');
    }
    if(!enabled){
      cli('config','extensions',file);
      added=true;
      if(!isEnabled())throw Error('請確認 Spicetify 使用預設設定目錄。');
    }
    console.log('正在套用 1.1，Spotify 可能重新啟動。');
    cli('apply');
  }catch(error){
    if(written && fs.existsSync(target) && fs.readFileSync(target).equals(client)){
      if(old)fs.writeFileSync(target,old);
      else fs.unlinkSync(target);
    }
    if(added)try{cli('config','extensions',file+'-')}catch{console.error('請檢查 Spicetify 的 extensions 設定。')}
    if(old && written && enabled)try{cli('apply')}catch{console.error('原檔已還原。排除錯誤後請重新執行 spicetify apply。')}
    throw error;
  }
}
async function running(){
  try{
    const resp=await fetch('http://127.0.0.1:11440/',{redirect:'error',signal:AbortSignal.timeout(1400)});
    return (await resp.json()).app==='Netease-TW';
  }catch{return false}
}
module.exports={install,running};
if(require.main===module){
  (async()=>{
    if(Number(process.versions.node.split('.')[0])<18)throw Error('請使用 Node.js 18 或以上版本。');
    require('./server.cjs');
    const cli=(...args)=>execFileSync('spicetify.exe',args,{stdio:'inherit',windowsHide:true});
    install(path.join(process.env.APPDATA,'spicetify'),cli);
    console.log('網易雲繁體歌詞 1.1 已安裝。');
    if(await running()){
      console.log('已沿用正在執行的本機服務。保留原本的服務視窗即可。');
      process.exitCode=10;
    }
  })().catch(e=>{console.error(e.message);process.exitCode=1});
}
