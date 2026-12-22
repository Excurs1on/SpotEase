'use strict';
// Explicit, per-user install. Does not modify Spicetify, Spotify, the registry or machine settings.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {execFileSync}=require('node:child_process');
const APP='NetEase-TW-Auto',HOST='127.0.0.1',PORT=11440;
const files=['Service/server.cjs','Service/background.cjs','Service/login.js',
 'Service/opencc/cn2t.js','Service/opencc/LICENSE','Service/opencc/Apache-2.0.txt',
 'Service/opencc/THIRD_PARTY_LICENSES.md','control.cjs','shortcut.js','Install.cmd',
 'Start.cmd','Status.cmd','Stop.cmd','Disable.cmd','README.txt'];
const valid=/^tw-[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/;
const delay=n=>new Promise(r=>setTimeout(r,n));
function identify(d){
 if(d?.app!=='Netease-TW'||d?.version!==1)return {kind:'occupied'};
 if(!d.background)return {kind:'legacy'};
 if(typeof d.background!=='string'||!valid.test(d.background))return {kind:'occupied'};
 return {kind:'ours',id:d.background};
}
function probe(){
 return new Promise(resolve=>{
  let done=false,req;
  function finish(value){if(done)return;done=true;clearTimeout(guard);resolve(value);req?.destroy()}
  const guard=setTimeout(()=>finish({kind:'occupied'}),1600);
  req=http.get({hostname:HOST,port:PORT,path:'/',agent:false},res=>{
   if(res.statusCode!==200)return finish({kind:'occupied'});
   let body='';res.setEncoding('utf8');
   res.on('data',chunk=>{body+=chunk;if(body.length>2048)finish({kind:'occupied'})});
   res.on('end',()=>{try{finish(identify(JSON.parse(body)))}catch{finish({kind:'occupied'})}});
   res.on('error',()=>finish({kind:'occupied'}));
  });
  req.on('error',e=>finish({kind:e.code==='ECONNREFUSED'?'off':'occupied'}));
 });
}
function isFile(p){
 let s;try{s=fs.lstatSync(p)}catch(e){if(e.code==='ENOENT')return false;throw e}
 if(!s.isFile()||s.isSymbolicLink())throw Error('偵測到非一般檔案，已停止。');
 return true;
}
function deploy(from,to){
 for(const dir of [to,path.join(to,'Service'),path.join(to,'Service','opencc')]){
  if(fs.existsSync(dir)){
   const st=fs.lstatSync(dir);
   if(!st.isDirectory()||st.isSymbolicLink())throw Error('目標資料夾有衝突，已停止。');
  }
 }
 const todo=[];
 for(const name of files){
  const src=path.join(from,name),dst=path.join(to,name);
  if(!isFile(src))throw Error('缺少 '+name+'。請完整解壓縮後再試。');
  if(!isFile(dst))todo.push([src,dst]);
  else if(!fs.readFileSync(src).equals(fs.readFileSync(dst)))throw Error('目標有不同的同名檔案，未覆寫。請確認 '+dst);
 }
 fs.mkdirSync(path.join(to,'Service','opencc'),{recursive:true});
 for(const [src,dst] of todo){
  fs.copyFileSync(src,dst,fs.constants.COPYFILE_EXCL);
  if(!fs.readFileSync(src).equals(fs.readFileSync(dst)))throw Error('無法驗證 '+dst);
 }
}
function windows(root){
 const folder=path.join(root,'Service');
 const bin=path.join(process.env.SystemRoot,'System32');
 const host=(file,args)=>{
  if(process.platform!=='win32')throw Error('請在 Windows 執行。');
  const stdio=file==='wscript.exe'?'ignore':['ignore','pipe','pipe'];
  const result=execFileSync(path.join(bin,file),args,{timeout:12000,windowsHide:true,encoding:'utf8',stdio});
  return (result||'').trim();
 };
 return {
  shortcut(action){
   let state;
   try{state=host('cscript.exe',['//nologo',path.join(__dirname,'shortcut.js'),action,folder,process.execPath])}
   catch{throw Error('無法讀取或管理登入啟動捷徑。請確認 Windows Script Host 可用。')}
   if(!['ON','ABSENT','STALE','CONFLICT'].includes(state))throw Error('未能確認啟動捷徑的狀態。');
   return state;
  },
  launch(){
   for(const name of ['server.cjs','background.cjs','login.js','opencc/cn2t.js']){
    if(!isFile(path.join(folder,name)))throw Error('尚未安裝或缺少檔案，請執行 Install.cmd。');
   }
   if(/[%"]/.test(folder+process.execPath)||path.basename(process.execPath).toLowerCase()!=='node.exe')
    throw Error('請使用標準的 Node.js 安裝路徑，資料夾名稱請避免百分號。');
   try{host('wscript.exe',[path.join(folder,'login.js'),process.execPath])}
   catch{throw Error('無法啟動背景服務。請確認已正確安裝 Node.js，且 Windows Script Host 可用。')}
  }
 };
}
function controller(root,win,source=__dirname){
 const folder=path.join(root,'Service');
 function checkState(s){
  if(s.kind==='occupied')throw Error('本機 11440 連接埠已被其他程式占用或未回應，未停止任何程式。');
  if(s.kind==='legacy'){
   const e=Error('原版網易雲歌詞視窗仍在執行。請先關閉舊視窗，再回到這裡按任意鍵。');
   e.code='OLD';throw e;
  }
 }
 async function stop(s){
  if(s.kind!=='ours')return;
  if(!valid.test(s.id)||!fs.existsSync(folder))throw Error('未能確認背景服務的位置，未執行停止。');
  const signal=path.join(folder,s.id+'.stop');
  if(!isFile(signal))fs.writeFileSync(signal,'stop',{flag:'wx'});
  for(let i=0;i<24;i++){
   await delay(140);const now=await probe();
   if(now.kind==='off'){
    try{if(isFile(signal))fs.unlinkSync(signal)}catch{}
    return;
   }
   if(now.kind==='ours'&&now.id!==s.id)throw Error('偵測到新的歌詞服務，已保留。');
  }
  throw Error('等待背景服務停止逾時，請執行 Status.cmd 檢查。');
 }
 async function start(s){
  checkState(s);
  if(s.kind==='ours')return s;
  win.launch();
  for(let i=0;i<43;i++){
   await delay(220);
   const result=await probe();
   if(result.kind==='ours')return result;
   if(result.kind!=='off')checkState(result);
  }
  throw Error('未收到本機背景服務的回應。請檢查 Node.js 和 11440 連接埠。');
 }
 return async function main(action){
  const s=await probe();
  if(action==='status'){
   console.log('網易雲繁體歌詞  |  127.0.0.1:11440');
   console.log('服務狀態  '+({ours:'背景版運行中',legacy:'原版 CMD 運行中',off:'已停止',occupied:'其他程式占用或未回應'})[s.kind]);
   console.log('登入啟動捷徑  '+({ON:'已設定',ABSENT:'未設定',CONFLICT:'有同名捷徑，未修改',STALE:'Node.js 路徑變動，請重新執行 Install.cmd'})[win.shortcut('status')]);
   console.log('本機狀態檢查不會向網易雲發送請求。');return;
  }
  if(action==='disable'||action==='stop'){
   if(action==='disable'){
    if(win.shortcut('disable')!=='ABSENT')throw Error('同名捷徑有衝突，未刪除。');
    console.log('已取消登入自動啟動。');
   }
   if(s.kind==='ours'){await stop(s);console.log('背景歌詞服務已停止。')}
   else console.log(s.kind==='legacy'?'原版 CMD 仍在運行，請手動關閉舊視窗。':'背景版沒有運行，未終止其他程式。');
   if(action==='stop')console.log('登入啟動設定未變更。');
   return;
  }
  if(!['install','start'].includes(action))throw Error('無效操作。');
  checkState(s);
  if(action==='start'){await start(s);console.log('背景版運行中。登入啟動設定未變更。');return}
  const initial=win.shortcut('status');
  if(initial==='CONFLICT')throw Error('已有其他同名登入捷徑，已停止，未覆寫。');
  deploy(source,root);
  const running=await start(s);
  try{
   if(win.shortcut('enable')!=='ON'||win.shortcut('status')!=='ON')throw Error('無法確認登入捷徑。');
   const after=await probe();
   if(after.kind!=='ours'||after.id!==running.id)throw Error('未能確認本機服務狀態。');
  }catch(e){
   if(initial==='ABSENT')try{win.shortcut('disable')}catch{console.error('請檢查啟動資料夾的 NetEase TW Lyrics 捷徑。')}
   if(s.kind==='off')try{await stop(running)}catch{console.error('請用 Status.cmd 確認服務狀態。')}
   throw e;
  }
  console.log('已啟用登入自動啟動，背景歌詞服務運行中。');
  console.log('本機服務  http://127.0.0.1:11440/');console.log('管理工具  '+root);
  console.log('現在可以關閉這個視窗。');
 };
}
module.exports={controller,probe,deploy,identify,windows,files};
if(require.main===module){
 (async()=>{
  if(process.platform!=='win32'||Number(process.versions.node.split('.')[0])<18)throw Error('需要 Windows 和 Node.js 18 以上版本。');
  if(!process.env.LOCALAPPDATA||!process.env.SystemRoot)throw Error('無法確認使用者的 Windows 目錄。');
  const root=path.join(process.env.LOCALAPPDATA,APP);
  await controller(root,windows(root))(process.argv[2]);
 })().catch(e=>{console.error(e.message);process.exitCode=e.code==='OLD'?10:1});
}
