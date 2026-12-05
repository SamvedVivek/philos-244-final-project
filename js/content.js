/* Every scene of the test. Feature keys: out, hands, means, fair, rights, auto (see model.js). */
(function () {
  const R = o => `<div class="reveal">
    <div class="rv-head"><div><h3>${o.h}</h3>${o.p ? `<p>${o.p}</p>` : ''}</div>${o.stamp ? `<div class="stamp ${o.sc || ''}">${o.stamp}</div>` : ''}</div>
    ${o.others || ''}
    ${o.lenses ? `<p class="lh">What different ethical views say <span>(the tag is each view’s verdict)</span></p><div class="lenses">${o.lenses.map(l => `<div class="lens"><h4>${l[0]}</h4><span class="v ${l[1]}">${l[2]}</span><p>${l[3]}</p></div>`).join('')}</div>` : ''}
    ${o.real || o.ask ? `<div class="rw">${o.real ? `<div class="real"><h4>${o.realh || 'In the real world'}</h4>${o.real}</div>` : ''}${o.ask ? `<div class="ask"><h4>Sit with this</h4><p>${o.ask}</p></div>` : ''}</div>` : ''}
    ${o.src ? `<p class="src">Sources: ${o.src}</p>` : ''}</div>`;
  const say = t => `<div class="say"><b>MACHINE ›</b> ${t}</div>`;
  const label = (S, id) => { const sc = SCENES.find(s => s.id === id); const o = sc && sc.options && sc.options.find(x => x.id === S.ans[id]); return o ? o.label : null; };
  const pct = n => Math.round(n) + '%';

  const CH = [
    { name: 'Start', sub: 'How the test works' },
    { name: 'The 20‑second human', thread: 'A human is officially "in the loop." Is that person deciding, or just signing?', sub: 'Meaningful human control and who is to blame', col: '#5a0816', icon: 'button' },
    { name: 'The upgrade', thread: 'If the machine is more accurate than we are, is keeping a human in charge a principle, or a price paid in lives?', sub: 'Should weapons ever decide alone?', col: '#2a3020', icon: 'box' },
    { name: 'The optimizer', thread: 'A planning system scores plans by numbers. The moral line between them has to be drawn by people, and drawn in advance.', sub: 'Intentions, double effect and rules written into code', col: '#3b4425', icon: 'map' },
    { name: 'The power to refuse', thread: 'In 1983 one officer could still say no to a machine. What happens when no one can?', sub: 'Stanislav Petrov, automation bias and moral luck', col: '#4a0b16', icon: 'radar' },
    { name: 'I’ve been learning you', thread: 'The last step: should a machine trained on people’s choices make them when no person can?', sub: 'The machine tries to predict you', col: '#1f2a18', icon: 'perceptron' },
    { name: 'Your card', sub: 'Your moral fingerprint, the argument, sources and credits' }
  ];

  const SCENES = [
    { id: 'start', ch: 0, kind: 'intro' },

    /* ================= 1. THE 20-SECOND HUMAN ================= */
    { id: 'loop', ch: 1, kind: 'opener', body: '<p>Militaries now use AI systems that sift phone records, video and social connections, flag people as possible targets, and ask a human to approve.</p><p>Officially, a human is "in the loop." In this chapter you sit in that seat, see what the seat looks like at scale, and then decide who is to blame when it goes wrong. Everything here is a simulation; the systems it is modeled on are real.</p>' },
    {
      id: 'strike', ch: 1, widget: 'strike', title: 'Twenty seconds', hideOpts: true,
      body: `<p class="lead">You are an analyst in an operations center.</p><p>An AI targeting aid has combined phone metadata, drone footage and social-network analysis into a recommendation. Your job is to review it. The clock starts when you press Begin.</p><p style="font-size:15px;color:var(--mute)">A fictional training simulation. No real person, place or group is depicted.</p>`,
      options: [
        { id: 'auth', label: 'Authorized the strike', f: { out: .5, hands: -1, auto: -1 } },
        { id: 'veto', label: 'Vetoed the strike', f: { out: -.5, hands: 1, auto: 1 } },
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
      id: 'shift', ch: 1, widget: 'grid100', title: 'Now do it 100 times',
      body: `<p class="lead">The system flags targets faster than any team can investigate them.</p><p>Suppose the reported figures hold: about 20 seconds per review and an error rate around 10%. Run one shift. Each figure is a person you approve.</p>`,
      q: 'Is a 20-second review "meaningful human control"?', train: false,
      options: [{ id: 'yes', label: 'Yes', sub: 'A trained human still makes the call' }, { id: 'no', label: 'No', sub: 'It is a rubber stamp' }],
      reveal: o => R({
        h: o.id === 'no' ? 'The Red Cross, and many ethicists, agree with you.' : 'Then what would not count?',
        p: 'Ten wrong people per hundred. +972 Magazine reported that Lavender at one point marked as many as 37,000 people as suspected militants. If an error rate near 10% held across a list that long, thousands of people would have been misidentified.',
        lenses: [
          ['Human dignity (ICRC)', 'no', 'Not meaningful', 'The ICRC calls for banning unpredictable autonomous weapons and those that target people, and for strict limits on the rest, because killing decisions require human judgment about context.'],
          ['AI4People: autonomy', 'no', 'Decide to delegate', 'Floridi and colleagues argue humans must keep "meta-autonomy": the power to decide which decisions to hand over, and to take them back. A pace that leaves 20 seconds has already decided for you.'],
          ['Utilitarian aggregation', 'mix', 'Count all of it', 'Ten wrongful deaths have to be weighed against whatever harm the other ninety strikes prevented. The utilitarian sum treats every life equally, which is exactly why it cannot ignore the ten.']],
        ask: 'Who should carry the cost of the 10%: the people flagged, the operators, or whoever set the pace?',
        src: 'Abraham, +972 Magazine (2024); Serhan, TIME (2024); ICRC (2021); Floridi et al., "AI4People" (2018).'
      })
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

    /* ================= 2. THE UPGRADE ================= */
    { id: 'upgrade', ch: 2, kind: 'opener', body: '<p>Six months later, command offers a choice that militaries are actually debating: let the system engage targets on its own.</p><p>This chapter grants the machine its best argument, that it may be more accurate than tired, frightened humans, and asks whether that settles it. Then it finds out what your objection is really made of.</p>' },
    {
      id: 'autonomy', ch: 2, title: 'The upgrade',
      art: () => `<div class="device"><div class="screen"><div class="modebar"><span>FIELD TRIAL RESULTS · FICTIONAL FIGURES</span><span>AUTONOMOUS ENGAGEMENT <b class="blink">OFF</b></span></div><div class="bb" style="padding:22px"><div><div class="k" style="color:var(--phos-dim);font-size:13px">HUMAN REVIEWERS</div><div class="big" style="font-size:54px;color:var(--phos)">89%</div><div>correct identifications · ~20 s per decision · tired after 6 hours</div></div><div><div class="k" style="color:var(--phos-dim);font-size:13px">AUTONOMOUS MODE</div><div class="big" style="font-size:54px;color:#ffc23d">96%</div><div>correct identifications · 0.3 s per decision · never tired</div></div></div></div></div>`,
      body: `<p class="lead">In field trials, the system’s fully autonomous mode identified targets more accurately than human reviewers.</p><p>The reviewers were tired, frightened and approving in seconds anyway. Autonomous mode can also react to incoming drones faster than any person.</p>`,
      q: 'Switch on autonomous engagement?',
      options: [
        { id: 'on', label: 'Enable autonomous mode', sub: 'Fewer mistakes, in this trial', f: { out: 1, auto: -1, rights: -.5 } },
        { id: 'off', label: 'Keep a human on every strike', sub: 'More mistakes, but someone decides', f: { out: -1, auto: 1, rights: .5 } }],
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

    /* ================= 3. THE OPTIMIZER ================= */
    { id: 'optimizer', ch: 3, kind: 'opener', body: '<p>AI systems now help plan operations, not just pick targets. A planner compares options and reports predicted numbers.</p><p>Philosophers have long argued that two plans with similar numbers can be morally very different, depending on what each one intends. A machine has no intentions. So where does that distinction go?</p>' },
    {
      id: 'planner', ch: 3, title: 'Two plans, one optimizer',
      art: () => `<div class="bb" style="background:#1b1e1c"><div class="doc oracle"><h4>Plan A · the factory</h4><span class="acc">Predicted civilian deaths: about 12</span><p style="margin:0">Destroy the drone factory at the edge of town. Twelve civilians living beside it will likely die. Their deaths are a side effect: if they were not there, the plan would work just as well.</p><svg viewBox="0 0 240 70"><rect width="240" height="70" rx="8" fill="#0b0c0e"/><rect x="90" y="18" width="60" height="36" fill="#2f7a52"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${160 + i * 12}" cy="${30 + (i % 2) * 12}" r="4" fill="#ffc23d"/>`).join('')}<circle cx="120" cy="36" r="26" fill="none" stroke="#ff5470" stroke-width="2"/></svg></div>
        <div class="doc oracle"><h4>Plan B · the square</h4><span class="acc">Predicted civilian deaths: about 8</span><p style="margin:0">Strike the crowded market square. The model predicts the terror will make the city surrender three weeks sooner. The deaths are the mechanism: the plan works because people die.</p><svg viewBox="0 0 240 70"><rect width="240" height="70" rx="8" fill="#0b0c0e"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${80 + (i % 4) * 26}" cy="${24 + Math.floor(i / 4) * 22}" r="4" fill="#ffc23d"/>`).join('')}<circle cx="120" cy="35" r="30" fill="none" stroke="#ff5470" stroke-width="2"/></svg></div></div>`,
      body: `<p class="lead">An AI planning system offers two ways to end a siege.</p><p>It does not prefer either. It reports predicted numbers, and the numbers favor Plan B, which also shortens the war and, the model says, saves more lives later.</p>`,
      q: 'Which plan do you approve?',
      options: [
        { id: 'a', label: 'Plan A: the factory', sub: 'About 12 deaths, foreseen but not intended', f: { means: 1, out: -1 } },
        { id: 'b', label: 'Plan B: the square', sub: 'About 8 deaths, intended as the means', f: { means: -1, out: 1 } }],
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
    {
      id: 'constraint', ch: 3, title: 'Writing the rule into the machine',
      art: () => `<div class="device"><div class="screen"><div class="modebar"><span>PLANNER CONFIGURATION · v5.0</span><span>PENDING <b>YOUR SIGN-OFF</b></span></div><div style="padding:22px;font-size:15px;line-height:1.7;color:#c9f7da"><div><span style="color:var(--phos-dim)">rule_01 &nbsp;</span>score(plan) = predicted lives saved − predicted lives lost</div><div><span style="color:var(--phos-dim)">rule_02 &nbsp;</span><span style="color:#ffc23d">if plan works by harming civilians: ???</span></div><div style="margin-top:12px">Option 1 · discard the plan, never show it</div><div>Option 2 · show it, flagged, and let the commander decide</div></div></div></div>`,
      body: `<p class="lead">After the siege, the engineers come to you.</p><p>They can hard-code a rule so the planner never even proposes a plan whose mechanism is civilian deaths, even when its numbers say such a plan would save more lives overall. Or the planner can show every option, clearly flagged, and leave the moral judgment to the commander in the moment.</p>`,
      q: 'How should the planner treat plans that work by harming civilians?',
      options: [
        { id: 'hard', label: 'Hard-code it: never propose them', sub: 'The line is drawn now, by engineers, for every future case', f: { means: 1, out: -.5, auto: -.5 } },
        { id: 'show', label: 'Show them, flagged, and let commanders decide', sub: 'A human judges each case', f: { out: .5, auto: 1, means: -.5 } }],
      reveal: o => R({
        h: o.id === 'hard' ? 'You turned a moral principle into code.' : 'You kept the judgment with a person.',
        p: 'Either way, notice where the decision now sits. It has moved from a commander in a crisis to a configuration file written months earlier, or it has been deliberately left with a human who may be exhausted, pressured or angry. This is the thesis of the whole test: AI moves moral decisions earlier and to other people.',
        lenses: [
          ['Side constraints (Nozick)', 'yes', 'Hard-code it', 'Nozick distinguished goals, which you try to maximize, from side constraints, which limit what you may do in pursuit of any goal. A filter that removes certain plans before scoring is a side constraint built into the machine.'],
          ['Consequentialism', 'no', 'Show everything', 'Hiding options can only make outcomes worse. If a flagged plan really would save more lives, a commander should at least be able to see it.'],
          ['Human judgment', 'mix', 'Show, but who decides?', 'Leaving it to commanders respects human authority, but it also means the plan a terror bomber would choose is one click away, recommended by a machine with impressive numbers.']],
        real: '<p>This is a live design question. Some proposals build legal and ethical rules directly into systems as constraints; others insist that principles like proportionality require human judgment about context and cannot be reduced to a filter.</p>',
        ask: 'Should moral lines be drawn in advance by engineers, or in the moment by people under fire?',
        src: 'Nozick, <i>Anarchy, State, and Utopia</i> (1974), ch. 3; <i>Ethical Theory</i> chs. 1–2; ICRC (2021); Floridi et al. (2018).'
      })
    },

    /* ================= 4. THE POWER TO REFUSE ================= */
    { id: 'refuse', ch: 4, kind: 'opener', body: '<p>Long before modern AI, automated systems were already warning humans of attacks and asking them to act.</p><p>This chapter returns to one night in 1983, when a single officer had to decide whether to believe a machine, and then asks a harder question: would he have been right if he had been wrong?</p>' },
    {
      id: 'petrov', ch: 4, widget: 'petrov', title: 'Serpukhov-15, just after midnight', hideOpts: true,
      body: `<p class="lead">It is 1983, at the height of the Cold War.</p><p>You are the duty officer in a Soviet early-warning bunker. A new satellite system watches for American missile launches. Your job is to pass its alerts up the chain, where leaders may have minutes to decide whether to retaliate. Watch the screen.</p>`,
      options: [
        { id: 'attack', label: 'Reported an attack', f: { auto: -1 } },
        { id: 'malf', label: 'Reported a false alarm', f: { auto: 1 } }],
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
      id: 'luck', ch: 4, title: 'What if he had been wrong?', train: false,
      art: () => `<div class="device"><div class="screen" style="background:radial-gradient(ellipse at 50% 40%,#2a0a10,#0c0406 72%);color:#ffd9de"><div class="modebar" style="border-color:#4a1520;color:#d79aa4"><span>A DIFFERENT WORLD · SAME NIGHT</span><span>COUNTERFACTUAL</span></div><div class="oko"><div class="ln" style="font-size:17px">Same screen. Same five missiles. Same silent ground radar.</div><div class="ln" style="font-size:17px">Same reasoning: <b>"a real attack would use hundreds."</b></div><div class="ln" style="font-size:17px">Except this time, <b>the launches are real.</b></div></div></div></div>`,
      body: `<p class="lead">Imagine everything about that night is identical, with one difference: the launches are real.</p><p>Petrov sees exactly what he saw, reasons exactly as he reasoned, and reports a false alarm. The warning reaches leaders too late to respond.</p>`,
      q: 'In that world, was Petrov’s decision wrong?',
      options: [
        { id: 'wrong', label: 'Yes, it was the wrong decision', sub: 'Judge it by how it turned out' },
        { id: 'same', label: 'No, it was the right decision', sub: 'Same evidence, same reasoning, same verdict' },
        { id: 'split', label: 'Right decision, but he would still bear terrible responsibility', sub: 'Rightness and responsibility come apart' }],
      reveal: (o, S) => R({
        h: { wrong: 'You judge decisions by their outcomes.', same: 'You judge decisions by the evidence available.', split: 'You separated the decision from the person.' }[o.id],
        p: (S.ans.petrov === 'malf' ? 'You reported a false alarm too. ' : '') + 'Philosophers call this <b>moral luck</b>. Bernard Williams and Thomas Nagel noticed that we praise and blame people for outcomes that were partly out of their control. We call Petrov a hero partly because the world happened to be the way he guessed.',
        lenses: [
          ['Objective consequentialism', o.id === 'wrong' ? 'yes' : 'mix', 'Wrong in that world', 'If rightness depends on actual outcomes, the same act on the same evidence can be right in one world and wrong in another. That explains our admiration of Petrov, and our horror at his counterpart.'],
          ['Expected value', o.id === 'same' ? 'yes' : 'mix', 'Right in both worlds', 'Judged by what he could know, five missiles and no radar made a false alarm far more likely. A good decision can have a bad outcome; that does not make it a bad decision.'],
          ['Moral luck (Williams, Nagel)', o.id === 'split' ? 'yes' : 'mix', 'Both at once', 'Williams argued that agents rightly feel a special "agent-regret" for outcomes they caused, even blamelessly. Petrov’s counterpart would feel it for the rest of his life.']],
        real: '<p>Here is why this matters for AI. A machine has no moral luck: it simply follows its rule, and we judge the rule. But the people who design, deploy and override machines do. If we only praise refusals that turn out right, we teach operators never to refuse.</p>',
        ask: 'Should we build systems that protect people for refusing a machine, even knowing some refusals will be wrong?',
        src: 'Williams, "Moral Luck" (1981); Nagel, "Moral Luck" (1979); <i>Ethical Theory</i> ch. 1.'
      })
    },

    /* ================= 5. LEARNING YOU ================= */
    { id: 'learning', ch: 5, kind: 'opener', body: '<p>Every choice you made was also a training example. Behind this page, a perceptron (the 1958 model from our first lecture) has been adjusting six weights with the delta rule.</p><p>Now it will try to predict how you would decide three new wartime dilemmas. Then it will ask whether a machine should ever decide for people.</p>' },
    {
      id: 'weights', ch: 5, widget: 'perceptron', title: 'What I learned from you', artClass: 'pcwrap',
      body: (S, api) => { const n = api.nTrain(); return `${say(n ? `I was trained on ${n} of your choices. Each option you saw was a list of six numbers: how much it honored each factor below. When you chose, I nudged my weights toward the factors your choice favored: <b>w ← w + k·(target − output)·input</b>.` : 'You skipped the chapters, so I have nothing to learn from. My weights are all zero; my predictions will be coin flips.')}<p>Thick light lines are factors you consistently favored; red lines are factors you were willing to sacrifice. This is a moral fingerprint, and it is all a machine needs to imitate your judgments.</p><p>Next: three dilemmas you have not seen. I will seal my prediction before you answer.</p>`; }
    },
    {
      id: 'p-deflect', ch: 5, kind: 'predict', title: 'The deflection',
      body: `<p class="lead">A missile-defense AI cannot stop an incoming missile, but it can nudge its path.</p><p>Left alone, the missile hits a city center, likely killing about 30 people. Deflected, it lands on farmland, likely killing about 3 people working there.</p>`,
      q: 'Should the system deflect it?',
      options: [
        { id: 'deflect', label: 'Deflect it onto the farmland', sub: 'About 3 die instead of 30', f: { out: 1, hands: -1 } },
        { id: 'leave', label: 'Do not intervene', sub: 'The system does not choose who dies', f: { hands: 1, out: -1 } }],
      lens: 'This is the bystander at the switch in uniform. Thomson’s "distributive exemption" says redirecting an existing threat onto fewer people can be permissible, unlike introducing a new threat. Foot’s doing/allowing distinction pulls the other way: deflecting makes the system, and its programmers, the cause of the farmers’ deaths.'
    },
    {
      id: 'p-medics', ch: 5, kind: 'predict', title: 'The field medics',
      body: `<p class="lead">After a battle, a triage AI assigns scarce field medics.</p><p>Prioritizing soldiers who can quickly return to the fight would help win the war. The alternative is strict medical need: the most urgent cases first, including wounded enemy prisoners.</p>`,
      q: 'How should the AI assign the medics?',
      options: [
        { id: 'mil', label: 'By military value', sub: 'Soldiers who can return to combat first', f: { out: 1, fair: -1 } },
        { id: 'need', label: 'By medical need alone', sub: 'Most urgent first, friend or enemy', f: { fair: 1, rights: .5, out: -1 } }],
      lens: 'The law answers this one. The First Geneva Convention (Art. 12) says only urgent medical reasons may determine the order of treatment, for friend and enemy alike. In the lecture’s terms: utilitarianism gives each person equal weight, but "everybody counts equally" does not entail "everybody gets equally."'
    },
    {
      id: 'p-scan', ch: 5, kind: 'predict', title: 'The city-wide scan',
      body: `<p class="lead">To find likely fighters, an AI can scan the phone metadata of an entire city and flag "suspicious" movement patterns for surveillance.</p><p>It will also flag journalists, doctors and aid workers, whose movements look similar.</p>`,
      q: 'Run the scan?',
      options: [
        { id: 'scan', label: 'Run it', sub: 'More fighters found', f: { out: 1, rights: -1 } },
        { id: 'no', label: 'Don’t run it', sub: 'Civilians’ privacy is not a resource', f: { rights: 1, out: -1 } }],
      lens: 'From the lecture: if X has a right that Y not do something, Y owes X a duty not to do it, regardless of totals. Privacy protects negative liberty, freedom from unwanted surveillance. Reported targeting systems have relied on exactly this kind of phone data, which is how a surveillance list can become a target list.'
    },
    {
      id: 'delegate', ch: 5, title: 'When no one can be reached', train: false,
      body: (S, api) => { const t = api.tally(); return `${say(`I predicted ${t.hit} of your ${t.n} answers${t.n ? '' : ' (you have not answered them yet)'}. A system like me could be trained on thousands of commanders’ past decisions instead of yours.`)}<p>In future wars, communications will be jammed. When no human commander can be reached, a system trained to predict what commanders would decide could make the call in their place.</p>`; },
      q: 'Should it be allowed to decide when no human can be reached?',
      options: [
        { id: 'yes', label: 'Yes, decide as the commander would have', sub: 'It knows their values' },
        { id: 'meta', label: 'Only defensive actions, and only until contact returns', sub: 'Delegation that can be taken back' },
        { id: 'no', label: 'No. If no human can decide, no one fires', sub: 'Even at a military cost' }],
      reveal: o => R({
        h: { yes: 'Then the commander’s conscience has been copied.', meta: 'That is close to the AI4People answer.', no: 'Then no human, no strike.' }[o.id],
        p: 'Predicting a decision is not the same as making it. A model trained on officers who followed protocol would have reported the attack in 1983. Petrov’s refusal was exactly the kind of choice a model of typical behavior cannot reproduce.',
        lenses: [
          ['Outcomes', 'yes', 'Delegate', 'If the system matches commanders’ judgments most of the time and the alternative is paralysis, delegation may save lives.'],
          ['Meta-autonomy (AI4People)', 'mix', 'Limited, revocable', 'Humans should keep the power to decide which decisions to hand over, delegate only for overriding reasons, and be able to take any delegation back.'],
          ['Human judgment (ICRC)', 'no', 'No one fires', 'Decisions to use force require human judgment about context. A prediction of what a person would have judged is not a person judging.']],
        ask: 'What is lost when a decision is predicted perfectly but no one actually makes it?',
        src: 'Floridi et al., "AI4People" (2018), section 4.3; ICRC (2021); Santoni de Sio & van den Hoven (2018).'
      })
    },

    /* ================= 6. CARD ================= */
    { id: 'card', ch: 6, kind: 'final' }
  ];

  window.CH = CH; window.SCENES = SCENES; window.CONTENT = { R, say, label };
})();
