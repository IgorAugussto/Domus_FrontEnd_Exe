const { contextBridge } = require('electron');

// contextIsolation está ativo (webPreferences em main.cjs), então o renderer
// só enxerga o que for exposto explicitamente aqui. Nada de IPC por enquanto —
// o app fala com a API só via HTTPS (axios), como já fazia na versão web.
contextBridge.exposeInMainWorld('domusDesktop', {
  isElectron: true,
  platform: process.platform,
});
