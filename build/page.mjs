// Builds the v4 front page for Friday 27 November 2026 and writes build/page.html.
// Rendered to PNG by build/render.sh (headless Chrome), then copied into place by main.ts.
// Every story happened, or was first reported, on 27 Nov 2026 in its own local time; see build/sources.md.
import { writeFileSync } from 'node:fs';

// ---------- small locator map (equirectangular, cropped) ----------
const MAP_W = 247, MAP_H = 128;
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

// ---------- sections ----------
const SEC = {
  war: { name: 'CONFLICT & SECURITY', short: 'CONFLICT', c: '#a3201c' },
  pol: { name: 'POLITICS & DIPLOMACY', short: 'POLITICS', c: '#1f4e8c' },
  eco: { name: 'ECONOMY & MARKETS', short: 'ECONOMY', c: '#1d6b45' },
  nrg: { name: 'ENERGY', short: 'ENERGY', c: '#a86b00' },
  dis: { name: 'DISASTER & SPORT', short: 'DISASTER', c: '#6b3fa0' },
  spt: { name: 'DISASTER & SPORT', short: 'SPORT', c: '#0f7c8a' },
};

// t = hours after 27 Nov 2026 00:00 UTC (event time when reported, else first report).
// ax = true when only the part of day is known (shown hollow on the timeline).
const LEADS = [
  { n: 1, s: 'pol', tag: 'OFFICIAL', place: 'NEW ZEALAND', lon: 174.8, lat: -41.3, t: 1, time: '14:00 NZDT · 01:00 UTC', scene: 'scale',
    head: 'Final count leaves NZ parliament hung, 65–65',
    fact: 'Special votes cost PM Luxon’s coalition its majority: National 40, Labour 36.' },
  { n: 2, s: 'war', tag: 'REPORTED', place: 'UKRAINE', lon: 30.5, lat: 50.4, t: 1, ax: true, time: 'overnight · ≈01:00 UTC', scene: 'drones',
    head: 'Russia launches 155 drones at Ukraine',
    fact: '110 downed, Air Force says; strikes recorded at 27 locations.' },
  { n: 3, s: 'war', tag: 'CLAIM', place: 'GAZA', lon: 34.45, lat: 31.5, t: 3, ax: true, time: 'dawn · ≈03:00 UTC', scene: 'ruin',
    head: 'Hamas: chief’s son survives Israeli strike',
    fact: 'Dawn strike hit Izzeldeen al-Hayya’s home; 4 killed elsewhere in Gaza.' },
  { n: 4, s: 'eco', tag: 'REPORTED', place: 'CHINA', lon: 121.5, lat: 31.2, t: 7, time: '15:00 CST · 07:00 UTC', scene: 'candles',
    head: 'Beijing vows market support; stocks surge',
    fact: 'Cabinet tells state funds to steady markets; Shanghai closes up 3.7%.' },
  { n: 5, s: 'eco', tag: 'OFFICIAL', place: 'FRANCE', lon: 2.35, lat: 48.85, t: 11.4, time: 'reported 12:24 CET · 11:24 UTC', scene: 'eiffel',
    head: 'France slips into technical recession',
    fact: 'Statistics office INSEE revises Q3 GDP to −0.2%, after a dip in Q2.' },
  { n: 6, s: 'pol', tag: 'OFFICIAL', place: 'GERMANY', lon: 13.4, lat: 52.5, t: 15.7, time: 'by 16:41 CET · 15:41 UTC', scene: 'dome',
    head: 'Bundestag passes record 2027 budget',
    fact: '€556bn in spending approved by 316 votes to 260 (dpa).' },
  { n: 7, s: 'pol', tag: 'OFFICIAL', place: 'CANADA', lon: -75.7, lat: 45.4, t: 14.75, ax: true, time: 'morning ET · ≈14:45 UTC', scene: 'court',
    head: 'Supreme Court upholds Quebec’s Bill 21',
    fact: 'Ban on religious symbols for some public workers stays in force.' },
  { n: 8, s: 'war', tag: 'REPORTED', place: 'TAIWAN', lon: 121.0, lat: 23.7, t: 14.5, time: 'reported 22:30 TST · 14:30 UTC', scene: 'jets',
    head: 'China sends 30 warplanes as Taiwan vote nears',
    fact: 'Taipei: 26 crossed the median line on the eve of local elections.' },
  { n: 9, s: 'eco', tag: 'REPORTED', place: 'USA', lon: -74.0, lat: 40.7, t: 18, time: '13:00 ET · 18:00 UTC', scene: 'bourse',
    head: 'Wall St ends its best week in over a year',
    fact: 'Black Friday half-day: Dow +591.99 to 50,774.94; S&P 500 +1.6%.' },
  { n: 10, s: 'nrg', tag: 'REPORTED', place: 'OPEC · VENEZUELA · IRAQ', lon: -66.9, lat: 10.5, t: 20.45, time: '15:27 ET · 20:27 UTC', scene: 'barrels',
    head: 'US pushed Venezuela, Iraq to weigh OPEC exit',
    fact: 'Reuters, citing sources: Washington also blocked Venezuela’s OPEC dues.' },
  { n: 11, s: 'nrg', tag: 'CLAIM', place: 'IRAN · HORMUZ', lon: 56.3, lat: 26.6, t: 6, ax: true, time: 'Friday morning · ≈06:00 UTC', scene: 'mine',
    head: 'Iran’s Guards say tanker hit Hormuz mines',
    fact: 'IRGC says a “violating” tanker exploded; no vessel named, unconfirmed.' },
  { n: 12, s: 'dis', tag: 'ONGOING', place: 'ECUADOR', lon: -79.5, lat: -1.8, t: 24, time: '19:00 ECT · 00:00 UTC 28th', scene: 'flood',
    head: 'Deadly floods swamp Ecuador',
    fact: '42 rivers burst their banks in 7 provinces on Friday, risk agency SNGR says.' },
];

