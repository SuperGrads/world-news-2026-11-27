// Builds the front-page HTML for Friday 27 November 2026 and writes build/page.html.
// Rendered to PNG by build/render.sh (headless Chrome), then copied into place by main.ts.
import { writeFileSync } from 'node:fs';

// ---------- map projection (equirectangular, cropped) ----------
const MAP_W = 984, MAP_H = 196;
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
// Every item has two outlets dated 27 Nov (or 28 Nov UTC for late-day events); see build/sources.md.
const BEAT = {
  war: { name: 'CONFLICT', c: '#a3201c' },
  pol: { name: 'POLITICS', c: '#1f4e8c' },
  eco: { name: 'ECONOMY', c: '#1d6b45' },
  law: { name: 'COURTS', c: '#6b3fa0' },
  dis: { name: 'DISASTER', c: '#b0480e' },
  spt: { name: 'SPORT', c: '#0f7c8a' },
};

// Lead stories: big headline, one fact line, and a status tag so a claim is never shown as fact.
const LEADS = [
  { n: 1, beat: 'pol', tag: 'OFFICIAL', place: 'NEW ZEALAND', lon: 174.8, lat: -41.3, dx: -22, dy: -16, icon: 'ballot',
    head: 'Final count leaves NZ parliament hung, 65–65',
    fact: 'Special votes cost PM Luxon’s coalition its majority. National 40 seats, Labour 36.' },
  { n: 2, beat: 'war', tag: 'REPORTED', place: 'UKRAINE', lon: 31.9, lat: 51.0, dx: 0, dy: -16, icon: 'drone',
    head: 'Russia launches 155 drones at Ukraine',
    fact: '110 downed, Air Force says; strike on a Nizhyn plant kills 3, injures 7 (police).' },
  { n: 3, beat: 'war', tag: 'CLAIM', place: 'GAZA', lon: 34.4, lat: 31.5, dx: -20, dy: 14, icon: 'blast',
    head: 'Hamas: chief’s son survives Israeli strike',
    fact: 'Dawn strike hit Izzeldeen al-Hayya’s home; 4 killed elsewhere in Gaza.' },
  { n: 4, beat: 'eco', tag: 'REPORTED', place: 'CHINA', lon: 121.5, lat: 31.2, dx: -24, dy: -10, icon: 'chart',
    head: 'Beijing vows market support; stocks soar',
    fact: 'Cabinet tells state funds to steady markets; Shanghai index closes up 3.7%.' },
  { n: 5, beat: 'eco', tag: 'REPORTED', place: 'USA', lon: -74.0, lat: 40.7, dx: 22, dy: 6, icon: 'bag',
    head: 'Wall St ends best week in over a year',
    fact: 'Black Friday half-day: Dow +591.99 to 50,774.94; S&P 500 +1.6% to 7,297.49.' },
  { n: 6, beat: 'pol', tag: 'OFFICIAL', place: 'GERMANY', lon: 13.4, lat: 52.5, dx: -6, dy: 20, icon: 'pillars',
    head: 'Bundestag passes record 2027 budget',
    fact: '€556bn in spending approved by 316 votes to 260 (dpa).' },
  { n: 7, beat: 'law', tag: 'OFFICIAL', place: 'CANADA', lon: -71.2, lat: 46.8, dx: 6, dy: -18, icon: 'gavel',
    head: 'Supreme Court upholds Quebec’s Bill 21',
    fact: 'Ban on religious symbols for some public workers stays in force.' },
  { n: 8, beat: 'pol', tag: 'REPORTED', place: 'TAIWAN', lon: 121.0, lat: 24.5, dx: 6, dy: 22, icon: 'plane',
    head: 'Taiwan campaign ends as China sends 30 jets',
    fact: 'Taipei says 26 crossed the median line on the eve of local elections.' },
  { n: 9, beat: 'dis', tag: 'ONGOING', place: 'ECUADOR', lon: -79.5, lat: -1.8, dx: 22, dy: 8, icon: 'wave',
    head: 'Deadly floods swamp Ecuador',
    fact: '42 rivers burst their banks in 7 provinces on Friday (risk agency SNGR).' },
  { n: 10, beat: 'pol', tag: 'OFFICIAL', place: 'BURUNDI', lon: 29.4, lat: -3.4, dx: -22, dy: 12, icon: 'ballot',
    head: 'Burundi bars main opposition leader',
    fact: 'Agathon Rwasa’s bid for the May 2027 vote rejected; 7 of 10 approved.' },
];

