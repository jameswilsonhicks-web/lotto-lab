# Lottery Lab

The web version of the Lottery Lab app, plus public Canadian lottery draw data.

- **App:** https://jameswilsonhicks-web.github.io/lotto-lab/ — on iPhone, open it in Safari,
  tap Share, then **Add to Home Screen**.
- **Data:** `site/data/draws.json` (Lotto 6/49, Lotto Max, Daily Grand, BC/49 from BCLC's
  official downloadable winning-numbers files; Powerball and Mega Millions from data.ny.gov), refreshed twice a day by
  `.github/workflows/pages.yml`. `site/data/goldball.json` holds the next 6/49 Gold Ball jackpot.

The app's source lives in a private repo; `site/` is its web build.

For entertainment only. Every line has the same odds. Not affiliated with any lottery operator.

## Leaderboard
`scripts/score_leaderboard.py` runs in the daily job. It signs in to the Lottery-Lab Firebase project through
GitHub's keyless link (workload identity: only this repo's main branch, read-only `datastore.viewer`), scores every
shared line with the app's prize tables (`scripts/prizes.json`), and writes `site/data/leaderboard-CA.json`,
`leaderboard-US.json` and `wall.json`. Lines themselves are never published. Test locally with
`python scripts/score_leaderboard.py --entries some_lines.json --out /tmp/x`.
