---
name: reference-garmin-api
aliases: ["garmin api"]
description: Garmin Connect Personal API wired up 10 Dec 2026 — bin/garmin.py reads his runs, sleep, HRV, resting HR straight from his watch's account
metadata:
  type: reference
---

`bin/garmin.py` (built 10 Dec 2026, his ask): `recent [n]` · `today [date]` (sleep, HRV, RHR) · `hrv [days]`. Read-only. Uses Garmin's official Personal API (developer.garmin.com/gc-developer-program/personal/), with a Swagger list of ~28 endpoints (activities, .FIT download, sleep, HRV, Body Battery, stress, VO2 max "maxmet", fitness age, HR zones, steps, weight).

- Key: `~/.garmin/api_key` (600). It goes in from his CLIPBOARD (`pbpaste`), never pasted in chat. He also keeps a copy in Apple Notes. It expires 30/90/180/365 days after creation (expiry unknown, so ask if calls start failing with 401); Garmin emails him a week before.
- Token: POST the key → a raw JWT (NOT JSON), valid 24h, no refresh; cached `~/.garmin/token` and re-traded after 23h.
- ⚠️ He has TWO Garmin accounts. The OLD Gmail's one stops at Apr 2025 (its key: he should delete it on Garmin's side). The right one = Korn's FR165, 50 activities.
- `*TimestampLocal` fields are local time stored as if it were UTC, so format them in UTC.
- Supersedes [[project-training-plan]]'s "Strava as the hub" idea for reading data; `bin/strava.py` was never set up.
- ⚠️ Lying awake in bed reads as SLEEP on his watch (10 Dec: watch said 09:00, he was awake earlier, his word). The sleep END time doesn't prove a late wake-up, so ask before calling it.
