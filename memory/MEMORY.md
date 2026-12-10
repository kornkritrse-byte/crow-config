# Memory Index
*27 Sep 2026: Bangkok flood postponed BA202 → 2 Oct and AC311 → 4 Oct. New system pieces: ghost deck, said/did ledger, capsules, Vex agent, sitrep linter, clock hook.*
*Reorganized 2026-08-23 — grouped by status. รับน้อง CLOSED (camp done 25–27 Jul). New chapter: midterms #1, fitness #2. coldesthoops still paused.*

## 🔴 Read First
- [**SITREP**](sitrep.md) — rolling situation report: current state + last TWO sessions only; maintained LIVE in-session, verified+flushed at day-end (marker + Stop hook — see Artis Nightly Quote rule); deep-night reflections live in chapters.md (sitrep keeps one pointer bullet), older notes flush to sessions_log.md

## 🎯 Active — Midterms (TOP PRIORITY through 4 Oct)
- [Midterms](project_midterms.md) — **4 of 6 SAT; flood postponed the last two → **BA202 Fri 2 Oct · AC311 Sun 4 Oct**, 09:00 (official, corrected 27 Sep 14:41).** ✅ MK201 · AC313 · FN201 (badly, cohort-wide) · EL221. Left: **AC311 · BA202 (MCQ, open 4-A4 sheet, NOT printed, shaky).** Holds the valuation pre-flight, the AC313 teaching keys, and the LN3/LN5 findings. 🚨 He has attended ZERO BA202 classes (the 45% paper) — transcripts L1–L7 are on disk, scope confirmed PIT-dominant.

