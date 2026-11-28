// Builds the v5 front page for Friday 27 November 2026 and writes build/page.html.
// Rendered to PNG by build/render.sh (headless Chrome), then copied into place by main.ts.
// Every story happened, or was first reported, on 27 Nov 2026 in its own local time; see build/sources.md.
import { writeFileSync } from 'node:fs';

// ---------- small locator map (equirectangular, cropped) ----------
const MAP_W = 220, MAP_H = 108;
const LON0 = -128, LON1 = 182, LAT0 = 66, LAT1 = -48;
const px = (lon) => ((lon - LON0) / (LON1 - LON0)) * MAP_W;
const py = (lat) => ((LAT0 - lat) / (LAT0 - LAT1)) * MAP_H;
const poly = (pts) => 'M' + pts.map(([lo, la]) => `${px(lo).toFixed(1)},${py(la).toFixed(1)}`).join('L') + 'Z';

const LAND = [
  // North America
  [[-128,66],[-128,52],[-124,48],[-124,40],[-117,33],[-110,24],[-105,20],[-97,16],[-92,15],[-87,13],[-83,9],[-77,8],[-81,10],[-84,11],[-87,14],[-89,16],[-88,21],[-90,21],[-97,22],[-97,27],[-94,29.5],[-90,29.5],[-84,30],[-82,26],[-80,25],[-81,31],[-76,35],[-74,40],[-70,42],[-66,44],[-60,46],[-56,52],[-60,55],[-64,60],[-70,62],[-78,62],[-79,56],[-85,55],[-92,57],[-95,60],[-94,66]],
  // Cuba
  [[-85,22],[-80,23.2],[-74,20.2],[-77,19.9],[-81,21.8]],
  // Greenland tip
  [[-54,66],[-50,63],[-48,61],[-43,60],[-40,64],[-36,66]],
  // South America
  [[-77,8],[-72,12],[-62,11],[-52,5],[-50,0],[-44,-2],[-35,-6],[-39,-14],[-41,-22],[-48,-26],[-53,-34],[-58,-38],[-62,-40],[-65,-45],[-68,-48],[-75,-48],[-73,-40],[-71,-30],[-70,-18],[-76,-14],[-81,-6],[-80,0],[-78,7]],
  // Eurasia
  [[-9,43.5],[-9,37],[-6,36],[-2,36.7],[0,39],[3,42],[7,43.5],[10,44],[12,42],[16,38],[18,40],[13,45],[19,42],[24,38],[26,40],[29,41],[36,36.5],[35,33],[34,31.5],[32.5,31],[34,29.5],[35,28],[39,21],[43,13],[45,12.8],[52,15.5],[57,19],[59,22.5],[56,26],[51,24],[50,27],[48,30],[51,28],[57,27],[62,25],[67,24.5],[70,21],[73,16],[77,8],[80,10],[80,15],[87,21],[91,22],[94,17],[98,16],[98,8],[101,3],[104,1.5],[103,5],[100,13],[105,9],[109,12],[108,17],[106,20],[110,21],[117,23],[121,28],[122,31],[119,35],[121,37],[118,38],[121,41],[125,40],[126.5,35],[129,35],[129,40],[135,43],[141,48],[141,53],[138,55],[150,59],[156,57],[162,58],[165,66],[30,66],[30,60],[24,59.5],[21,57],[18,54.5],[12,54],[9,54.5],[8,53.5],[4.5,52],[2,51],[-1.5,49.5],[-4.5,48.5],[-1.5,46.5],[-1.5,44]],
  // Scandinavia
  [[5,62],[5,59],[7,58],[10,59],[12,56],[14,55.5],[16,56.5],[18,59],[18,61],[22,65],[24,66],[14,66],[5,62]],
  // Africa
  [[-17,21],[-17,15],[-15,11],[-13,8],[-8,4.5],[-2,5],[4,6],[9,4],[9.5,2],[9,-1],[12,-5],[13,-12],[12,-17],[15,-27],[18,-33],[20,-35],[26,-34],[32,-29],[35,-24],[35,-20],[40,-15],[40,-10],[39,-5],[41,-1],[44,2],[51,11],[44,11],[43,12.5],[39,17],[37,22],[35,24],[33,28],[32.5,30],[32,31.3],[29,31],[25,32],[20,31],[19,30.5],[15,32],[11,33],[10,37],[3,37],[-2,35.5],[-6,35.8],[-9,32],[-10,29],[-13,27.5]],
  // Madagascar
  [[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],
  // Britain, Ireland
  [[-5.5,50],[1.5,51],[0,53],[-2,55.5],[-1.8,57.5],[-5,58.6],[-6,56.5],[-5,54.5],[-3,54],[-4.5,53],[-5,51.7]],
  [[-10,51.5],[-6,52],[-6,54],[-8,55.2],[-10,54]],
  // Sri Lanka
  [[80,9.8],[81.8,7.5],[81,6],[80,6.5]],
  // Japan
  [[130,31],[132,34],[135,34],[140,35],[141,38],[142,41],[140,41.5],[139,38],[136,36],[132,35.5],[129.5,33]],
  [[140,42],[143,42],[145,43.5],[142,45.5],[141,43]],
  // Taiwan, Philippines
  [[120.2,23],[121.5,25],[121.8,24],[120.8,22]],
  [[120,18],[122,18.5],[124,13],[126,7],[124,6],[122,10],[120,14]],
  // Indonesia, New Guinea
  [[95,5.5],[98,4],[104,-2],[106,-6],[102,-4],[97,1]],
  [[105.5,-6],[114,-7],[114,-8.5],[106,-7]],
  [[109,1.5],[111,-3],[116,-4],[119,1],[117,7],[114,4.5]],
  [[119,-1],[121,1],[125,1.5],[121,-1],[122,-5],[120,-5.5]],
  [[131,-1],[141,-2.5],[150,-10],[141,-9],[138,-8],[132,-4]],
  // Australia
  [[114,-22],[114,-34],[118,-35],[124,-34],[131,-31.5],[138,-35],[140,-38],[146,-39],[150,-37],[153,-32],[153,-25],[146,-19],[142,-11],[141,-17],[136,-15],[137,-12],[131,-11],[126,-14],[122,-18]],
  [[145,-40.8],[148,-41],[147.5,-43.3],[145.5,-42.8]],
  // New Zealand
  [[172.7,-34.5],[174.5,-36.5],[178.5,-37.6],[177,-39.3],[175,-41.5],[174.6,-39.8],[173.8,-39],[174.6,-37]],
  [[172.6,-40.5],[174.3,-41.7],[173,-43.6],[171,-45.5],[169,-46.7],[166.5,-46],[168,-44],[171,-42]],
];
const SEAS = [
  [[28,41.5],[28,44],[30,46],[33,44.5],[37,45.3],[39,44],[41,41.5],[36,41.7],[31,41.2]], // Black Sea
  [[47,44],[49,46.5],[52,46.5],[53,42],[54,38],[51,37],[49,38.5],[50,40.5],[47,43]],    // Caspian
];
// ---------- drawn illustrations (214 x 66) ----------
const SCENE = {
  scale: `<rect width="214" height="66" fill="#dfe9f3"/>
    <path d="M0 58 H214 V66 H0z" fill="#9db7cf"/>
    <path d="M107 14 V56" stroke="#1f4e8c" stroke-width="4"/><path d="M90 58 h34" stroke="#1f4e8c" stroke-width="5"/>
    <path d="M52 18 H162" stroke="#1f4e8c" stroke-width="4" stroke-linecap="round"/><circle cx="107" cy="14" r="5" fill="#1f4e8c"/>
    <path d="M52 18 L38 40 M52 18 L66 40 M162 18 L148 40 M162 18 L176 40" stroke="#1f4e8c" stroke-width="1.6"/>
    <path d="M34 40 h36 a18 9 0 0 1 -36 0z M144 40 h36 a18 9 0 0 1 -36 0z" fill="#1f4e8c"/>
    <text x="52" y="37" text-anchor="middle" class="sc">65</text><text x="162" y="37" text-anchor="middle" class="sc">65</text>`,
  drones: `<rect width="214" height="66" fill="#16233a"/>
    <circle cx="186" cy="12" r="5" fill="#e8e2c8"/>
    <path d="M0 66 V48 h14 v-8 h10 v12 h12 v-18 h8 v18 h14 v-10 h12 v14 h16 v-22 h10 v22 h18 v-12 h12 v16 h14 v-8 h12 v-14 h10 v18 h16 v-10 h14 v18 h20 v6z" fill="#0b1220"/>
    <path d="M30 40 L60 8 M150 44 L120 6" stroke="#f3e7a6" stroke-width="5" opacity="0.18"/>
    <g fill="#c9d3e3"><path d="M52 18 l10 -4 l-2 4 l2 4z"/><path d="M98 12 l12 -5 l-3 5 l3 5z"/><path d="M140 22 l10 -4 l-2 4 l2 4z"/><path d="M74 28 l9 -3 l-2 3 l2 3z"/></g>
    <circle cx="118" cy="50" r="9" fill="#f08a24"/><circle cx="118" cy="50" r="4.5" fill="#ffe08a"/>`,
  ruin: `<rect width="214" height="66" fill="#e9dccb"/>
    <circle cx="120" cy="18" r="12" fill="#9a948c" opacity="0.8"/><circle cx="135" cy="10" r="9" fill="#b3ada5" opacity="0.8"/><circle cx="108" cy="8" r="7" fill="#b3ada5" opacity="0.7"/>
    <path d="M40 66 V30 l10 -6 l8 8 l6 -10 l10 12 v32z" fill="#6f655a"/><path d="M90 66 V36 l14 -4 l6 10 l12 -6 v30z" fill="#857a6d"/>
    <path d="M140 66 V26 h30 l-6 10 l6 8 v22z" fill="#6f655a"/>
    <g fill="#e9dccb"><rect x="46" y="40" width="6" height="7"/><rect x="58" y="40" width="6" height="7"/><rect x="148" y="34" width="6" height="7"/><rect x="158" y="46" width="6" height="7"/><rect x="98" y="44" width="6" height="7"/></g>
    <path d="M0 62 H214 V66 H0z" fill="#a89f93"/>`,
  candles: `<rect width="214" height="66" fill="#fbeee9"/>
    <path d="M14 58 H200" stroke="#c9b8b0"/><path d="M14 44 H200 M14 30 H200 M14 16 H200" stroke="#eadad3"/>
    <g stroke="#b3261e" stroke-width="1.5"><path d="M30 46 V58 M52 40 V54 M74 42 V52 M96 32 V46 M118 28 V44 M140 20 V38 M162 14 V30 M184 8 V24"/></g>
    <g fill="#d93025"><rect x="26" y="48" width="8" height="8"/><rect x="48" y="42" width="8" height="10"/><rect x="92" y="34" width="8" height="10"/><rect x="114" y="30" width="8" height="12"/><rect x="136" y="22" width="8" height="13"/><rect x="158" y="16" width="8" height="12"/><rect x="180" y="10" width="8" height="12"/></g>
    <rect x="70" y="44" width="8" height="6" fill="#1d6b45"/>
    <circle cx="200" cy="50" r="10" fill="#d9a400"/><text x="200" y="55" text-anchor="middle" class="sc" fill="#fff">¥</text>`,
  eiffel: `<rect width="214" height="66" fill="#e7eef6"/>
    <path d="M56 62 L70 14 L74 4 L78 14 L92 62 h-8 l-10 -18 l-10 18z" fill="#3b4250"/><path d="M64 36 h20 M60 50 h28" stroke="#3b4250" stroke-width="3"/>
    <path d="M110 14 L132 24 L148 20 L168 40 L180 36 L200 56" stroke="#b3261e" stroke-width="4" fill="none" stroke-linejoin="round"/>
    <path d="M200 56 l-12 -1 l7 -9z" fill="#b3261e"/><path d="M0 62 H214 V66 H0z" fill="#b9c6d4"/>`,
  dome: `<rect width="214" height="66" fill="#eef1f4"/>
    <path d="M40 62 V34 h134 v28z" fill="#8a8f96"/><path d="M36 34 h142 l-6 -6 h-130z" fill="#6f747b"/>
    <path d="M82 28 a25 18 0 0 1 50 0z" fill="#bcd3df" stroke="#55606a" stroke-width="2"/><path d="M107 10 V28 M94 14 L100 28 M120 14 L114 28" stroke="#55606a" stroke-width="1.5"/>
    <g fill="#eef1f4"><rect x="50" y="40" width="6" height="14"/><rect x="64" y="40" width="6" height="14"/><rect x="78" y="40" width="6" height="14"/><rect x="130" y="40" width="6" height="14"/><rect x="144" y="40" width="6" height="14"/><rect x="158" y="40" width="6" height="14"/></g>
    <g fill="#d9a400" stroke="#9a7400"><ellipse cx="186" cy="56" rx="14" ry="4"/><ellipse cx="186" cy="51" rx="14" ry="4"/><ellipse cx="186" cy="46" rx="14" ry="4"/></g>
    <text x="186" y="40" text-anchor="middle" class="sc" fill="#1f4e8c">€</text>`,
  court: `<rect width="214" height="66" fill="#f3ecec"/>
    <path d="M30 26 L90 8 L150 26z" fill="#6b3f3f"/><rect x="30" y="56" width="120" height="6" fill="#6b3f3f"/>
    <g fill="#8c6a6a"><rect x="38" y="28" width="8" height="28"/><rect x="58" y="28" width="8" height="28"/><rect x="78" y="28" width="8" height="28"/><rect x="98" y="28" width="8" height="28"/><rect x="118" y="28" width="8" height="28"/><rect x="134" y="28" width="8" height="28"/></g>
    <path d="M174 10 V40" stroke="#555" stroke-width="2"/><rect x="175" y="10" width="30" height="16" fill="#fff" stroke="#ddd"/><rect x="175" y="10" width="7" height="16" fill="#d52b1e"/><rect x="198" y="10" width="7" height="16" fill="#d52b1e"/>
    <path d="M190 13 l2 4 l3 -1 l-1 4 l2 2 h-5 v3 h-2 v-3 h-5 l2 -2 l-1 -4 l3 1z" fill="#d52b1e"/>
    <path d="M168 46 l14 -10 l6 8 l-14 10z" fill="#6b3f3f"/><path d="M181 48 l16 12" stroke="#6b3f3f" stroke-width="4"/>`,
  jets: `<rect width="214" height="66" fill="#d8e8f2"/><path d="M0 44 H214 V66 H0z" fill="#7fa9c6"/>
    <path d="M120 48 c10 -6 30 -8 46 -2 c8 4 6 12 -6 16 c-16 4 -36 2 -42 -4z" fill="#8bb174"/>
    <path d="M86 30 V66" stroke="#fff" stroke-width="2" stroke-dasharray="5 4"/>
    <g fill="#3b4250"><path d="M20 20 l26 -2 l6 -6 l3 0 l-3 7 l14 -1 l4 -4 l2 0 l-2 6 l-2 2 l-42 3z"/><path d="M40 36 l22 -2 l5 -5 l3 0 l-3 6 l12 -1 l3 -3 l2 0 l-2 5 l-2 2 l-36 2z"/><path d="M98 14 l20 -1 l5 -5 l2 0 l-2 6 l10 -1 l3 -3 l2 0 l-2 4 l-2 2 l-32 2z"/></g>`,
  bourse: `<rect width="214" height="66" fill="#eaf3ee"/>
    <path d="M24 24 L80 10 L136 24z" fill="#3b4250"/><rect x="24" y="58" width="112" height="6" fill="#3b4250"/>
    <g fill="#6f747b"><rect x="32" y="26" width="9" height="32"/><rect x="52" y="26" width="9" height="32"/><rect x="72" y="26" width="9" height="32"/><rect x="92" y="26" width="9" height="32"/><rect x="112" y="26" width="9" height="32"/></g>
    <path d="M146 56 L162 44 L174 48 L196 18" stroke="#1d6b45" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M200 12 l-2 14 l-11 -8z" fill="#1d6b45"/>`,
  barrels: `<rect width="214" height="66" fill="#f6efdf"/><path d="M0 60 H214 V66 H0z" fill="#c9b48a"/>
    <g fill="#a86b00" stroke="#6e4600" stroke-width="1.5"><rect x="22" y="30" width="22" height="30" rx="3"/><rect x="48" y="30" width="22" height="30" rx="3"/><rect x="35" y="2" width="22" height="28" rx="3"/></g>
    <path d="M22 40 h22 M22 50 h22 M48 40 h22 M48 50 h22 M35 12 h22 M35 22 h22" stroke="#6e4600" stroke-width="1.2"/>
    <circle cx="150" cy="34" r="24" fill="none" stroke="#a86b00" stroke-width="3" stroke-dasharray="7 4"/><text x="150" y="38" text-anchor="middle" class="sc" fill="#a86b00">OPEC</text>
    <path d="M92 34 H118" stroke="#3b4250" stroke-width="3"/><path d="M180 34 H204" stroke="#b3261e" stroke-width="3"/><path d="M206 34 l-8 -5 v10z" fill="#b3261e"/>`,
  mine: `<rect width="214" height="66" fill="#e3edf2"/><path d="M0 40 H214 V66 H0z" fill="#5f8ba6"/>
    <path d="M20 38 h96 l-8 10 h-80z" fill="#2f3640"/><rect x="86" y="28" width="16" height="10" fill="#2f3640"/>
    <circle cx="150" cy="38" r="15" fill="#f08a24"/><circle cx="150" cy="38" r="7" fill="#ffe08a"/>
    <circle cx="186" cy="54" r="7" fill="#2f3640"/><path d="M186 44 v4 M186 60 v4 M176 54 h4 M192 54 h4 M179 47 l3 3 M190 58 l3 3 M193 47 l-3 3 M179 61 l3 -3" stroke="#2f3640" stroke-width="2"/>`,
  flood: `<rect width="214" height="66" fill="#cfd8de"/>
    <g stroke="#7d93a3" stroke-width="1.5"><path d="M20 2 l-6 14 M50 0 l-6 14 M80 4 l-6 14 M110 0 l-6 14 M140 4 l-6 14 M170 0 l-6 14 M200 4 l-6 14"/></g>
    <path d="M30 44 V30 l18 -12 l18 12 v14z" fill="#8a6f55"/><path d="M120 44 V28 l20 -12 l20 12 v16z" fill="#a18363"/><rect x="44" y="32" width="8" height="8" fill="#e8e2c8"/><rect x="136" y="30" width="8" height="8" fill="#e8e2c8"/>
    <path d="M0 42 q13 -5 27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0 V66 H0z" fill="#4e7a96"/>
    <path d="M0 52 q13 -5 27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0" stroke="#9fc0d4" stroke-width="2" fill="none"/>`,
};

// ---------- palette: ink, paper, four beat colours ----------
const BEAT = {
  war: { name: 'CONFLICT', c: '#b3261e' },
  pol: { name: 'POLITICS', c: '#1f4e8c' },
  eco: { name: 'ECONOMY', c: '#1d6b45' },
  nrg: { name: 'ENERGY', c: '#9a6200' },
  oth: { name: 'DISASTER · SPORT', c: '#4d5157' },
};

// ---------- illustrated: only the day's highest-impact stories ----------
// time: local and UTC (full log in build/sources.md); tag: verification status.
const BIG = [
  { n: 1, b: 'eco', tag: 'REPORTED', place: 'CHINA', lon: 121.5, lat: 31.2, time: '15:00 CST · 07:00 UTC', scene: 'candles',
    head: 'Beijing vows to steady markets; stocks surge', deck: 'The cabinet tells state funds to support shares; the Shanghai index closes up 3.7%.', src: 'Caixin · Reuters' },
  { n: 2, b: 'nrg', tag: 'CLAIM', place: 'IRAN · STRAIT OF HORMUZ', lon: 56.3, lat: 26.6, time: 'Fri morning · ≈06:00 UTC', scene: 'mine',
    head: 'Iran’s Guards say a tanker hit Hormuz mines', deck: 'The IRGC says a “violating” tanker exploded. No vessel was named; no one has confirmed it.', src: 'IRGC via House of Saud · Trend' },
  { n: 3, b: 'war', tag: 'REPORTED', place: 'UKRAINE', lon: 30.5, lat: 50.4, time: 'overnight · ≈01:00 UTC', scene: 'drones',
    head: 'Russia launches 155 drones at Ukraine', deck: 'Ukraine’s Air Force says 110 were downed; hits were recorded at 27 locations overnight.', src: 'Kyiv Post · Khanlist' },
];
const MID = [
  { n: 4, b: 'eco', tag: 'OFFICIAL', place: 'FRANCE', lon: 2.35, lat: 48.85, time: '12:24 CET · 11:24 UTC', scene: 'eiffel',
    head: 'France slips into technical recession', src: 'Reuters · INSEE' },
  { n: 5, b: 'eco', tag: 'REPORTED', place: 'USA', lon: -74.0, lat: 40.7, time: '13:00 ET · 18:00 UTC', scene: 'bourse',
    head: 'Wall St ends its best week in over a year', src: 'AP · Yahoo Finance' },
  { n: 6, b: 'nrg', tag: 'REPORTED', place: 'OPEC', lon: -66.9, lat: 10.5, time: '15:27 ET · 20:27 UTC', scene: 'barrels',
    head: 'US pushed Venezuela, Iraq to weigh OPEC exit', src: 'Reuters exclusive' },
  { n: 7, b: 'war', tag: 'REPORTED', place: 'TAIWAN', lon: 121.0, lat: 23.7, time: '22:30 TST · 14:30 UTC', scene: 'jets',
    head: 'China sends 30 warplanes as Taiwan votes', src: 'Reuters · The Standard' },
  { n: 8, b: 'war', tag: 'CLAIM', place: 'GAZA', lon: 34.45, lat: 31.5, time: 'dawn · ≈03:00 UTC', scene: 'ruin',
    head: 'Hamas: chief’s son survives Israeli strike', src: 'Al Jazeera · Reuters' },
];

// ---------- text-only: every other verified story, grouped by region ----------
const LIST = [
  ['EUROPE', [
    [9, 'pol', 'GERMANY', 'Bundestag passes record €556bn 2027 budget', 'dpa · ZDF'],
    [10, 'war', 'UKRAINE', 'Strike on Nizhyn plant kills 3, injures 7', 'Ukrinform'],
    [11, 'war', 'RUSSIA', 'Kyiv claims hit on Tula missile-fuel plant', 'LB.ua'],
    [12, 'war', 'RUSSIA', 'Putin commissions nuclear submarine Perm', 'TASS · AJ'],
    [13, 'pol', 'UKRAINE', 'Kyiv offers Russia a Black Sea truce', 'France 24 · RFE/RL'],
    [14, 'eco', 'FRANCE', 'S&P cuts outlook on France’s A+ to negative', 'France 24'],
    [15, 'eco', 'EUROPE', 'STOXX 600 closes up about 1%, at 643.8', 'Irish Times'],
    [16, 'pol', 'SPAIN', 'Campaign ends before Sunday’s snap election', 'Demócrata · AJ'],
    [17, 'oth', 'ENGLAND', 'Football: Nottingham Forest 3–2 Chelsea', 'Sky Sports · ESPN'],
  ]],
  ['MIDDLE EAST & AFRICA', [
    [18, 'pol', 'IRAQ', 'Trump backs PM’s oil-smuggling crackdown', 'JPost · AJ'],
    [19, 'war', 'LEBANON', 'Israeli strikes hit five southern towns', 'NNA via Shafaq'],
    [20, 'war', 'YEMEN', 'Houthis: Saudi strike kills 11 in Taiz', 'Houthi media · AJ'],
    [21, 'pol', 'ISRAEL', 'Eisenkot says Likud is stalling coalition talks', 'ToI · AJ'],
    [22, 'war', 'SUDAN', 'RSF attacks kill 14 in Darfur and Kordofan', 'MEMO · Italpress'],
    [23, 'war', 'DR CONGO', 'Uganda to pull its troops out of Lubero', 'France 24'],
    [24, 'pol', 'BURUNDI', 'Opposition chief Rwasa barred from 2027 race', 'Africanews'],
    [25, 'oth', 'QATAR', 'F1: Antonelli fastest in both practices', 'Sky Sports'],
  ]],
  ['AMERICAS', [
    [26, 'pol', 'CANADA', 'Supreme Court upholds Quebec’s Bill 21', 'Al Jazeera · CBC'],
    [27, 'oth', 'ECUADOR', 'Floods: 42 rivers burst banks in 7 provinces', 'El Universo · AJ'],
    [28, 'war', 'USA', 'Reuters: hackers breached Air Force cloud', 'Reuters · CNBC'],
    [29, 'pol', 'MEXICO', 'Formal complaint to US over DEA tip lines', 'AP · MND'],
    [30, 'pol', 'VENEZUELA', 'WHO chief’s first visit, meets Rodríguez', 'AFP · PAHO'],
    [31, 'eco', 'USA', '10-year Treasury yield rises to 4.94%', 'AP · Bloomberg'],
    [32, 'eco', 'USA', 'Black Friday online spend $9.7bn by 6:30pm ET', 'Adobe via Reuters'],
    [33, 'oth', 'USA', 'Virginia declares emergency after storm', 'WSLS · Zebra'],
  ]],
  ['ASIA-PACIFIC', [
    [34, 'pol', 'NEW ZEALAND', 'Final count leaves parliament hung, 65–65', 'PMN · PiQ'],
    [35, 'eco', 'JAPAN', 'Tokyo core inflation 2.9%, a 16-month high', 'InvestingLive'],
    [36, 'eco', 'CHINA', 'Industrial profits up 20.1% in October', 'NBS via CNBC'],
    [37, 'pol', 'CHINA', 'Li Qiang to host IMF, World Bank heads 2 Dec', 'China MFA'],
    [38, 'eco', 'S. KOREA', 'Asian shares climb; Seoul’s Kospi leads', 'AJ · AP'],
    [39, 'eco', 'INDONESIA', 'Prabowo at central bank; rupiah −9.9% in 2026', 'Antara'],
    [40, 'pol', 'BANGLADESH', 'Banned Awami League’s 2-day shutdown begins', 'NewsLantern'],
    [41, 'war', 'AUSTRALIA', 'Sanctions on 2 men over Iran-linked arson', 'Al Jazeera · ToI'],
    [42, 'nrg', 'AUSTRALIA', 'Parliament passes national gas reservation law', 'PM transcript · SMH'],
    [43, 'oth', 'NEW ZEALAND', 'Cricket: NZ 246/5 v India on day one', 'Outlook · myKhel'],
  ]],
  ['GLOBAL MARKETS', [
    [44, 'nrg', 'OIL', 'Brent settles $95.44, first weekly gain in Nov.', 'Reuters'],
    [45, 'eco', 'GOLD', 'Gold rebounds 1.9% to $3,637 an ounce', 'Rio Times · InvestorIdeas'],
  ]],
];
// Reading order: Europe, Middle East & Africa, Global markets (left column); Americas, Asia-Pacific (right).
const ORDER = ['EUROPE', 'MIDDLE EAST & AFRICA', 'GLOBAL MARKETS', 'AMERICAS', 'ASIA-PACIFIC'];
LIST.sort((a, b) => ORDER.indexOf(a[0]) - ORDER.indexOf(b[0]));
let seq = 9;
for (const [, xs] of LIST) for (const x of xs) x[0] = seq++;
const NSTORY = BIG.length + MID.length + LIST.reduce((a, [, xs]) => a + xs.length, 0);

// Key timed events (UTC) for the single clean time line.
const KEY = [
  ['01:00', 'NZ final count', 34], ['07:00', 'Shanghai +3.7%', 1], ['11:24', 'France recession', 4],
  ['15:41', 'Bundestag budget', 9], ['18:00', 'Wall St close', 5], ['20:27', 'OPEC report', 6],
];

const REJECT = 'Kuwait drone attack, EU summit, US ship strike (all 26 Nov) · S&P South Africa upgrade (28 Nov local)';

// ---------- locator inset: numbered pins of the illustrated stories ----------
const r0 = (v) => Math.round(v);
const land = LAND.map((p) => `<path d="${poly(p)}"/>`).join('');
const seas = SEAS.map((p) => `<path d="${poly(p)}"/>`).join('');
const OFF = { 1: [10, -4], 2: [10, 6], 3: [-2, -10], 4: [-10, -4], 5: [10, 5], 6: [-10, 6], 7: [9, 8], 8: [-10, 6] };
const pins = [...BIG, ...MID].map((s) => {
  const x = r0(px(s.lon)), y = r0(py(s.lat)), [dx, dy] = OFF[s.n], c = BEAT[s.b].c;
  return `<line x1="${x}" y1="${y}" x2="${x + dx}" y2="${y + dy}" stroke="${c}" stroke-width="1"/><circle cx="${x}" cy="${y}" r="2" fill="${c}"/>
    <circle cx="${x + dx}" cy="${y + dy}" r="7" fill="${c}" stroke="#fff" stroke-width="1"/>
    <text x="${x + dx}" y="${y + dy + 4}" text-anchor="middle" class="pn">${s.n}</text>`;
}).join('');
const map = `<svg width="${MAP_W}" height="${MAP_H}" viewBox="0 0 ${MAP_W} ${MAP_H}">
  <rect width="${MAP_W}" height="${MAP_H}" fill="#e3eaef"/>
  <g fill="#d3cbb6" stroke="#b9ae94" stroke-width="0.5">${land}</g><g fill="#e3eaef">${seas}</g>${pins}</svg>`;

// ---------- cards ----------
const tagEl = (t) => `<em class="tag t-${t}">${t}</em>`;
const big = BIG.map((s) => `<div class="card big" style="--c:${BEAT[s.b].c}">
  <div class="pic"><svg width="316" height="88" viewBox="0 0 214 66" preserveAspectRatio="xMidYMid slice">${SCENE[s.scene]}</svg><b class="num">${s.n}</b>${tagEl(s.tag)}</div>
  <div class="bd"><div class="kick"><span>${s.place}</span><i>${s.time}</i></div>
  <h2>${s.head}</h2><p>${s.deck}</p><div class="src">Sources: ${s.src}</div></div></div>`).join('');
const mid = MID.map((s) => `<div class="card mid" style="--c:${BEAT[s.b].c}">
  <div class="pic"><svg width="184" height="44" viewBox="0 0 214 66" preserveAspectRatio="xMidYMid slice">${SCENE[s.scene]}</svg><b class="num">${s.n}</b>${tagEl(s.tag)}</div>
  <div class="bd"><div class="kick"><span>${s.place}</span><i>${s.time.split(' · ')[1]}</i></div>
  <h3>${s.head}</h3><div class="src">${s.src}</div></div></div>`).join('');

// ---------- text list: two columns, group headers ----------
const rows = [];
for (const [g, xs] of LIST) {
  rows.push(`<div class="gh">${g}</div>`);
  for (const [n, b, place, text, src] of xs) rows.push(`<div class="li" style="--c:${BEAT[b].c}"><b>${n}</b><span class="pl">${place}</span><span class="tx">${text}</span><span class="so">${src}</span></div>`);
}
const LEFT = ['EUROPE', 'MIDDLE EAST & AFRICA', 'GLOBAL MARKETS'];
const colOf = (g) => (LEFT.includes(g) ? 0 : 1);
const cols = [[], []];
for (const [g, xs] of LIST) {
  cols[colOf(g)].push(`<div class="gh">${g}</div>`);
  for (const [n, b, place, text, src] of xs) cols[colOf(g)].push(`<div class="li" style="--c:${BEAT[b].c}"><b>${n}</b><span class="pl">${place}</span><span class="tx">${text}</span><span class="so">${src}</span></div>`);
}
const keyline = KEY.map(([t, label, n]) => `<div class="k"><b>${t}</b><span>${label}</span></div>`).join('');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1024px;height:1024px;background:#f7f4ee;color:#15171a;font-family:'Inter',sans-serif;overflow:hidden;position:relative;text-rendering:geometricPrecision}
.bc{font-family:'Barlow Condensed',sans-serif}
.hero{position:absolute;left:24px;top:16px;width:728px;height:112px}
.over{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:16px;letter-spacing:1px;line-height:18px;color:#15171a}
.over b{color:#b3261e}
.date{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:68px;line-height:68px;letter-spacing:1px;margin-top:2px}
.check{font-family:'Barlow Condensed',sans-serif;font-weight:600;font-size:14px;line-height:18px;margin-top:6px;color:#2b2e33;white-space:nowrap}
.check b{font-weight:800;color:#15171a;margin-right:4px}
.inset{position:absolute;right:24px;top:16px;width:224px;height:112px;border:2px solid #15171a;line-height:0;overflow:hidden}
.pn{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:11px;fill:#fff}
.keys{position:absolute;left:24px;top:138px;width:976px;height:32px;border-top:2px solid #15171a;border-bottom:1px solid #15171a;display:flex;align-items:center}
.keys .lab{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:14px;letter-spacing:1px;width:112px;line-height:16px}
.k{flex:1;display:flex;gap:6px;align-items:baseline;font-family:'Barlow Condensed',sans-serif;line-height:16px;white-space:nowrap}
.k b{font-weight:800;font-size:15px;color:#b3261e}.k span{font-weight:600;font-size:15px}
.tier1{position:absolute;left:24px;top:180px;width:976px;display:grid;grid-template-columns:316px 316px 316px;gap:0 14px}
.tier2{position:absolute;left:24px;top:424px;width:976px;display:grid;grid-template-columns:184px 184px 184px 184px 184px;gap:0 14px}
.card{background:#fff;border:1px solid #d9d2c3;border-top:4px solid var(--c);display:flex;flex-direction:column;overflow:hidden}
.big{height:232px}.mid{height:160px}
.pic{position:relative;line-height:0;overflow:hidden}
.big .pic{height:88px}.mid .pic{height:44px}
.sc{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:13px;fill:#fff}
.num{position:absolute;left:6px;top:6px;width:24px;height:24px;border-radius:12px;background:var(--c);color:#fff;border:2px solid #fff;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:15px;line-height:20px;text-align:center}
.tag{position:absolute;right:6px;top:6px;font-style:normal;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:12px;letter-spacing:1px;line-height:16px;padding:0 6px;border-radius:3px}
.t-OFFICIAL{background:#15171a;color:#fff}.t-REPORTED{background:#fff;color:#15171a;border:1px solid #15171a}.t-CLAIM{background:#fff;color:#b3261e;border:2px solid #b3261e}
.bd{padding:5px 10px 6px 10px;display:flex;flex-direction:column;flex:1;min-height:0}
.kick{display:flex;justify-content:space-between;font-family:'Barlow Condensed',sans-serif;line-height:16px;white-space:nowrap}
.kick span{font-weight:800;font-size:14px;letter-spacing:1px;color:var(--c)}
.kick i{font-style:normal;font-weight:600;font-size:13px;color:#2b2e33}
h2{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:27px;line-height:27px;margin-top:3px}
.big p{font-size:13px;line-height:17px;color:#2b2e33;margin-top:4px;font-weight:500}
h3{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:22px;line-height:23px;margin-top:2px}
.src{margin-top:auto;font-family:'Barlow Condensed',sans-serif;font-size:13px;line-height:15px;font-weight:600;color:#3d4046}
.list{position:absolute;left:24px;top:592px;width:976px;display:grid;grid-template-columns:480px 480px;gap:0 16px}
.lh{position:absolute;left:24px;top:570px}
.gh{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:14px;letter-spacing:1.2px;line-height:17px;height:20px;padding-top:2px;border-bottom:2px solid #15171a}
.li{display:flex;align-items:center;gap:6px;height:18px;border-bottom:1px solid #e1dacb;white-space:nowrap;overflow:hidden}
.li b{flex:none;width:24px;height:15px;border-radius:8px;background:var(--c);color:#fff;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:12px;line-height:15px;text-align:center}
.li .pl{flex:none;width:78px;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:12px;letter-spacing:0.5px;color:var(--c)}
.li .tx{flex:1;font-family:'Barlow Condensed',sans-serif;font-weight:600;font-size:15px;color:#15171a;overflow:hidden}
.li .so{flex:none;font-family:'Barlow Condensed',sans-serif;font-weight:600;font-size:12px;color:#3d4046}
.foot{position:absolute;left:24px;right:24px;bottom:6px;height:16px;display:flex;justify-content:space-between;font-family:'Barlow Condensed',sans-serif;font-weight:600;font-size:12.5px;line-height:16px;color:#2b2e33}
.foot em{font-style:normal;font-weight:800;margin-right:10px}
</style></head><body>
<div class="hero">
  <div class="over">THE WORLD TODAY · <b>${NSTORY} STORIES</b> · EACH DATED 27 NOV IN ITS OWN LOCAL TIME · TWO SOURCES EACH</div>
  <div class="date">FRIDAY, 27 NOVEMBER 2026</div>
  <div class="check"><b>DATE CHECK</b>Rejected as other days: ${REJECT}</div>
</div>
<div class="inset">${map}</div>
<div class="keys"><div class="lab">KEY TIMES (UTC)</div>${keyline}</div>
<div class="tier1">${big}</div>
<div class="tier2">${mid}</div>
<div class="list"><div>${cols[0].join('')}</div><div>${cols[1].join('')}</div></div>
<div class="foot"><div>${Object.values(BEAT).map((x) => `<em style="color:${x.c}">■ ${x.name}</em>`).join('')}</div><div>Sources incl. Reuters · AP · AFP · Al Jazeera · France 24 · dpa · Caixin</div></div>
</body></html>`;

writeFileSync(new URL('./page.html', import.meta.url), html);
console.log('wrote build/page.html', NSTORY, 'stories');
