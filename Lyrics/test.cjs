'use strict';
(async()=>{
  const address='http://127.0.0.1:11440';
  const failed=s=>{console.error(s);process.exitCode=1};
  try{
    const health=await fetch(address+'/',{signal:AbortSignal.timeout(2500),redirect:'error'});
    if((await health.json()).app!=='Netease-TW')return failed('11440 連接埠已被其他程式使用。');
  }catch{return failed('未連上本機服務。請先開啟 Start.cmd，保留視窗後再測試。')}
  console.log('本機服務正常。測試 I Love You So / The Walters…');
  try {
    const req=await fetch(address+'/lyrics',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({title:'I Love You So',artist:'The Walters',duration:160000}),
      signal:AbortSignal.timeout(24000),redirect:'error'});
    const d=await req.json();
    const n=d?.rows?.filter(r=>r.zh).length;
    if(n)console.log('成功取得 '+n+' 行繁體譯文。請打開 Spotify 的 Spicy Lyrics 播放這首歌。');
    else if(d.status==='no-match'||d.status==='no-translation')failed('網易雲目前沒有相符的譯文。可換一首歌測試。');
    else failed('已連上本機，但未能取得網易雲回應。請檢查網路後重試。');
  }catch{failed('查詢未完成。請確認 Start.cmd 仍在執行，再試一次。')}
})();
