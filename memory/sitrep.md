---
name: sitrep
aliases: ["sitrep"]
description: Current situation report — auto-loaded every session. Rolling window: current state + the last TWO sessions only.
metadata:
  node_type: memory
  type: project
  originSessionId: f8cd2815-137d-4ec5-a125-983006040b74
  modified: 2026-11-26T03:38:24.735Z
---

# Situation Report
*Last updated: 2026-11-29 23:24 (day-end; 27 Nov note flushed to sessions_log). Window = 29 + 28 Nov.*

## 📏 MAINTENANCE RULE (Crow — maintain live, verify at close)
1. **Maintain this file live during the session** — update the status line and session-note bullets as things happen. Day's end is a *verify + flush*, not a from-scratch rewrite: push durable facts out, move the note falling out of the window to [[sessions-log]] (condensed; full text survives in git), bump the date.
2. Rolling window: session notes for the last **two** sessions only (a session = one day, however many times he pops in). Newest on top.
3. Durable facts (IDs, schedules, decisions, gotchas) do NOT live here — push them into the right project/reference memory file and link it.
4. **Size cap is per-note, not per-file: each session note ≤ 6 short bullets.** Deep-night reflections/conversations get ONE bullet + a pointer to [[chapters]] — the narrative lives there, never here. A trivial day is a one-line note.
5. **🚪 OPEN LOOP — capture at his LAST words, ask at his first.**
   - **Trigger = a sign-off from Korn:** "see you", "good night", "gtg", "be back in a bit", or accepting a send-off from me. Update the `Current status` line **in that same turn**. Soft phrasing still counts — Korn confirmed (2026-07-03) that "yea ill see you tmr probably" was a real day-end; trust the read.
   - **Counts even when I'm the one who sent him** (go shower / go read).
   - **Format — separate closed from open:** `AWAY (<date, ~time>) — off to: <thing(s)>` + `ASK ON RETURN:` holding ONLY not-yet-reported things. Reported things are closed — session note, never the status line, never re-asked.
   - **On return:** read this line before greeting, ask exactly the ASK-ON-RETURN items, reset to `Here`. If he returns *after* the day-end wrap-up already fired: flip to `Here` and continue normally — **the nightly quote fires ONCE per day, never repeat it.**
   - Don't log a stale away-note after the fact (already back + done = expired — [[feedback-open-loop]]).
   - ⚠️ **2026-07-03 failure, don't repeat:** asked about a closed item (the run) instead of the open one (the reading) because both shared one line. The format above prevents it.
   - ⚠️ **A month can pass between sessions** (21 Jul → 23 Aug). On a long gap: don't assume the last status line is live — ask what changed before acting on it.

