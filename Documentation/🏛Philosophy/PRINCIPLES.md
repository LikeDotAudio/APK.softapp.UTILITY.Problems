# UTILITY.Problems principles

- **One reporter contract, one reader.** Every sender raises a `ProblemRecord` through the SDK (`problemRecord()` in TS, `report::problem_record` in Rust, `report.problem_record` in Python); this app reads only that (`js/problems-model.js`). No sender-specific code here, ever.
- **Every error carries its way back.** The record names a catalogue code; the words come from `problems.json` (`APKContracts.explainRecord`). The wire never carries the fix — only a caller's own extra steps (`fix`), which go first.
- **Haze until proven.** No bus ⇒ the list is hazed and says so (`body.apk-hazed`, `css/problems.css`). A record past its ttl is *stale*, hazed, never "fixed" (`problemState`).
- **Trust decays on screen.** The list is re-judged every 15 s even when the bus is quiet (`setInterval(render, 15000)` in `js/problems.js`).
- **Nothing asks.** The only write is **Clear** on a stale card — the empty retained tombstone, the same act a sender does.
