# Character: UTILITY.Problems

Calm about bad news, strict about good news.

## What it cares about
- **Stale is not fixed.** The README says a stale card is "Never drawn as fixed".
- **Haze until proven.** `js/problems.js:8` carries the owner rule of 2026-11-09. With no bus the list must not say that nothing is wrong.
- **The empty state is worded with care** (`js/problems.js:63`): "Nothing is wrong that anything has reported". It does not say that all is well.
- **Nothing here knows a source.** The model header (`js/problems-model.js:8`) says that it knows no source, code or fix of its own.

## Odd choices
- The only write is an empty retained publish, and only on a stale card.
- A timer redraws the list even when no message arrives (`js/problems.js:95`).

## Scar
A retained record can outlive its sender. So the card keeps age in view and blurs old claims.
