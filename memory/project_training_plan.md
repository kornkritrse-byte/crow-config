---
name: project-training-plan
aliases: ["project-training-plan"]
description: "Korn's training plan — leaner-only since 2026-08-23; RACES: 10K 13 Dec + HALF MARATHON จอมบึง 17 Jan 2027; 15 Nov: fixed weekly calendar DROPPED, now targets not days — 5 runs/wk, 40 km/wk, 1 long run, intervals in the mix"
metadata:
  node_type: memory
  type: project
  originSessionId: 6b179f8b-0d5d-4b21-b9e8-8a36a0feb75f
  modified: 2026-11-15T06:41:52.749Z
---

## 🗓️ 2026-12-06 (11:30): PLAN SCRAPPED IN FULL, his call
"didnt I tell you to scrap all the things youve written before and ill tell you as the days go?" — the 30 Nov calendar delete meant the whole plan. `ui/road-plan.json` now holds past sessions + the two races only, so the flower/board stop seeding plan runs. **No prescribed sessions: he calls runs day by day.**

## 🗓️ 2026-11-30 (20:38): RUN PLAN DELETED FROM THE LIFE CALENDAR, his call
"delete all the run plan for now": Crow deleted the recurring Mon/Sat gym+easy series (`uma9du18pgcevek9u6khhgt9n0`, whole series incl. past instances) + ⚡ 3×2 km (2 Dec) + 🛣️ rehearsal #2 (6 Dec) + ⚡ sharpener (9 Dec) + 🐢 race-week easy (11 Dec). KEPT: 🏁 10K 13 Dec + 🏃 half 17 Jan. Context: he said the calendar hasn't been "that present in my life" and is rebuilding it around locked commitments (Khao Yai 14–16 Dec, Tattoo Colour 19 Dec). road-plan.json untouched. Tue 1 Dec AM: track intervals in the new shoes (ledger). 20:43: NEW recurring 'Long run' every Wednesday 06:00–10:00 (block incl. travel + shower) from Wed 9 Dec, no end date (event `vrdkscg0p9j97banaifhc3bmms`). Started 9 Dec, not 2 Dec (FN201 final 09:00). Watch: Wed 9 Dec is 4 days before the 10K; Wed 16 Dec falls in Khao Yai; Wed 13 Jan is 4 days before the half.

## 🔁 2026-11-15 (13:40) — FIXED CALENDAR DROPPED, his call: targets not days
**`road-plan.json` / the Life calendar's Mon/Wed/Sat/Sun structure is no longer the operating plan.** His words: "hard to follow a set calendar when events come up at random." He's not abandoning structure — he's replacing day-fixed slots with weekly TARGETS: **5 runs/week, 40 km/week total, one long run every week**, intervals/quality worked into the mix (not yet pinned to a method or day). Days move around real life (uni, friends, unplanned group runs); the weekly totals are the actual commitment. **Don't check him against which day he ran — check the weekly total and whether a long run + some interval work happened.** `road-plan.json` keeps the race-week taper/rehearsal dates (useful) but its day-by-day labels for ordinary weeks are no longer binding.
- Earlier same-session note (11:40, now folded into this): long runs had already drifted to Wednesday (with a friend) — last 3 Wednesdays ~10K, 13K, then 21K (11 Nov, see "unplanned half" below — actually the new normal). That observation is subsumed by the broader shift above: no fixed day at all now, just weekly totals.

## 🏃 2026-11-11 (Wed) — UNPLANNED HALF #2 with a friend (reported 15:33)
- **Half marathon in 2:10 (~6:10/km), ~150 bpm avg (his number), legs "way better than the last time".** Last half = 21.5 km @ 6:39 on 17 Sep (~2:23), so ~13 min faster at what reads as an easy HR (guess: max HR not confirmed on the Garmin).
- It REPLACED the planned quality session (5 × 1 km @ I), the only interval day in W6. Second unplanned half (same shape as 17 Sep). Sun 15 Nov long 14 km still on the plan.

## 🔌 Strava connection — PARKED 6 Nov 2026 21:57 (his call: "I need a subscription for it...fuck it")
- Creating a Strava API app asked him for a subscription → dropped. `bin/strava.py` (read-only: setup / recent / pbs, creds in ~/.strava/) is on disk and tested offline only, never connected. Don't re-pitch it; it works if he ever has a subscription.
- Free path for PBs/runs: a **Garmin Connect screenshot** (Personal Records) dropped into the Room. **PBs (his report, 6 Nov 21:58, from Garmin/Strava, dates not given): 5K 24:52 (4:58/km, "on a whim", soft) · 10K 54:12 (5:25/km).** 10K race target 48:00 = 4:48/km, so 6:12 off the PB in 5 weeks on paper; only realistic if his true 5K is ~23:00 (guess from the 4:09–4:15 starts), which no TT has proven yet.

## ⏱️ 2026-11-05 — 5K TT #2: BLEW UP THE SAME WAY (reported 6 Nov 21:50)
- **2.5 km @ 4:09/km, then stopped** ("no way we finishing this without sacrificing something that could hurt" the Fri 6 Nov long run; he ran 13 km Fri). Bad sleep the night before.
- **Same shape as 14 Oct** (3.51 km @ 4:15, stopped): a start ~40 s/km faster than the sub-24:00 target (4:48/km). Two TTs, zero clean baselines. Fix = a Garmin pace alert / capped first 2 km, not more fitness. Not re-dated yet.

