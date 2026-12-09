---
name: project-khaoyai-santa
aliases: ["project-khaoyai-santa"]
description: Secret Santa page for the Khao Yai trip (14–16 Dec 2026, opening Tue 15 Dec), built 8 Dec; test run live, real draw still to run
metadata:
  type: project
---
Built 8 Dec 2026 21:44–22:25 at Korn's ask. 9 people, 100–500 ฿ (nothing over 500), opening **Tue 15 Dec** at Khao Yai.

- **Link (artifact, private until he Shares it):** https://claude.ai/artifact/XfCxQcUGpr2uwgvZ4iMrYf, at **test v5** (9 Dec 19:2x: the pause after the colour answer went 1.3 s → 3.3 s, his ask).
- **Source:** `~/Desktop/khaoyai-santa/` (template.html + gen_draw.py + Playwright checks pw.cjs / phones.cjs). To build: copy to a folder, `python3 gen_draw.py --test|--real` → index.html, then republish that file to the same URL (pass `url`).
- **Rules (his calls):** one 9-person loop (no self-draws, no A↔B pairs, gifts opened in a chain) · phone lock in localStorage (the first name confirmed sticks; incognito beats it, accepted, it's "trust each other") · the colour question is a JOKE, any answer passes · the gift must start with the recipient's letter, EN or TH (first consonant) · no gift ideas, no Thai taglines (corny, his word) · pixel-art look.
- **Names are deliberately misspelt (except Korn):** Korn K/ก · Joob J/จ · Litta L/ล · Pattrik P/พ · Tigger T/ท · Zhaokha **J**/จ · Idia I/อ · Ninna N/น · Teena T/**ต**.
- **Korn is in the draw, so he must never see the real pairs.** `--real` prints only OK. Results are XOR'd with SHA-256(salt|giver) in the page, so view-source shows nothing readable.
- Fonts: Jersey 15 (display) + DotGothic16 (body) + Sarabun (Thai letter). Pixelify Sans was dropped because its Z read as 2 and its 5 as S. Checked on iPhone SE/13/15 Pro Max + Galaxy S9+/Pixel 7.

**Left:** ~~his run-through~~ ✅ 9 Dec 19:22 "works fine for me" → one friend opens the Shared link with no login (if not → GitHub Pages) → `--real` → republish → he sends the link to the group, by ~12 Dec.

- **9 Dec 19:2x: friend login test PASSED** (link shared "anyone with the link", she opened it). **19:3x: ✅ REAL DRAW PUBLISHED (v6)** on the same URL. Changes for the real one (his ask): lock RESET (new key `khaoyai-santa-2026-real:me`, so every phone starts fresh) + **3 joke questions** (favourite colour → birthday → dad's name; any answer passes, 3.3 s quip after each). Checked on a test build (iPhone 13, no errors) BEFORE the real run; `--real` printed only OK.
- ⚠️ **NEVER rerun `--real` now.** People may have drawn already. The published real page is saved as `~/Desktop/khaoyai-santa/index.real.html`: for any later tweak, edit THAT file (or copy its `const DRAW = …` line into a fresh build) so the pairs stay the same. `template.v5.bak` = the pre-questions template.
- Next: Korn sends the link to the group (by ~12 Dec).
- **9 Dec 19:40 REDRAW (v7), his ask:** Joob and Zhaokha are EXES, so neither may draw the other (`BANNED` in gen_draw.py, checked in `check()`). Zhaokha had called Korn asking for a rerun. New real draw published to the same URL; locks KEPT (key unchanged, people stay locked to their own names and just see their new recipient on reload). Verified: all rules pass + neither exes direction. `index.real.html` = this v7 draw (the v6 one is gone). Korn had already seen his v6 recipient, so he gets a new one.
