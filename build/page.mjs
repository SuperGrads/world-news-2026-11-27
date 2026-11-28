// Builds the v6 front page for Friday 27 November 2026 and writes build/page.html.
// Rendered natively at 1024x1024 by headless Chrome (build/render.sh), saved as lossless PNG, copied by main.ts.
// Every story happened, or was first reported, on 27 Nov 2026 in its own local time; see build/sources.md.
import { writeFileSync } from 'node:fs';

// ---------- palette (v3's warm paper and category colours) ----------
const INK = '#16181c', PAPER = '#f7f3ea';
const CAT = {
  war: { name: 'CONFLICT', c: '#a3201c' },
  pol: { name: 'POLITICS', c: '#1f4e8c' },
  eco: { name: 'ECONOMY', c: '#1d6b45' },
  nrg: { name: 'ENERGY', c: '#8a5a00' },
  dis: { name: 'DISASTER', c: '#b0480e' },
  hlt: { name: 'HEALTH', c: '#6b3fa0' },
  spt: { name: 'SPORT', c: '#0f7c8a' },
};

// ---------- drawn scenes: 240 x 110 viewBox, subject + one key figure from sources.md ----------
// Key content stays inside x 25-215, y 26-84 so every crop keeps it.
const fig = (x, y, big, small, col = INK) => `<g><rect x="${x}" y="${y}" width="${Math.max(big.length * 15 + 22, small.length * 7 + 20)}" height="47" rx="5" fill="${col}"/>
  <text x="${x + 11}" y="${y + 27}" class="fb">${big}</text><text x="${x + 10}" y="${y + 42}" class="fs">${small}</text></g>`;
