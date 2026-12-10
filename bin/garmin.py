#!/usr/bin/env python3
"""garmin.py — Crow reads Korn's Garmin Connect data straight from the source (his ask, 10 Dec 2026).

Uses Garmin's official Personal API (developer.garmin.com/gc-developer-program/personal/).
Read-only: it never posts, edits or uploads anything.

Credentials live in ~/.garmin/ (outside git, like ~/.google/):
  api_key   his Personal API key (made at connect.garmin.com/app/settings/personalApiToken,
            expires 30/90/180/365 days; Garmin emails a week before). NEVER pasted in chat:
            he copies it, then `pbpaste | tr -d '[:space:]' > ~/.garmin/api_key`
  token     the 24h access token traded for the key (no refresh tokens; just trade again)

Usage:
  garmin.py recent [n]     the last n activities (default 10)
  garmin.py today [date]   last night's sleep, HRV, resting HR (default today, Bangkok)
  garmin.py hrv [days]     HRV status per night (default 14)
"""
import datetime as dt
import json
import pathlib
import sys
import time
import urllib.request

HOME = pathlib.Path.home() / ".garmin"
KEY = HOME / "api_key"
TOKEN = HOME / "token"
API = "https://personal.connectapi.garmin.com"
BKK = dt.timezone(dt.timedelta(hours=7))


def token():
    if TOKEN.exists() and time.time() - TOKEN.stat().st_mtime < 23 * 3600:
        return TOKEN.read_text().strip()
    if not KEY.exists():
        sys.exit("No key yet: save it to ~/.garmin/api_key (see the docstring).")
    req = urllib.request.Request(
        API + "/personalapitoken-service/personal-api/personal-api-key/token",
        method="POST", headers={"Authorization": "ApiKey " + KEY.read_text().strip()})
    tok = urllib.request.urlopen(req).read().decode().strip()  # a raw JWT, not JSON
    TOKEN.write_text(tok)
    TOKEN.chmod(0o600)
    return tok


def get(path):
    req = urllib.request.Request(API + path, headers={"Authorization": "Bearer " + token()})
    with urllib.request.urlopen(req) as r:
        body = r.read()
    return json.loads(body) if body.strip() else None


def clock(sec):
    sec = int(sec)
    return f"{sec // 3600}:{sec % 3600 // 60:02d}:{sec % 60:02d}" if sec >= 3600 else f"{sec // 60}:{sec % 60:02d}"


def local(ms):
    return dt.datetime.fromtimestamp(ms / 1000, dt.timezone.utc).strftime("%H:%M")  # Garmin's *Local stamps are local-as-UTC


def recent(n=10):
    acts = get(f"/activitylist-service/activities/search/activities?start=0&limit={max(n, 50)}") or []
    acts.sort(key=lambda a: a["startTimeLocal"], reverse=True)
    for a in acts[:n]:
        km = a["distance"] / 1000
        pace = clock(a["duration"] / km) + "/km" if km > 0.1 else ""
        hr = f"HR {a['averageHR']:.0f}" if a.get("averageHR") else ""
        print(f"{a['startTimeLocal'][:16]}  {a['activityType']['typeKey']:<10} {km:5.2f} km  "
              f"{clock(a['duration']):>8}  {pace:>9}  {hr:<7} {a['activityName']}")


def today(date=None):
    date = date or dt.datetime.now(BKK).strftime("%Y-%m-%d")
    s = get(f"/sleep-service/sleep/dailySleep?date={date}") or {}
    if s.get("sleepTimeSeconds"):
        print(f"Sleep    {clock(s['sleepTimeSeconds'])[:-3]} h  "
              f"({local(s['sleepStartTimestampLocal'])} → {local(s['sleepEndTimestampLocal'])})  "
              f"deep {clock(s.get('deepSleepSeconds') or 0)[:-3]} · REM {clock(s.get('remSleepSeconds') or 0)[:-3]}")
    else:
        print("Sleep    none recorded")
    h = (get(f"/hrv-service/hrv/daily/{date}/{date}") or {}).get("hrvSummaries") or []
    if h:
        h = h[0]
        print(f"HRV      {h.get('lastNightAvg')} ms last night · {h.get('weeklyAvg')} weekly · {h.get('status')}")
    u = get(f"/usersummary-service/usersummary/daily?calendarDate={date}") or {}
    if u.get("restingHeartRate"):
        print(f"RHR      {u['restingHeartRate']} (7-day {u.get('lastSevenDaysAvgRestingHeartRate')})")


def hrv(days=14):
    end = dt.datetime.now(BKK).date()
    start = end - dt.timedelta(days=days - 1)
    for h in (get(f"/hrv-service/hrv/daily/{start}/{end}") or {}).get("hrvSummaries") or []:
        b = h.get("baseline") or {}
        print(f"{h['calendarDate']}  {h.get('lastNightAvg')!s:>4} ms  weekly {h.get('weeklyAvg')!s:>4}  "
              f"{h.get('status', ''):<10} (balanced {b.get('balancedLow')}–{b.get('balancedUpper')})")


if __name__ == "__main__":
    cmd, args = (sys.argv[1], sys.argv[2:]) if len(sys.argv) > 1 else ("", [])
    if cmd == "recent":
        recent(int(args[0]) if args else 10)
    elif cmd == "today":
        today(args[0] if args else None)
    elif cmd == "hrv":
        hrv(int(args[0]) if args else 14)
    else:
        print(__doc__)
