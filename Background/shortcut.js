// CScript / JScript helper. Only manages the current user's visible Startup shortcut.
(function () {
 var args = WScript.Arguments;
 if(args.length !== 3) WScript.Quit(1);
 var fs = new ActiveXObject('Scripting.FileSystemObject');
 var shell = new ActiveXObject('WScript.Shell');
 var operation = String(args.Item(0));
 var service = String(args.Item(1));
 var node = String(args.Item(2));
 var script = fs.BuildPath(service,'login.js');
 var launcher = fs.BuildPath(fs.GetParentFolderName(WScript.FullName),'wscript.exe');
 var startup = shell.SpecialFolders('Startup');
 if(!startup || !fs.FolderExists(startup)) WScript.Quit(2);
 var file = fs.BuildPath(startup,'NetEase TW Lyrics.lnk');
 var prefix = '"' + script + '" "';
 var parameters = prefix + node + '"';
 function readState() {
  if(!fs.FileExists(file)) return 'ABSENT';
  var link = shell.CreateShortcut(file);
  var a = String(link.Arguments);
  if(String(link.TargetPath).toLowerCase() !== launcher.toLowerCase() ||
    a.substr(0,prefix.length).toLowerCase() !== prefix.toLowerCase() ||
    !/^[^"]*\\node\.exe"$/i.test(a.substr(prefix.length))) return 'CONFLICT';
  return a.toLowerCase() === parameters.toLowerCase() ? 'ON' : 'STALE';
 }
 var state = readState();
 if(operation === 'enable' && (state === 'ABSENT' || state === 'STALE')) {
  if(!fs.FileExists(launcher) || !fs.FileExists(script) || !fs.FileExists(node)) WScript.Quit(3);
  var item = shell.CreateShortcut(file);
  item.TargetPath = launcher;
  item.Arguments = parameters;
  item.WorkingDirectory = service;
  item.Description = 'NetEase TW Lyrics - local Traditional Chinese lyrics at sign-in';
  item.IconLocation = node + ',0';
  item.Save();
 } else if(operation === 'disable' && (state === 'ON' || state === 'STALE')) {
  fs.DeleteFile(file,false);
 }
 WScript.Echo(readState());
}());