const SCENE = {
  china: `<rect width="240" height="110" fill="#fbe9e4"/>
    <g stroke="#e6cfc7"><path d="M20 84 H220 M20 64 H220 M20 44 H220"/></g>
    <g stroke="#b3261e" stroke-width="2"><path d="M112 70 V86 M132 62 V80 M152 54 V72 M172 44 V64 M192 34 V54 M212 26 V44"/></g>
    <g fill="#d93025"><rect x="107" y="72" width="10" height="12"/><rect x="127" y="64" width="10" height="13"/><rect x="147" y="56" width="10" height="13"/><rect x="167" y="46" width="10" height="15"/><rect x="187" y="36" width="10" height="15"/><rect x="207" y="28" width="10" height="13"/></g>
    ${fig(26, 30, '+3.7%', 'SHANGHAI INDEX', '#a3201c')}`,
  drones: `<rect width="240" height="110" fill="#1b2638"/>
    <path d="M0 110 V86 h18 v-10 h14 v12 h16 v-22 h12 v22 h18 v-12 h14 v16 h20 v-26 h12 v26 h22 v-14 h14 v18 h16 v-10 h14 v-16 h12 v20 h20 v-12 h16 v22z" fill="#0e1520"/>
    <g fill="#d4dbe6">${[[120, 30], [146, 22], [170, 34], [196, 26], [132, 48], [160, 52], [188, 46], [212, 40], [106, 42]].map(([x, y]) => `<path d="M${x} ${y} l12 -5 l-3 5 l3 5z"/>`).join('')}</g>
    <circle cx="150" cy="80" r="8" fill="#f08a24"/><circle cx="150" cy="80" r="4" fill="#ffe08a"/>
    ${fig(26, 30, '155', 'DRONES OVERNIGHT', '#a3201c')}`,
  france: `<rect width="240" height="110" fill="#e9eef4"/>
    <path d="M168 86 L182 30 L186 20 L190 30 L204 86 h-9 l-9 -20 l-9 20z" fill="#3b4250"/><path d="M176 56 h20 M173 70 h26" stroke="#3b4250" stroke-width="3"/>
    <path d="M104 60 H160" stroke="#8a919b" stroke-width="1.5"/>
    <rect x="108" y="52" width="12" height="8" fill="#6f8aa8"/><rect x="126" y="60" width="12" height="3" fill="#a3201c"/><rect x="144" y="60" width="12" height="16" fill="#a3201c"/>
    <text x="108" y="90" class="ax">Q1</text><text x="126" y="90" class="ax">Q2</text><text x="144" y="90" class="ax">Q3</text>
    ${fig(26, 30, '−0.2%', 'Q3 GDP, REVISED', '#a3201c')}`,
  nz: `<rect width="240" height="110" fill="#e3ebf3"/>
    <path d="M120 24 V80" stroke="#1f4e8c" stroke-width="5"/><path d="M98 84 h44" stroke="#1f4e8c" stroke-width="6"/><circle cx="120" cy="24" r="6" fill="#1f4e8c"/>
    <path d="M52 30 H188" stroke="#1f4e8c" stroke-width="5" stroke-linecap="round"/>
    <path d="M52 30 L36 56 M52 30 L68 56 M188 30 L172 56 M188 30 L204 56" stroke="#1f4e8c" stroke-width="1.8"/>
    <path d="M28 56 h48 a24 14 0 0 1 -48 0z M164 56 h48 a24 14 0 0 1 -48 0z" fill="#1f4e8c"/>
    <text x="52" y="76" text-anchor="middle" class="fb">65</text><text x="188" y="76" text-anchor="middle" class="fb">65</text>
    <text x="120" y="96" text-anchor="middle" class="ax">SEATS EACH SIDE</text>`,
  wallst: `<rect width="240" height="110" fill="#e4efe8"/>
    <path d="M118 40 L166 26 L214 40z" fill="#3b4250"/><rect x="118" y="80" width="96" height="6" fill="#3b4250"/>
    <g fill="#6f747b"><rect x="124" y="42" width="9" height="38"/><rect x="142" y="42" width="9" height="38"/><rect x="160" y="42" width="9" height="38"/><rect x="178" y="42" width="9" height="38"/><rect x="196" y="42" width="9" height="38"/></g>
    <path d="M98 84 L106 74 L112 78 L118 66" stroke="#1d6b45" stroke-width="4" fill="none" stroke-linejoin="round"/>
    ${fig(26, 30, '+592', 'DOW POINTS', '#1d6b45')}`,
  germany: `<rect width="240" height="110" fill="#eceff2"/>
    <rect x="120" y="56" width="96" height="30" fill="#8a8f96"/><path d="M116 56 h104 l-6 -6 h-92z" fill="#6f747b"/>
    <path d="M148 50 a20 15 0 0 1 40 0z" fill="#c4d6e0" stroke="#55606a" stroke-width="2"/>
    <g fill="#eceff2"><rect x="128" y="62" width="6" height="18"/><rect x="142" y="62" width="6" height="18"/><rect x="188" y="62" width="6" height="18"/><rect x="202" y="62" width="6" height="18"/></g>
    ${fig(26, 30, '€556bn', '2027 SPENDING', '#1f4e8c')}`,
  taiwan: `<rect width="240" height="110" fill="#dbe8f1"/><path d="M0 70 H240 V110 H0z" fill="#86aecb"/>
    <path d="M150 74 c12 -8 34 -10 52 -2 c8 4 6 14 -8 18 c-18 4 -38 2 -44 -6z" fill="#8bb174"/>
    <path d="M128 40 V110" stroke="#fff" stroke-width="2" stroke-dasharray="6 4"/>
    <g fill="#3b4250"><path d="M100 32 l22 -2 l5 -5 l3 0 l-3 6 l12 -1 l3 -3 l2 0 l-2 5 l-2 2 l-38 2z"/><path d="M140 50 l20 -2 l5 -5 l2 0 l-2 6 l10 -1 l3 -3 l2 0 l-2 5 l-2 2 l-34 2z"/><path d="M176 34 l18 -1 l4 -5 l2 0 l-2 5 l9 -1 l3 -3 l2 0 l-2 5 l-2 1 l-30 2z"/></g>
    ${fig(26, 30, '30', 'PLA AIRCRAFT', '#a3201c')}`,
  gaza: `<rect width="240" height="110" fill="#ece1d2"/>
    <circle cx="170" cy="34" r="14" fill="#a39b91" opacity="0.8"/><circle cx="188" cy="26" r="10" fill="#bab3aa" opacity="0.8"/>
    <path d="M112 90 V50 l10 -8 l8 10 l6 -12 l10 14 v36z" fill="#6f655a"/><path d="M152 90 V56 l14 -6 l6 10 l12 -6 v36z" fill="#857a6d"/><path d="M190 90 V46 h22 l-6 10 l6 8 v26z" fill="#6f655a"/>
    <g fill="#ece1d2"><rect x="118" y="60" width="6" height="7"/><rect x="160" y="66" width="6" height="7"/><rect x="196" y="56" width="6" height="7"/></g>
    ${fig(26, 30, '4', 'KILLED ELSEWHERE', '#a3201c')}`,
  ecuador: `<rect width="240" height="110" fill="#d3dbe1"/>
    <g stroke="#8094a3" stroke-width="1.5"><path d="M130 16 l-6 14 M160 12 l-6 14 M190 16 l-6 14 M214 12 l-6 14"/></g>
    <path d="M124 70 V52 l18 -12 l18 12 v18z" fill="#8a6f55"/><path d="M172 70 V50 l20 -12 l20 12 v20z" fill="#a18363"/>
    <path d="M0 68 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V110 H0z" fill="#4e7a96"/>
    ${fig(26, 30, '42', 'RIVERS OVERFLOWED', '#b0480e')}`,
  brent: `<rect width="240" height="110" fill="#f4ecdb"/>
    <g fill="#8a5a00" stroke="#5c3c00" stroke-width="1.5"><rect x="140" y="34" width="32" height="50" rx="4"/><rect x="178" y="34" width="32" height="50" rx="4"/></g>
    <path d="M140 50 h32 M140 68 h32 M178 50 h32 M178 68 h32" stroke="#5c3c00" stroke-width="1.5"/>
    <path d="M120 84 h100" stroke="#5c3c00" stroke-width="2"/>
    ${fig(26, 30, '$95.44', 'BRENT PER BARREL', '#8a5a00')}`,
  tokyo: `<rect width="240" height="110" fill="#eef0e6"/>
    <path d="M176 88 L186 34 L190 22 L194 34 L204 88 h-7 l-7 -26 l-7 26z" fill="#c0392b"/><path d="M180 58 h20 M182 46 h16" stroke="#c0392b" stroke-width="3"/>
    <rect x="136" y="30" width="10" height="50" rx="5" fill="#fff" stroke="#3b4250" stroke-width="2"/><rect x="139" y="50" width="4" height="28" fill="#c0392b"/><circle cx="141" cy="82" r="8" fill="#c0392b"/>
    ${fig(26, 30, '2.9%', 'TOKYO CORE CPI', '#1d6b45')}`,
};