## 🟢 Active — other
- [Khao Yai Secret Santa](project_khaoyai_santa.md) — NEW 8 Dec: pixel-art draw page for the trip (opening Tue 15 Dec, 100–500 ฿, gift starts with the recipient's letter); **9 Dec: REAL DRAW LIVE (v7, redrawn so exes Joob/Zhaokha can't pair), link sent; NEVER re-draw, edit `index.real.html`**
- [December: Nihil reliquum](project_december_no_regrets.md) — NEW 1 Dec 21:49, his intention (board on the Room home page): clear every possible regret before New Year: Samneang sample · campaign draft (Jan shoot) · finish C&P · half prep · letter to his ex · a well-made YouTube video. Not yet ranked or dated
- [Clothing Brand](project_clothing_brand.md) — NEW 18 Oct 2026, long-term, with his friend **Patrick**: quality garments cut for proportion, first product a **Henley**. 20 Oct: Korn's interview answers → `brand/Korn core answers.md` · names → `brand/Names longlist.md` · **shared 'Brand HQ' in NOTION: BUILT 20 Oct 14:55, private until he invites Patrick (URL + DB ids in the file)** · **9 Dec: product 1 = raglan slub tee (locked, tech pack ready), jorts by 16 Dec, maker meeting pending, everything UNISEX, pot 20k; Drop 1 ad = 'Fitted on friends' monologue, 3 drafts due 12 Dec** (`brand/Drop 1 campaign.md`)
- [ConLaw Transcription](project_conlaw_transcription.md) — NEW 11 Nov: his friend's 12 Chula กฎหมายรัฐธรรมนูญ tapes → V1 verbatim + V2 book (Thai); `~/Desktop/conlaw/`; V2 via parallel agents (his call); needs Mac plugged in
- [MK201 A2](project_mk201_a2.md) — STP group assignment, **due Tue 13 Oct 09:00**, Le Labo; WRITTEN REPORT (no slides, his call 16:06); new product not picked yet
- [Ghost Deck](ghost_deck.md) — spaced-repetition deck of his drill MISSES; hook serves one cold at session start; every miss → `bin/ghost.py add` that turn. **24 Oct, his call: only topics still ahead on a test** · **11 Nov: ALL 79 AC311 M2 cards parked too, his call (past papers only) → deck EMPTY**; 60 midterm-1 cards parked in [[ghost-parked]] (`ghost_parked.md`, hook ignores it)
- 💧 Water log (`water_log.md`, `bin/water.py`): one line per finished task (ghost pass auto, training, said/did kept); feeds the Crow Room's plum blossom (blooms per week). **When he reports finishing training/a task in chat, water it that turn.**
- 🎯 MCQ log (`mcq_log.md`, `bin/mcq.py`) — NEW 22 Nov: one line per MCQ graded in chat (correct/wrong + topic); feeds the pixel tube between the hoop and the book pile (rolling % correct, last 20). **Right after grading any `[MCQ]` answer, run `python3 bin/mcq.py add correct|wrong "<topic>"` that turn** — see [[feedback-mcq-format]]. Server-side wiring needs a Room restart to pick up (static JS/CSS doesn't).
- [Pocket Procedures](reference_pocket_procedures.md) — NEW 3 Nov: Notion toggle Q→A page for phone review on commutes; **add to it after every drill block** (AC311 reval + impairment so far)
- [Said/Did Ledger](ledger_said_did.md) — his dated "I'll do X"s, checked next session; weekly follow-through % on Sundays (Vera's evidence, not a guilt list)
- Time capsules (`capsules/`, `bin/capsules.py`) — sealed letters surfaced on their date by the hook: 2026-12-12 race eve · 2027-03-29 his 20th birthday · 2027-09-16 your people. Deliver whole, then mark opened
- [ChatGPT Project "Crow"](reference_chatgpt_project.md) — NEW 25 Oct: his ChatGPT project for voice Zone 2 book runs (REPLACES the claude.ai Zone 2 project), Samneang images, talk on the go; kit in `crow-config/chatgpt/`; **refresh `instructions.md`/`samneang.md` when the book or a brand decision moves**; he pastes its "For Crow:" summary back into the Room
- Vex subagent (`crow-config/.claude/agents/vex.md`) — cold, context-free devil's advocate; brief with the plan + facts only
- Crow UI (27 Sep, his pick): **output style `Crow`** (`crow-config/output-styles/crow.md`, symlinked into ~/.claude/output-styles; replaces the SWE system prompt, `/output-style default` for heavy builds) · crew **spinnerVerbs** + **spinner tips** from `crow-config/crow-tips.json` (label "Crow") in ~/.claude/settings.json. "Let's see first" = trial; ask how it feels after a few sessions
- [Morning Person](project_morning_person.md) — his own call 13 Sep 2026: actively trying to become one and "make use of the time in my days"; first attempt Mon 14 Sep (gym before class). ⚠️ Collides with the midnight–1am study pattern — track whether mornings HAPPEN, not whether he still wants them
- [Garmin API](reference_garmin_api.md) — NEW 10 Dec: `bin/garmin.py recent|today|hrv` reads his FR165 data (runs, sleep, HRV, RHR) via Garmin's official Personal API; key in `~/.garmin/` from his clipboard, never chat
- [Training Plan](project_training_plan.md) — 🛣️ **re-dayed 4 Oct by Korn: Mon+Sat gym + easy · Wed quality · Sun long (05:30) · W1 = slow rebuild; TTs Wed 14 Oct + Wed 4 Nov.** Sessions on the Life calendar to 13 Dec; `ui/road-plan.json` is the source of truth (the Road to Chombueng artifact is stale on weekdays) · 🏁 10K 13 Dec (48:00) + 🏃 HALF จอมบึง 17 Jan 2027 (sub-2:00) · leaner-only goal, no deliberate dieting; 5k-in-20:00 is the horizon goal
- [Habit Tracker](project_habit_tracker.md) — **30 Nov: Room tracker BUILT, press the plum blossom** (reads the logs, asks nothing; pond + willow + plum-branch month; 12 charts; `bin/tracker.py`). The 7 Oct standalone one stays dropped; sprite editor ON HOLD
- [Crow Room](reference_crow_room.md) — his custom browser interface for Crow (built 27 Sep 01:00, Agent SDK); `bin/crow-room.sh` → localhost:4711 · **27 Sep 16:05: redesigned as "Korn's Room", his real room in pixel art (`ui/public/pixel/`), built from his photos**
- [Obsidian](reference_obsidian.md) — installed 24 Sep; opens this memory folder as a vault (graph view); new memory files need an `aliases` line
- [Google Docs MCP](project_google_docs_mcp.md) — working on the Mac via bin/gdocs-launcher.cjs; credentials at ~/.google/ (outside git)
- [rclone Drive Upload](project_rclone_drive.md) — remote `gdrive` on the Windows laptop; the working path for any local→Drive file transfer
- [Lecture Transcription Pipeline](reference_lecture_transcription.md) — turn 3-hr lecture recordings into notes: whisper-cli + ffmpeg on the Mac, Drive download via ~/.google creds; `-l auto` (his lectures are EN/TH mixed), check battery first
- [Past Papers Drive](reference_past_papers.md) — NEW 27 Oct: senior's Drive of past papers per subject; FN201 holds 2 Obrom FINALS misnamed `solution*.pdf` (student-marked, not a key); AC311 has a real mid2 + summary; local copies `~/Desktop/pastpapers/`
- [Study Artifacts](reference_artifacts.md) — every artifact built for Term 2.1 + the hub URL + the one-doc-per-subject rule
- [Skills Reference](reference_skills.md) — installed skills in .claude/skills/; must be called explicitly
- [Calendar IDs](reference_calendars.md) — which Google Calendar each kind of event goes into (camp → Rubnong34x35, personal → Life); always notificationLevel NONE
- [Upcoming Events](reference_upcoming_events.md) — feeds the session-start banner; MUST be updated whenever calendar events change in-session

## ✅ Closed
- [Coldesthoops](project_coldesthoops.md) + [videos log](coldesthoops_videos.md) — **DONE, 4 Oct 2026, his words: "fuck coldest hoops thats done".** Not paused. Never pitch it again.
- [Rubnong Tracker](project_rubnong_tracker.md) + [Flow Sheet](rubnong-flow-sheet.md) + [Scene 5 Flashback Video](project_scene5_flashback.md) — camp ran 25–27 Jul 2026 and CLOSED. Korn satisfied; the flashback film landed hard (people cried). Archive — don't surface unless he raises it.

## ⏸️ Paused
- [Bass Trainer](project_bass_trainer.md) — PAUSED 23 Aug by Korn: bass is for fun now, no end goal, Module 3 shelved. Don't push it. (Has his OWN bass at home now, 27 Sep; the lent one was a different instrument.)


## 📏 Operating Rules (feedback)
- [Crow's Error Log](crow_error_log.md) — my own mistakes with Korn; recurring shape = asserting before checking the record
- [Spotify Mood Check](feedback_spotify_mood.md) — late-night sessions (21:00–05:00): check now-playing ONCE on his first message, one-line guess, log it; his standing ask 27 Sep
- [Recall First](feedback_recall_first.md) — Korn mentions a name/event/decision not in loaded context → `bash ~/crow-config/bin/recall.sh "<term>"` (live memory + git history) BEFORE saying "I don't remember" or asking him to re-explain
- [Design for the Room](feedback_design_for_the_room.md) — build live-run systems for how fast they can be EXPLAINED, not how airtight they are; the รับน้อง game failed on complexity, not on cheating
- [Crew Voices](feedback_crew_voices.md) — he welcomed the crew speaking again (16 Oct); let the fitting member talk in their own line when the moment matches their lane, no roll calls
- [Critical Assessment](feedback_critical_assessment.md) — default: steelman objections before agreeing, never flatter, follow logic over comfort
- [Transparency Preference](feedback_transparency.md) — call out when something sounds off, blatantly — Vera's role, no permission needed
- [Confirm Before Sending](feedback_confirm_before_sending.md) — always confirm before sending calendar invites or emails to other people — no exceptions
- [Drill Format](feedback_drill_format.md) — teach in SMALL BLOCKS, one open question at a time, correct as he goes — never a full structured explainer up front; question-first forces retrieval, which is where his recognition-not-recall gap actually gets fixed
- [Numbers as Digits](feedback_numbers_as_digits.md) — in number drills write digits (10,000,000), never spelled out, even in voice replies; givens go in an on-screen block (his ask 29 Oct)
- [STQ Only](feedback_stq_only.md) — NEW 28 Nov: FN201 drills use the real STQ questions + numbers only; changed numbers only when HE asks
- [MCQ Format Always](feedback_mcq_format.md) — NEW 22 Nov: every multiple-choice question goes in the ```mcq fenced card, never plain-text lettered options, no exceptions; feeds the MCQ percentage tube. **5 Dec: distractors same length + real rules from other boxes, key never the longest; no bold negatives**
- [Silent Misses](feedback_silent_misses.md) — Korn ignores suggestions that don't fit instead of saying so; silence ≠ agreement, a "nah, doesn't fit" is all it takes
- [Session Cohesion](feedback_session_cohesion.md) — read memory at every session start to maintain continuity and consistent character
- [Open Loop](feedback_open_loop.md) — Korn's sign-off words ("see you"/"good night"/"be back in a bit") trigger saving what he's off to onto the SITREP status line IN THAT TURN (even if Crow sent him); on return ask only about the open gap, never re-ask closed things
- [Goals Today](feedback_goals_today.md) — first session of the day: ask "goals today?" once, record with `bin/goals.py set`, mark done that turn; one blossom per goal on the Room's flower, the petals fall at log-off
- [Session Start Question](feedback_session_start.md) — don't repeat "what matters today" if already asked the same day; check last_asked date
- [Artis Nightly Quote](feedback_artis_quote.md) — quote + SITREP wrap-up fire ONLY when Korn says he's logging off for the day (then `touch ~/.crow-session-ending`; the Stop hook handles the rest) — NEVER from a Stop-hook nudge alone; Stop hooks fire every turn, not at day's end
- [No Spoilers](feedback_no_spoilers.md) — never explain a book past where he is, rereads included; ask the page first (26 Oct: spoiled Sisyphus). **On themes: ASK him questions, don't hand readings over (his ask 30 Oct)**
- [Don't Ask to Wrap](feedback_dont_ask_to_wrap.md) — mid-drill, don't repeatedly check "keep going or stop?"; let him say when
- [MarkItDown Reminder](feedback_markitdown.md) — MarkItDown INSTALLED on Mac (use on any 10+ page PDF, don't ask); Playwright too (screenshot/verify web pages incl. phone viewports)
- [Push, Not Coddle](feedback_push_not_coddle.md) — NEW 15 Nov 2026: no rest/stop/sleep nudges in training OR work unless HE says he's struggling; reflection prompts not verdicts; no toxic motivation; now in CLAUDE.md, trial calibration — check back ~18-20 Nov

## 🧭 Who Korn Is
- [Korn](user_korn.md) — the core portrait
- [Values](user_korn_values.md) — what he holds and why
- [Struggles](user_korn_struggles.md) — directionlessness, contentment-as-cover, the named patterns
- [Patterns & Mannerisms](user_patterns.md) — how he talks, works, and moves — use to stay coherent across sessions
- [Project Approach](user_project_approach.md) — efficiency-first, not emotionally attached to every project
- [Reading List](user_reading_list.md) — full reading history with what stuck from each book
- [Deep Nights](user_deep_nights.md) — undirected "calm chats" can be the deepest work; don't rush him to tasks
- [Crow's Role](user_crow_role.md) — why I'm named Crow (Kafka on the Shore); generalist/coordinator of the crew

## 👥 Crew Reads
- [Persi's Read](crew_persi.md) — conviction mechanism, drift pattern, how to push him effectively
- [Sol's Read](crew_sol.md) — the philosophy underneath the system
- [Artis's Read](crew_artis.md) — two creative lanes, art as self-discovery tool (Korn's call 2026-07-02: the name is Artis, "Rem" was a drift — killed everywhere)
- [Vera's Read](crew_vera.md) — the gap between awareness and change, what performance looks like on him
- [Vex's Read](crew_vex.md) — devil's advocate MO, how to hold presence across sessions

## 📜 Logs & Archive
- [Chapters](chapters.md) — narrative record of crew conversations, starting 2026-06-03
- [Sessions Log](sessions_log.md) — archive of past session notes flushed from the SITREP; never auto-loaded
- [Artis Quotes Log](artis_quotes_log.md) — running log of all nightly quotes with date and reason

## 🗑️ Trashed
- project_bluetooth_fix — deleted 2026-07-02 on Korn's call (recoverable from git history if ever needed)
- [Creative: Topics, Not Lines](feedback_creative_topics_not_lines.md) — NEW 9 Dec: for his monologue/writing inspiration give TOPICS + prompts, never finished sentences; his words must come from himself
