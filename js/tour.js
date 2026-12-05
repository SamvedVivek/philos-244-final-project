/* Guided tour: spotlight + explanation card. Main tour on first visit, plus one-time contextual tips. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const KEY = 'aimt-tour-v1';
  let seen = {}; try { seen = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { }
  const mark = k => { seen[k] = 1; try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch (e) { } };

  const TOURS = {
    main: [
      { title: 'Welcome to the AI Morality Test', text: 'This is a short game about hard choices. You will be put in situations where AI makes life-and-death or life-changing decisions, and asked what <b>you</b> would do.<br><br>This 30-second tour shows you how everything works. You can replay it anytime from <b>How it works</b> at the top.' },
      { sel: '.hero .row', title: 'Start here', text: '<b>Begin the test</b> goes through all 5 chapters in order (about 15 minutes). <b>Choose a chapter</b> lets you jump straight to one topic.' },
      { sel: '#tourSteps', title: 'Every screen works the same way', text: '<b>1. Read</b> a short situation. <b>2. Choose</b> what you would do. <b>3. See</b> what philosophers say about your choice, and what happened in real life.<br><br>There are <b>no right or wrong answers</b>. Choose what you honestly think.' },
      { sel: '#strip', title: 'Your punch card', text: 'Each little slot is one decision in the test. It fills in black when you answer. The outlined slot is where you are now.' },
      { sel: '#nbBtn', title: 'The machine is watching', text: 'A tiny learning program studies your answers and works out what you value: saving lives, fairness, privacy, keeping humans in charge. Click here anytime to see what it has learned. At the end, it tries to <b>predict</b> your choices.' },
      { sel: '#chBtn', title: 'Chapters', text: 'Jump to any chapter, in any order. Your answers are saved in this browser, so you can stop and come back.' },
      { sel: '#next', title: 'Moving forward', text: '<b>Next</b> takes you to the next screen. It stays grey until you have answered. <b>Back</b> lets you revisit anything. Your keyboard’s arrow keys work too.' },
      { title: 'You’re ready', text: 'Press <b>Begin the test</b> whenever you like. Short tips will appear the first time you meet something new.' }
    ],
    choice: [
      { sel: '.act', title: 'Your answer sheet', text: 'Read the situation on the left, then tap the answer you would really choose. You can change it afterward with <b>Change my answer</b>. Shortcut: press A, B or C.' }
    ],
    widget: [
      { sel: '.howbar', title: 'This screen has an activity', text: 'Some screens let you <b>do</b> something: run a simulation, play a timed scenario, move a slider. Follow the numbered steps here. The highlighted step is the one to do now.' },
      { sel: '.art', title: 'The activity', text: 'Everything here is interactive. Take your time and experiment. The explanation appears below once you have finished.' }
    ],
    reveal: [
      { sel: '.reveal .rv-head', title: 'What your choice means', text: 'This is the payoff of every screen: a plain summary of what you chose and why it is a hard call.' },
      { sel: '.reveal .lenses', title: 'What philosophers would say', text: 'Each card is one way of thinking about ethics. The small tag is that view’s <b>verdict in a few words</b>, followed by the reasoning. Notice when they disagree; that disagreement is the point.' },
      { sel: '.reveal .rw', title: 'Real world, and a question', text: 'The dark box gives real cases and facts. The blue box is a question to think about or discuss in class. Sources are listed underneath.' },
      { sel: '#nbBtn', title: 'The machine just learned', text: 'Your answer was also training data. The machine adjusted its picture of your values. Click here to see how.' }
    ]
  };

  let steps = [], i = 0, name = '', onEnd = null;
  const ui = document.createElement('div');
  ui.className = 'tour'; ui.setAttribute('role', 'dialog'); ui.setAttribute('aria-live', 'polite');
  ui.innerHTML = `<div class="tour-block"></div><div class="tour-spot"></div><div class="tour-card" tabindex="-1"><p class="tour-n"></p><h3 class="tour-t"></h3><p class="tour-x"></p><div class="tour-b"><button class="btn sm" data-t="skip">Skip tour</button><span style="flex:1"></span><button class="btn sm" data-t="back">Back</button><button class="btn sm pri" data-t="next">Next</button></div></div>`;
  document.body.appendChild(ui);
  const spot = $('.tour-spot', ui), card = $('.tour-card', ui);

  function place() {
    const s = steps[i]; if (!s) return;
    const t = s.sel && $(s.sel);
    const vw = innerWidth, vh = innerHeight, small = vw < 640;
    if (!t || !t.getClientRects().length) {
      spot.style.cssText = `left:50%;top:50%;width:0;height:0`;
      card.className = 'tour-card mid'; card.style.cssText = ''; return;
    }
    const r = t.getBoundingClientRect(), pad = 8;
    spot.style.cssText = `left:${r.left - pad}px;top:${r.top - pad}px;width:${r.width + pad * 2}px;height:${Math.min(r.height + pad * 2, vh)}px`;
    card.className = 'tour-card';
    if (small) { card.style.cssText = ''; card.classList.add('dock'); return; }
    const cw = Math.min(380, vw - 32), ch = card.offsetHeight || 220;
    let top = r.bottom + 16; if (top + ch > vh - 12) top = Math.max(12, r.top - ch - 16);
    let left = Math.min(Math.max(16, r.left + r.width / 2 - cw / 2), vw - cw - 16);
    card.style.cssText = `top:${top}px;left:${left}px;width:${cw}px`;
  }
  function show() {
    const s = steps[i];
    $('.tour-n', ui).textContent = steps.length > 1 ? `${i + 1} of ${steps.length}` : 'Tip';
    $('.tour-t', ui).innerHTML = s.title; $('.tour-x', ui).innerHTML = s.text;
    $('[data-t=back]', ui).style.visibility = i ? 'visible' : 'hidden';
    $('[data-t=next]', ui).textContent = i === steps.length - 1 ? (steps.length > 1 ? 'Done' : 'Got it') : 'Next';
    $('[data-t=skip]', ui).style.display = i === steps.length - 1 ? 'none' : '';
    const t = s.sel && $(s.sel);
    if (t) { const r = t.getBoundingClientRect(); const off = innerWidth < 640 ? .22 : .35; if (r.top < 70 || r.bottom > innerHeight - 90) window.scrollTo({ top: scrollY + r.top - innerHeight * off, behavior: 'auto' }); }
    place(); requestAnimationFrame(place);
    card.focus({ preventScroll: true });
  }
  function start(n, cb) {
    if (TOUR.active) return;
    steps = (TOURS[n] || []).filter(s => !s.sel || $(s.sel)); if (!steps.length) return;
    name = n; i = 0; onEnd = cb || null; TOUR.active = true;
    document.body.classList.add('touring'); ui.classList.add('on'); show();
  }
  function end() { mark(name); ui.classList.remove('on'); document.body.classList.remove('touring'); TOUR.active = false; const f = onEnd; onEnd = null; f && f(); }
  ui.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b) return; const k = b.dataset.t; if (k === 'skip') { mark('choice'); mark('widget'); mark('reveal'); end(); } else if (k === 'back') { if (i) { i--; show(); } } else { if (i < steps.length - 1) { i++; show(); } else end(); } });
  document.addEventListener('keydown', e => { if (!TOUR.active) return; if (e.key === 'Escape') { e.preventDefault(); end(); } else if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); $('[data-t=next]', ui).click(); } else if (e.key === 'ArrowLeft') { e.preventDefault(); $('[data-t=back]', ui).click(); } }, true);
  addEventListener('resize', () => TOUR.active && place());
  addEventListener('scroll', () => TOUR.active && place(), { passive: true });

  let pend;
  const TOUR = {
    active: false, start, seen: k => !!seen[k],
    stop() { clearTimeout(pend); if (!TOUR.active) return; ui.classList.remove('on'); document.body.classList.remove('touring'); TOUR.active = false; onEnd = null; },
    afterRender(sc, answered) {
      clearTimeout(pend);
      pend = setTimeout(() => {
        if (TOUR.active) return;
        if (sc.kind === 'intro' && !seen.main) return start('main');
        if (sc.widget && sc.widget !== 'perceptron' && !seen.widget && !answered) return start('widget');
        if (sc.options && !sc.hideOpts && !answered && !seen.choice && document.querySelector('.act')) return start('choice');
      }, 700);
    },
    afterReveal() { clearTimeout(pend); if (seen.reveal) return; pend = setTimeout(() => { if (!TOUR.active && document.querySelector('.reveal')) start('reveal'); }, 1500); }
  };
  window.TOUR = TOUR;
})();
