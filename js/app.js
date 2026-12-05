/* Engine: scene rendering, navigation, training, predictions, final card. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const { FEATS, vec, train, predict } = MODEL;
  const { R } = CONTENT;
  const KEY = 'aimt-v2';
  const blank = () => ({ i: 0, ans: {}, extra: {}, done: {}, t: {}, pred: {}, log: [] });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || 'null') || {}); } catch (e) { S = blank(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };

  const stage = $('#stage');
  let cleanup = null, weights = FEATS.map(() => 0);

  /* ---------- training ---------- */
  const trainable = sc => sc.options && sc.train !== false;
  function examples(excludeId) {
    const ex = [];
    SCENES.forEach(sc => {
      if (!trainable(sc) || sc.id === excludeId) return;
      const a = S.ans[sc.id]; if (!a) return;
      const opts = sc.options.filter(o => !o.noTrain);
      const y = opts.findIndex(o => o.id === a); if (y < 0) return;
      ex.push({ opts: opts.map(o => vec(o.f)), y });
    });
    return ex;
  }
  const retrain = () => { weights = train(examples()); return weights; };
  retrain();

  /* ---------- helpers ---------- */
  const choiceScenes = SCENES.filter(s => s.options);
  const punched = SCENES.filter(s => s.options || s.need === 'done');
  const HOW = {
    strike: ['Press Begin shift: a 20-second clock starts', 'Open intel if you want more information', 'Veto, hold the red button to authorize, or let the clock run out'],
    shift: ['Press Run the shift', 'Watch the approvals: red means the wrong person', 'Answer the question below'],
    petrov: ['Wait a moment for the alarm', 'Choose what to report', 'Read what really happened'],
    blame: ['Move each slider to assign a share of the blame', 'Watch the split update as percentages', 'Press Lock in my split'],
    dial: ['Drag the dial to your minimum accuracy, or tick Never', 'Compare the mistakes per 1,000 strikes', 'Press Lock in'],
    weights: ['Thick light lines are values you favored', 'Red lines are values you were willing to give up', 'Press Next to test the machine\u2019s predictions']
  };
  function howHTML(sc) {
    if (sc.kind === 'intro' || sc.kind === 'opener' || sc.kind === 'final') return '';
    const st = HOW[sc.id] || (sc.kind === 'predict' ? ['Read the new dilemma', 'Answer it', 'See if the machine predicted you'] : ['Read the situation', 'Make your choice', 'See what philosophy says']);
    const fin = !!(ready(sc) && needOf(sc)), cur = fin ? 2 : (sc.widget || sc.kind === 'predict' ? 0 : 1);
    return `<div class="howbar" aria-label="How this screen works"><span class="hb-l">How this screen works</span><ol>${st.map((t, k) => { const ok = k < cur || (fin && k === 2); return `<li class="${ok ? 'ok' : ''} ${k === cur && !ok ? 'cur' : ''}"><i>${ok ? '\u2713' : k + 1}</i><span>${t}</span></li>`; }).join('')}</ol>${fin && revealHTML(sc) ? '<button class="hb-go" data-jump>Jump to the explanation \u2193</button>' : ''}</div>`;
  }
  function updateHow(sc) {
    const h = $('.howbar', stage); if (!h) return;
    h.outerHTML = howHTML(sc);
    const j = $('[data-jump]', stage);
    if (j) j.onclick = () => { const r = $('.reveal', stage); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  }
  const needOf = sc => sc.need || (sc.options ? 'answer' : null);
  const ready = sc => { const n = needOf(sc); return !n || (n === 'answer' ? !!S.ans[sc.id] : !!S.done[sc.id]); };
  const chName = n => CH[n].name;
  function tally() { let n = 0, hit = 0; SCENES.forEach(sc => { if (sc.kind === 'predict' && S.ans[sc.id] && S.pred[sc.id]) { n++; if (S.pred[sc.id].pick === S.ans[sc.id]) hit++; } }); return { n, hit }; }
  const api = sc => ({
    S,
    choose: (id, extra) => choose(sc, id, extra),
    done: () => { if (!S.done[sc.id]) { S.done[sc.id] = 1; save(); if (SCENES[S.i] === sc) { renderReveal(sc); updateHow(sc); chrome(); if ($('.reveal', stage)) TOUR.afterReveal(); } } },
    save,
    refresh: () => { if (SCENES[S.i] === sc) { renderReveal(sc); updateHow(sc); } },
    weights: () => weights,
    nTrain: () => examples().length,
    tally
  });

  /* ---------- rendering ---------- */
  function optsHTML(sc) {
    if (sc.hideOpts || !sc.options) return '';
    const a = S.ans[sc.id];
    return `<div class="act"><p class="q">${sc.q}</p>${sc.options.map((o, k) => `<button class="opt ${a === o.id ? 'sel' : a ? 'dim' : ''}" data-o="${o.id}" aria-pressed="${a === o.id}"><span class="bub">${a === o.id ? '✓' : String.fromCharCode(65 + k)}</span><span><span class="ol">${o.label}</span>${o.sub ? `<span class="os">${o.sub}</span>` : ''}</span></button>`).join('')}
      ${a ? `<button class="change" data-change>Change my answer</button>` : `<p class="hint">Press ${sc.options.map((_, k) => String.fromCharCode(65 + k)).join(', ')} on your keyboard, or tap an answer.</p>`}</div>`;
  }
  function revealHTML(sc) {
    if (sc.kind === 'predict') return predictReveal(sc);
    if (!sc.reveal) return '';
    const a = S.ans[sc.id];
    if (a) return sc.reveal(sc.options.find(o => o.id === a), S);
    if (sc.need === 'done' && S.done[sc.id]) return sc.reveal(null, S);
    return '';
  }
  function body(sc) { return typeof sc.body === 'function' ? sc.body(S, api(sc)) : (sc.body || ''); }

  function sceneHTML(sc) {
    if (sc.kind === 'intro') return introHTML();
    if (sc.kind === 'opener') return openerHTML(sc);
    if (sc.kind === 'final') return finalHTML();
    const art = sc.widget ? W[sc.widget].render(S) : sc.art ? sc.art(S) : '';
    const isPred = sc.kind === 'predict';
    return `<article class="scene" data-id="${sc.id}">${howHTML(sc)}
      ${art ? `<div class="art ${sc.artClass || ''}" ${sc.widget === 'perceptron' ? 'style="background:var(--blue)"' : ''}>${sc.widget === 'perceptron' ? `<div class="pc">${art}<div><h4>Your weights</h4><div id="wmini"></div></div></div>` : art}</div>` : ''}
      ${isPred ? sealHTML(sc) : ''}
      <div class="copy ${sc.options && !sc.hideOpts ? '' : 'solo'}"><div class="text"><p class="where">${chName(sc.ch)}${sc.ch < CH.length - 1 && sc.ch > 0 ? ` · part ${sc.ch} of ${CH.length - 2}` : ''}</p><h2 tabindex="-1">${sc.title}</h2>${body(sc)}</div>${optsHTML(sc)}</div>
      <div class="rslot">${revealHTML(sc)}</div></article>`;
  }

  function introHTML() {
    const any = Object.keys(S.ans).length;
    return `<article class="scene"><div class="hero"><div><p class="where">A public philosophy project · PHIL 244 · AI in war</p><h1 tabindex="-1">The AI Morality Test</h1>
      <p class="lead">${punched.length} decisions about machines that help decide who lives and dies in war. You will approve a strike against the clock, decide whether a weapon may choose alone, and stand in a Soviet bunker in 1983. No right answers. One small machine is watching how you choose.</p>
      <div class="row"><button class="btn pri" data-go="1">${any ? 'Continue where I left off' : 'Begin the test'} ›</button><button class="btn" data-open="chapters">Choose a chapter</button><button class="btn" data-tour>How it works</button>${any ? '<button class="btn" data-reset>Start over</button>' : ''}</div>
      <div class="facts"><div><b>${CH.length - 2}</b>chapters, from the operations room to the missile bunker</div><div><b>~15</b>minutes, or jump to any chapter</div><div><b>6</b>weights the machine learns about you</div></div></div>
      <div class="heroart">${ART.hero()}</div></div>
      <div class="thesis"><p class="where">The question running through every chapter</p><p class="tq">AI does not remove moral decisions. It moves them: earlier (into code written years before), to other people (engineers, companies, whoever sets the pace of the war), and away from the people they affect. So the question is not only “is this AI good?” but <b>who decided, when, and can anyone still refuse?</b></p></div><div class="how" id="tourSteps"><div><b><span class="hn">1</span>Read</b><span>Each screen opens with a short, realistic military situation involving AI. Some are live simulations.</span></div><div><b><span class="hn">2</span>Choose</b><span>Pick what you would really do. There are no right answers. One screen is timed, and it has a button.</span></div><div><b><span class="hn">3</span>See the philosophy</b><span>Find out how different ethical views judge your choice, and what happened in real life.</span></div><div><b><span class="hn">4</span>Get predicted</b><span>A small learning machine studies your answers. At the end it guesses your next choices and shows your moral profile.</span></div></div></article>`;
  }

  function openerHTML(sc) {
    const c = CH[sc.ch];
    return `<article class="scene" data-id="${sc.id}"><div class="opener" style="background:${c.col}"><div><p class="part">Part ${sc.ch} of ${CH.length - 2} · ${c.sub}</p><h2 tabindex="-1">${c.name}</h2>${sc.body}</div><div>${ART.icon(c.icon)}</div></div>
      <div class="copy solo"><div class="text">${c.thread ? `<p class="thread"><b>The thread:</b> ${c.thread}</p>` : ''}${chapterList(sc.ch)}</div></div></article>`;
  }
  function chapterList(n) {
    const sc = SCENES.filter(s => s.ch === n && s.kind !== 'opener');
    return `<p style="color:var(--mute);margin:0">In this chapter: ${sc.map(s => s.title).join(' · ')}</p>`;
  }

  /* ---------- predictions ---------- */
  function sealHTML(sc) {
    if (!S.pred[sc.id]) {
      const p = predict(weights, sc.options.map(o => vec(o.f)));
      let k = 0; p.forEach((v, i) => { if (v > p[k]) k = i; });
      S.pred[sc.id] = { pick: sc.options[k].id, conf: p[k], n: examples(sc.id).length }; save();
    }
    const P = S.pred[sc.id], a = S.ans[sc.id];
    if (!a) return `<div class="env"><h4>My prediction is sealed</h4><p class="seal">Based on ${P.n} of your past choices. It will open after you answer.</p></div>`;
    const hit = P.pick === a, o = sc.options.find(x => x.id === P.pick);
    return `<div class="env" style="background:${hit ? '#dff5e8' : '#fde2e6'};border-color:${hit ? 'var(--green)' : 'var(--red)'}"><h4>${hit ? 'I predicted that.' : 'I got you wrong.'}</h4><p>My sealed prediction: <b>${o.label}</b> (${Math.round(P.conf * 100)}% confident).</p></div>`;
  }
  function predictReveal(sc) {
    const a = S.ans[sc.id]; if (!a) return '';
    const P = S.pred[sc.id], hit = P && P.pick === a;
    const o = sc.options.find(x => x.id === a);
    const fv = vec(o.f), top = FEATS.map((f, i) => [f, fv[i] * weights[i]]).sort((p, q) => Math.abs(q[1]) - Math.abs(p[1]))[0];
    const t = tally();
    return R({
      h: hit ? 'Prediction confirmed.' : 'Prediction failed.',
      stamp: `${t.hit} / ${t.n} CORRECT`, sc: hit ? 'blue' : '',
      p: (hit ? `The factor that drove my guess most was <b>${top[0].name}</b>. You have been consistent about it.` : `Either you weigh the factors differently in this context, or six numbers are too few to capture you. Both are interesting. A moral theory is also an attempt to compress your judgments into a few principles.`) + ' I have now added this answer to my training data.',
      real: `<p>${sc.lens}</p>`, realh: 'The philosophy behind it',
      ask: hit ? 'If a perceptron can predict your moral choices, are they really reasoned, or patterns?' : 'Was this a genuine exception, or is one of your earlier answers the one you would now revise?'
    });
  }

  /* ---------- final card ---------- */
  const ARCH = {
    out: ['The Calculator', 'You go where the numbers go. Fewer deaths, more welfare: outcomes decided most of your choices. Bentham and Singer would recognize you. Your challenge: the terror bomber’s plan, which really did kill fewer people.'],
    hands: ['The Clean-Hands Deontologist', 'You draw a hard line between doing harm and allowing it. You would rather not be the one who acts. Your challenge: when a system fires unless you veto it, doing nothing is also a choice.'],
    means: ['The Kantian', 'You refuse to treat people as tools, even to save more of them. Double effect is your compass. Your challenge: explaining why intention matters when the dead are just as dead.'],
    fair: ['The Egalitarian', 'You care about who bears the costs, not just how many. Equal burdens and equal chances drove your answers. Your challenge: in war, treating friend and enemy alike can cost your own side lives.'],
    rights: ['The Rights Guardian', 'Some things are owed to each person regardless of totals: privacy, liberty, consent. Your challenge: the scan that would find fighters faster, if only it could look at everyone.'],
    auto: ['The Humanist', 'You want people, not machines, to remain the authors of decisions. Control, explanation and the power to refuse mattered most. Your challenge: the upgrade that is more accurate than you.'],
    anti: ['The Technocrat', 'When the machine was better, you let it decide. Human control mattered less to you than getting it right. Your challenge: Petrov, and every system confidently grading its own homework.']
  };
  function tensions() {
    const a = S.ans, x = S.extra, T = [];
    if ((a.strike === 'auth' || a.strike === 'timeout') && a.petrov === 'malf') T.push(['You trusted one machine and overruled another.', 'You let the targeting system’s recommendation stand, but overrode the warning system in 1983. What made the second machine less trustworthy than the first?']);
    if (a.strike === 'veto' && a.autonomy === 'on') T.push(['You vetoed the strike, then handed over the trigger.', 'When the decision was yours, you said no. Then you enabled autonomous mode, which would have made that decision without you.']);
    if (x.dial && !x.dial.never && a.autonomy === 'off' && x.dial.v <= 96) T.push(['Your number versus your choice.', `Your threshold was ${x.dial.v}%, the trial machine scored 96%, and still you kept the human. Something besides accuracy is doing the work. What is it?`]);
    if (x.dial && x.dial.never && a.delegate === 'yes') T.push(['Never alone, except when no one can be reached.', 'You said no accuracy could justify a machine deciding alone, then let a trained system decide when commanders were out of contact.']);
    if (a.planner === 'a' && a['p-deflect'] === 'deflect') T.push(['Intentions in one case, numbers in the other.', 'You accepted more deaths rather than aim at civilians in Plan A, but deflected the missile to kill fewer. Intention-based deontology can explain this: deflecting redirects a threat without using anyone as a means. Can you put the difference in your own words?']);
    if (a.planner === 'b' && a.constraint === 'hard') T.push(['You chose the terror plan, then banned it.', 'You approved Plan B yourself, then told engineers the planner should never propose plans like it. Is the rule wiser than your choice in the moment?']);
    if (x.blame && x.blame.analyst >= 40 && a.shift === 'no') T.push(['A rubber stamp who carries the blame.', 'You said a 20-second review is not meaningful control, then gave the analyst the largest share of the blame for the wrong strike.']);
    if (a.petrov === 'malf' && a.luck === 'wrong') T.push(['Right only if lucky.', 'You made Petrov’s call, and said the very same call would have been wrong if the launches were real. Then was your decision right, or just lucky?']);
    return T.slice(0, 4);
  }
  function cardSVG(w) {
    const cols = FEATS.length, Wd = 720, H = 300;
    let s = `<svg viewBox="0 0 ${Wd} ${H}" role="img" aria-label="Your punch card: one column per factor, punched at your weight">`;
    s += `<text x="0" y="22" style="font:600 18px var(--mono);fill:#5c4b22">MORAL FINGERPRINT · FORM 244</text>`;
    const cw = (Wd - 40) / cols;
    FEATS.forEach((f, i) => {
      const x = 20 + i * cw + cw / 2, v = Math.max(-1, Math.min(1, w[i] / (Math.max(...w.map(Math.abs)) || 1)));
      const row = Math.round((1 - (v + 1) / 2) * 10); // 0 top (+) .. 10 bottom (-)
      for (let r = 0; r <= 10; r++) {
        const y = 52 + r * 19;
        if (r === row) s += `<rect x="${x - 7}" y="${y - 13}" width="14" height="17" rx="2" fill="#121316"/>`;
        else s += `<text x="${x}" y="${y}" text-anchor="middle" style="font:500 12px var(--mono);fill:#a8945f">${r === 5 ? '·' : Math.abs(5 - r)}</text>`;
      }
      s += `<text x="${x}" y="${H - 22}" text-anchor="middle" style="font:700 14px var(--display);fill:#121316">${f.name.split(' ')[0]}</text><text x="${x}" y="${H - 6}" text-anchor="middle" style="font:500 12px var(--mono);fill:#5c4b22">${(w[i] >= 0 ? '+' : '') + w[i].toFixed(2)}</text>`;
    });
    s += `<text x="${Wd - 4}" y="56" text-anchor="end" style="font:500 11px var(--mono);fill:#8a7543">favored</text><text x="${Wd - 4}" y="242" text-anchor="end" style="font:500 11px var(--mono);fill:#8a7543">sacrificed</text>`;
    return s + '</svg>';
  }
  function weightRows(w) {
    const m = Math.max(.5, ...w.map(Math.abs));
    return `<div class="wt">${FEATS.map((f, i) => { const v = w[i] / m, wd = Math.abs(v) * 50; return `<div class="wrow"><span class="nm">${f.name}<small>${f.q}</small></span><span class="wtrack"><span style="left:${v >= 0 ? 50 : 50 - wd}%;width:${wd}%;background:${v >= 0 ? f.col : '#e4002b'}"></span></span><b>${(w[i] >= 0 ? '+' : '') + w[i].toFixed(2)}</b></div>`; }).join('')}</div>`;
  }
  function finalHTML() {
    const w = weights, n = examples().length;
    let k = 0; w.forEach((v, i) => { if (Math.abs(v) > Math.abs(w[k])) k = i; });
    let key = FEATS[k].k; if (key === 'auto' && w[k] < 0) key = 'anti';
    const order = FEATS.map((f, i) => [f, w[i]]).sort((a, b) => b[1] - a[1]);
    const arch = n ? ARCH[key] : ['Not enough data', 'Answer a few chapters and the machine will have something to read.'];
    const T = tensions(), t = tally();
    const rows = choiceScenes.filter(sc => S.ans[sc.id]).map(sc => { const o = sc.options.find(x => x.id === S.ans[sc.id]); return `<tr><td data-l="Chapter">${chName(sc.ch)}</td><td data-l="Scene">${sc.title}</td><td data-l="Answer"><b>${o.label}</b></td></tr>`; }).join('');
    const share = `My AI Morality Test result: ${arch[0]}. Top factor: ${order[0][0].name}. Most willing to sacrifice: ${order[order.length - 1][0].name}. The machine predicted ${t.hit} of my ${t.n} new choices.`;
    return `<article class="scene" data-id="card"><div class="final"><div><div class="pcard">${cardSVG(w)}</div></div>
      <div><p class="where">Your result · trained on ${n} choices</p><h2 class="sr" tabindex="-1">Your card</h2><div class="arch">${arch[0]}</div><p class="lead" style="font-size:19px;color:var(--ink2)">${arch[1]}</p>
      ${n ? `<p>You most consistently favored <b>${order[0][0].name}</b> (${order[0][0].q.toLowerCase()}) and were most willing to sacrifice <b>${order[order.length - 1][0].name}</b>.${t.n ? ` The machine predicted <b>${t.hit} of ${t.n}</b> new dilemmas correctly.` : ''}</p>` : ''}
      <div class="row"><button class="btn pri sm" id="copyres">Copy my result</button><button class="btn sm" data-reset>Take it again</button></div><p id="cpd" class="src" style="margin-top:8px"></p></div></div>
      ${weightRows(w)}
      <section class="sec"><h3>What this test argues</h3><p><b>Thesis.</b> AI does not take the decision to use force out of human hands. It relocates it: earlier in time, to people far from the battlefield, and out of reach of the people it is used against. The ethics of military AI therefore has to ask who decided, when, and whether anyone can still refuse.</p>
<div class="toolkit"><div class="tk"><b>Earlier</b><span>The planner’s rule about civilians (chapter 3) and the accuracy threshold (chapter 2) are set months before any strike. Code turns a judgment in the moment into a policy applied to every case.</span></div><div class="tk"><b>To someone else</b><span>The 20-second analyst (chapter 1) signs off on a choice that was really made by whoever built the model and set the pace. That is why the blame is so hard to place.</span></div><div class="tk"><b>Away from those affected</b><span>The people on the target list, the farmers under the deflected missile and the civilians in a scanned city (chapters 1 and 5) are bound by decisions they cannot see, question or reverse.</span></div></div>
<p><b>The strongest objection.</b> A consequentialist will say: who cares who decided, if the machine decides better? If autonomous mode makes fewer mistakes (chapter 2), insisting on human authority costs innocent lives.</p>
<p><b>Reply.</b> Being "better" is itself a judgment someone made, measured against an objective someone chose, on test data someone selected. The targeting aid graded its own confidence at 91%; the Oko satellites rated themselves "reliability: highest"; the planner scored the terror plan higher. Keeping someone able to refuse is not nostalgia for human judgment. It is the only check on a mistake built into the system itself. Stanislav Petrov is the proof case: the outcome was good because a human could still say no.</p>
<p><b>What stays open.</b> Where the line should sit, and who draws it. AI4People’s "decide to delegate" principle says humans may hand decisions over, but must be able to take them back. Your own answers, especially your accuracy number, show how hard it is to know when to do that.</p></section>
<section class="sec"><h3>Where you might owe yourself a reason</h3><p>These are not necessarily contradictions. Philosophers call the process of testing principles against cases, and revising one or the other, reflective equilibrium.</p>${T.length ? T.map(x => `<div class="tension"><b>${x[0]}</b><p>${x[1]}</p></div>`).join('') : '<p>No obvious tensions in your answers. Either you are remarkably consistent, or this test is not clever enough. Try answering one chapter as someone you disagree with.</p>'}</section>
      <section class="sec"><h3>The ethics toolkit</h3><p>From the course: before asking "is this technology good?", ask which normative factors are actually at stake. You can run these five questions on any AI system you meet.</p>
        <div class="toolkit"><div class="tk" style="border-color:#1846d1"><b>Well-being</b><span>Does it promote the subject’s well-being? How much good?</span></div><div class="tk" style="border-color:#c25e00"><b>Fairness</b><span>Does it discriminate or reinforce inequalities? Who gets what?</span></div><div class="tk" style="border-color:#a3001f"><b>Harm</b><span>Is it harmful to the subject in any way?</span></div><div class="tk" style="border-color:#7a3fd1"><b>Rights</b><span>Does it violate or infringe anyone’s moral rights? What is owed?</span></div><div class="tk" style="border-color:var(--ink)"><b>Self-determination</b><span>Does it respect the subject’s autonomy? Who decides?</span></div></div></section>
      ${rows ? `<section class="sec"><h3>Every answer you gave</h3><div class="scroll"><table class="anslog stack"><thead><tr><th>Chapter</th><th>Scene</th><th>Your answer</th></tr></thead><tbody>${rows}</tbody></table></div></section>` : ''}
      <section class="sec"><h3>Questions for discussion</h3><ol style="max-width:72ch"><li>Is "a human made the final decision" a moral safeguard or a way to move blame? Use the 20-second strike.</li><li>What was your accuracy number, and what does it say about whether your objection to autonomous weapons is about outcomes or principle?</li><li>Should principles like "never aim at civilians" be written into military software in advance, or applied by people in the moment?</li><li>Was Petrov’s decision right because of what he knew, or because of how it turned out?</li><li>Six numbers predicted many of your choices. Should a model trained on commanders ever decide in their place?</li></ol></section>
      <section class="sec" id="sources"><h3>Sources</h3><p>Course readings and lecture slides are marked with an asterisk.</p><ol class="refs">${REFS.map(r => `<li>${r}</li>`).join('')}</ol></section>
      <section class="sec" id="credits"><h3>About this project</h3><p>Made for PHIL 244 as a piece of public philosophy: an interactive test that puts ordinary people in the decisions military AI creates, then shows how ethical theories judge them. Interaction design inspired by Nicky Case’s <a href="https://ncase.me/trust/">The Evolution of Trust</a>. All scenarios marked fictional are invented; real cases are cited.</p>
        ${teamDone ? `<h4 style="margin:18px 0 8px">Team contributions</h4><div class="credit">${TEAM.map(m => `<div><b>${m[0]}</b><span>${m[1]}</span></div>`).join('')}</div>` : ''}
        </section>
      <div class="sr" id="sharetext">${share}</div></article>`;
  }

  /* ---------- course references ---------- */
  const REFS = [
    'Additional Protocol I to the Geneva Conventions (1977), Arts. 51, 57.',
    'Abraham, Y. (2024). “Lavender”: The AI machine directing Israel’s bombing spree in Gaza. +972 Magazine.',
    'Arkin, R. (2009). Governing Lethal Behavior in Autonomous Robots. CRC Press.',
    'Asaro, P. (2012). On banning autonomous weapon systems. International Review of the Red Cross.',
    'Aviles-Meza, E. Foundations (PHIL 244 lecture slides).*',
    'BBC News (2013). Stanislav Petrov: The man who may have saved the world.',
    'Belfer Center. Ethical Imperatives for Lethal Autonomous Weapons.',
    'Brennan Center for Justice. The Military’s Use of AI, Explained.',
    'Elish, M. C. (2019). Moral Crumple Zones. Engaging Science, Technology, and Society.',
    '<i>Ethical Theory</i>, chs. 1–2 (Routledge): Foot, Thomson, Williams, Nozick, Parfit, Scanlon, Rachels.*',
    'First Geneva Convention (1949), Art. 12.',
    'Floridi, L. et al. (2018). AI4People: An Ethical Framework for a Good AI Society. Minds and Machines.*',
    'Foot, P. (1967). The Problem of Abortion and the Doctrine of the Double Effect. Oxford Review.*',
    'ICRC (2021). ICRC position on autonomous weapon systems. <a href="https://www.icrc.org/en/document/icrc-position-autonomous-weapon-systems">icrc.org</a>',
    'Matthias, A. (2004). The responsibility gap. Ethics and Information Technology.',
    'Mitchell, M. (2019). Artificial Intelligence: A Guide for Thinking Humans, chs. 1–2.*',
    'Nagel, T. (1979). Moral Luck. In Mortal Questions.',
    'Nozick, R. (1974). Anarchy, State, and Utopia.*',
    'NPR (2021). A U.N. report suggests Libya saw the first battlefield killing by an autonomous drone. <a href="https://www.npr.org/2021/06/01/1002196245/a-un-report-suggests-libya-saw-the-first-battlefield-killing-by-an-autonomous-d">npr.org</a>',
    'Risko, E. & Gilbert, S. (2016). Cognitive Offloading. Trends in Cognitive Sciences.*',
    'Rosenblatt, F. (1958). The Perceptron. Psychological Review.*',
    'Santoni de Sio, F. & van den Hoven, J. (2018). Meaningful Human Control over Autonomous Systems. Frontiers in Robotics and AI. <a href="https://www.frontiersin.org/journals/robotics-and-ai/articles/10.3389/frobt.2018.00015/full">frontiersin.org</a>',
    'Scanlon, T. M. (2010). Moral Dimensions.*',
    'Serhan, Y. (2024). TIME, on AI in Gaza and Ukraine. <a href="https://time.com/7202584/gaza-ukraine-ai-warfare/">time.com</a>',
    'Sparrow, R. (2007). Killer Robots. Journal of Applied Philosophy.',
    'Thomson, J. J. (1985). The Trolley Problem. Yale Law Journal.*',
    'Williams, B. (1981). Moral Luck. In Moral Luck: Philosophical Papers.'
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
    if (window.TOUR) TOUR.stop();
    S.i = Math.max(0, Math.min(SCENES.length - 1, S.i));
    const sc = SCENES[S.i];
    stage.innerHTML = sceneHTML(sc);
    const root = $('.scene', stage);
    if (sc.widget) { try { cleanup = W[sc.widget].mount(root, S, api(sc)) || null; } catch (e) { console.error(e); } }
    if (sc.widget === 'perceptron') { const m = $('#wmini', root); if (m) m.innerHTML = weightRows(weights).replace('class="wt"', 'class="wt inv"'); }
    bind(root, sc); updateHow(sc);
    chrome(); save();
    TOUR.afterRender(sc, !!S.ans[sc.id] || !!S.done[sc.id]);
    try { if (location.hash.slice(1) !== sc.id) history.replaceState(null, '', '#' + sc.id); } catch (e) { }
    if (focus) { window.scrollTo(0, 0); const h = $('h1,h2', root); if (h) h.focus({ preventScroll: true }); }
  }
  function bind(root, sc) {
    $$('.opt', root).forEach(b => b.onclick = () => choose(sc, b.dataset.o));
    const ch = $('[data-change]', root); if (ch) ch.onclick = () => { delete S.ans[sc.id]; if (sc.kind === 'predict') delete S.pred[sc.id]; retrain(); render(false); };
    $$('[data-go]', root).forEach(b => b.onclick = () => go(+b.dataset.go === 1 && Object.keys(S.ans).length ? firstOpen() : 1));
    $$('[data-reset]', root).forEach(b => b.onclick = reset);
    $$('[data-open]', root).forEach(b => b.onclick = () => openDrawer(b.dataset.open));
    $$('[data-tour]', root).forEach(b => b.onclick = () => TOUR.start('main'));
    const cp = $('#copyres', root); if (cp) cp.onclick = async () => { const t = $('#sharetext', root).textContent; try { await navigator.clipboard.writeText(t); $('#cpd', root).textContent = 'Copied. Paste it anywhere.'; } catch (e) { $('#cpd', root).textContent = t; } };
  }
  const firstOpen = () => { const k = SCENES.findIndex((s, i) => i > 0 && !ready(s)); return k < 0 ? SCENES.length - 1 : k; };

  function renderReveal(sc) {
    const root = $('.scene', stage); if (!root) return;
    const slot = $('.rslot', root); if (slot) slot.innerHTML = revealHTML(sc);
  }
  function choose(sc, id, extra) {
    if (S.ans[sc.id] && !sc.hideOpts) return;
    const before = weights.slice();
    S.ans[sc.id] = id; S.t[sc.id] = Date.now();
    if (extra) S.extra[sc.id + '_x'] = extra;
    const o = sc.options.find(x => x.id === id);
    retrain();
    if (trainable(sc) && !o.noTrain) notify(before, weights, o);
    save();
    const root = $('.scene', stage);
    if (sc.kind === 'predict') { render(false); }
    else {
      const act = $('.act', root); if (act) act.outerHTML = optsHTML(sc);
      bind(root, sc);
      if (sc.onChoose) try { sc.onChoose(o, root); } catch (e) { console.error(e); }
      renderReveal(sc); updateHow(sc);
      if ($('.reveal', stage)) TOUR.afterReveal();
    }
    chrome();
    const rv = $('.reveal', stage);
    if (rv) setTimeout(() => rv.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }), sc.onChoose ? 900 : 250);
  }

  /* ---------- machine notifications ---------- */
  const toast = $('#toast'); let tt;
  function notify(a, b, o) {
    const d = FEATS.map((f, i) => [f, b[i] - a[i]]).sort((p, q) => Math.abs(q[1]) - Math.abs(p[1]));
    const fv = vec(o.f), rel = d.filter(x => fv[FEATS.indexOf(x[0])] !== 0 && Math.abs(x[1]) > .005), top = (rel.length ? rel : d.filter(x => Math.abs(x[1]) > .005)).slice(0, 2);
    const msg = top.length ? top.map(([f, v]) => `${f.name} ${v > 0 ? '↑' : '↓'} ${(v > 0 ? '+' : '') + v.toFixed(2)}`).join(' · ') : 'no change';
    S.log.unshift(`"${o.label}" → ${msg}`); S.log = S.log.slice(0, 8);
    toast.innerHTML = `<b>MACHINE ›</b> weights updated<br>${msg}`;
    toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 2600);
    const nb = $('#nbBtn'); nb.classList.remove('pulse'); void nb.offsetWidth; nb.classList.add('pulse');
  }

  /* ---------- chrome: strip, nav, drawers ---------- */
  function chrome() {
    const sc = SCENES[S.i];
    $('#strip').innerHTML = punched.map(s => `<i class="${S.ans[s.id] || S.done[s.id] ? 'on' : ''} ${s === sc ? 'now' : ''}" title="${s.title}"></i>`).join('') + `<span class="strip-n">${punched.filter(s => S.ans[s.id] || S.done[s.id]).length}/${punched.length}</span>`;
    $('#back').disabled = S.i === 0;
    const nx = $('#next'), ok = ready(sc), last = S.i === SCENES.length - 1;
    nx.disabled = !ok || last;
    nx.innerHTML = sc.kind === 'intro' ? 'Begin ›' : sc.kind === 'opener' ? 'Start chapter ›' : SCENES[S.i + 1] && SCENES[S.i + 1].ch !== sc.ch ? (SCENES[S.i + 1].kind === 'final' ? 'See my card ›' : 'Next chapter ›') : 'Next ›';
    $('#info').textContent = ok ? (sc.ch ? `${chName(sc.ch)}${sc.title ? ' · ' + sc.title : ''}` : 'The AI Morality Test') : needOf(sc) === 'answer' ? 'Make your choice to continue' : 'Finish the activity to continue';
    if ($('#nb').classList.contains('on')) notebook();
    if ($('#chd').classList.contains('on')) chapters();
  }
  function go(i) { S.i = i; render(); }
  function next() { if (ready(SCENES[S.i]) && S.i < SCENES.length - 1) go(S.i + 1); }
  function back() { if (S.i > 0) go(S.i - 1); }
  function reset() { const keep = 0; S = blank(); S.i = keep; save(); retrain(); render(); }

  function chapters() {
    $('#chlist').innerHTML = CH.map((c, n) => {
      const sc = SCENES.filter(s => s.ch === n), q = sc.filter(s => s.options), done = q.filter(s => S.ans[s.id]).length;
      const first = SCENES.indexOf(sc[0]);
      return `<li><button data-j="${first}" class="${SCENES[S.i].ch === n ? 'cur' : ''}"><span><b>${n && n < CH.length - 1 ? n + '. ' : ''}${c.name}</b><small>${c.sub}</small></span><span class="ct ${q.length && done === q.length ? 'done' : ''}">${q.length ? `${done}/${q.length}` : ''}</span></button></li>`;
    }).join('');
    $$('#chlist button').forEach(b => b.onclick = () => { closeDrawers(); go(+b.dataset.j); });
  }
  function notebook() {
    const n = examples().length;
    $('#nbody').innerHTML = `<p class="sub">A perceptron with six weights, one per moral factor. After each choice it applies the delta rule: w ← w + k·(target − output)·input.</p>
      <p style="margin:0 0 4px;font-weight:700">Trained on ${n} choice${n === 1 ? '' : 's'}</p>${weightRows(weights)}
      <h4 style="margin:0 0 8px">Recent updates</h4><p class="log">${S.log.length ? S.log.map(W.esc).join('<br>') : 'No updates yet. Make a choice.'}</p>
      <h4 style="margin:18px 0 8px">What the factors mean</h4>${FEATS.map(f => `<p style="margin:0 0 8px;font-size:15px"><b>${f.name}.</b> ${f.long}</p>`).join('')}`;
  }
  function openDrawer(k) { closeDrawers(); const d = k === 'chapters' ? $('#chd') : $('#nb'); if (k === 'chapters') chapters(); else notebook(); d.classList.add('on'); $('#veil').classList.add('on'); d.setAttribute('aria-hidden', 'false'); $('.x', d).focus(); }
  function closeDrawers() { $$('.drawer').forEach(d => { d.classList.remove('on'); d.setAttribute('aria-hidden', 'true'); }); $('#veil').classList.remove('on'); }

  $('#next').onclick = next; $('#back').onclick = back;
  $('#chBtn').onclick = () => openDrawer('chapters');
  $('#tourBtn').onclick = () => { closeDrawers(); if (S.i !== 0) go(0); setTimeout(() => TOUR.start('main'), 400); }; $('#nbBtn').onclick = () => openDrawer('notebook');
  $('#home').onclick = () => go(0);
  $('#veil').onclick = closeDrawers; $$('.drawer .x').forEach(b => b.onclick = closeDrawers);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') return closeDrawers();
    const t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.metaKey || e.ctrlKey || e.altKey) return;
    if ($('.drawer.on') || TOUR.active) return;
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
