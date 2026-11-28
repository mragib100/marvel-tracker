// Marvel Tracker — permanent GitHub loader
const URL = "https://raw.githubusercontent.com/mragib100/marvel-tracker/main/tracker.js";
const fm = FileManager.local();
const dir = fm.joinPath(fm.documentsDirectory(), "MarvelTrackerCache");
if (!fm.fileExists(dir)) fm.createDirectory(dir, true);
const good = fm.joinPath(dir, "last-good.js");
const next = fm.joinPath(dir, "candidate.js");
const action = args.widgetAction || null;
const context = {
  action,
  runsInWidget: config.runsInWidget,
  family: config.widgetFamily,
  openURL: "scriptable:///run?scriptName=" + encodeURIComponent(Script.name())
};

let path = good;
if (!action || !fm.fileExists(good)) {
  try {
    const req = new Request(URL);
    req.timeoutInterval = 8;
    const code = await req.loadString();
    if (req.response.statusCode !== 200 ||
        !code.startsWith("// MARVEL_TRACKER_MODULE_V1")) {
      throw new Error("Invalid tracker download");
    }
    fm.writeString(next, code);
    path = next;
  } catch (e) {
    console.log("Using cached tracker: " + e);
  }
}

function loadModule(p) {
  if (!fm.fileExists(p)) throw new Error("No cached tracker. Connect to the internet and run again.");
  const run = importModule(p);
  if (typeof run !== "function") throw new Error("Invalid tracker module");
  return run;
}

let run;
try {
  run = loadModule(path);
} catch (e) {
  if (path === good) throw e;
  path = good;
  run = loadModule(good);
}

let widget;
try {
  widget = await run(context);
} catch (e) {
  if (path === good || action || !config.runsInWidget || !fm.fileExists(good)) throw e;
  path = good;
  widget = await loadModule(good)(context);
}

if (path === next) {
  fm.writeString(good, fm.readString(next));
}
Script.setWidget(widget);
Script.complete();
