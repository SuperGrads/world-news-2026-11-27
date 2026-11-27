// Builds the front-page HTML for Friday 27 November 2026 and writes build/page.html.
// Rendered to PNG by build/render.sh (headless Chrome), then copied into place by main.ts.
import { writeFileSync } from 'node:fs';

// ---------- map projection (equirectangular, cropped) ----------
const MAP_W = 984, MAP_H = 250;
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

// ---------- stories: each happened, or was first reported, on Friday 27 November 2026 ----------
const BEAT = {
  pol: { name: 'POLITICS', c: '#1f4e8c' },
  war: { name: 'CONFLICT', c: '#a3201c' },
  eco: { name: 'ECONOMY', c: '#1d6b45' },
  soc: { name: 'SOCIETY', c: '#b0480e' },
  law: { name: 'JUSTICE', c: '#6b3fa0' },
};

const S = [
  { n: 1, beat: 'pol', place: 'NEW ZEALAND', lon: 174.8, lat: -41.3, lx: -26, ly: -22, icon: 'ballot', lead: true,
    head: 'Final count leaves New Zealand with a hung parliament',
    fact: "Official results, with ~400,000 special votes counted: PM Luxon's National–ACT–NZ First coalition falls to 65 seats, one short of a majority. National drops to 40 seats, Labour holds 36." },
  { n: 2, beat: 'war', place: 'UKRAINE', lon: 31.9, lat: 51.0, lx: -24, ly: -18, icon: 'drone',
    head: 'Russian drones pound Ukraine',
    fact: '155 drones launched overnight, 110 downed; strike on a plant in Nizhyn kills 3.' },
  { n: 3, beat: 'eco', place: 'GULF · MARKETS', lon: 56.3, lat: 26.5, lx: -6, ly: 28, icon: 'barrel',
    head: 'Oil holds near one-month high',
    fact: 'Brent about $96 on Friday amid Gulf supply fears; OPEC+ meets on Sunday.' },
  { n: 4, beat: 'soc', place: 'BANGLADESH', lon: 90.4, lat: 23.8, lx: 6, ly: 28, icon: 'shutter',
    head: 'Bangladesh shutdown begins',
    fact: "Ex-PM Hasina's banned Awami League calls nationwide strike for 27–28 Nov." },
  { n: 5, beat: 'eco', place: 'USA', lon: -74.0, lat: 40.7, lx: 26, ly: -14, icon: 'bag',
    head: 'Black Friday: Wall St half-day',
    fact: 'US stocks close at 1 p.m. ET; Adobe forecasts $12.9bn online sales, up 9.2%.' },
  { n: 6, beat: 'eco', place: 'JAPAN', lon: 139.7, lat: 35.7, lx: 24, ly: -14, icon: 'chart',
    head: 'Tokyo inflation hits 2.9%',
    fact: 'Core CPI at a 16-month high, up from 2.6%, as energy subsidies lapse.' },
  { n: 7, beat: 'law', place: 'AUSTRALIA', lon: 145.0, lat: -37.8, lx: -28, ly: 4, icon: 'gavel',
    head: 'Erin Patterson goes to High Court',
    fact: 'Mushroom-lunch murderer to appeal her life-without-parole sentence.' },
];

