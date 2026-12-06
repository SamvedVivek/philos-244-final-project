/* Engine: scene rendering, navigation, conclusion. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const { R } = CONTENT;
  const KEY = 'aimt-v3';
  const blank = () => ({ i: 0, ans: {}, extra: {}, done: {} });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || 'null') || {}); } catch (e) { S = blank(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };

  const stage = $('#stage');
  let cleanup = null;

  /* ---------- helpers ---------- */
  const punched = SCENES.filter(s => s.options || s.need === 'done');
  const HOW = {
    strike: ['Press Begin shift: a 20-second clock starts', 'Open intel if you want more information', 'Veto, hold the red button to authorize, or let the clock run out'],
    blame: ['Move each slider to assign a share of the blame', 'Watch the split update as percentages', 'Press Lock in my split'],
    dial: ['Drag the dial to your minimum accuracy, or tick Never', 'Compare the mistakes per 1,000 strikes', 'Press Lock in'],
    petrov: ['Wait a moment for the alarm', 'Choose what to report', 'Read what really happened'],
    patriot: ['Press Start watch: a 9-second clock starts', 'Check more information if you want', 'Hold fire, engage, or let the system decide']
  };
  const needOf = sc => sc.need || (sc.options ? 'answer' : null);
  const ready = sc => { const n = needOf(sc); return !n || (n === 'answer' ? !!S.ans[sc.id] : !!S.done[sc.id]); };
  const chName = n => CH[n].name;
  function howHTML(sc) {
    const st = HOW[sc.id]; if (!st) return '';
    const fin = ready(sc), cur = fin ? 2 : 0;
    return `<div class="howbar" aria-label="How this screen works"><span class="hb-l">How this screen works</span><ol>${st.map((t, k) => { const ok = k < cur || (fin && k === 2); return `<li class="${ok ? 'ok' : ''} ${k === cur && !ok ? 'cur' : ''}"><i>${ok ? '✓' : k + 1}</i><span>${t}</span></li>`; }).join('')}</ol>${fin && revealHTML(sc) ? '<button class="hb-go" data-jump>Jump to the explanation ↓</button>' : ''}</div>`;
  }
  function updateHow(sc) {
    const h = $('.howbar', stage); if (!h) return;
    h.outerHTML = howHTML(sc);
    const j = $('[data-jump]', stage);
    if (j) j.onclick = () => { const r = $('.reveal', stage); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  }
  const api = sc => ({
    S,
    choose: (id, extra) => choose(sc, id, extra),
    done: () => { if (!S.done[sc.id]) { S.done[sc.id] = 1; save(); if (SCENES[S.i] === sc) { renderReveal(sc); updateHow(sc); chrome(); } } },
    refresh: () => { if (SCENES[S.i] === sc) { renderReveal(sc); updateHow(sc); } },
    save
  });

  /* ---------- rendering ---------- */
  function optsHTML(sc) {
    if (sc.hideOpts || !sc.options) return '';
    const a = S.ans[sc.id];
    return `<div class="act"><p class="q">${sc.q}</p>${sc.options.map((o, k) => `<button class="opt ${a === o.id ? 'sel' : a ? 'dim' : ''}" data-o="${o.id}" aria-pressed="${a === o.id}"><span class="bub">${a === o.id ? '✓' : String.fromCharCode(65 + k)}</span><span><span class="ol">${o.label}</span>${o.sub ? `<span class="os">${o.sub}</span>` : ''}</span></button>`).join('')}
      ${a ? `<button class="change" data-change>Change my answer</button>` : `<p class="hint">Press ${sc.options.map((_, k) => String.fromCharCode(65 + k)).join(', ')} on your keyboard, or tap an answer.</p>`}</div>`;
  }
  function revealHTML(sc) {
    if (!sc.reveal) return '';
    const a = S.ans[sc.id];
    if (a) return sc.reveal(sc.options.find(o => o.id === a), S);
    if (sc.need === 'done' && S.done[sc.id]) return sc.reveal(null, S);
    return '';
  }
  const body = sc => typeof sc.body === 'function' ? sc.body(S, api(sc)) : (sc.body || '');

  function sceneHTML(sc) {
    if (sc.kind === 'intro') return introHTML();
    if (sc.kind === 'opener') return openerHTML(sc);
    if (sc.kind === 'final') return finalHTML();
    const art = sc.widget ? W[sc.widget].render(S) : sc.art ? sc.art(S) : '';
    return `<article class="scene" data-id="${sc.id}">${howHTML(sc)}
      ${art ? `<div class="art">${art}</div>` : ''}
      <div class="copy ${sc.options && !sc.hideOpts ? '' : 'solo'}"><div class="text"><p class="where">${chName(sc.ch)} · part ${sc.ch} of ${CH.length - 2}</p><h2 tabindex="-1">${sc.title}</h2>${body(sc)}</div>${optsHTML(sc)}</div>
      <div class="rslot">${revealHTML(sc)}</div></article>`;
  }

  function introHTML() {
    const any = Object.keys(S.ans).length;
    return `<article class="scene"><div class="hero"><div><p class="where">A public philosophy project · PHIL 244 · AI in war</p><h1 tabindex="-1">The AI Morality Test</h1>
      <p class="lead">${punched.length} decisions about machines that help decide who lives and dies in war. Approve a strike against the clock, decide whether a weapon may choose alone, and stand in the operators’ shoes in 1983 and 2003. There are no right answers.</p>
      <div class="row"><button class="btn pri" data-go="1">${any ? 'Continue where I left off' : 'Begin the test'} ›</button><button class="btn" data-open="chapters">Choose a chapter</button>${any ? '<button class="btn" data-reset>Start over</button>' : ''}</div>
      <p class="meta">${CH.length - 2} chapters · about 10 minutes · ${punched.length} decisions</p></div>
      <div class="heroart video" role="region" aria-labelledby="vidh"><p class="where" id="vidh">Start here: our project video</p><div class="vframe"><iframe src="https://www.youtube-nocookie.com/embed/MNF0tZ-CuKE" title="PHILOS 244 Final Project Video" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="src">Can’t see the player? <a href="https://youtu.be/MNF0tZ-CuKE" target="_blank" rel="noopener">Watch it on YouTube</a>.</p></div></div>
      <div class="thesis"><p class="where">The question running through every chapter</p><p class="tq">AI does not remove moral decisions. It moves them: earlier (into code written years before), to other people (engineers, companies, whoever sets the pace of the war), and away from the people they affect. So the question is not only “is this AI good?” but <b>who decided, when, and can anyone still refuse?</b></p></div>
      <ol class="steps4 three"><li><b>Read</b> a short military situation</li><li><b>Choose</b> what you would do</li><li><b>See</b> what philosophers say, and what really happened</li></ol></article>`;
  }

  function openerHTML(sc) {
    const c = CH[sc.ch];
    const list = SCENES.filter(s => s.ch === sc.ch && s.kind !== 'opener').map(s => s.title).join(' · ');
    return `<article class="scene" data-id="${sc.id}"><div class="opener" style="background:${c.col}"><div><p class="part">Part ${sc.ch} of ${CH.length - 2} · ${c.sub}</p><h2 tabindex="-1">${c.name}</h2>${sc.body}</div><div>${ART.icon(c.icon)}</div></div>
      <div class="copy solo"><div class="text">${c.thread ? `<p class="thread"><b>The thread:</b> ${c.thread}</p>` : ''}<p style="color:var(--mute);margin:0">In this chapter: ${list}</p></div></div></article>`;
  }

  /* ---------- conclusion ---------- */
  function finalHTML() {
    return `<article class="scene" data-id="card">
      <p class="where">Conclusion</p><h2 tabindex="-1">What the test was really asking</h2>
      <p class="lead" style="font-size:19px;max-width:62ch">Every chapter put a machine between a person and a decision to use force. Here is the argument those decisions add up to.</p>
` + `      <section class="sec"><h3>What this test argues</h3><p><b>Thesis.</b> AI does not take the decision to use force out of human hands. It relocates it: earlier in time, to people far from the battlefield, and out of reach of the people it is used against. The ethics of military AI therefore has to ask who decided, when, and whether anyone can still refuse.</p>
        <div class="toolkit"><div class="tk"><b>Earlier</b><span>The accuracy threshold and the planner’s scoring rule (chapter 2) are set months before any strike. Code turns a judgment in the moment into a policy applied to every case.</span></div><div class="tk"><b>To someone else</b><span>The 20-second analyst (chapter 1) and the 2003 air-defense crews (chapter 3) acted on choices really made by whoever built the system, trained the crews and set the pace.</span></div><div class="tk"><b>Away from those affected</b><span>The man on the target list (chapter 1) and the aircrew the system misidentified (chapter 3) were bound by decisions they could not see, question or reverse.</span></div></div>
        <p><b>The strongest objection.</b> A consequentialist will say: who cares who decided, if the machine decides better? If autonomous mode makes fewer mistakes (chapter 2), insisting on human authority costs innocent lives.</p>
        <p><b>Reply.</b> Being "better" is itself a judgment someone made, measured against an objective someone chose, on test data someone selected. The targeting aid graded its own confidence at 91%; the Oko satellites rated themselves "reliability: highest"; the 2003 system was usually right, until it wasn’t. Keeping someone able to refuse is not nostalgia for human judgment. It is the only check on a mistake built into the system itself. Petrov is the proof case: the outcome was good because a human could still say no.</p></section>
      <section class="sec"><h3>Questions for discussion</h3><ol style="max-width:72ch"><li>Is "a human made the final decision" a moral safeguard or a way to move blame? Use the 20-second strike.</li><li>What accuracy number did you choose, and what does it say about whether your objection to autonomous weapons is about outcomes or principle?</li><li>Petrov doubted his machine in 1983; the 2003 crews trusted theirs. How should training balance trust and doubt?</li></ol></section>
      <details class="fold" id="sources"><summary>Sources (${REFS.length})</summary><p>Course readings and lecture slides are marked with an asterisk.</p><ol class="refs">${REFS.map(x => `<li>${x}</li>`).join('')}</ol></details>
      <section class="sec" id="credits"><h3>About this project</h3><p>Made for PHIL 244 as a piece of public philosophy: an interactive test that puts ordinary people in the decisions military AI creates, then shows how ethical theories judge them. Interaction design inspired by Nicky Case’s <a href="https://ncase.me/trust/">The Evolution of Trust</a>. All scenarios marked fictional are invented; real cases are cited.</p>
        ${teamDone ? `<h4 style="margin:18px 0 8px">Team contributions</h4><div class="credit">${TEAM.map(m => `<div><b>${m[0]}</b><span>${m[1]}</span></div>`).join('')}</div>` : ''}
        </section>
      <div class="row" style="margin-top:28px"><button class="btn" data-reset>Take the test again</button></div></article>`;
  }

  /* ---------- references ---------- */
  const REFS = [
    'Additional Protocol I to the Geneva Conventions (1977), Arts. 51, 57.',
    'Abraham, Y. (2024). “Lavender”: The AI machine directing Israel’s bombing spree in Gaza. +972 Magazine.',
    'Arkin, R. (2009). Governing Lethal Behavior in Autonomous Robots. CRC Press.',
    'Asaro, P. (2012). On banning autonomous weapon systems. International Review of the Red Cross.',
    'Aviles-Meza, E. Foundations (PHIL 244 lecture slides).*',
    'BBC News (2013). Stanislav Petrov: The man who may have saved the world.',
    'Belfer Center. Ethical Imperatives for Lethal Autonomous Weapons.',
    'Brennan Center for Justice. The Military’s Use of AI, Explained.',
    'Defense Science Board (2005). Report of the Task Force on Patriot System Performance. U.S. Department of Defense.',
    'Elish, M. C. (2019). Moral Crumple Zones. Engaging Science, Technology, and Society.',
    '<i>Ethical Theory</i>, chs. 1–2 (Routledge): Foot, Thomson, Williams, Nozick, Parfit, Scanlon, Rachels.*',
    'Floridi, L. et al. (2018). AI4People: An Ethical Framework for a Good AI Society. Minds and Machines.*',
    'Fogarty, W. (1988). Formal Investigation into the Circumstances Surrounding the Downing of Iran Air Flight 655. U.S. Navy.',
    'Foot, P. (1967). The Problem of Abortion and the Doctrine of the Double Effect. Oxford Review.*',
    'Hawley, J. (2017). Patriot Wars: Automation and the Patriot Air and Missile Defense System. Center for a New American Security.',
    'ICRC (2021). ICRC position on autonomous weapon systems. <a href="https://www.icrc.org/en/document/icrc-position-autonomous-weapon-systems">icrc.org</a>',
    'Matthias, A. (2004). The responsibility gap. Ethics and Information Technology.',
    'Nozick, R. (1974). Anarchy, State, and Utopia.*',
    'NPR (2021). A U.N. report suggests Libya saw the first battlefield killing by an autonomous drone. <a href="https://www.npr.org/2021/06/01/1002196245/a-un-report-suggests-libya-saw-the-first-battlefield-killing-by-an-autonomous-d">npr.org</a>',
    'Risko, E. & Gilbert, S. (2016). Cognitive Offloading. Trends in Cognitive Sciences.*',
    'Santoni de Sio, F. & van den Hoven, J. (2018). Meaningful Human Control over Autonomous Systems. Frontiers in Robotics and AI. <a href="https://www.frontiersin.org/journals/robotics-and-ai/articles/10.3389/frobt.2018.00015/full">frontiersin.org</a>',
    'Scanlon, T. M. (2010). Moral Dimensions.*',
    'Serhan, Y. (2024). TIME, on AI in Gaza and Ukraine. <a href="https://time.com/7202584/gaza-ukraine-ai-warfare/">time.com</a>',
    'Sparrow, R. (2007). Killer Robots. Journal of Applied Philosophy.',
  ];
  /* EDIT THESE BEFORE SUBMITTING */
  const TEAM = [
    ['Team member 1', 'Role and contributions'],
    ['Team member 2', 'Role and contributions'],
    ['Team member 3', 'Role and contributions'],
    ['Team member 4', 'Role and contributions']
  ];
  const teamDone = TEAM.some(m => !/^Team member/.test(m[0]));

  /* ---------- mount & bind ---------- */
  function render(focus = true) {
    if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; }
    S.i = Math.max(0, Math.min(SCENES.length - 1, S.i));
    const sc = SCENES[S.i];
    stage.innerHTML = sceneHTML(sc);
    const root = $('.scene', stage);
    if (sc.widget) { try { cleanup = W[sc.widget].mount(root, S, api(sc)) || null; } catch (e) { console.error(e); } }
    bind(root, sc); updateHow(sc);
    chrome(); save();
    try { if (location.hash.slice(1) !== sc.id) history.replaceState(null, '', '#' + sc.id); } catch (e) { }
    if (focus) { window.scrollTo(0, 0); const h = $('h1,h2', root); if (h) h.focus({ preventScroll: true }); }
  }
  function bind(root, sc) {
    $$('.opt', root).forEach(b => b.onclick = () => choose(sc, b.dataset.o));
    const ch = $('[data-change]', root); if (ch) ch.onclick = () => { delete S.ans[sc.id]; render(false); };
    $$('[data-go]', root).forEach(b => b.onclick = () => go(Object.keys(S.ans).length ? firstOpen() : 1));
    $$('[data-reset]', root).forEach(b => b.onclick = reset);
    $$('[data-open]', root).forEach(b => b.onclick = () => openDrawer());
  }
  const firstOpen = () => { const k = SCENES.findIndex((s, i) => i > 0 && !ready(s)); return k < 0 ? SCENES.length - 1 : k; };

  function renderReveal(sc) {
    const root = $('.scene', stage); if (!root) return;
    const slot = $('.rslot', root); if (slot) slot.innerHTML = revealHTML(sc);
  }
  function choose(sc, id, extra) {
    if (S.ans[sc.id] && !sc.hideOpts) return;
    S.ans[sc.id] = id;
    if (extra) S.extra[sc.id + '_x'] = extra;
    const o = sc.options.find(x => x.id === id);
    save();
    const root = $('.scene', stage);
    const act = $('.act', root); if (act) act.outerHTML = optsHTML(sc);
    bind(root, sc);
    if (sc.onChoose) try { sc.onChoose(o, root); } catch (e) { console.error(e); }
    renderReveal(sc); updateHow(sc); chrome();
    const rv = $('.reveal', stage);
    if (rv) setTimeout(() => rv.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }), 250);
  }

  /* ---------- chrome: strip, nav, chapters ---------- */
  function chrome() {
    const sc = SCENES[S.i];
    $('#strip').innerHTML = punched.map(s => `<i class="${S.ans[s.id] || S.done[s.id] ? 'on' : ''} ${s === sc ? 'now' : ''}" title="${s.title}"></i>`).join('') + `<span class="strip-n">${punched.filter(s => S.ans[s.id] || S.done[s.id]).length}/${punched.length}</span>`;
    $('#back').disabled = S.i === 0;
    const nx = $('#next'), ok = ready(sc), last = S.i === SCENES.length - 1;
    nx.disabled = !ok || last;
    nx.innerHTML = sc.kind === 'intro' ? 'Begin ›' : sc.kind === 'opener' ? 'Start chapter ›' : SCENES[S.i + 1] && SCENES[S.i + 1].ch !== sc.ch ? (SCENES[S.i + 1].kind === 'final' ? 'See the conclusion ›' : 'Next chapter ›') : 'Next ›';
    $('#info').textContent = ok ? (sc.ch ? `${chName(sc.ch)}${sc.title ? ' · ' + sc.title : ''}` : 'The AI Morality Test') : needOf(sc) === 'answer' ? 'Make your choice to continue' : 'Finish the activity to continue';
    if ($('#chd').classList.contains('on')) chapters();
  }
  function go(i) { S.i = i; render(); }
  function next() { if (ready(SCENES[S.i]) && S.i < SCENES.length - 1) go(S.i + 1); }
  function back() { if (S.i > 0) go(S.i - 1); }
  function reset() { S = blank(); save(); render(); }

  function chapters() {
    $('#chlist').innerHTML = CH.map((c, n) => {
      const sc = SCENES.filter(s => s.ch === n), q = sc.filter(s => s.options || s.need === 'done'), done = q.filter(s => S.ans[s.id] || S.done[s.id]).length;
      return `<li><button data-j="${SCENES.indexOf(sc[0])}" class="${SCENES[S.i].ch === n ? 'cur' : ''}"><span><b>${n && n < CH.length - 1 ? n + '. ' : ''}${c.name}</b><small>${c.sub}</small></span><span class="ct ${q.length && done === q.length ? 'done' : ''}">${q.length ? `${done}/${q.length}` : ''}</span></button></li>`;
    }).join('');
    $$('#chlist button').forEach(b => b.onclick = () => { closeDrawers(); go(+b.dataset.j); });
  }
  function openDrawer() { const d = $('#chd'); chapters(); d.classList.add('on'); $('#veil').classList.add('on'); d.setAttribute('aria-hidden', 'false'); $('.x', d).focus(); }
  function closeDrawers() { $$('.drawer').forEach(d => { d.classList.remove('on'); d.setAttribute('aria-hidden', 'true'); }); $('#veil').classList.remove('on'); }

  $('#next').onclick = next; $('#back').onclick = back;
  $('#chBtn').onclick = openDrawer;
  $('#home').onclick = () => go(0);
  $('#veil').onclick = closeDrawers; $$('.drawer .x').forEach(b => b.onclick = closeDrawers);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') return closeDrawers();
    const t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.metaKey || e.ctrlKey || e.altKey) return;
    if ($('.drawer.on')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); back(); }
    else {
      const sc = SCENES[S.i]; if (!sc.options || sc.hideOpts || S.ans[sc.id]) return;
      const k = e.key.toUpperCase().charCodeAt(0) - 65;
      if (e.key.length === 1 && k >= 0 && k < sc.options.length) choose(sc, sc.options[k].id);
    }
  });
  window.addEventListener('hashchange', () => { const k = SCENES.findIndex(s => s.id === location.hash.slice(1)); if (k >= 0 && k !== S.i) go(k); });
  const h = SCENES.findIndex(s => s.id === location.hash.slice(1)); if (h >= 0) S.i = h;
  render();
})();