// One-line stories.
const BRIEFS = [
  { n: 11, beat: 'pol', place: 'UKRAINE', lon: 30.7, lat: 46.5, dx: -22, dy: 4, text: 'Kyiv offers Russia a Black Sea truce' },
  { n: 12, beat: 'war', place: 'RUSSIA', lon: 38.0, lat: 53.2, dx: 18, dy: 8, text: 'Ukraine claims hit on missile-fuel plant' },
  { n: 13, beat: 'war', place: 'RUSSIA', lon: 39.8, lat: 64.4, dx: 34, dy: 10, text: 'Putin commissions new nuclear sub Perm' },
  { n: 14, beat: 'war', place: 'LEBANON', lon: 35.5, lat: 33.3, dx: -16, dy: -10, text: 'Israeli strikes hit 5 southern towns' },
  { n: 15, beat: 'pol', place: 'IRAQ', lon: 44.4, lat: 33.3, dx: 14, dy: -8, text: 'Trump backs PM’s oil-smuggling crackdown' },
  { n: 16, beat: 'pol', place: 'ISRAEL', lon: 35.0, lat: 32.1, dx: -34, dy: 6, text: 'Eisenkot: Likud stalling coalition talks' },
  { n: 17, beat: 'eco', place: 'OIL', lon: 52.5, lat: 27.0, dx: 16, dy: -10, text: 'Brent $95.44, first weekly gain in Nov.' },
  { n: 18, beat: 'eco', place: 'JAPAN', lon: 139.7, lat: 35.7, dx: 16, dy: 8, text: 'Tokyo core CPI 2.9%, a 16-month high' },
  { n: 19, beat: 'eco', place: 'S. KOREA', lon: 127.0, lat: 37.5, dx: 2, dy: -16, text: 'Asian shares climb; Seoul’s Kospi leads' },
  { n: 20, beat: 'eco', place: 'USA', lon: -95.0, lat: 39.0, dx: -6, dy: -14, text: 'Black Friday online: $9.7bn by 6:30pm ET' },
  { n: 21, beat: 'dis', place: 'USA', lon: -77.4, lat: 37.5, dx: 6, dy: 16, text: 'Virginia emergency after Thanksgiving storm' },
  { n: 22, beat: 'pol', place: 'BANGLADESH', lon: 90.4, lat: 23.8, dx: 0, dy: 16, text: 'Awami League’s 2-day shutdown begins' },
  { n: 23, beat: 'eco', place: 'INDONESIA', lon: 106.8, lat: -6.2, dx: 0, dy: 16, text: 'Prabowo at BI meeting; rupiah −9.9% in 2026' },
  { n: 24, beat: 'war', place: 'DR CONGO', lon: 29.1, lat: -0.1, dx: 18, dy: -6, text: 'Uganda to pull troops out of Lubero' },
  { n: 25, beat: 'law', place: 'AUSTRALIA', lon: 149.1, lat: -35.3, dx: 6, dy: -16, text: 'Sanctions on 2 over Iran-linked arson' },
  { n: 26, beat: 'law', place: 'AUSTRALIA', lon: 145.0, lat: -37.8, dx: -18, dy: -4, text: 'Erin Patterson seeks High Court appeal' },
  { n: 27, beat: 'pol', place: 'SPAIN', lon: -3.7, lat: 40.4, dx: -16, dy: 10, text: 'Campaign ends before Sunday snap vote' },
  { n: 28, beat: 'spt', place: 'QATAR', lon: 51.5, lat: 25.3, dx: 4, dy: 16, text: 'F1: Antonelli tops both Friday practices' },
  { n: 29, beat: 'spt', place: 'ENGLAND', lon: -1.1, lat: 52.9, dx: -16, dy: -4, text: 'Nottingham Forest 3–2 Chelsea' },
  { n: 30, beat: 'spt', place: 'NZ', lon: 172.6, lat: -43.5, dx: -26, dy: -12, text: 'Cricket: NZ 246/5 v India, day one' },
];

