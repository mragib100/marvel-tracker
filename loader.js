// Marvel Tracker — GitHub loader v2.1
const SOURCE = "https://raw.githubusercontent.com/mragib100/marvel-tracker/main/tracker.js";
const fm = FileManager.local();
const dir = fm.joinPath(fm.documentsDirectory(), "MarvelTrackerCache");
if (!fm.fileExists(dir)) fm.createDirectory(dir, true);

const pointer = fm.joinPath(dir, "last-good-hash.txt");
const legacyGood = fm.joinPath(dir, "last-good.js");
const action = args.widgetAction || null;
const context = {
  action,
  runsInWidget: config.runsInWidget,
  family: config.widgetFamily,
  openURL: "scriptable:///run?scriptName=" + encodeURIComponent(Script.name())
};

function modulePath(hash) {
  return fm.joinPath(dir, "tracker-" + hash + ".js");
}

function currentGoodPath() {
  if (fm.fileExists(pointer)) {
    const hash = fm.readString(pointer).trim();
    if (/^(?:[a-f0-9]{32}|[a-f0-9]{64})$/i.test(hash)) {
      const p = modulePath(hash);
      if (fm.fileExists(p)) return p;
    }
  }
  // Keep the previously installed loader's cache usable for the first migration.
  return fm.fileExists(legacyGood) ? legacyGood : null;
}

function loadModule(p) {
  if (!p || !fm.fileExists(p)) throw new Error("No cached tracker. Connect to the internet and run again.");
  const run = importModule(p);
  if (typeof run !== "function") throw new Error("Invalid tracker module");
  return run;
}

let goodPath = currentGoodPath();
let selectedPath = goodPath;
let status = goodPath ? "using saved copy" : "no saved copy";
let downloadedHash = null;
let updateIssue = null;

// Manual app launches and ordinary widget refreshes check GitHub. Widget button
// actions use the installed module directly so their existing actions stay local.
if (!action || !goodPath) {
  try {
    const req = new Request(SOURCE + "?refresh=" + Date.now());
    req.timeoutInterval = 12;
    req.headers = {
      "Cache-Control": "no-cache, no-store, max-age=0",
      "Pragma": "no-cache"
    };
    const code = await req.loadString();
    if (req.response.statusCode !== 200 ||
        !code.startsWith("// MARVEL_TRACKER_MODULE_V1")) {
      throw new Error("GitHub returned an invalid tracker file");
    }

    if (goodPath && fm.readString(goodPath) === code) {
      status = "current copy confirmed";
    } else {
      downloadedHash = UUID.string().replace(/-/g, "").toLowerCase();
      selectedPath = modulePath(downloadedHash);
      fm.writeString(selectedPath, code);
      status = "new copy downloaded";
    }
  } catch (e) {
    selectedPath = goodPath;
    updateIssue = String(e);
    status = "update check failed (" + updateIssue + ")";
  }
}

let version = "unknown";
if (selectedPath && fm.fileExists(selectedPath)) {
  const source = fm.readString(selectedPath);
  const match = source.match(/\/\/ V([0-9]+(?:\.[0-9]+)+)/);
  if (match) version = match[1];
}

let widget;
try {
  widget = await loadModule(selectedPath)(context);
} catch (e) {
  if (!goodPath && updateIssue) throw new Error("Tracker update failed: " + updateIssue);
  if (!goodPath || selectedPath === goodPath || action) throw e;
  updateIssue = "Downloaded tracker v" + version + " could not run: " + e;
  // Keep the last-known-good module if the newly downloaded version fails to run.
  console.log("Marvel Tracker V" + version + " failed; restoring saved copy: " + e);
  selectedPath = goodPath;
  status = "new copy failed; restored saved copy";
  widget = await loadModule(goodPath)(context);
  const oldSource = fm.readString(goodPath);
  const oldVersion = oldSource.match(/\/\/ V([0-9]+(?:\.[0-9]+)+)/);
  version = oldVersion ? oldVersion[1] : "unknown";
}

// Promote a download only after its module has successfully produced the widget.
if (downloadedHash && selectedPath === modulePath(downloadedHash)) {
  try {
    fm.writeString(pointer, downloadedHash);
  } catch (e) {
    console.log("Tracker ran but could not save the cache pointer: " + e);
  }
}

console.log("Marvel Tracker v" + version + " — " + status);
if (updateIssue && config.runsInApp && !action) {
  const alert = new Alert();
  alert.title = "Marvel Tracker update failed";
  alert.message = "Running saved v" + version + ".\n\n" + updateIssue;
  alert.addAction("OK");
  await alert.presentAlert();
}
Script.setWidget(widget);
Script.complete();
