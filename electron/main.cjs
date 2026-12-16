const { app, BrowserWindow } = require("electron");
const path = require("node:path");

const isDevelopment = !app.isPackaged;

app.disableHardwareAcceleration();

function createWindow() {
  const mainWindow = new BrowserWindow({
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

  mainWindow.webContents.on(
    "did-fail-load",
    (_event, code, description, url) => {
      console.error("PAGE LOAD FAILED:", { code, description, url });
    },
  );

  mainWindow.webContents.on("console-message", (_event, details) => {
    console.log("RENDERER:", details.message);
  });

  mainWindow.webContents.on("render-process-gone", (_event, details) => {
    console.error("RENDER PROCESS EXITED:", details);
  });

  mainWindow.webContents.on("did-finish-load", () => {
    console.log("BIRD ATLAS PAGE LOADED");
  });

  if (isDevelopment) {
    mainWindow.loadURL("http://localhost:5173").catch(console.error);
  } else {
    const indexPath = path.join(__dirname, "../dist/index.html");
    console.log("Loading production file:", indexPath);
    mainWindow.loadFile(indexPath).catch(console.error);
  }
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
