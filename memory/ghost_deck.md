---
name: ghost-deck
aliases: ["ghost-deck"]
description: Spaced-repetition deck of questions Korn MISSED in drills; session-start hook serves one due card cold via bin/ghost.py
metadata:
  node_type: memory
  aliases:
    - ghost-deck
  type: project
  originSessionId: fdcec1e9-d0f0-421a-aa68-2f9c7d4377d2
  modified: 2026-11-21T09:53:35.757Z
---

# 👻 Ghost Deck

**Why:** his gap is recognition-not-recall ([[feedback-drill-format]]). He knows it when he sees it and can't produce it from nothing. He won't choose to review, so the hook serves the card to him.

**Rules (Crow):**
- **Every miss in a drill becomes a card**, in that same turn: `python3 ~/crow-config/bin/ghost.py add "<SUBJ>" "<Q>" "<A>"`. A miss means he got it wrong, stopped one sentence early, or needed a hint. Write the Q so it can be answered **cold** with no context. The A is the exact correct answer, taken from the record, not from what I think it is.
- At session start, if the hook prints a card: **ask that question first, alone, before anything else.** No hint, no multiple choice. Then run `ghost.py pass <n>` or `ghost.py fail <n>`. If he's in a hurry or the moment is heavy (a crisis, grief), skip it and don't mention it.
- Boxes: 1 → 3d · 2 → 7d · 3 → 14d · pass out of 3 = retired. A fail sends it back to box 1.
- Seeded 27 Sep from the AC311 error record in [[project-midterms]] (exam moved to early Oct). Cards on a subject stay useful after its exam. **Retire every card for a subject once its exam is sat**, unless he wants to keep them.
- **24 Oct 2026, his call: the deck carries only topics still ahead of him on a test.** All 60 midterm-1 cards (BA202 + AC311 sessions 1–7: cash, receivables, inventory, provisions) PARKED to [[ghost-parked]] (`ghost_parked.md`, not deleted; the hook ignores it). Live deck = AC311 Midterm 2 (PPE onward). Bring a parked card back only if its topic turns out to be on a test (e.g. decommissioning provisions inside PPE cost, or a cumulative AC311 final).

- **11 Nov 2026 16:33, his call: "scrap all the ghost cards and focus on the questions from the past paper"** (AC311 Mid2 Fri 13 Nov mirrors past papers). All 79 AC311 Mid2 cards PARKED to [[ghost-parked]] (not deleted). Revive for the AC311 final (28 Nov) only if he wants them.