const BRIEFS = [
  // conflict & security
  { n: 13, s: 'war', place: 'UKRAINE', lon: 31.9, lat: 51.0, t: 18.7, text: 'Strike on Nizhyn plant kills 3, injures 7' },
  { n: 14, s: 'war', place: 'RUSSIA', lon: 38.0, lat: 53.2, t: 14.9, text: 'Kyiv claims hit on Tula missile-fuel plant' },
  { n: 15, s: 'war', place: 'RUSSIA', lon: 39.8, lat: 64.4, t: 9, ax: true, text: 'Putin commissions new nuclear sub Perm' },
  { n: 16, s: 'war', place: 'LEBANON', lon: 35.5, lat: 33.3, t: 20.2, text: 'Israeli strikes hit five southern towns' },
  { n: 17, s: 'war', place: 'YEMEN', lon: 44.0, lat: 13.6, t: 13.1, text: 'Houthis: Saudi strike kills 11 in Taiz' },
  { n: 18, s: 'war', place: 'SUDAN', lon: 26.5, lat: 12.0, t: 10.9, text: 'RSF attacks kill 14 in Darfur, Kordofan' },
  { n: 19, s: 'war', place: 'DR CONGO', lon: 29.1, lat: -0.1, t: 17.9, text: 'Uganda to pull its troops out of Lubero' },
  { n: 20, s: 'war', place: 'USA', lon: -77.0, lat: 38.9, t: 13.4, text: 'Reuters: hackers breached Air Force cloud' },
  { n: 21, s: 'war', place: 'AUSTRALIA', lon: 151.2, lat: -33.9, t: 3.4, text: 'Sanctions on 2 over Iran-linked arson' },
  // politics & diplomacy
  { n: 22, s: 'pol', place: 'UKRAINE', lon: 30.7, lat: 46.5, t: 21.15, text: 'Kyiv offers Russia a Black Sea truce' },
  { n: 23, s: 'pol', place: 'IRAQ', lon: 44.4, lat: 33.3, t: 15.6, text: 'Trump backs PM’s oil-smuggling crackdown' },
  { n: 24, s: 'pol', place: 'ISRAEL', lon: 35.2, lat: 31.8, t: 19.5, text: 'Eisenkot says Likud is stalling coalition talks' },
  { n: 25, s: 'pol', place: 'MEXICO', lon: -99.1, lat: 19.4, t: 18.4, text: 'Formal complaint to US over DEA tip lines' },
  { n: 26, s: 'pol', place: 'BURUNDI', lon: 29.4, lat: -3.4, t: 15.25, text: 'Opposition chief Rwasa barred from 2027 race' },
  { n: 27, s: 'pol', place: 'SPAIN', lon: -3.7, lat: 40.4, t: 21.45, text: 'Campaign ends before Sunday’s snap election' },
  { n: 28, s: 'pol', place: 'BANGLADESH', lon: 90.4, lat: 23.8, t: -6, text: 'Banned Awami League’s 2-day shutdown begins' },
  { n: 29, s: 'pol', place: 'VENEZUELA', lon: -66.9, lat: 10.5, t: 24, text: 'WHO chief’s first visit, meets Delcy Rodríguez' },
  { n: 30, s: 'pol', place: 'CHINA', lon: 116.4, lat: 39.9, t: 7.05, text: 'Li Qiang to host IMF, World Bank chiefs on 2 Dec' },
  // economy & markets
  { n: 31, s: 'eco', place: 'JAPAN', lon: 139.7, lat: 35.7, t: -0.5, text: 'Tokyo core inflation 2.9%, a 16-month high' },
  { n: 32, s: 'eco', place: 'CHINA', lon: 114.0, lat: 30.6, t: 1.5, text: 'Industrial profits up 20.1% in October' },
  { n: 33, s: 'eco', place: 'S. KOREA', lon: 127.0, lat: 37.5, t: 6.5, text: 'Asian shares climb; Seoul’s Kospi leads' },
  { n: 34, s: 'eco', place: 'INDONESIA', lon: 106.8, lat: -6.2, t: 12.1, text: 'Prabowo at central bank; rupiah −9.9% in 2026' },
  { n: 35, s: 'eco', place: 'EUROPE', lon: 8.7, lat: 50.1, t: 16.5, text: 'STOXX 600 closes up about 1%, at 643.8' },
  { n: 36, s: 'eco', place: 'FRANCE', lon: 0.0, lat: 46.5, t: 22, text: 'S&P cuts outlook on France’s A+ to negative' },
  { n: 37, s: 'eco', place: 'USA', lon: -77.5, lat: 41.5, t: 19, text: '10-year Treasury yield rises to 4.94%' },
  { n: 38, s: 'eco', place: 'USA', lon: -95.0, lat: 39.0, t: 23.5, text: 'Black Friday online spend $9.7bn by 6:30pm ET' },
  // energy
  { n: 39, s: 'nrg', place: 'OIL', lon: 52.5, lat: 27.0, t: 20.2, text: 'Brent settles at $95.44, first weekly gain in Nov.' },
  { n: 40, s: 'nrg', place: 'AUSTRALIA', lon: 149.1, lat: -35.3, t: 3, ax: true, text: 'Parliament passes national gas reservation law' },
  // disaster & sport
  { n: 41, s: 'dis', place: 'USA', lon: -77.4, lat: 37.5, t: 21.15, text: 'Virginia declares emergency after storm' },
  { n: 42, s: 'spt', place: 'NZ', lon: 172.6, lat: -43.5, t: 6.55, text: 'Cricket: NZ 246/5 v India on day one' },
  { n: 43, s: 'spt', place: 'QATAR', lon: 51.5, lat: 25.3, t: 14.55, text: 'F1: Antonelli tops both practice sessions' },
  { n: 44, s: 'spt', place: 'ENGLAND', lon: -1.1, lat: 52.9, t: 20, text: 'Football: Nottingham Forest 3–2 Chelsea' },
];

