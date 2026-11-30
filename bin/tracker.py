#!/usr/bin/env python3
"""tracker.py — the habit tracker's data (Korn's ask, 30 Nov): reads the logs that already
exist and writes ui/public/tracker-data.json for the Room's tracker page. It asks him for
nothing. Run by hooks/stop.sh on every turn, so the page is never more than a turn stale.

Sources (all in the live memory dir):
  goals_today.md        the daily goals: standing habits + his own goals, done/missed/unknown/open
  water_log.md          every finished thing, timestamped (ghost passes, goals, training, said/did)
  mcq_log*.md           every graded MCQ
  ghost_deck.md         the deck's boxes
  ledger_said_did.md    his dated "I'll do X"s and how they went
  reference_upcoming_events.md   exams, races, trips: drawn over the month map

Honesty rule: a goal still "open" when its day closed was never settled. It is NOT a miss
and NOT a done; the page shows it as unlogged.

Usage: tracker.py            write the json
       tracker.py --print    print it instead
"""
import datetime as dt
import json
import pathlib
import re
import sys

REPO = pathlib.Path(__file__).resolve().parent.parent
MEM = pathlib.Path.home() / ".claude/projects" / str(REPO).replace("/", "-") / "memory"
OUT = REPO / "ui/public/tracker-data.json"
BKK = dt.timezone(dt.timedelta(hours=7))
TODAY = (dt.datetime.now(BKK) - dt.timedelta(hours=5)).date()   # a day runs 05:00 → 05:00, like goals.py

HABITS = ["Wake early", "Morning creative writing", "Moving", "Daily journal", "Reading", "Bed by 23:30"]
GOAL = re.compile(r"^- (\d{4}-\d{2}-\d{2}) \| (.+?) \| (open|done|missed|unknown|closed)$")
WATER = re.compile(r"^- (\d{4}-\d{2}-\d{2}) (\d{2}):(\d{2}) \| (\w+) \| (.+)$")
MCQ = re.compile(r"^- (\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}) \| (correct|wrong) \| (.+)$")
LEDGER = re.compile(r"^- \[(.)\] (\d{4}-\d{2}-\d{2}) → (\d{4}-\d{2}-\d{2}) \| (.+)$")
EVENT = re.compile(r"^(\d{4}-\d{2}-\d{2}) \| (.+)$")
RANK = {"done": 3, "missed": 2, "unknown": 1, "open": 0}


def lines(name):
    try:
        return (MEM / name).read_text(encoding="utf-8").splitlines()
    except OSError:
        return []


def habit_of(text):
    if text in HABITS:
        return text
    if text.startswith("Training") or text == "Moving":
        return "Moving"          # a training day's session IS the moving
    return None


def goals():
    days = {}
    for l in lines("goals_today.md"):
        m = GOAL.match(l)
        if not m:
            continue
        date, text, status = m.groups()
        d = days.setdefault(date, {"date": date, "habits": {}, "own": [], "closed": False})
        if status == "closed":
            d["closed"] = True
            continue
        h = habit_of(text)
        if h:
            # Moving + a Training line on one day: the better result stands
            if RANK[status] >= RANK.get(d["habits"].get(h, "open"), -1) or h not in d["habits"]:
                d["habits"][h] = status
        else:
            d["own"].append({"text": text, "status": status})
    out = []
    if days:
        start = dt.date.fromisoformat(min(days))
        for i in range((TODAY - start).days + 1):
            date = (start + dt.timedelta(days=i)).isoformat()
            out.append(days.get(date, {"date": date, "habits": {}, "own": [], "closed": False}))
    return out


def water():
    rows = []
    for l in lines("water_log.md"):
        m = WATER.match(l)
        if m:
            rows.append({"date": m[1], "hour": int(m[2]), "kind": m[4]})
    return rows


def mcq():
    rows = []
    for name in ("mcq_log_archive.md", "mcq_log.md"):
        for l in lines(name):
            m = MCQ.match(l)
            if m:
                rows.append({"date": m[1], "time": m[2], "ok": m[3] == "correct"})
    rows.sort(key=lambda r: (r["date"], r["time"]))
    return rows


def deck():
    boxes, subjects = {}, {}
    for l in lines("ghost_deck.md"):
        m = re.match(r"^- \d{4}-\d{2}-\d{2} \| box (\d) \| ([^|]+?) \|", l)
        if m:
            boxes[m[1]] = boxes.get(m[1], 0) + 1
            subj = m[2].split()[0]
            subjects[subj] = subjects.get(subj, 0) + 1
    return {"boxes": boxes, "subjects": subjects}


def ledger():
    out = []
    for l in lines("ledger_said_did.md"):
        m = LEDGER.match(l)
        if m:
            mark = {"x": "kept", "-": "broken", "~": "partly", " ": "open"}.get(m[1], "open")
            out.append({"said": m[2], "due": m[3], "status": mark})
    return out


def events():
    out = []
    for l in lines("reference_upcoming_events.md"):
        m = EVENT.match(l)
        if m:
            title = re.sub(r"\[\[.*?\]\]|\*\*", "", m[2]).strip()
            kind = "exam" if re.search(r"FINAL|MIDTERM", title) else "race" if re.search(r"RACE|MARATHON", title) else "event"
            out.append({"date": m[1], "title": title[:90], "kind": kind})
    return sorted(out, key=lambda e: e["date"])


def main():
    data = {"generated": dt.datetime.now(BKK).isoformat(timespec="minutes"), "today": TODAY.isoformat(),
            "habits": HABITS, "days": goals(), "water": water(), "mcq": mcq(), "deck": deck(),
            "ledger": ledger(), "events": events()}
    text = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    if "--print" in sys.argv:
        print(text)
    else:
        OUT.write_text(text, encoding="utf-8")


if __name__ == "__main__":
    main()
