const {app,BrowserWindow}=require("electron");
const {autoUpdater}=require("electron-updater");
app.whenReady().then(()=>{
  const w=new BrowserWindow({width:1280,height:800,autoHideMenuBar:true});
  w.loadFile("index.html");
  autoUpdater.checkForUpdatesAndNotify().catch(()=>{});
});
app.on("window-all-closed",()=>app.quit());
