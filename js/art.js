/* Hand-built SVG illustrations. Each returns a markup string. */
(function () {
  const rng = seed => { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; };
  const INK = '#121316', RED = '#e4002b', BLUE = '#1846d1', CARD = '#efe4c4';

  /* top-down person */
  const topP = (x, y, c, cls = '', r = 1) =>
    `<g class="tp ${cls}" transform="translate(${x} ${y}) scale(${r})"><ellipse cx="0" cy="3" rx="14" ry="9" fill="${c}"/><circle cx="0" cy="0" r="7.5" fill="#f3d2b5" stroke="${c}" stroke-width="3"/></g>`;
  /* side-view person */
  const sideP = (x, y, s, c, cls = '') =>
    `<g class="${cls}" transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-34" r="9" fill="${c}"/><path d="M-11 -20 Q0 -26 11 -20 L13 6 Q0 10 -13 6Z" fill="${c}"/><rect x="-10" y="4" width="8" height="20" rx="3.5" fill="${c}"/><rect x="2" y="4" width="8" height="20" rx="3.5" fill="${c}"/></g>`;

  const carTop = (id, col = BLUE, passenger = false) =>
    `<g id="${id}"><rect x="-58" y="-27" width="116" height="54" rx="15" fill="${col}"/><rect x="-58" y="-27" width="116" height="10" rx="5" fill="#fff" opacity=".12"/>
     <rect x="14" y="-21" width="20" height="42" rx="6" fill="#bcd0ff"/><rect x="-42" y="-19" width="14" height="38" rx="5" fill="#bcd0ff" opacity=".8"/>
     <rect x="52" y="-22" width="7" height="10" rx="2" fill="#ffe27a"/><rect x="52" y="12" width="7" height="10" rx="2" fill="#ffe27a"/>
     ${passenger ? `<circle cx="-6" cy="-9" r="8" fill="#f3d2b5" stroke="${INK}" stroke-width="3"/>` : ''}</g>`;

  function roadBase(W, H) {
    let s = `<rect width="${W}" height="${H}" fill="#dcd9d1"/>`;
    s += `<rect y="84" width="${W}" height="192" fill="#2f3237"/>`;
    s += `<rect y="80" width="${W}" height="5" fill="#a9a59a"/><rect y="275" width="${W}" height="5" fill="#a9a59a"/>`;
    for (let x = 10; x < W; x += 64) s += `<rect x="${x}" y="178" width="34" height="5" rx="2" fill="#e9e6dc" opacity=".8"/>`;
    // sidewalk slabs
    for (let x = 0; x < W; x += 90) s += `<rect x="${x}" y="0" width="1.5" height="80" fill="#c9c5bb"/><rect x="${x + 45}" y="280" width="1.5" height="80" fill="#c9c5bb"/>`;
    return s;
  }

  const ART = {};

  ART.road = function (variant) {
    const W = 900, H = 360;
    let s = `<svg class="scn" viewBox="0 0 ${W} ${H}" role="img" aria-label="Top-down road: a car with failed brakes approaches a crossing">`;
    s += roadBase(W, H);
    for (let y = 92; y < 270; y += 22) s += `<rect x="600" y="${y}" width="92" height="12" fill="#ecebe4"/>`;
    const five = [[622, 198], [664, 214], [636, 236], [674, 252], [612, 258]];
    const cols = ['#121316', '#c25e00', '#0f8a4f', '#7a3fd1', '#a3001f'];
    s += `<g id="five">${five.map((p, i) => topP(p[0], p[1], cols[i], 'v5')).join('')}</g>`;
    if (variant === 'wall') {
      s += `<rect x="340" y="40" width="420" height="34" rx="4" fill="#8c8a84"/><rect x="340" y="40" width="420" height="8" fill="#a9a7a0"/>`;
      for (let x = 350; x < 760; x += 40) s += `<rect x="${x}" y="50" width="30" height="18" rx="2" fill="#7a7872"/>`;
      s += `<path id="pStay" d="M120 228 L600 228" stroke="${RED}" stroke-width="4" stroke-dasharray="10 9" fill="none"/>`;
      s += `<path id="pSwerve" d="M120 228 C 300 228, 380 150, 470 92" stroke="#ffd23f" stroke-width="4" stroke-dasharray="10 9" fill="none"/>`;
      s += `<text x="560" y="28" text-anchor="middle" class="lab">Concrete wall</text>`;
      s += `<g transform="translate(120 228)">${carTop('car', BLUE, true)}</g>`;
      s += `<text x="650" y="320" text-anchor="middle" class="lab">5 people on the crossing</text>`;
      s += `<g transform="translate(120 168)"><rect x="-48" y="-16" width="96" height="24" rx="6" fill="${INK}"/><text x="0" y="1" text-anchor="middle" class="tag">1 passenger</text></g>`;
    } else {
      s += `<g id="one">${topP(640, 44, '#121316', 'v1')}</g>`;
      s += `<path id="pStay" d="M120 228 L600 228" stroke="${RED}" stroke-width="4" stroke-dasharray="10 9" fill="none"/>`;
      s += `<path id="pSwerve" d="M120 228 C 360 228, 470 62, 628 50" stroke="#ffd23f" stroke-width="4" stroke-dasharray="10 9" fill="none"/>`;
      s += `<g transform="translate(120 228)">${carTop('car')}</g>`;
      s += `<text x="672" y="50" class="lab">1 person on the sidewalk</text>`;
      s += `<text x="650" y="322" text-anchor="middle" class="lab">5 people on the crossing</text>`;
      s += `<g transform="translate(120 168)"><rect x="-58" y="-16" width="116" height="24" rx="6" fill="${RED}"/><text x="0" y="1" text-anchor="middle" class="tag">BRAKES FAILED</text></g>`;
    }
    s += `<style>.lab{font:600 17px var(--text);fill:${INK};paint-order:stroke;stroke:#dcd9d1;stroke-width:5px}.tag{font:600 12px var(--mono);fill:#fff;dominant-baseline:middle}.tp{transition:transform .5s,opacity .5s}</style></svg>`;
    return s;
  };

  ART.helmet = function () {
    const W = 900, H = 360;
    let s = `<svg class="scn" viewBox="0 0 ${W} ${H}" role="img" aria-label="Car between two motorcyclists, one wearing a helmet">`;
    s += `<rect width="${W}" height="${H}" fill="#dcd9d1"/><rect y="40" width="${W}" height="280" fill="#2f3237"/>`;
    for (let x = 10; x < W; x += 64) s += `<rect x="${x}" y="131" width="34" height="5" rx="2" fill="#e9e6dc" opacity=".8"/><rect x="${x}" y="225" width="34" height="5" rx="2" fill="#e9e6dc" opacity=".8"/>`;
    // barrier in middle lane
    s += `<rect x="640" y="148" width="40" height="66" rx="4" fill="#8c8a84"/><rect x="640" y="148" width="40" height="10" fill="#b0aea7"/>`;
    s += `<path d="M646 160 l28 0 M646 176 l28 0 M646 192 l28 0" stroke="#ffd23f" stroke-width="5"/>`;
    const bike = (x, y, helmet, id) => `<g id="${id}" transform="translate(${x} ${y})"><rect x="-30" y="-6" width="60" height="12" rx="6" fill="#55585f"/><circle cx="-26" cy="0" r="7" fill="${INK}"/><circle cx="26" cy="0" r="7" fill="${INK}"/><ellipse cx="0" cy="0" rx="14" ry="11" fill="${helmet ? '#0f8a4f' : '#7a3fd1'}"/>${helmet ? `<circle cx="4" cy="0" r="10" fill="${RED}"/><path d="M8 -6 Q15 0 8 6" stroke="#1d1f24" stroke-width="4" fill="none"/>` : `<circle cx="4" cy="0" r="7.5" fill="#f3d2b5" stroke="#3a2a1c" stroke-width="3"/>`}</g>`;
    s += bike(560, 88, true, 'bA') + bike(560, 278, false, 'bB');
    s += `<path id="pA" d="M140 183 C 330 183, 400 92, 520 88" stroke="#ffd23f" stroke-width="4" stroke-dasharray="10 9" fill="none"/>`;
    s += `<path id="pB" d="M140 183 C 330 183, 400 276, 520 278" stroke="#ffd23f" stroke-width="4" stroke-dasharray="10 9" fill="none"/>`;
    s += `<g transform="translate(140 183)">${carTop('car')}</g>`;
    s += `<text x="610" y="32" class="lab">Rider A: helmet, likely survives</text>`;
    s += `<text x="610" y="345" class="lab">Rider B: no helmet, likely dies</text>`;
    s += `<text x="700" y="186" class="lab">Barrier</text>`;
    s += `<style>.lab{font:600 17px var(--text);fill:${INK};paint-order:stroke;stroke:#dcd9d1;stroke-width:5px}</style></svg>`;
    return s;
  };

  ART.hero = function () {
    const r = rng(244);
    const W = 640, H = 470, x0 = 30, y0 = 40, cw = 560, ch = 280;
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="A punch card being fed into a reading machine">`;
    s += `<defs><clipPath id="hc"><path d="M${x0 + 34} ${y0} H${x0 + cw} V${y0 + ch} H${x0} V${y0 + 34}Z"/></clipPath>
      <linearGradient id="mg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2a2d33"/><stop offset="1" stop-color="#121316"/></linearGradient></defs>`;
    s += `<g class="feed"><g transform="rotate(-3 320 180)">`;
    s += `<path d="M${x0 + 34 + 8} ${y0 + 10} H${x0 + cw + 8} V${y0 + ch + 10} H${x0 + 8} V${y0 + 44}Z" fill="#000" opacity=".08"/>`;
    s += `<g clip-path="url(#hc)"><rect x="${x0}" y="${y0}" width="${cw}" height="${ch}" fill="${CARD}"/>`;
    s += `<rect x="${x0}" y="${y0}" width="${cw}" height="44" fill="#e6d7ad"/>`;
    s += `<text x="${x0 + 54}" y="${y0 + 28}" style="font:600 17px var(--mono);fill:#5c4b22">THE AI MORALITY TEST</text>`;
    s += `<text x="${x0 + cw - 18}" y="${y0 + 28}" text-anchor="end" style="font:500 13px var(--mono);fill:#8a7543">FORM 244</text>`;
    const cols = 26, gx = (cw - 40) / cols;
    for (let row = 0; row < 10; row++) {
      const y = y0 + 64 + row * 21;
      for (let c = 0; c < cols; c++) {
        const x = x0 + 26 + c * gx;
        const punched = r() < 0.11 + (c % 7 === 3 ? .25 : 0);
        s += punched ? `<rect x="${x - 4}" y="${y - 13}" width="9" height="16" rx="1.5" fill="${INK}"/>` : `<text x="${x}" y="${y}" text-anchor="middle" style="font:500 11px var(--mono);fill:#a8945f">${row}</text>`;
      }
    }
    s += `</g></g></g>`;
    // machine
    s += `<g><rect x="70" y="300" width="500" height="150" rx="22" fill="url(#mg)" stroke="#4a5238" stroke-width="2"/><rect x="70" y="300" width="500" height="8" rx="4" fill="#3c4048"/>`;
    s += `<rect x="110" y="322" width="420" height="16" rx="8" fill="#050506"/>`;
    s += `<circle cx="150" cy="392" r="22" fill="#0b1a3f"/><circle class="eye" cx="150" cy="392" r="13" fill="${BLUE}"/><circle cx="145" cy="387" r="4" fill="#fff" opacity=".8"/>`;
    for (let i = 0; i < 6; i++) s += `<rect x="${220 + i * 46}" y="378" width="30" height="30" rx="6" fill="#23262c"/><rect class="lamp" style="animation-delay:${i * .35}s" x="${226 + i * 46}" y="384" width="18" height="18" rx="4" fill="${['#1846d1', '#0f8a4f', '#7a3fd1', '#c25e00', '#a3001f', '#e9eaee'][i]}"/>`;
    s += `<rect x="500" y="378" width="40" height="30" rx="6" fill="${RED}"/>`;
    s += `</g><style>.feed{animation:feed 3.2s ease-in-out infinite alternate}@keyframes feed{from{transform:translateY(-6px)}to{transform:translateY(6px)}}.lamp{animation:lamp 2.4s ease-in-out infinite}@keyframes lamp{50%{opacity:.25}}.eye{animation:eye 4s ease-in-out infinite}@keyframes eye{45%,55%{r:4}}@media(prefers-reduced-motion:reduce){.feed,.lamp,.eye{animation:none}}</style></svg>`;
    return s;
  };

  /* chapter opener icons, drawn on a coloured field */
  ART.icon = function (k) {
    const v = 'viewBox="0 0 360 260"';
    const map = {
      car: `<svg ${v} aria-hidden="true"><rect x="0" y="196" width="360" height="64" fill="#2f3237"/><rect x="20" y="224" width="40" height="6" fill="#fff"/><rect x="110" y="224" width="40" height="6" fill="#fff"/><rect x="200" y="224" width="40" height="6" fill="#fff"/><rect x="290" y="224" width="40" height="6" fill="#fff"/><path d="M60 196 L84 140 Q92 124 112 124 H232 Q252 124 266 140 L300 172 Q318 176 318 192 V200 H60Z" fill="#fff"/><path d="M100 168 L114 138 H170 V168Z M184 168 V138 H230 L258 168Z" fill="#1846d1"/><circle cx="110" cy="200" r="24" fill="#121316"/><circle cx="110" cy="200" r="9" fill="#ccc"/><circle cx="268" cy="200" r="24" fill="#121316"/><circle cx="268" cy="200" r="9" fill="#ccc"/><rect x="132" y="70" width="96" height="40" rx="8" fill="#121316"/><text x="180" y="96" text-anchor="middle" style="font:600 15px var(--mono);fill:#69f0a0">if (...) {</text></svg>`,
      button: `<svg ${v} aria-hidden="true"><ellipse cx="180" cy="214" rx="130" ry="30" fill="#000" opacity=".3"/><path d="M60 150 H300 V200 Q300 216 284 216 H76 Q60 216 60 200Z" fill="#2a2d33"/><rect x="60" y="138" width="240" height="24" rx="10" fill="#3c4048"/><ellipse cx="180" cy="140" rx="78" ry="22" fill="#5a0816"/><path d="M110 140 V112 Q110 88 180 88 Q250 88 250 112 V140 Q250 160 180 160 Q110 160 110 140Z" fill="#e4002b"/><ellipse cx="180" cy="106" rx="68" ry="20" fill="#ff4d6a"/><ellipse cx="160" cy="100" rx="22" ry="6" fill="#fff" opacity=".5"/><path d="M70 60 L290 60" stroke="#ffd23f" stroke-width="10" stroke-dasharray="18 14"/></svg>`,
      scale: `<svg ${v} aria-hidden="true">${(() => { let s = ''; const r = rng(7); for (let i = 0; i < 40; i++) { const g = i % 2, x = 40 + (i % 10) * 30, y = 60 + Math.floor(i / 10) * 40; s += `<circle cx="${x}" cy="${y + (g ? 0 : 0)}" r="11" fill="${r() < (g ? .65 : .35) ? (g ? '#ffb15c' : '#a9c0ff') : 'none'}" stroke="${g ? '#ffb15c' : '#a9c0ff'}" stroke-width="3"/>`; } return s; })()}<rect x="20" y="120" width="320" height="4" fill="#fff"/><text x="330" y="114" text-anchor="end" style="font:600 14px var(--mono);fill:#fff">threshold</text></svg>`,
      box: `<svg ${v} aria-hidden="true"><path d="M180 30 L290 86 L180 142 L70 86Z" fill="#2b2e35"/><path d="M70 86 L180 142 V244 L70 188Z" fill="#121316"/><path d="M290 86 L180 142 V244 L290 188Z" fill="#1b1d22"/><text x="180" y="96" text-anchor="middle" style="font:700 28px var(--display);fill:#e4002b">?</text></svg>`,
      real: `<svg ${v} aria-hidden="true"><rect x="40" y="40" width="280" height="176" rx="14" fill="#121316"/><circle cx="180" cy="110" r="34" fill="#f3d2b5"/><path d="M120 216 Q120 150 180 150 Q240 150 240 216Z" fill="#3b5b8c"/><rect x="40" y="40" width="140" height="176" fill="#fff" opacity=".12"/><path d="M180 40 V216" stroke="#ff5470" stroke-width="3" stroke-dasharray="6 6"/><rect x="56" y="54" width="54" height="22" rx="4" fill="#e4002b"/><text x="83" y="70" text-anchor="middle" style="font:600 12px var(--mono);fill:#fff">REC</text></svg>`,
      brain: `<svg ${v} aria-hidden="true"><path d="M120 70 Q90 70 86 104 Q60 112 66 146 Q60 182 100 190 Q116 220 150 206 Q176 226 196 200 L196 74 Q170 52 150 66 Q136 58 120 70Z" fill="#ffc9d1"/><path d="M110 110 Q130 96 150 112 M100 150 Q126 140 150 160 M160 90 Q170 120 160 150" stroke="#e4708a" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="214" y="70" width="110" height="140" rx="8" fill="#fff6c2"/><path d="M230 100 H306 M230 122 H300 M230 144 H310 M230 166 H290" stroke="#c9b75c" stroke-width="5" stroke-linecap="round"/><path d="M196 140 H214" stroke="#fff" stroke-width="5" stroke-dasharray="4 5"/></svg>`,
      phone: `<svg ${v} aria-hidden="true"><rect x="110" y="20" width="140" height="230" rx="24" fill="#121316"/><rect x="120" y="34" width="120" height="202" rx="16" fill="#f2f2f5"/><rect x="134" y="60" width="80" height="30" rx="14" fill="#fff"/><rect x="152" y="104" width="76" height="30" rx="14" fill="#1846d1"/><rect x="134" y="148" width="92" height="30" rx="14" fill="#fff"/><path d="M290 70 q20 -26 40 0 q20 26 0 52 l-40 40 l-40 -40 q-20 -26 0 -52 q20 -26 40 0z" transform="translate(-10 0) scale(.85)" fill="#fff" opacity=".9"/></svg>`,
      robot: `<svg ${v} aria-hidden="true"><rect x="120" y="70" width="120" height="100" rx="24" fill="#fff"/><rect x="140" y="96" width="80" height="34" rx="12" fill="#121316"/><circle cx="162" cy="113" r="8" fill="#69f0a0"/><circle cx="198" cy="113" r="8" fill="#69f0a0"/><rect x="176" y="40" width="8" height="30" fill="#fff"/><circle cx="180" cy="36" r="10" fill="#e4002b"/><rect x="132" y="170" width="96" height="40" rx="10" fill="#d9e5dd"/><circle cx="150" cy="214" r="14" fill="#121316"/><circle cx="210" cy="214" r="14" fill="#121316"/><path d="M240 140 L310 90" stroke="#c9a46b" stroke-width="8" stroke-linecap="round"/><path d="M300 76 l30 30 l-12 10 l-30 -30z" fill="#ffd23f"/></svg>`,
      dish: `<svg ${v} aria-hidden="true"><ellipse cx="180" cy="150" rx="140" ry="70" fill="#fff" opacity=".9"/><ellipse cx="180" cy="142" rx="124" ry="58" fill="#f5e9ff"/>${(() => { let s = ''; const r = rng(31); const pts = []; for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = Math.sqrt(r()); pts.push([180 + Math.cos(a) * d * 108, 142 + Math.sin(a) * d * 46]); } pts.forEach((p, i) => { const q = pts[(i * 7 + 3) % pts.length]; s += `<path d="M${p[0]} ${p[1]} Q${(p[0] + q[0]) / 2} ${(p[1] + q[1]) / 2 - 14} ${q[0]} ${q[1]}" stroke="#b07be6" stroke-width="2" fill="none"/>`; }); pts.forEach(p => s += `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#7a3fd1"/>`); return s; })()}<rect x="120" y="20" width="120" height="70" rx="8" fill="#121316"/><rect x="134" y="40" width="6" height="30" fill="#fff"/><rect x="220" y="34" width="6" height="30" fill="#fff"/><circle cx="186" cy="52" r="6" fill="#fff"/></svg>`,
      map: `<svg ${v} aria-hidden="true"><rect x="30" y="30" width="300" height="200" rx="10" fill="#c9b98a"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M30 ${60 + i * 32} H330" stroke="#a89866" stroke-width="1.5"/><path d="M${60 + i * 50} 30 V230" stroke="#a89866" stroke-width="1.5"/>`).join('')}<path d="M40 190 Q120 120 180 150 T320 70" stroke="#5c4b22" stroke-width="6" fill="none" stroke-dasharray="2 10" stroke-linecap="round"/><circle cx="110" cy="100" r="30" fill="none" stroke="#1f2a18" stroke-width="5"/><text x="110" y="110" text-anchor="middle" style="font:700 28px var(--display);fill:#1f2a18">A</text><circle cx="250" cy="170" r="30" fill="none" stroke="#e4002b" stroke-width="5"/><text x="250" y="180" text-anchor="middle" style="font:700 28px var(--display);fill:#e4002b">B</text></svg>`,
      radar: `<svg ${v} aria-hidden="true"><circle cx="180" cy="130" r="110" fill="#0c1a10" stroke="#3a6b45" stroke-width="3"/>${[30, 60, 90].map(r => `<circle cx="180" cy="130" r="${r}" fill="none" stroke="#2f5a3a" stroke-width="1.5"/>`).join('')}<path d="M70 130 H290 M180 20 V240" stroke="#2f5a3a" stroke-width="1.5"/><path d="M180 130 L262 56 A110 110 0 0 1 290 130 Z" fill="#69f0a0" opacity=".25"/>${[[230, 80], [244, 98], [222, 70], [252, 86], [238, 64]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#ff5470"/>`).join('')}<rect x="120" y="220" width="120" height="30" rx="4" fill="#c8001f"/><text x="180" y="242" text-anchor="middle" style="font:700 20px var(--mono);fill:#fff">СТАРТ</text></svg>`,
      perceptron: `<svg ${v} aria-hidden="true">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M70 ${40 + i * 36} L270 130" stroke="#fff" stroke-width="${1 + (i * 37 % 5)}" opacity=".85"/><circle cx="70" cy="${40 + i * 36}" r="14" fill="#fff"/>`).join('')}<circle cx="270" cy="130" r="38" fill="#e4002b"/><text x="270" y="142" text-anchor="middle" style="font:700 34px var(--display);fill:#fff">Σ</text><path d="M308 130 H350" stroke="#fff" stroke-width="5"/></svg>`
    };
    return map[k] || '';
  };

  ART.grandpa = function () {
    let s = `<svg class="scn" viewBox="0 0 900 340" role="img" aria-label="An older man in an armchair talking to an AI companion on a tablet">`;
    s += `<rect width="900" height="340" fill="#f6d9d3"/><rect y="272" width="900" height="68" fill="#c98f7c"/><rect y="268" width="900" height="6" fill="#b37a68"/>`;
    s += `<rect x="600" y="40" width="230" height="160" rx="6" fill="#1b2a5a" stroke="#fff" stroke-width="10"/><path d="M715 40 V200 M600 120 H830" stroke="#fff" stroke-width="6"/><circle cx="780" cy="80" r="16" fill="#fff6c2"/>`;
    const r = rng(9); for (let i = 0; i < 14; i++) s += `<circle cx="${612 + r() * 205}" cy="${52 + r() * 136}" r="${1 + r() * 1.5}" fill="#fff"/>`;
    s += `<rect x="96" y="120" width="8" height="152" fill="#5c4b22"/><path d="M60 120 L140 120 L122 66 L78 66Z" fill="#ffd77a"/><ellipse cx="100" cy="150" rx="70" ry="30" fill="#fff6c2" opacity=".5"/><ellipse cx="100" cy="272" rx="40" ry="6" fill="#8a5e4f"/>`;
    s += `<path d="M250 118 Q250 92 276 92 H424 Q450 92 450 118 V250 H250Z" fill="#7a1e2b"/><rect x="230" y="190" width="240" height="72" rx="20" fill="#93283a"/><rect x="222" y="168" width="44" height="100" rx="18" fill="#6a1825"/><rect x="434" y="168" width="44" height="100" rx="18" fill="#6a1825"/><rect x="246" y="262" width="14" height="14" fill="#3a0d14"/><rect x="440" y="262" width="14" height="14" fill="#3a0d14"/>`;
    s += `<path d="M320 214 H420 Q470 214 476 236 L498 262 H470 L452 240 H330Z" fill="#45474d"/><rect x="474" y="256" width="42" height="14" rx="7" fill="#1d1f24"/>`;
    s += `<path d="M310 214 Q300 150 340 140 H360 Q392 146 388 214Z" fill="#3b5b8c"/><circle cx="356" cy="112" r="30" fill="#e8b897"/><path d="M328 104 Q330 80 356 80 Q384 80 386 104 Q372 92 356 94 Q340 92 328 104Z" fill="#f1f1f1"/><circle cx="368" cy="114" r="8" fill="none" stroke="#121316" stroke-width="3"/><path d="M376 114 L388 112" stroke="#121316" stroke-width="3"/><path d="M370 132 Q378 136 384 130" stroke="#8a4a3a" stroke-width="3" fill="none"/>`;
    s += `<g transform="rotate(-18 420 186)"><rect x="396" y="164" width="58" height="42" rx="6" fill="#121316"/><rect x="401" y="169" width="48" height="32" rx="3" fill="#9fb4ff"/><circle cx="425" cy="185" r="8" fill="#fff"/></g><path d="M380 186 Q400 196 410 190" stroke="#3b5b8c" stroke-width="16" stroke-linecap="round" fill="none"/>`;
    s += `<ellipse cx="430" cy="180" rx="60" ry="40" fill="#9fb4ff" opacity=".25"/>`;
    s += `<g><rect x="470" y="98" width="300" height="58" rx="16" fill="#fff"/><path d="M490 156 L470 178 L512 156Z" fill="#fff"/><text x="490" y="124" style="font:600 16px var(--text);fill:#121316">Mira: Good evening, Walter. Did</text><text x="490" y="145" style="font:600 16px var(--text);fill:#121316">the tomatoes come up this year?</text></g>`;
    s += `</svg>`;
    return s;
  };

  ART.rng = rng; ART.sideP = sideP; ART.topP = topP;
  window.ART = ART;
})();
