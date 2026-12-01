const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');
const fs = require('fs');

// one copy at a time
if (!app.requestSingleInstanceLock()) app.quit();

const stateFile = path.join(app.getPath('userData'), 'window.json');
const readState = () => { try { return JSON.parse(fs.readFileSync(stateFile, 'utf8')); } catch { return {}; } };

function createWindow() {
  const st = readState();
  const win = new BrowserWindow({
    width: st.w || 1400, height: st.h || 860, x: st.x, y: st.y,
    minWidth: 900, minHeight: 600,
    backgroundColor: '#06182f',
    title: 'CabinCrew Sim',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, backgroundThrottling: false }
  });
  Menu.setApplicationMenu(null);
  if (st.max) win.maximize();
  win.loadFile('index.html');

  // links open in the normal browser, never inside the game window
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file://')) { e.preventDefault(); shell.openExternal(url); } });

  // F11 = fullscreen, Ctrl+Shift+I = dev tools (for debugging)
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown') return;
    if (i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    if (i.control && i.shift && i.key.toLowerCase() === 'i') win.webContents.toggleDevTools();
  });

  win.on('close', () => {
    try { const b = win.getBounds(); fs.writeFileSync(stateFile, JSON.stringify({ ...b, w: b.width, h: b.height, max: win.isMaximized() })); } catch {}
  });
}

app.whenReady().then(createWindow);
app.on('second-instance', () => { const w = BrowserWindow.getAllWindows()[0]; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
app.on('window-all-closed', () => app.quit());
