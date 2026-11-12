# UTILITY.Problems architecture

One static page, no build, no server of its own.

| file | does |
| --- | --- |
| `index.html` | loads `vendor/apk-contracts/apk-contracts.global.js` (the SDK), `/FrontEnd/shared/apk-bus.js` (the bench bus), `vendor/apk-softapp/apk-softapp.js` (bus(), describe(), showProblem()), then the two scripts below |
| `js/problems-model.js` | `APKProblemsModel.create(APKContracts)`: `ingest(topic, payload)` keeps one record per topic, an empty payload deletes it; `list(now, {source, text, stale})` explains and judges each; `sources()` |
| `js/problems.js` | subscribes once to `APKContracts.problemsWildcard()` (`APK.audio/System/Problems/#`), draws one card per record, Clear on a stale one |
| `css/problems.css` | cards toned by `apk-tokens.css`; stale and no-bus hazes |

## The contract (contracts/src/report.ts)

| record | topic | retain | cleared by |
| --- | --- | --- | --- |
| `ProblemRecord` | `APK.audio/System/Problems/{source}/{key}` | retained | an empty retained publish on the same topic |
| `LogLine` | `APK.audio/System/Log/{source}/{level}` | live-event | — (the Log softapp keeps the tail) |

`key = problemKey(code, subject)` — the code, plus 8 hex of the subject's FNV-1a when there is one, identical in TS, Rust and Python. `problemState(rec, now)` is `active` until `last_at + ttl_s` (default 300 s), then `stale`.

## Who sends today

| sender | how |
| --- | --- |
| OS shell, every window that paints a problem | `OS.showAppProblem` → `OS.reportAppProblem` (`PODS/POD.THIN/OS/core/app-help/app-help.js`), source `os-shell`, subject = the caller's or the window's; Retry clears first |

## The migration still to do (2026-11-11)

Each line below is one sender or one viewer still on its own code. Moving one = report through the SDK builders, nothing else.

1. **Log softapp** (`UTILITY.Log`): the tail of `APK.audio/System/Log/#` (`APKContracts.logWildcard()`, `parseLogLine`), filter by source/level. It takes over the pending OS display `OS/Log/display.json` (one card, not a twin) — retarget that display rather than add another.
2. **Softapp SDK** — `APKSoftapp.showProblem` and `guard()` in `WEB.Frontend-Assets/SRC/FrontEnd/shared/apk-softapp.js` raise a `ProblemRecord` + `LogLine` the way `OS.showAppProblem` now does (source = the softapp's name); then re-vendor its 88 copies. Its inline HTTP-status mapping (≈ line 960) should call `APKContracts.codeForStatus`.
3. **Rust plugin runner** — `PODS/POD.THICK/DISCOVERY.Engine/SRC/RUNNER`: a `report` helper on the session that publishes `apkaudio_contracts::report` messages; `jobs.rs` `failure()`, the self-test `Check::fail_as` and the `incoming/state` "unavailable" path raise/clear problems; `eprintln!` (all 36 plugin folders, 14 in the runner's lib.rs) gains a `LogLine` twin. One runner change reaches every plugin on rebuild.
4. **Python plugins** — `RUNNER/python/apk_plugin_runner.py` publishes through `apkaudio_contracts.report`.
5. **WEB.OsApi** — no `logging` at all (126 `print(` in 17 files); a small reporter over `apkaudio_contracts.report`, and JSON error replies (`send_json` `{'error': …}`, 222 sites) carrying a catalogue `code`.
6. **DockTor** — `manager/bus.py emit()` on `System/ContainerManager` also as `LogLine`s; its own log sheet can stay as the container view.
7. **Home-made banners/toasts** — OS: `Desktop/bubble-wrap` toasts, `Window Manager/multi-screen` toast, `system/bim/library/apk-bim-lens-page.js` toast, `Publication/publish-watch` `flashPublishBanner`; softapps: `DATABASE.BIM.Store` and `ENGINEERING.RF-Calculators` `showError`, `EDITORS.Speaker.Like.audio`, `NETWORK.Switch`, `GAME.spin` toasts, `TIME.gantt` status/logger, `EDITORS.CAD.Like.audio` error banner. Each → `showProblem` (which then reports).
8. **In-app log panes** — OS Jobs, Builder, Watcher, NetBox ×2, NRC clock, Komands buffer; softapps TIME.gantt, SCANALYZER, REMOTE.WebConnector, TRUNK-CASTER: keep the pane, also say each line as a `LogLine`.
9. **Singer** — `core/singer-notice` wraps `OS.showAppProblem`; AUDIO.Singer already subscribes `System/Log/+/error`. Once senders report, both can read `System/Problems/#` instead of wrapping.