## ⏱️ 2026-10-13/14 — 5K TT: BLEW UP, NO CLEAN BASELINE (reported 16 Oct 14:39)
- 📈 **Volume, his report 7 Nov 2026: ~35 km/week for the last month** (≈ mid-Oct → early Nov). Plan converted (Crow estimate, easy ≈ 6:00/km): ~35 km W46–W48, taper ~25–30 for the 10K, peak ~35–40 (20 Dec → 3 Jan). So he's ALREADY at block volume: next weeks = hold, not build; the long run is what grows.
- **Strava: 3.51 km @ 4:15/km (~14:55), then stopped.** Run in Bangkok: the Pattaya trip didn't happen. He logs runs on **Strava**. Volume: **30+ km week 5–11 Oct, ~30 again 12–18 Oct** (his words), which is roughly plan level for W1–W2. 4:12 = **21:00 5K pace**, ~55 s/km faster than the 27 Aug TT (25:30) and faster than the 4 Nov milestone (sub-24:00 = 4:48). Probably anchored on the 7 Oct strides @ 4:00. Exact date not given (Pattaya trip cancelled).
- **Read (guess):** a pacing failure, not a fitness one. Holding 4:12 for 3.6 km means fitness moved a lot since August; true 5K now maybe **~22:30–23:30**. If so, the 10K 48:00 target (4:48) is on track. Re-set paces only off a CLEAN effort → the **4 Nov TT** with a pace cap on the first 3 km.
- ⌚ **Watch: Garmin Forerunner 165** (new, Oct 2026) replaces the Suunto. Use pace alerts / workouts to cap TT starts; HRV status needs ~3 weeks of sleep wear to baseline. He sleeps in it (bed 22:26 on 15 Oct). **Garmin VO2max 55 on 16 Oct**: a new-watch estimate, likely optimistic (it implies a ~20:00 5K and he blew up at 21:15 pace). Do NOT pace off it or off the watch race predictor until it has a few weeks of data; check the max HR setting. **16 Oct: he ran Garmin's suggested 30′ @ 5:30 on a plan off-day.** Garmin daily suggestions run off that VO2max, so they will push pace too hard; the plan decides the day.