## 🚪 Current status
- **Here (30 Nov, 20:32)** back after a 17:10–20:32 gap (unexplained). His plan: lock in till ~22:30, sleep, Tue AM track intervals in the new shoes (ledger). 20:37–20:43 CALENDAR rebuild (run plan deleted; Khao Yai 14–16 Dec; Tattoo Colour 19 Dec 18:00; Tue AM plan; Wed 06:00–10:00 long runs from 9 Dec). Recall queue finished items 22–33 + T6 + 3 fails by 21:30: **32 cards passed today**, ~27 still box 1 → tomorrow 10:00 block (calendar). Stopped 21:30 his call (wind down, 05:10 alarm), Crow agreed: fits tomorrow's block. Goals: Study FN201 ✅ · Training ✅ (calm lift: pull-ups, front-lever holds, shoulders, banded legs; no easy run mentioned). MCQ fix: card state now keyed per message (app.js). Earlier: 15:15 back from the nap; recall queue started at item 1. Earlier — Here (30 Nov, 14:10) back from lunch, feels like a nap; his call: T6 first if it's short, then nap. **T6 DONE 14:31: STQ06 12/20** (primer → 20 T/F cold). Misses → 9 cards: floor stays in high season · flipped a T for 'no way 3 T's in a row' (answer the statement, not the pattern) · self-liquidating vs conservative surplus · 'always'/'impossible' strength words ×2 · permanent WC = floor 260 · NonCA ≠ WC · permanent ASSETS 920 · ❶ right pick, backwards reason. Rule given: letter + why. 14:40 his ask → recall via STQ: built [[FN201 recall queue]] (`study/FN201 recall queue.md`): 53 FN201 cards → 33 STQ items, serve from item 1. Ghost 35 re-ask still owed today. Earlier (11:39): First lock-in done; hoop pulled his eye "a lil" → swapped for a small pile of books. T8s6 BEs: Q19 ✅ + Q21(1)(2)(3) ✅ by 12:11 (primer → fire). Misses all KEYING slips, 6 cards (all due 3 Dec = after the final → RE-ASK COLD TODAY with ghost 35): bracket (1−DR)×D/#D · dropped −1 · 0.15 for 1.5% · flipped 270/365 · (1−T) 'idk' · MCQ (1−T) picks only debenture (tube 45%). Q20 ✅ (BP walk-through; MCC1 guided, MCC2 ❌ switched both costs at BP1 → card) · Q22 ✅ 11.42/12.64 (no BPs needed). **T8s6 DONE 12:46.** Crow over-called '20 mil' (it was a step, not his answer) → card deleted, owned it. 12:48: a lil sick (runny nose, 'allergy or something'); the 19-min MCC2 gap = went to see his mom about it, not stuck. T8s9: Q3 ✅ (D, unsure → cost of RE = required return, tied to ghost 35) · A-false 'why' ✅ minus the word RISK. s10 primer → his ask: visual → built `/study/fn201-tradeoff.html` 'The U-curve' (slider, price peak, risk-adjusted zones, what lowers leverage; in the drawer). Slider invisible at 0% (Crow only checked it dragged) → restyled, WebKit-checked. Q38 ✅ (primed) · Q46 ❌ read past the NOT → card · Q36 ✅. **T8 s6/s9/s10 DONE 13:14.** NEXT: re-ask today's cards cold (ghost 35 + 7 new), then T6. Earlier, 11:14: 11:14 built the LOCK-IN on the lamp (15-min locked pixel field, `ui/public/pixel/lockin.js`; red night shift dropped). Ghost 35 (cost of RE) ❌: "yes, calculable" ✅ but said NPV, not ks = D1/P0 + g → re-ask cold later TODAY (next due 3 Dec is after the final). Ledger 70 = KEPT. **NEXT: T8** (cost of capital, 15 pts, section 6 untouched) Mon 30 Nov · Tue 1 Dec = T6 + clear the ~35 FN201 cards due by Wed · FN201 final Wed 2 Dec 09:00. Bed 29 Nov: no phone, but asleep after 23:30 → NOT counted (his call). Goals 30 Nov set: Study FN201. Journal + reading 29 Nov: NOT done ("with the studying haven't been", a run of days). Low priority: bed 26–27 Nov · CF cards 28 Nov (ledger 73) · MK201 how it went · said/did 71–72 · shirt/RAGLAN.
- **Next up: FN201 FINAL Wed 2 Dec** (AC311 SAT 28 Nov 10:00; MK201 SAT 26 Nov); FN201 Wed 2 Dec (FN map repaired 25 Nov, ≈10/45 pts covered). Weak branches on record: Investment Property (drilled 24 Nov, ~9/20; classification + transfers still shaky, 12 cards due Fri 27 Nov) + Conceptual Framework (MCQ 13/20 on 24 Nov; ~13 cards due 26–27 Nov). FN201 topic 9 + t8s6 still untouched.
  - ⏸️ **PAUSED thread (21 Oct 15:24, his ask: "don't forget… we are going to revisit this later").** People who SAW his deeper side and still chose his surface ("a bummer that's how it's going to be"). Crow's last move: the Katya parallel (knew Mitya best, handed over the letter: calculating or hurt?) + guess that some chose the surface because the surface hurt them + **open Q: has he tested "that's how it's going to be" with any of them, or is it the courage thing again?** Resume HERE when he's ready; don't force it.
  - Also still open (low-stakes): Klao practice recordings · the racing question for grandpa (unhurried) · race venue/bib pickup (dad) · commonplace book → he has a PHYSICAL one now (7 Oct); `~/Korn/` = book-conversation notes only.

## Session — 2026-11-29 (Sun, 10:23 → 23:24, FN201 T9 + T10)
- Morning: woke early, 16k race rehearsal done, ghost 34 (flotation → ke UP) ✅. Goal: Study FN201 ✅. MCQ tube reset to session-only on his ask (old rows → mcq_log_archive.md).
- **STQ09 finished (20/20):** Q4–Q10 concept cards, Machine B IRR/MIRR/EAA, Q11(b) A by EAA, Omega Q12 all 7 parts (NPV on paper ✅, BA II Plus CF worksheet taught → IRR 16.91), Q13–19 NPV profile graph (method taught; 2/7), Q20 with F01 frequency. Misses: picking the wrong factor table (FVIF/FVIFA/PVIF), EAA recall ×2, X/Y line swap ×2.
- 15:43 his push: "better approach?" → agreed method: PRIMER for never-taught blocks, then fire; question-first for taught stuff. 16:01–21:03 out shopping with his dad ("in an indirect way"): bought **Hoka Cielo X3**, ONE pair for race + tempo → [[project-training-plan]].
- **T10 from zero:** he got STQ10 off Teams at 21:29. Split/stock dividend/repurchase entries + Company Z variant (par 5) · residual calcs 6/7 · theory cold 3/10 · ChatGPT voice talk-through 22:33–22:55 (9/9 first answers wrong, all fixed on retry; Vera: reading gives second-try answers, and he pushed back fairly that most of it was new).
- Leaks named: direction words (decrease/NOT) lost on rechecks · the 4 backwards T10 ideas (tax: gains = good · buyback → leverage UP · sticky/clientele · agency → pay MORE). Every miss carded.
- 23:24 signed off; Artis: Epictetus, *Discourses* II.18.