// Real stories rejected because they happened on another day (date check).
const LEFT_OUT = [
  ['Kuwait drone attack that killed two Italians', '26 Nov'],
  ['EU budget summit ends without a deal', '26 Nov'],
  ['US disables ship trying to breach Iran blockade', '26 Nov'],
  ['DR Congo Ebola cases pass 12,000', '26 Nov'],
  ['Cairo fuel-tanker fire kills 31', '25 Nov'],
];

// ---------- icons (64x64 viewBox, stroke = currentColor) ----------
const ICON = {
  ballot: `<rect x="10" y="30" width="44" height="26" rx="3"/><path d="M22 30 V12 h20 v18"/><path d="M27 20 l4 4 l8 -9"/><path d="M18 43 h28"/>`,
  drone: `<path d="M32 8 L56 46 L32 38 L8 46z"/><path d="M32 8 V38"/><path d="M24 54 h16"/>`,
  blast: `<path d="M32 6 l5 14 l14 -6 l-6 14 l14 5 l-14 5 l6 14 l-14 -6 l-5 14 l-5 -14 l-14 6 l6 -14 l-14 -5 l14 -5 l-6 -14 l14 6z"/>`,
  chart: `<path d="M8 8 V56 H56"/><path d="M14 46 l12 -12 l10 6 l16 -20"/><path d="M42 20 h10 v10"/>`,
  bag: `<path d="M12 22 h40 l-4 34 h-32z"/><path d="M24 22 v-6 a8 8 0 0 1 16 0 v6"/><path d="M26 46 l12 -14"/><circle cx="26" cy="34" r="2.5"/><circle cx="38" cy="45" r="2.5"/>`,
  pillars: `<path d="M8 22 L32 8 L56 22z"/><path d="M8 54 h48 M12 48 h40"/><path d="M16 27 v18 M26 27 v18 M38 27 v18 M48 27 v18"/>`,
  gavel: `<path d="M16 24 l14 -14 l10 10 l-14 14z"/><path d="M28 28 l22 22"/><path d="M8 56 h28"/>`,
  plane: `<path d="M32 6 c3 0 4 4 4 8 v12 l20 12 v6 l-20 -6 v12 l6 5 v4 l-10 -3 l-10 3 v-4 l6 -5 v-12 l-20 6 v-6 l20 -12 v-12 c0 -4 1 -8 4 -8z"/>`,
  wave: `<path d="M6 24 c6 -6 12 -6 18 0 s12 6 18 0 s12 -6 18 0"/><path d="M6 38 c6 -6 12 -6 18 0 s12 6 18 0 s12 -6 18 0"/><path d="M6 52 c6 -6 12 -6 18 0 s12 6 18 0 s12 -6 18 0"/>`,
};

