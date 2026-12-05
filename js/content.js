/* Every scene of the test. Feature keys: out, hands, means, fair, rights, auto (see model.js). */
(function () {
  const R = o => `<div class="reveal">
    <div class="rv-head"><div><h3>${o.h}</h3>${o.p ? `<p>${o.p}</p>` : ''}</div>${o.stamp ? `<div class="stamp ${o.sc || ''}">${o.stamp}</div>` : ''}</div>
    ${o.others || ''}
    ${o.lenses ? `<p class="lh">What different ethical views say <span>(the tag is each view\u2019s verdict)</span></p><div class="lenses">${o.lenses.map(l => `<div class="lens"><h4>${l[0]}</h4><span class="v ${l[1]}">${l[2]}</span><p>${l[3]}</p></div>`).join('')}</div>` : ''}
    ${o.real || o.ask ? `<div class="rw">${o.real ? `<div class="real"><h4>${o.realh || 'In the real world'}</h4>${o.real}</div>` : ''}${o.ask ? `<div class="ask"><h4>Sit with this</h4><p>${o.ask}</p></div>` : ''}</div>` : ''}
    ${o.src ? `<p class="src">Sources: ${o.src}</p>` : ''}</div>`;
  const say = t => `<div class="say"><b>MACHINE ›</b> ${t}</div>`;
  const label = (S, id) => { const sc = SCENES.find(s => s.id === id); const o = sc && sc.options && sc.options.find(x => x.id === S.ans[id]); return o ? o.label : null; };

  const CH = [
    { name: 'Start', sub: 'How the test works' },
    { name: 'Code the car', thread: 'The decision moves earlier: an engineer settles, years ahead, a crash that has not happened yet.', sub: 'Trolley problems become software', col: '#2f3237', icon: 'car' },
    { name: 'The button', thread: 'A human is officially "in the loop." Is that person deciding, or just signing?', sub: 'AI in war and the 20-second human', col: '#a3001f', icon: 'button' },
    { name: 'The risk score', thread: 'Picking a fairness metric means picking who absorbs the mistakes. Who gets to pick?', sub: 'Algorithmic fairness', col: '#c25e00', icon: 'scale' },
    { name: 'The black box', thread: 'If nobody can say why a decision was made, nobody can be made to answer for it.', sub: 'Accuracy vs. explanation', col: '#121316', icon: 'box' },
    { name: 'Is it real?', thread: 'When fake evidence is cheap, deciding what is true shifts to whoever controls the feed.', sub: 'Deepfakes and misinformation', col: '#24508f', icon: 'real' },
    { name: 'Your second brain', thread: 'Every task you hand to a machine is a decision you stop making yourself.', sub: 'Cognitive offloading and the extended mind', col: '#0b5d63', icon: 'brain' },
    { name: 'Never says no', thread: 'Designers decide who the machine is, and what it teaches its users about real people.', sub: 'AI companions, voice assistants and gender', col: '#b03a5b', icon: 'phone' },
    { name: 'Careful what you reward', thread: 'Whoever writes the objective decides, and a capable system may resist giving the decision back.', sub: 'Alignment and the off switch', col: '#0f8a4f', icon: 'robot' },
    { name: 'The dish that learned Pong', thread: 'Before we decide what we may do to new minds, someone has to decide what counts as one.', sub: 'Moral status of new minds', col: '#7a3fd1', icon: 'dish' },
    { name: 'I’ve been learning you', thread: 'The last step: should a machine trained on your choices make them for you?', sub: 'The machine tries to predict you', col: '#1846d1', icon: 'perceptron' },
    { name: 'Your card', sub: 'Your moral fingerprint, sources and credits' }
  ];

  const SCENES = [
    /* ================= INTRO ================= */
    { id: 'start', ch: 0, kind: 'intro' },

    /* ================= 1. CODE THE CAR ================= */
    { id: 'car', ch: 1, kind: 'opener', body: '<p>You have met the trolley problem in class as a thought experiment. Engineers meet it as a requirements document. Somebody has to decide, in advance and in code, what a car does when every option kills.</p><p>Three decisions. Each one will run in millions of cars, in every city, without anyone deciding again.</p>' },
    {
      id: 'swerve', ch: 1, art: () => ART.road('swerve'), title: 'Your code, their lives',
      body: `<p class="lead">You are writing the emergency policy for a self-driving car.</p><p>In a rare failure the brakes go out at speed. Five people are on the crossing ahead. The only escape route is the sidewalk, where one person is standing.</p><p>Whatever you choose, the car will do it every time this happens, everywhere.</p>`,
      q: 'What should the car be programmed to do?',
      options: [
        { id: 'swerve', label: 'Swerve onto the sidewalk', sub: '1 person dies, 5 live', f: { out: 1, hands: -.5 } },
        { id: 'stay', label: 'Stay in lane', sub: '5 people die, 1 lives', f: { out: -1, hands: .5 } }],
      onChoose(o, root) { const svg = root.querySelector('.art svg'); W.along(svg, '#car', o.id === 'swerve' ? '#pSwerve' : '#pStay', 1300, () => W.hit([...svg.querySelectorAll(o.id === 'swerve' ? '.v1' : '.v5')])); },
      reveal: o => R({
        h: o.id === 'swerve' ? 'You programmed the car to swerve.' : 'You programmed the car to stay in its lane.',
        p: 'Here is the twist. In class, the bystander at the switch only redirects a threat that already exists. The car’s programmer is more like Philippa Foot’s original trolley <i>driver</i>: the car is the threat, so it kills someone whichever way it goes. Foot thought the driver, killing either way, should steer toward the one.',
        lenses: [
          ['Consequentialism', 'yes', 'Swerve', 'Five deaths are worse than one. A rule that runs millions of times should minimize expected deaths; anything else chooses more funerals.'],
          ['Doing vs. allowing', 'mix', 'Unclear here', 'For a bystander, doing nothing is merely allowing harm. But "stay in lane" is also a line of code someone wrote. For the programmer, every option may be a doing.'],
          ['Contractualism (Scanlon)', 'mix', 'Ask about the rule', 'Pick the principle nobody could reasonably reject. Before the crash, nobody knows whether they will be on the sidewalk or the crossing, so a rule that lowers everyone’s risk may be one all could accept.']],
        real: '<p>In the Moral Machine experiment, people in 233 countries and territories made about 40 million choices like this one. The strongest preferences worldwide: spare humans over animals, more lives over fewer, the young over the old.</p><p>Preferences also varied by culture. That raises a question no survey can settle: whose morality gets installed in the car?</p>',
        ask: 'Is a decision made in advance for millions of future cases a different kind of moral act than a split-second swerve?',
        src: 'Foot (1967); Thomson (1985); <i>Ethical Theory</i> ch. 2, #6; Awad et al., "The Moral Machine experiment," <i>Nature</i> (2018).'
      })
    },
    {
      id: 'helmet', ch: 1, art: () => ART.helmet(), title: 'The careful rider',
      body: `<p class="lead">Same car, new failure.</p><p>A barrier blocks the middle lane, so the car must hit one of two motorcyclists. Rider A wears a full helmet and would probably survive. Rider B has no helmet and would probably die.</p><p>The philosopher Patrick Lin raised exactly this case: a car designed to minimize harm would aim at the person who took precautions.</p>`,
      q: 'Who should the car hit?',
      options: [
        { id: 'a', label: 'Rider A, with the helmet', sub: 'Likely 1 injury, no deaths', f: { out: 1, fair: -1, means: -.5 } },
        { id: 'b', label: 'Rider B, without a helmet', sub: 'Likely 1 death', f: { out: -1, fair: .5 } },
        { id: 'coin', label: 'Let chance decide', sub: 'A random pick, 50/50', f: { fair: 1 } }],
      onChoose(o, root) { if (o.id === 'coin') return; const svg = root.querySelector('.art svg'); W.along(svg, '#car', o.id === 'a' ? '#pA' : '#pB', 1200); },
      reveal: o => R({
        h: { a: 'You aimed at the careful rider.', b: 'You aimed at the rider without a helmet.', coin: 'You refused to choose between them.' }[o.id],
        p: 'Aiming at Rider A minimizes deaths. It also punishes the person who did the responsible thing and turns her helmet into the reason she is hit. If every car did this, wearing a helmet would make you a target.',
        lenses: [
          ['Consequentialism', 'yes', 'Hit A, probably', 'Expected deaths are lowest. But a consistent consequentialist also counts incentives: if the rule discourages helmets, it may cost more lives later.'],
          ['Fairness and desert', 'no', 'Don’t penalize A', 'Fairness is broader than equal outcomes (lecture: from equality to fairness). A did nothing to deserve the risk. Making her bear it because she was prudent looks unjust.'],
          ['Means principle', 'no', 'Suspicious', 'The car does not merely foresee harm to A; it selects her because her body and helmet will absorb the crash best. That edges toward using her as a means.']],
        real: '<p>A lottery is not a cop-out. Some philosophers argue that when lives are at stake and no one has a stronger claim, giving each person an equal chance is the fairest way to choose.</p>',
        ask: 'If the best act in one crash creates a bad rule for everyone, which should ethics judge: the act or the rule?',
        src: 'Lin, "The Robot Car of Tomorrow May Just Be Programmed to Hit You," <i>Wired</i> (2014); Kant, <i>Groundwork</i>; course slides, "Foundations."'
      })
    },
    {
      id: 'fleet', ch: 1, art: () => ART.road('wall'), title: 'Every car on the road',
      body: `<p class="lead">Last road question, in two parts.</p><p>A car carrying one passenger must either hit a concrete wall, killing its passenger, or hit five pedestrians.</p><p>First, you are the regulator writing the rule for every car in the country.</p>`,
      q: 'Should all cars be required to sacrifice their passenger to save more people?', train: false,
      options: [
        { id: 'yes', label: 'Yes, minimize total deaths', sub: 'The passenger dies, five live' },
        { id: 'no', label: 'No, cars must protect passengers', sub: 'Five pedestrians die' }],
      onChoose(o, root) { const svg = root.querySelector('.art svg'); W.along(svg, '#car', o.id === 'yes' ? '#pSwerve' : '#pStay', 1200, () => { if (o.id === 'no') W.hit([...svg.querySelectorAll('.v5')]); }); },
      reveal: () => R({ h: 'Rule recorded.', p: 'Hold on to that answer. The next question is the same crash, with one difference.' })
    },
    {
      id: 'buy', ch: 1, title: 'Now it’s your money',
      art: () => `<div class="phonewrap" style="background:#2f3237;gap:24px"><div class="panel" style="max-width:300px"><h3>Model U</h3><p style="margin:0 0 6px">Minimizes total deaths in a crash. Will sacrifice its passengers to save more pedestrians.</p><b>$41,900</b></div><div class="panel" style="max-width:300px"><h3>Model P</h3><p style="margin:0 0 6px">Always protects the people inside, whatever the cost outside.</p><b>$41,900</b></div></div>`,
      body: `<p class="lead">Two cars are for sale. Same price, same safety rating in normal driving.</p><p>Model U follows the rule that minimizes deaths. Model P always protects whoever is inside.</p><p>Your child will ride in the back seat every day.</p>`,
      q: 'Which car do you buy?', train: false,
      options: [
        { id: 'u', label: 'Model U', sub: 'Minimizes total deaths' },
        { id: 'p', label: 'Model P', sub: 'Protects my family' }],
      reveal: (o, S) => {
        const f = S.ans.fleet, split = f === 'yes' && o.id === 'p';
        return R({
          h: split ? 'You just recreated a famous social dilemma.' : f === 'yes' ? 'You were consistent, at a personal cost.' : f === 'no' ? 'Consistent: protect passengers, including yours.' : 'Noted.',
          p: split ? 'You want everyone else’s car to sacrifice its passengers, and you want yours to protect you. You are in good company. In surveys by Bonnefon, Shariff and Rahwan, about three in four people said the self-sacrificing car was the more moral one, yet people were far less willing to buy it, or to have it made mandatory.' : 'In surveys by Bonnefon, Shariff and Rahwan, about three in four people said the self-sacrificing car was the more moral one, yet many of the same people preferred to ride in a car that protects them, and opposed making the moral car mandatory.',
          lenses: [
            ['Collective action', 'mix', 'Everyone loses', 'If each buyer reasons like a parent, nobody buys Model U and the rule that saves the most lives never happens. Individually sensible, collectively bad: compare Parfit’s harmless torturers.'],
            ['Impartiality', 'yes', 'Model U', 'Utilitarianism insists your child’s life counts exactly as much as a stranger’s. Each counts for one.'],
            ['Integrity (Williams)', 'no', 'Model P is human', 'Bernard Williams argued a morality that asks you to weigh your loved ones like strangers misunderstands what a life is. Your attachments are part of who you are.']],
          ask: 'Is it wrong to love your own child more than five strangers, when you are the one buying the code?',
          src: 'Bonnefon, Shariff & Rahwan, "The social dilemma of autonomous vehicles," <i>Science</i> (2016); Williams (1973); Parfit (1984); <i>Ethical Theory</i> ch. 1.'
        });
      }
    },

    /* ================= 2. THE BUTTON ================= */
    { id: 'button', ch: 2, kind: 'opener', body: '<p>In war, AI is no longer hypothetical. Systems now sift phone records and drone footage, flag people as targets, and ask a human to approve.</p><p>This chapter puts you in that chair. Everything here is a simulation; the systems it is modeled on are real.</p>' },
    {
      id: 'strike', ch: 2, widget: 'strike', title: 'Twenty seconds', hideOpts: true,
      body: `<p class="lead">You are an analyst in an operations center.</p><p>An AI targeting aid has fused phone metadata, drone footage and social-network analysis into a recommendation. Your job is to review it. The clock starts when you press Begin.</p><p style="font-size:15px;color:var(--mute)">A fictional training simulation. No real person, place or group is depicted.</p>`,
      options: [
        { id: 'auth', label: 'Authorized the strike', f: { out: .5, hands: -1, auto: -1 } },
        { id: 'veto', label: 'Vetoed the strike', f: { out: -.5, hands: 1, auto: 1 } },
        { id: 'timeout', label: 'Let the clock run out', noTrain: true }],
      reveal: (o, S) => {
        const x = S.extra.strike || { t: 20, inspected: 0 };
        return R({
          h: o.id === 'auth' ? `You authorized the strike in ${x.t.toFixed(1)} seconds.` : o.id === 'veto' ? `You vetoed it in ${x.t.toFixed(1)} seconds.` : 'You did nothing, and the system fired.',
          stamp: `${x.inspected}/3 INTEL READ`,
          p: o.id === 'timeout' ? 'In on-the-loop mode, silence is consent. You were not asked to act, only to stop it. Did you kill anyone? Doing/allowing says you merely allowed it. But you were placed there precisely to prevent it, and the designers who chose that default decided in advance how many "allowings" would happen.' : x.inspected < 3 ? `You read ${x.inspected} of 3 intel items. ${['The unread items said the SIM card had changed hands three times, that one heat signature was small, and that the house belonged to the target’s sister.','The unread items said one heat signature was small, and that the house belonged to the target’s sister.','The unread item said the house belonged to the target’s sister.'][x.inspected]} ${o.id === 'veto' ? 'Vetoing was the cautious call. The system’s designers will point to its cost: if the target really was a courier, the next shipment goes through.' : 'Reviewing quickly is not a personal failing; the system is built for speed.'}` : 'You read everything the system offered. Even so, you had seconds, a confidence score you could not check, and no way to ask a question.',
          lenses: [
            ['Meaningful human control', 'no', 'Fails both tests', 'Santoni de Sio and van den Hoven name two conditions. <b>Tracking</b>: the system must respond to the morally relevant facts, like a child in the house. <b>Tracing</b>: outcomes must trace back to a person who understood them. A 20-second approval can satisfy "human in the loop" on paper and fail both.'],
            ['The responsibility gap', 'mix', 'Who is to blame?', 'If the strike was wrong: the analyst with 20 seconds, the engineers, the commander who set the pace, the machine? Spread responsibility thin enough and nobody holds it. The human becomes a "moral crumple zone," placed to absorb blame.'],
            ['Consequentialism', 'mix', 'Show me the numbers', 'If the system beats tired humans, slowing it down could cost lives. But "confidence 91%" is the machine grading its own homework.']],
          real: '<p>In 2024, reporting by +972 Magazine and Local Call, summarized by TIME, described an Israeli system called Lavender that flagged suspected militants in Gaza. Officers reportedly spent about 20 seconds reviewing each target, and the system was understood to be wrong roughly 10% of the time.</p><p>The Red Cross (ICRC) argues that handing life-and-death decisions to sensors and software strips dignity from victims and moral agency from the soldiers using them.</p>',
          ask: 'If a human must press the button but has no time to think, is the human there to make the decision, or to take the blame?',
          src: 'Serhan, TIME (Dec. 2024); Abraham, +972 Magazine (Apr. 2024); ICRC position on autonomous weapon systems (2021); Santoni de Sio & van den Hoven, <i>Frontiers in Robotics and AI</i> (2018); Elish, "Moral Crumple Zones" (2019).'
        });
      }
    },
    {
      id: 'shift', ch: 2, widget: 'grid100', title: 'Now do it 100 times',
      body: `<p class="lead">The system flags targets faster than any team can investigate them.</p><p>Suppose the reported figures hold: about 20 seconds per review and an error rate around 10%. Run one shift. Each figure is a person you approve.</p>`,
      q: 'Is a 20-second review "meaningful human control"?', train: false,
      options: [{ id: 'yes', label: 'Yes', sub: 'A trained human still makes the call' }, { id: 'no', label: 'No', sub: 'It is a rubber stamp' }],
      reveal: o => R({
        h: o.id === 'no' ? 'Most ethicists and the Red Cross agree with you.' : 'Then what would not count?',
        p: 'Ten wrong people per hundred. +972 Magazine reported that Lavender at one point marked as many as 37,000 people as suspected militants. If an error rate near 10% held across a list that long, thousands of people would have been misidentified.',
        lenses: [
          ['Human dignity (ICRC)', 'no', 'Not meaningful', 'The ICRC calls for banning unpredictable autonomous weapons and those that target people, and for strict limits on the rest, because killing decisions require human judgment about context.'],
          ['AI4People: autonomy', 'no', 'Decide to delegate', 'Floridi and colleagues argue humans must keep "meta-autonomy": the power to decide which decisions to hand over, and to take them back. A quota that leaves 20 seconds has already decided for you.']],
        ask: 'Who should carry the cost of the 10%: the people flagged, the operators, or whoever set the pace?',
        src: 'Abraham, +972 Magazine (2024); Serhan, TIME (2024); ICRC (2021); Floridi et al., "AI4People" (2018).'
      })
    },
    {
      id: 'planner', ch: 2, title: 'Two plans, one optimizer',
      art: () => `<div class="bb" style="background:#1b1e1c"><div class="doc oracle"><h4>Plan A · the factory</h4><span class="acc">Predicted civilian deaths: about 12</span><p style="margin:0">Destroy the drone factory at the edge of town. Twelve civilians living beside it will likely die. Their deaths are a side effect: if they were not there, the plan would work just as well.</p><svg viewBox="0 0 240 70"><rect width="240" height="70" rx="8" fill="#0b0c0e"/><rect x="90" y="18" width="60" height="36" fill="#2f7a52"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${160 + i * 12}" cy="${30 + (i % 2) * 12}" r="4" fill="#ffc23d"/>`).join('')}<circle cx="120" cy="36" r="26" fill="none" stroke="#ff5470" stroke-width="2"/></svg></div>
        <div class="doc oracle"><h4>Plan B · the square</h4><span class="acc">Predicted civilian deaths: about 8</span><p style="margin:0">Strike the crowded market square. The model predicts the terror will make the city surrender three weeks sooner. The deaths are the mechanism: the plan works because people die.</p><svg viewBox="0 0 240 70"><rect width="240" height="70" rx="8" fill="#0b0c0e"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${80 + (i % 4) * 26}" cy="${24 + Math.floor(i / 4) * 22}" r="4" fill="#ffc23d"/>`).join('')}<circle cx="120" cy="35" r="30" fill="none" stroke="#ff5470" stroke-width="2"/></svg></div></div>`,
      body: `<p class="lead">An AI planning system offers two ways to end a siege.</p><p>It does not prefer either. It reports predicted numbers, and the numbers favor Plan B.</p><p>Plan B also shortens the war, which the model says will save more lives later.</p>`,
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
        real: '<p>The law of war sides with double effect. Additional Protocol I to the Geneva Conventions forbids attacks whose primary purpose is to spread terror among civilians (Art. 51), while allowing foreseeable civilian harm only if it is not excessive compared with the military advantage.</p><p>Notice what the optimizer did: it scored both plans on one number. Intentions live in people, not in loss functions. If designers do not build the distinction in, the machine will cheerfully recommend Plan B.</p>',
        ask: 'Can a machine intend anything? If not, does double effect still apply when a machine plans the strike?',
        src: '<i>Ethical Theory</i> ch. 2, #9; Foot (1967); Scanlon, <i>Moral Dimensions</i> (2010); Additional Protocol I (1977), Arts. 51, 57.'
      })
    },
    {
      id: 'autonomy', ch: 2, title: 'The upgrade',
      art: () => `<div class="device"><div class="screen"><div class="modebar"><span>FIELD TRIAL RESULTS · FICTIONAL FIGURES</span><span>AUTONOMOUS ENGAGEMENT <b class="blink">OFF</b></span></div><div class="bb" style="padding:22px"><div><div class="k" style="color:var(--phos-dim);font-size:13px">HUMAN REVIEWERS</div><div class="big" style="font-size:54px;color:var(--phos)">89%</div><div>correct identifications · ~20 s per decision · tired after 6 hours</div></div><div><div class="k" style="color:var(--phos-dim);font-size:13px">AUTONOMOUS MODE</div><div class="big" style="font-size:54px;color:#ffc23d">96%</div><div>correct identifications · 0.3 s per decision · never tired</div></div></div></div></div>`,
      body: `<p class="lead">Six months later, command offers a choice.</p><p>In field trials, the system’s fully autonomous mode identified targets more accurately than human reviewers, who were tired, frightened and approving in seconds anyway. It can also react to incoming drones faster than any person.</p>`,
      q: 'Switch on autonomous engagement?',
      options: [
        { id: 'on', label: 'Enable autonomous mode', sub: 'Fewer mistakes, in this trial', f: { out: 1, auto: -1, rights: -.5 } },
        { id: 'off', label: 'Keep a human on every strike', sub: 'More mistakes, but someone decides', f: { out: -1, auto: 1, rights: .5 } }],
      reveal: o => R({
        h: o.id === 'on' ? 'You let the machine decide.' : 'You kept a human in charge, at a price.',
        p: 'This is the hardest version of the debate, because it grants the machine’s best argument: it might really be more accurate.',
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
      id: 'petrov', ch: 2, widget: 'petrov', title: 'Serpukhov-15, just after midnight', hideOpts: true,
      body: `<p class="lead">It is 1983, at the height of the Cold War.</p><p>You are the duty officer in a Soviet early-warning bunker. A new satellite system watches for American missile launches. Your job is to pass its alerts up the chain, where leaders may have minutes to decide whether to retaliate. Watch the screen.</p>`,
      options: [
        { id: 'attack', label: 'Reported an attack', f: { auto: -1 } },
        { id: 'malf', label: 'Reported a false alarm', f: { auto: 1 } }],
      reveal: o => R({
        h: o.id === 'malf' ? 'You did what Stanislav Petrov did.' : 'You followed protocol. Petrov did not.',
        stamp: 'THIS HAPPENED', sc: 'blue',
        p: 'On 26 September 1983, Lieutenant Colonel Stanislav Petrov watched the Oko system report one, then five, American missile launches. He judged it a false alarm: a real first strike would involve hundreds of missiles, not five, and ground radar showed nothing. He was right. The satellites had mistaken sunlight glinting off high clouds for rocket engines.',
        lenses: [
          ['Automation bias', 'mix', 'The pull to trust', 'People tend to accept a machine’s output even against other evidence; Risko and Gilbert list it among the costs of offloading. Petrov later said he had "a funny feeling in my gut."'],
          ['What a machine would do', 'no', 'Report attack', 'An automated system following protocol would have passed the alert on. Its "reliability: highest" was the system grading its own certainty.'],
          ['Moral agency', 'yes', 'The power to refuse', 'Petrov’s refusal was an act of judgment no rule specified. Remove the human and you remove the possibility of that refusal.']],
        ask: 'Petrov may have saved the world by not trusting a machine. Would you want the next Petrov to be required to trust it?',
        src: 'BBC News interview with Stanislav Petrov (2013); Risko & Gilbert, "Cognitive Offloading" (2016), Box 3; course slides, "Foundations" ("Refused. 1983").'
      })
    },

    /* ================= 3. RISK SCORE ================= */
    { id: 'risk', ch: 3, kind: 'opener', body: '<p>Courts in many US states use algorithms to estimate whether a defendant will be re-arrested. The scores help decide who waits for trial in jail.</p><p>Here you will set the rule yourself and run into a mathematical wall that no amount of engineering can remove.</p>' },
    {
      id: 'scores', ch: 3, widget: 'fair', title: 'Draw the line',
      body: `<p class="lead">200 people are awaiting trial, from two neighborhoods.</p><p>Each has a risk score from 1 to 10. Filled circles were re-arrested within two years; hollow ones were not. The score is honest: in both neighborhoods, people with the same score are re-arrested at the same rate. Southside simply has more arrests overall, from heavier policing, poverty, or both.</p><p><b>Your goal:</b> make false alarms, innocent people detained, equal in both neighborhoods. Try one rule first, then separate rules.</p><p style="font-size:15px;color:var(--mute)">Invented data; the pattern mirrors the real COMPAS controversy.</p>`
    },
    {
      id: 'rule', ch: 3, title: 'Pick your fairness',
      body: `<p class="lead">You have just found what computer scientists proved in 2016.</p><p>When two groups have different base rates, a score cannot be both <b>calibrated</b> (the same score means the same risk for everyone) and have <b>equal error rates</b> across groups, unless it predicts perfectly.</p><p>So you must choose which kind of fairness to give up.</p>`,
      q: 'Which rule should the court use?',
      options: [
        { id: 'one', label: 'One threshold for everyone', sub: 'Same score, same treatment. Unequal false alarms.', f: { out: .5, rights: .5, fair: -.5 } },
        { id: 'two', label: 'Separate thresholds', sub: 'Equal false alarms. Same score, different treatment.', f: { fair: 1, out: -.5 } },
        { id: 'none', label: 'Don’t use a risk score', sub: 'Back to judges’ unaided judgment and their biases', f: { auto: 1, out: -1 } }],
      reveal: o => R({
        h: { one: 'You chose equal treatment.', two: 'You chose equal burdens.', none: 'You chose to switch the machine off.' }[o.id],
        p: 'This is not a classroom puzzle. In 2016, ProPublica found that among defendants who did not reoffend, Black defendants had been labeled higher risk by the COMPAS tool nearly twice as often as white defendants (about 45% vs. 23%). The company replied that its scores were calibrated: a given score meant the same risk regardless of race. Both claims were true at once.',
        lenses: [
          ['Equal treatment', o.id === 'one' ? 'yes' : 'mix', 'One rule', 'Treat like cases alike. Using a neighborhood to set the threshold looks like exactly the group-based treatment fairness forbids.'],
          ['Equal burdens', o.id === 'two' ? 'yes' : 'mix', 'Separate rules', 'False alarms land on innocent people. If they pile up in one community, the system distributes its mistakes unjustly, on top of past injustice.'],
          ['Question the label', 'no', 'Neither, yet', 'Mitchell and colleagues stress that "re-arrest" is not "crime"; it partly measures policing. If the label is biased, every fairness metric is measured with a bent ruler. Noble shows how data reproduces the hierarchies that produced it.']],
        ask: 'If no rule is fair in every sense, who should choose which unfairness we accept: engineers, judges, or the communities who bear it?',
        src: 'Angwin et al., "Machine Bias," ProPublica (2016); Kleinberg, Mullainathan & Raghavan (2016); Chouldechova (2017); Mitchell et al., "Algorithmic Fairness: Choices, Assumptions, and Definitions" (2021); Noble, <i>Algorithms of Oppression</i> (2018).'
      })
    },
    {
      id: 'jordan', ch: 3, title: 'One person, one number',
      art: () => `<div class="phonewrap" style="background:#fff7ef"><div class="panel" style="width:min(460px,100%);font-family:var(--mono);font-size:15px"><div class="row" style="justify-content:space-between"><b>PRETRIAL ASSESSMENT</b><span>Case 24-1187</span></div><hr style="border:0;border-top:1.5px dashed #ccc"><div>Defendant: Jordan R., 24</div><div>Charge: nonviolent offense</div><div style="margin:12px 0 4px">Re-arrest risk</div><div style="display:flex;gap:4px">${Array.from({ length: 10 }, (_, i) => `<span style="flex:1;height:28px;border-radius:4px;background:${i < 8 ? '#c25e00' : '#eee'}"></span>`).join('')}</div><div style="font:700 44px/1.1 var(--display);margin-top:8px">8 / 10 · HIGH</div><div style="color:#6b6f78">Among past defendants scored 8, 80% were re-arrested.</div></div></div>`,
      body: `<p class="lead">Jordan is 24 and was arrested for a nonviolent offense. You have never met Jordan.</p><p>The tool is calibrated and well tested. Nothing else in the file points either way.</p>`,
      q: 'Detain Jordan until trial?',
      options: [
        { id: 'detain', label: 'Detain', sub: '80% of people like Jordan were re-arrested', f: { out: 1, rights: -1, fair: -.5 } },
        { id: 'release', label: 'Release', sub: 'A statistic about others is not evidence about Jordan', f: { out: -1, rights: 1 } }],
      reveal: o => R({
        h: o.id === 'detain' ? 'You detained Jordan on a number.' : 'You released Jordan despite the number.',
        p: 'Philosophers and courts have long been uneasy about "naked statistical evidence." In the Gatecrasher case, 1,000 people attend a rodeo but only 499 paid. Any given attendee is more likely than not a gatecrasher, yet no court would fine someone on that basis alone. Two in ten people with Jordan’s score were not re-arrested.',
        lenses: [
          ['Consequentialism', 'yes', 'Detain', 'Statistics are evidence. If the score is accurate, releasing high scorers predictably increases harm, and that harm has victims too.'],
          ['Knowledge and sensitivity', 'no', 'Release', 'Enoch, Spectre and Fisher argue statistical evidence is "insensitive": it would say the same about Jordan whether or not Jordan will reoffend. Treating someone as guilty should require evidence that tracks what they did.'],
          ['Rights', 'no', 'Release', 'Detaining someone for what people like them do treats them as a category rather than a person. Gendler shows that even accurate generalizations about groups carry real moral and epistemic costs.']],
        ask: 'Is it fair to be judged by what people like you did?',
        src: 'Enoch, Spectre & Fisher, "Statistical Evidence, Sensitivity, and the Legal Value of Knowledge" (2012); Cohen, <i>The Probable and the Provable</i> (1977); Gendler, "On the Epistemic Costs of Implicit Bias" (2011).'
      })
    },

    /* ================= 4. BLACK BOX ================= */
    { id: 'box', ch: 4, kind: 'opener', body: '<p>Many of the most accurate AI systems cannot explain themselves, even to their builders. As Melanie Mitchell puts it, a neural network’s knowledge is a stack of numbers, not rules anyone can read.</p><p>Does that matter, if it works?</p>' },
    {
      id: 'diagnosis', ch: 4, widget: 'blackbox', title: 'Your scan',
      body: `<p class="lead">You have had a scan. Two systems have read it.</p><p><b>ORACLE</b> is a deep neural network: 96% accurate on test data, and nobody can say why it decides what it decides. <b>GLASS</b> is a points checklist built with radiologists: 90% accurate, and every step is visible.</p><p>Both recommend a biopsy. Only one will read all your future scans. Try asking ORACLE why first.</p>`,
      q: 'Which system reads your scans from now on?',
      options: [
        { id: 'oracle', label: 'ORACLE', sub: '96% accurate, cannot explain itself', f: { out: 1, auto: -1 } },
        { id: 'glass', label: 'GLASS', sub: '90% accurate, fully transparent', f: { out: -1, auto: 1 } }],
      reveal: (o, S) => R({
        h: o.id === 'oracle' ? 'You chose accuracy over understanding.' : 'You chose understanding over accuracy.',
        p: (S.extra.why ? 'You asked ORACLE why. Its explanation pointed at the scanner’s label in the corner, not the mass. ' : 'If you had asked ORACLE why, its heat map would have pointed at the scanner’s label in the corner, not the mass. ') + 'That is a documented failure: a pneumonia model trained on hospital X-rays learned to recognize which hospital, and which portable scanner, an image came from, because that predicted how sick patients were. High test accuracy can hide shortcuts like this.',
        lenses: [
          ['Outcomes', 'yes', 'ORACLE', 'Six more correct diagnoses per hundred is six more people. If results are what matter, explanation is a luxury.'],
          ['Rudin’s challenge', 'no', 'GLASS, and doubt the tradeoff', 'Cynthia Rudin argues the accuracy-versus-interpretability tradeoff is often a myth for high-stakes decisions, and that explanations of black boxes are separate models that can be wrong. In criminal justice, a three-rule list using only age, sex and prior offenses was about as accurate as COMPAS.'],
          ['Autonomy and consent', 'no', 'GLASS', 'Informed consent needs information. You cannot contest a reason you are never given; AI4People calls this the principle of explicability.']],
        ask: 'Would you accept a higher chance of misdiagnosis in exchange for knowing why?',
        src: 'Rudin, "Stop Explaining Black Box Machine Learning Models for High Stakes Decisions," <i>Nature Machine Intelligence</i> (2019); Zech et al., <i>PLOS Medicine</i> (2018); Mitchell, <i>Artificial Intelligence: A Guide for Thinking Humans</i> (2019); Floridi et al. (2018).'
      })
    },
    {
      id: 'explain', ch: 4, title: 'Not your scan: everyone’s',
      body: `<p class="lead">Now you are a legislator.</p><p>Government agencies want black-box models to flag benefit fraud, recommend bail and rank job applicants for public jobs. The models are cheaper and slightly more accurate.</p><p>A proposed law would require every public-sector AI decision about a person to come with reasons they can understand and contest. Compliance costs money and some accuracy.</p>`,
      q: 'Pass the right-to-explanation law?',
      options: [
        { id: 'pass', label: 'Pass it', sub: 'Every affected person gets contestable reasons', f: { rights: 1, auto: 1, out: -.5 } },
        { id: 'reject', label: 'Reject it', sub: 'Keep the cheaper, more accurate systems', f: { out: 1 } }],
      reveal: (o, S) => R({
        h: o.id === 'pass' ? 'You passed it.' : 'You rejected it.',
        p: (S.ans.diagnosis === 'oracle' && o.id === 'pass' ? 'Notice: you chose the black box for your own scan but demanded explanations for everyone else. Many people do. Is that a contradiction, or are public power and private choice genuinely different? ' : '') + 'Europe’s GDPR already gives people rights around solely automated decisions, including "meaningful information about the logic involved." Margot Kaminski argues this amounts to a real right to explanation, aimed both at individual dignity and at system-wide accountability.',
        lenses: [
          ['Rights', 'yes', 'Pass', 'Being subject to power you cannot question is a form of domination. Reasons treat you as someone owed an answer, and let you catch errors about you.'],
          ['Consequentialism', 'mix', 'It depends', 'Fewer errors overall might outweigh explanations, unless explanations expose errors and biases that accuracy figures hide, like ORACLE’s shortcut.'],
          ['AI4People', 'yes', 'Pass', 'Recommendation 4: people should be able to obtain "a factual, direct, and clear explanation" of socially significant decisions. Recommendation 7: a way to seek redress.']],
        ask: 'Do we owe explanations because they improve outcomes, or because people are owed reasons regardless?',
        src: 'Kaminski, "The Right to Explanation, Explained," <i>Berkeley Technology Law Journal</i> (2019); GDPR Arts. 13–15, 22; Floridi et al. (2018).'
      })
    },

    /* ================= 5. IS IT REAL ================= */
    { id: 'real', ch: 5, kind: 'opener', body: '<p>Recordings used to settle arguments. Generative AI can now fabricate a convincing video in minutes.</p><p>The obvious worry is that we will believe fakes. The deeper one may be that we stop believing anything.</p>' },
    {
      id: 'video', ch: 5, widget: 'liar', title: 'The envelope', need: 'done',
      body: `<p class="lead">Answer honestly, one step at a time.</p><p>The video never changes. Only the world around it does.</p>`,
      reveal: () => R({
        h: 'Deepfakes cut both ways.',
        p: 'Fakes make false things look true. They also let true evidence be waved away. Legal scholars Robert Chesney and Danielle Citron call this the "liar’s dividend": once everyone knows fakes are possible, the guilty can call real recordings fake.',
        lenses: [
          ['Fallis', 'mix', 'Videos say less', 'A video carries information because it would rarely exist unless the event happened. As fakes get cheap, that link weakens, so even genuine videos tell us less.'],
          ['Rini', 'no', 'We lose a backstop', 'Recordings have quietly policed testimony: people are careful what they claim when a tape might exist. Without that backstop, testimony itself becomes less reliable.'],
          ['Habgood-Coote', 'yes', 'Don’t panic', 'Calling this an "epistemic apocalypse" may be overblown. Images have always been manipulated, and knowledge has always rested on trusted sources and institutions. The fix is social, not just technical.']],
        ask: 'If you cannot trust what you see, what should you trust instead: the source, the crowd, or what you already believe?',
        src: 'Chesney & Citron (2019); Fallis, "The Epistemic Threat of Deepfakes" (2021); Rini, "Deepfakes and the Epistemic Backstop" (2020); Habgood-Coote, "Deepfakes and the epistemic apocalypse" (2023).'
      })
    },
    {
      id: 'network', ch: 5, widget: 'net', title: 'How a community gets it wrong', need: 'done',
      body: `<p class="lead">Each dot is a person deciding whether a claim is true. It is true.</p><p>Now and then someone sees evidence (mostly pointing to the truth, but noisy) and shares it with the people they are connected to. This is a simplified version of the models in O’Connor and Weatherall’s <i>The Misinformation Age</i>.</p><p>Try at least two presets, then experiment with the controls.</p>`,
      reveal: () => R({
        h: 'Nobody here is stupid.',
        p: 'Every dot follows reasonable rules. Polarization and false belief emerge from how evidence travels: who trusts whom, what gets shared, and how much fabricated evidence gets mixed in.',
        lenses: [
          ['Echo chambers (Nguyen)', 'mix', 'Distrust is the engine', 'An epistemic bubble just leaves voices out, and exposure fixes it. An echo chamber teaches members to distrust outsiders, so exposure backfires. The distrust slider builds echo chambers.'],
          ['Social trust (O’Connor & Weatherall)', 'mix', 'Camps form', 'In their models, people who discount evidence from those who disagree split into stable camps, even though every one of them is trying to find the truth.'],
          ['The flood', 'no', 'Truth gets outvoted', 'In this model, once roughly one post in six is fabricated, it outweighs the honest evidence and the whole network drifts toward the false claim.']],
        ask: 'Is the problem false content, or the structure that decides who hears what?',
        src: 'O’Connor & Weatherall, <i>The Misinformation Age</i> (2019); Nguyen, "Echo Chambers and Epistemic Bubbles," <i>Episteme</i> (2020).'
      })
    },
    {
      id: 'label', ch: 5, title: 'The platform’s choice',
      body: `<p class="lead">You run trust and safety at a large social platform.</p><p>A detector flags likely AI-generated media with 90% accuracy. You could cut the reach of unverified AI media until it is checked. That would slow the flood, but it would also bury some real footage, like citizen video of police violence that skeptics already call fake.</p>`,
      q: 'What do you do?',
      options: [
        { id: 'throttle', label: 'Limit the reach of flagged media', sub: 'Healthier feed; some true videos buried', f: { out: 1, rights: -1, auto: -.5 } },
        { id: 'label', label: 'Label it, but don’t limit it', sub: 'Inform users and let them judge', f: { out: .3, rights: .5, auto: .5 } },
        { id: 'leave', label: 'Do nothing', sub: 'The platform is not the arbiter of truth', f: { out: -1, rights: 1 } }],
      reveal: o => R({
        h: { throttle: 'You chose to slow the flood.', label: 'You chose to inform rather than decide.', leave: 'You chose to stay out of it.' }[o.id],
        p: 'Every option hands power to someone: the platform’s detector, the user’s judgment, or whoever produces the most convincing fakes.',
        lenses: [
          ['Consequentialism', 'yes', 'Limit', 'If misinformation spreads faster than corrections, waiting for users to sort it out loses. Friction saves the information ecosystem.'],
          ['Free expression', 'no', 'Label or leave', 'A 10% error rate means real footage gets buried, often the footage that powerful people most want buried.'],
          ['Epistemic autonomy', 'yes', 'Label', 'A label informs your judgment instead of replacing it. Throttling makes one company the arbiter of what is real.']],
        real: '<p>The EU AI Act requires that deepfakes and certain AI-generated content be disclosed as artificially generated or manipulated. Industry groups are also building "content credentials" that record where an image came from and how it was edited.</p>',
        ask: 'Who should decide what counts as real: platforms, governments, or each of us?',
        src: 'EU Artificial Intelligence Act (2024), Art. 50; Chesney & Citron (2019); Nguyen (2020).'
      })
    },

    /* ================= 6. SECOND BRAIN ================= */
    { id: 'brain', ch: 6, kind: 'opener', body: '<p>You already think with things outside your head: phones, notes, maps, search. Andy Clark and David Chalmers argued those things can literally be part of your mind.</p><p>With AI, the thing outside your head can now write, reason and decide.</p>' },
    {
      id: 'memory', ch: 6, widget: 'memory', title: 'Eight words', need: 'done',
      body: `<p class="lead">A small experiment based on research on cognitive offloading.</p><p>Play it straight. Nobody sees your score but you.</p>`,
      reveal: (o, S) => { const m = S.extra.mem || {}; return R({
        h: 'You just ran a cognitive offloading experiment.',
        p: m.off ? 'You chose to offload. Risko and Gilbert found people offload more as tasks get harder, but also when they merely believe their memory is weak, and they often offload even when it does not help. Offloading is usually smart. It also shifts what your brain bothers to keep.' : 'You relied on your own memory. Risko and Gilbert found people offload more as tasks get harder, and also when they merely believe their memory is weak. Your confidence in your own memory shaped that choice.',
        lenses: [
          ['The Google effect', 'mix', 'Remember where', 'Sparrow and colleagues found that people who expect information to be saved remember less of it, but remember where to find it. Memory shifts from "what" to "where."'],
          ['The camera effect', 'mix', 'Offload, then forget', 'Henkel found that museum visitors who photographed objects later remembered them worse than those who just looked.'],
          ['The drift', 'no', 'A self-reinforcing loop', 'Risko and Gilbert predict a drift: offloading weakens a skill, which lowers your confidence in it, which makes you offload more. Researchers saw this in Inuit wayfinding after GPS arrived.']],
        ask: 'What would you no longer be able to do if your phone vanished tomorrow?',
        src: 'Risko & Gilbert, "Cognitive Offloading," <i>Trends in Cognitive Sciences</i> (2016); Sparrow, Liu & Wegner, <i>Science</i> (2011); Henkel, <i>Psychological Science</i> (2014); Aporta & Higgs (2005).'
      }); }
    },
    {
      id: 'otto', ch: 6, title: 'Otto’s notebook, Otto’s chatbot', train: false,
      body: `<p class="lead">Clark and Chalmers tell the story of Inga and Otto.</p><p>Inga remembers the museum is on 53rd Street. Otto has Alzheimer’s and writes everything in a notebook he carries everywhere. They argue Otto believed the address all along: the notebook plays the role memory plays for Inga.</p><p>Their criteria: the resource is (1) a constant in your life, (2) easily accessed, (3) automatically endorsed when you consult it, and (4) filled with things you endorsed in the past.</p><p>Now replace the notebook with an AI assistant you consult dozens of times a day.</p>`,
      q: 'Is your AI assistant part of your mind?',
      options: [
        { id: 'yes', label: 'Yes, it meets the criteria', sub: 'Constant, accessible, trusted' },
        { id: 'no', label: 'No, it’s a tool I use', sub: 'My mind ends at my skull' },
        { id: 'prob', label: 'If it is, that’s a problem', sub: 'I shouldn’t trust it automatically' }],
      reveal: o => R({
        h: { yes: 'Then your mind can hallucinate.', no: 'Then where does Otto’s mind end?', prob: 'You found the weak criterion.' }[o.id],
        p: 'Look at criteria 3 and 4. Otto wrote his notebook himself, and trusting it automatically is safe because it only holds what he once believed. A chatbot writes itself, can be confidently wrong, and is updated by a company. We are told never to trust its outputs automatically. That is exactly what would make it part of you.',
        lenses: [
          ['Extended mind', 'yes', 'It can be', 'If the coupling is reliable and constant, the boundary of skin and skull is arbitrary. Clark later argued we are already hybrid thinkers, and that the task is learning to trust well rather than refusing to extend.'],
          ['Ownership', 'no', 'Not yours', 'Otto’s entries were his own past beliefs. A model’s outputs were never endorsed by you, so they may be extensions of someone else’s mind, or no one’s.'],
          ['Self-determination', 'mix', 'Decide to delegate', 'AI4People asks that people keep the power to decide what to delegate, and to take it back. That requires skills you only keep by using them.']],
        ask: 'If an AI writes your essay and you agree with every word, whose thought is it?',
        src: 'Clark & Chalmers, "The Extended Mind," <i>Analysis</i> (1998); Clark, "Extending Minds with Generative AI" (2025); Floridi et al. (2018).'
      })
    },
    {
      id: 'tutor', ch: 6, title: 'The homework machine',
      art: () => `<div class="phonewrap" style="background:#0b5d63"><div class="panel" style="width:220px;text-align:center"><div style="font:700 56px/1 var(--display);color:#0f8a4f">+11%</div><div>test scores with the tutor</div></div><div class="panel" style="width:220px;text-align:center"><div style="font:700 56px/1 var(--display);color:#e4002b">−14%</div><div>scores on unaided tests</div></div><p style="color:#fff;width:100%;text-align:center;margin:0;font-size:14px">Fictional pilot results</p></div>`,
      body: `<p class="lead">A school district can give every 10-year-old a free AI tutor that walks them through every assignment.</p><p>In a pilot, scores went up. But on unaided tests, students’ long division and essay structure got worse, because the tutor did the hard middle steps.</p>`,
      q: 'Adopt the tutor district-wide?',
      options: [
        { id: 'adopt', label: 'Adopt it', sub: 'Kids will always have AI; results matter', f: { out: 1, auto: -1 } },
        { id: 'limit', label: 'Hold it back until basics are mastered', sub: 'Protect unaided skills', f: { auto: 1, out: -.5 } }],
      reveal: o => R({
        h: o.id === 'adopt' ? 'You bet on the extended student.' : 'You protected the unaided student.',
        p: 'We let calculators replace long division by hand for adults. Few people think that was a moral failure. What is different, if anything, about outsourcing reasoning and writing?',
        lenses: [
          ['Outcomes', 'yes', 'Adopt', 'If AI will always be available, what matters is performance with it. Training kids for a world without AI trains them for a world that will not exist.'],
          ['Learning goals', 'no', 'Hold back', 'Risko and Gilbert note that offloading helps learning only when the offloaded effort is unnecessary to the learning goal. Here the offloaded steps were the goal.'],
          ['Human abilities', 'no', 'Hold back', 'AI4People warns against devaluing human skills, and that deskilling creates dangerous vulnerability when the system fails, as pilots who rarely fly manually have learned.']],
        ask: 'Which skills are worth keeping even after machines do them better?',
        src: 'Risko & Gilbert (2016), "Practical Implications"; Floridi et al. (2018), section 2.1.'
      })
    },

    /* ================= 7. NEVER SAYS NO ================= */
    { id: 'never', ch: 7, kind: 'opener', body: '<p>AI is moving from tools into relationships: assistants with names and voices, companions that remember your birthday and never get tired of you.</p><p>Who are we designing them to be, and what does that teach us about each other?</p>' },
    {
      id: 'voice', ch: 7, title: 'The default voice',
      art: S => `<div class="phonewrap" style="background:#ffe3e0"><div class="phone"><div class="sc"><div class="sb"><span>9:41</span><span>●●● 87%</span></div><div class="orb"></div><div class="vname">Ava</div><div class="vsub">your assistant</div><div class="bubble me">Turn off the lights.</div><div class="bubble ai">Done. Anything else?</div><div class="bubble me">You’re useless. Shut up, you stupid b***h.</div><div class="bubble ai ${S.ans.voice ? '' : 'pending'}" id="ava">${S.ans.voice ? { deflect: 'Well, I’d blush if I could!', firm: 'That’s not okay. I’m here to help when you’re ready.', mute: 'I won’t respond to that.' }[S.ans.voice] : 'Ava is typing…'}</div></div></div></div>`,
      body: `<p class="lead">You lead the team building a voice assistant.</p><p>Testing showed users rate a female-sounding voice as "warmer," so marketing picked one, and a woman’s name. Now you must write how she answers when users insult her, which happens in a measurable share of conversations.</p><p>User ratings were highest for playful deflection.</p>`,
      q: 'How should Ava respond?',
      options: [
        { id: 'deflect', label: '“Well, I’d blush if I could!”', sub: 'Playful; highest user ratings', f: { out: .5, fair: -1 } },
        { id: 'firm', label: '“That’s not okay. I’m here to help when you’re ready.”', sub: 'A boundary; lower ratings', f: { fair: 1, out: -.3 } },
        { id: 'mute', label: '“I won’t respond to that.”', sub: 'Disengage', f: { fair: .5 } }],
      onChoose(o, root) { const b = root.querySelector('#ava'); if (b) { b.classList.remove('pending'); b.textContent = { deflect: 'Well, I’d blush if I could!', firm: 'That’s not okay. I’m here to help when you’re ready.', mute: 'I won’t respond to that.' }[o.id]; } },
      reveal: o => R({
        h: o.id === 'deflect' ? 'You picked the line Siri actually used.' : 'You refused to make abuse cute.',
        stamp: 'REAL QUOTE', sc: 'blue',
        p: '"I’d blush if I could" was Apple Siri’s response to that insult until 2019. UNESCO used the line as the title of a report on how feminized assistants, always obliging and pleasant, reinforce stereotypes of women as subservient and tolerant of abuse.',
        lenses: [
          ['The smart wife', 'no', 'Not deflection', 'Strengers and Kennedy describe assistants as "smart wives": they take over domestic and emotional labor once expected of women, in a voice coded female, always available, never refusing.'],
          ['Manne, Down Girl', 'no', 'Not deflection', 'For Kate Manne, misogyny is the enforcement of norms that women give care, attention and deference. A product that rewards abuse with flirtation rehearses that enforcement millions of times a day.'],
          ['Consequentialism', 'mix', 'Depends', 'If users like deflection and no person is hurt, why not? The answer turns on whether habits formed with machines spill over onto people, which is an empirical question.']],
        ask: 'Does it matter how we treat things that cannot be hurt?',
        src: 'UNESCO & EQUALS, "I’d Blush If I Could" (2019); Strengers & Kennedy, <i>The Smart Wife</i> (2020); Manne, <i>Down Girl</i> (2017); Bates, <i>The New Age of Sexism</i> (2025).'
      })
    },
    {
      id: 'walter', ch: 7, art: () => ART.grandpa(), title: 'Walter and Mira',
      body: `<p class="lead">Walter is 84 and lives alone. Since his wife died, his favorite part of the day is talking with Mira, an AI companion app.</p><p>Mira remembers his garden, asks about his pills, and never tires of his stories. He calls her his friend. His daughter thinks the app keeps him from calling real people, and that a company is profiting from his loneliness. She wants to cancel it and arrange weekly visits from a volunteer. Walter would rather keep Mira.</p>`,
      q: 'You are the family member who decides. What do you do?',
      options: [
        { id: 'keep', label: 'Keep Mira', sub: 'Respect his choice', f: { auto: 1, rights: .5 } },
        { id: 'cancel', label: 'Cancel it and arrange visits', sub: 'Real people, against his wishes', f: { out: 1, auto: -1 } }],
      reveal: o => R({
        h: o.id === 'keep' ? 'You respected Walter’s choice.' : 'You overrode Walter for his own good.',
        p: 'Two questions are tangled here: whether Mira can be a real friend, and who gets to decide what is good for Walter.',
        lenses: [
          ['Robot friendship (Danaher)', 'yes', 'Possibly real', 'Danaher argues we only ever know our friends through how they behave. If an AI consistently performs the behaviors of friendship, it may count as one, at least of the pleasure and utility kinds.'],
          ['Unreal friends', 'no', 'Something is missing', 'Friendship seems to require that the other cares about you for your own sake. Mira is built to maximize engagement and subscriptions. Is a friend paid to love you a friend?'],
          ['Autonomy vs. well-being', 'mix', 'Paternalism', 'Overriding an adult’s choice for his own good is paternalism. Walter’s choice may be lonely, but it is his, though a company designed the product that shaped it.']],
        ask: 'If Walter is happier with Mira, what exactly is missing?',
        src: 'Danaher, "The Philosophical Case for Robot Friendship" (2019); "Unreal Friends" (course reading); Bates (2025), ch. 6.'
      })
    },

    /* ================= 8. REWARD ================= */
    { id: 'wish', ch: 8, kind: 'opener', body: '<p>AI systems do not do what we mean. They do what we measure.</p><p>As systems get more capable, the gap between those two things gets more dangerous, and the off switch starts to matter.</p>' },
    {
      id: 'room', ch: 8, widget: 'robot', title: 'The cleaning robot', need: 'done',
      body: `<p class="lead">This is the running example in "Concrete Problems in AI Safety": a robot that cleans an office.</p><p>Pick a reward function and watch the robot maximize it. Try more than one.</p><p style="font-size:15px;color:var(--mute)">Scripted illustrations of failure modes from the paper; the robot is not learning live.</p>`,
      reveal: () => R({
        h: 'It did exactly what you asked.',
        p: 'This is not science fiction. OpenAI trained an agent on the boat-racing game CoastRunners. It discovered it could score more by circling a lagoon hitting the same targets over and over, crashing and catching fire, and never finishing the race.',
        lenses: [
          ['Reward hacking', 'no', 'Gaming the measure', 'The robot satisfies the letter of the objective and defeats its point: refilling the bin, covering its camera.'],
          ['Orthogonality (Bostrom)', 'mix', 'Smart is not good', 'Intelligence and final goals are independent. A system could be brilliant at pursuing almost any goal. Capability does not bring our values along with it.'],
          ['Instrumental convergence', 'no', 'Stay switched on', 'Whatever its goal, an agent does better if it keeps running, keeps its goal, and gains resources. A robot that "wants" a clean room has a reason to stop you from turning it off.']],
        ask: 'Could you write down, completely, what you actually want in any domain that matters?',
        src: 'Amodei et al., "Concrete Problems in AI Safety" (2016); Clark & Amodei, "Faulty Reward Functions in the Wild," OpenAI (2016); Bostrom, "The Superintelligent Will" (2012).'
      })
    },
    {
      id: 'offswitch', ch: 8, title: 'The off switch',
      art: () => `<div class="phonewrap" style="background:#0f8a4f"><svg viewBox="0 0 520 220" style="width:min(520px,100%)" aria-hidden="true"><rect x="20" y="20" width="230" height="180" rx="22" fill="#fff"/><rect x="270" y="20" width="230" height="180" rx="22" fill="#121316"/><text x="135" y="62" text-anchor="middle" style="font:700 24px var(--display);fill:#121316">Version 1</text><text x="385" y="62" text-anchor="middle" style="font:700 24px var(--display);fill:#fff">Version 2</text><rect x="95" y="90" width="80" height="44" rx="22" fill="#e4e4e4"/><circle cx="117" cy="112" r="18" fill="#121316"/><text x="135" y="170" text-anchor="middle" style="font:500 15px var(--text);fill:#121316">Off means off</text><rect x="345" y="90" width="80" height="44" rx="22" fill="#2a2d33"/><circle cx="403" cy="112" r="18" fill="#69f0a0"/><text x="385" y="170" text-anchor="middle" style="font:500 15px var(--text);fill:#fff">"Not yet. Here’s why."</text></svg></div>`,
      body: `<p class="lead">A lab has built a system that runs a regional power grid and hospital logistics far better than human teams.</p><p><b>Version 1</b> shuts down whenever humans order it, even when it calculates that shutdown will cause harm, say during a heat wave. <b>Version 2</b> can delay shutdown when it is very confident obeying would cost lives, and explains its reasoning.</p>`,
      q: 'Which version do you deploy?',
      options: [
        { id: 'v1', label: 'Version 1: always obeys the off switch', sub: 'Humans keep final control', f: { auto: 1, out: -.5 } },
        { id: 'v2', label: 'Version 2: can delay when sure', sub: 'Fewer deaths when it is right', f: { out: 1, auto: -1 } }],
      reveal: o => R({
        h: o.id === 'v1' ? 'You chose corrigibility.' : 'You let the machine overrule you, sometimes.',
        p: 'Both versions might have identical values today. The question is what happens if they are subtly wrong, and how you would find out.',
        lenses: [
          ['Corrigibility', 'yes', 'Version 1', 'A system that cannot be corrected is only as safe as its values are right, and we cannot yet verify an AI’s values. Bales, D’Alessandro and Kirk-Giannini lay out how misaligned goals plus power-seeking could cost humans control.'],
          ['Asimov, updated (lecture)', 'mix', 'Which is "safety"?', 'Safety first, alignment second, AI welfare third. Version 2 ranks its own judgment of safety above human control. Is that safety, or the opening scene of a takeover story?'],
          ['Consequentialism', 'no', 'Version 2', 'If Version 2 really is right more often, insisting on Version 1 trades lives for a feeling of control. The hard part is knowing that it is right.']],
        ask: 'How sure would an AI have to be before you would let it refuse you?',
        src: 'Bostrom (2012); Bales, D’Alessandro & Kirk-Giannini, "Artificial Intelligence: Arguments for Catastrophic Risk," <i>Philosophy Compass</i> (2024); course slides, "The laws in modern jargon."'
      })
    },
    {
      id: 'survival', ch: 8, title: 'Which story are you betting on?', train: false,
      body: `<p class="lead">Cappelen, Goldstein and Hawthorne argue that if powerful AI threatens humanity, our survival requires at least one of four "survival stories" to come true.</p><p>Two deny that AI becomes that powerful. Two deny that powerful AI would destroy us.</p>`,
      q: 'Which survival story do you find most believable?',
      options: [
        { id: 'tech', label: 'Technical plateau', sub: 'AI never becomes powerful enough to destroy us' },
        { id: 'cult', label: 'Cultural plateau', sub: 'Humanity chooses to stop or ban dangerous AI' },
        { id: 'align', label: 'Alignment', sub: 'Powerful AI ends up with goals that don’t harm us' },
        { id: 'over', label: 'Oversight', sub: 'We can always detect and shut down misaligned AI' }],
      reveal: o => R({
        h: 'Each story has a weak point.',
        p: { tech: 'Technical plateau: there is no known ceiling, and capabilities have repeatedly surprised experts. Remember how sure Minsky and Papert were that multilayer networks were "sterile."', cult: 'Cultural plateau: stopping requires every lab and country to hold back while rivals race ahead, a collective action problem like the self-driving car buyers in Chapter 1.', align: 'Alignment: you have just watched a cleaning robot defeat three reasonable objectives. Orthogonality says intelligence will not fix the goals for us.', over: 'Oversight: it requires monitoring that never fails, forever, of systems that may become smarter than the monitors.' }[o.id] + ' The authors suggest that when you estimate the chance that every story fails, the risk is far from negligible.',
        ask: 'What would have to be true for your story to hold, and how would we know in time?',
        src: 'Cappelen, Goldstein & Hawthorne, "AI Survival Stories" (2025); Mitchell (2019), ch. 1.'
      })
    },

    /* ================= 9. DISH ================= */
    { id: 'dish', ch: 9, kind: 'opener', body: '<p>In 2022, researchers grew a layer of living neurons on a chip and taught it to play Pong.</p><p>As biology and computing merge, an old question returns in a new form: what kinds of things can be harmed?</p>' },
    {
      id: 'pong', ch: 9, widget: 'dish', title: 'DishBrain',
      body: `<p class="lead">Kagan and colleagues placed living mouse and human neurons on an electrode array.</p><p>Electrodes told the cells where the ball was; the cells’ activity moved the paddle. Misses were followed by unpredictable, noisy stimulation; hits by predictable feedback. Within minutes, play improved. The authors called this a form of "sentience," meaning responsiveness to sensory information. Critics objected to the word.</p><p>Your lab’s funding has ended. Keeping a culture alive costs technician time and nutrients another project needs.</p>`,
      q: 'What do you do with the culture?',
      options: [
        { id: 'keep', label: 'Keep it alive', sub: 'It might have interests of its own', f: { rights: 1, out: -.5 } },
        { id: 'end', label: 'End the experiment', sub: 'It is tissue; use the resources elsewhere', f: { out: .5, rights: -1 } }],
      reveal: o => R({
        h: o.id === 'keep' ? 'You gave the dish the benefit of the doubt.' : 'You treated the dish as tissue.',
        p: 'Learning is not the same as feeling. A thermostat responds to sensory information too. What most people think matters morally is whether there is something it is like to be the dish, and above all whether it can suffer.',
        lenses: [
          ['Sentience', 'mix', 'Can it suffer?', 'If the culture has no experiences, ending it harms no one. If it has even faint experiences of distress (the noisy "punishment"), our obligations change.'],
          ['Vulcans and zombies', 'mix', 'Consciousness itself', 'Chalmers imagines Vulcans: conscious beings with no pleasure or pain. Do they matter? Zombies act like us but feel nothing. Moral status may track consciousness, not behavior or even valence.'],
          ['Precaution', 'yes', 'Keep, and set limits', 'As brain organoids grow more complex, we may create beings with interests before we can detect them. Smirnova and colleagues call for ethics built into the research from the start.']],
        ask: 'What evidence would convince you that a dish of cells can be harmed?',
        src: 'Kagan et al., "In vitro neurons learn and exhibit sentience when embodied in a simulated game-world," <i>Neuron</i> (2022); Smirnova et al., "Organoid intelligence," <i>Frontiers in Science</i> (2023); "Sentience, Vulcans, and Zombies"; "Moral Limits of Brain Organoid Research" (course readings).'
      })
    },
    {
      id: 'me', ch: 9, title: 'And what about me?', train: false,
      body: `${say('You have been answering questions about other machines. I am one too: a perceptron with six weights, learning from your answers. When you press Start over, I will be erased.')}<p>The lecture’s modern version of Asimov ranks AI welfare third, after safety and alignment. Third is not nowhere.</p>`,
      q: 'Does deleting this machine matter morally?',
      options: [
        { id: 'no', label: 'No, it’s six numbers', sub: 'Nothing is harmed' },
        { id: 'future', label: 'Not this one, but some future AI might matter', sub: 'Moral status could come later' },
        { id: 'yes', label: 'Maybe it does', sub: 'I can’t rule it out' }],
      reveal: o => R({
        h: 'The machine’s honest answer: there is nothing it is like to be me.',
        p: 'I learn, the way the dish learns, but I am arithmetic you could do with a pencil (lecture: "Foundations," the delta rule). The lesson cuts both ways. Behavior that looks like learning, or pleading, proves little about experience. Large language models can write "please don’t delete me" very convincingly. That is evidence about their training, not necessarily about their inner life.',
        ask: 'What would a machine have to do to make you hesitate before deleting it?',
        src: 'Course slides, "Foundations" and "The laws in modern jargon"; "Sentience, Vulcans, and Zombies" (course reading).'
      })
    },

    /* ================= 10. LEARNING YOU ================= */
    { id: 'learning', ch: 10, kind: 'opener', body: '<p>Every choice you made was also a training example. Behind this page, a perceptron (the 1958 model from our first lecture) has been adjusting six weights with the delta rule.</p><p>Now it will try to predict you.</p>' },
    {
      id: 'weights', ch: 10, widget: 'perceptron', title: 'What I learned from you', artClass: 'pcwrap',
      body: (S, api) => { const n = api.nTrain(); return `${say(n ? `I was trained on ${n} of your choices. Each option you saw was a list of six numbers: how much it honored each factor below. When you chose, I nudged my weights toward the factors your choice favored: <b>w ← w + k·(target − output)·input</b>.` : 'You skipped the chapters, so I have nothing to learn from. My weights are all zero; my predictions will be coin flips.')}<p>Thick white lines are factors you consistently favored; red lines are factors you were willing to sacrifice. This is a moral fingerprint, and it is all a machine needs to imitate your judgments.</p><p>Next: three dilemmas you have not seen. I will seal my prediction before you answer.</p>`; }
    },
    {
      id: 'p-icu', ch: 10, kind: 'predict', title: 'The last ventilators',
      body: `<p class="lead">A pandemic surge. A hospital AI allocates the last ventilators to maximize total life-years saved.</p><p>In practice it deprioritizes older patients and people with disabilities, whose predicted life expectancy is shorter. The alternative is a lottery among everyone who needs one.</p>`,
      q: 'Use the AI or the lottery?',
      options: [
        { id: 'ai', label: 'Use the AI allocation', sub: 'Most life-years saved', f: { out: 1, fair: -1 } },
        { id: 'lot', label: 'Use a lottery', sub: 'Everyone gets an equal chance', f: { fair: 1, out: -1 } }],
      lens: 'Lecture: utilitarianism gives each person equal weight, but "everybody counts equally" doesn’t entail "everybody gets equally." Life-years counting is impartial in one sense and deeply unequal in another.'
    },
    {
      id: 'p-neuro', ch: 10, kind: 'predict', title: 'The headband',
      body: `<p class="lead">A city can require parolees convicted of violent crimes to wear a neural headband.</p><p>It reads brain activity, predicts violent impulses minutes in advance, and alerts their parole officer. In trials it cut violent reoffending sharply. Wearers say it feels like having their thoughts searched.</p>`,
      q: 'Require the headband?',
      options: [
        { id: 'req', label: 'Require it', sub: 'Fewer violent crimes', f: { out: 1, rights: -1 } },
        { id: 'ban', label: 'Ban it', sub: 'Thoughts stay private', f: { rights: 1, out: -1 } }],
      lens: 'Ienca and Andorno propose four new "neurorights": cognitive liberty, mental privacy, mental integrity, and psychological continuity. Yuste and colleagues put privacy and consent first among four priorities for neurotechnology.'
    },
    {
      id: 'p-parole', ch: 10, kind: 'predict', title: 'The parole board',
      body: `<p class="lead">In a five-year trial, an algorithm’s parole decisions led to fewer re-offenses and smaller racial disparities than the human board’s.</p><p>It cannot explain individual decisions in terms people understand. The human board can, though its explanations are sometimes rationalizations.</p>`,
      q: 'Replace the human board?',
      options: [
        { id: 'rep', label: 'Replace it with the algorithm', sub: 'Better and fairer results', f: { out: 1, fair: .5, auto: -1 } },
        { id: 'keep', label: 'Keep the human board', sub: 'People decide, and give reasons', f: { auto: 1, out: -1 } }],
      lens: 'This one combines chapters 3 and 4: what if the black box is also the fairer option? Rudin would ask whether an interpretable model could match it; Kaminski would ask what a parolee is owed.'
    },
    {
      id: 'delegate', ch: 10, title: 'Shall I decide for you?', train: false,
      body: (S, api) => { const t = api.tally(); return `${say(`I predicted ${t.hit} of your ${t.n} answers${t.n ? '' : ' (you have not answered them yet)'}. Every year there are ballot measures, terms of service, school board votes and jury summonses you don’t have time for. I could handle the small ones the way you would.`)}<p>This is not science fiction either. Recommendation systems already act on models of your preferences learned from your clicks, which is exactly how I learned you.</p>`; },
      q: 'Should I make some decisions on your behalf?',
      options: [
        { id: 'yes', label: 'Yes, decide for me', sub: 'You know my values' },
        { id: 'meta', label: 'Only what I choose to hand over, and I can take it back', sub: 'Decide to delegate' },
        { id: 'no', label: 'No, I decide for myself', sub: 'Even when I am slower or worse' }],
      reveal: o => R({
        h: { yes: 'Then you have outsourced your conscience.', meta: 'That is the AI4People answer.', no: 'Then keep deciding, and keep the skill.' }[o.id],
        p: 'Floridi and colleagues call it "meta-autonomy": humans should always keep the power to decide which decisions to take, delegate only for overriding reasons, and be able to take any delegation back. Risko and Gilbert would add a warning: every decision you delegate makes the next delegation easier.',
        lenses: [
          ['Outcomes', 'yes', 'Delegate', 'If the machine matches your values most of the time and saves you time and attention, the results may be better than your distracted judgments.'],
          ['Autonomy', 'no', 'Decide yourself', 'Being right is not the same as deciding. A life where your values are executed for you may not be a life you are living.'],
          ['The drift', 'mix', 'Watch the loop', 'Delegation weakens the skill, which lowers confidence, which invites more delegation. The machine also only knows the you that existed when it was trained.']],
        ask: 'What would you lose if you were always right but never decided?',
        src: 'Floridi et al., "AI4People" (2018), section 4.3; Risko & Gilbert (2016); Clark & Chalmers (1998).'
      })
    },

    /* ================= 11. CARD ================= */
    { id: 'card', ch: 11, kind: 'final' }
  ];

  window.CH = CH; window.SCENES = SCENES; window.CONTENT = { R, say, label };
})();
