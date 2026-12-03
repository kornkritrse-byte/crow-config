---
name: project-conlaw-transcription
aliases: ["project-conlaw-transcription"]
description: "Transcription job for Korn's friend (Chula law): 12 Constitutional Law lecture tapes → V1 verbatim + V2 book-style, both Thai. Started 11 Nov 2026."
metadata:
  node_type: memory
  type: project
  originSessionId: a99c06fb-9a0f-4043-adf9-7e4f34e7202b
  modified: 2026-11-15T15:20:18.311Z
---

**What:** Korn's friend (Chula law, unnamed) asked via Korn on 11 Nov 2026 at 20:28 for ALL 12 tapes of กฎหมายรัฐธรรมนูญ (อ.ดร.ทศพร แสนสวัสดิ์, ภาคต้น 2569) transcribed in Thai, "very accurate", in two versions:
1. **V1:** the lecturer's words kept as spoken, split per tape, on ONE continuous timeline (timestamps run on from tape 1 to tape 12).
2. **V2:** rewritten as an easy-to-read article/book.

**Source:** Drive folder "รวมเทป con" `1ic0fw1GB10EP-xYB_1aRhrAyggYq2QNE` (owner 6840004534@student.chula.ac.th), con 1 (6 Aug) … con 12 (5 Nov). Tape 1 = 2h22; total ~28–30 h (estimate). Slides for ภาค 1–3 were pasted into the Room 11 Nov (no ภาค 4 deck). On a slide: the exam is 4 questions × 25 points (อำนาจสถาปนา/แก้ไข · หลักการพื้นฐานของรธน.).

**Setup:** `~/Desktop/conlaw/` (mp3s, dl.sh, prompt.txt = slide vocabulary for whisper --prompt, test/). Models: turbo (have) vs Thonburian large-v3 q5_0 (`~/thonburian-large-v3-q5_0.bin`, Thai-tuned, from Freitag621) vs ggml-large-v3-q5_0. Bake-off SKIPPED (his call 20:38): full run on Thonburian, launched 20:38 via go.sh → run.sh (resumable; out/ holds .srt+.txt, progress.txt). If the battery dies, he plugs in and run.sh resumes.

**Decisions:**
- 20:36, his call: **V2 FAST = parallel agents, one per tape**, then a final consistency pass by Crow (he accepted the extra usage cost).
- Mark unclear audio `[ไม่ชัด]`, don't guess. Fix terms/names/section numbers against the slides.
- The full run needs the Mac plugged in with the lid open (it was on battery at 93% at 20:33).

**Promised:** V1 ~Thu 12 Nov afternoon. V2 the same day as V1 (fast path).

**21:50 MEASURED (on battery):** turbo = 600 s sample in 350 s (1.7×), Thai poor (ทฤษฎี→ธิศดี, กฎหมาย→กฎมารถ, เลือกตั้ง→เรื่องตั้ง). Thonburian = 35 min of tape 1 in 66 min (0.5×); first 12 min good Thai, then a 20+ min hallucination loop (no timestamps, 30 s blocks). Run KILLED, log in `bad/`. All 12 mp3s downloaded and complete. Local Mac can't do 'very accurate' in a day → options put to him: cloud Thai ASR vs slow local.
**22:25:** no cloud keys on the Mac → asked him for a free Gemini API key (aistudio.google.com) tomorrow; he said "do whatever you need" (taken as OK to upload; friend should know free tier may train on it). VAD test = better Thai (ทฤษฎี, ศาลรัฐธรรมนูญ right) but 0.28× real-time, killed. Overnight: run.sh on Thonburian with `-mc 0 --suppress-regex "ysocial|ZOOM|LINE"` (no VAD), ~0.5× → expect tapes 1–2 by morning. Plan: Gemini for the rest; compare on tape 1.

