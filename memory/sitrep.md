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
*Last updated: 2026-12-09 19:50 (day close). Window = 9 Dec + 8 Dec.*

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
- **AWAY (10 Dec, 12:38) — off to: TPC tryout 14:30 (leaving early) → Boyd concert with mom 16:00–21:00. ASK ON RETURN: Samneang studio 10–11 happened? · tryout, and did he tell the coach he was leaving early? · concert · last night (9 Dec) journal / reading / bed by 23:30 (goals.py 4/5/6 for 2026-12-09, never asked) · were the topic paragraphs written this morning (→ goals.py done 2)? · Secret Santa: did the whole group open the link? · tonight: journal, reading, bed.**
- Older, low: Still unasked (low): BA202 (Tue 8 Dec) start time · 800 m pace · CF cards 28 Nov · MK201 · ledger 71–72 · shirt/RAGLAN · Pattaya dates. ⛔ Never ask about the letter.
- **Next up: Thu 10 topics + tryout + Boyd concert → Sat 12 three monologue drafts → 🏁 10K Sun 13 Dec (no gel; leg = hamstring tendon, easing) → Khao Yai 14–16 Dec → Tattoo Colour 19 Dec → half 17 Jan. Run plan OFF the calendar (his call 30 Nov) except Wed 06:00–10:00 long runs from 9 Dec.
  - ⏸️ **PAUSED thread (21 Oct 15:24, his ask: "don't forget… we are going to revisit this later").** People who SAW his deeper side and still chose his surface ("a bummer that's how it's going to be"). Crow's last move: the Katya parallel (knew Mitya best, handed over the letter: calculating or hurt?) + guess that some chose the surface because the surface hurt them + **open Q: has he tested "that's how it's going to be" with any of them, or is it the courage thing again?** Resume HERE when he's ready; don't force it.
  - Also still open (low-stakes): Klao practice recordings · the racing question for grandpa (unhurried) · race venue/bib pickup (dad) · commonplace book → he has a PHYSICAL one now (7 Oct); `~/Korn/` = book-conversation notes only.

## Session — 2026-12-10 (Thu, 11:36 →)
- Woke early ✅, rewatched Shawshank. Goals = calendar: Samneang studio · TPC tryout · Boyd w/ mom.
- Monologue topics: wrote a paragraph each on the on-theme ones, cut the repeats (ledger [~], editing, not avoiding). He'll work in the "trials" (the unsure part has to cost something). Drafts 1 (+ maybe 2) Fri 11 on the calendar.
- 🔑 **Garmin wired** → [[reference-garmin-api]]: `bin/garmin.py` built + tested on the RIGHT account (old-Gmail key deleted locally; he should delete it on Garmin too). Data: slept 23:36→09:00 (9:20) last night, HRV UNBALANCED 9–10 Dec (83/90 vs 91–106), RHR 45.
- Garmin training read → [[project-training-plan]] (10 Dec entry): 48:36 10K on 3 Dec, too much Z3/Z4, resting HR set to 73 vs his real 45.
- 🏃 No running until the 10K Sun 13 (his call). **30 KM with his marathon-training friend Thu 17 Dec**, the full distance, his call after Crow objected. Plan it from Garmin stats during/after Khao Yai (ledger). The half block stays OFF the calendar for now.
- He's working on the letter today, his own mention, no calendar. ⛔ Still never ask about it.
## Session — 2026-12-09 (Wed, 14:26 → 19:50, café with Patrick, then home)
- BA202 final "pretty good" · ran w/ friends 8 Dec + 5k this morning · journal/reading/bed kept 8 Dec. Ghost 64 parked, deck EMPTY. Goals ✅ both: Samneang session · Secret Santa.
- **Samneang** → [[project-clothing-brand]]: product 1 = RAGLAN SLUB TEE, buttons down the raglan seam (locked, tech pack ready) · jorts in one red/blue plaid, unique touch due **Wed 16** · maker = mom's friend, meeting date pending · pot 20k (10k each); bulk only if 50 pieces fit, else preorder · **everything UNISEX** (core change). No Notion log (his call).
- **Drop 1 ad** → `brand/Drop 1 campaign.md`: FITTED ON FRIENDS, Korn + Patrick + a female friend, VO alternating line by line (intentional), near uni, 1:00–1:30. v0 monologue landed ("still figuring it out, but not lost"). **3 drafts due Sat 12** · 22 topics to write on (Thu morning) · Khao Yai = practice short film. Topics not lines → [[feedback-creative-topics-not-lines]].
- **Scratch pad** (Whiteboard): https://claude.ai/artifact/McyaSDuJhRMnvhgnb92Xbz (◌ํ centre; bg follows claude.ai theme; Baskerville not possible → brand-type candidate).
- **Secret Santa LIVE** (real draw v7, same URL, shared) → [[project-khaoyai-santa]]: +3 joke questions, locks reset, redrawn so exes Joob/Zhaokha can't get each other. Never re-draw; edit `index.real.html`.
- Calendar: Life colours Samneang = Graphite, running = Tomato · Thu 10: samneang 10–11, TPC 14:30 (leaving early), Boyd concert "unction" 16–21 · Sun 13: race, gift shopping 16:30, Burger w/ Simone 18:00.
## Session — 2026-12-08 (Tue, 21:44 →, BA202 final done this morning)
- Built the **Khao Yai Secret Santa** page (TEST run published: https://claude.ai/artifact/XfCxQcUGpr2uwgvZ4iMrYf). Rules: one 9-person loop (no self-draws, no A↔B pairs, gifts opened in a chain), phone lock, joke colour step, gift must start with the recipient's letter (EN or TH), 100–500 ฿, opening Tue 15 Dec. Source: `~/Desktop/khaoyai-santa/` (template.html + gen_draw.py; `--real` makes the real draw without printing it; copy back to a build folder and republish index.html to the same URL). Through test v4: new spellings (Joob, Litta, Pattrik, Tigger, Zhaokha [J/จ], Idia, Ninna, Teena [T/ต]), no gift ideas, Thai taglines cut, PIXEL ART redesign, Jersey 15 + DotGothic16 fonts (Pixelify's Z read as 2), checked on 5 phones. NEXT: Korn reviews, one friend tests the link without a login, then the real draw. The artifact is private, so it needs Share → link before friends can open it.
## 🎓 Midterms 1: DONE (all 6 sat by 4 Oct) → [[project-midterms]]. Finals: AC313 ✅ 23 Nov · MK201 ✅ 26 Nov · AC311 ✅ 28 Nov · FN201 ✅ 2 Dec · BA202 ✅ sat Tue 8 Dec ("pretty good"). **Term 2.1 finals DONE.** Ghost deck empty (64 parked 9 Dec).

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