// ---------- map svg ----------
const land = LAND.map((p) => `<path d="${poly(p)}"/>`).join('');
const seas = SEAS.map((p) => `<path d="${poly(p)}"/>`).join('');
const grat = [];
for (let lat = -40; lat <= 60; lat += 20) grat.push(`<line x1="0" x2="${MAP_W}" y1="${py(lat).toFixed(1)}" y2="${py(lat).toFixed(1)}"/>`);
for (let lon = -120; lon <= 180; lon += 30) grat.push(`<line y1="0" y2="${MAP_H}" x1="${px(lon).toFixed(1)}" x2="${px(lon).toFixed(1)}"/>`);
const pin = (s, r, fs) => {
  const x = px(s.lon), y = py(s.lat), c = BEAT[s.beat].c, tx = x + s.dx, ty = y + s.dy;
  return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}" stroke="${c}" stroke-width="1.6"/>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.8" fill="${c}"/>
    <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${r}" fill="${c}" stroke="#fff" stroke-width="1.6"/>
    <text x="${tx.toFixed(1)}" y="${(ty + fs * 0.36).toFixed(1)}" text-anchor="middle" font-size="${fs}" class="pinn">${s.n}</text>`;
};
const pins = BRIEFS.map((s) => pin(s, 7.5, 10)).join('') + LEADS.map((s) => pin(s, 10.5, 14)).join('');
const map = `<svg width="${MAP_W}" height="${MAP_H}" viewBox="0 0 ${MAP_W} ${MAP_H}">
  <rect width="${MAP_W}" height="${MAP_H}" fill="#dfe8ee"/>
  <g stroke="#cbd7df" stroke-width="1">${grat.join('')}</g>
  <g fill="#cfc6b0" stroke="#b1a78e" stroke-width="0.8" stroke-linejoin="round">${land}</g>
  <g fill="#dfe8ee">${seas}</g>
  ${pins}
