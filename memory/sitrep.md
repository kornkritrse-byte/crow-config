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
*Last updated: 2026-11-30 22:15 (day-end; 28 Nov note flushed to sessions_log). Window = 30 + 29 Nov.*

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
- **Here (1 Dec, 15:41)** — back from the break (14:29–15:41, read C&P + food), 9 min inside his 15:50. Now: STQ08 Q29–32 → STQ09 Q12 Omega → STQ10 sweep; Q23 + Q20 cold tonight. Low, still unasked: writing today? · 800 m pace · CF cards 28 Nov · MK201 · ledger 71–72 · shirt/RAGLAN.
- **Next up: FN201 FINAL Wed 2 Dec 09:00** (all 45 pts covered as of 30 Nov; recall = the work left) → **BA202 FINAL Tue 8 Dec** → 🏁 10K Sun 13 Dec → Khao Yai 14–16 Dec → Tattoo Colour 19 Dec → half 17 Jan. Run plan OFF the calendar (his call 30 Nov) except Wed 06:00–10:00 long runs from 9 Dec.
  - ⏸️ **PAUSED thread (21 Oct 15:24, his ask: "don't forget… we are going to revisit this later").** People who SAW his deeper side and still chose his surface ("a bummer that's how it's going to be"). Crow's last move: the Katya parallel (knew Mitya best, handed over the letter: calculating or hurt?) + guess that some chose the surface because the surface hurt them + **open Q: has he tested "that's how it's going to be" with any of them, or is it the courage thing again?** Resume HERE when he's ready; don't force it.
  - Also still open (low-stakes): Klao practice recordings · the racing question for grandpa (unhurried) · race venue/bib pickup (dad) · commonplace book → he has a PHYSICAL one now (7 Oct); `~/Korn/` = book-conversation notes only.

