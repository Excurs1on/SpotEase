'use strict';
// This process only serves the existing NetEase TW lyrics endpoint on loopback.
const fs=require('node:fs');
const path=require('node:path');
const {randomUUID}=require('node:crypto');
const {create,HOST,PORT}=require('./server.cjs');
function start(){
 const instance='tw-'+randomUUID();
 const signal=path.join(__dirname,instance+'.stop');
 const server=create(undefined,instance);
 let stopping=false;
 function stop(){
  if(stopping)return;
  stopping=true;
  fs.unwatchFile(signal);
  server.close(()=>{try{fs.unlinkSync(signal)}catch{}process.exit(0)});
  server.closeAllConnections?.();
  setTimeout(()=>process.exit(0),1500).unref();
 }
 server.once('error',e=>{
  // A second launch cannot take over a port or terminate a previous instance.
  process.exitCode=e.code==='EADDRINUSE'?2:1;
 });
 server.listen(PORT,HOST,()=>{
  // Local stop file is unique to this instance. No network shutdown command.
  fs.watchFile(signal,{interval:900,persistent:false},stat=>{if(stat.nlink)stop()});
  if(fs.existsSync(signal))stop();
  process.once('SIGINT',stop);
  process.once('SIGTERM',stop);
 });
}
if(require.main===module)start();
