/* The Machine: a one-layer perceptron (softmax over options) trained with the delta rule.
   Each answer option carries a feature vector: how much it honours each normative factor
   from the course's "ethics toolkit". The machine learns how much weight YOU give each factor.
   Update rule (lecture: Foundations, slide 10, generalised to several options):
     w_new = w_old + k * (target - output) * input   ->   w += k * (x_chosen - sum_i p_i x_i) - k*lambda*w   */
(function () {
  const FEATS = [
    { k: 'out',    name: 'Outcomes',        q: 'How much good?',          long: 'Fewer deaths, more welfare: the consequences of the act.', col: '#1846d1' },
    { k: 'hands',  name: 'Clean hands',     q: 'Did I do it?',            long: 'Not being the one who actively causes harm (doing vs. allowing).', col: '#0f8a4f' },
    { k: 'means',  name: 'Not a means',     q: 'Am I using someone?',     long: 'Never using a person merely as a tool (intention / double effect).', col: '#7a3fd1' },
    { k: 'fair',   name: 'Fairness',        q: 'Who gets what?',          long: 'Equal treatment and a fair share of benefits and burdens.', col: '#c25e00' },
    { k: 'rights', name: 'Rights & consent',q: 'What is owed?',           long: 'Privacy, consent, liberty: what we owe each person regardless of totals.', col: '#a3001f' },
    { k: 'auto',   name: 'Human authority', q: 'Who decides?',            long: 'Keeping humans as the authors of decisions: control, explanation, autonomy.', col: '#121316' }
  ];
  const vec = f => FEATS.map(x => (f && f[x.k]) || 0);
  const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  function softmax(z) { const m = Math.max(...z); const e = z.map(v => Math.exp(v - m)); const s = e.reduce((a, b) => a + b, 0); return e.map(v => v / s); }

  // examples: [{opts:[vec,...], y:int}]
  function train(examples, opt) {
    const o = Object.assign({ epochs: 160, lr: 0.12, l2: 0.04 }, opt || {});
    const w = FEATS.map(() => 0);
    if (!examples.length) return w;
    for (let ep = 0; ep < o.epochs; ep++) {
      for (const ex of examples) {
        const p = softmax(ex.opts.map(v => dot(w, v)));
        for (let j = 0; j < w.length; j++) {
          let expv = 0;
          for (let i = 0; i < ex.opts.length; i++) expv += p[i] * ex.opts[i][j];
          const g = ex.opts[ex.y][j] - expv;           // (target - output) * input
          w[j] += o.lr * (g - o.l2 * w[j]);
        }
      }
    }
    return w;
  }
  function predict(w, optsVecs) { return softmax(optsVecs.map(v => dot(w, v))); }

  window.MODEL = { FEATS, vec, train, predict, dot };
})();
