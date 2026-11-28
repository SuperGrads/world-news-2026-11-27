# v4 vs v3 (and v1): gate report (v4 with ADDENDUM 1 and ADDENDUM 2 layout)

Images in `build/compare/`: v1.png / v1-300.png (0393e87), v3.png / v3-300.png (766d03b), v4.png / v4-300.png (this build).

## Shortfall against the brief, stated up front

The brief asked for **60** stories. v4 has **45**, which is ADDENDUM 2's floor of about 45. Every story meets the rules:
- it happened, or was first reported, on 27 Nov in its own local time;
- two outlets are dated that day;
- it has a local and a UTC time.

The remaining candidates failed for one of these reasons:
- **Wrong day:**
  - the Kuwait attack, EU summit, US ship strike and Eisenkot–Democrats deal all happened on 26 Nov;
  - the children's return was first announced on 25 Nov;
  - the S&P upgrade of South Africa was already 28 Nov in local time.
- **No second dated source:** SAP job cuts, Singapore chip talks, the Russian flotilla off Libya, and others.
- **No clock time anywhere:** the Erin Patterson filing.
- **Not out yet:** India's and Canada's GDP (30 Nov), Spain's CPI.

Padding to 60 would need weak or unverifiable items, so I did not add them.

## 1. Space budget (ADDENDUM 2), share of the 1024×1024 canvas

| Block | v3 | v4 (ADDENDUM 1 layout) | **v4 now** |
|---|---|---|---|
| Map | 18.4% (984×196, full width) | 3.0% (312×102) | **3.2%**: 250×128 corner inset, top right, numbered pins for the 12 leads only |
| Hero (date, top-stories line, region chips) | 12.2% (masthead + date bar) | 5.6% (date bar) | **9.4%**: 66 px date, one line of the four biggest headlines, chips with story counts by region |
| UTC timeline | none | 11.7% | **8.6%**: one strip, all 45 stories in true UTC order, plus bars showing 27 Nov local in NZ, Beijing/Tokyo, Paris/Berlin, New York |
| Lead cards | 35.3% (10 cards) | 47.6% (12 cards) | **42.2%**: 12 cards, each with a drawn scene, headline, 1–2 line deck, source and verification tag |
| Story list | 19.9% (20 items) | 17.0% (32 items) | **20.6%**: 33 items in 2 columns grouped by region, each with number, place, one-line headline and source |
| Numbers of the day + date check | 3.6% (left-out box) | 3.0% (left-out box) | **5.6%** |
| **Stories in total (leads + list)** | 55.2% | 64.6% | **62.8%** of the canvas, against **3.2%** for the map (v3: 55.2% stories vs 18.4% map) |

Notes on the comparison:
- The ADDENDUM 1 build already had a small map, but it sat in the story column, which cramped the list.
- In this build the map is a corner reference only.
- The space now goes to the hero date and headline line, larger lead cards (4 across, 240 px wide), and a list wide enough to show each story's source.

## 2. Counts

| | v1 | v3 | **v4** |
|---|---|---|---|
| Stories | 7 | 30 | **45** |
| Lead cards with drawn illustration | 0 | 0 | **12** |
| Listed one-liners with source | 0 | 20 (no source) | **33, each with source** |
| Regions | 4 | 9 | **9**, chips by region: Europe 11, Americas 10, Asia 8, Middle East 7, Oceania 4, Africa 3, global markets 2 |
| Economy + geopolitics + energy | 4/7 | 22/30 | **40/45** |
| Sport | 0 | 3 | 3 |
| Local + UTC time per story | no | no | **yes** |
| Numbers of the day | no | no | **yes** (6) |
| Date check with rejected items | no | yes | yes (4 shown, 6 logged) |

## 3. 300 px legibility (v4-300.png, read after downscaling)

- **Date:** "FRIDAY, 27 NOVEMBER 2026" is about 19 px tall at 300 px, the clearest element.
- **Top-stories line and lead headlines:** readable. The headlines are 18.5 px at 1024 px, about 5.4 px at 300 px.
- **Region chips, lead numbers, tags and scenes:** recognisable.
- **List lines and timeline numbers:** small but aligned, with no overlap, clipping, "…" truncation or garbled glyphs.

## 4. Judge passes (criteria in order)

**v4 (A) vs v3 (B), and swapped:**
1. **Date:** both name the day. v4 makes it the hero and proves it per story with local/UTC times and a timeline. v4 ≥ v3.
2. **Breadth and selection:** v4 has 45 stories against 30, and 40 of them are economy, geopolitics or energy. It adds OPEC pressure, Hormuz, Sudan, Yemen, the Air Force breach, Mexico–US, France's recession and S&P outlook, China's profits and market support, Europe's stocks, US yields, Australia's gas law and gold. **Decisive for v4.**
3. **Readability:** drawn scenes plus decks and sources against v3's icons. v4 better.
4. **Faithfulness:** both tag claims. v4 adds sources on every item and ≈ for approximate times. v4 ≥ v3.
5. **Craft:** v4 is denser. Its hero date is bigger than v3's, and its lead headlines are slightly smaller (18.5 px against 23 px). Small difference.

→ v4 wins in both orders.

**v4 vs v1, both orders:** v4 wins on criterion 2 by a wide margin.

**Risk:**
- Density under criterion 5.
- 45 stories sits inside the leaders' 36–52 range, not above it.
- The rate is unknown until graded.

## 5. Technical

- Two runs of `node main.ts` give byte-identical output: sha256 1967be9a08e955d29b9b6ac0fcb09e16ee73a26b8530353628e3e93bc0758578, 400,954 bytes.
- The file is a 1024×1024 PNG under 1 MiB.
- `check` with kit61 is reported in the hand-off.
