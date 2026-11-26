# Daily English · 30-Day Listening Library

This is the public source for the Daily English mobile-friendly English listening PWA.

## Current release: 30 complete daily lessons

- Days 01–02: original lessons, dated September 10–11, 2026, preserved.
- Day 03: November 27, 2026.
- Day 30: December 24, 2026.
- Day 03 through Day 30 are pre-authored and published as JSON files in the repository. The app reveals them one per calendar day using the **Asia/Shanghai** time zone.
- Every lesson contains an original B1-level English listening script, Simplified Chinese translation and vocabulary with phonetic transcriptions.
- Once a lesson is released in the app, it remains in the archive indefinitely as long as it is kept in this repository.
- No OpenAI API key, API charges, server, or scheduled generation is required.
- Check-ins, saved words and listening position are stored in each viewer's browser, independently; clearing browser data will remove that local history.

## New content and cutoff

The 30-day release schedule ends on **December 24, 2026**. The site will continue to serve all existing lessons, but it will **not produce Day 31 automatically**. Add more lesson JSON files and append their metadata to `lessons/index.json` for later dates.

## How daily unlock works

On opening the app, `app.js` fetches `lessons/index.json` and filters out any course whose `date` is later than the current calendar day in the Asia/Shanghai time zone. Day 03 is therefore invisible in the app before November 27, 2026. Direct links to raw JSON in this *public* GitHub repository remain accessible—this is a date-based app experience, not a security boundary.

## Publishing

GitHub Pages uses `.github/workflows/deploy-pages.yml`, automatically triggered by updates to `main` and manually triggerable as needed. The old API-dependent daily generator workflow was removed. No API secret is needed.

Visit: https://lynxhaven.github.io/Daily-English/

Content categories rotate through Events (fictional community scenarios), Knowledge, Daily, TED-style Talk (original scripts, not TED transcripts), and Article. Events are *fictional teaching scenarios*, not purported live news reporting.