// ---------- picture + figure cards (3 large, 8 medium) ----------
const LARGE = [
  { n: 1, c: 'eco', tag: 'REPORTED', place: 'CHINA · MARKETS', time: '15:00 Beijing / 07:00 UTC', scene: 'china',
    head: 'Beijing moves to steady markets; stocks jump', deck: 'State funds told to support shares; Shanghai closes 3.7% up.', src: 'Caixin · Reuters' },
  { n: 2, c: 'war', tag: 'REPORTED', place: 'UKRAINE · WAR', time: 'overnight / ≈01:00 UTC', scene: 'drones',
    head: 'Russia fires 155 drones at Ukraine', deck: 'Air Force: 110 downed; hits at 27 sites.', src: 'Kyiv Post · Khanlist' },
  { n: 3, c: 'eco', tag: 'OFFICIAL', place: 'FRANCE · ECONOMY', time: '12:24 Paris / 11:24 UTC', scene: 'france',
    head: 'France confirmed in technical recession', deck: 'INSEE revises Q3 GDP to −0.2%.', src: 'Reuters · INSEE' },
];
const MEDIUM = [
  { n: 4, c: 'pol', tag: 'OFFICIAL', place: 'NEW ZEALAND', time: '14:00 NZDT / 01:00 UTC', scene: 'nz',
    head: 'Final count hangs parliament', deck: 'Luxon’s coalition loses its majority.', src: 'PMN · PiQ' },
  { n: 5, c: 'eco', tag: 'REPORTED', place: 'USA · MARKETS', time: '13:00 ET / 18:00 UTC', scene: 'wallst',
    head: 'Wall St’s best week in over a year', deck: 'Dow closes at 50,774.94.', src: 'AP · Yahoo Finance' },
  { n: 6, c: 'pol', tag: 'OFFICIAL', place: 'GERMANY', time: '16:41 Berlin / 15:41 UTC', scene: 'germany',
    head: 'Bundestag passes record budget', deck: 'Approved 316 votes to 260.', src: 'dpa · ZDF' },
  { n: 7, c: 'war', tag: 'REPORTED', place: 'TAIWAN', time: '22:30 Taipei / 14:30 UTC', scene: 'taiwan',
    head: 'China flies 30 warplanes at Taiwan', deck: '26 crossed the median line.', src: 'Reuters · The Standard' },
  { n: 8, c: 'war', tag: 'CLAIM', place: 'GAZA', time: 'dawn / ≈03:00 UTC', scene: 'gaza',
    head: 'Hamas: chief’s son survives strike', deck: 'Israeli attacks kill 4 elsewhere.', src: 'Al Jazeera · Reuters' },
  { n: 9, c: 'dis', tag: 'ONGOING', place: 'ECUADOR', time: '19:00 Quito / 00:00 UTC', scene: 'ecuador',
    head: 'Deadly floods swamp Ecuador', deck: 'Rivers burst banks in 7 provinces.', src: 'El Universo · Al Jazeera' },
  { n: 10, c: 'nrg', tag: 'REPORTED', place: 'OIL', time: 'settlement / 20:12 UTC', scene: 'brent',
    head: 'Brent’s first weekly gain of Nov.', deck: '−1.2% on the day, ~+3% on the week.', src: 'Reuters · IBTimes' },
  { n: 11, c: 'eco', tag: 'OFFICIAL', place: 'JAPAN', time: '08:30 Tokyo / 23:30 UTC 26th', scene: 'tokyo',
    head: 'Tokyo inflation at 16-month high', deck: 'Core CPI up from 2.6% in October.', src: 'InvestingLive · ActionForex' },
];

