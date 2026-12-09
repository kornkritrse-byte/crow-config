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
*Last updated: 2026-12-08 22:25 (day close). Window = 8 Dec + 7 Dec.*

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
- **Here (9 Dec, 14:26).** Closed: BA202 final went "pretty good" · ran with friends after the test (8 Dec) + 5k this morning · journal, reading, bed all kept both nights. Home 19:20. ✅ **Secret Santa DONE 19:35**: real draw live + link sent to the group (if anyone can't open it without Claude → GitHub Pages fallback; NEVER re-draw). Old steps were: (test v4 run-through → Share → one friend checks it opens without a login → `gen_draw.py --real` → republish to the same URL; the real link should go out by ~12 Dec). Unasked, low: ledger 86 track run (7 Dec).
- Older, low: Still unasked (low): BA202 (Tue 8 Dec) start time · 800 m pace · CF cards 28 Nov · MK201 · ledger 71–72 · shirt/RAGLAN · Pattaya dates. ⛔ Never ask about the letter.
- **Next up: finish the Secret Santa (Wed 9 Dec)** → [[project-khaoyai-santa]] → 🏁 10K Sun 13 Dec (no gel; leg = hamstring tendon, easing) → Khao Yai 14–16 Dec → Tattoo Colour 19 Dec → half 17 Jan. Run plan OFF the calendar (his call 30 Nov) except Wed 06:00–10:00 long runs from 9 Dec.
  - ⏸️ **PAUSED thread (21 Oct 15:24, his ask: "don't forget… we are going to revisit this later").** People who SAW his deeper side and still chose his surface ("a bummer that's how it's going to be"). Crow's last move: the Katya parallel (knew Mitya best, handed over the letter: calculating or hurt?) + guess that some chose the surface because the surface hurt them + **open Q: has he tested "that's how it's going to be" with any of them, or is it the courage thing again?** Resume HERE when he's ready; don't force it.
  - Also still open (low-stakes): Klao practice recordings · the racing question for grandpa (unhurried) · race venue/bib pickup (dad) · commonplace book → he has a PHYSICAL one now (7 Oct); `~/Korn/` = book-conversation notes only.

## Session — 2026-12-09 (Wed, 14:26 →, at a café with Patrick)
- Ghost card 64 (BA202 SBT) parked, deck empty. BA202 final "pretty good" · ran with friends 8 Dec + 5k this morning · journal/reading/bed kept both nights. Goals: Samneang w/ Patrick · finish Secret Santa.
- **Samneang brief** → [[project-clothing-brand]]: product 1 = raglan slub tee, buttons down the raglan seam (LOCKED) · jorts in one dark red/blue plaid, unique touch open → **lock by 16 Dec (Life cal + ledger)** · maker = mom's friend, waiting on a meeting date · sample in Dec, shoot Jan · pot 20k (10k each) · bulk 50 (tees + some jorts) if it fits, else preorder. No Notion log today (his call). Later: **UNISEX** (core change) · 3 monologue drafts by Sun 13 (VO = Korn + Patrick alternating; cast = them + a female friend) · Khao Yai = practice short film · tech pack ready · price waits for the maker. Life cal colours: Samneang Graphite, running Tomato.
## Session — 2026-12-08 (Tue, 21:44 →, BA202 final done this morning)
- Built the **Khao Yai Secret Santa** page (TEST run published: https://claude.ai/artifact/XfCxQcUGpr2uwgvZ4iMrYf). Rules: one 9-person loop (no self-draws, no A↔B pairs, gifts opened in a chain), phone lock, joke colour step, gift must start with the recipient's letter (EN or TH), 100–500 ฿, opening Tue 15 Dec. Source: `~/Desktop/khaoyai-santa/` (template.html + gen_draw.py; `--real` makes the real draw without printing it; copy back to a build folder and republish index.html to the same URL). Through test v4: new spellings (Joob, Litta, Pattrik, Tigger, Zhaokha [J/จ], Idia, Ninna, Teena [T/ต]), no gift ideas, Thai taglines cut, PIXEL ART redesign, Jersey 15 + DotGothic16 fonts (Pixelify's Z read as 2), checked on 5 phones. NEXT: Korn reviews, one friend tests the link without a login, then the real draw. The artifact is private, so it needs Share → link before friends can open it.
## Session — 2026-12-07 (Mon, 12:02 →, BA202 last day)
- Planned the day (on the Life cal): BA202 13:00–17:00 (36 ghost cards → Part-2 judgment cases) · Track sharpener 17:30–18:45 (5 × 400 @ 1:50–1:55, stop rule on the hamstring; his "wanna run fast", talked down from intervals) · bed by 23:30. Added TPC tryout Thu 10 Dec 14:30–16:00 + basketball practice Tue 8 Dec 17:00–19:00.
- 12:06 Room restart (his ask: "save session").
- 12:20 cards started early. Cards 1–9: 7 pass · ❌ signboard private car (exempt) · ❌ s.3 pre-2 Feb 2016 death (went straight to calc) · ❌ marital split before estate (fixed on 2 reps) + instalment-surcharge catch carded. 13:10 hit the wall ("whole subject is boring") → his call 13:13: **cards only, then 'we will see'** (B+ 75 vs A 80 needs 40 vs 45 of 55). Album: BADBADNOTGOOD III. **14:17 first pass DONE: 26/36.** 11 misses re-queued at the deck end (due today): signboard private car · s.3 pre-2016 · marital split · instalment catch · IHT clocks (RD years / you days) · VAT free service · input VAT old logo · SBT 5-yr exits · life-ins SBT base · bonded warehouse · stamp fraction. Crow's key error: IHT appeal is 30 days (s.26), card said 15 (fixed). He switched to MCQ-only at 14:16. **14:40 deck cleared: 2nd pass 7/11, 3rd pass all closed except SBT residence ≥1 yr (picked the 5-mth house; knows the rule cold, misread) → due Tue 8 Dec, serve on the exam morning.** Pattern: 3× locked the option one below the one he meant (misread under speed, not UI, his 'oh'). MCQ log 70% over last 20. Frustration peaks 13:10 + 14:37 ('fuckass subject'), pushed through both.
- 14:42 STOPPED BA202 by decision (B+ 75, not A); Opal locks Instagram at 50 min/day → off to read/write/short movie. 14:45–14:52 *The Brutalist* (watched 6 Dec): his scenes = mine, Van Buren monologue, finished building, rape, László + Erzsébet after the overdose (loved; their distance = the thread he can't place). Crow's guess (labelled): the distance IS the relationship, two separate survivals with no language. Artis: write that scene from Erzsébet's side → [[chapters]].
## 🎓 Midterms 1: DONE (all 6 sat by 4 Oct) → [[project-midterms]]. Finals: AC313 ✅ 23 Nov · MK201 ✅ 26 Nov · AC311 ✅ 28 Nov · FN201 ✅ 2 Dec · BA202 ✅ sat Tue 8 Dec ("pretty good"). **Term 2.1 finals DONE.** Ghost card 64 (BA202 SBT) is dead under his 24 Oct rule, so park it.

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
