---
name: project-habit-tracker
aliases: ["project-habit-tracker"]
description: Korn's own habit tracker (started 7 Oct 2026, built in VS Code); hard rule — must work with NO Claude/Claude Pro
metadata:
  type: project
---

🌸 **30 Nov 2026 (21:35–22:00): A DIFFERENT TRACKER WAS BUILT, IN THE ROOM, his ask.** Not the 7 Oct standalone app: this one asks him for NOTHING (that's what killed the 7 Oct one) and only reads Crow's existing logs, so it IS wired to the Crow systems, on purpose. **Press the plum blossom** (room scene or side panel) → full-screen page. Pixel scene on top (willow swaying, pond with ripples + the world mirrored, moon/fireflies at night, light follows the Bangkok hour, a koi now and then) whose **plum branch = this month's days** (full bloom = ≥80% of standing habits done · half · bud · bare = missed · outline = never logged); closed days' petals drift on the pond for a week. Charts below on the slate: month map (habits × days, exam/race/trip marks), 7-day consistency lines (strict: unlogged = not done; habit chips toggle), week-by-week small multiples, streaks, day-of-week, habit pairs, own goals set vs done, **honesty meter**, said/did by week, ghost passes + deck boxes, MCQ rolling-20, finished-things-by-hour. Files: `bin/tracker.py` → `ui/public/tracker-data.json` (gitignored, rebuilt by hooks/stop.sh every turn) · `ui/public/pixel/tracker.js` · CSS block "habit tracker" in style.css. Agreed in design talk: scene band on top (charts stay readable), habit colours from the crew palette, unlogged ≠ miss. **The data's weak spot (30 Nov):** of 364 goal rows since 30 Sep, ~198 closed still "open" (journal settled 7% of days, reading 28%) → fix = ask open goals before log-off ([[feedback-goals-today]]). **21:50 BACKFILL from his paper journal** (he tracks reading + journal there; "those are my best habits"): Nov reading done every day except 1, 4, 6, 11, 13, 14 · writing every day except 11, 13, 14, 29 (30th marked done on his 'everyday') · journal every day except 6, 7, 13, 27, 28, 29. Written straight into goals_today.md (no watering). Before Nov those habits are still mostly unlogged; ask him if he wants Oct backfilled too. Test (Vera): does he open it in the next 2 weeks, and do the habits move, not the page.

❌ **DROPPED 7 Oct 14:17, his call** ("isn't really worth the effort… I already have a journal"). Vera agreed it would repeat what he already has, and noted it died the moment it asked something of him (the habit list). **Replaced by the pixel-sprite editor** (picked 14:24; same no-Claude rule, standalone, and its sprites can feed the Room). Parked ideas from that list: the lessons book, a race-day pacer (check the watch first), an argument tree.

Started **Wed 7 Oct 2026, 14:07**, as his "make something" goal for the day. His ask: a widget or website where he tracks habits and their stats, personalised by him. He wants to build it in **VS Code**, not the Room.

**Hard rule (his words):** "not linked to having claude pro… one day I may not have it any longer." So: no Claude API calls, no Agent SDK, no dependency on the Crow Room server or the memory folder. It has to run on its own forever. Plain web tech, and the data is a file HE owns (JSON export/import at minimum).

**Why:** it follows from the AI-risk talk earlier that day (Kurzgesagt video). His read was that AI is a catapult, not a crutch. This tool is meant to prove that: his, standalone, alive without Crow.

**How to apply:**
- Keep it SEPARATE from the Crow systems ([[ghost-deck]], the water log, goals.py, [[ledger-said-did]]). Those are Crow's tools; this one is his. Don't wire them together unless he asks.
- **7 Oct 14:14: he wants to tick from BOTH phone and Mac**, which makes it a sync problem. Crow's pitch (not yet agreed): one PWA on GitHub Pages (he has GitHub: kornkritrse-byte), works offline, with the data as a `habits.json` in a PRIVATE GitHub repo written through the API with a personal token. Ticks are stored as events and merged as a set union, so phone and Mac edits can't clobber each other. Free, no Claude, versioned. The alternatives weighed were Supabase/Firebase (a vendor account and free-tier risk) and a Mac-hosted server (dies when the Mac sleeps or he's off wifi).
- Watch for the classic trap: building the tracker instead of doing the habits. After v1, the test is whether he uses it for 2 weeks.