## 🗓️ 2026-10-04 — RE-DAYED BY KORN + slow rebuild (CURRENT STRUCTURE, supersedes the Sun-long/Thu-quality layout below)
- 🏠 **17 Oct 2026: gym membership CANCELLED, his call** ("what I have at home is sufficient"; he hadn't been going more than once a week for a while). Mon + Sat = **home strength + easy run (outdoors)**. The gym/treadmill/Jetts lines below are history. Watch: was he skipping the gym or skipping the lifting? If home sessions also run at once a week, it was the lifting.
- **His week:** **Mon + Sat** gym + easy treadmill (uni days) · **Wed** quality · **SUN** long run. Four runs/wk. Chosen by him 14:40–14:49 Sun 4 Oct, the first day after midterms.
- **Long run = SUNDAY, 05:30** (05:00 on rehearsals). He first picked Friday (would skip/go late to EL), then at 14:49 moved it to Sunday himself: "so if I do go to class I can have energy". Matches both races' weekday. Friday is now free of training except race-week easy runs.
- **W1 (5–10 Oct) = rebuild, his ask:** "take it slow… haven't ran in a bit" (last run 1 Oct). No TT that week: easy 25′/30′ on gym days, Wed easy 30′ + strides, Sun 11 Oct 8 km.
- **TTs:** Wed 14 Oct (re-baseline; re-set all paces from it) · Wed 4 Nov (sub-24:00 milestone, cutback week).
- **Long runs (Sun):** 8 (11 Oct) → 10 → 12 → 13 → 10 cutback → 14 → 15 → **16 (29 Nov, race-time rehearsal #1)** → 12 (6 Dec, rehearsal #2) → race week: Fri 11 Dec easy 20′, Sat 12 rest, **Sun 13 Dec race**.
- **Source of truth = `crow-config/ui/road-plan.json`** (feeds goals.py's training blossom). The Road to Chombueng ARTIFACT is now STALE on weekdays; don't trust its calendar view. The half block (W11–W15) was shifted mechanically to the same weekdays, content unchanged: review it after the 10K. Half long runs back on the original Sundays (20 Dec, 27 Dec, 3 Jan 19 km, 10 Jan).
- **On the Life calendar (4 Oct):** recurring "🏋️ Gym + easy treadmill" Mon+Sat 17:30 (placeholder time, per-week minutes in the description; until 7 Dec), Wed quality 18:00, Sun long 05:30 (05:00 on rehearsals), TTs red. Event ids: recurring gym `uma9du18pgcevek9u6khhgt9n0`.

## 🏃 2026-09-27: HALF MARATHON ADDED (Sun 17 Jan 2027, จอมบึง / Chombueng, Ratchaburi)
**How it happened (his correction, 27 Sep 01:50):** Korn talked about running a lot with his dad and never proposed a race. **His dad got back into running because of it**, signed up for races himself, then called one afternoon: "hey, sign up too", and signed Korn up. So Korn's influence was indirect: **he got his dad running again.** The race itself was his dad's invitation, which Korn accepted. (Crow first read "with me nudging him" as "Korn pushed for it". Wrong, see [[crow-error-log]].)
- 👨 **His dad is running Chombueng too** (confirmed 27 Sep). He's the likely source for bib pickup and race-morning logistics for both races.
- **Race calendar now:** 10K Samitivej **Sun 13 Dec** (target 48:00) → **half marathon 35 days later.** They fit: the 10K becomes a fitness check inside the half build, not a competing goal.
- **Runway:** training resumes after midterms (BA202 is 4 Oct) → **~15 weeks** to 17 Jan. His longest run is **21.5 km** (unplanned, 17 Sep, 6:39/km; see the bottom of this file), and his easy pace is 6:30–7:00/km. Finishing a half from a 12k base in 15 weeks is realistic. The thing that decides it is the **weekly long run**, which the current plan (2 runs + 2 treadmill after lifting, all 30–40 min) **doesn't have**.
- ⚠️ **Ankle tendon (torn 2024):** the long-run ramp is where it's most likely to flare. Build the long run by ~1–2 km/week with a cutback week every 3rd–4th week, peaking around 18–19 km ~3 weeks out (late Dec).
- ⚠️ The 5k-in-20:00 goal assumed speed work. With two races on the calendar, **endurance leads until 17 Jan** and 20:00 waits.
- 🎯 **Goal: under 2:00** (his call 27 Sep: "better too high than too low") = **5:41/km average.** Estimated from his 25:30 5k TT (Riegel): **~1:57–2:01 if the endurance were trained**, so the goal is realistic, not a reach. His 10K target of 48:00 implies ~1:46, so sub-2 is actually the softer of his two race goals. What decides it is **long runs, not speed**.
  - 🎯 **29 Oct 16:14, his update: aiming 5:30/km or less for the half (~1:56).** Evidence he gave: many 40′ runs @ 5:30 feeling great; 10K @ ~6:00 on 28 Oct calm, could have kept going. Consistent with his 48:00 10K target (~1:46 implied), so not a reach. 👟 Race/tempo shoe hunt (wide feet, midfoot striker, wants a plate; no Adidas/Asics/Puma): Crow's read = Saucony Endorphin Speed 5 (94 mm forefoot, stable, nylon plate) or NB SC Elite v5; Rocket X3 narrow toe box (try on, ½ up); Alphafly 3 + Cielo X1 = wrong for his pace/stability. He's deciding.
  - 👟 **29 Nov 2026: BOUGHT Hoka Cielo X3** (shopping with his dad, the dad's indirect way). ONE pair, for race AND tempo days (his correction: "only got one shoe"). Break-in: Wed 2 Dec 3×2 km (after the FN201 final, if run) · Sun 6 Dec 12 km race-time rehearsal #2 = the real test · Wed 9 Dec sharpener. This is the line Crow had called wrong for his pace/stability (X1, 29 Oct); X3 specs unverified. 10K is 13 Dec, so: break them in on the Wed quality sessions + one long run, never debut on race day.
- 👨 **Dad IS running Chombueng**, but Korn runs his own race ("respectfully hes kinda ass"). Don't plan joint long runs.
- 🗓️ On the **Life calendar** (event id `lr4fvram3ocohcu9e84qb5oc1k`, all-day 17 Jan).
- Open: Chombueng course and start-time details not checked yet (guess: a very early start; verify before planning race morning). Bib pickup for both races.

## 🛣️ 2026-09-27 (13:40) — "ROAD TO CHOMBUENG" BUILT: the full half-marathon plan now exists
Korn asked for "something huge, cool, complex… not midterms" and said he wouldn't reply. Crow built the missing long-run plan as a live artifact: **https://claude.ai/artifact/GBJnc3PqNDccbE3t1ebQgK** (files in the session scratchpad, `road/`).
- **16 weeks, W0 28 Sep → W15 race 17 Jan.** W0 = exam hold (2 × easy 30′). TT **Thu 8 Oct** (re-baseline) and **Thu 29 Oct** (sub-24:00 milestone). Long run 10 → 16 km (W7) → cutback → 10K race 13 Dec → **18 km (27 Dec) → 19 km with last 6 @ half pace (3 Jan)** → taper. Rehearsals at race time (eat 03:30, run 05:00) on 29 Nov + 6 Dec. Gel at 45′ from W5.
- ⚠️ **Structural change, Crow's call, not yet seen by Korn: long run moved Sat → SUNDAY and quality → THURSDAY**, because AC311 is on Saturday 09:00 from 3 Oct and both races are Sundays. The page has a toggle back to Saturday. **Ask him if it fits.**
- Engine seeded at VDOT 38.3 (25:00 true 5K). Goals stored: 10K 48:00 (needs VDOT ~42.0, a +3.7 gap) · half 1:59:30 (needs ~36.6, **already covered**, so distance is what's missing).
- The page's `db` holds his logs (`runs/<YYYY-MM-DD>`: status, km, sec, hr, rpe, knee 0–3, notes) + `profile/main`. **Crow can read them with ArtifactData `list` on collection `runs`**, so read before asking him how training went.
- Also: Bangkok heat correction (temp+dew point rule of thumb), Banister fitness/fatigue/form, acute:chronic, knee watch (flags a knee ≥2 on a run under 12 km), race split cards + race-morning timelines, and "Ask Crow" (sample capability).
- Open: Chombueng start time and whether they drive the same morning or sleep there (the page takes both as inputs).

## ⚠️ 2026-08-23 — GOAL CHANGED, July plan superseded

**The July plan lapsed.** Started 2026-07-03, ran through the month on the Life calendar, then the scheduled **early-Aug re-plan never happened** and August went unstructured. Korn's own named pattern — "no structure means no pull". Do not treat the July programming below as live.

### New goal: **leaner only.**
Climber-physique shaping is **DROPPED** (his call, 23 Aug). No pull-bias, no chest/arm restriction.
**Consequence:** the weight work is now **muscle retention in a calorie deficit**, not hypertrophy steering → **full-body, compound-led**, NOT the July Pull A / Pull B split.

### Locked 2026-08-23
- **4 days/week: 2 gym + 2 runs** (unchanged frequency).
- **Gym day = 1 hr weight training + 1 hr cardio.** ~2 hrs per visit. He may vary the split on the day.
- ✅ **Run structure: SET 27 Aug 2026** off the real 25:30 TT — see the pace table below.
- **Running goal: 5k in 20:00** (4:00/km). Horizon goal, **no date attached.** Needs a near milestone 6–8 weeks out or it never gets measured.
- **Session timing: per-day**, placed into timetable gaps once the class schedule lands ([[project-midterms]]). Not a fixed 6pm block like July.
- **Diet:** modest deficit, protein high enough to retain muscle. Revisit with current weight.

### 🏃 RUNNING BASELINE (given 23 Aug)
- **"Fastest 5k" = 27:06 — but it was a split inside a 12k run, never a time-trial effort.** So it is NOT his 5k ability; a fresh all-out 5k is realistically **~25:00–26:00**. Get a real TT before programming off any number.
- **Best 10k: 6:10/km pace (~61:40)** — added 23 Aug as a second/nearer goal.
- ⚠️ **NONE of his numbers are real efforts.** 6:10/km for 10k is *slower per km* than the 5:25/km he held for a 5k split inside a 12k — physiologically backwards if both were maximal. So the 10k was a comfortable run too. **His true 10k is well under 61:40.** Do not program off these numbers; get a real TT.
- **Easy pace 6:30–7:00/km.**
- **Running 1–2×/week currently** — so some training DID survive August.
- **Tracks on a Suunto watch** → pace-based targets are usable.
- **Injury:** tore an ankle tendon ~2 years ago (2024), no current pain, considers himself clear. He'll report if it flares. → ramp volume gradually; this is the thing most likely to resurface when intensity rises.
- **Stats 23 Aug: 64kg / 168cm** (down 1kg from the July 65kg baseline), **12–15% body fat — SCAN-BACKED, treat as data** (body scan a while ago; he has consistently hovered in that range and is confident he's not fatter now, likely marginally leaner). BMI 22.7.
- **Gym has everything needed incl. treadmills** — his call: treadmill run AFTER lifting on gym days. This is how he gets to 4 runs/week at zero extra time cost.

### ⚠️ THE 20:00 PROBLEM — volume, not time horizon
20:00 for 5k = 4:00/km. From ~25:30 that's ~1:05/km of improvement — roughly a 15-point VDOT jump (~35 → ~50). Being 19 with a 12k base genuinely helps. **But almost nobody runs 20:00 on 2 runs/week.** People who do it typically run 4–6×/week. **On 2 runs/week the goal is likely unreachable at any time horizon** — that's the honest read, raised with him 23 Aug.

**RESOLVED 23 Aug:** the gym cardio hour becomes a **treadmill run after lifting** → **4 runs/week** at zero extra time cost. That makes 20:00 a real 12–18 month project instead of a fantasy.

### ⚠️ THE LEANNESS / PERFORMANCE CONFLICT (raised 23 Aug)
At **64kg and a claimed 12–15% BF he is already lean** — if that number is accurate, "get leaner" is nearly done and further deficit costs recovery, running performance, and focus. His July note said fat sits at the waist, which hints the true figure is higher (self-estimates usually are). **Get the measurement method before acting on it.**

**⚠️ THE GOAL IS NEARLY ALREADY MET.** Scan-backed 12–15% at 64kg means "get leaner" has ~2–3% of runway left, not 10. Below ~12% the cost curve turns sharply (recovery, running, focus) for a difference almost nobody notices. **NO deliberate dieting. Ever, at this composition, unless a fresh scan says otherwise.**

**➡️ METRIC CHANGE (agreed 23 Aug): success is measured by 5k TIME, not by the scale or body fat.** At his composition the scale is a noisy, misleading signal that will demoralise him for no reason. The running goal is the one with real runway and a clean metric.

**A deficit and a 5k goal pull against each other**, and he'd be stacking THREE stressors at once: added running volume + calorie deficit + exam stress. **Recommendation: eat at MAINTENANCE through 27 Sep, protein ~100–110g/day.** Going 2 → 4 runs/week creates ~800–1000 kcal/week of deficit *by itself* (~0.1kg/wk fat loss) without touching food or costing study energy. Re-assess the diet after midterms.

### 🗓️ THE TRAINING WEEK (designed 23 Aug, fits the class timetable in [[project-midterms]])
| Day | Session |
|---|---|
| **Mon** | Class 9–16 → **lift 1hr + easy treadmill 30–40min (zone 2)** |
| **Tue** | MK 9–12 → **STUDY, no training** |
| **Wed** | Class 9–16 → **lift 1hr + easy treadmill 30–40min (zone 2)** |
| **Thu** | Full study day — no training |
| **Fri** | EL 9–12 → **STUDY, no training** |
| **Sat** | **LONG run 60–75min (morning)** → full study day |
| **Sun** | **QUALITY run (morning)** → full study day |

**Why this allocation:** treadmill runs come *after lifting* on tired legs → they must be **easy zone-2 only**. Never program intervals there. The two fresh outdoor slots carry the quality work and the long run.

⚠️ **REVISED 23 Aug — outdoor runs moved from Tue/Fri evenings to Sat/Sun MORNINGS.** Reason: he revealed that 1–2 weeks out from an exam he studies **until midnight–1am**. Tue/Fri evening runs would be the first thing crushed by that, exactly when it matters most. Weekend mornings instead:
- He's home, in his own neighbourhood (where the July plan already put his runs).
- Bangkok mornings are **much cooler** — meaningfully faster, safer running.
- Tue/Fri evenings freed entirely for the long social study sessions.
- Costs ~1.5 hrs off Saturday's study day; buys two whole evenings back.
✅ **Gym at Jetts Phayathai is ON the Airport Link** = his commute line, so Mon/Wed gym costs near-zero extra transit. This is what makes the Mon/Wed placement hold.

**⚠️ RAMP — do not jump straight to 4 runs.** He's at 1–2/wk with an old ankle tendon tear. Week 1: 3 runs (one of them the 5k TT). Week 2: 3 runs. Week 3 onward: 4 runs.


## 🏃 RUN STRUCTURE — SET 2026-08-27, off the real 25:30 baseline

**The blocker is gone.** 5k TT run Thu 27 Aug 06:30: **25:30 = 5:06/km.** He positive-split it ("started off the run way too fast"), so **true current fitness is ~24:45–25:00.** All paces below are derived from **25:00**, not from the 25:30 he actually ran. ≈ VDOT 37–38.

### Paces — the whole point of the time trial
| Session | Pace | Feel |
|---|---|---|
| **Easy / zone 2 / long** | **6:30–7:00 /km** | full sentences, nose-breathable. His own stated easy pace — unchanged, it was right. |
| **Threshold (tempo)** | **5:10–5:20 /km** | comfortably hard. Could hold ~40 min in theory; he runs 20. |
| **Interval (VO2)** | **4:45–4:55 /km** | hard, 3-min reps only. |
| **Strides** | ~4:15–4:30 /km | 20 s, relaxed and fast, never a sprint. |
| *(current 5k race pace)* | *5:00–5:06 /km* | *for reference — do not train here* |

### The week (paces plugged into the 23 Aug shape — the shape does not change)
- **Mon + Wed** — after lifting, treadmill **30–40 min @ 6:30–7:00**. ⛔ **Zone 2 ONLY. Never intervals here** — pre-fatigued legs plus an old ankle tendon tear is exactly how that injury comes back.
- **Sat 06:30** — **long run 60–75 min @ 6:30–7:00.** This is the 10k engine. Conversational the whole way.
- **Sun 06:30** — **the one quality session.** Rotate A→B→C→D week to week. **Do not progress the numbers — this is maintenance until 27 Sep, deliberately.**

| | Sunday quality rotation |
|---|---|
| **A** | 2 × 10 min @ **5:10–5:20**, 3 min easy jog between |
| **B** | 5 × 3 min @ **4:45–4:55**, 2 min jog between |
| **C** | 20 min continuous @ **5:20**, then 6 × 20 s strides |
| **D** | fartlek — 8 × (1 min hard / 2 min easy), by feel, no watch |

**Rotation position:** A ran Sun 6 Sep → B ran Sun 13 Sep (see result below).

### 📊 Sun 13 Sep — Rotation B, actual (from Morning_Run.fit)
Ran 06:05, 6.36km/35:44 total. Warmup 1.4km@7:21/km, then 5 reps: 4:26, 4:11, 4:03, **3:55**, 4:11/km (jogs 7:00–11:20/km between). **Prescribed was 4:45–4:55/km — every rep ran 20–60s/km faster, and paces got faster through the set**, not maintained. His read: felt controlled, didn't gas out; rep pace "4:30 felt off so I pushed it." No HR data (watch not paired to a strap that day).
⚠️ **Third self-directed intensity override this month** (10 Sep sub-60 10k float, 12 Sep cadence-stack float, now this one actually executed). Possible reads: (a) the 27 Aug baseline is stale and his body knows it, (b) same execute-before-setup pattern as the FN201 misses. Not resolved — his call, not a verdict.

### 📏 13 Sep — Korn's stated policy going forward
"Use your given numbers as a baseline. If I can push with comfort I will, but if I can't I'll just go along with the numbers you've prescribed." ⚠️ **Flagged to him as underspecified**: today's reps were reported "comfortable" and were already 20–60s/km over prescription, so as stated the policy has no actual fallback branch — asked him what "can't" would look like. Unresolved. Until defined, read pace overruns as him exercising this policy, not as a lapse — but the discipline question from the entry above still stands independently.

### ⚠️ 13 Sep — ANKLE: STOP FLAGGING IT REFLEXIVELY
Korn's own words: **"my ankle is 100% fine... nothing has felt off since it healed... dont worry about it at all."** Stated emphatically, twice, unprompted follow-up. **Do not lead with the ankle-injury angle every time his pace runs hot going forward** — he has better data on his own body than a splits file does. If pace deviations keep happening, frame it as plan-adherence/pacing-discipline, not injury risk, unless he reports something new himself.

Every session: **10–15 min easy warm-up + 4 strides** before anything hard. Non-negotiable with that ankle.

### 🎯 THE RULE THAT COMES OUT OF THE TT — first km is the slowest km
He blew the pacing by going out hot. **Every run, easy or hard, starts slower than goal pace and gets faster.** If km 1 is the fastest km, the session was run wrong regardless of the average.
⚠️ **This is the same failure as his FN201 misses** — executing before setting up. Worth naming to him if it recurs; it may be one pattern, not two.

### Milestones
- **27 Aug 2026 — 25:30** (soft; positive-split). Baseline set.
- **PB on record (reported 6 Nov): 5K 24:52 · 10K 54:12.** Both likely soft.
- **Late Oct — sub-24:00.** The near milestone. Reachable on this structure once the post-midterm ramp starts.
- **20:00 — 12–18 months**, and only on 4–6 runs/week sustained. Told to him 27 Aug. **He should not be carrying this as a near-term target.**

### ⛔ Do not re-test before 27 Sep
A second TT costs a session, adds stress, and changes no decision. The 25:30 is soft by ~30–45 s and that is *fine* — it is a floor to program from, not a verdict. **Next time trial: after the last exam.**

⚠️ **10 Sep — he floated a sub-60 10k attempt AND cadence-form work stacked onto Sat 12 Sep**, which is supposed to be the easy long run. Flagged plainly: breaks the no-retest rule, and stacking a new motor pattern (cadence) with a max effort on the tendon-history joint is the exact combo most likely to aggravate it — same shape as the 21km-cold impulse he caught himself on 8 Sep. **His response: "ok bet ill keep that in mind" — not a firm reversal, not a commitment either.**

✅ **RESOLVED 12 Sep — the flag did NOT materialize.** He ran the Sat 12 Sep 10k easy: **6:44/km, "really chill," no mouth breathing.** Right in the 6:30–7:00 easy band despite him calling it "zone 3–4" — breathing/feel says zone 2, which is the correct call for this session regardless of the label. No sub-60 attempt, no cadence stacking. Ran evening instead of the planned 06:30 morning slot — timing shifted, execution was right.

### Ramp position
Week of 24 Aug = week 1 (3 runs — TT Thu 27, easy Sat 29, easy Sun 30 ✅). Week of 31 Aug = week 2 (3 runs). **Week of 7 Sep onward = 4 runs.** Then the exam taper 17–27 Sep (two easy 30 min runs only, Mon 21 + Thu 24) already agreed above.

### 🎯 5k AND 10k ARE ONE GOAL, NOT TWO
For most runners 10k pace ≈ 5k pace + ~15–20 s/km. **A 20:00 5k (4:00/km) ≈ a 41–42 min 10k** — the same fitness, two readings. Training for one trains the other; there is no conflict and no split focus. The week already covers both: the **Friday long run (60–75 min) is the 10k engine**, the Tuesday quality session sharpens the 5k.

**Testing:** ONE time trial during midterms — **5k TT moved to Sat 29 Aug 2026, morning** (was Tue 25 Aug — he has a **basketball game Tue afternoon**). Saturday because Friday carries no training, and a Bangkok morning is far cooler. Sunday's quality run becomes the easy/long one that week.
- **Pacing plan given: NEGATIVE SPLIT.** km1 5:20–5:25 → km2 5:15 → km3 5:10 → km4 5:05 → km5 empty it. Projected ≈ **25:45**. First-ever max effort → the failure mode is going out too fast and blowing at 3k, which produces a fake-low number.
- **Week 1 (24–30 Aug):** Mon 24 lift + easy treadmill · **Tue 25 = BASKETBALL GAME (afternoon) — no study block, no run** · Wed 26 lift + easy treadmill · **Sat 29 = 5k TT** · Sun 30 easy 40min. = 3 runs + the TT, matching the ramp.
- ⚠️ **Basketball is unprogrammed load and is far harder on his ankle than running is** (cutting, landing, eccentric stress — [[project-training-plan]] injury note). **ANSWERED 23 Aug: seasonal, ~3 games left** (Tue 25 Aug + two more) then out of the picture. Short-lived → don't restructure around it; just **don't stack — a game day IS that day's training.** His read on his body: "calm from hoops, no worries... think so" — note the hedge; the ankle is the one thing he agreed to report.
- ⚠️ **Bangkok late-August heat/humidity will suppress the number, possibly by 30–60s+.** Run it as late in the evening as practical. Read the result as a floor, not a ceiling.
- Course: **track or an uninterrupted loop — no traffic lights.** Warm up 10–15 min easy + 4 strides; do NOT start cold (old ankle tendon). Do NOT add a 10k TT before 27 Sep — a second hard test costs a session and adds stress for no decision value. Test the 10k after exams; set both targets off the 5k TT number.

### ✅ PLACED ON THE CALENDAR 24 Aug 2026 (it had NEVER been placed before)
The 23 Aug design existed only in this file — **zero training events were on the Life calendar.** Now built, Sage/green (2), notificationLevel NONE:
- 🏋️ **Gym Mon + Wed 17:30–19:30**, weekly to 16 Sep, Jetts Phayathai. Lift (no legs) + 30–40min easy zone-2 treadmill.
- 🏃 **5k TT Sat 29 Aug 06:30** (red) — negative-split pacing plan is in the event description.
- 🏃 Sun 30 Aug easy 40min · Long run Sat 06:30 (5 + 12 Sep) · Quality run Sun 06:30 (6 + 13 Sep).
- ⚠️ **Mon 24 Aug = lift only, no treadmill** (his call) — noted in the event description.

**EXAM-PERIOD TAPER — Crow's call 24 Aug, flagged to him as a decision he can overrule:**
No gym, no quality work **17–27 Sep**. Two easy 30min runs only: **Mon 21 + Thu 24 Sep** (the two free days). Normal training resumes after 27 Sep — that's the ramp point.
- **No run Sat 19 Sep** — MK201 exam next day, that day is fully committed to it.
- Rationale: training is the stated dependent variable and this is the designated cut. Made it a decision, not a collapse.

⚠️ **Sat long run collides with AC311 from 3 Oct** — AC311 moves to Saturday 09:00–12:00 for sessions 8–15 ([[project-midterms]]). A 06:30 long run still fits before a 09:00 class, but only just. Revisit after 27 Sep.

## 🏁 RACE ON THE CALENDAR — 10K, SUN 13 DEC 2026 (told to Crow 27 Aug evening)

**This is the single most useful thing that has happened to this plan.** The file's own diagnosis was that the 20:00 5k is a horizon goal with *no date attached*, and that it "needs a near milestone 6–8 weeks out or it never gets measured." **The race is that milestone, and it is externally dated — he cannot quietly let it slide the way the early-Aug re-plan slid.** The number matters less than the date.

### The maths
- Baseline 27 Aug: **5k ≈ 25:00 true** (25:30 run, positive-split), ≈ VDOT 37–38 → **10k equivalent TODAY ≈ 52–53 min.**
- **He can already cover the distance** — the Sat long run is 60–75 min at 6:30–7:00 ≈ 9–11 km. Distance is not the risk; pace discipline is.
- **Real build window = 28 Sep → 13 Dec ≈ 11 weeks.** Everything before that is maintain-then-taper (17–27 Sep is the exam cut, already agreed). Sept contributes ~nothing.
- 11 weeks × 4 runs/wk (~30–35 km/wk, 1 quality + 1 long) realistically buys **1:30–2:00 off the 5k → ~23:00–23:30**, which maps to a **10k of 47:30–49:00.**
- 🌤️ **Tailwind: mid-December is Bangkok's coolest month.** The Aug TT was heat-suppressed; race day will not be. Worth ~30–60 s over 10k.

### 🎯 TARGETS GIVEN 27 Aug — three tiers, deliberately
| Tier | Time | Pace | What it means |
|---|---|---|---|
| **Floor** | **sub-52:00** | 5:12/km | Today's fitness, executed properly. Bank it — this is "did not blow up." |
| **🎯 Target** | **48:00** | **4:48/km** | The number to train for. Requires the 11-week block to actually happen. |
| **Stretch** | **sub-47:00** | 4:42/km | Only if all 11 weeks land clean. Do not chase it in the first 5k of the race. |

### ⚠️ The real risk is pacing, not fitness
- **He has never raced.** His only "10k" is a comfortable 61:40; his only max effort is the 27 Aug TT — **which he positive-split by going out hot.** That same error over 10k costs roughly double.
- **The [[project-training-plan]] rule applies with force: first km is the slowest km.** Race plan: km 1–2 at **4:55–4:50**, settle into **4:48**, and only from km 8 take whatever is left.
- Start-line adrenaline + a crowd will make 4:30/km feel effortless for 3 km. **That is the trap.** Named to him 27 Aug.

### What this changes
- **The post-27 Sep ramp now has a deadline and a number.** Sub-24:00 5k in late Oct is still the right checkpoint — it sits directly on the line to 48:00.
- **Add a 10k-specific element from ~early Nov:** the Sunday quality rotation should start including sustained threshold (2 × 15 min, then 20–25 min continuous @ 5:10–5:20) rather than only short VO2 reps. 10k is a threshold race.
- **Long run should reach 14–16 km by late Nov**, then taper the final 10 days.
### 🕓 RACE-DAY LOGISTICS — CONFIRMED 27 Aug
- **Samitivej hospital's own event.** His **dad signed him up** — Samitivej is the hospital he's gone to since he was a kid. He did not choose this race; it arrived. Note it, don't make a thing of it.
- **Register 04:00 · GUN 05:00.** Venue not named yet but **<15 min drive from home** (not listed in any public race database as of 27 Aug — get the actual venue).
- 🕒 **TIMELINE — AGREED 27 Aug (he proposed 03:45, took the 03:30 recommendation): 03:30 wake, small food + coffee AT HOME immediately · 03:50 leave, top up in the car · 04:05 arrive, register, bathroom · 04:40 warm up (10 min easy + 4 strides) · 05:00 gun.** On the calendar. **PROVISIONAL — finalise in November** after two long runs run at race time.
- ⚠️ **The 15 extra minutes exist for two logistics risks, not fitness:** (1) **bathroom** — eating only in the car wakes his gut at ~04:45, in the corral; eating at home on waking moves it before he leaves. (2) **registration queue** — charity runs queue. ⛔ **OPEN: is bib pickup race-morning or collected in advance?** If race-morning, leave earlier still.
- ✅ **ON THE LIFE CALENDAR** ([[reference-calendars]]), 04:00–07:00, red (11), notificationLevel NONE, full pacing + race-morning plan in the event description. Event id `uk1pd54hcprjghvhgekdu8ej7c`.
- 🌅 **A 05:00 gun is a performance GIFT** — coolest hour of the Bangkok day, mid-December, lowest humidity. This is the opposite of the heat-suppressed August TT and it supports the 48:00 target.
- ⚠️ **Wake ~02:30.** Sleep has to be shifted across the **whole final week**, not the night before — one early night doesn't work, and a bad-sleep race is a slow race.
- ⚠️ **The hour between registration and gun is a real trap.** Do NOT warm up at 03:50 and then stand around for 60 min getting cold and stiff. Warm up in the **last 20 min**: 10 min easy + 4 strides.
- 🍞 **Eat light ~03:30.** Eating at 3am is a skill — **practise it on at least two long runs in the final month**, run at race time. Never debut race-day fuelling on race day.

### 📍 Sequencing agreed
- **23 Aug → 27 Sep (midterms):** MAINTAIN, do not build. Training is not the priority; it is the anchor that keeps structure.
- **Early:** run one real **5k time trial** to get a true baseline (costs one session).
- **Near milestone:** ~late Oct — **sub-24:00**, with 20:00 as the horizon behind it.
- **After 27 Sep:** ramp properly.

### Standing constraints (carried over, still true)
- **NO bouldering programmed** — expensive + a social thing, once every month or two.
- **NO leg training in the gym** (his call 2026-07-03: "take away legs i aint doing that shit") → runs are his only lower-body stimulus, which makes the 2 runs/week non-negotiable.
- Fat sits at the waist; he knows it's the last to go and can't be spot-reduced.

### ⚠️ Accepted risk, flagged 23 Aug
2×2hr gym + 2 runs ≈ **6–7 hrs/week incl. transit** — the largest single competitor for study time, while fitness is the *stated dependent variable*. **The gym cardio hour is the designated first cut** if the timetable comes back tight. Make it a decision, not a collapse.

---

## Archive — the July 2026 plan (superseded 23 Aug, kept for reference)
**Goal was:** lean out + shrink chest/arms toward a **climber physique** — strong-to-weight, big pulling muscles (lats/back/grip), lean waist, NO bulky chest. Start stats: 65kg, 168cm. Bench ~bodyweight, lat pulldown ~bodyweight, legs ~200-250.
**Mechanism:** chest/arms too big from training like a lifter (pressing + curls) → reverse the emphasis (pull, not press) + small deficit.
- **Gym — Pull A** (vertical): pull-ups, lat pulldown, seated row, face pulls, hanging leg raise, dead hang. No chest/bench/curls/legs.
- **Gym — Pull B** (horizontal): BB/DB row, chin-ups, single-arm row, face pulls, farmer carry, plank. No chest/bench/curls/legs.
- **Runs:** one easy zone-2, one intervals.
- **Diet:** ~300 deficit, protein ~90-100g (1.4-1.5g/kg).
- Placed on the Life calendar ([[reference-calendars]]) at 6pm, Sage/green; tapered week of the 20th, camp 25-27 Jul as active rest.

## 2026-09-17 — UNPLANNED 21.5K (his longest run ever)
- Ran **21.5 km at 6:39/km** on the morning of 17 Sep, unplanned — *"kinda just felt like it."* Against a 5K baseline of 25:30 (5:06/km), so this was a genuinely **easy** long-run pace, not a race effort.
- **Execution was sound:** gel + candy + water on the move, ~1 hr sleep after, heavy carb reload. His own report: *"energy levels could be worse"* — normally a long morning run cooks his whole day, this one didn't. **Crow's initial injury alarm was dialled back on the evidence and said so to him.**
- ⚠️ **THE ONE LIVE FLAG — his words: "a little bit more in my knees, nothing new."** *Nothing new* is the concerning part: recurring knee discomfort he has stopped counting, now paired with a ~4× jump in distance. Classic runner's-knee / ITB setup, and the thing that would kill **13 Dec**. **Watch signal: the knee showing up on a NEXT run at a distance that wouldn't previously have provoked it.**
- 📌 **21.5K is now his longest run and must NOT reset his idea of a normal week.** Plan stands: **maintain, don't build, until 27 Sep**; next long run well under this. Told to him and accepted.
- ✅ Also a data point for [[project-morning-person]] — another morning session that happened without being forced.

- 💊 **Supplements (7 Oct 2026):** takes magnesium + fish oil daily, plus good protein. **Dropped vitamin C** after Crow flagged that high daily doses may blunt training adaptation (evidence mixed, told him so; dose unknown). He thinks only magnesium really works. Recovery priorities given: carbs after runs (Thai rice dishes), fluids + salt in the heat, eat enough (watch easy pace drifting slower), sleep.
- 🍌 **Pre-run fueling (7 Oct):** his usual = 2 slices bread + banana + White Monster + lots of water. Crow advice: easy <45′ → banana/1 slice only, no Monster; Monster 30–45′ before TT/long/hard only (keep caffeine special); water 1–2 h before then sip; electrolytes after for <1 h, also before for >1 h or very sweaty mornings. TT day = nothing new.

**Week of 23 Nov (W8 Build):** Mon 23 ? · Tue 24 10 km Z2 ✅ · **Wed 25: the 20′ @ T + strides was swapped for a lift (his call, MK201 eve), then neither the lift nor the optional easy 5K happened (errands, his calls).** ⚠️ **Wed 2 Dec '3 × 2 km @ 10K goal' falls on FN201 final day (09:00–12:00)** → move it (Tue 1 Dec or Thu 3 Dec); his call. Sun 29 Nov = 16 km race-time rehearsal (eat 03:30, run 05:00), the day after the AC311 final.

- **5 Dec 2026 injury correction (his words):** the 4 Dec niggle is NOT the calf. It is a tendon at the bottom end of the hamstring (back of the knee) that stings when he bends the leg back; came after the 4 Dec sprint. Light band work 5 Dec: "getting better". He wants more leg strength work after this. Also NEW: pain "kidney or something" towards the end of a long run (date unknown, first mentioned 5 Dec); 5 Dec details: urine normal; pain started under the RIGHT lower rib, then both sides, front, below the middle abs → not kidney (flank/back); Crow guess = side stitch (ETAP), likely tied to the late meal (3 Dec). Race plan: eat 2–3 h before, sip not gulp, belly breathing; core work after the 13th; doctor if pain persists after stopping or urine turns dark/red.

**10 Dec 2026, first read of his Garmin data (`bin/garmin.py`, 15 Oct → 9 Dec, 50 activities):**
- 10K 48:36 (4:51/km) on Wed 3 Dec, avg HR 186 / max 198, TE 5.0 = an all-out effort; that run also holds his fastest 5K, 23:52 (PR flag). 48:00 on 13 Dec is 36 s away.
- Half distance already covered: 21.18 km in 2:10:31 (6:09/km, HR 158) on 11 Nov. Sub-2:00 needs 5:41/km.
- VO2 max 54.7 (mid-Oct) → 56.5 (9 Dec). Fastest 1K 4:04 (5 Nov).
- Intensity: Z1 8% · Z2 25% · Z3 34% · Z4 30% · Z5 3%, so easy runs aren't easy. Garmin's zones use RESTING HR 73 (auto-update OFF) while his real RHR is 45, which shifts the zones UP, so the real split is even harder than that.
- Volume: 40.8 / 40.1 km weeks (2 Nov, 9 Nov) → 17.9–26.1 km since 23 Nov (finals).
- Cadence ~155–170 on easy runs: HE ALREADY KNOWS (10 Dec), don't raise it again.
- Deeper read (10 Dec 12:30): **aerobic efficiency FLAT for 8 weeks**: ~5:25/km costs HR 170–176 in both Oct and Dec, and ~6:50/km costs HR 154–158 in both. Every run was at 31–34 °C, so heat inflates HR (part of "easy isn't easy" is Bangkok, not effort).
- **Long runs hide stops:** 11 Nov half = 8 stands (3:21) + 12 walks, with the running segments at 5:58/km. 18 Nov had 19 walks + 12 stands. Sub-2:00 (5:41) is closer than 2:10 suggests.
- **Fatigue stack going into 13 Dec:** HRV below band 9–10 Dec, RHR 48 (base 45), sleep 5.8 h on 8 + 9 Dec, Body Battery bottoming at ~5 most days.
- **10 Dec decisions (his):** no running until the 10K (13 Dec) · **30 km with his marathon-training friend Thu 17 Dec**, full distance; Crow objected (+42% over his longest, 4 days post-race, tendon) and offered joining at km 15, but he chose the full 30. Plan it from Garmin data during/after Khao Yai: easy HR cap, fuel every 30–40 min, planned walk breaks. The half block (14 Dec → 17 Jan) stays undecided and OFF the calendar for now.
