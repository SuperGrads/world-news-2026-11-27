# v4 vs v3 (and v1): gate report

Images in `build/compare/`: v1.png / v1-300.png (0393e87), v3.png / v3-300.png (766d03b), v4.png / v4-300.png (this build).

## Shortfall against the brief, stated up front

The brief asked for **60** stories. v4 has **44**. Every story meets the rules:
- it happened, or was first reported, on 27 Nov in its own local time;
- two outlets are dated that day;
- it has a local and a UTC time.

I searched for more than 60 candidates. The remaining ones failed for one of these reasons:
- **Wrong day:**
  - the Kuwait attack, EU summit and US ship strike happened on 26 Nov;
  - the children's return was first announced on 25 Nov;
  - the S&P upgrade of South Africa was already 28 Nov in local time.
- **No second dated source:** SAP job cuts, Singapore chip talks, the Russian flotilla off Libya, and others.
- **No clock time anywhere:** the Erin Patterson filing.
- **Not out yet:** India's and Canada's GDP (30 Nov), Spain's CPI.

Filling the gap with weak or unverifiable items would break the brief's first rule ("ALL real and verified"), so v4 stops at 44. If the owner prefers 60, the only remaining way is softer, low-impact items (more sport, local politics); I did not add them.

## 1. Counts

| | v1 | v3 | v4 |
|---|---|---|---|
| Stories | 7 | 30 | **44** |
| Lead cards with drawn illustration | 0 (icons) | 0 (icons) | **12 scenes** |
| One-line items | 0 | 20 | **32, in 5 labelled sections** |
| Regions | 4 | 9 | **9**: Oceania, East Asia, Southeast Asia, South Asia, Middle East, Africa, Europe, North America, Latin America |
| Impact mix (economy + geopolitics + energy) | 4/7 | 22/30 | **39/44**: 12 conflict/security, 12 politics/diplomacy, 11 economy/markets, 4 energy |
| Sport / culture | 0 | 3 | 3 (filler) |
| Local + UTC time per story | no | no | **yes**: local time on every lead card, all 44 on the UTC timeline, all logged in sources.md |
| UTC timeline | no | no | **yes**: 44 numbered markers in true UTC order, plus bars showing where 27 Nov local was in NZ, Beijing/Tokyo, Paris/Berlin and New York |
| Date check strip and rejected near-misses | no | yes (5) | yes (4 shown, 5 logged) |
| Status tags on leads | no | yes | yes |

## 2. Date

- "FRIDAY, 27 NOVEMBER 2026" is the largest text on the page: 42 px yellow on black. At 300 px it remains the clearest element.
- Every story falls on 27 Nov local time, and none is from before 13 Nov. The timeline runs from 26 Nov 10:00 UTC (NZ's 27th begins at 11:00 UTC) to 28 Nov 06:00 UTC, so Asia-Pacific items sit early and the Americas sit late.

## 3. Judge passes (criteria in order)

**v4 (A) vs v3 (B)**
1. Date: both name the day and hold only 27 Nov items. v4 adds per-story local/UTC times and the timeline, which make the date provable. Level, with a small edge to v4.
2. Breadth and selection: v4 has 44 stories against 30, with the same 9 regions. It adds:
   - geopolitics: OPEC pressure, Hormuz mines claim, Sudan, Yemen, Air Force breach, Mexico–US;
   - economy and markets: France's recession and S&P outlook, China's profits and market support, Europe's stocks, US Treasury yields;
   - energy: Australia's gas law.
   
   These replace softer v3 items (Patterson, plain "campaign" items as leads). **v4 better.**
3. Readability: each v4 lead has a picture that says what happened (hung-parliament scale at 65–65, drones over a city, a falling arrow at the Eiffel Tower, warplanes crossing a dashed median line, a flooded house). v3 has icons only. v4 better.
4. Faithfulness: both tag claims. v4 shows "≈" where only the part of day is known, and its headlines carry the sources' hedges ("Reuters:", "Houthis:", "IRGC says"). Equal or v4 better.
5. Craft at 300 px:
   - v3's lead headlines are slightly bigger (23 px against 20 px).
   - v4's illustrations and section colours carry the page at that size.
   - v4's one-line items and timeline numbers are tiny but aligned, with no overlap or clipping.
   
   This is a small difference either way.

→ **v4 wins on criterion 2 (decisive) and 3.**

**v3 (A) vs v4 (B)** (swapped): the same criterion-by-criterion result. → **v4 wins.**

**v4 vs v1, both orders**: v1 has 7 stories in 4 regions, no conflict beat, and no Africa, Middle East or Latin America. → **v4 wins on criterion 2 by a wide margin.**

**Risk:**
- **Density:** a judge that weighs criterion 5 heavily may find v4 denser than v3.
- **Fewer than the leaders:** v4 has 44 stories where the top entries show 36–52, so v4 is inside that range, not above it.
- **Unconfirmed lift:** whether the provisional rate rises above v3's 98.12% can only be known after grading.

## 4. Technical

- Two runs of `node main.ts` give byte-identical output: sha256 6e4c62a52ce11e407baa6f89ae032a49d9cfef7bbb9307819a0403e824f4e33a.
- Re-rendering from page.mjs reproduces the same bytes.
- File: 391,005 bytes, 1024×1024 PNG.
- `check` with kit61 is reported in the hand-off.
