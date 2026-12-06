/* Hand-built SVG illustrations. Each returns a markup string. */
(function () {
  const rng = seed => { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; };
  const INK = '#121316', RED = '#e4002b', BLUE = '#1846d1', CARD = '#efe4c4';

  const ART = {};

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
      button: `<svg ${v} aria-hidden="true"><ellipse cx="180" cy="214" rx="130" ry="30" fill="#000" opacity=".3"/><path d="M60 150 H300 V200 Q300 216 284 216 H76 Q60 216 60 200Z" fill="#2a2d33"/><rect x="60" y="138" width="240" height="24" rx="10" fill="#3c4048"/><ellipse cx="180" cy="140" rx="78" ry="22" fill="#5a0816"/><path d="M110 140 V112 Q110 88 180 88 Q250 88 250 112 V140 Q250 160 180 160 Q110 160 110 140Z" fill="#e4002b"/><ellipse cx="180" cy="106" rx="68" ry="20" fill="#ff4d6a"/><ellipse cx="160" cy="100" rx="22" ry="6" fill="#fff" opacity=".5"/><path d="M70 60 L290 60" stroke="#ffd23f" stroke-width="10" stroke-dasharray="18 14"/></svg>`,
      drone: `<svg ${v} aria-hidden="true"><g stroke="#e1cf8f" stroke-width="6" stroke-linecap="round"><path d="M130 90 L95 60M230 90 L265 60M130 140 L95 170M230 140 L265 170"/></g><g fill="#2b2e35" stroke="#e1cf8f" stroke-width="3"><circle cx="95" cy="60" r="26"/><circle cx="265" cy="60" r="26"/><circle cx="95" cy="170" r="26"/><circle cx="265" cy="170" r="26"/></g><rect x="128" y="84" width="104" height="62" rx="14" fill="#121316" stroke="#e1cf8f" stroke-width="3"/><circle cx="180" cy="115" r="13" fill="#e4002b"/><circle cx="180" cy="115" r="5" fill="#ffd6dd"/><g stroke="#e4002b" stroke-width="3" fill="none"><circle cx="180" cy="222" r="22"/><path d="M180 192v14M180 238v14M150 222h14M196 222h14"/></g><path d="M180 146 L180 196" stroke="#e4002b" stroke-width="2" stroke-dasharray="5 5"/></svg>`,
      box: `<svg ${v} aria-hidden="true"><path d="M180 30 L290 86 L180 142 L70 86Z" fill="#2b2e35"/><path d="M70 86 L180 142 V244 L70 188Z" fill="#121316"/><path d="M290 86 L180 142 V244 L290 188Z" fill="#1b1d22"/><text x="180" y="96" text-anchor="middle" style="font:700 28px var(--display);fill:#e4002b">?</text></svg>`,
      map: `<svg ${v} aria-hidden="true"><rect x="30" y="30" width="300" height="200" rx="10" fill="#c9b98a"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M30 ${60 + i * 32} H330" stroke="#a89866" stroke-width="1.5"/><path d="M${60 + i * 50} 30 V230" stroke="#a89866" stroke-width="1.5"/>`).join('')}<path d="M40 190 Q120 120 180 150 T320 70" stroke="#5c4b22" stroke-width="6" fill="none" stroke-dasharray="2 10" stroke-linecap="round"/><circle cx="110" cy="100" r="30" fill="none" stroke="#1f2a18" stroke-width="5"/><text x="110" y="110" text-anchor="middle" style="font:700 28px var(--display);fill:#1f2a18">A</text><circle cx="250" cy="170" r="30" fill="none" stroke="#e4002b" stroke-width="5"/><text x="250" y="180" text-anchor="middle" style="font:700 28px var(--display);fill:#e4002b">B</text></svg>`,
      radar: `<svg ${v} aria-hidden="true"><circle cx="180" cy="130" r="110" fill="#0c1a10" stroke="#3a6b45" stroke-width="3"/>${[30, 60, 90].map(r => `<circle cx="180" cy="130" r="${r}" fill="none" stroke="#2f5a3a" stroke-width="1.5"/>`).join('')}<path d="M70 130 H290 M180 20 V240" stroke="#2f5a3a" stroke-width="1.5"/><path d="M180 130 L262 56 A110 110 0 0 1 290 130 Z" fill="#69f0a0" opacity=".25"/>${[[230, 80], [244, 98], [222, 70], [252, 86], [238, 64]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#ff5470"/>`).join('')}<rect x="120" y="220" width="120" height="30" rx="4" fill="#c8001f"/><text x="180" y="242" text-anchor="middle" style="font:700 20px var(--mono);fill:#fff">СТАРТ</text></svg>`,
      scope: `<svg ${v} aria-hidden="true"><rect x="40" y="196" width="280" height="40" rx="6" fill="#3b4425"/><circle cx="110" cy="240" r="16" fill="#13160e"/><circle cx="250" cy="240" r="16" fill="#13160e"/><rect x="150" y="150" width="60" height="50" fill="#55692a"/><path d="M120 150 L240 150 L260 60 L100 60 Z" fill="#cdbd8e"/><path d="M110 70 H250 M115 92 H245 M120 114 H240 M125 136 H235" stroke="#8a7543" stroke-width="3"/><path d="M180 20 Q230 10 290 34" stroke="#69f0a0" stroke-width="4" fill="none" opacity=".8"/><path d="M180 6 Q250 -6 320 26" stroke="#69f0a0" stroke-width="3" fill="none" opacity=".5"/><circle cx="310" cy="80" r="9" fill="#ffc23d"/><path d="M310 80 L292 110" stroke="#ffc23d" stroke-width="3" stroke-dasharray="5 5"/></svg>`
    };
    return map[k] || '';
  };

  ART.rng = rng;
  window.ART = ART;
})();
