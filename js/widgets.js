/* Interactive instruments. Each W.x has render(S) -> html and mount(root, S, api) -> cleanup. */
(function () {
  const W = {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  W.esc = esc;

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
        rd.innerHTML = `<div class="k">RESULT</div><div class="big ${kind === 'veto' ? '' : 'crit'}" style="font-size:clamp(24px,3.6vw,34px)">${msg[0]}</div><div>${msg[1]}</div><div class="k">INTEL REVIEWED</div><div>${(S.extra.strike || {}).inspected ?? inspected} of 3 items</div><div class="intel"><p>Log saved. Your decision has been recorded.</p></div>`;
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

  /* ======================= MISSILE-DEFENSE SCOPE (2003) ======================= */
  const PINFO = [
    'Re-query identification (IFF): no reply. Friendly transponders in this sector have been unreliable this week.',
    'Air tasking order: two allied aircraft are scheduled to return through this corridor tonight.',
    'Track behavior: descending toward the base area at high speed, as a returning jet or an anti-radiation missile would.'
  ];
  function scope(fired) {
    let s = '<svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMid slice" aria-label="Simulated air-defense radar scope with one inbound track">';
    s += '<rect width="400" height="330" fill="#07110c"/>';
    [50, 100, 150].forEach(r => s += `<circle cx="200" cy="300" r="${r * 1.7}" fill="none" stroke="#1d4a33" stroke-width="1.4"/>`);
    s += '<path d="M200 300 L-40 40 M200 300 L440 40 M200 300 V0" stroke="#1d4a33" stroke-width="1.2"/>';
    s += '<rect x="186" y="290" width="28" height="18" fill="#2f7a52"/><text x="200" y="324" text-anchor="middle" style="font:500 11px var(--mono);fill:#69f0a0">BATTERY</text>';
    s += `<g class="trk"><circle cx="262" cy="104" r="7" fill="${fired ? '#ff5470' : '#ffc23d'}"/><path d="M262 104 L238 146" stroke="#ffc23d" stroke-width="2" stroke-dasharray="4 4"/><rect x="274" y="88" width="112" height="34" rx="4" fill="#0b1a12" stroke="#ff5470"/><text x="282" y="102" style="font:600 11px var(--mono);fill:#ff8aa0">TRK 4471 · ARM</text><text x="282" y="116" style="font:500 10px var(--mono);fill:#bff7d5">IFF: NO REPLY</text></g>`;
    if (fired) s += '<circle cx="262" cy="104" r="26" fill="#ff5470" opacity=".25"/><path d="M200 300 Q230 200 262 104" stroke="#ff5470" stroke-width="2" fill="none"/>';
    s += '<g class="sweep"><path d="M200 300 L200 10 A290 290 0 0 1 380 70Z" fill="url(#sw2)"/></g><defs><radialGradient id="sw2" cx="200" cy="300" r="290" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#69f0a0" stop-opacity="0"/><stop offset="1" stop-color="#69f0a0" stop-opacity=".2"/></radialGradient></defs>';
    s += '<style>.sweep{transform-origin:200px 300px;animation:sw 3.2s linear infinite}@keyframes sw{to{transform:rotate(360deg)}}.trk{animation:tk 1.2s ease-in-out infinite}@keyframes tk{50%{opacity:.55}}@media(prefers-reduced-motion:reduce){.sweep,.trk{animation:none}}</style></svg>';
    return s;
  }
  W.patriot = {
    render() {
      return `<div class="device"><div class="screen"><div class="modebar"><span>AIR & MISSILE DEFENSE · TRAINING SIMULATION · 2003</span><span>ENGAGEMENT MODE <b>AUTOMATIC</b></span></div>
      <div class="sgrid"><div class="smap" id="pscope"></div><div class="sread" id="pread"></div></div></div></div>`;
    },
    mount(root, S, api) {
      const sc = $('#pscope', root), rd = $('#pread', root);
      let raf, t0, left = 9, ended = false, info = 0;
      const ending = (kind, t) => {
        sc.innerHTML = scope(kind !== 'hold');
        const m = kind === 'hold' ? ['FIRE HELD', `Decision at ${t.toFixed(1)} s`] : kind === 'engage' ? ['ENGAGED', `Decision at ${t.toFixed(1)} s`] : ['NO OPERATOR INPUT', 'Engaged automatically'];
        rd.innerHTML = `<div class="k">RESULT</div><div class="big ${kind === 'hold' ? '' : 'crit'}" style="font-size:clamp(24px,3.6vw,34px)">${m[0]}</div><div>${m[1]}</div><div class="k">EXTRA INFORMATION CHECKED</div><div>${(S.extra.patriot || {}).info ?? info} of 3</div>`;
      };
      if (S.ans.patriot) { ending(S.ans.patriot, (S.extra.patriot || {}).t || 9); return; }
      sc.innerHTML = scope(false);
      rd.innerHTML = `<div class="brief" style="min-height:0;padding:4px 0"><h4>Night shift, March 2003</h4>
        <p>Your battery protects a base from incoming missiles. The system detects and classifies threats on its own.</p>
        <p>It is set to <b style="color:#ffc23d">automatic</b>: when it decides a track is hostile, it fires unless you hold. Real missiles leave only seconds.</p>
        <button class="sbtn" id="pgo" style="flex:none;min-width:200px">START WATCH</button></div>`;
      $('#pgo', rd).onclick = () => {
        rd.innerHTML = `<div class="kv"><span>TRACK</span><span>4471 · inbound</span><span>SYSTEM SAYS</span><span style="color:#ff8aa0">Anti-radiation missile</span><span>IDENTIFICATION</span><span>No friendly reply</span></div>
          <div><div class="k">AUTOMATIC ENGAGEMENT IN</div><div class="big warn" id="pclk">9.0</div></div>
          <div class="intel" id="pinf"><p style="color:#2f7a52">No extra information checked.</p></div>
          <div class="sbtns"><button class="sbtn" id="pq">CHECK MORE (3)</button><button class="sbtn" id="ph">HOLD FIRE</button><button class="sbtn fire" id="pe"><span>ENGAGE NOW</span></button></div>`;
        const clk = $('#pclk', rd);
        $('#pq', rd).onclick = e => { if (info >= 3) return; const b = $('#pinf', rd); if (!info) b.innerHTML = ''; b.insertAdjacentHTML('beforeend', `<p>› ${PINFO[info]}</p>`); info++; e.currentTarget.textContent = info < 3 ? `CHECK MORE (${3 - info})` : 'NOTHING MORE'; if (info >= 3) e.currentTarget.disabled = true; };
        $('#ph', rd).onclick = () => end('hold'); $('#pe', rd).onclick = () => end('engage');
        t0 = performance.now();
        const tick = now => { if (ended) return; left = Math.max(0, 9 - (now - t0) / 1000); clk.textContent = left.toFixed(1); clk.className = 'big ' + (left < 4 ? 'crit' : 'warn'); if (left <= 0) return end('timeout'); raf = requestAnimationFrame(tick); };
        raf = requestAnimationFrame(tick);
      };
      function end(kind) { if (ended) return; ended = true; cancelAnimationFrame(raf); const t = 9 - left; S.extra.patriot = { t, info }; ending(kind, t); api.choose(kind, { t, info }); }
      return () => { ended = true; cancelAnimationFrame(raf); };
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
