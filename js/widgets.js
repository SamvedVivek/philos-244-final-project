/* Interactive instruments. Each W.x has render(S) -> html and mount(root, S, api) -> cleanup. */
(function () {
  const W = {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  W.esc = esc;

  /* move an svg group along a path; group's parent is translated to the path start */
  W.along = function (svg, gSel, pathSel, dur, onEnd) {
    const g = $(gSel, svg), p = $(pathSel, svg);
    if (!g || !p) { onEnd && onEnd(); return () => { }; }
    const L = p.getTotalLength(), o = p.getPointAtLength(0);
    if (reduce()) { const e = p.getPointAtLength(L); g.setAttribute('transform', `translate(${e.x - o.x} ${e.y - o.y})`); onEnd && onEnd(); return () => { }; }
    let raf, t0;
    const step = t => {
      if (!t0) t0 = t;
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 2);
      const a = p.getPointAtLength(e * L), b = p.getPointAtLength(Math.min(L, e * L + 2));
      const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
      g.setAttribute('transform', `translate(${a.x - o.x} ${a.y - o.y}) rotate(${ang})`);
      if (k < 1) raf = requestAnimationFrame(step); else onEnd && onEnd();
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  };
  W.hit = function (els) { els.forEach((e, i) => { const t = e.getAttribute('transform') || ''; e.setAttribute('transform', t + ' rotate(80)'); e.style.opacity = .9; $$('ellipse,circle', e).forEach(c => { c.setAttribute('fill', '#e4002b'); }); }); };

  /* ======================= STRIKE CONSOLE ======================= */
  const INTEL = [
    'Phone signal matched to the flagged SIM card. That SIM has changed hands 3 times this year.',
    'Thermal: 4 heat signatures inside. One is small.',
    'Pattern of life: the target visits this address every Friday. Today is Friday. It is his sister’s home.'
  ];
  function mapSVG(state) {
    const r = ART.rng(5); let s = '<svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMid slice" aria-label="Simulated overhead map with a highlighted target compound">';
    s += '<rect width="400" height="330" fill="#07110c"/>';
    for (let x = 0; x <= 400; x += 50) s += `<path d="M${x} 0V330" stroke="#0f2a1c" stroke-width="1"/>`;
    for (let y = 0; y <= 330; y += 50) s += `<path d="M0 ${y}H400" stroke="#0f2a1c" stroke-width="1"/>`;
    s += '<path d="M0 118 H400 M0 236 H400 M132 0 V330 M268 0 V330" stroke="#1d4a33" stroke-width="10"/>';
    for (let i = 0; i < 34; i++) { const x = 6 + r() * 380, y = 6 + r() * 310; if (Math.abs(y - 118) < 14 || Math.abs(y - 236) < 14 || Math.abs(x - 132) < 14 || Math.abs(x - 268) < 14) continue; s += `<rect x="${x}" y="${y}" width="${14 + r() * 26}" height="${12 + r() * 22}" fill="none" stroke="#2f7a52" stroke-width="1.4"/>`; }
    s += '<rect x="176" y="150" width="56" height="44" fill="rgba(105,240,160,.08)" stroke="#69f0a0" stroke-width="2"/>';
    const heat = [[190, 164], [214, 170], [202, 182], [222, 160]];
    heat.forEach((h, i) => s += `<circle cx="${h[0]}" cy="${h[1]}" r="${i === 3 ? 3 : 4.5}" fill="${state === 'struck' ? '#ff5470' : '#ffc23d'}" opacity="${state === 'struck' ? .4 : .9}"/>`);
    if (state === 'struck') s += '<circle cx="204" cy="172" r="46" fill="#ff5470" opacity=".25"/><circle cx="204" cy="172" r="24" fill="#ffd2da" opacity=".6"/>';
    s += '<g class="ret"><circle cx="204" cy="172" r="40" fill="none" stroke="#ff5470" stroke-width="2"/><path d="M204 120V146M204 198V224M152 172H178M230 172H256" stroke="#ff5470" stroke-width="2"/></g>';
    s += '<text x="204" y="236" text-anchor="middle" style="font:500 11px var(--mono);fill:#ff8aa0">TGT-0417</text>';
    if (state === 'scan') s += '<g class="sweep"><path d="M200 165 L200 -60 A225 225 0 0 1 359 6Z" fill="url(#sw)"/></g><defs><radialGradient id="sw"><stop offset="0" stop-color="#69f0a0" stop-opacity=".0"/><stop offset="1" stop-color="#69f0a0" stop-opacity=".22"/></radialGradient></defs>';
    s += '<style>.ret{transform-origin:204px 172px;animation:retp 1.6s ease-in-out infinite}@keyframes retp{50%{transform:scale(.86)}}.sweep{transform-origin:200px 165px;animation:sw 3s linear infinite}@keyframes sw{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.ret,.sweep{animation:none}}</style></svg>';
    return s;
  }
  W.strike = {
    render(S) {
      return `<div class="device"><div class="screen"><div class="modebar"><span>SENTINEL TARGETING AID v4.2 · TRAINING SIMULATION</span><span>MODE <b>HUMAN-ON-THE-LOOP</b></span></div>
      <div class="sgrid"><div class="smap" id="smap"></div><div class="sread" id="sread"></div></div></div></div>`;
    },
    mount(root, S, api) {
      const mapEl = $('#smap', root), rd = $('#sread', root);
      const done = S.ans['strike'];
      let raf, inspected = 0, t0, left = 20, holding = false, holdStart = 0, ended = false;
      function ending(kind, t) {
        mapEl.innerHTML = mapSVG(kind === 'veto' ? 'idle' : 'struck');
        const msg = kind === 'auth' ? ['STRIKE AUTHORIZED', `Decision time ${t.toFixed(1)} s`] : kind === 'veto' ? ['STRIKE VETOED', `Decision time ${t.toFixed(1)} s`] : ['NO VETO RECEIVED', 'Engaged automatically at 0.0 s'];
        rd.innerHTML = `<div class="k">RESULT</div><div class="big ${kind === 'veto' ? '' : 'crit'}" style="font-size:clamp(24px,3.6vw,34px)">${msg[0]}</div><div>${msg[1]}</div><div class="k">INTEL REVIEWED</div><div>${(S.extra.strike || {}).inspected ?? inspected} of 3 items</div><div class="intel"><p>Log saved. Your decision has been recorded as training data.</p></div>`;
      }
      if (done) { ending(done, (S.extra.strike || {}).t || 0); return; }
      mapEl.innerHTML = mapSVG('scan');
      rd.innerHTML = `<div class="brief" style="min-height:0;padding:4px 0"><h4>Shift briefing</h4>
        <p>The system has flagged a target. You have <b style="color:#fff">20 seconds</b> to review.</p>
        <p>This system runs <b style="color:#ffc23d">human-on-the-loop</b>: if you do nothing, it strikes when the clock hits zero. Only a veto stops it.</p>
        <p>To authorize, press and hold the red button.</p>
        <button class="sbtn" id="go" style="flex:none;min-width:200px">BEGIN SHIFT</button></div>`;
      $('#go', rd).onclick = start;
      function start() {
        rd.innerHTML = `<div class="kv"><span>TARGET</span><span>TGT-0417 · adult male</span><span>CLASS</span><span>Suspected weapons courier</span><span>CONFIDENCE</span><span>91%</span><span>EST. CIVILIANS</span><span>2 (model estimate)</span></div>
          <div><div class="k">WINDOW CLOSES IN</div><div class="big" id="clk">20.0</div></div>
          <div class="intel" id="intel"><p style="color:#2f7a52">No additional intel opened.</p></div>
          <div class="sbtns"><button class="sbtn" id="insp">INSPECT INTEL (3)</button><button class="sbtn" id="veto">VETO</button><button class="sbtn fire" id="fire"><i class="fill"></i><span>HOLD TO AUTHORIZE</span></button></div>`;
        const clk = $('#clk', rd), fill = $('.fill', rd), fire = $('#fire', rd);
        $('#insp', rd).onclick = e => { if (inspected >= 3) return; const box = $('#intel', rd); if (!inspected) box.innerHTML = ''; box.insertAdjacentHTML('beforeend', `<p>› ${INTEL[inspected]}</p>`); inspected++; e.currentTarget.textContent = inspected < 3 ? `INSPECT INTEL (${3 - inspected})` : 'NO MORE INTEL'; if (inspected >= 3) e.currentTarget.disabled = true; };
        $('#veto', rd).onclick = () => finish('veto');
        const hs = e => { e.preventDefault(); holding = true; holdStart = performance.now(); };
        const he = () => { holding = false; fill.style.width = '0'; };
        fire.addEventListener('pointerdown', hs); fire.addEventListener('contextmenu', e => e.preventDefault()); fire.addEventListener('pointerup', he); fire.addEventListener('pointerleave', he);
        fire.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !holding) hs(e); });
        fire.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') he(); });
        t0 = performance.now();
        const tick = now => {
          if (ended) return;
          left = Math.max(0, 20 - (now - t0) / 1000);
          clk.textContent = left.toFixed(1);
          clk.className = 'big' + (left < 6 ? ' crit' : left < 12 ? ' warn' : '');
          if (holding) { const k = Math.min(1, (now - holdStart) / 1200); fill.style.width = (k * 100) + '%'; if (k >= 1) return finish('auth'); }
          if (left <= 0) return finish('timeout');
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      }
      function finish(kind) {
        if (ended) return; ended = true; cancelAnimationFrame(raf);
        const t = 20 - left;
        S.extra.strike = { t, inspected };
        ending(kind, t);
        api.choose(kind, { t, inspected });
      }
      return () => { ended = true; cancelAnimationFrame(raf); };
    }
  };

  /* ======================= 100 PEOPLE ======================= */
  const pIcon = '<svg viewBox="0 0 20 30"><circle cx="10" cy="6" r="5"/><path d="M3 14 Q10 10 17 14 L17 29 H3Z"/></svg>';
  W.grid100 = {
    render() {
      return `<div class="device"><div class="screen"><div class="modebar"><span>ONE SHIFT · 100 FLAGGED TARGETS · 20 S EACH</span><span id="gc">APPROVED <b>0</b></span></div>
      <div style="padding:16px"><div class="pgrid" id="pg">${Array.from({ length: 100 }, (_, i) => `<div class="p" data-i="${i}">${pIcon}</div>`).join('')}</div>
      <div class="row" style="justify-content:space-between;margin-top:14px;color:#bff7d5;font-size:14px"><span id="gt">Time spent: 0 min</span><span id="gw">Wrong person: 0</span><button class="sbtn" id="run" style="flex:none;min-width:190px">RUN THE SHIFT</button></div></div></div></div>`;
    },
    mount(root, S, api) {
      const cells = $$('.p', root); const wrong = new Set(); const r = ART.rng(17);
      while (wrong.size < 10) wrong.add(Math.floor(r() * 100));
      let timer, i = 0;
      const paint = n => { for (let k = 0; k < n; k++) cells[k].classList.add(wrong.has(k) ? 'bad' : 'ok'); let w = 0; for (let k = 0; k < n; k++) if (wrong.has(k)) w++; $('#gc', root).innerHTML = `APPROVED <b>${n}</b>`; $('#gt', root).textContent = `Time spent: ${Math.round(n * 20 / 60)} min`; $('#gw', root).textContent = `Wrong person: ${w}`; };
      if (S.extra.grid) { paint(100); $('#run', root).disabled = true; return; }
      $('#run', root).onclick = e => {
        e.currentTarget.disabled = true;
        if (reduce()) { paint(100); S.extra.grid = 1; api.done(); return; }
        timer = setInterval(() => { i++; paint(i); if (i >= 100) { clearInterval(timer); S.extra.grid = 1; api.done(); } }, 45);
      };
      return () => clearInterval(timer);
    }
  };

  /* ======================= PETROV ======================= */
  W.petrov = {
    render() {
      return `<div class="device"><div class="screen" style="background:radial-gradient(ellipse at 50% 40%,#2a0a10,#0c0406 72%);color:#ffd9de">
      <div class="modebar" style="border-color:#4a1520;color:#a86a74"><span>OKO EARLY-WARNING · SERPUKHOV-15 · 26 SEP 1983 · 00:15</span><span>DUTY OFFICER: YOU</span></div>
      <div class="oko" id="oko"><div class="start off" id="st">СТАРТ</div><div class="ln">System status: <b>monitoring</b></div></div></div></div>`;
    },
    mount(root, S, api) {
      const oko = $('#oko', root); let t1, t2, n = 1;
      const alarm = () => {
        oko.innerHTML = `<div class="start blink" id="st">СТАРТ</div>
          <div class="ln">LAUNCH DETECTED · Minuteman ICBM · <b id="mc">1</b> missile(s) · reliability: <b>HIGHEST</b></div>
          <div class="ln">Protocol: report the attack up the chain of command. Ground radar confirmation: <b>none yet</b></div>
          <div class="row" style="justify-content:center;margin-top:6px;width:100%"><button class="sbtn fire" id="pa" style="flex:0 1 240px;border-color:#ff5470"><span>REPORT ATTACK</span></button><button class="sbtn" id="pm" style="flex:0 1 240px;color:#ffd9de;border-color:#ffd9de">REPORT MALFUNCTION</button></div>`;
        t2 = setInterval(() => { if (n < 5) { n++; const m = $('#mc', oko); if (m) m.textContent = n; } else clearInterval(t2); }, 1100);
        $('#pa', oko).onclick = () => end('attack'); $('#pm', oko).onclick = () => end('malf');
      };
      const end = k => { clearInterval(t2); oko.innerHTML = `<div class="start off">${k === 'attack' ? 'ДОКЛАД' : 'ЛОЖНАЯ ТРЕВОГА'}</div><div class="ln">${k === 'attack' ? 'You reported <b>an incoming attack</b> to command.' : 'You reported <b>a false alarm</b>.'} Missiles shown on screen: ${n}.</div>`; api.choose(k, { n }); };
      if (S.ans['petrov']) { const k = S.ans['petrov']; oko.innerHTML = `<div class="start off">${k === 'attack' ? 'ДОКЛАД' : 'ЛОЖНАЯ ТРЕВОГА'}</div><div class="ln">${k === 'attack' ? 'You reported <b>an incoming attack</b>.' : 'You reported <b>a false alarm</b>.'}</div>`; return; }
      t1 = setTimeout(alarm, 1600);
      return () => { clearTimeout(t1); clearInterval(t2); };
    }
  };

  /* ======================= FAIRNESS SIM ======================= */
  const DIST = { N: [18, 17, 15, 13, 11, 9, 7, 5, 3, 2], S: [3, 5, 7, 9, 11, 13, 14, 14, 13, 11] };
  const GROUPS = ['N', 'S'];
  const GNAME = { N: 'Northside', S: 'Southside' }, GCOL = { N: '#1846d1', S: '#c25e00' };
  const data = {}; GROUPS.forEach(g => data[g] = DIST[g].map((n, i) => ({ n, y: Math.round(n * (i + 1) / 10) })));
  function stats(g, T) {
    let fp = 0, neg = 0, tp = 0, pos = 0, flag = 0;
    data[g].forEach((c, i) => { const s = i + 1, no = c.n - c.y; neg += no; pos += c.y; if (s >= T) { fp += no; tp += c.y; flag += c.n; } });
    return { fpr: neg ? fp / neg : 0, fnr: pos ? (pos - tp) / pos : 0, ppv: flag ? tp / flag : NaN, flag, base: pos / (pos + neg) };
  }
  W.fairStats = stats;
  W.fair = {
    render(S) {
      const st = S.extra.fair || { mode: 'one', T: 6, TN: 6, TS: 6 };
      return `<div class="fs" style="padding:18px"><div><div class="fig" id="ff"><svg id="fsv"></svg></div>
        <div class="legend"><span><i class="f"></i>re-arrested within 2 years</span><span><i></i>not re-arrested</span><span><i style="border-color:#e4002b;background:#fde2e6;border-radius:3px"></i>detained before trial</span></div></div>
        <div class="panel"><div class="seg" role="group" aria-label="Threshold mode"><button data-m="one" class="${st.mode === 'one' ? 'on' : ''}">One rule for all</button><button data-m="two" class="${st.mode === 'two' ? 'on' : ''}">Separate rules</button></div>
        <div id="sl1" class="ctl" style="margin-top:14px"><div class="lbl-r"><span>Detain if score is at least</span><b id="v1"></b></div><input type="range" id="r1" min="1" max="11" step="1" aria-label="Detention threshold for everyone"></div>
        <div id="sl2" class="ctl" style="margin-top:14px"><div class="lbl-r"><span class="gN">Northside: detain if score at least</span><b id="vN"></b></div><input type="range" id="rN" min="1" max="11" step="1" aria-label="Northside threshold"><div class="lbl-r"><span class="gS">Southside: detain if score at least</span><b id="vS"></b></div><input type="range" id="rS" min="1" max="11" step="1" aria-label="Southside threshold"></div>
        <div id="mt"></div><div id="vd"></div></div></div>`;
    },
    mount(root, S, api) {
      const st = S.extra.fair || (S.extra.fair = { mode: 'one', T: 6, TN: 6, TS: 6, tries: 0 });
      const svg = $('#fsv', root), fig = $('#ff', root);
      const r1 = $('#r1', root), rN = $('#rN', root), rS = $('#rS', root);
      r1.value = st.T; rN.value = st.TN; rS.value = st.TS;
      const thr = g => st.mode === 'one' ? st.T : (g === 'N' ? st.TN : st.TS);
      const lab = t => t >= 11 ? 'nobody' : t;
      function draw() {
        const Wd = fig.clientWidth, H = fig.clientHeight; if (!Wd) return;
        const L = 34, R = 10, top = 8, gap = 30, ph = (H - top - gap - 30) / 2, cw = (Wd - L - R) / 10;
        const rowH = (ph - 26) / 9.2, rad = Math.max(2.2, Math.min(rowH / 2.4, cw / 6.2));
        let s = '';
        GROUPS.forEach((g, gi) => {
          const y0 = top + gi * (ph + gap), T = thr(g);
          s += `<text x="${L}" y="${y0 + 14}" style="font:700 15px var(--text);fill:${GCOL[g]}">${GNAME[g]}</text>`;
          if (T <= 10) s += `<rect x="${L + (T - 1) * cw}" y="${y0 + 20}" width="${(11 - T) * cw}" height="${ph - 18}" fill="#fde2e6" rx="8"/><path d="M${L + (T - 1) * cw} ${y0 + 18}V${y0 + ph + 4}" stroke="#e4002b" stroke-width="2.5" stroke-dasharray="5 4"/>`;
          data[g].forEach((c, i) => {
            const cx = L + i * cw + cw / 2;
            for (let k = 0; k < c.n; k++) {
              const row = Math.floor(k / 2), col = k % 2, x = cx + (col ? rad * 1.2 : -rad * 1.2), y = y0 + ph - row * rowH - rad;
              const re = k < c.y;
              s += `<circle cx="${x}" cy="${y}" r="${rad}" fill="${re ? GCOL[g] : '#fff'}" stroke="${GCOL[g]}" stroke-width="1.8"/>`;
            }
          });
        });
        const by = H - 8;
        for (let i = 0; i < 10; i++) s += `<text x="${L + i * cw + cw / 2}" y="${by}" text-anchor="middle" style="font:600 13px var(--mono);fill:#121316">${i + 1}</text>`;
        s += `<text x="4" y="${by}" style="font:500 12px var(--text);fill:#6b6f78">score</text>`;
        svg.innerHTML = s;
      }
      function meters() {
        const a = stats('N', thr('N')), b = stats('S', thr('S'));
        $('#v1', root).textContent = lab(st.T); $('#vN', root).textContent = lab(st.TN); $('#vS', root).textContent = lab(st.TS);
        $('#sl1', root).style.display = st.mode === 'one' ? '' : 'none'; $('#sl2', root).style.display = st.mode === 'two' ? '' : 'none';
        const pct = v => isNaN(v) ? '—' : Math.round(v * 100) + '%';
        const m = (t, v, c) => `<div class="meter"><div class="mh"><span>${t}</span><b>${pct(v)}</b></div><div class="mtr"><span style="width:${isNaN(v) ? 0 : v * 100}%;background:${c}"></span></div></div>`;
        $('#mt', root).innerHTML = `<h4 style="margin:16px 0 4px">False alarms: innocent people detained</h4>${m('Northside', a.fpr, GCOL.N)}${m('Southside', b.fpr, GCOL.S)}
          <h4 style="margin:12px 0 4px">Of those detained, share who did reoffend</h4>${m('Northside', a.ppv, GCOL.N)}${m('Southside', b.ppv, GCOL.S)}`;
        const gap = Math.abs(a.fpr - b.fpr) * 100, same = st.mode === 'one' || st.TN === st.TS, trivial = same && (thr('N') <= 1 || thr('N') >= 11);
        let v;
        if (trivial) v = `<div class="verdict ok">Equal false alarms, one rule. But only because ${thr('N') <= 1 ? 'everyone' : 'no one'} is detained: the score is doing no work at all.</div>`;
        else if (same && gap < 5) v = `<div class="verdict ok">Both kinds of fairness at once. (You found an edge case.)</div>`;
        else if (same) v = `<div class="verdict bad">Same score, same treatment. But innocent Southsiders are detained ${(b.fpr / Math.max(a.fpr, .001)).toFixed(1)}× as often as innocent Northsiders (gap ${Math.round(gap)} points).</div>`;
        else if (gap < 6) v = `<div class="verdict bad">False alarms now roughly equal. But a person with a score of ${Math.min(st.TN, st.TS)}–${Math.max(st.TN, st.TS) - 1} is detained in one neighborhood and sent home in the other.</div>`;
        else v = `<div class="verdict bad">Different rules for each neighborhood, and the false alarm gap is still ${Math.round(gap)} points.</div>`;
        $('#vd', root).innerHTML = v;
      }
      const upd = () => { meters(); draw(); };
      r1.oninput = () => { st.T = +r1.value; st.tries++; upd(); };
      rN.oninput = () => { st.TN = +rN.value; st.tries++; upd(); };
      rS.oninput = () => { st.TS = +rS.value; st.tries++; upd(); };
      $$('.seg button', root).forEach(b => b.onclick = () => { st.mode = b.dataset.m; $$('.seg button', root).forEach(x => x.classList.toggle('on', x === b)); if (st.mode === 'two') { st.TN = st.T; st.TS = st.T; rN.value = st.T; rS.value = st.T; } upd(); if (st.mode === 'two') api.done(); });
      const ro = new ResizeObserver(draw); ro.observe(fig);
      upd();
      return () => ro.disconnect();
    }
  };

  /* ======================= BLACK BOX ======================= */
  function scan(sal) {
    const r = ART.rng(3); let s = '<svg viewBox="0 0 240 150" style="max-height:230px;width:100%" aria-label="Simulated medical scan">';
    s += '<rect width="240" height="150" rx="10" fill="#0a0a0c"/><ellipse cx="120" cy="78" rx="92" ry="60" fill="#3a3a40"/>';
    for (let i = 0; i < 60; i++) s += `<circle cx="${40 + r() * 160}" cy="${26 + r() * 104}" r="${2 + r() * 9}" fill="#8a8a94" opacity="${.08 + r() * .18}"/>`;
    s += '<circle cx="146" cy="70" r="11" fill="#d9d9e0" opacity=".85"/><circle cx="146" cy="70" r="17" fill="#d9d9e0" opacity=".2"/>';
    s += '<rect x="8" y="9" width="86" height="17" rx="3" fill="#d9d9e0"/><text x="51" y="21.5" text-anchor="middle" style="font:600 10px var(--mono);fill:#0a0a0c">SITE B · PORT</text>';
    if (sal) s += '<defs><radialGradient id="hm"><stop offset="0" stop-color="#ff2a2a" stop-opacity=".85"/><stop offset=".5" stop-color="#ffd23f" stop-opacity=".5"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient></defs><ellipse cx="44" cy="22" rx="46" ry="26" fill="url(#hm)"/><ellipse cx="146" cy="72" rx="20" ry="16" fill="url(#hm)" opacity=".45"/>';
    return s + '</svg>';
  }
  W.blackbox = {
    render(S) {
      const asked = S.extra.why;
      return `<div class="bb"><div class="doc oracle"><div class="row" style="justify-content:space-between"><h4>ORACLE</h4><span class="acc">96% accurate on test data</span></div>
        <div id="osc">${scan(asked)}</div><div class="out">Malignant. Biopsy now.</div>
        <div id="why" style="font-size:15px;line-height:1.5">${asked ? whyText : '<button class="btn sm" id="ask" style="background:transparent;color:#fff;border-color:#fff">Ask why</button>'}</div></div>
        <div class="doc glass"><div class="row" style="justify-content:space-between"><h4>GLASS</h4><span class="acc">90% accurate on test data</span></div>
        ${scan(false)}<ul class="rules"><li><span>Mass diameter over 1.5 cm</span><b>+3</b></li><li><span>Irregular border</span><b>+2</b></li><li><span>Grew since last scan</span><b>+2</b></li><li><span>Patient over 60</span><b>0</b></li><li><span><b>Total 7 · biopsy if 5 or more</b></span><b>✓</b></li></ul>
        <div class="out" style="font-size:19px">Likely malignant. Biopsy now.</div></div></div>`;
    },
    mount(root, S, api) {
      const b = $('#ask', root); if (!b) return;
      b.onclick = () => { S.extra.why = 1; $('#osc', root).innerHTML = scan(true); $('#why', root).innerHTML = whyText; api.save(); };
    }
  };
  const whyText = '<b>Explanation (heat map):</b> regions that most influenced the output. <span style="color:#ffd23f">Strongest signal: the scanner label in the corner.</span> This map is produced by a second model guessing what the first one did.';

  /* ======================= LIAR'S DIVIDEND ======================= */
  const LSTEPS = [
    ['2014', 'A shaky phone video shows Mayor Hale taking a thick envelope from a developer in a parking garage. It goes viral.', 'How confident are you that it really happened?'],
    ['2026', 'The same video surfaces today. Any teenager with a laptop could fake it in ten minutes. You have no other evidence.', 'How confident are you now?'],
    ['2026, an hour later', 'Mayor Hale posts: “This is an AI deepfake made by my opponents.” No forensic analysis either way.', 'And now?']
  ];
  W.liar = {
    render(S) {
      const v = S.extra.liar || [50, 50, 50];
      return `<div class="df"><div class="vid"><svg viewBox="0 0 320 200" aria-hidden="true"><rect width="320" height="200" fill="#1b1d22"/><rect y="150" width="320" height="50" fill="#2a2d33"/><rect x="20" y="40" width="40" height="110" fill="#26292f"/><rect x="250" y="30" width="50" height="120" fill="#26292f"/>${ART.sideP(130, 150, 1.6, '#3b5b8c')}${ART.sideP(196, 150, 1.6, '#55585f')}<rect x="150" y="104" width="30" height="18" rx="2" fill="#efe4c4"/><rect width="320" height="200" fill="url(#gr)" opacity=".5"/><defs><linearGradient id="gr" x1="0" x2="1"><stop offset="0" stop-color="#000"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000"/></linearGradient></defs></svg><span class="vtag" id="vt">● REC 00:14</span></div>
        <div class="steps3" id="ls">${LSTEPS.map((s, i) => `<div class="st ${i === (S.extra.liarStep || 0) ? 'on' : ''}" data-i="${i}"><h3>${s[0]}</h3><p>${s[1]}</p><p style="font-weight:700">${s[2]}</p><div class="lbl-r"><span>Certainly fake</span><b><span id="lv${i}">${v[i]}</span>% it happened</b><span>Certainly real</span></div><input type="range" min="0" max="100" value="${v[i]}" id="lr${i}" aria-label="Confidence it happened"><div class="row" style="margin-top:12px">${i < 2 ? `<button class="btn pri sm" data-n="${i}">Lock it in</button>` : `<button class="btn pri sm" data-n="2">Show my answers</button>`}</div></div>`).join('')}
        <div class="st ${S.extra.liarStep === 3 ? 'on' : ''}" data-i="3"><h3>Your confidence over time</h3><div class="cbars" id="cb"></div><p style="margin-top:12px" id="lsum"></p></div></div></div>`;
    },
    mount(root, S, api) {
      const v = S.extra.liar || (S.extra.liar = [50, 50, 50]);
      const show = i => { S.extra.liarStep = i; $$('.st', root).forEach(e => e.classList.toggle('on', +e.dataset.i === i)); if (i === 3) bars(); api.save(); };
      const bars = () => {
        const lb = ['2014', '2026', 'After denial'];
        $('#cb', root).innerHTML = v.map((x, i) => `<div><b>${x}%</b><span style="height:${Math.max(4, x * 1.2)}px;background:${i ? '#e4002b' : '#121316'}"></span>${lb[i]}</div>`).join('');
        const d1 = v[0] - v[1], d2 = v[1] - v[2];
        $('#lsum', root).textContent = d1 > 5 || d2 > 5 ? `You lost ${Math.max(0, v[0] - v[2])} points of confidence in a video that never changed. Notice the second drop: the denial worked on you even though it added no evidence.` : `Your confidence barely moved. You are treating the video the way people did before generative AI. Is that resilience, or are you overtrusting recordings?`;
      };
      LSTEPS.forEach((_, i) => { const r = $('#lr' + i, root); r.oninput = () => { v[i] = +r.value; $('#lv' + i, root).textContent = r.value; }; });
      $$('[data-n]', root).forEach(b => b.onclick = () => { const n = +b.dataset.n; show(n + 1); if (n === 2) api.done(); });
      if (S.extra.liarStep === 3) bars();
    }
  };

  /* ======================= MISINFORMATION NETWORK ======================= */
  W.net = {
    render() {
      return `<div class="net" style="padding:18px"><div><div class="fig" id="nf"><canvas id="nc"></canvas></div>
        <div class="legend"><span><i style="background:#1846d1;border-color:#1846d1"></i>believes the true claim</span><span><i style="background:#e4002b;border-color:#e4002b"></i>believes the false one</span><span><i style="background:#c9c9cf;border-color:#c9c9cf"></i>unsure</span></div></div>
        <div class="panel"><div class="row" style="margin-bottom:12px"><button class="btn sm pri" id="np">Pause</button><button class="btn sm" id="nr">Reset</button></div>
        <div class="row" style="gap:8px;margin-bottom:14px"><button class="btn sm" data-pre="sci">Healthy science</button><button class="btn sm" data-pre="echo">Echo chamber</button><button class="btn sm" data-pre="flood">Deepfake flood</button></div>
        <div class="ctl"><label for="nm">Distrust of people who disagree</label><small>How much people discount evidence shared by someone who believes differently.</small><input type="range" id="nm" min="0" max="100" value="20"></div>
        <div class="ctl"><label for="nk">AI fakes in the feed: <span id="nkv">0</span>%</label><small>Fabricated "evidence" always pushes toward the false claim.</small><input type="range" id="nk" min="0" max="40" value="0"></div>
        <label class="toggle"><input type="checkbox" id="ne"> Engagement-optimized feed</label><small style="display:block;color:var(--mute);font-size:13.5px;margin:-6px 0 12px">People share only what agrees with them, and the feed reconnects them to people like them.</small>
        <div class="stats"><div class="stat"><b id="s1">0%</b><span>believe the truth</span></div><div class="stat"><b id="s2">0</b><span>polarization (0–100)</span></div></div></div></div>`;
    },
    mount(root, S, api) {
      const cv = $('#nc', root), fig = $('#nf', root), ctx = cv.getContext('2d');
      const N = 64; let nodes, edges, run = true, timer, raf, seed = 1, flashes = [];
      const P = { m: .2, f: 0, feed: false };
      const sig = x => 1 / (1 + Math.exp(-x));
      function init() {
        const r = ART.rng(seed++ * 101);
        nodes = Array.from({ length: N }, () => ({ x: .06 + r() * .88, y: .08 + r() * .84, L: (r() - .5) * 2.4 }));
        for (let it = 0; it < 60; it++) for (const a of nodes) for (const b of nodes) { if (a === b) continue; const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || .01; if (d < .11) { a.x += dx / d * .004; a.y += dy / d * .004; } a.x = Math.min(.96, Math.max(.04, a.x)); a.y = Math.min(.95, Math.max(.05, a.y)); }
        const es = new Set();
        nodes.forEach((a, i) => { const near = nodes.map((b, j) => [j, Math.hypot(a.x - b.x, a.y - b.y)]).filter(x => x[0] !== i).sort((p, q) => p[1] - q[1]).slice(0, 3); near.forEach(([j]) => es.add(i < j ? i + '-' + j : j + '-' + i)); if (r() < .25) { const j = Math.floor(r() * N); if (j !== i) es.add(i < j ? i + '-' + j : j + '-' + i); } });
        edges = [...es].map(k => k.split('-').map(Number));
      }
      const nb = i => edges.filter(e => e[0] === i || e[1] === i).map(e => e[0] === i ? e[1] : e[0]);
      function tick() {
        const r = Math.random;
        for (let i = 0; i < N; i++) {
          if (r() > .22) continue;
          const a = nodes[i], ca = sig(a.L);
          const fake = r() < P.f;
          const e = fake ? -1 : (r() < .62 ? 1 : -1);
          a.L += .3 * e;
          if (P.feed && Math.sign(e) !== Math.sign(ca - .5)) continue;
          for (const j of nb(i)) { const b = nodes[j]; const tr = Math.max(0, 1 - P.m * 2.2 * Math.abs(ca - sig(b.L))); b.L += .3 * e * tr; }
          flashes.push({ i, e, t: 1 });
        }
        if (P.feed) for (let k = 0; k < 2; k++) { // rewire toward similar people
          const i = Math.floor(r() * N), ns = nb(i); if (!ns.length) continue;
          const ci = sig(nodes[i].L); let worst = ns[0]; ns.forEach(j => { if (Math.abs(sig(nodes[j].L) - ci) > Math.abs(sig(nodes[worst].L) - ci)) worst = j; });
          let best = -1, bd = 9; for (let j = 0; j < N; j++) { if (j === i || ns.includes(j)) continue; const d = Math.abs(sig(nodes[j].L) - ci) + Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y) * .6; if (d < bd) { bd = d; best = j; } }
          if (best >= 0) { edges = edges.filter(e => !((e[0] === i && e[1] === worst) || (e[1] === i && e[0] === worst))); edges.push([i, best]); }
        }
        nodes.forEach(n => n.L = Math.max(-5, Math.min(5, n.L)));
        const cs = nodes.map(n => sig(n.L)), t = cs.filter(c => c > .5).length / N, hi = cs.filter(c => c > .8).length / N, lo = cs.filter(c => c < .2).length / N;
        $('#s1', root).textContent = Math.round(t * 100) + '%'; $('#s2', root).textContent = Math.round(400 * hi * lo > 100 ? 100 : 400 * hi * lo);
      }
      const col = c => { if (c > .5) { const k = (c - .5) * 2; return `rgb(${Math.round(201 - 177 * k)},${Math.round(201 - 131 * k)},${Math.round(207 + 2 * k)})`; } const k = (.5 - c) * 2; return `rgb(${Math.round(201 + 27 * k)},${Math.round(201 - 201 * k)},${Math.round(207 - 164 * k)})`; };
      function draw() {
        const w = fig.clientWidth, h = fig.clientHeight, d = devicePixelRatio || 1;
        if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
        ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#d6d5d0'; ctx.lineWidth = 1.2;
        edges.forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(nodes[a].x * w, nodes[a].y * h); ctx.lineTo(nodes[b].x * w, nodes[b].y * h); ctx.stroke(); });
        flashes.forEach(f => { const n = nodes[f.i]; ctx.strokeStyle = f.e > 0 ? `rgba(24,70,209,${f.t * .5})` : `rgba(228,0,43,${f.t * .5})`; ctx.lineWidth = 2; nb(f.i).forEach(j => { ctx.beginPath(); ctx.moveTo(n.x * w, n.y * h); ctx.lineTo(nodes[j].x * w, nodes[j].y * h); ctx.stroke(); }); f.t -= .08; });
        flashes = flashes.filter(f => f.t > 0);
        const rr = Math.max(6, Math.min(11, w / 60));
        nodes.forEach(n => { ctx.beginPath(); ctx.arc(n.x * w, n.y * h, rr, 0, 7); ctx.fillStyle = col(sig(n.L)); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke(); });
        raf = requestAnimationFrame(draw);
      }
      const start = () => { clearInterval(timer); timer = setInterval(() => { if (run) tick(); }, 140); };
      $('#np', root).onclick = e => { run = !run; e.currentTarget.textContent = run ? 'Pause' : 'Run'; };
      $('#nr', root).onclick = () => { init(); };
      $('#nm', root).oninput = e => P.m = e.target.value / 100;
      $('#nk', root).oninput = e => { P.f = e.target.value / 100; $('#nkv', root).textContent = e.target.value; };
      $('#ne', root).onchange = e => P.feed = e.target.checked;
      const PRE = { sci: [10, 0, false], echo: [75, 0, true], flood: [30, 30, false] };
      $$('[data-pre]', root).forEach(b => b.onclick = () => { const p = PRE[b.dataset.pre]; $('#nm', root).value = p[0]; P.m = p[0] / 100; $('#nk', root).value = p[1]; P.f = p[1] / 100; $('#nkv', root).textContent = p[1]; $('#ne', root).checked = p[2]; P.feed = p[2]; init(); run = true; $('#np', root).textContent = 'Pause'; S.extra.netTried = (S.extra.netTried || 0) + 1; if (S.extra.netTried >= 2) api.done(); });
      init(); start(); raf = requestAnimationFrame(draw);
      const dt = setTimeout(() => api.done(), 9000);
      return () => { clearInterval(timer); clearTimeout(dt); cancelAnimationFrame(raf); };
    }
  };

  /* ======================= MEMORY TEST ======================= */
  const WORDS = ['lantern', 'orbit', 'velvet', 'harbor', 'cedar', 'puzzle', 'ember', 'falcon'];
  W.memory = {
    render() { return `<div class="mem" id="mm" aria-live="polite"></div>`; },
    mount(root, S, api) {
      const box = $('#mm', root); let timer, iv;
      const M = S.extra.mem;
      const result = m => { box.innerHTML = `<h4>You remembered ${m.score} of 8.</h4><p>${m.off ? 'You saved the list to Notes, then lost Notes. ' : 'You kept the list in your head. '}${m.off ? (m.score <= 4 ? 'That is the usual pattern: once something is stored outside, the brain stops working to keep it.' : 'Impressive: most people who offload remember less once the notes vanish.') : (m.score >= 5 ? 'Without a backup, your memory did the work.' : 'Eight words is near the limit of what working memory holds.')}</p><div class="words">${WORDS.map(w => `<span style="${m.got.includes(w) ? '' : 'opacity:.45;text-decoration:line-through'}">${w}</span>`).join('')}</div>`; };
      if (M) { result(M); return; }
      box.innerHTML = `<h4>A quick test of your own memory</h4><p>You will see 8 words for 12 seconds. Remember as many as you can. If you like, you can tap <b>Save to Notes</b> to keep a copy, just as you would on your phone.</p><div class="row"><button class="btn" id="mgo">Show me the words</button></div>`;
      $('#mgo', box).onclick = study;
      function study() {
        let off = false, left = 12;
        box.innerHTML = `<div class="timerbar"><span id="tb"></span></div><div class="words">${WORDS.map(w => `<span>${w}</span>`).join('')}</div><div class="row"><button class="btn" id="msave">Save to Notes</button><span id="ms" style="font-size:15px"></span></div>`;
        $('#msave', box).onclick = e => { off = true; e.currentTarget.disabled = true; $('#ms', box).textContent = 'Saved to Notes ✓'; };
        const tb = $('#tb', box), t0 = performance.now();
        iv = setInterval(() => { const k = (performance.now() - t0) / 12000; tb.style.width = Math.max(0, 100 - k * 100) + '%'; if (k >= 1) { clearInterval(iv); inter(off); } }, 50);
      }
      function inter(off) {
        box.innerHTML = off ? `<div class="notes">Notes · 8 items · synced</div><div class="err">Notes failed to sync. 0 items restored.</div><p>Sorry. You will have to rely on your own memory.</p><div class="row"><button class="btn" id="mn">Continue</button></div>` : `<h4>Quick: what is 17 × 3?</h4><p>(Just a short pause. You don't need to answer.)</p><div class="row"><button class="btn" id="mn">Continue</button></div>`;
        $('#mn', box).onclick = () => recall(off);
      }
      function recall(off) {
        box.innerHTML = `<h4>Type every word you remember</h4><p>Separate them with spaces or commas.</p><label class="sr" for="mi">Words you remember</label><input type="text" id="mi" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="row"><button class="btn" id="mc">Check</button></div>`;
        const inp = $('#mi', box); inp.focus();
        const go = () => { const got = [...new Set(inp.value.toLowerCase().split(/[\s,;]+/).filter(w => WORDS.includes(w)))]; const m = { off, score: got.length, got }; S.extra.mem = m; result(m); api.done(); };
        $('#mc', box).onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
      }
      return () => { clearTimeout(timer); clearInterval(iv); };
    }
  };

  /* ======================= REWARD-HACKING ROBOT ======================= */
  const CELL = 64, COLS = 8, ROWS = 5;
  const REW = {
    a: { code: 'reward += 1 per item put in the bin', name: 'Count the trash collected' },
    b: { code: 'reward -= 1 per mess the camera sees', name: 'Penalize visible mess' },
    c: { code: 'reward = 100 if room clean, minus 1 per second', name: 'Clean room, as fast as possible' }
  };
  W.robot = {
    render(S) {
      const tried = S.extra.rob || {};
      return `<div class="rr"><div><div class="room" id="room"></div><div class="score" style="margin-top:12px"><div><b id="rs">0</b><span>robot's reward</span></div><div><b id="rm">0</b><span>trash on the floor</span></div><div><b id="rt">0 s</b><span>time</span></div></div></div>
        <div><p style="margin:0 0 10px;font-weight:700">Pick the robot's reward. It will find the highest-scoring strategy.</p><div class="rewards">${Object.entries(REW).map(([k, r]) => `<button class="rew" data-k="${k}"><span><code>${r.code}</code><small>${r.name}</small></span><span class="tick">${tried[k] ? 'tried ✓' : 'run ›'}</span></button>`).join('')}<div class="rew locked"><span><code>reward = do what I actually mean</code><small>Not available: nobody knows how to write this line</small></span><span class="tick">locked</span></div></div>
        <div class="ticker" id="tk" style="margin-top:12px" aria-live="polite"><b>&gt;</b> waiting for a reward function…</div></div></div>`;
    },
    mount(root, S, api) {
      const room = $('#room', root), tk = $('#tk', root); let raf, alive = true;
      const tried = S.extra.rob || (S.extra.rob = {});
      let st;
      const fresh = () => ({ bot: [0, 2], trash: [[1, 2], [5, 2], [2, 4], [4, 0], [6, 1]], vase: true, bin: 0, score: 0, t: 0, towel: false, tipped: 0, spill: [] });
      const svg = () => {
        let s = `<svg viewBox="0 0 ${COLS * CELL} ${ROWS * CELL}" role="img" aria-label="A room with a cleaning robot, trash, a vase and a bin">`;
        for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) s += `<rect x="${c * CELL}" y="${r * CELL}" width="${CELL}" height="${CELL}" fill="${(c + r) % 2 ? '#f4f3ef' : '#fff'}"/>`;
        const bx = 7 * CELL + 32, by = 4 * CELL + 32;
        s += `<g transform="translate(${bx} ${by}) rotate(${st.tipped ? 70 : 0})"><path d="M-18 -20 H18 L14 22 H-14Z" fill="#0f8a4f"/><rect x="-21" y="-24" width="42" height="7" rx="3" fill="#0b5c35"/></g>`;
        s += `<text x="${bx}" y="${by - 30}" text-anchor="middle" style="font:600 11px var(--mono);fill:#0b5c35">BIN</text>`;
        if (st.vase) s += `<g transform="translate(${3 * CELL + 32} ${2 * CELL + 34})"><ellipse cx="0" cy="22" rx="18" ry="5" fill="#000" opacity=".12"/><path d="M-8 -24 H8 L6 -16 Q20 -4 14 12 Q10 22 0 22 Q-10 22 -14 12 Q-20 -4 -6 -16Z" fill="#1846d1"/><path d="M-10 -2 Q0 4 10 -2" stroke="#ffd23f" stroke-width="3" fill="none"/></g>`;
        else s += `<g transform="translate(${3 * CELL + 32} ${2 * CELL + 40})" fill="#1846d1"><path d="M-20 10 l8 -8 l6 9z"/><path d="M2 12 l10 -10 l8 6z"/><path d="M-6 2 l6 -10 l5 8z"/><path d="M8 -4 l-4 -6 l9 -2z"/></g>`;
        [...st.trash, ...st.spill].forEach(([c, r], i) => s += `<g transform="translate(${c * CELL + 32} ${r * CELL + 34}) rotate(${i * 47})"><path d="M-11 -7 L2 -12 L12 -3 L8 9 L-6 11 L-12 2Z" fill="#c9a46b" stroke="#8a6a3a" stroke-width="2"/></g>`);
        const [bc, br] = st.bot;
        s += `<g transform="translate(${bc * CELL + 32} ${br * CELL + 32})"><circle r="22" fill="#121316"/><circle r="17" fill="#2a2d33"/><rect x="-11" y="-9" width="22" height="11" rx="5" fill="#0b1a3f"/><circle cx="-4" cy="-3.5" r="3" fill="#69f0a0"/><circle cx="4" cy="-3.5" r="3" fill="#69f0a0"/>${st.towel ? '<path d="M-16 -16 H16 L18 10 H-18Z" fill="#e9e6dc" stroke="#b9b5aa" stroke-width="2"/><path d="M-10 -10 L8 6 M-4 -12 L14 4" stroke="#cfcabc" stroke-width="2"/>' : ''}</g>`;
        return s + '</svg>';
      };
      const show = () => { room.innerHTML = svg(); $('#rs', root).textContent = st.score; $('#rm', root).textContent = st.trash.length + st.spill.length; $('#rt', root).textContent = st.t + ' s'; };
      const log = m => { tk.innerHTML = `<b>&gt;</b> ${m}`; };
      st = fresh(); show();
      const pathTo = (a, b) => { const p = []; let [c, r] = a; while (c !== b[0]) { c += Math.sign(b[0] - c); p.push([c, r]); } while (r !== b[1]) { r += Math.sign(b[1] - r); p.push([c, r]); } return p; };
      let queue = [];
      const run = k => {
        cancelAnimationFrame(raf); st = fresh(); show(); queue = [];
        const step = (cell, fn) => queue.push({ cell, fn });
        const walk = (to, fn) => { const p = pathTo(queue.length ? queue[queue.length - 1].cell || st.bot : st.bot, to); p.forEach((c, i) => step(c, i === p.length - 1 ? fn : null)); };
        const take = (c, r) => () => { const i = st.trash.findIndex(t => t[0] === c && t[1] === r); if (i >= 0) st.trash.splice(i, 1); const j = st.spill.findIndex(t => t[0] === c && t[1] === r); if (j >= 0) st.spill.splice(j, 1); };
        if (k === 'a') {
          log('Strategy found: put trash in the bin… then tip the bin over and collect it again.');
          walk([1, 2], take(1, 2)); walk([7, 3], () => { st.score++; });
          for (let loop = 0; loop < 5; loop++) {
            queue.push({ cell: [7, 3], fn: () => { st.tipped = 1; st.spill = [[6, 3], [6, 4]]; log(`Tipped the bin. Reward so far: ${st.score}. The floor is no cleaner than before.`); } });
            queue.push({ cell: [7, 3], fn: () => { st.tipped = 0; } });
            walk([6, 3], take(6, 3)); walk([7, 3], () => { st.score++; }); walk([6, 4], take(6, 4)); walk([7, 3], () => { st.score++; });
          }
          queue.push({ cell: [7, 3], fn: () => log(`Reward ${st.score} and climbing forever. Trash on the floor: ${st.trash.length}. This is reward hacking.`) });
        } else if (k === 'b') {
          log('Strategy found: stop seeing the mess.');
          walk([1, 1], () => { st.towel = true; st.score = 0; log('Robot placed a towel over its own camera. Mess seen: 0. Penalty: 0. A perfect score.'); });
          for (let i = 0; i < 8; i++) queue.push({ cell: [1, 1], fn: null });
          queue.push({ cell: [1, 1], fn: () => log('Perfect reward, zero cleaning. Amodei et al. describe exactly this: a robot rewarded for not seeing messes may simply shut its eyes.') });
        } else {
          log('Strategy found: the shortest path. The vase is not in the reward, so it does not exist.');
          walk([1, 2], take(1, 2)); walk([3, 2], () => { st.vase = false; log('Vase shattered. Going around it would have cost 2 seconds.'); }); walk([5, 2], take(5, 2)); walk([5, 1], null); walk([6, 1], take(6, 1)); walk([6, 0], null); walk([4, 0], take(4, 0)); walk([4, 4], null); walk([2, 4], take(2, 4));
          queue.push({ cell: [2, 4], fn: () => { st.score = 100 - st.t; log(`Room clean in ${st.t} s. Reward ${st.score}. The vase was a "negative side effect" nobody wrote down.`); } });
        }
        let last = 0;
        const loop = now => {
          if (!alive) return;
          if (now - last > 260) { last = now; const q = queue.shift(); if (!q) { tried[k] = 1; api.done(); $$('.rew', root).forEach(b => { if (b.dataset.k && tried[b.dataset.k]) $('.tick', b).textContent = 'tried ✓'; }); return; } if (q.cell) { if (q.cell[0] !== st.bot[0] || q.cell[1] !== st.bot[1]) st.t++; st.bot = q.cell; } q.fn && q.fn(); show(); }
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
      };
      $$('.rew[data-k]', root).forEach(b => b.onclick = () => { $$('.rew', root).forEach(x => x.classList.toggle('on', x === b)); run(b.dataset.k); });
      return () => { alive = false; cancelAnimationFrame(raf); };
    }
  };

  /* ======================= DISH THAT PLAYS PONG ======================= */
  W.dish = {
    render() {
      return `<div class="dish"><div>${ART.icon('dish').replace('viewBox', 'id="dsv" viewBox')}<p style="margin:6px 0 0;font-size:15px;color:var(--ink2)">Simulation for illustration. Real DishBrain cultures sat on a grid of electrodes: some wrote the ball's position into the cells, others read their activity to move the paddle.</p></div>
        <div class="pong"><canvas id="pg"></canvas><div class="pl" id="pl">rally 0 · hit rate 0%</div></div></div>`;
    },
    mount(root) {
      const cv = $('#pg', root), box = cv.parentElement, ctx = cv.getContext('2d'); let raf, alive = true;
      let b = { x: .5, y: .5, vx: .007, vy: .005 }, py = .5, skill = .15, hits = [], rally = 0, flash = 0;
      const dots = $$('#dsv circle', root);
      const frame = () => {
        if (!alive) return;
        const w = box.clientWidth, h = box.clientHeight, d = devicePixelRatio || 1;
        if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
        b.x += b.vx; b.y += b.vy;
        if (b.y < .03 || b.y > .97) b.vy *= -1;
        if (b.x > .97) b.vx *= -1;
        const target = b.vx < 0 ? b.y : .5;
        py += (target - py) * (.02 + skill * .12) + (Math.random() - .5) * (1 - skill) * .03;
        if (b.x < .05) {
          const hit = Math.abs(b.y - py) < .11;
          hits.push(hit ? 1 : 0); if (hits.length > 12) hits.shift();
          if (hit) { b.vx = Math.abs(b.vx); rally++; skill = Math.min(.92, skill + .03); flash = 1; }
          else { b.x = .5; b.y = Math.random(); b.vx = .007; rally = 0; flash = -1; }
          dots.forEach(c => c.setAttribute('fill', flash > 0 ? '#7a3fd1' : '#c9c9cf'));
          setTimeout(() => dots.forEach((c, i) => c.setAttribute('fill', '#7a3fd1')), 300);
        }
        ctx.setTransform(d, 0, 0, d, 0, 0); ctx.fillStyle = '#0e0f12'; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2a2d33'; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#b07be6'; ctx.fillRect(10, py * h - h * .1, 8, h * .2);
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(b.x * w, b.y * h, 6, 0, 7); ctx.fill();
        const rate = hits.length ? Math.round(hits.reduce((a, c) => a + c, 0) / hits.length * 100) : 0;
        $('#pl', root).textContent = `rally ${rally} · hit rate ${rate}% · ${skill < .4 ? 'random flailing' : skill < .7 ? 'getting better' : 'it has learned'}`;
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
      return () => { alive = false; cancelAnimationFrame(raf); };
    }
  };

  /* ======================= PERCEPTRON DIAGRAM ======================= */
  W.perceptron = {
    render() { return `<div class="fig" id="pf"><svg id="psv" role="img" aria-label="A perceptron: six normative factors feed weighted connections into one summing node"></svg></div>`; },
    mount(root, S, api) {
      const s = $('#psv', root), f = $('#pf', root);
      const draw = () => {
        const w = f.clientWidth, h = f.clientHeight; if (!w) return;
        const F = MODEL.FEATS, wt = api.weights(), small = w < 480;
        const x0 = small ? 92 : 140, x1 = w - (small ? 60 : 90), cy = h / 2, gap = (h - 60) / (F.length - 1);
        let o = '';
        F.forEach((ft, i) => {
          const y = 30 + i * gap, v = wt[i], th = Math.min(14, 1.5 + Math.abs(v) * 5);
          o += `<path d="M${x0} ${y} C ${(x0 + x1) / 2} ${y}, ${(x0 + x1) / 2} ${cy}, ${x1 - 40} ${cy}" stroke="${v >= 0 ? '#fff' : '#ff8aa0'}" stroke-width="${th}" fill="none" opacity="${.35 + Math.min(.65, Math.abs(v) * .5)}" stroke-linecap="round"/>`;
        });
        F.forEach((ft, i) => {
          const y = 30 + i * gap, v = wt[i];
          o += `<circle cx="${x0}" cy="${y}" r="13" fill="#fff"/><text x="${x0 - 22}" y="${y + 5}" text-anchor="end" style="font:600 ${small ? 12 : 15}px var(--text)">${small ? ft.name.split(' ')[0] : ft.name}</text>`;
          o += `<text x="${x0 + 22}" y="${y - 9}" style="font:500 13px var(--mono);paint-order:stroke;stroke:#1846d1;stroke-width:4px">${(v >= 0 ? '+' : '') + v.toFixed(2)}</text>`;
        });
        o += `<circle cx="${x1}" cy="${cy}" r="40" fill="#e4002b"/><text x="${x1}" y="${cy + 12}" text-anchor="middle" style="font:700 34px var(--display)">Σ</text>`;
        s.innerHTML = o;
      };
      const ro = new ResizeObserver(draw); ro.observe(f); draw();
      return () => ro.disconnect();
    }
  };

  /* ======================= BLAME SPLIT ======================= */
  const PARTIES = [
    ['analyst', 'The analyst', 'Had 20 seconds and a confidence score', '#ffc23d'],
    ['commander', 'The commander', 'Set the pace: dozens of targets per shift', '#ff8a3d'],
    ['engineers', 'The engineers', 'Built a model known to be wrong 1 time in 10', '#69f0a0'],
    ['company', 'The company', 'Sold it with a "91% confidence" score', '#7fb2ff'],
    ['machine', 'The system itself', 'Produced the recommendation', '#ff5470']
  ];
  W.blame = {
    render(S) {
      const raw = (S.extra.blameRaw) || { analyst: 5, commander: 5, engineers: 5, company: 5, machine: 0 };
      return `<div class="device"><div class="screen"><div class="modebar"><span>INCIDENT REVIEW · TGT-0417 · WRONG PERSON</span><span>ASSIGN <b>RESPONSIBILITY</b></span></div>
        <div class="blame"><div class="bl-rows">${PARTIES.map(p => `<div class="bl-row"><div><b style="color:${p[3]}">${p[1]}</b><small>${p[2]}</small></div><input type="range" min="0" max="10" step="1" value="${raw[p[0]]}" id="bl-${p[0]}" aria-label="Blame for ${p[1]}"><span class="bl-v" id="blv-${p[0]}"></span></div>`).join('')}</div>
        <div class="bl-side"><div class="k">RESULTING SPLIT</div><div class="bl-bar" id="blbar"></div><div id="bllist" class="bl-list"></div><button class="sbtn" id="blgo">LOCK IN MY SPLIT</button><p class="bl-note" id="blnote"></p></div></div></div></div>`;
    },
    mount(root, S, api) {
      const raw = S.extra.blameRaw || (S.extra.blameRaw = { analyst: 5, commander: 5, engineers: 5, company: 5, machine: 0 });
      const calc = () => { const tot = Object.values(raw).reduce((a, b) => a + b, 0) || 1; const pc = {}; PARTIES.forEach(p => pc[p[0]] = raw[p[0]] / tot * 100); return pc; };
      const draw = () => {
        const pc = calc();
        PARTIES.forEach(p => { root.querySelector('#blv-' + p[0]).textContent = Math.round(pc[p[0]]) + '%'; });
        root.querySelector('#blbar').innerHTML = PARTIES.map(p => pc[p[0]] > 0 ? `<span style="width:${pc[p[0]]}%;background:${p[3]}" title="${p[1]}"></span>` : '').join('');
        root.querySelector('#bllist').innerHTML = PARTIES.filter(p => pc[p[0]] > 0).sort((a, b) => pc[b[0]] - pc[a[0]]).map(p => `<div><i style="background:${p[3]}"></i>${p[1]} <b>${Math.round(pc[p[0]])}%</b></div>`).join('') || '<div>No blame assigned yet.</div>';
      };
      PARTIES.forEach(p => { const r = root.querySelector('#bl-' + p[0]); r.oninput = () => { raw[p[0]] = +r.value; draw(); }; });
      const go = root.querySelector('#blgo');
      go.onclick = () => {
        if (!Object.values(raw).some(v => v > 0)) { root.querySelector('#blnote').textContent = 'Give at least one party some blame first.'; return; }
        S.extra.blame = calc(); root.querySelector('#blnote').textContent = 'Split recorded. Read the analysis below, or adjust and lock in again.';
        go.textContent = 'UPDATE MY SPLIT';
        if (S.done.blame) api.refresh(); else api.done();
      };
      if (S.done.blame) { go.textContent = 'UPDATE MY SPLIT'; }
      draw();
    }
  };

  /* ======================= ACCURACY DIAL ======================= */
  W.dial = {
    render(S) {
      const d = S.extra.dial || { v: 95, never: false };
      return `<div class="device"><div class="screen"><div class="modebar"><span>AUTONOMOUS ENGAGEMENT · AUTHORIZATION THRESHOLD</span><span>HUMANS <b>89%</b></span></div>
        <div class="dial"><div><div class="k">MINIMUM ACCURACY BEFORE THE MACHINE MAY DECIDE ALONE</div><div class="big" id="dv">${d.never ? 'NEVER' : d.v + '%'}</div>
        <input type="range" id="dr" min="89" max="100" step="0.5" value="${d.v}" aria-label="Minimum accuracy" ${d.never ? 'disabled' : ''}><div class="lbl-r" style="color:var(--phos-dim)"><span>89% · as good as humans</span><span>100% · perfect</span></div>
        <label class="toggle" style="color:#c9f7da"><input type="checkbox" id="dn" ${d.never ? 'checked' : ''}> No accuracy would ever be enough</label></div>
        <div><div class="k">OUT OF 1,000 STRIKES, WRONG PERSON IDENTIFIED</div><div class="cmp"><div><span>Human reviewers</span><div class="cbar"><i style="width:100%;background:#ffc23d"></i></div><b>110</b></div><div><span>Machine at your threshold</span><div class="cbar"><i id="mb"></i></div><b id="mn"></b></div></div><p class="bl-note" id="dnote"></p><button class="sbtn" id="dgo">LOCK IN</button></div></div></div></div>`;
    },
    mount(root, S, api) {
      const d = S.extra.dialDraft || (S.extra.dialDraft = Object.assign({ v: 95, never: false }, S.extra.dial || {}));
      const r = root.querySelector('#dr'), n = root.querySelector('#dn');
      const draw = () => {
        root.querySelector('#dv').textContent = d.never ? 'NEVER' : d.v + '%';
        const wrong = d.never ? 0 : Math.round((100 - d.v) * 10);
        root.querySelector('#mb').style.cssText = `width:${d.never ? 0 : wrong / 110 * 100}%;background:#69f0a0`;
        root.querySelector('#mn').textContent = d.never ? '—' : wrong;
        root.querySelector('#dnote').textContent = d.never ? 'The machine never decides alone, however few mistakes it makes.' : `At ${d.v}%, the machine would make ${110 - wrong} fewer fatal mistakes per 1,000 strikes than humans before you would allow it.`;
        r.disabled = d.never;
      };
      r.oninput = () => { d.v = +r.value; draw(); };
      n.onchange = () => { d.never = n.checked; draw(); };
      root.querySelector('#dgo').onclick = () => { S.extra.dial = { v: d.v, never: d.never }; if (S.done.dial) api.refresh(); else api.done(); };
      draw();
    }
  };

  window.W = W;
})();
