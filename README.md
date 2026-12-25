# ⚠️ Problems (`UTILITY.Problems`)

Every problem anything on the bench has reported and not cleared, in one window — each in the error catalogue's words: **what happened, why, and the way back**.

It reads one thing: the retained problem records on `APK.audio/System/Problems/#`, the SDK's `ProblemRecord` (`contracts/src/report.ts`, schema `contracts/schemas/ProblemRecord.schema.json`, Rust `apkaudio_contracts::report`, Python `apkaudio_contracts.report`). A record carries a catalogue **code**; the title, cause and fix are looked up in `contracts/problems/problems.json` here, through `APKContracts.explainRecord`. It knows no sender, code or fix of its own — a plugin that starts reporting through the SDK appears here with no change to this app.

| It shows | Because |
| --- | --- |
| an **active** card | the sender raised it within its `ttl_s` (default 300 s) |
| a hazed **stale** card, with **Clear** | nobody raised it again for its ttl: the sender may be gone. Never drawn as "fixed" (haze until proven) |
| the whole list hazed, `NO BUS` | no broker reached: an empty list would be a lie |

**Clear** publishes the empty retained tombstone on that record's topic — the same act a sender does when its problem is over (`clearProblem()`).

Opened in the OS as **System ▸ Problems & Logs ▸ Problems** (`PODS/POD.THIN/OS/Problems/display.json`). Baked into WEB.Frontend-Assets: after an edit, `up-stack.sh WEB.Frontend-Assets`.

Tests: `node --test js/problems-model.test.js`.

**Remote repository**: `https://github.com/LikeDotAudio/APK.softapp.UTILITY.Problems.git` — a submodule of the monorepo.

## 📚 Wiki
Principles, architecture, delivery and the migration still to do: [Documentation/README.md](Documentation/README.md).

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 3/3 since 2026-11-12 00:40 EST — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->

## Documentation

- [Manual](Documentation/🧩Manual%20and%20Artifacts/MANUAL.md)
- [Contracts](Documentation/🤝Standards%20and%20Protocols/CONTRACTS.md)
- [Character](Documentation/🏛Philosophy/CHARACTER.md)
- [Development ideas](Documentation/💡Notes%20and%20Ideas/DEVELOPMENT-IDEAS.md)