const LEFT_OUT = [
  ['Kuwait drone attack that killed two Italians', '26 Nov'],
  ['EU budget summit ends without a deal', '26 Nov'],
  ['US disables ship trying to breach Iran blockade', '26 Nov'],
  ['S&P upgrade of South Africa (local time)', '28 Nov'],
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

// ---------- sources shown on the page, and regions ----------
const SRC = {
  1: 'PMN · PiQ', 2: 'Kyiv Post · Ukr. Air Force', 3: 'Al Jazeera · Reuters', 4: 'Caixin · Reuters', 5: 'Reuters · INSEE',
  6: 'dpa · ZDF', 7: 'Al Jazeera · CBC', 8: 'Reuters · The Standard', 9: 'AP · Yahoo Finance', 10: 'Reuters exclusive',
  11: 'IRGC via House of Saud · Trend', 12: 'El Universo · Al Jazeera',
  13: 'Ukrinform', 14: 'LB.ua', 15: 'TASS · Al Jazeera', 16: 'NNA via Shafaq', 17: 'Houthi media · AJ', 18: 'MEMO · Italpress',
  19: 'France 24 · Africanews', 20: 'Reuters · CNBC', 21: 'Al Jazeera · ToI', 22: 'France 24 · RFE/RL', 23: 'JPost · AJ',
  24: 'ToI · Al Jazeera', 25: 'AP · MND', 26: 'Africanews', 27: 'Demócrata · AJ', 28: 'NewsLantern',
  29: 'AFP · PAHO', 30: 'China MFA', 31: 'InvestingLive', 32: 'NBS via CNBC', 33: 'Al Jazeera · AP',
  34: 'Antara', 35: 'Irish Times', 36: 'France 24', 37: 'AP · Bloomberg', 38: 'Adobe via Reuters', 39: 'Reuters',
  40: 'PM transcript · SMH', 41: 'WSLS · Zebra', 42: 'Outlook · myKhel', 43: 'Sky Sports · Crash', 44: 'Sky Sports · ESPN',
  45: 'Rio Times · InvestorIdeas',
};
BRIEFS.push({ n: 45, s: 'eco', place: 'GOLD', lon: -74.0, lat: 40.7, t: 18.5, ax: true, text: 'Gold rebounds 1.9% to $3,637 an ounce' });
const REG = {
  EUROPE: [2, 5, 6, 13, 14, 15, 22, 27, 35, 36, 44], AMERICAS: [7, 9, 10, 12, 20, 25, 29, 37, 38, 41],
  ASIA: [4, 8, 28, 30, 31, 32, 33, 34], 'MIDDLE EAST': [3, 11, 16, 17, 23, 24, 43], OCEANIA: [1, 21, 40, 42],
  AFRICA: [18, 19, 26], 'GLOBAL MARKETS': [39, 45],
};
const ALL = [...LEADS, ...BRIEFS];
const byN = Object.fromEntries(ALL.map((e) => [e.n, e]));
const NSTORY = ALL.length;

// ---------- locator inset: numbered lead pins only ----------
const land = LAND.map((p) => `<path d="${poly(p)}"/>`).join('');
const seas = SEAS.map((p) => `<path d="${poly(p)}"/>`).join('');
const MAPOFF = { 1: [-9, -7], 2: [-3, -9], 3: [-8, 6], 4: [9, -4], 5: [-9, -3], 6: [7, -7], 7: [8, -6], 8: [8, 6], 9: [9, 5], 10: [-9, 6], 11: [9, 3], 12: [-9, 4] };
const leadPins = LEADS.map((l) => {
  const x = px(l.lon), y = py(l.lat), [dx, dy] = MAPOFF[l.n], c = SEC[l.s].c;
  return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + dx).toFixed(1)}" y2="${(y + dy).toFixed(1)}" stroke="${c}" stroke-width="1"/>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.6" fill="${c}"/>
    <circle cx="${(x + dx).toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="5.6" fill="${c}" stroke="#fff" stroke-width="1"/>
    <text x="${(x + dx).toFixed(1)}" y="${(y + dy + 2.9).toFixed(1)}" text-anchor="middle" class="mpn">${l.n}</text>`;
}).join('');
const map = `<svg width="${MAP_W}" height="${MAP_H}" viewBox="0 0 ${MAP_W} ${MAP_H}">
  <rect width="${MAP_W}" height="${MAP_H}" fill="#dfe8ee"/>
  <g fill="#cfc6b0" stroke="#b1a78e" stroke-width="0.4" stroke-linejoin="round">${land}</g>
  <g fill="#dfe8ee">${seas}</g>${leadPins}
</svg>`;

// ---------- thin UTC timeline ----------
const TL_W = 981, TL_H = 88, T0 = -14, T1 = 30, AX = 52, X0 = 6, XW = TL_W - 12;
const tx = (t) => X0 + ((t - T0) / (T1 - T0)) * XW;
const rows = [[], [], []];
const marks = [...ALL].sort((a, b) => a.t - b.t || a.n - b.n).map((e) => {
  const x = tx(e.t);
  let r = 0;
  while (r < 2 && rows[r].some((q) => Math.abs(q - x) < 14)) r++;
  rows[r].push(x);
  const y = AX - 8 - r * 12.5, c = SEC[e.s].c, lead = e.n <= 12;
  const fill = e.ax ? '#fff' : c, txt = e.ax ? c : '#fff';
  return `<line x1="${x.toFixed(1)}" y1="${AX}" x2="${x.toFixed(1)}" y2="${y + 5}" stroke="${c}" stroke-width="0.8" opacity="0.6"/>
    <circle cx="${x.toFixed(1)}" cy="${y}" r="${lead ? 6.3 : 5.7}" fill="${fill}" stroke="${c}" stroke-width="1.3"/>
    <text x="${x.toFixed(1)}" y="${y + 2.9}" text-anchor="middle" class="tln" fill="${txt}">${e.n}</text>`;
}).join('');
const ticks = [];
for (let t = -12; t <= 24; t += 6) {
  const d = t < 0 ? 26 : t < 24 ? 27 : 28, h = ((t % 24) + 24) % 24;
  ticks.push(`<line x1="${tx(t).toFixed(1)}" y1="${AX - 2}" x2="${tx(t).toFixed(1)}" y2="${AX + 3}" stroke="#16181c"/>
    <text x="${tx(t).toFixed(1)}" y="${AX + 11}" text-anchor="middle" class="tlt">${h === 0 ? `${d} NOV 00:00` : String(h).padStart(2, '0') + ':00'}</text>`);
}
const ZONES = [['NEW ZEALAND', 13], ['BEIJING · TOKYO', 8.5], ['PARIS · BERLIN', 1], ['NEW YORK', -5]];
const bands = ZONES.map(([name, off], i) => {
  const a = Math.max(T0, -off), b = Math.min(T1, 24 - off), y = AX + 20 + i * 4.6;
  return `<rect x="${tx(a).toFixed(1)}" y="${y}" width="${(tx(b) - tx(a)).toFixed(1)}" height="2.2" fill="#16181c" opacity="${0.8 - i * 0.12}"/>
    <text x="${(b >= T1 - 3 ? tx(a) - 3 : tx(b) + 3).toFixed(1)}" y="${y + 2.6}" class="tlz"${b >= T1 - 3 ? ' text-anchor="end"' : ''}>${name}</text>`;
}).join('');
const timeline = `<svg width="${TL_W}" height="${TL_H}" viewBox="0 0 ${TL_W} ${TL_H}">
  <rect x="${tx(0).toFixed(1)}" y="1" width="${(tx(24) - tx(0)).toFixed(1)}" height="${AX - 1}" fill="#fff6d6"/>
  <line x1="${X0}" y1="${AX}" x2="${X0 + XW}" y2="${AX}" stroke="#16181c" stroke-width="1.4"/>
  ${ticks.join('')}${marks}${bands}
</svg>`;

// ---------- lead cards ----------
const VER = { OFFICIAL: 'OFFICIAL', REPORTED: 'REPORTED', CLAIM: 'CLAIM', ONGOING: 'ONGOING' };
const leads = LEADS.map((l) => {
  const c = SEC[l.s].c;
  return `<div class="card" style="--c:${c}">
    <div class="pic"><svg width="238" height="45" viewBox="0 0 214 66" preserveAspectRatio="xMidYMid slice">${SCENE[l.scene]}</svg><b class="num">${l.n}</b><em class="t-${l.tag}">${VER[l.tag]}</em></div>
    <div class="txt"><div class="kick"><span>${l.place}</span><i>${l.time}</i></div>
      <div class="head">${l.head}</div><div class="fact">${l.fact}</div><div class="src">Source: ${SRC[l.n]}</div></div></div>`;
}).join('');

// ---------- dense list grouped by region ----------
const groups = Object.entries(REG).map(([name, ns]) => [name, ns.filter((n) => n > 12)]).filter(([, ns]) => ns.length);
const lines = [];
for (const [name, ns] of groups) {
  lines.push(`<div class="gh">${name}</div>`);
  for (const n of ns) {
    const b = byN[n], c = SEC[b.s].c;
    lines.push(`<div class="li" style="--c:${c}"><b>${n}</b><span class="pl">${b.place}</span><span class="tx">${b.text}</span><span class="so">${SRC[n]}</span></div>`);
  }
}
const half = Math.ceil(lines.length / 2);
const col1 = lines.slice(0, half).join(''), col2 = lines.slice(half).join('');

// ---------- numbers of the day, chips, date check ----------
const NUMS = [['65–65', 'NZ seats, hung parliament'], ['155', 'drones launched at Ukraine'], ['+3.7%', 'Shanghai index close'],
  ['−0.2%', 'France Q3 GDP, revised'], ['$95.44', 'Brent settlement'], ['42', 'rivers burst banks, Ecuador']];
const nums = NUMS.map(([v, k]) => `<div class="nb"><b>${v}</b><span>${k}</span></div>`).join('');
const chips = Object.entries(REG).map(([name, ns]) => `<span class="chip">${name} <b>${ns.length}</b></span>`).join('');
const leftOut = LEFT_OUT.map(([t, d]) => `<li><span>${t}</span><s>${d}</s></li>`).join('');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1024px;height:1024px;background:#f7f3ea;color:#16181c;font-family:'Inter',sans-serif;overflow:hidden;position:relative}
.hero{position:absolute;left:20px;top:10px;width:716px}
.mast{display:flex;align-items:baseline;gap:10px;font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:600;letter-spacing:0.8px;color:#5a5f66}
.mast h1{font-family:'Playfair Display',serif;font-weight:900;font-size:22px;color:#16181c;letter-spacing:-0.2px}
.date{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:66px;line-height:0.98;letter-spacing:1px;margin-top:1px}
.date span{color:#b3261e}
.tops{font-family:'Barlow Condensed',sans-serif;font-size:16.5px;font-weight:700;margin-top:3px;white-space:nowrap}
.tops b{background:#16181c;color:#fff;padding:0 5px;margin-right:6px;font-size:13px;letter-spacing:1px;vertical-align:1px}
.chips{display:flex;gap:5px;margin-top:5px}
.chip{font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;letter-spacing:0.6px;border:1.3px solid #16181c;border-radius:10px;padding:0 7px;line-height:16px;background:#fff}
.chip b{color:#b3261e}
.inset{position:absolute;right:20px;top:12px;width:250px;border:1.5px solid #16181c;background:#fff;line-height:0}
.inset .cap{position:absolute;left:3px;bottom:2px;font-family:'Barlow Condensed',sans-serif;font-size:9.5px;font-weight:700;line-height:1;color:#33373d;background:#ffffffc0;padding:1px 2px}
.mpn{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:7.8px;fill:#fff}
.tl{position:absolute;left:20px;top:150px;width:984px;border:1.5px solid #16181c;background:#fff;line-height:0}
.tlh{position:absolute;left:8px;top:3px;font-family:'Barlow Condensed',sans-serif;font-size:11px;font-weight:600;color:#5a5f66;line-height:1}
.tlh b{color:#16181c;font-weight:800;letter-spacing:0.8px;margin-right:6px}
.tln{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:8.6px}
.tlt{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:10px;fill:#33373d}
.tlz{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:7.5px;letter-spacing:0.5px;fill:#33373d}
.leads{position:absolute;left:20px;top:246px;width:984px;display:grid;grid-template-columns:repeat(4,240px);grid-auto-rows:146px;gap:6px 8px}
.card{background:#fff;border:1.2px solid #d6cfbf;border-top:4px solid var(--c);display:flex;flex-direction:column;overflow:hidden}
.pic{position:relative;height:45px;line-height:0;border-bottom:1px solid #e6dfd0;overflow:hidden}
.sc{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:13px;fill:#fff}
.num{position:absolute;left:4px;top:4px;width:21px;height:21px;border-radius:50%;background:var(--c);color:#fff;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:13.5px;display:flex;align-items:center;justify-content:center;line-height:1;border:1.5px solid #fff}
.pic em{position:absolute;right:4px;top:4px;font-style:normal;font-family:'Barlow Condensed',sans-serif;font-size:10.5px;font-weight:800;letter-spacing:1px;padding:0 5px;border-radius:3px;line-height:14px}
.t-OFFICIAL{background:#16181c;color:#fff}.t-REPORTED{background:#ffffffe8;color:#33373d;border:1px solid #9a948c}
.t-CLAIM{background:#fff;color:#a3201c;border:1.3px solid #a3201c}.t-ONGOING{background:#b0480e;color:#fff}
.txt{padding:2px 7px 3px 7px;display:flex;flex-direction:column;flex:1;min-height:0}
.kick{display:flex;justify-content:space-between;align-items:baseline;font-family:'Barlow Condensed',sans-serif;line-height:1.15;white-space:nowrap}
.kick span{font-weight:800;font-size:12px;letter-spacing:0.8px;color:var(--c)}
.kick i{font-style:normal;font-weight:600;font-size:10.5px;color:#6a6f76}
.head{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:18.5px;line-height:0.98;margin-top:1px;letter-spacing:-0.2px}
.fact{font-size:10.4px;line-height:1.2;color:#33373d;margin-top:3px}
.src{margin-top:auto;font-family:'Barlow Condensed',sans-serif;font-size:10.5px;font-weight:600;color:#7a7f86;line-height:1.1}
.list{position:absolute;left:20px;top:706px;width:744px;display:grid;grid-template-columns:368px 368px;gap:0 8px}
.gh{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:11.5px;letter-spacing:1.2px;color:#16181c;border-bottom:1.6px solid #16181c;line-height:13px}
.li{display:flex;align-items:center;gap:4px;height:13.9px;border-bottom:1px solid #e2dbcb;font-family:'Barlow Condensed',sans-serif;white-space:nowrap;overflow:hidden}
.li b{flex:none;width:19px;height:12.5px;border-radius:6px;background:var(--c);color:#fff;font-weight:800;font-size:10px;display:flex;align-items:center;justify-content:center}
.li .pl{flex:none;width:58px;font-weight:700;font-size:10px;letter-spacing:0.3px;color:var(--c)}
.li .tx{flex:1;font-size:12.6px;font-weight:500;color:#1e2126;overflow:hidden}
.li .so{flex:none;font-size:9.8px;color:#8a8f96;font-weight:600}
.panel{position:absolute;right:20px;top:706px;width:232px}
.ph{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:12px;letter-spacing:1.2px;border-bottom:1.6px solid #16181c;line-height:14px}
.nums{display:grid;grid-template-columns:1fr 1fr;gap:3px 6px;margin-top:3px}
.nb{background:#fff;border:1px solid #d6cfbf;padding:1px 5px;line-height:1}
.nb b{display:block;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:19px;color:#b3261e;line-height:1.05}
.nb span{font-family:'Barlow Condensed',sans-serif;font-size:10px;color:#4a4f56;font-weight:600}
.out{margin-top:6px;border:1.5px dashed #8a8f96;padding:2px 6px 3px 6px;background:#f1ece0}
.out h3{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:11.5px;letter-spacing:0.8px;color:#5a5f66;line-height:1.25}
.out p{font-family:'Barlow Condensed',sans-serif;font-size:10.5px;color:#4a4f56;line-height:1.2;margin-bottom:2px}
.out ul{list-style:none}
.out li{display:flex;justify-content:space-between;font-family:'Barlow Condensed',sans-serif;font-size:10.8px;color:#5a5f66;line-height:12.6px}
.out li span{text-decoration:line-through;text-decoration-color:#a3201c80}
.out li s{text-decoration:none;font-weight:700;color:#a3201c}
.foot{position:absolute;left:20px;right:20px;bottom:5px;border-top:1.5px solid #16181c;padding-top:3px;display:flex;justify-content:space-between;font-family:'Barlow Condensed',sans-serif;font-size:11.5px;letter-spacing:0.3px;color:#5a5f66}
.leg{display:flex;gap:9px}.leg em{font-style:normal;font-weight:700}
</style></head><body>
<div class="hero">
  <div class="mast"><h1>The World Today</h1><span>${NSTORY} stories, each dated 27 Nov in its own local time · two sources each</span></div>
  <div class="date">FRIDAY, <span>27 NOVEMBER</span> 2026</div>
  <div class="tops"><b>TOP</b>France in recession · Beijing props up stocks · Iran claims Hormuz mine hit · NZ hung parliament</div>
  <div class="chips">${chips}</div>
</div>
<div class="inset">${map}<span class="cap">LOCATOR · LEAD STORIES 1–12</span></div>
<div class="tl"><div class="tlh"><b>UTC TIMELINE</b>● time reported · ○ part of day only · bars: 27 Nov local</div>${timeline}</div>
<div class="leads">${leads}</div>
<div class="list"><div>${col1}</div><div>${col2}</div></div>
<div class="panel">
  <div class="ph">NUMBERS OF THE DAY</div><div class="nums">${nums}</div>
  <div class="out"><h3>DATE CHECK</h3><p>Every item is dated 27 Nov in its own local time. Rejected as another day:</p><ul>${leftOut}</ul></div>
</div>
<div class="foot"><div class="leg">${['war', 'pol', 'eco', 'nrg', 'dis', 'spt'].map((k) => `<em style="color:${SEC[k].c}">■ ${SEC[k].short}</em>`).join('')}</div>
<div>Sources incl. Reuters · AP · AFP · Al Jazeera · France 24 · dpa · Caixin · El Universo · Sky Sports</div></div>
</body></html>`;

writeFileSync(new URL('./page.html', import.meta.url), html);
console.log('wrote build/page.html', NSTORY, 'stories');
