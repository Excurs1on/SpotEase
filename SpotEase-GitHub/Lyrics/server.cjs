'use strict';
// Local, read-only lyric lookup. No account, Spotify token, cookies or arbitrary URLs.
const http = require('node:http');
const https = require('node:https');
const tw = require('./opencc/cn2t.js').Converter({from:'cn',to:'tw'});
const PORT=11440, HOST='127.0.0.1', ORIGIN='https://xpui.app.spotify.com';
const trim = s => String(s||'').normalize('NFKC').replace(/[\u200B-\u200F\uFEFF]/gu,'').trim();
const baseTitle = s => trim(s).replace(/[\[(]\s*(?:feat\.?|featuring|ft\.?|with)\s+[^\])]*[\])]/gi,' ')
  .replace(/\s+(?:feat\.?|featuring|ft\.?)\s+.*$/i,'').replace(/\s+/g,' ').trim();
const norm = s => trim(s).toLowerCase().replace(/&/g,'and').replace(/[^\p{L}\p{N}]/gu,'');
function parseLRC(str) {
  const rows = [];
  if (typeof str !== 'string') return rows;
  const offset = Number(str.match(/\[offset:\s*([+-]?\d+)\s*\]/i)?.[1]||0);
  const pattern = /\[(\d{1,3}):([0-5]\d)(?:[.:](\d{1,3}))?\]/g;
  for (const raw of str.split(/[\r\n]+/)) {
    const text = raw.replace(pattern,'').replace(/<\d+:\d+(?:\.\d+)?>/g,'').replace(/[\u200B-\u200F\uFEFF]/gu,'').trim();
    if(text.length>600) continue;
    for(const m of raw.matchAll(pattern)) {
      const ms = Math.max(0,(+m[1]*60 + +m[2])*1000 + Number((m[3]||'').padEnd(3,'0')) - offset);
      rows.push({ms,text});
      if(rows.length>2400) return [];
    }
  }
  return rows.sort((a,b)=>a.ms-b.ms);
}
function pair(data) {
  const src = parseLRC(data?.lrc?.lyric), trans = parseLRC(data?.tlyric?.lyric);
  const out=src.map(r=>({ms:r.ms,src:r.text,zh:''}));
  let j=0;
  for(const t of trans) {
    if(!t.text || !/\p{Script=Han}/u.test(t.text) || /^(?:翻译|译者|翻譯|譯者|歌词翻译|翻译贡献者)\s*[:：]/u.test(t.text))continue;
    while(j<src.length && src[j].ms<t.ms-300) j++;
    let best=-1;
    for(let i=j;i<src.length && src[i].ms<=t.ms+300;i++) {
      if(!src[i].text || out[i].zh)continue;
      if(best<0 || Math.abs(t.ms-src[i].ms)<Math.abs(t.ms-src[best].ms)) best=i;
    }
    if(best<0 || tw(src[best].text)===tw(t.text))continue;
    out[best].zh=tw(t.text);
  }
  return out.some(r=>r.zh)?out:[];
}
function getJSON(path) {
  return new Promise((resolve,reject)=>{
    const req=https.get({hostname:'music.163.com',path,headers:{
      'Accept':'application/json','Accept-Encoding':'identity','User-Agent':'NeteaseTW/1.0'
    }},res=>{
      if(res.statusCode!==200) {res.resume();reject(new Error('HTTP '+res.statusCode));return}
      const chunks=[];
      let total=0;
      res.on('data',b=>{
        total+=b.length;
        if(total>1024*1024) { res.destroy(new Error('size')); return }
        chunks.push(b);
      });
      res.on('error',reject);
      res.on('end',()=>{
        try {resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')))}
        catch {reject(new Error('reply'))}
      });
    });
    const guard=setTimeout(()=>req.destroy(new Error('timeout')),7000);
    req.on('close',()=>clearTimeout(guard));
    req.on('error',reject);
  });
}
async function lookup({title,artist,duration}, get=getJSON) {
  const name=baseTitle(title), wanted=norm(name), who=norm(artist);
  if(!wanted||!who)return {status:'no-match'};
  const search=await get('/api/search/get?s='+encodeURIComponent(name+' '+artist)+'&type=1&limit=5&offset=0');
  if(search?.code!==200||!search.result)throw new Error('search');
  const songs=(search.result.songs||[]).filter(s=>Number.isSafeInteger(s.id) && s.id>0 &&
    norm(baseTitle(s.name))===wanted && s.artists?.some(a=>norm(a.name)===who)
    && (!duration || (s.duration>0 && Math.abs(s.duration-duration)<=6000)));
  if(!songs.length)return {status:'no-match'};
  if(duration)songs.sort((a,b)=>Math.abs(a.duration-duration)-Math.abs(b.duration-duration));
  const ids = [...new Set(songs.map(x=>x.id))].slice(0,2);
  for(const id of ids) {
    const data=await get('/api/song/lyric?id='+id+'&lv=-1&kv=-1&tv=-1');
    if(data?.code!==200)throw new Error('lyrics');
    const rows=pair(data);
    if(rows.length)return {status:'ok',id,rows};
  }
  return {status:'no-translation'};
}
function create(get=getJSON) {
  const cache=new Map(), pending=new Map();
  async function find(info) {
    const key=JSON.stringify(info);
    const saved=cache.get(key);
    if(saved && saved.until>Date.now())return saved.data;
    if(pending.has(key))return pending.get(key);
    if(pending.size>=3)throw new Error('busy');
    const job=lookup(info,get).then(data=>{
      if(cache.size>=48)cache.delete(cache.keys().next().value);
      cache.set(key,{data,until:Date.now()+(data.rows?6*3600000:120000)});
      console.log(data.rows?'已取得繁體譯文，共 '+data.rows.filter(r=>r.zh).length+' 行。':
        data.status==='no-match'?'未找到相符版本。':'此版本沒有可用的中文譯文。');
      return data;
    }).finally(()=>pending.delete(key));
    pending.set(key,job);
    return job;
  }
  const server=http.createServer(async(req,res)=>{
    res.setHeader('Cache-Control','no-store');
    res.setHeader('Content-Type','application/json; charset=utf-8');
    res.setHeader('X-Content-Type-Options','nosniff');
    const reply=(code,data)=>{res.writeHead(code);res.end(data?JSON.stringify(data):undefined)};
    const origin=req.headers.origin;
    if(req.headers.host!==HOST+':'+server.address()?.port || (origin && origin!==ORIGIN))return reply(403,{status:'blocked'});
    if(origin) {
      res.setHeader('Access-Control-Allow-Origin',ORIGIN);
      res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers','Content-Type');
      res.setHeader('Access-Control-Allow-Private-Network','true');
    }
    if(req.method==='OPTIONS')return reply(204);
    if(req.method==='GET' && req.url==='/')return reply(200,{app:'Netease-TW',version:1});
    if(req.method!=='POST'||req.url!=='/lyrics')return reply(404,{status:'unknown'});
    if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return reply(415,{status:'json'});
    let info;
    try{
      let raw='';
      req.setEncoding('utf8');
      for await(const chunk of req){raw+=chunk;if(raw.length>4096)return reply(413,{status:'size'})}
      const body=JSON.parse(raw);
      if(!['title','artist'].every(k=>typeof body[k]==='string'&&body[k].trim()&&body[k].length<=300))throw Error();
      info={title:trim(body.title),artist:trim(body.artist),duration:Number.isFinite(body.duration)?Math.max(0,Math.round(body.duration)):0};
    } catch {return reply(400,{status:'invalid'})}
    try {reply(200,await find(info))}
    catch(e){
      console.log('未能取得網易雲歌詞，請稍後重試。',String(e.code||e.message).slice(0,55));
      reply(502,{status:'error'});
    }
  });
  server.requestTimeout=12000;
  return server;
}
module.exports={create,lookup,parseLRC,pair};
if(require.main===module){
  const srv=create();
  srv.on('error',e=>{
    console.error(e.code==='EADDRINUSE'?'Port 11440 is in use. Check if Start.cmd is already running.':e.message);
    process.exitCode=1;
  });
  srv.listen(PORT,HOST,()=>{
    console.log('網易雲繁體歌詞 · 已啟動   http://'+HOST+':'+PORT);
    console.log('保留此視窗，可以最小化。開啟 Spicy Lyrics 後自動查詢。按 Ctrl+C 停止。');
  });
}