// ---------- "More from Friday": one line each, region tag + fact with its number ----------
const MORE = [
  ['IRAN', 'war', 'Guards claim a tanker hit mines in Hormuz'],
  ['US · IRAN', 'war', 'Blockade: 6th ship disabled, 158 turned back'],
  ['KUWAIT', 'pol', 'Iran envoy summoned over 2 Italians’ deaths'],
  ['OPEC', 'nrg', 'Reuters: US pushed Venezuela, Iraq on OPEC'],
  ['IRAQ', 'pol', 'Trump backs PM al-Zaidi’s oil crackdown'],
  ['LEBANON', 'war', 'Israeli strikes, demolitions in 5 towns'],
  ['YEMEN', 'war', 'Houthis say a Saudi strike killed 11 in Taiz'],
  ['ISRAEL', 'pol', 'Eisenkot: Likud stalls talks, 8 days left'],
  ['UKRAINE', 'war', 'Strike on a Nizhyn plant kills 3, injures 7'],
  ['UKRAINE', 'pol', 'Kyiv offers Russia a Black Sea grain truce'],
  ['RUSSIA', 'war', 'Kyiv claims a hit on a Tula missile-fuel plant'],
  ['RUSSIA', 'war', 'Putin commissions nuclear submarine Perm'],
  ['FRANCE', 'eco', 'S&P cuts France’s A+ outlook to negative'],
  ['EUROPE', 'eco', 'STOXX 600 closes up about 1%, at 643.8'],
  ['ENGLAND', 'spt', 'Premier League: Nottingham Forest 3–2 Chelsea'],
  ['USA', 'eco', '10-year Treasury yield rises to 4.94%'],
  ['USA', 'eco', 'Black Friday online sales $9.7bn by 6:30 p.m. ET'],
  ['USA', 'war', 'Reuters: hackers breached Air Force Cloud One'],
  ['USA', 'dis', 'Virginia emergency after Thanksgiving storm'],
  ['CANADA', 'pol', 'Top court upholds Quebec’s symbols ban'],
  ['MEXICO', 'pol', 'Formal complaint to US over DEA tip lines'],
  ['VENEZUELA', 'hlt', 'WHO chief’s first visit; meets Delcy Rodríguez'],
  ['DR CONGO', 'hlt', 'WHO keeps Ebola emergency; 12,000+ cases'],
  ['DR CONGO', 'war', 'Uganda to pull its troops out of Lubero'],
  ['SUDAN', 'war', 'RSF attacks kill 14 in Darfur and Kordofan'],
  ['BURUNDI', 'pol', 'Rwasa barred; 7 of 10 candidates cleared'],
  ['CHINA', 'eco', 'Industrial profits up 20.1% in October'],
  ['INDONESIA', 'eco', 'Rupiah −9.87% in 2026 as Prabowo meets BI'],
  ['BANGLADESH', 'pol', 'Banned Awami League’s 2-day shutdown begins'],
  ['AUSTRALIA', 'nrg', 'Parliament passes national gas reservation law'],
];
MORE.forEach((m, i) => m.unshift(12 + i));

