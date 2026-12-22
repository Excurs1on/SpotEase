'use strict';
const fs=require('node:fs'),path=require('node:path'),{execFileSync,spawnSync}=require('node:child_process');
function install(dir,choice,run,service){
 const picked=choice==='1'?'2345':choice;
 if(!/^[2-5]+$/.test(picked))throw Error('请输入 1 或模块编号 2–5。');
 const cli=(...args)=>{if(args[0]!=='apply')run(...args)};
 const errors=[];
 for(const [n,folder] of Object.entries({2:'Signature',3:'Duo',4:'Orbit',5:'Lyrics'})){
  if(!picked.includes(n))continue;
  try{
   const m=require('./'+folder+'/setup.cjs');
   if(n==='5')m.install(dir,cli);else m(dir,'install',cli);
  }catch(e){errors.push(folder+' · '+e.message);break}
 }
 try{run('apply')}catch(e){errors.push('应用失败，检查 Spotify 状态后重新运行安装。'+e.message)}
 if(!errors.length&&picked.includes('5'))service();
 if(errors.length)throw Error(errors.join('\n')+'\n已完成的模块会保留。');
}
module.exports=install;
if(require.main===module){
 const rl=require('node:readline').createInterface({input:process.stdin,output:process.stdout});
 console.log('\n  SpotEase  /  WINDOWS     1.0 beta\n\n  1   全部安装（2–5）\n  2   个性签名    Alt + Shift + S\n  3   Duo 双城时钟、音量、队列与氛围光\n  4   Orbit 每日推荐与歌单管理（自动私人歌单）\n  5   网易云繁体歌词 + 登录时启动后台服务（需 Spicy Lyrics）\n  0   退出\n\n可连写，例如 23。安装会重新加载 Spotify。只改签名选 2。');
 rl.question('请选择 > ',ans=>{
 rl.close();ans=ans.trim();if(!ans||ans==='0')return;
 try{
 if(+process.versions.node.split('.')[0]<18)throw Error('需要 Node.js 18+');
 const dir=path.join(process.env.APPDATA,'spicetify');
 fs.accessSync(path.join(dir,'config-xpui.ini'));
 const run=(...args)=>execFileSync('spicetify.exe',args,{stdio:'inherit'});
 run('-v');
 install(dir,ans,run,()=>{
  const cwd=path.join(__dirname,'Background');
  const r=spawnSync(process.execPath,['control.cjs','install'],{cwd,stdio:'inherit'});
  if(r.status!==0)throw Error('后台服务未启用。关闭旧歌词 CMD 后运行 Background/Install.cmd。');
 });
 console.log('所选模块已应用。签名设置按 Alt + Shift + S。');
 }catch(e){console.error(e.message);process.exitCode=1}
 });
}