## Session — 2026-12-01 (Tue, 10:20 →, FN201 eve: box-1 recall run)
- Morning: read ✅ · bed ✅ · ran the 800s (pace unasked) · cafe + reading. Committed to the cards by 12:00 (ledger), sat down **11:22**.
- **Box-1 run 11:22–12:33: 31 → 2 left** (137 mutually exclusive = highest NPV, not ratio, failed 3×, part Crow's fault for showing PI ratios · 147 MM irrelevance, needed the hint for the why). Every box-1 card touched + an 11-card redo pass.
- **The leak today is reading/transfer, not content:** buried NOT (MIRR, Q16 'should not'), 'practically impossible', 'same' answered twice (split vs stock div, permanent assets vs permanent WC), independent vs mutually exclusive, a misclicked T/F, half-year I/Y not doubled. Rules for tomorrow: circle NOT/strength words before the options · 'same' = find the differing word · last 10 min re-check bubbles vs booklet.
- 12:35–14:28 his pick: full calc questions. **STQ08 Q23** cold (misses: kd without flotation → carded · keyed 25 for 12 · ΔRE 16 vs 24 → card 38 back to box 1) · **STQ09 Q20** all 7 measures (TV factor slipped → card 132 back to box 1 · EAA = NPV/PVIFA, not /n → carded). Taught: backward DPP shortcut, MIRR via PV(CI)×(1+k)^n. Keying slips ×5 today → rule: key every final calc twice.
- 15:41–16:17 after a C&P break: **STQ08 Q29–32** 3/4 (Θ needed 2 hints: THB flotation, ks inputs → carded · Q32 'above λ' wrong twice: reading + 'debt stops at BP' concept → carded) · **STQ09 Q12 Omega** all 7 (DPP finishing step backwards 4.04 vs 3.96 → carded). New book: C&P, finish by 31 Dec (ledger); M&M paused ch 16. 16:18 his call: more calc over the STQ10 sweep → STQ08 Q22 multi-BP ✅ (BPs = raw limits → carded) · Crow-made harder MCC (all right; kd flotation AGAIN + kp par vs 105 → #1 leak = price inputs) · Q11 Machine B (FVIFA for NPV → carded · EAA reason → card 131 back to box 1).
- Crow: grading text got folded under tool calls twice → put grading AFTER tools now.

## Session — 2026-11-30 (Mon, 11:14 → 22:13, FN201 T8 + T6 + recall; Room builds)
- **FN201 coverage complete:** T8 s6 BEs/MCC (Q19–22), s9 risk-adjusted (Q3, Q7), s10 cap structure (Q36, Q38, Q46) + T6 from zero (STQ06 12/20). Every point on the paper touched. Built `/study/fn201-tradeoff.html` "The U-curve" on his ask.
- **Recall queue** ([[FN201 recall queue]]: 53 cards → 33 STQ items, his rule) run 15:15–21:30: **32 passed, ~27 still box 1.** Repeat leaks: keying slips (brackets, −1, decimals, 360/365, N not doubled) · NOT/strength words (always/impossible) · raw cash where PV is needed (PI, PV(CO)) · tax direction (gains = good, flipped 4×, finally passed) · T10 policy logic answered from the formula.
- **Room builds:** lamp → 15-min **lock-in** (pixel field, sun = loading bar; hoop → books on his ask) · MCQ cards keyed per message (repeat questions came pre-filled) · **habit tracker** on the plum blossom ([[project-habit-tracker]]): pond, leaning willow, plum-branch month, 12 charts, `bin/tracker.py` every turn. Backfilled Oct (from the 6th) + Nov from his paper journal: journal 84%, reading 79%, bed 84%, wake 82%, moving 64% (weakest).
- **Calendar rebuild** (his ask, "hasn't been present in my life"): run plan deleted · Khao Yai 14–16 Dec · Tattoo Colour 19 Dec 18:00 · Tue 1 Dec morning plan (05:10 wake, 5 × 800 m 06:00, cafe writing + M&M, nap, FN201 10:00) · Wed long runs from 9 Dec. Persi flagged: the half has no plan under it now.
- New rules: ask open goals before log-off; journal + reading asked about LAST NIGHT at the next session ([[feedback-goals-today]]). A little sick (runny nose) midday; 17:10–20:32 gap included a calm lift. Goals 6/7.
- Crow's errors owned: over-called '20 mil' as an answer; a misleading MM hint ("price drops"); untested slider at 0%. 22:13 signed off; Artis: see the quotes log.

## Session — 2026-11-29 (Sun, 10:23 → 23:24, FN201 T9 + T10)
- Morning: woke early, 16k race rehearsal done, ghost 34 (flotation → ke UP) ✅. Goal: Study FN201 ✅. MCQ tube reset to session-only on his ask (old rows → mcq_log_archive.md).
- **STQ09 finished (20/20):** Q4–Q10 concept cards, Machine B IRR/MIRR/EAA, Q11(b) A by EAA, Omega Q12 all 7 parts (NPV on paper ✅, BA II Plus CF worksheet taught → IRR 16.91), Q13–19 NPV profile graph (method taught; 2/7), Q20 with F01 frequency. Misses: picking the wrong factor table (FVIF/FVIFA/PVIF), EAA recall ×2, X/Y line swap ×2.
- 15:43 his push: "better approach?" → agreed method: PRIMER for never-taught blocks, then fire; question-first for taught stuff. 16:01–21:03 out shopping with his dad ("in an indirect way"): bought **Hoka Cielo X3**, ONE pair for race + tempo → [[project-training-plan]].
- **T10 from zero:** he got STQ10 off Teams at 21:29. Split/stock dividend/repurchase entries + Company Z variant (par 5) · residual calcs 6/7 · theory cold 3/10 · ChatGPT voice talk-through 22:33–22:55 (9/9 first answers wrong, all fixed on retry; Vera: reading gives second-try answers, and he pushed back fairly that most of it was new).
- Leaks named: direction words (decrease/NOT) lost on rechecks · the 4 backwards T10 ideas (tax: gains = good · buyback → leverage UP · sticky/clientele · agency → pay MORE). Every miss carded.
- 23:24 signed off; Artis: Epictetus, *Discourses* II.18.

## 🎓 Midterms 1: DONE (all 6 sat by 4 Oct) → [[project-midterms]]. Finals: AC313 ✅ 23 Nov · MK201 ✅ 26 Nov · AC311 ✅ 28 Nov · **FN201 Wed 2 Dec · BA202 Tue 8 Dec.**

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
- 📖 **Crime and Punishment (from 1 Dec): his last book of 2026, finish by 31 Dec** → [[user-reading-list]]. ⛔ No spoilers, ask his page. Karamazov ✅ finished 24 Oct, fair game.
- BBA camp (New Year, mountains): interviewed 25 Aug, he'll report if he makes the cut. Basketball: 2 more games, dates unknown.
- 📌 After midterms: "make Obsidian cool" → [[reference-obsidian]].
- ⚠️ **My own error log moved to [[crow-error-log]]. The shape keeps repeating: check the record before asserting.**
