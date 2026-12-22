# Marvel Multiverse Tracker

Scriptable dashboard for iPhone, with a 4×6 portrait layout, runtime progress, interactive completion, undo, filters and backups.

## Install
Copy `loader.js` into your existing Scriptable script (keep its name). Run once online. The widget downloads `tracker.js` from `main` and keeps a local last-known-good copy. Interactive actions use the cached version to avoid changing implementations mid-action. Normal widget renders check for updates; iOS controls timing.

## Privacy and safety
Only code and the title catalog are hosted here. Viewing history, filters and undo history stay in the device Keychain under `marvel-protocol-v6-fresh`; exports are initiated by the user. Do not add personal backups or credentials to this public repository. The loader executes code from this repository, so keep write access restricted to trusted maintainers. Review future updates before publishing.

## Files
- `tracker.js` — self-contained async module; catalog, interface and widget.
- `loader.js` — permanent on-device entrypoint.

The catalog has 147 titles: the 146-title V6 list plus *Avengers: Doomsday*. The countdown targets *Avengers: Secret Wars* (17 December 2027). No physical-device testing has been performed on this hosted baseline.
