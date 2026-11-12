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

## Who sends today (2026-11-11, ROAD-3695)

| sender | source | how |
| --- | --- | --- |
| OS shell, every window that paints a problem | `os-shell` | `OS.showAppProblem` → `OS.reportAppProblem` (`PODS/POD.THIN/OS/core/app-help/app-help.js`); Retry clears first. `OS.reportLog` says a pane's or notice's line (NetBox sync, NRC clock, Publication) |
| every softapp card | the app's described name | `APKSoftapp.showProblem` / `guard()` (`WEB.Frontend-Assets/SRC/FrontEnd/shared/apk-softapp.js`, vendored); Retry clears; `APKSoftapp.log` for a line; `codeForStatus` for an HTTP status |
| Rust plugins | the token | `apk-plugin-runner` `report.rs`: `plugin_down` before a chosen exit (cleared by the next connect), `plugin_check_failed` / a check's own code, `job_failed`, `plugin_unavailable`; `elog!` = `eprintln!` + LogLine |
| Python plugins | the token | `RUNNER/python/apk_plugin_runner.py` — the same five, `elog()` |
| WEB.OsApi | `osapi` | `SRC/report.py`: every `{'error'}` reply carries a catalogue `code`, a 5xx is an error line, runtime ⚠️ prints and every Builder job line are LogLines |
| DockTor | `docktor` | `manager/bus.py emit()` — every event also a LogLine |
| red-flag book | `red-flags` | every ticket an error LogLine |

## Who reads besides this app

| reader | reads |
| --- | --- |
| UTILITY.Log | `System/Log/#` |
| Worker-SINGER (AUDIO.Singer `events.rs`) | `System/Problems/#` — sung once per new record, "fine again" on its tombstone; the shell's singer-notice no longer wraps `showAppProblem` |

## Still on their own words

- Plugins' own `eprintln!` (≈400 in 35 plugin repos): `elog!` is in the runner, but the plugins pin `apk-plugin-runner` at `sdk-v2.3`, which does not have it — they move once an SDK tag carrying `report.rs` is published and re-pinned (`publish_sdk.py`, `sdk_repin.py`).
- `system/bim/library/apk-bim-lens-page.js`'s toast and `INTERCOM.TRUNK-CASTER`'s log pane (both had another session's uncommitted edits on 2026-11-11).
- The Watcher and the Komands buffer show bus traffic; they are not said again on purpose.
