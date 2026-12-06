#!/usr/bin/env python3
"""Download Lotto 6/49 and Lotto Max draw history and write it for the Lotto app.

Source: the official downloadable winning-numbers files published by BCLC
(PlayNow.com), which carry the full history of both national draws.

Writes:
  lotto/data/draws.json  - used by lotto/index.html when served over http(s)
  lotto/data/draws.js    - same data as a script, so the page also works when
                           opened straight from disk (file://)

Only the stdlib is used so the GitHub Action needs no install step.
"""

from __future__ import annotations

import csv
import datetime as dt
import io
import json
import re
import sys
import time
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "site" / "data"
KEEP_YEARS = 6  # the app analyses 5 years; keep a little extra history
# ...and never less than every draw since Lotto 6/49 and Lotto Max went computer-drawn (the app's "Computer era" window).
COMPUTER_ERA = "2019-05-14"

BASE = "https://www.playnow.com/resources/documents/downloadable-numbers/"
NY = "https://data.ny.gov/api/views/"

GAMES = {
    "649": {
        "name": "Lotto 6/49",
        "max": 49,
        "pick": 6,
        "drawDays": [3, 6],  # JS getDay(): Wednesday, Saturday
        "urls": [BASE + "649.zip"],
    },
    "max": {
        "name": "Lotto Max",
        "max": 52,
        # Lotto Max went from 1-50 to 1-52 with the April 14, 2026 draw.
        "since": {"51": "2026-04-14", "52": "2026-04-14"},
        "pick": 7,
        "drawDays": [2, 5],  # Tuesday, Friday
        "urls": [BASE + f for f in (
            "lottomax.zip", "LottoMax.zip", "LOTTOMAX.zip", "lotto-max.zip", "lotto_max.zip",
            "LMAX.zip", "lmax.zip", "Lmax.zip", "max.zip", "MAX.zip",
        )],
    },
    # Optional games: a failed download only prints a warning, it never fails the job.
    "dailygrand": {
        "name": "Daily Grand",
        "max": 49,
        "pick": 5,
        "bonusMax": 7,
        "bonusName": "Grand Number",
        "drawDays": [1, 4],  # Monday, Thursday
        "optional": True,
        "urls": [BASE + f for f in ("dailygrand.zip", "DailyGrand.zip", "DAILYGRAND.zip", "daily-grand.zip", "dg.zip", "DG.zip")],
    },
    "bc49": {
        "name": "BC/49",
        "max": 49,
        "pick": 6,
        "drawDays": [3, 6],
        "region": "BC",
        "optional": True,
        "urls": [BASE + f for f in ("bc49.zip", "BC49.zip", "bc-49.zip", "Bc49.zip")],
    },
    # US games, from New York State's open data (data.ny.gov). "b" holds the Powerball / Mega Ball.
    "powerball": {
        "name": "Powerball",
        "country": "US",
        "max": 69,
        "pick": 5,
        "bonusMax": 26,
        "bonusName": "Powerball",
        "drawDays": [1, 3, 6],  # Monday, Wednesday, Saturday
        "optional": True,
        "format": "ny",
        "urls": [NY + "d6yy-54nr/rows.csv?accessType=DOWNLOAD"],
    },
    "megamillions": {
        "name": "Mega Millions",
        "country": "US",
        "max": 70,
        "pick": 5,
        "bonusMax": 25,  # 1-25 until April 2025, 1-24 since
        "bonusName": "Mega Ball",
        "drawDays": [2, 5],  # Tuesday, Friday
        "optional": True,
        "format": "ny",
        "urls": [NY + "5xaw-6ayf/rows.csv?accessType=DOWNLOAD"],
    },
}

UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36"


def fetch(url: str, attempts: int = 4) -> bytes:
    last = None
    for i in range(attempts):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001 - retry any network failure
            last = e
            time.sleep(2 ** (i + 1))
    raise RuntimeError(f"download failed for {url}: {last}")


def parse_date(s: str) -> dt.date | None:
    s = s.strip()
    for fmt in ("%Y-%m-%d", "%m/%d/%Y", "%d/%m/%Y", "%Y/%m/%d", "%d-%b-%Y", "%b %d, %Y", "%Y%m%d"):
        try:
            return dt.datetime.strptime(s, fmt).date()
        except ValueError:
            pass
    return None


def fetch_first(urls: list[str]) -> bytes:
    errors = []
    for u in urls:
        try:
            blob = fetch(u, attempts=1 if len(urls) > 1 else 4)
            print(f"  downloaded {u}")
            return blob
        except Exception as e:  # noqa: BLE001
            errors.append(f"{u}: {e}")
    raise RuntimeError("; ".join(errors))


def csv_texts(blob: bytes) -> list[str]:
    if blob[:2] == b"PK":
        with zipfile.ZipFile(io.BytesIO(blob)) as z:
            return [
                z.read(n).decode("utf-8-sig", errors="replace")
                for n in z.namelist()
                if n.lower().endswith((".csv", ".txt"))
            ]
    return [blob.decode("utf-8-sig", errors="replace")]


