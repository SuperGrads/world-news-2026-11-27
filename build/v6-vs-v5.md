# v6 vs v5 (and v3): gate report

Images in `build/compare/`:
- whole pages: v6.png and v6-300.png, with v5.png / v5-300.png and v3.png / v3-300.png for comparison;
- 5× nearest-neighbour crops: v6-zoom-date.png, v6-zoom-card-headline.png, v6-zoom-list-line.png, v6-zoom-ledger.png.

## Counts

| | v3 | v5 | **v6** |
|---|---|---|---|
| Stories | 30 | 45 | **41** |
| Illustrated | 0 (single icons) | 8 (scenes, no figures) | **11 picture + figure cards** (3 large, 8 medium). Each scene shows the subject and one hard number from sources.md. |
| Text-only | 20 | 37 | **30**, under "More from Friday", one line each: region tag plus the fact with its number |
| Regions | 9 | 9 | 9 subregions in 6 groups: Europe 10, Middle East 8, Americas 10 (North and Latin), Asia 6 (East, Southeast, South), Africa 4, Oceania 2, plus global 1 |
| Fields | 6 | 6 | 7: conflict, politics, economy, energy, disaster, health, sport |
| Date size | 40 px bar | 68 px | **96 px Barlow Condensed 800, full width; cap height about 66 px** |
| Figure panel | none | "numbers of the day" (v4) / none (v5) | **"The Ledger"**: 6 figures at 27 px, each from a story shown |
| Time line | none | 6 key UTC times | 6 key UTC times (local times stay in sources.md and on every card) |
| Map | 18% of canvas | 2.4% | **none**: region chips with counts replace it |
| "Left out" strikethrough box | yes | one line | **removed**; a plain DATE CHECK line replaces it |
| Smallest text | 11 px | 12 px | 11 px (tags and list region tags); in-scene figure captions 12 px |

## Stories added or removed since v5 (all times local / UTC; full rows in sources.md)

**Added: new 27 Nov developments of stories v3 had left out**
- **#13 Blockade: CENTCOM's Friday statement.** A 6th blockade runner (M/V Pacific Archer) was disabled and 158 ships have been turned back.
  - Time: statement on Friday; *reported* 12:39 ET / 17:39 UTC.
  - Sources: The Hill via Yahoo (Fri Nov 27 2026, 5:39 PM UTC) and The Boston Report (27 Nov).
  - The strike itself was on 26 Nov, so it is not shown.
- **#14 Kuwait summons Iran's ambassador** over the drone attack that killed 2 Italians.
  - Time: Friday 27 Nov in Kuwait, ≈09:00 UTC (no clock time given).
  - Sources: NationPress (27 Nov) and IANS via Mangalorean (28 Nov; "on Friday").
  - The attack itself (26 Nov) is not shown.
- **#34 WHO: Ebola in DR Congo is still a global health emergency**, with 12,000+ cases.
  - Time: Geneva release on 27 Nov; Xinhua stamped it 04:27 Beijing on 28 Nov, which is 20:27 UTC on 27 Nov.
  - Sources: who.int news item dated 27-11-2026, and Xinhua.
  - The recommendations were signed on 25 Nov; the release that first published them is dated 27 Nov.

**Still left out:** the EU budget summit. It broke down on 26 Nov and nothing new was decided on 27 Nov.

**Removed from v5** for space and lower impact, still verified:
- Australia's sanctions over Iran-linked arson
- Spain's campaign close
- F1 Qatar practice
- the NZ–India cricket Test
- Asian shares / Kospi
- gold
- Li Qiang's "1+10" announcement

**Promoted from list to picture cards:**
- New Zealand (65–65)
- Germany (€556bn)
- Ecuador (42 rivers)
- Brent ($95.44)
- Tokyo CPI (2.9%)

## Self-check at 300 px (v6-300.png)

- **Date:** "FRIDAY 27 NOVEMBER 2026" is clearly readable, about 28 px tall at 300 px.
- **The three large headlines** read clearly: "Beijing moves to steady markets; stocks jump", "Russia fires 155 drones at Ukraine", "France confirmed in technical recession".
- **All 11 picture figures** can be read, with what each picture shows:
  - +3.7% over red candles (China)
  - 155 over drones in a night sky (Ukraine)
  - −0.2% next to a falling Q3 bar and the Eiffel tower (France)
  - a 65 | 65 balance scale (NZ)
  - +592 next to the exchange facade (Wall St)
  - €556bn next to the Reichstag dome (Germany)
  - 30 above warplanes and a dashed median line (Taiwan)
  - "4 killed" over ruins (Gaza)
  - "42 rivers" over a flooded house (Ecuador)
  - $95.44 next to barrels (Brent)
  - 2.9% next to Tokyo Tower and a thermometer (Tokyo)