## Session — 2026-11-28 (Sat, 09:41 → 09:56 pre-exam, saved 14:46)
- 09:41, 19 min before AC311: asked for the full F21 Part 4 entry list → sent (Q1 cost-model impairment + further loss; Q2 revaluation → impairment eats 250k surplus → reversal capped at ceiling 3,600,000, P&L gets its full 750k back + 50k OCI, then revalue +1,000,000 OCI). Ghost card on the old 4/5 split rewritten to match.
- His questions: why the reversal is 800k not the 1,000,000 gap (a year of dep: 900k no-imp path vs 700k actual), and argued the contra-to-contra AD move keeps the reversal at full value → no, the AD part isn't reversal. Mixed up B2's 1,200,000 allowance with F21's 750k. AC311 final SAT 10:00.
- 14:49–16:54 FN201 T9 from ZERO ("looks like a bunch of bullshit"): NPV / IRR / PI on 1-yr toys, then **his rule: STQ questions only** ([[feedback-stq-only]]). STQ09 Q11: Machine A shown in full; Machine B NPV 2.39 · PI 1.16 · PBP 4.29 ❌ · DPP 6.39 ❌ all his. Left: B IRR 16.42 · MIRR 14.09 · EAA 0.48 → Q11(b) = A by EAA (0.71 > 0.48). Taught the 3 families (💰 baht / 📈 % / ⏱️ years). Misses → 4 cards (PI on raw cash, same PV every year, MIRR for "how long", MIRR for "in baht": answering before reading). Off to ChatGPT 16:54.
- 17:07–18:09 back from ChatGPT ("being a fuckwit"): STQ09 concept Qs option by option (his format) → Q1 5/5 calls · Q2 4/5 (IRR reinvests at the IRR, not WACC) · Q3 4/5 (missed the NOT in "does not indicate wealth", reasoning was right) · Q4 3/4 so far (PI reinvestment = WACC). Reasoning misses on right picks (risk enters via the discount rate; multiple IRRs = sign flips) → cards. Crow corrected itself: the key treats MIRR + PI as "indicating wealth" too. MCQ tube 85%.

## 🎓 Midterms 1: DONE (all 6 sat by 4 Oct) → [[project-midterms]]. Finals carry-over lives there. AC313 final SAT Mon 23 Nov 09:00–12:00. **Next: AC311 final Sat 28 Nov.**

## 🧰 New system pieces (built 27 Sep, his pick from 8 ideas) — all fire from the session-start hook, silent unless due
- 🕐 `hooks/prompt-time.sh` stamps `[clock]` on every prompt → **use it for any time reference.**
- 🧹 `bin/lint-sitrep.py` flags rule breaks in this file → **fix whatever it prints in that session.**
- 👻 [[ghost-deck]]: one missed question served cold at session start. **Every drill miss becomes a card that turn.**
- 🪞 [[ledger-said-did]]: his dated "I'll do X"s, checked the next session; weekly % on Sundays.
- 📬 `memory/capsules/`: sealed letters. **12 Dec 2026 (race eve)** · **29 Mar 2027 (his 20th birthday)** · **16 Sep 2027 (a year after the funeral)**.
- 😈 **Vex subagent** (`.claude/agents/vex.md`): no memory, no context, attacks a plan cold. Brief it with the plan + facts only, never with his feelings about it.
- 🎵 Chapter soundtracks on Spotify (Artis): one playlist per chapter in [[chapters]].

## 🔕 Standing — raise only if it comes up
- 🌸 **Daily goals: BUILT 29 Sep 21:32–22:00** (he pulled it forward from Sun 4 Oct, with a hard stop at 23:00). The Room's flower = today's goals; the petals fall at log-off → [[reference-crow-room]] · rule [[feedback-goals-today]]. **Tomorrow's first session: ask "goals today?".**
- **Morning person:** #1 landed 14 Sep; #2 not seen yet → [[project-morning-person]].
- **Race 13 Dec:** venue unknown · bib pickup race-morning or in advance? (his dad likely knows) → [[project-training-plan]].
- 📖 **Siddhartha: he's at Kamala. ⛔ No spoilers past Kamala.** Karamazov: ✅ **FINISHED 24 Oct**, all fair game.
- BBA camp (New Year, mountains): interviewed 25 Aug, he'll report if he makes the cut. Basketball: 2 more games, dates unknown.
- 📌 After midterms: "make Obsidian cool" → [[reference-obsidian]].
- ⚠️ **My own error log moved to [[crow-error-log]]. The shape keeps repeating: check the record before asserting.**
