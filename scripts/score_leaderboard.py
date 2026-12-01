#!/usr/bin/env python3
"""Lottery Lab leaderboard scorer.

Reads every shared line from Firestore (read-only), scores each against the official results in
site/data/draws.json with the app's own prize tables (scripts/prizes.json), and writes:
  site/data/leaderboard-CA.json, site/data/leaderboard-US.json  (top 100 + every player's place)
  site/data/wall.json                                          (the Big Win wall)

Seasons are replayed from the start each run: a prize of $1,000 or more is a Big Win, goes on the wall,
and starts a new season for that country from the next day. Lines are never published, only scores.

Auth: an OAuth access token in FIRESTORE_TOKEN (the workflow gets one through GitHub's keyless link to
Google Cloud). With --entries FILE it reads lines from a local JSON file instead (for testing).
"""
import argparse, datetime as dt, json, os, sys, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "site" / "data"
PRIZES = json.loads((Path(__file__).parent / "prizes.json").read_text())
PROJECT = os.environ.get("FIREBASE_PROJECT", "lottery-lab-7598d")
BIG_WIN = 1000
TOP = 100
# Same nickname filter as the app (app/src/engine/names.ts). Reported players go in hidden.json by uid or nickname.
BLOCK = ["fuck", "shit", "cunt", "bitch", "nigg", "fag", "slut", "whore", "rape", "nazi", "hitler", "retard",
         "dick", "cock", "pussy", "penis", "vagina", "porn", "sex", "kkk", "spic", "chink", "kike", "twat", "wank", "bastard", "asshole"]
SWAP = {"0": "o", "1": "i", "!": "i", "3": "e", "4": "a", "5": "s", "7": "t", "8": "b", "@": "a", "$": "s"}
HIDDEN_FILE = Path(__file__).parent / "hidden.json"
HIDDEN = json.loads(HIDDEN_FILE.read_text()) if HIDDEN_FILE.exists() else {"uids": [], "names": []}


def clean_name(name: str) -> bool:
    sq = "".join(SWAP.get(c, c) for c in (name or "").lower())
    sq = "".join(c for c in sq if "a" <= c <= "z")
    return not any(w in sq for w in BLOCK)


def fetch_entries(token: str) -> list[dict]:
    base = f"https://firestore.googleapis.com/v1/projects/{PROJECT}/databases/(default)/documents/entries"
    out, page = [], ""
    while True:
        url = base + "?pageSize=300" + (f"&pageToken={urllib.parse.quote(page)}" if page else "")
        req = urllib.request.Request(url, headers={"Authorization": f"Bearer {token}", "x-goog-user-project": PROJECT})
        with urllib.request.urlopen(req, timeout=60) as r:
            body = json.load(r)
        for d in body.get("documents", []):
            f = d.get("fields", {})
            val = lambda k: next(iter(f[k].values())) if k in f else None
            out.append({
                "id": d["name"].rsplit("/", 1)[-1], "created": d.get("createTime", ""),
                "uid": val("uid"), "name": val("name"), "sys": val("sys"), "sysName": val("sysName") or "",
                "game": val("game"), "country": val("country"), "draw": val("draw"),
                "nums": [int(next(iter(x.values()))) for x in f.get("nums", {}).get("arrayValue", {}).get("values", [])],
                "extra": int(val("extra")) if val("extra") is not None else None,
            })
        page = body.get("nextPageToken", "")
        if not page:
            return out


def prize_for(game: str, nums: list[int], extra, draw: dict) -> dict:
    g = PRIZES[game]
    hits = len(set(nums) & set(draw["n"]))
    bonus = (extra == draw["b"]) if g["extra"] else (draw["b"] in nums)
    p = next((x for x in g["prizes"] if x["match"] == hits and (not x.get("bonus") or bonus)), None)
    return {"hits": hits, "amount": p["amount"] if p else 0, "label": p["label"] if p else ""}


def valid(e: dict, draws: dict) -> bool:
    """Only well-formed lines for a known game, sent before draw day (the database rules enforce this too)."""
    if e["game"] not in PRIZES or not e["draw"] or not e["uid"] or not e["sys"]:
        return False
    if not clean_name(e["name"]) or e["uid"] in HIDDEN["uids"] or (e["name"] or "").strip().lower() in [n.lower() for n in HIDDEN["names"]]:
        return False
    if e["country"] != PRIZES[e["game"]]["country"]:
        return False
    if e["created"] and e["created"][:10] >= e["draw"]:
        return False
    return len(set(e["nums"])) == len(e["nums"]) > 0


