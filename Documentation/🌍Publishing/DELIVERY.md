# UTILITY.Problems delivery

- Lives at `PODS/POD.THIN/Softapps/MANAGEMENT_AND_UTILITIES/UTILITY.Problems`, a submodule of the APK.audio root (`.gitmodules`); GitHub `LikeDotAudio/APK.softapp.UTILITY.Problems`.
- Served from the WEB.Frontend-Assets image (every softapp is baked there; Storage-Portal :8080 proxies it). After an edit: `up-stack.sh WEB.Frontend-Assets`.
- Opened in the OS through `PODS/POD.THIN/OS/Problems/display.json` (System ▸ Problems & Logs).
- `vendor/apk-contracts` and `vendor/apk-softapp` are copies held byte-identical by `.apk.scripts/vendor_contract_web.py --check` and `vendor_shared_web.py --check`; refresh them after a contracts or apk-softapp change.

## Delivered 2026-11-11

From this repository's own commits (the commit message is the record):

- vendor/apk-softapp: re-vendored — every problem card is reported through the SDK (ROAD-3695 step 2) (`7f9ecce`)
- vendor: apk-contracts web bundle refreshed from contracts/generated/web (five report codes, ROAD-3695; unit-gate, ROAD-3684) (`66bc14e`)
- docs: who sends and who reads on the report contract, after ROAD-3695 steps 1–9; what is still on its own words (`5b769b8`)
- re-vendor apk-contracts web bundle: contracts 2.4.0 retires APK.audio/Tests/{suite} (ROAD-3729) (`048420d`)

## Delivered 2026-11-12

From this repository's own commits (the commit message is the record):

- vendor: apk-contracts re-vendored (contracts gained the youtube_audio problem codes, root f013ba68a) (`6e1961a`)
- vendor/apk-contracts: refresh to contracts/generated/web after ROAD-3759 (contracts split; CHAT_TOPIC origin note) (`fe69a8b`)
- vendor: apk-softapp / apk-table re-joined from their parts (one GENERATED banner line; ROAD-3762) (`06b35a5`)
