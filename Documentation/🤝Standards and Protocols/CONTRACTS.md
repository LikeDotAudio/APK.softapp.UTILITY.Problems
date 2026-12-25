# Contracts: UTILITY.Problems

## Bus
| Direction | Topic | Retained | Where |
|---|---|---|---|
| Subscribe | `APK.audio/System/Problems/#` (`problemsWildcard()`) | yes | `js/problems.js:90` |
| Publish | the record's own topic, empty payload (Clear, stale cards only) | yes | `js/problems.js:69` |

Client id `problems-` plus random hex (`js/problems.js:81`).

## `ProblemRecord` (`contracts/src/report.ts:82`)
Topic `APK.audio/System/Problems/{source}/{key}`. Fields: `schemaVersion` (1), `code`, `source`, `key`,
`raised_at`, `last_at`, `count`, optional `ttl_s` (default 300, line 59), `subject`, `detail`, `fix`, `app`.
An empty retained payload clears the record. `problemKey(code, subject)` is the code plus 8 hex digits
of an FNV-1a hash of the subject (line 136). `problemState` gives `active` or `stale` (line 279).

## Model API (`js/problems-model.js`)
| Member | Contract | Line |
|---|---|---|
| `APKProblemsModel.create(C)` | New model | 18 |
| `ingest(topic, payload)` | Empty or unreadable payload deletes the topic | 23-28 |
| `list(now, {source, text, stale})` | Active first, then newest `last_at` | 35-52 |
| `sources()`, `size`, `clear()` | Read and reset | 58 |

## Timing
The page redraws every 15 s so that trust decays on a quiet bus (`js/problems.js:95-96`).

## SDK use
`describe()` states input `APK.audio/System/Problems/#`, output clear, and problem codes
`bus_missing`, `broker_unreachable`, `sdk_missing` (`js/problems.js:100`).

## Test
`node --test js/problems-model.test.js` runs 3 tests.