## Cards
- 2026-12-07 | box 1 | BA202 IHT | Q: Brother inherits land appraised 160m and takes over a 10m mortgage on it. IHT? | A: 5m. Ladder: 160 − 10 debt = 150 (s.12: deduct liabilities taken on) → 150 − 100 threshold = 50 → × 10% (sibling = horizontal) = 5m. He said 6m: skipped the debt rung (her own warning: 'don't forget to deduct liability').
- 2026-12-07 | box 1 | BA202 IHT | Q: Japanese tourist (no Thai domicile) inherits a Bangkok condo worth 150m. In scope of Thai IHT? Which s.11 group? | A: YES, in scope: Group 3, SOURCE principle (non-Thai receiving an asset SITUATED in Thailand). OUT would be a foreign company with no Thai link inheriting an asset abroad (Singapore house). Tourist visa only kills Group 2 (domicile), not Group 3.
- 2026-12-07 | box 1 | BA202 IHT | Q: Grandson receives inherited land 1 Apr 2026. Deadline to file + pay IHT? Can he pay in instalments, and the catch? | A: Within 150 DAYS of receiving it (s.17) → by 29 Aug 2026. Instalments up to 5 yrs (s.23, Royal Decree): paid in full on the conditions → no surcharge; spread over 2+ yrs → partial surcharge possible. (He said '1 year': that's the OFFICER's deadline to assess after filing, s.18.)
- 2026-12-07 | box 1 | BA202 L&B | Q: Which is NOT exempt from L&B tax: condo common area / embassy office / temple land rented out as a paid car park / Thai Red Cross land? | A: The temple's PAID CAR PARK part. Every s.8 exemption needs 'not used for benefit-seeking'; renting it out = benefit-seeking → that part is taxed. Condo common area (s.8(9)), embassy (reciprocity), Red Cross = all exempt. He picked the condo common area.
- 2026-12-07 | box 1 | BA202 Signboard | Q: Signboard tax: (a) what is the BASE, (b) is a sign on a private car taxed, (c) when can you pay in instalments? | A: (a) AREA in cm², charged per 500 cm², rate by language type; NOT value (min 200 baht/sign). (b) Private vehicle sign = EXEMPT any size (Ministerial Reg.); other vehicles only ≤500 cm². (c) Tax > 3,000 baht → 3 equal monthly instalments (s.19 bis). Collected by LOCAL gov't, not RD.
- 2026-12-08 | box 1 | BA202 IHT ladder | Q: Mr. B dies 15 Jan 2016; estate divided June 2018; son receives 500m SET shares. IHT? | A: 0. Rung 2, s.3: the Act does NOT apply to a death before 2 Feb 2016. The DEATH date decides, not the division date (2018 is the decoy). Run the ladder top-down: divided? → scope s.3 → taxpayer → exempt → s.14 asset → value → liabilities → 100m → rate.
- 2026-12-08 | box 1 | BA202 IHT ladder | Q: Thai co. (70% Thai shareholders) is left 200m land (appraised) by will from Mr. C. IHT? | A: 10m. Group ① taxpayer (Thai juristic, >50% Thai shares); a company CAN take as legatee by will. Only the part ABOVE 100m is taxed (s.12): 200 − 100 = 100 × 10% (not a descendant/ascendant) = 10m. 20m = taxing the whole value, her #1 trap ('don't forget the threshold').
- 2026-12-08 | box 1 | BA202 IHT s.14 | Q: Thai son inherits: Kasikorn deposits · registered Porsche · Apple shares on NASDAQ · unlisted Thai family-co shares · gold. Which are s.14 taxable assets? | A: Deposits + registered Porsche ONLY. s.14 list: immovable property · SET-listed securities · deposits/money · registered vehicles · others by Royal Decree (none yet). NASDAQ/ASX shares = NOT SET-listed → out (from her L8 talk: Thai law can't enforce abroad). Unlisted shares, gold, jewellery out. Group ① 'assets anywhere' = WHERE, s.14 = WHAT; both rungs must pass.
- 2026-12-08 | box 1 | BA202 IHT dividing estate | Q: No will. Marital property 400m + Mr. H's personal property 100m. Heirs: legally married wife + 2 children. Each child inherits? tax? | A: 100m each, tax 0. Step 1: marital property splits first, wife keeps her half (200m) as CO-OWNER, not inheritance. Estate = 200 + 100 = 300m. Step 2: no will. Step 3: statutory heirs, ① descendants; the spouse shares LIKE A CHILD when there are children (CCC 1635(1)) → 300 ÷ 3 = 100m each. 100m is not ABOVE 100m → 0. Spouse is out of the TAX (s.3(2)), never out of the SHARE.
- 2026-12-08 | box 1 | BA202 IHT George case | Q: Somsri (Thai) dies. Husband (legal) survives. Will: 180m SET shares → sister Nok; 60m → each of 3 grandchildren. Remainder to statutory heirs: husband + 2 sons (one monk, one Thai in Australia), 120m land each. TOTAL IHT? | A: 10m. Nok (sister, 10%): 180−100 = 80 × 10% = 8m · grandchildren 60m each → 0 · each son (5%): 120−100 = 20 × 5% = 1m → 2m · husband = spouse, out. Total 8 + 2 = 10m. Missed by reading the sons as 60m: in a long stem, make a who | amount | rate table first.
- 2026-12-08 | box 1 | BA202 IHT procedure | Q: IHT deadlines: (a) RD assessment window after a return was filed (b) when no return was filed (c) appeal against an assessment | A: (a) within 1 YEAR of filing (s.18/20) · (b) within 10 YEARS (no return) · (c) appeal within 15 DAYS of receiving the assessment (s.28); pay within 30 days (s.22). Hook: the RD gets years (1 or 10), the taxpayer gets days (15 appeal, 30 pay, 7 summons).
- 2026-12-08 | box 1 | BA202 L&B property map | Q: Shophouse owner: building · land · name sign on the facade · registered trademark · concrete car park beside it. Which are under the L&B Act? | A: Building + land + concrete car park. Sign = MOVABLE → Signboard Tax (its own Act), not L&B. Trademark = intangible → neither. 'Buildings' include ~600 structures attached to land: fences, pools, roads, CONCRETE YARDS/car parks, piers. Property map: tangible → immovable (L&B) / movable (sign → Signboard).