</svg>`;

// ---------- lead cards and brief list ----------
const leads = LEADS.map((s) => {
  const b = BEAT[s.beat];
  return `<div class="card" style="--c:${b.c}">
    <div class="side"><div class="num">${s.n}</div>
      <svg class="ico" viewBox="0 0 64 64" fill="none" stroke="${b.c}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">${ICON[s.icon]}</svg></div>
    <div class="txt"><div class="kick">${s.place}<span>&nbsp;·&nbsp;${b.name}</span><em class="t-${s.tag}">${s.tag}</em></div>
      <div class="head">${s.head}</div><div class="fact">${s.fact}</div></div>
  </div>`;
}).join('');
const briefs = BRIEFS.map((s) => {
  const b = BEAT[s.beat];
  return `<li style="--c:${b.c}"><b>${s.n}</b><span class="pl">${s.place}</span><span class="tx">${s.text}</span></li>`;
}).join('');
const leftOut = LEFT_OUT.map(([t, d]) => `<li><span>${t}</span><s>${d}</s></li>`).join('');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1024px;height:1024px;background:#f7f3ea;color:#16181c;font-family:'Inter',sans-serif;overflow:hidden;position:relative}
.top{padding:12px 20px 0 20px}
.mast{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #16181c;padding-bottom:6px}
.mast h1{font-family:'Playfair Display',serif;font-weight:900;font-size:44px;line-height:0.95;letter-spacing:-0.5px}
.mast .tag{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:18px;letter-spacing:1.4px;color:#5a5f66;text-align:right;line-height:1.1}
.date{display:flex;justify-content:space-between;align-items:center;background:#16181c;color:#fff;margin-top:6px;padding:3px 14px}
.date b{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:40px;letter-spacing:2px;line-height:1.1}
.date i{font-style:normal;font-family:'Barlow Condensed',sans-serif;font-weight:600;font-size:18px;letter-spacing:1px;color:#d9d4c7;text-align:right;line-height:1.1}
.check{margin:5px 20px 0 20px;background:#fff6d6;border:1.5px solid #d9b94a;padding:3px 10px;font-family:'Barlow Condensed',sans-serif;font-size:16px;letter-spacing:0.3px;color:#3a3320;white-space:nowrap}
.check b{font-weight:800;color:#7a5a00;letter-spacing:1px;margin-right:6px}
.map{margin:6px 20px 0 20px;border:1.5px solid #16181c;line-height:0}
.pinn{font-family:'Barlow Condensed',sans-serif;font-weight:800;fill:#fff}
.body{display:flex;gap:12px;margin:8px 20px 0 20px}
.leads{width:624px;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:113px;gap:7px 8px}
.card{display:flex;background:#fff;border:1.2px solid #d6cfbf;border-top:4px solid var(--c)}
.side{width:46px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:7px;gap:6px;border-right:1px solid #eee7d9}
.num{width:26px;height:26px;border-radius:50%;background:var(--c);color:#fff;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:17px;display:flex;align-items:center;justify-content:center}
.ico{width:32px;height:32px}
.txt{flex:1;padding:5px 8px 5px 9px;display:flex;flex-direction:column;min-width:0}
.kick{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:13.5px;letter-spacing:1px;color:var(--c);display:flex;align-items:center;white-space:nowrap}
.kick span{color:#8a8f96;font-weight:600}
.kick em{font-style:normal;margin-left:auto;font-size:11.5px;font-weight:800;letter-spacing:1px;padding:0 5px;border-radius:3px;line-height:16px}
.t-OFFICIAL{background:#16181c;color:#fff}.t-REPORTED{background:#e4ded0;color:#33373d}
.t-CLAIM{background:#fff;color:#a3201c;border:1.3px solid #a3201c}.t-ONGOING{background:#b0480e;color:#fff}
.head{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:23px;line-height:1.0;margin-top:2px;letter-spacing:-0.2px}
.fact{font-size:12.3px;line-height:1.25;color:#33373d;margin-top:auto}
.side2{flex:1;display:flex;flex-direction:column;min-width:0}
.lh{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:15px;letter-spacing:1.5px;border-bottom:2px solid #16181c;padding-bottom:1px}
ol{list-style:none}
ol li{display:flex;align-items:baseline;gap:5px;border-bottom:1px solid #e2dbcb;height:23.4px;align-items:center;font-family:'Barlow Condensed',sans-serif;white-space:nowrap;overflow:hidden}
ol li b{flex:none;width:21px;height:17px;border-radius:9px;background:var(--c);color:#fff;font-weight:800;font-size:12.5px;display:flex;align-items:center;justify-content:center}
ol li .pl{flex:none;font-weight:700;font-size:12px;letter-spacing:0.5px;color:var(--c);width:64px}
ol li .tx{font-size:14.6px;font-weight:500;color:#1e2126;overflow:hidden}
.out{margin-top:7px;border:1.5px dashed #8a8f96;padding:4px 8px 3px 8px;background:#f1ece0}
.out h3{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:13.5px;letter-spacing:1px;color:#5a5f66}
.out ul{list-style:none}
.out li{display:flex;justify-content:space-between;font-family:'Barlow Condensed',sans-serif;font-size:14px;color:#5a5f66;line-height:17px}
.out li span{text-decoration:line-through;text-decoration-color:#a3201c80}
.out li s{text-decoration:none;font-weight:700;color:#a3201c}
.foot{position:absolute;left:20px;right:20px;bottom:7px;border-top:1.5px solid #16181c;padding-top:4px;display:flex;justify-content:space-between;font-family:'Barlow Condensed',sans-serif;font-size:13px;letter-spacing:0.4px;color:#5a5f66}
.leg{display:flex;gap:10px}.leg em{font-style:normal;font-weight:700}
</style></head><body>
<div class="top">
  <div class="mast"><h1>The World Today</h1><div class="tag">30 STORIES · 9 REGIONS · 6 BEATS<br>ONE DAY, TWO SOURCES EACH</div></div>
  <div class="date"><b>FRIDAY, 27 NOVEMBER 2026</b><i>WORLD NEWS OF THE DAY<br>ALL TIME ZONES</i></div>
</div>
<div class="check"><b>DATE CHECK</b>Every story here happened, or was first reported, on Friday 27 Nov 2026 (any time zone), confirmed by 2 outlets dated that day.</div>
<div class="map">${map}</div>
<div class="body">
  <div class="leads">${leads}</div>
  <div class="side2">
    <div class="lh">ALSO ON FRIDAY</div>
    <ol>${briefs}</ol>
    <div class="out"><h3>LEFT OUT — REAL, BUT NOT 27 NOV</h3><ul>${leftOut}</ul></div>
  </div>
</div>
<div class="foot"><div class="leg">${Object.values(BEAT).map((b) => `<em style="color:${b.c}">■ ${b.name}</em>`).join('')}</div>
<div>Sources incl. Reuters · AP · AFP · Al Jazeera · Ukrinform · ZDF · Africanews</div></div>
</body></html>`;

writeFileSync(new URL('./page.html', import.meta.url), html);
console.log('wrote build/page.html');
