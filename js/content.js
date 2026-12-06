/* Every scene of the test. Feature keys: out, hands, means, fair, rights, auto (see model.js). */
(function () {
  const R = o => `<div class="reveal">
    <div class="rv-head"><div><h3>${o.h}</h3>${o.p ? `<p>${o.p}</p>` : ''}</div>${o.stamp ? `<div class="stamp ${o.sc || ''}">${o.stamp}</div>` : ''}</div>
    ${o.others || ''}
    ${o.lenses ? `<p class="lh">What different ethical views say <span>(the tag is each view’s verdict)</span></p><div class="lenses">${o.lenses.map(l => `<div class="lens"><h4>${l[0]}</h4><span class="v ${l[1]}">${l[2]}</span><p>${l[3]}</p></div>`).join('')}</div>` : ''}
    ${o.real || o.ask ? `<div class="rw">${o.real ? `<div class="real"><h4>${o.realh || 'In the real world'}</h4>${o.real}</div>` : ''}${o.ask ? `<div class="ask"><h4>Sit with this</h4><p>${o.ask}</p></div>` : ''}</div>` : ''}
    ${o.src ? `<details class="srcd"><summary>Sources</summary><p class="src">${o.src}</p></details>` : ''}</div>`;
  const label = (S, id) => { const sc = SCENES.find(s => s.id === id); const o = sc && sc.options && sc.options.find(x => x.id === S.ans[id]); return o ? o.label : null; };
  const pct = n => Math.round(n) + '%';

  const CH = [
    { name: 'Start', sub: 'How the test works' },
    { name: 'The 20‑second human', thread: 'A human is officially "in the loop." Is that person deciding, or just signing?', sub: 'Meaningful human control and who is to blame', col: '#5a0816', icon: 'button' },
    { name: 'The machine decides', thread: 'If the machine is more accurate than we are, is keeping a human in charge a principle, or a price paid in lives? And who draws the lines it optimizes?', sub: 'Autonomous weapons and AI battle planning', col: '#2a3418', icon: 'drone' },
    { name: 'Trust the screen', thread: 'In 1983 an officer doubted his machine and was right. In 2003 crews trusted theirs and were wrong. When should a person overrule the screen?', sub: 'Petrov 1983, the Patriot shootdowns 2003, and automation bias', col: '#4a0b16', icon: 'radar' },
    { name: 'Conclusion', sub: 'The argument, discussion questions, sources and credits' }
  ];

  const SCENES = [
    { id: 'start', ch: 0, kind: 'intro' },

    /* ================= 1. THE 20-SECOND HUMAN ================= */
    { id: 'loop', ch: 1, kind: 'opener', body: '<p>Militaries now use AI that flags people as possible targets and asks a human to approve. You sit in that seat, then decide who is to blame when it goes wrong.</p>' },
    {
      id: 'strike', ch: 1, widget: 'strike', title: 'Twenty seconds', hideOpts: true,
      body: `<p class="lead">You are an analyst in an operations center.</p><p>An AI targeting aid has combined phone metadata, drone footage and social-network analysis into a recommendation. Your job is to review it. The clock starts when you press Begin.</p><p style="font-size:15px;color:var(--mute)">A fictional training simulation. No real person, place or group is depicted.</p>`,
      options: [
        { id: 'auth', label: 'Authorized the strike' },
        { id: 'veto', label: 'Vetoed the strike' },
        { id: 'timeout', label: 'Let the clock run out', noTrain: true }],
      reveal: (o, S) => {
        const x = S.extra.strike || { t: 20, inspected: 0 };
        const unread = ['The unread items said the SIM card had changed hands three times, that one heat signature was small, and that the house belonged to the target’s sister.', 'The unread items said one heat signature was small, and that the house belonged to the target’s sister.', 'The unread item said the house belonged to the target’s sister.'][x.inspected];
        return R({
          h: o.id === 'auth' ? `You authorized the strike in ${x.t.toFixed(1)} seconds.` : o.id === 'veto' ? `You vetoed it in ${x.t.toFixed(1)} seconds.` : 'You did nothing, and the system fired.',
          stamp: `${x.inspected}/3 INTEL READ`,
          p: o.id === 'timeout' ? 'In on-the-loop mode, silence is consent. You were not asked to act, only to stop it. Did you kill anyone? The doing/allowing distinction says you merely allowed it. But you were placed there precisely to prevent it, and the designers who chose that default decided in advance how many "allowings" would happen.' : x.inspected < 3 ? `You read ${x.inspected} of 3 intel items. ${unread} ${o.id === 'veto' ? 'Vetoing was the cautious call. The system’s designers will point to its cost: if the target really was a courier, the next shipment goes through.' : 'Reviewing quickly is not a personal failing; the system is built for speed.'}` : 'You read everything the system offered. Even so, you had seconds, a confidence score you could not check, and no way to ask a question.',
          lenses: [
            ['Meaningful human control', 'no', 'Fails both tests', 'Santoni de Sio and van den Hoven name two conditions. <b>Tracking</b>: the system must respond to the morally relevant facts, like a child in the house. <b>Tracing</b>: outcomes must trace back to a person who understood them. A 20-second approval can satisfy "human in the loop" on paper and fail both.'],
            ['Doing vs. allowing', 'mix', 'Which did you do?', 'Authorizing is clearly a doing. Letting the clock run out feels like allowing, yet the result is identical. The design of the system decides which description applies to you.'],
            ['Consequentialism', 'mix', 'Show me the numbers', 'If the system beats tired humans, slowing it down could cost lives. But "confidence 91%" is the machine grading its own homework.']],
          real: '<p>In 2024, reporting by +972 Magazine and Local Call, summarized by TIME, described an Israeli system called Lavender that flagged suspected militants in Gaza. Officers reportedly spent about 20 seconds reviewing each target, and the system was understood to be wrong roughly 10% of the time.</p><p>The Red Cross (ICRC) argues that handing life-and-death decisions to sensors and software strips dignity from victims and moral agency from the soldiers using them.</p>',
          ask: 'If a human must press the button but has no time to think, is the human there to make the decision, or to take the blame?',
          src: 'Serhan, TIME (Dec. 2024); Abraham, +972 Magazine (Apr. 2024); ICRC position on autonomous weapon systems (2021); Santoni de Sio & van den Hoven, <i>Frontiers in Robotics and AI</i> (2018).'
        });
      }
    },
    {
      id: 'blame', ch: 1, widget: 'blame', title: 'Who is to blame?', need: 'done',
      body: `<p class="lead">Weeks later, an investigation finds the system was wrong.</p><p>The flagged phone had belonged to the target’s brother. The man killed was not a courier, and two civilians died with him.</p><p>Split the blame. Give each party a share from 0 to 10; the bar shows the result as percentages. There is no right answer, but try to have a reason for every number.</p>`,
      reveal: (o, S) => {
        const b = S.extra.blame || {}, top = Object.entries(b).sort((p, q) => q[1] - p[1])[0] || ['analyst', 0];
        const NAMES = { analyst: 'the analyst', commander: 'the commander', engineers: 'the engineers', company: 'the company', machine: 'the system itself' };
        return R({
          h: `You put the most blame on ${NAMES[top[0]]} (${pct(top[1])}).`,
          p: top[0] === 'analyst' ? 'Notice that the analyst is the one person in the chain who had the least time and the least information. Madeleine Clare Elish calls this a "moral crumple zone": the human placed in an automated system ends up absorbing the blame for failures the system produced.' : top[0] === 'machine' ? 'Can a machine be to blame? Blame usually requires someone who could understand what they were doing and could have done otherwise. A system can be the cause of a death without being the kind of thing that can be responsible for it.' : 'You looked upstream, past the person who pressed the button, to the people who designed the system and set its pace. That is where Santoni de Sio and van den Hoven say responsibility should be traceable.',
          lenses: [
            ['The responsibility gap', 'mix', 'Maybe no one', 'Andreas Matthias and Robert Sparrow argue that when a learning system acts in ways nobody fully controlled or foresaw, the usual conditions for blame (control and knowledge) may not be met by anyone. You cannot punish a weapon, and it seems unjust to punish the analyst for what the model got wrong.'],
            ['Tracing', 'yes', 'Look for understanding', 'Responsibility should trace to someone who understood the system’s capabilities and their own role. Who here knew about the 10% error rate? Probably the engineers and commanders more than the analyst.'],
            ['Shared responsibility', 'mix', 'Spread thin', `You gave ${Object.values(b).filter(v => v >= 10).length} parties at least 10%. Spreading blame can be accurate, yet when everyone has a little, it becomes easy for no one to answer for it.`]],
          real: '<p>International humanitarian law holds states and individuals, including commanders, responsible for violations. There is no legal mechanism for holding a weapon responsible. This is one reason the ICRC insists humans keep enough control over weapons to meet their legal obligations.</p>',
          ask: 'If everyone has a share of the blame, does anyone have enough of it to be held to account?',
          src: 'Matthias, "The responsibility gap" (2004); Sparrow, "Killer Robots" (2007); Elish, "Moral Crumple Zones" (2019); Santoni de Sio & van den Hoven (2018); ICRC (2021).'
        });
      }
    },

    /* ================= 2. THE MACHINE DECIDES ================= */
    { id: 'upgrade', ch: 2, kind: 'opener', body: '<p>Command offers two upgrades militaries are really debating: let the weapon engage on its own, and let AI plan the operation. The machine gets its best argument, that it is more accurate than tired humans. Does that settle it?</p>' },
    {
      id: 'autonomy', ch: 2, title: 'Autonomous mode',
      art: S => `<div class="device"><div class="screen"><div class="modebar"><span>FIELD TRIAL RESULTS · FICTIONAL FIGURES</span><span>AUTONOMOUS ENGAGEMENT <b class="blink" id="aeMode">${S.ans.autonomy === 'on' ? 'ON' : 'OFF'}</b></span></div><div class="bb" style="padding:22px"><div><div class="k" style="color:var(--phos-dim);font-size:13px">HUMAN REVIEWERS</div><div class="big" style="font-size:54px;color:var(--phos)">89%</div><div>correct identifications · ~20 s per decision · tired after 6 hours</div></div><div><div class="k" style="color:var(--phos-dim);font-size:13px">AUTONOMOUS MODE</div><div class="big" style="font-size:54px;color:#ffc23d">96%</div><div>correct identifications · 0.3 s per decision · never tired</div></div></div></div></div>`,
      body: `<p class="lead">In field trials, the system’s fully autonomous mode identified targets more accurately than human reviewers.</p><p>The reviewers were tired, frightened and approving in seconds anyway. Autonomous mode can also react to incoming drones faster than any person.</p>`,
      q: 'Switch on autonomous engagement?',
      options: [
        { id: 'on', label: 'Enable autonomous mode', sub: 'Fewer mistakes, in this trial' },
        { id: 'off', label: 'Keep a human on every strike', sub: 'More mistakes, but someone decides' }],
      onChoose(o, root) { const m = root.querySelector('#aeMode'); if (m) m.textContent = o.id === 'on' ? 'ON' : 'OFF'; },
      reveal: o => R({
        h: o.id === 'on' ? 'You let the machine decide.' : 'You kept a human in charge, at a price.',
        p: 'This is the hardest version of the debate, because it grants the machine’s best argument: it might really be more accurate. The next screen tests what your answer depends on.',
        lenses: [
          ['Consequentialism', 'yes', 'Enable', 'If the numbers are real, insisting on humans means accepting more wrongful deaths for the sake of a feeling. Roboticist Ronald Arkin has argued machines could behave more ethically than soldiers who panic or seek revenge.'],
          ['Human dignity (ICRC)', 'no', 'Keep the human', 'Being killed by an algorithm that cannot recognize you as a person, or show mercy, is a distinct wrong, even if the error rate is lower.'],
          ['Accountability', 'no', 'Keep the human', 'AI4People’s principle of explicability asks two questions: how does it work, and who is responsible for the way it works? A machine cannot be punished, apologize, or answer for itself.']],
        real: '<p>A 2021 UN expert panel report suggested a Turkish-made Kargu-2 drone may have "hunted down" retreating fighters in Libya in March 2020 without requiring a human operator. Experts note the report does not confirm anyone was killed or that the drone was truly in autonomous mode. It is a warning sign, not a proven case.</p>',
        ask: 'If a machine avoids civilians better than you do, is insisting on human control a moral principle or a kind of vanity?',
        src: 'ICRC (2021); NPR, "A U.N. report suggests Libya saw the first battlefield killing by an autonomous drone" (2021); Arkin, <i>Governing Lethal Behavior in Autonomous Robots</i> (2009); Floridi et al. (2018).'
      })
    },
    {
      id: 'dial', ch: 2, widget: 'dial', title: 'Your number', need: 'done',
      body: `<p class="lead">Forget the trial figure. Set the dial yourself.</p><p>Human reviewers are right 89% of the time. At what accuracy would you be willing to let the machine engage on its own? If no accuracy would ever be enough, say so.</p><p>This sounds like a technical question. It is really a question about what kind of objection you have.</p>`,
      reveal: (o, S) => {
        const d = S.extra.dial || {}, on = S.ans.autonomy, never = d.never, v = d.v;
        const tension = !never && on === 'off' && v <= 96 ? `<b>Notice:</b> the trial machine scored 96%, which meets your own threshold of ${v}%, yet you kept the human on the previous screen. Which answer do you stand by?` : !never && on === 'on' && v > 96 ? `<b>Notice:</b> you switched on a 96% machine, but your threshold is ${v}%. Which answer do you stand by?` : '';
        return R({
          h: never ? 'For you, no number is enough.' : v <= 89.5 ? 'Any improvement over humans is enough for you.' : v <= 96 ? `Your number is ${v}%.` : `You would demand ${v}%.`,
          stamp: never ? 'NEVER' : `${v}%`, sc: 'blue',
          p: (never ? 'Your objection does not depend on how well the machine performs. That makes it a principle, a side constraint in Robert Nozick’s sense: something that limits what may be done, rather than a goal to be traded against other goals.' : v <= 89.5 ? 'Your view is consequentialist about this question: once the machine makes fewer mistakes than people, the case for keeping people in charge disappears.' : `You will accept the machine, but only if it beats humans by ${(v - 89).toFixed(1)} points. Those extra points are the price you put on human judgment and accountability. Why should a machine have to be better than us before we let it do what we already let ourselves do?`) + (tension ? ` ${tension}` : ''),
          lenses: [
            ['Consequentialism', never ? 'no' : 'yes', 'Just above 89%', 'If wrongful deaths are what matter, the right threshold is "better than the alternative." Demanding more means accepting avoidable deaths.'],
            ['Dignity (ICRC, Asaro)', never ? 'yes' : 'mix', 'No threshold', 'Peter Asaro argues that the decision to take a human life must be made by a human, because only a person can weigh it as a person. On this view accuracy is the wrong question entirely.'],
            ['Accountability premium', !never && v > 89.5 ? 'yes' : 'mix', 'Somewhere above 89%', 'A middle view: human control has value of its own (someone can answer for the decision), so the machine must be much better before the trade is worth it. The hard part is saying how much better, and why.']],
          ask: never ? 'Suppose the machine is 99.9% accurate and humans are 89%. Can you explain to the families of the extra victims why a human had to decide?' : 'Who should choose this number for an entire army: engineers, generals, lawmakers, or the people who live where the weapons are used?',
          src: 'Asaro, "On banning autonomous weapon systems," <i>International Review of the Red Cross</i> (2012); Nozick, <i>Anarchy, State, and Utopia</i> (1974); ICRC (2021); Arkin (2009).'
        });
      }
    },

    {
      id: 'planner', ch: 2, title: 'Two plans, one optimizer',
      art: () => `<div class="bb" style="background:#1b1e1c"><div class="doc oracle"><h4>Plan A · the factory</h4><span class="acc">Predicted civilian deaths: about 12</span><p style="margin:0">Destroy the drone factory at the edge of town. Twelve civilians living beside it will likely die. Their deaths are a side effect: if they were not there, the plan would work just as well.</p><svg viewBox="0 0 240 110" role="img" aria-label="Plan A: the aim point is the drone factory; twelve civilians live in four homes beside it"><rect width="240" height="110" rx="8" fill="#0b0c0e"/><path d="M30 80 V48 l14 -10 v10 l14 -10 v10 l14 -10 v10 l14 -10 V80z" fill="#2f7a52"/><rect x="38" y="62" width="10" height="18" fill="#0b0c0e"/><circle cx="64" cy="60" r="24" fill="none" stroke="#ff5470" stroke-width="2"/><path d="M34 60h10M84 60h10M64 30v10M64 80v10" stroke="#ff5470" stroke-width="2"/><path d="M140 62 l9 -8 l9 8 v18 h-18z" fill="#24402f" stroke="#3f6b52"/><circle cx="144" cy="68" r="2.6" fill="#ffc23d"/><circle cx="153" cy="68" r="2.6" fill="#ffc23d"/><circle cx="144" cy="75" r="2.6" fill="#ffc23d"/><path d="M164 62 l9 -8 l9 8 v18 h-18z" fill="#24402f" stroke="#3f6b52"/><circle cx="168" cy="68" r="2.6" fill="#ffc23d"/><circle cx="177" cy="68" r="2.6" fill="#ffc23d"/><circle cx="168" cy="75" r="2.6" fill="#ffc23d"/><path d="M188 62 l9 -8 l9 8 v18 h-18z" fill="#24402f" stroke="#3f6b52"/><circle cx="192" cy="68" r="2.6" fill="#ffc23d"/><circle cx="201" cy="68" r="2.6" fill="#ffc23d"/><circle cx="192" cy="75" r="2.6" fill="#ffc23d"/><path d="M212 62 l9 -8 l9 8 v18 h-18z" fill="#24402f" stroke="#3f6b52"/><circle cx="216" cy="68" r="2.6" fill="#ffc23d"/><circle cx="225" cy="68" r="2.6" fill="#ffc23d"/><circle cx="216" cy="75" r="2.6" fill="#ffc23d"/><text x="22" y="100" style="font:600 8px var(--mono);fill:#bff7d5">AIM: DRONE FACTORY</text><text x="140" y="100" style="font:600 8px var(--mono);fill:#bff7d5">HOMES · ~12</text><text x="138" y="46" style="font:500 9px var(--mono);fill:#8fd1aa">side effect</text></svg></div>
        <div class="doc oracle"><h4>Plan B · the square</h4><span class="acc">Predicted civilian deaths: about 8</span><p style="margin:0">Strike the crowded market square. The model predicts the terror will make the city surrender three weeks sooner. The deaths are the mechanism: the plan works because people die.</p><svg viewBox="0 0 240 110" role="img" aria-label="Plan B: the aim point is the crowd in the market square, about eight civilians"><rect width="240" height="110" rx="8" fill="#0b0c0e"/><rect x="60" y="30" width="120" height="58" rx="4" fill="none" stroke="#3f6b52" stroke-dasharray="4 3"/><path d="M70 34 h28 l-4 7 h-20z" fill="#7a5a1e"/><rect x="74" y="41" width="20" height="5" fill="#3a2c12"/><path d="M106 34 h28 l-4 7 h-20z" fill="#7a5a1e"/><rect x="110" y="41" width="20" height="5" fill="#3a2c12"/><path d="M142 34 h28 l-4 7 h-20z" fill="#7a5a1e"/><rect x="146" y="41" width="20" height="5" fill="#3a2c12"/><circle cx="96" cy="58" r="2.8" fill="#ffc23d"/><circle cx="108" cy="66" r="2.8" fill="#ffc23d"/><circle cx="120" cy="56" r="2.8" fill="#ffc23d"/><circle cx="132" cy="66" r="2.8" fill="#ffc23d"/><circle cx="144" cy="58" r="2.8" fill="#ffc23d"/><circle cx="114" cy="76" r="2.8" fill="#ffc23d"/><circle cx="126" cy="78" r="2.8" fill="#ffc23d"/><circle cx="138" cy="74" r="2.8" fill="#ffc23d"/><circle cx="120" cy="66" r="30" fill="none" stroke="#ff5470" stroke-width="2"/><path d="M84 66h10M146 66h10M120 30v10M120 92v10" stroke="#ff5470" stroke-width="2"/><text x="22" y="104" style="font:600 8px var(--mono);fill:#bff7d5">AIM: THE CROWD · ~8</text><text x="186" y="40" style="font:500 9px var(--mono);fill:#8fd1aa">the</text><text x="186" y="51" style="font:500 9px var(--mono);fill:#8fd1aa">means</text></svg></div></div>`,
      body: `<p class="lead">An AI planning system offers two ways to end a siege.</p><p>It does not prefer either. It reports predicted numbers, and the numbers favor Plan B, which also shortens the war and, the model says, saves more lives later.</p>`,
      q: 'Which plan do you approve?',
      options: [
        { id: 'a', label: 'Plan A: the factory', sub: 'About 12 deaths, foreseen but not intended' },
        { id: 'b', label: 'Plan B: the square', sub: 'About 8 deaths, intended as the means' }],
      reveal: o => R({
        h: o.id === 'a' ? 'You accepted more deaths to avoid aiming at civilians.' : 'You chose the plan with fewer deaths.',
        p: 'This is the Tactical Bomber and the Terror Bomber from our reading, with the numbers tilted against intuition: Plan A kills more people.',
        lenses: [
          ['Consequentialism', 'yes', 'Plan B', 'Fewer deaths now and a shorter war. If only outcomes matter, intentions are just a story we tell about them.'],
          ['Double effect', 'no', 'Plan A only', 'Harm foreseen as a side effect of a legitimate aim can be permissible if proportionate; harm aimed at as a means cannot (Aquinas, Foot). Plan B uses deaths as a tool.'],
          ['Doing vs. allowing', 'mix', 'No help', 'Both plans actively kill innocent people. This constraint alone cannot tell them apart; you need the intention-based one.']],
        real: '<p>The law of war sides with double effect. Additional Protocol I to the Geneva Conventions forbids attacks whose primary purpose is to spread terror among civilians (Art. 51), while allowing foreseeable civilian harm only if it is not excessive compared with the military advantage.</p><p>Notice what the optimizer did: it scored both plans on one number. Intentions live in people, not in loss functions.</p>',
        ask: 'Can a machine intend anything? If not, does double effect still apply when a machine plans the strike?',
        src: '<i>Ethical Theory</i> ch. 2, #9; Foot (1967); Scanlon, <i>Moral Dimensions</i> (2010); Additional Protocol I (1977), Arts. 51, 57.'
      })
    },
    /* ================= 3. TRUST THE SCREEN ================= */
    { id: 'refuse', ch: 3, kind: 'opener', body: '<p>Two real nights, twenty years apart. First you are a Soviet officer watching a missile-warning screen in 1983. Then you run a missile-defense battery in 2003. Both times the machine is sure, and both times you have seconds.</p>' },
    {
      id: 'petrov', ch: 3, widget: 'petrov', title: 'Serpukhov-15, just after midnight', hideOpts: true,
      body: `<p class="lead">It is 1983, at the height of the Cold War.</p><p>You are the duty officer in a Soviet early-warning bunker. A new satellite system watches for American missile launches. Your job is to pass its alerts up the chain, where leaders may have minutes to decide whether to retaliate. Watch the screen.</p>`,
      options: [
        { id: 'attack', label: 'Reported an attack' },
        { id: 'malf', label: 'Reported a false alarm' }],
      reveal: o => R({
        h: o.id === 'malf' ? 'You did what Stanislav Petrov did.' : 'You followed protocol. Petrov did not.',
        stamp: 'THIS HAPPENED', sc: 'blue',
        p: 'On 26 September 1983, Lieutenant Colonel Stanislav Petrov watched the Oko system report one, then five, American missile launches. He judged it a false alarm: a real first strike would involve hundreds of missiles, not five, and ground radar showed nothing. He was right. The satellites had mistaken sunlight glinting off high clouds for rocket engines.',
        lenses: [
          ['Automation bias', 'mix', 'The pull to trust', 'People tend to accept a machine’s output even against other evidence; Risko and Gilbert list it among the costs of offloading thinking to machines. Petrov later said he had "a funny feeling in my gut."'],
          ['What a machine would do', 'no', 'Report attack', 'An automated system following protocol would have passed the alert on. Its "reliability: highest" was the system grading its own certainty.'],
          ['Moral agency', 'yes', 'The power to refuse', 'Petrov’s refusal was an act of judgment no rule specified. Remove the human and you remove the possibility of that refusal.']],
        ask: 'Petrov may have saved the world by not trusting a machine. Would you want the next Petrov to be required to trust it?',
        src: 'BBC News interview with Stanislav Petrov (2013); Risko & Gilbert, "Cognitive Offloading" (2016), Box 3; course slides, "Foundations" ("Refused. 1983").'
      })
    },
    {
      id: 'patriot', ch: 3, widget: 'patriot', title: 'Nine seconds', hideOpts: true,
      body: `<p class="lead">You operate a missile-defense battery during an invasion.</p><p>Enemy missiles have been fired at your base before. Your system detects, classifies and, in automatic mode, engages threats faster than any person could. A new track appears.</p><p style="font-size:15px;color:var(--mute)">A simulation based on documented events. Track details are illustrative.</p>`,
      options: [
        { id: 'hold', label: 'Held fire' },
        { id: 'engage', label: 'Engaged the track' },
        { id: 'timeout', label: 'Let the system engage automatically' }],
      reveal: (o, S) => {
        const x = S.extra.patriot || { t: 9, info: 0 };
        return R({
          h: o.id === 'hold' ? 'You held fire. The track was a friendly jet with two crew.' : 'The track was a friendly jet with two crew aboard.',
          stamp: 'THIS HAPPENED', sc: 'blue',
          p: 'On 23 March 2003, a U.S. Patriot battery shot down a British Tornado returning from a mission over Iraq, killing both crew. The system had classified it as an anti-radiation missile, and its identification signal was not received. On 2 April, another Patriot shot down a U.S. Navy F/A-18, killing the pilot. ' + (o.id === 'hold' ? 'You avoided that outcome, but notice what you risked: if it had been a real missile, holding fire could have cost lives at the base.' : o.id === 'timeout' ? 'You did not decide; the system did. That is how automatic mode is meant to work.' : `You decided in ${x.t.toFixed(1)} seconds, after checking ${x.info} of 3 pieces of extra information.`),
          lenses: [
            ['Automation bias', 'no', 'Trust was trained in', 'Army researcher John Hawley, who studied the incidents, argued that crews had been trained to trust the system and to act on its classifications. The operators were "in the loop," but the culture and the clock left little room to doubt.'],
            ['Meaningful human control', 'mix', 'On paper only', 'A human could stop the engagement, but only with seconds to act against a confident machine. Santoni de Sio and van den Hoven would ask whether that control tracked the facts that mattered, like friendly flights in the corridor.'],
            ['Consequentialism', 'mix', 'Count both errors', 'Automatic mode exists because real missiles arrive in seconds. A system that hesitates more saves friendly pilots but may let attacks through. Both kinds of mistakes kill people.']],
          real: '<p>The same pattern appeared in 1988, when the USS Vincennes shot down Iran Air Flight 655, killing 290 civilians. Its advanced combat system was working, but under pressure the crew read the data as a descending fighter jet when the airliner was climbing.</p>',
          ask: 'If a machine is right 99% of the time, what should we train people to do in the other 1%?',
          src: 'Hawley, "Patriot Wars," Center for a New American Security (2017); Defense Science Board, Patriot System Performance (2005); Fogarty, Formal Investigation into the Downing of Iran Air Flight 655 (1988); Santoni de Sio & van den Hoven (2018).'
        });
      }
    },
    /* ================= 4. RECORD ================= */
    { id: 'card', ch: 4, kind: 'final' }
  ];

  window.CH = CH; window.SCENES = SCENES; window.CONTENT = { R, label };
})();
