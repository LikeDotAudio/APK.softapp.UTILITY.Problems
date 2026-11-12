# Smoke test — UTILITY.Problems

Is `UTILITY.Problems` deployed? Written by `.apk.scripts/smoke.py` from the module's own shape; what each check means is in that script's header.

← [Wiki home](../README.md)

**❌ FAIL** — 2/3 checks, since 2026-11-11 21:06 EST

| Check | Target | Result | Detail |
|---|---|---|---|
| pushed | [APK.softapp.UTILITY.Problems](https://github.com/LikeDotAudio/APK.softapp.UTILITY.Problems.git) | ✅ | HEAD is on origin |
| web | [index.html](https://apk.audio/APK%3ASoftapps/MANAGEMENT_AND_UTILITIES/UTILITY.Problems/index.html) | ❌ | HTTPError: HTTP Error 404: Not Found |
| app | `OS/Problems` → `PODS/POD.THIN/Softapps/MANAGEMENT_AND_UTILITIES/UTILITY.Problems/index.html` | ✅ | present |

Re-run: `python3 .apk.scripts/smoke.py PODS/POD.THIN/Softapps/MANAGEMENT_AND_UTILITIES/UTILITY.Problems`

<!-- smoke:sig b6a93c72279a since 2026-11-11 21:06 EST -->
