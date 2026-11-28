# v3 vs v2 (and v1): self-check gate

Images (1024 px and 300 px) are in `build/compare/`: v1.png / v1-300.png (commit 0393e87), v2.png / v2-300.png (commit 7a56240), v3.png / v3-300.png (this build).

## 1. Counts

| | v1 | v2 | v3 |
|---|---|---|---|
| Stories | 7 | 7 | **30** |
| Lead cards (big headline + fact + status tag) | 7 | 7 | **10** |
| One-line items | 0 | 0 | **20** |
| Regions | 4 (Oceania, S Asia, E Asia, N America; Gulf as markets) | 5 (+Europe via Ukraine) | **9**: N America (USA ×3, Canada), Latin America (Ecuador), Europe (Ukraine ×2, Russia ×2, Germany, Spain, England), Middle East (Gaza, Lebanon, Israel, Iraq, Qatar, oil), Africa (Burundi, DR Congo/Uganda), South Asia (Bangladesh), East Asia (China, Taiwan, Japan, S Korea), Southeast Asia (Indonesia), Oceania (NZ ×2, Australia ×2) |
| Beats | 4 | 5 | **6**: conflict (7), politics (11), economy (9), courts (3), disaster (2), sport (3) |
| Status tags on leads (OFFICIAL / REPORTED / CLAIM / ONGOING) | no | no | **yes**, 10 of 10 |
| Two outlets per story, URL + publish time + event time in `build/sources.md` | partial | partial | **30 of 30**; each story has at least one page opened and read, the rest seen in dated search results where the site blocked fetching (marked in the table) |

## 2. Date

- The date "FRIDAY, 27 NOVEMBER 2026" is the largest type on the page (40 px bold on a black bar). It is readable in v3-300.png.
- Date-check strip is present under the date: "Every story here happened, or was first reported, on Friday 27 Nov 2026 (any time zone), confirmed by 2 outlets dated that day."
- "Left out — real, but not 27 Nov" box lists 5 rejected near-misses, each dated: the Kuwait drone attack (26 Nov), the EU budget summit (26 Nov), the US disabling a ship (26 Nov), Ebola cases passing 12,000 (26 Nov), and the Cairo tanker fire (25 Nov).
- Items from before 13 Nov: **0**. Items whose event falls outside 27 Nov in every time zone: **0**.
  - Bangladesh is the shutdown that began on 27 Nov, not the call for it.
  - Virginia is the emergency declared on 27 Nov, not the storm of 26 Nov.
  - Patterson is the High Court application lodged on 27 Nov.
  - The NZ final count was released at 2 pm NZDT on 27 Nov.

## 3. Judge passes (criteria in order; the first that differs decides unless a later one differs by much more)

**v3 (A) vs v2 (B)**
1. Date / one day: both name 27 Nov 2026 prominently and both hold only 27 Nov items. v3 also proves the date: a date-check strip, near-misses rejected with their dates, and two sources per story. Tie, slightly in v3's favour.
2. Breadth: v3 has 30 stories across 9 regions and 6 fields, including Africa, Latin America, the Middle East, sport and courts. v2 has 7 stories in 5 regions and no Africa, Latin America or Middle East proper. **v3 clearly better.** This decides it.
3. Readability: both read without outside help. v3's leads have headline plus fact plus status tag; its list items are one line each, with place names.
4. Faithfulness: v3 tags claims (Hamas's account of the Gaza strike; Ukraine's claimed hit in Tula) and attributes figures to SNGR, police and dpa. v2 has no tags. v3 is better or equal.
5. Craft: v2 has larger type and more white space. v3 is denser, but aligned with no overlap, clipping or "…". This is a small difference and does not outweigh criterion 2.
→ **v3 wins.**

**v2 (A) vs v3 (B)** (order swapped): the same comparison applies criterion by criterion. Criterion 1 is level or slightly in v3's favour. Criterion 2 is decisive for v3: 30 stories in 9 regions against 7 in 5. Criterion 5's edge for v2 is minor. → **v3 wins.**

**v3 (A) vs v1 (B)**: v1 is also 27 Nov only, but has 7 stories in 4 regions with no conflict beat, no Europe, Africa, Latin America or Middle East, and one single-source item (India). Criterion 2 is decisive. → **v3 wins.**

**v1 (A) vs v3 (B)**: the same result. → **v3 wins.**

Result: v3 wins all four calls.

Known risk:
- Criterion 5. At 300 px, v3's one-line items are small (about 4 px text), while v1/v2 use 9–12 px headlines. The rules say "detail for its own sake does not count", so a judge that weights legibility heavily could narrow the gap.
- The 10 lead headlines and the date remain readable at 300 px.

## 4. Technical

- `node main.ts` run twice (MAKEFUN_OUTPUT_DIR to two temporary folders) gives byte-identical entry.png: sha256 c6b6cae0fae2a366dec844e80a7b44a26ece1cef330d5f38a0dd24946aeedab5.
- The file is 351,368 bytes (under 1 MiB), a 1024×1024 PNG.
- `node cli/makefun.mjs check` result (kit61, level 61) is reported in the hand-off. Transcripts were bundled the same way as v1/v2: `bundle --session <main jsonl> --system-prompt <file> --effort default`.
