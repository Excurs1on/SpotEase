// Windows Script Host, JScript. Launch only the bundled lyric helper, with no console.
// No command shell, downloads, configuration changes or retry loop at login.
(function () {
 try {
  if (WScript.Arguments.length !== 1) WScript.Quit(12);
  var fs = new ActiveXObject("Scripting.FileSystemObject");
  var node = String(WScript.Arguments.Item(0));
  var dir = fs.GetParentFolderName(WScript.ScriptFullName);
  var program = fs.BuildPath(dir,"background.cjs");
  if (!fs.FileExists(program) || !fs.FileExists(node) ||
      fs.GetFileName(node).toLowerCase() !== "node.exe" || /["%]/.test(node + program)) WScript.Quit(13);
  var shell = new ActiveXObject("WScript.Shell");
  shell.CurrentDirectory = dir;
  shell.Run('"' + node + '" "' + program + '"',0,false);
 } catch (error) { WScript.Quit(14); }
}());