def parse_ny(text: str, game: dict) -> list[dict]:
    """New York open-data CSV: Draw Date, Winning Numbers ("01 02 03 04 05 [PB]"), [Mega Ball], ..."""
    rows = list(csv.DictReader(io.StringIO(text)))
    if rows:
        print(f"  header: {list(rows[0].keys())}")
    out = []
    for r in rows:
        r = {k.strip().upper(): (v or "").strip() for k, v in r.items() if k}
        d = parse_date(r.get("DRAW DATE", ""))
        try:
            nums = [int(x) for x in r.get("WINNING NUMBERS", "").split()]
            extra = int(r["MEGA BALL"]) if r.get("MEGA BALL") else nums[game["pick"]]
        except (ValueError, IndexError):
            continue
        main = sorted(nums[: game["pick"]])
        if not d or len(set(main)) != game["pick"] or not all(1 <= n <= game["max"] for n in main) or not 1 <= extra <= game["bonusMax"]:
            continue
        out.append({"date": d.isoformat(), "n": main, "b": extra})
    return out


def parse_draws(text: str, game: dict) -> list[dict]:
    rows = list(csv.reader(io.StringIO(text)))
    if not rows:
        return []
    header = [h.strip().upper() for h in rows[0]]
    print(f"  header: {header}")

    def col(pred):
        return [i for i, h in enumerate(header) if pred(h)]

    date_i = col(lambda h: "DATE" in h)
    num_i = col(lambda h: re.search(r"NUMBER\s*DRAWN|^NUM(BER)?\s*\d|^N\d$|^BALL", h) is not None)
    bonus_i = col(lambda h: "BONUS" in h or "GRAND" in h)
    seq_i = col(lambda h: "SEQUENCE" in h)
    drawno_i = col(lambda h: "DRAW NUMBER" in h or h == "DRAW")
    if not date_i or len(num_i) < game["pick"]:
        raise RuntimeError(f"unrecognised CSV layout: {header}")
    num_i = num_i[: game["pick"]]

    draws: dict[str, dict] = {}
    for r in rows[1:]:
        if len(r) <= max(num_i + date_i):
            continue
        if seq_i and r[seq_i[0]].strip() not in ("", "0"):
            continue  # MaxMillions / extra draws; keep only the main draw
        d = parse_date(r[date_i[0]])
        if not d:
            continue
        try:
            nums = sorted(int(r[i]) for i in num_i)
        except ValueError:
            continue
        since = game.get("since", {})
        if len(set(nums)) != game["pick"] or not all(
            1 <= n <= game["max"] and d.isoformat() >= since.get(str(n), "") for n in nums
        ):
            print(f"  skipped row {r}")
            continue
        entry = {"date": d.isoformat(), "n": nums}
        if bonus_i:
            try:
                entry["b"] = int(r[bonus_i[0]])
            except ValueError:
                pass
        if drawno_i:
            try:
                entry["id"] = int(r[drawno_i[0]])
            except ValueError:
                pass
        draws.setdefault(entry["date"], entry)
    return list(draws.values())


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_json = OUT_DIR / "draws.json"
    existing = json.loads(out_json.read_text()) if out_json.exists() else {"games": {}}
    cutoff = min((dt.date.today() - dt.timedelta(days=365 * KEEP_YEARS + 2)).isoformat(), COMPUTER_ERA)

    # Draws added by hand while a download source is down (lotto/data/manual.json style: {"649": [{"date", "n", "b"}]}).
    # Only draws confirmed by two independent sources go in there. A downloaded draw for the same date always wins.
    manual_path = OUT_DIR / "manual.json"
    manual = json.loads(manual_path.read_text()) if manual_path.exists() else {}

    games_out = {}
    failures = []
    for key, g in GAMES.items():
        print(g["name"])
        try:
            draws: list[dict] = []
            parse = parse_ny if g.get("format") == "ny" else parse_draws
            for text in csv_texts(fetch_first(g["urls"])):
                draws.extend(parse(text, g))
            draws = sorted({d["date"]: d for d in draws}.values(), key=lambda d: d["date"])
            draws = [d for d in draws if d["date"] >= cutoff]
            if len(draws) < 100:
                raise RuntimeError(f"only {len(draws)} draws parsed")
            print(f"  {len(draws)} draws, {draws[0]['date']} .. {draws[-1]['date']}")
        except Exception as e:  # noqa: BLE001
            print(f"  FAILED: {e}", file=sys.stderr)
            prev = existing.get("games", {}).get(key)
            if not prev:
                if not g.get("optional"):
                    failures.append(key)
                continue
            draws = prev["draws"]  # keep what we had; the source may just be down for a while
        if manual.get(key):
            have = {d["date"] for d in draws}
            add = [d for d in manual[key] if d["date"] not in have and len(d["n"]) == g["pick"]]
            if add:
                print(f"  + {len(add)} hand-added draw(s): {', '.join(d['date'] for d in add)}")
                draws = sorted(draws + add, key=lambda d: d["date"])
        games_out[key] = {k: g[k] for k in ("name", "max", "pick", "drawDays", "since", "bonusMax", "bonusName", "region", "country") if k in g} | {"draws": draws}

    if not games_out:
        print("No data for any game; nothing written.", file=sys.stderr)
        return 1

    old_games = existing.get("games", {})
    changed = any(old_games.get(k, {}).get("draws") != v["draws"] for k, v in games_out.items())
    if changed or not out_json.exists():
        payload = {
            "updated": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "source": "BCLC PlayNow downloadable winning numbers",
            "games": games_out,
        }
        body = json.dumps(payload, separators=(",", ":"))
        out_json.write_text(body + "\n")
        (OUT_DIR / "draws.js").write_text("window.LOTTO_DATA=" + body + ";\n")
        print("Data written.")
    else:
        print("No new draws.")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