- **What cannot be read at 300 px:**
  - the one-line list (about 4 px; it is aligned and nothing is cut);
  - the card source lines and the key-time labels.
  
  These are secondary by design.

## Criteria comparison (first criterion where v6 is clearly stronger, and any where it is weaker)

**v6 vs v3**
1. **Date:** v6 is stronger. The date is now full width at 96 px, against a 40 px bar. Both hold only 27 Nov items, and v6's DATE CHECK line replaces the struck-through box.
2. **Breadth:** v6 is stronger, with 41 stories against 30. It adds the biggest ongoing stories through their 27 Nov developments (Kuwait, the blockade, Ebola), plus OPEC, Hormuz, France's recession, China's support package, US yields and more.
3. **Readability:** v6 is clearly stronger. Every top story has a story-specific picture with its key number, so each can be read with the text hidden. v3 had single generic icons.
4. **Faithfulness:** equal. Both use OFFICIAL / REPORTED / CLAIM / ONGOING tags, and v6 adds a source on every card.
5. **Craft:** v6 is stronger: sharper pipeline, larger type, clear hierarchy.

First criterion where v6 is clearly stronger: **1 (date prominence)**. It is also clearly stronger on 2 and 3.

**v6 vs v5**
- **Criterion 1:** v6 is stronger (96 px date against 68 px).
- **Criterion 2:** v6 has 4 fewer stories (41 against 45), but adds three bigger developments (Kuwait, blockade, Ebola) and drops sport and cricket filler. Selection is stronger; raw count is slightly lower.
- **Criterion 3:** v6 is clearly stronger. It has 11 picture-plus-figure cards against v5's 8 scenes without figures.
- **Criterion 5:** about equal; same sharp pipeline.

First criterion where v6 is clearly stronger: **1**. The one place v6 is weaker is the raw story count (−4).

## Zoom-crop notes (5× nearest-neighbour)

- **Date (96 px):** stems are about 14 source pixels wide with single-pixel anti-aliased edges. Very crisp.
- **Card headline (29 px, 800 weight):** stems 5–6 px. Crisp.
- **List line (13 px, 600 weight, ink on paper):** stems 2 px with one edge pixel. Readable and dark; this is the smallest body text.
- **Ledger (27 px yellow on ink):** crisp.
- **Pipeline:**
  - native 1024×1024 render by headless Chrome at device scale factor 1;
  - integer layout boxes;
  - no resize step;
  - lossless PNG.

## Originality: how v6 differs from the top entries (principles only, nothing copied)

- **Grid:** asymmetric and column-led. The top row pairs one wide lead card (470 px, picture above text) with two horizontal cards (picture left, text right) stacked at right. Below are two rows of four medium cards with a coloured bottom rule. There is no uniform tile grid and no right-hand numbers column.
- **Figure panel:** named "The Ledger". It is a full-width ink band directly under the date, with yellow figures, rather than a side column.
- **Masthead and date:** "The World Today" kicker, with the date set as one centred line whose middle words ("27 NOVEMBER") are in our red.
- **Palette:** v3's warm paper (#f7f3ea) and v3 category colours (conflict red, politics blue, economy green, energy ochre, disaster orange, health purple, sport teal).
- **Drawing style:** flat geometric vector scenes in our palette. Every figure sits in a solid rounded label in the story's colour. The motifs are our own: a balance scale for the hung parliament, Q1–Q3 bars beside a tower, candles for Shanghai, barrels for Brent, a thermometer beside Tokyo Tower.
- **Wording:** every headline, deck and list line was written fresh from sources.md.
- **Panel names:** our own: "Biggest", "The Ledger", "Key times, UTC", "More from Friday", "Date check".

## Technical

- Two runs of `node main.ts` give byte-identical output: sha256 e1c68341cc1ed3bf3307394f79807fd6377c39f9e9b1567b384f61ee1e0cfef8.
- Re-rendering from page.mjs reproduces the same bytes.
- The file is 318,537 bytes, 1024×1024 PNG.
- `check` with kit61 is in the hand-off.