const LEDGER = [['155', 'drones at Ukraine'], ['+3.7%', 'Shanghai close'], ['−0.2%', 'France Q3 GDP'],
  ['65–65', 'NZ parliament'], ['$95.44', 'Brent, barrel'], ['12,000+', 'Ebola cases']];
const KEY = [['23:30 (26th)', 'Tokyo CPI'], ['01:00', 'NZ final count'], ['07:00', 'Shanghai close'],
  ['11:24', 'France recession'], ['15:41', 'Bundestag vote'], ['18:00', 'Wall St close']];
const REGIONS = [['EUROPE', 10], ['MIDDLE EAST', 8], ['AMERICAS', 10], ['ASIA', 6], ['AFRICA', 4], ['OCEANIA', 2], ['GLOBAL', 1]];
const NSTORY = LARGE.length + MEDIUM.length + MORE.length;

// ---------- markup ----------
const tag = (t) => `<i class="tg tg-${t}">${t}</i>`;
const svg = (k, w, h, vb = '0 0 240 110') => `<svg width="${w}" height="${h}" viewBox="${vb}" preserveAspectRatio="xMidYMid slice">${SCENE[k]}</svg>`;
const [L1, L2, L3] = LARGE;
const lead = `<div class="L1" style="--c:${CAT[L1.c].c}"><div class="pic">${svg(L1.scene, 464, 92, '0 26 240 52')}</div>
  <div class="meta"><b>${L1.n}</b><span>${L1.place}</span>${tag(L1.tag)}<em>${L1.time}</em></div>
  <h2>${L1.head}</h2><p>${L1.deck}</p><div class="src">Sources: ${L1.src}</div></div>`;
const side = [L2, L3].map((s) => `<div class="L2" style="--c:${CAT[s.c].c}"><div class="pic">${svg(s.scene, 176, 105)}</div>
  <div class="tx"><div class="meta"><b>${s.n}</b><span>${s.place}</span>${tag(s.tag)}</div>
  <h2>${s.head}</h2><p>${s.deck}</p><div class="src">${s.time} · ${s.src}</div></div></div>`).join('');
const mids = MEDIUM.map((s) => `<div class="M" style="--c:${CAT[s.c].c}"><div class="pic">${svg(s.scene, 233, 84)}<b class="n">${s.n}</b>${tag(s.tag)}</div>
  <div class="tx"><div class="pl">${s.place}</div><h3>${s.head}</h3><p>${s.deck}</p><div class="src">${s.time.split(' / ')[1]} · ${s.src}</div></div></div>`).join('');