// ---------- icons (64x64 viewBox, stroke = currentColor) ----------
const ICON = {
  drone: `<path d="M32 8 L56 46 L32 38 L8 46z"/><path d="M32 8 V38"/><path d="M24 54 h16"/>`,
  chart: `<path d="M8 8 V56 H56"/><path d="M14 46 l12 -12 l10 6 l16 -20"/><path d="M42 20 h10 v10"/>`,
  ballot: `<rect x="10" y="30" width="44" height="26" rx="3"/><path d="M22 30 V12 h20 v18"/><path d="M27 20 l4 4 l8 -9"/><path d="M18 43 h28"/>`,
  talk: `<path d="M6 12 h30 v18 h-16 l-8 7 v-7 h-6z"/><path d="M28 34 v6 h16 l8 7 v-7 h6 v-18 h-14"/><path d="M13 21 h16"/>`,
  missile: `<path d="M12 32 h30 l10 0 l-6 -5 h-34z"/><path d="M14 27 l-4 -6 M14 37 l-4 6"/><circle cx="32" cy="32" r="26"/><path d="M14 14 L50 50"/>`,
  barrel: `<rect x="10" y="12" width="30" height="42" rx="6"/><path d="M10 24 h30 M10 42 h30"/><path d="M52 52 V16 M44 24 l8 -8 l8 8"/>`,
  shutter: `<path d="M8 14 h48 v40 h-48z"/><path d="M8 22 h48 M8 30 h48 M8 38 h48 M8 46 h48"/><rect x="20" y="24" width="24" height="12" fill="#fff"/><path d="M24 30 h16"/>`,
  bag: `<path d="M12 22 h40 l-4 34 h-32z"/><path d="M24 22 v-6 a8 8 0 0 1 16 0 v6"/><path d="M26 46 l12 -14"/><circle cx="26" cy="34" r="2.5"/><circle cx="38" cy="45" r="2.5"/>`,
  virus: `<circle cx="32" cy="32" r="14"/><path d="M32 18 v-8 M32 46 v8 M18 32 h-8 M46 32 h8 M22 22 l-6 -6 M42 42 l6 6 M42 22 l6 -6 M22 42 l-6 6"/><circle cx="27" cy="29" r="3"/><circle cx="37" cy="36" r="2.5"/>`,
  tray: `<path d="M6 42 h52"/><path d="M10 42 a22 22 0 0 1 44 0"/><path d="M32 20 v-6"/><path d="M14 52 h36"/>`,
  pillars: `<path d="M8 22 L32 8 L56 22z"/><path d="M8 54 h48 M12 48 h40"/><path d="M16 27 v18 M26 27 v18 M38 27 v18 M48 27 v18"/>`,
  gavel: `<path d="M16 24 l14 -14 l10 10 l-14 14z"/><path d="M28 28 l22 22"/><path d="M8 56 h28"/>`,
  euro: `<circle cx="32" cy="32" r="22"/><path d="M41 22 a12 12 0 1 0 0 20"/><path d="M18 29 h16 M18 36 h16"/>`,
};

// ---------- map svg ----------
const land = LAND.map((p) => `<path d="${poly(p)}"/>`).join('');
const seas = SEAS.map((p) => `<path d="${poly(p)}"/>`).join('');
const grat = [];
for (let lat = -40; lat <= 60; lat += 20) grat.push(`<line x1="0" x2="${MAP_W}" y1="${py(lat).toFixed(1)}" y2="${py(lat).toFixed(1)}"/>`);
for (let lon = -120; lon <= 180; lon += 30) grat.push(`<line y1="0" y2="${MAP_H}" x1="${px(lon).toFixed(1)}" x2="${px(lon).toFixed(1)}"/>`);
const pins = S.map((s) => {
  const x = px(s.lon), y = py(s.lat), c = BEAT[s.beat].c;
  const tx = x + s.lx, ty = y + s.ly;
  return `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="${c}" stroke-width="2"/>
    <circle cx="${x}" cy="${y}" r="4.5" fill="${c}" stroke="#fff" stroke-width="1.5"/>
    <circle cx="${tx}" cy="${ty}" r="13" fill="${c}" stroke="#fff" stroke-width="2.5"/>
    <text x="${tx}" y="${ty + 6}" text-anchor="middle" class="pinn">${s.n}</text>`;
}).join('');
const map = `<svg width="${MAP_W}" height="${MAP_H}" viewBox="0 0 ${MAP_W} ${MAP_H}">
  <rect width="${MAP_W}" height="${MAP_H}" fill="#dfe8ee"/>
  <g stroke="#c9d6df" stroke-width="1">${grat.join('')}</g>
  <g fill="#c8bfa9" stroke="#b1a78e" stroke-width="0.8" stroke-linejoin="round">${land}</g>
  <g fill="#dfe8ee">${seas}</g>
  ${pins}
</svg>`;

