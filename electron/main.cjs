const { app, BrowserWindow, Menu, shell, globalShortcut } = require("electron");

const path = require("node:path");

const isDevelopment = !app.isPackaged;

app.disableHardwareAcceleration();

let mainWindow;

function createMenu() {
  const template = [
    {
      label: "Bird Atlas",
      submenu: [
        { role: "about", label: "About Bird Atlas" },
        { type: "separator" },
        { role: "quit", label: "Quit Bird Atlas" },
      ],
    },
    {
      label: "File",
      submenu: [
        {
          label: "Reload",
          accelerator: "CmdOrCtrl+R",
          click: () => mainWindow?.reload(),
        },
        {
          label: "Hard Reload",
          accelerator: "CmdOrCtrl+Shift+R",
          click: () => mainWindow?.webContents.reloadIgnoringCache(),
        },
        { type: "separator" },
        {
          label: "Exit",
          accelerator: "Alt+F4",
          click: () => app.quit(),
        },
      ],
    },
    {
      label: "View",
      submenu: [
        {
          label: "Zoom In",
          accelerator: "CmdOrCtrl+=",
          click: () => {
            if (mainWindow && !mainWindow.isDestroyed()) {
              const zoom = mainWindow.webContents.getZoomLevel();
              mainWindow.webContents.setZoomLevel(zoom + 0.5);
            }
          },
        },
        {
          label: "Zoom Out",
          accelerator: "CmdOrCtrl+-",
          click: () => {
            if (mainWindow && !mainWindow.isDestroyed()) {
              const zoom = mainWindow.webContents.getZoomLevel();
              mainWindow.webContents.setZoomLevel(zoom - 0.5);
            }
          },
        },
        {
          label: "Reset Zoom",
          accelerator: "CmdOrCtrl+0",
          click: () => mainWindow?.webContents.setZoomLevel(0),
        },
        { type: "separator" },
        { role: "togglefullscreen" },
        ...(isDevelopment
          ? [{ role: "toggleDevTools", label: "Developer Tools" }]
          : []),
      ],
    },
    {
      label: "Help",
      submenu: [
        {
          label: "Bird Atlas Website",
          click: () => {
            shell.openExternal("https://github.com/shuvakant6623/bird-atlas");
          },
        },
      ],
    },
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function registerShortcuts() {
  globalShortcut.register("F11", () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.setFullScreen(!mainWindow.isFullScreen());
    }
  });

  globalShortcut.register("Control+0", () => {
    mainWindow?.webContents.setZoomLevel(0);
  });

  // Ctrl + = (plus key on most keyboard layouts)
  globalShortcut.register("Control+=", () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      const zoom = mainWindow.webContents.getZoomLevel();
      mainWindow.webContents.setZoomLevel(zoom + 0.5);
    }
  });

  globalShortcut.register("Control+-", () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      const zoom = mainWindow.webContents.getZoomLevel();
      mainWindow.webContents.setZoomLevel(zoom - 0.5);
    }
  });

  if (isDevelopment) {
    globalShortcut.register("F12", () => {
      mainWindow?.webContents.toggleDevTools();
    });
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 900,
    minHeight: 650,
    title: "Bird Atlas",
    backgroundColor: "#f7f8f3",
    show: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });

  mainWindow.webContents.on(
    "did-fail-load",
    (_event, code, description, url) => {
      console.error("PAGE LOAD FAILED:", { code, description, url });
    },
  );

  mainWindow.webContents.on("did-finish-load", () => {
    console.log("BIRD ATLAS PAGE LOADED");
  });

  if (isDevelopment) {
    mainWindow.loadURL("http://localhost:5173").catch(console.error);
  } else {
    mainWindow
      .loadFile(path.join(__dirname, "../dist/index.html"))
      .catch(console.error);
  }
}

app.whenReady().then(() => {
  createMenu();
  createWindow();
  registerShortcuts();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("will-quit", () => {
  globalShortcut.unregisterAll();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