def score(entries: list[dict], results: dict) -> tuple[dict, list]:
    draws = {g: {d["date"]: d for d in results["games"].get(g, {}).get("draws", [])} for g in PRIZES}
    scored = []
    for e in entries:
        if not valid(e, draws):
            continue
        d = draws[e["game"]].get(e["draw"])
        if not d:
            continue  # not drawn yet
        scored.append({**e, **prize_for(e["game"], e["nums"], e["extra"], d)})
    scored.sort(key=lambda x: (x["draw"], x["id"]))
    # Systems are shown as "System 1", "System 2"... per player (in the order they joined), never by name,
    # so nobody can tell how anyone picks their numbers.
    first: dict[tuple, str] = {}
    for e in sorted(entries, key=lambda x: (x.get("created") or "", x["draw"] or "")):
        if e.get("uid") and e.get("sys"):
            first.setdefault((e["uid"], e["sys"]), e.get("created") or "")
    label = {}
    for uid in {u for u, _ in first}:
        for i, (_, sid) in enumerate(sorted(((first[k], k[1]) for k in first if k[0] == uid)), 1):
            label[(uid, sid)] = f"System {i}"
    for s in scored:
        s["sysName"] = label.get((s["uid"], s["sys"]), "System")

    boards, wall = {}, []
    for country in ("CA", "US"):
        season, since = 1, (min((s["draw"] for s in scored if s["country"] == country), default=""))
        rows: dict[str, dict] = {}
        by_draw: dict[str, list] = {}
        for s in scored:
            if s["country"] == country:
                by_draw.setdefault(s["draw"], []).append(s)
        for date in sorted(by_draw):
            big = []
            for s in by_draw[date]:
                key = f"{s['uid']}_{s['sys']}"
                r = rows.setdefault(key, {"key": key, "name": s["name"], "sys": s["sysName"] or "System", "game": s["game"], "won": 0, "draws": 0, "best": 0, "hits": 0})
                r.update(name=s["name"], sys=s["sysName"] or r["sys"])
                r["won"] += s["amount"]; r["draws"] += 1; r["hits"] += s["hits"]; r["best"] = max(r["best"], s["hits"])
                if s["amount"] >= BIG_WIN:
                    big.append(s)
            for s in big:
                wall.append({"name": s["name"], "sys": s["sysName"] or "System", "game": s["game"], "draw": s["draw"], "label": s["label"], "amount": s["amount"], "season": season, "country": country})
            if big:  # a Big Win ends the season: everyone starts fresh from the next day
                season += 1
                since = (dt.date.fromisoformat(date) + dt.timedelta(days=1)).isoformat()
                rows = {}
        ranked = sorted(rows.values(), key=lambda r: (-r["won"], -r["hits"], -r["best"], r["draws"], r["name"].lower()))
        top, ranks = [], {}
        for i, r in enumerate(ranked, 1):
            ranks[r["key"]] = i
            if i <= TOP:
                top.append({"rank": i, "key": r["key"], "name": r["name"], "sys": r["sys"], "game": r["game"], "won": r["won"], "draws": r["draws"], "best": r["best"]})
        boards[country] = {"country": country, "season": season, "since": since or dt.date.today().isoformat(),
                           "updated": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"), "players": len(ranked), "top": top, "ranks": ranks}
    return boards, wall


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--entries", help="read lines from this JSON file instead of Firestore")
    ap.add_argument("--out", default=str(DATA))
    a = ap.parse_args()
    if a.entries:
        entries = json.loads(Path(a.entries).read_text())
    else:
        token = os.environ.get("FIRESTORE_TOKEN", "")
        if not token:
            print("FIRESTORE_TOKEN not set", file=sys.stderr)
            return 1
        entries = fetch_entries(token)
    results = json.loads((DATA / "draws.json").read_text())
    boards, wall = score(entries, results)
    out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
    for c, b in boards.items():
        (out / f"leaderboard-{c}.json").write_text(json.dumps(b, separators=(",", ":")))
    (out / "wall.json").write_text(json.dumps(wall, separators=(",", ":")))
    print(f"{len(entries)} lines read; CA {boards['CA']['players']} players (season {boards['CA']['season']}), "
          f"US {boards['US']['players']} players (season {boards['US']['season']}); {len(wall)} Big Win(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