**12 Nov 10:15:** Gemini via the **Interactions API** (`POST v1beta/interactions`, model `gemini-3.5-transcribe`; generateContent 404s for new users, Pro = 0/day free, flash models 503 under load). 10 min in 15 s, Thai far better than local. Model ignores timestamp instructions → `trall.py` cuts each tape into ~3-min chunks at silences (plan in gem/plan.json), 4 workers, resumable (gem/conNN/NNN.txt). Local whisper stopped; tape-1 Thonburian output kept in out/ as a backup.
**12 Nov 10:30 — FREE TIER WALL:** gemini-3.5-transcribe free = 3 req/min, 10k input tokens/min, **25 requests/day** → stopped at 21/643 chunks (tape 1, first ~63 min done, saved in gem/con01/). Total audio = 31.9 h. Paid price (aistudio pricing page): ~$0.005/min blended → ~$10–12 for everything (~350–420 baht). Needs billing turned on for the key's AI Studio project (his card; his call). trall.py resumes where it stopped.

**12 Nov 13:20 — V1 DONE, V2 launched.** All 190 pieces finished via the Flash-lite rotation (free tier, no billing needed). V1 assembled: `~/Desktop/conlaw/V1_full.md` (1 file, continuous global timeline across all 12 tapes, 31:56:11 total) + `v1_per_tape/con01.md`…`con12.md` (same content split per tape). Cleaned: inter-syllable spaces removed, silence runs collapsed to `[เงียบ]`, timestamps converted to global HH:MM:SS. V2: 12 parallel agents launched, one per tape, each reading its `v1_per_tape/conNN.md` + the glossary (`prompt.txt`), writing a rewritten book-style chapter to `v2_chapters/conNN.md`. Once all 12 report back: read each chapter, do one consistency pass (terms/headings), concatenate into `V2_full.md`, then upload both V1 and V2 to a Drive folder and send Korn the link.

**Delivered 12 Nov:** Drive folder "ConLaw - รัฐธรรมนูญ (ภาคต้น 2569)" `1O1FV3UVMptLTQ2K1QJ3hE0te1m2_nAoo` (V2 = "Con Law พี่เจมส์ คาบ1-12.md", V1_full.md, subfolder "V1 per tape" `1ttQJ490sCK8mvTeYeoY7Fi2mwdxWYx-T`).

**3 Dec 11:48 — ROUND 2, his ask ("asap"): con 13 (12 Nov lecture) + con 14 (19 Nov), same source folder.** dl2.py → trlite2.py (same Flash-lite rotation, 600 s chunks, gem/L13, gem/L14) launched via go2.sh, log gem/lite2.log. `assemble2.py` builds v1_per_tape/con13–14.md on the global timeline from 31:56:11. Then V2 chapters 13–14 (agents), upload to the same folder.
**3 Dec 12:55 — ROUND 2 DELIVERED.** Same Drive folder: V1 `V1 per tape/con13.md` + `con14.md` (global timeline 31:56:11–37:02:52; V1_full.md updated to 14 tapes, backup `V1_full_1-12.bak`) · V2 `Con Law พี่เจมส์ คาบ13-14.md` (283 KB; local also `V2_full_1-14.md`). Ch13 = ประชาธิปไตยทางผู้แทน + องค์ประกอบ 5 ข้อ · Ch14 = ประวัติรัฐธรรมนูญไทย 2475→2550 + exam prep (last lecture). V2 chapters run ~0.4× V1 (earlier ones 0.16–0.31): fuller, not trimmed.
**Gotchas learned:** flash-lite LOOPS or HALLUCINATES on break audio and sometimes on plain speech → after every run scan chunks for timestamps > chunk length + repeated segments; redo bad chunks via `redo_split.py <tape> <start> <end>` (2-min pieces). Local whisper turbo = cheap 3rd opinion: "ขอบคุณภาพ"/"ที่สุดท้าย" loops = no lecture speech. Tape 13 break 33:13–33:24 had FLUENT fake lecture text from Gemini (removed, now [พักการบรรยาย]). 7 + 2 [ไม่ชัดจากเทป] spots in V2 (names, a 2569 barcode-ballot ruling, a 2560 referendum figure).
