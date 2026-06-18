const { app, BrowserWindow } = require('electron');

function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            nodeIntegration: true,       // 允许在渲染进程中使用 Node.js API
            contextIsolation: false      // 关闭上下文隔离（仅限简单测试使用）
        }
    });

    // 加载 HTML 页面
    win.loadFile('index.html');
    
    // 开发时自动打开开发者工具，方便调试
    // win.webContents.openDevTools();
}

// 当 Electron 准备就绪时创建窗口
app.whenReady().then(createWindow);

// 兼容 macOS：点击 Dock 图标时重新创建窗口
app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

// Windows/Linux 下所有窗口关闭时退出应用
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});