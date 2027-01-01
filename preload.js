const {contextBridge,ipcRenderer}=require("electron");
contextBridge.exposeInMainWorld("actualizar",{
  buscar:()=>ipcRenderer.invoke("buscar"),
  aviso:f=>ipcRenderer.on("aviso",(e,t)=>f(t))
});
