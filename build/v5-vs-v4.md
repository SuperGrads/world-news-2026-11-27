# v5 vs v4 (and v3): gate report

Images in `build/compare/`:
- whole pages: v3.png / v3-300.png, v4.png / v4-300.png (a348836), v5.png / v5-300.png;
- 5× nearest-neighbour zoom crops: v5-zoom-date.png, v5-zoom-lead-headline.png, v5-zoom-list-line.png, v5-zoom-key-times.png, with v4-zoom-lead-headline.png and v4-zoom-list-line.png for comparison.

## FIX 1: sharpness

Diagnosis:
- The page was already rendered natively at 1024×1024 by headless Chrome, at device scale factor 1.
- The output is a lossless PNG with no resize: PIL only converts to RGB, and the 300 px preview is a separate file.
- So the v4 "blur" at 5× was not resampling. It was small, light type: 10–13 px text, grey #6a6f76 / #7a7f86 secondary text, and fractional SVG coordinates, so the 1-pixel anti-aliased edge took up a large share of each glyph.

Fixes in v5:
- **Bigger type.** Lead headlines are now 27 px (large cards) and 22 px (medium cards), against 18.5 px in v4. List lines are 15 px semi-bold, against 12.6 px. The smallest text on the page is 12 px bold.
- **Dark text only.** Body text is ink #15171a and secondary text #2b2e33 / #3d4046; no light grey remains.
- **Integer coordinates.** Map pins and layout boxes are on whole pixels, and the timeline's fractional markers are gone.
- **Fewer families.** Two type families (Barlow Condensed and Inter); Playfair is dropped.
- **Rendering unchanged.** Native 1024 render, no post-resize, lossless PNG. I tested `--font-render-hinting=full` against the default: it gave identical output in headless Chrome, so the flag was not added.

Verification: in the 5× crops the v5 glyph stems are 4–6 source pixels wide with a single anti-aliased edge pixel. In v4's list crop the stems are 2–3 pixels wide and the edge pixel makes up half the stroke.

## FIX 2: calmer layout (with the ADDENDUM: illustrations only for the biggest stories)

| | v3 | v4 | **v5** |
|---|---|---|---|
| Stories | 30 | 45 | **45**: every verified item kept (the ADDENDUM lifts the 36–42 cap) |
| Illustrated | 0 | 12 small scenes | **8**: 3 large (China market support, Hormuz mine claim, 155 drones on Ukraine) and 5 medium (France recession, Wall St, OPEC push, Taiwan warplanes, Gaza) |
| Text-only | 20 | 33 | **37**, in 2 aligned columns grouped by region, each with number, place, headline and source |
| Lead headline size | 23 px | 18.5 px | **27 px / 22 px** |
| List line size | 15 px | 12.6 px | **15 px** (place 12 px, source 12 px) |
| Timeline | none | busy multi-lane timeline (45 markers, 4 zone bars) | **one clean line of 6 key UTC times**; every story's local and UTC time is still logged in sources.md |
| Map | 18% of canvas | 3% | **2.4%**, corner inset with the 8 illustrated stories pinned |
| Type families | 3 | 3 | **2** |
| Colours | 6 beat colours | 6 | **5**: ink plus four beat colours, with grey for disaster and sport |
| Tiers | 2 | 3 (dense) | **4 calm tiers**: date hero → 3 large → 5 medium → 2-column "also today" list |

## 300 px legibility (v5-300.png)

- "FRIDAY, 27 NOVEMBER 2026" is about 20 px tall at 300 px and dominates the page.
- The three large headlines are about 8 px at 300 px, readable.
- The five medium headlines are about 6.5 px.
- The list lines are about 4.4 px. They are tidy and aligned in two columns, with no overlap, no "…" and no clipping.
- v4 at 300 px: lead headlines about 5.4 px, list lines 3.7 px, plus a busy timeline.

## Judge passes (criteria in order)

**v5 vs v4, both orders:**
1. The date is equal: same stories, both name the day, and v5's date is larger.
2. Breadth is equal: 45 stories in both.
3. Readability: v5 better, with larger headlines and decks on the top stories.
4. Faithfulness: equal, with the same tags and sources.
5. Craft: v5 clearly better: calmer, sharper, larger type.

→ v5 wins on criteria 3 and 5. The first two are level.

**v5 vs v3, both orders:** v5 wins on criterion 2 (45 stories against 30, more economy and geopolitics) and on criterion 5.

**Risk:** the rate is unknown until graded. Medium-card headlines take 3 lines at 22 px in a 184 px column, so those cards leave some white space under the text, by design.

## Technical

- Two runs of `node main.ts` give byte-identical output; the sha256 is in the hand-off.
- The file is a 1024×1024 PNG, under 1 MiB.
- `check` with kit61 is in the hand-off.