const more = MORE.map(([n, place, c, text]) => `<div class="li" style="--c:${CAT[c].c}"><b>${n}</b><span class="rg">${place}</span><span class="t">${text}</span></div>`);
const col = (a, b) => `<div>${more.slice(a, b).join('')}</div>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1024px;height:1024px;background:${PAPER};color:${INK};font-family:'Inter',sans-serif;overflow:hidden;position:relative}
.top{position:absolute;left:24px;top:10px;width:976px;height:16px;display:flex;justify-content:space-between;font-family:'Barlow Condensed',sans-serif;font-size:14px;line-height:16px;font-weight:700;letter-spacing:0.6px}
.top b{font-weight:800;letter-spacing:1.4px}.top span{color:#2b2e33}
.date{position:absolute;left:20px;top:26px;width:984px;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:96px;line-height:84px;letter-spacing:0.5px;white-space:nowrap;text-align:center}
.date em{font-style:normal;color:#a3201c}
.big3{position:absolute;left:24px;top:114px;width:976px;height:22px;font-family:'Barlow Condensed',sans-serif;font-size:17px;line-height:20px;font-weight:700;white-space:nowrap;text-align:center;border-top:3px solid ${INK}}
.big3 b{font-weight:800;color:#a3201c;letter-spacing:1px}
.ledger{position:absolute;left:24px;top:142px;width:976px;height:44px;display:flex;align-items:center;background:${INK};color:#fff}
.ledger .h{width:92px;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:15px;letter-spacing:1.5px;line-height:16px;padding-left:12px}
.cell{flex:1;display:flex;align-items:baseline;gap:6px;border-left:1px solid #4a4d52;padding-left:10px;height:30px}
.cell b{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:27px;line-height:30px;color:#ffd166}
.cell span{font-family:'Barlow Condensed',sans-serif;font-weight:600;font-size:12px;line-height:14px;color:#f1ece0;white-space:nowrap}
.keys{position:absolute;left:24px;top:192px;width:976px;height:22px;display:flex;align-items:center;border-bottom:1px solid ${INK}}
.keys .h{width:110px;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:13px;letter-spacing:1px;line-height:16px}
.k{flex:1;font-family:'Barlow Condensed',sans-serif;font-size:14px;line-height:16px;white-space:nowrap}
.k b{color:#a3201c;font-weight:800;margin-right:5px}.k span{font-weight:600}
.L1{position:absolute;left:24px;top:222px;width:470px;height:224px;background:#fff;border:1px solid #d6cfbf;border-left:6px solid var(--c);overflow:hidden}
.pic{line-height:0;overflow:hidden;position:relative}
.L1 .pic{height:92px}
.meta{display:flex;align-items:center;gap:6px;font-family:'Barlow Condensed',sans-serif;line-height:16px;white-space:nowrap}
.L1 .meta{padding:5px 10px 0 10px}
.meta b{width:22px;height:22px;border-radius:11px;background:var(--c);color:#fff;font-weight:800;font-size:14px;line-height:22px;text-align:center;flex:none}
.meta span{font-weight:800;font-size:14px;letter-spacing:1px;color:var(--c)}
.meta em{margin-left:auto;font-style:normal;font-weight:600;font-size:13px;color:#2b2e33}
.tg{font-style:normal;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:11px;letter-spacing:1px;line-height:15px;padding:0 5px;border-radius:2px}
.tg-OFFICIAL{background:${INK};color:#fff}.tg-REPORTED{background:#fff;color:${INK};border:1px solid ${INK}}.tg-CLAIM{background:#fff;color:#a3201c;border:1.5px solid #a3201c}.tg-ONGOING{background:#b0480e;color:#fff}
.L1 h2{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:29px;line-height:29px;padding:3px 10px 0 10px}
.L1 p{font-size:13px;line-height:17px;font-weight:500;padding:2px 10px 0 10px;color:#1f2226;white-space:nowrap;overflow:hidden}
.src{font-family:'Barlow Condensed',sans-serif;font-weight:600;font-size:12px;line-height:14px;color:#2b2e33}
.L1 .src{position:absolute;left:10px;bottom:6px}
.side{position:absolute;left:506px;top:222px;width:494px;display:flex;flex-direction:column;gap:10px}
.L2{height:107px;background:#fff;border:1px solid #d6cfbf;border-left:6px solid var(--c);display:flex;overflow:hidden}
.L2 .pic{width:176px;height:105px;flex:none}
.L2 .tx{flex:1;padding:4px 10px 4px 10px;display:flex;flex-direction:column;min-width:0}
.L2 h2{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:22px;line-height:22px;margin-top:2px}
.L2 p{font-size:12.5px;line-height:16px;font-weight:500;margin-top:1px;color:#1f2226;white-space:nowrap;overflow:hidden}
.L2 .src{margin-top:auto}
.grid{position:absolute;left:24px;top:456px;width:976px;display:grid;grid-template-columns:235px 235px 235px 235px;gap:10px 12px}
.M{height:164px;background:#fff;border:1px solid #d6cfbf;border-bottom:5px solid var(--c);display:flex;flex-direction:column;overflow:hidden}
.M .pic{height:84px}
.M .n{position:absolute;left:5px;top:5px;width:22px;height:22px;border-radius:11px;background:var(--c);color:#fff;border:2px solid #fff;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:13px;line-height:18px;text-align:center}
.M .tg{position:absolute;right:5px;top:5px}
.M .tx{padding:3px 8px 3px 8px;display:flex;flex-direction:column;flex:1}
.M .pl{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:12px;letter-spacing:1px;line-height:14px;color:var(--c)}
.M h3{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:19px;line-height:20px}
.M p{font-size:12px;line-height:15px;font-weight:500;color:#1f2226;white-space:nowrap;overflow:hidden}
.M .src{margin-top:auto;font-size:11px;line-height:13px}
.mh{position:absolute;left:24px;top:812px;width:976px;height:22px;display:flex;align-items:center;gap:6px;border-top:3px solid ${INK}}
.mh h4{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:16px;letter-spacing:1.2px;line-height:18px;margin-right:auto}
.chip{font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:700;line-height:15px;padding:0 6px;border:1px solid ${INK};border-radius:8px;background:#fff}
.chip b{color:#a3201c}
.more{position:absolute;left:24px;top:836px;width:976px;display:grid;grid-template-columns:318px 318px 318px;gap:0 11px}
.li{display:flex;align-items:center;gap:5px;height:16.5px;border-bottom:1px solid #e0d8c8;white-space:nowrap;overflow:hidden}
.li b{flex:none;width:21px;height:14px;border-radius:7px;background:var(--c);color:#fff;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:11px;line-height:14px;text-align:center}
.li .rg{flex:none;width:66px;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:11px;letter-spacing:0.4px;color:var(--c)}
.li .t{font-family:'Barlow Condensed',sans-serif;font-weight:600;font-size:13px;color:${INK};overflow:hidden}
.fb{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:27px;fill:#fff}
.fs{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:12px;letter-spacing:0.3px;fill:#fff}
.ax{font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:12px;fill:#3b4250}
</style></head><body>
<div class="top"><b>THE WORLD TODAY</b><span>DATE CHECK · each of the ${NSTORY} stories happened, or was first reported, on 27 Nov in its own local time · two outlets each</span></div>
<div class="date">FRIDAY <em>27 NOVEMBER</em> 2026</div>
<div class="big3"><b>BIGGEST:</b> Beijing moves to steady markets · Russia fires 155 drones at Ukraine · France confirmed in recession</div>
<div class="ledger"><div class="h">THE<br>LEDGER</div>${LEDGER.map(([v, k]) => `<div class="cell"><b>${v}</b><span>${k}</span></div>`).join('')}</div>
<div class="keys"><div class="h">KEY TIMES, UTC</div>${KEY.map(([t, l]) => `<div class="k"><b>${t}</b><span>${l}</span></div>`).join('')}</div>
${lead}
<div class="side">${side}</div>
<div class="grid">${mids}</div>
<div class="mh"><h4>MORE FROM FRIDAY</h4>${REGIONS.map(([r, n]) => `<span class="chip">${r} <b>${n}</b></span>`).join('')}</div>
<div class="more">${col(0, 10)}${col(10, 20)}${col(20, 30)}</div>
</body></html>`;

writeFileSync(new URL('./page.html', import.meta.url), html);
console.log('wrote build/page.html', NSTORY, 'stories');
