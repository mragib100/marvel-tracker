// Marvel Tracker — GitHub loader v2.2
const RAW = "https://raw.githubusercontent.com/mragib100/marvel-tracker/";
const HEAD = "https://api.github.com/repos/mragib100/marvel-tracker/commits/main";
const MINIMUM_RELEASE = "3f151b31f9a87f29d1ae3030351004f3685127fb";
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
    const nonce = UUID.string();
    function fresh(url) {
      const req = new Request(url + "?refresh=" + nonce);
      req.timeoutInterval = 8;
      req.headers = {"Cache-Control":"no-cache", "User-Agent":"MarvelTracker-Scriptable"};
      return req;
    }
    let revision = null;
    try {
      const head = fresh(HEAD);
      const commit = await head.loadJSON();
      if (head.response.statusCode === 200 && /^[a-f0-9]{40}$/.test(commit.sha)) revision = commit.sha;
    } catch (error) {
      console.log("Could not resolve main: " + error);
    }
    async function download(ref) {
      const req = fresh(RAW + ref + "/tracker.js");
      const text = await req.loadString();
      if (req.response.statusCode !== 200 || !text.startsWith("// MARVEL_TRACKER_MODULE_V1")) {
        throw new Error("GitHub returned an invalid tracker file");
      }
      return text;
    }
    let code;
    if (revision) {
      code = await download(revision);
      const match = code.match(/^\/\/ V(\d+)\.(\d+)\.(\d+)/m);
      if (!match || Number(match[1]) < 7 || (Number(match[1]) === 7 && Number(match[2]) < 6)) {
        code = await download(MINIMUM_RELEASE);
      }
    } else if (!goodPath || /^\/\/ V7\.[0-5]\./m.test(fm.readString(goodPath))) {
      code = await download(MINIMUM_RELEASE);
    } else {
      throw new Error("Could not read the latest GitHub revision");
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