// ---------- cards ----------
const cards = S.map((s) => {
  const b = BEAT[s.beat];
  return `<div class="card${s.lead ? ' lead' : ''}" style="--c:${b.c}">
    <div class="side"><div class="num">${s.n}</div>
      <svg class="ico" viewBox="0 0 64 64" fill="none" stroke="${b.c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${ICON[s.icon]}</svg></div>
    <div class="txt"><div class="kick">${s.place} <span>· ${b.name}</span></div>
      <div class="head">${s.head}</div><div class="fact">${s.fact}</div></div>
  </div>`;
}).join('');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1024px;height:1024px;background:#f7f3ea;color:#16181c;font-family:'Inter',sans-serif;overflow:hidden}
.top{padding:16px 20px 0 20px}
.mast{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #16181c;padding-bottom:8px}
.mast h1{font-family:'Playfair Display',serif;font-weight:900;font-size:50px;line-height:0.95;letter-spacing:-0.5px}
.mast .tag{font-family:'Barlow Condensed',sans-serif;font-weight:600;font-size:19px;letter-spacing:1.5px;color:#5a5f66;text-align:right;line-height:1.15}
.date{display:flex;justify-content:space-between;align-items:center;background:#16181c;color:#fff;margin-top:6px;padding:5px 14px}
.date b{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:34px;letter-spacing:2px}
.date i{font-style:normal;font-family:'Barlow Condensed',sans-serif;font-weight:600;font-size:19px;letter-spacing:1px;color:#d9d4c7}
.map{margin:10px 20px 0 20px;border:1.5px solid #16181c;line-height:0}
.pinn{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:18px;fill:#fff}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px 14px;margin:10px 20px 0 20px}
.card{display:flex;background:#fff;border:1.5px solid #d6cfbf;border-top:5px solid var(--c);height:131px}
.card.lead{grid-column:1 / span 2;height:136px}
.card.lead .side{width:104px}.card.lead .ico{width:64px;height:64px}
.card.lead .head{font-size:40px}.card.lead .fact{font-size:16.5px}
.side{width:84px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border-right:1px solid #eee7d9}
.num{width:30px;height:30px;border-radius:50%;background:var(--c);color:#fff;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:21px;display:flex;align-items:center;justify-content:center}
.ico{width:52px;height:52px}
.txt{flex:1;padding:8px 12px 6px 12px;display:flex;flex-direction:column}
.kick{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:16px;letter-spacing:1.2px;color:var(--c)}
.kick span{color:#8a8f96;font-weight:600}
.head{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:31px;line-height:1.0;margin-top:2px;letter-spacing:-0.2px}
.fact{font-size:15px;line-height:1.28;color:#33373d;margin-top:auto}
.foot{margin:8px 20px 0 20px;border-top:1.5px solid #16181c;padding-top:5px;display:flex;justify-content:space-between;font-family:'Barlow Condensed',sans-serif;font-size:14.5px;letter-spacing:0.6px;color:#5a5f66}
.leg{display:flex;gap:14px}.leg em{font-style:normal;font-weight:700}
</style></head><body>
<div class="top">
  <div class="mast"><h1>The World Today</h1><div class="tag">ONE DAY · SEVEN STORIES<br>FOUR CONTINENTS</div></div>
  <div class="date"><b>FRIDAY, 27 NOVEMBER 2026</b><i>WORLD NEWS AS REPORTED ON THE DAY</i></div>
</div>
<div class="map">${map}</div>
<div class="grid">${cards}</div>
<div class="foot"><div class="leg">${Object.values(BEAT).map((b) => `<em style="color:${b.c}">■ ${b.name}</em>`).join('')}</div>
<div>Sources: RNZ · ABC · Ukrinform · Kyiv Post · Reuters · NYSE · Adobe · Brisbane Times</div></div>
</body></html>`;

writeFileSync(new URL('./page.html', import.meta.url), html);
console.log('wrote build/page.html');
