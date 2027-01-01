const {app,BrowserWindow,ipcMain,dialog}=require("electron");
const path=require("path");
const {autoUpdater}=require("electron-updater");
app.whenReady().then(()=>{
  const w=new BrowserWindow({width:1280,height:800,autoHideMenuBar:true,
    webPreferences:{preload:path.join(__dirname,"preload.js")}});
  const aviso=t=>{if(!w.isDestroyed())w.webContents.send("aviso",t)};
  autoUpdater.on("update-available",i=>aviso("Descargando la versión "+i.version+"..."));
  autoUpdater.on("update-not-available",()=>aviso("Ya tienes la última versión ("+app.getVersion()+")"));
  autoUpdater.on("error",()=>aviso("No se pudo buscar. Revisa tu Internet."));
  autoUpdater.on("update-downloaded",async i=>{
    aviso("Versión "+i.version+" lista. Se instalará al cerrar.");
    const r=await dialog.showMessageBox(w,{message:"La versión "+i.version+" está lista. ¿Instalar ahora?",
      buttons:["Instalar ahora","Después"],cancelId:1});
    if(r.response===0)autoUpdater.quitAndInstall();
  });
  const buscar=()=>autoUpdater.checkForUpdates().catch(()=>{});
  ipcMain.handle("buscar",()=>{
    if(!app.isPackaged)return aviso("Solo funciona en el programa instalado");
    aviso("Buscando...");buscar();
  });
  w.loadFile("index.html");
  w.webContents.once("did-finish-load",buscar);
});
app.on("window-all-closed",()=>app.quit());
