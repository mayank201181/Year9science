/* Scene 0: Cold open (no card). Lab S2 chaos when Neel unveils his Mega-Wiring Blueprint claiming
   current gets used up in series, parallel resistors increase resistance, a 13 A fuse in the neutral wire is extra safe,
   and friction rubs protons onto rods -> Spark short-circuit reality check + stamp -> Helix 230 V neutral-fuse alert ->
   Beaker locked-protons alert -> Ms Wong frames Episode 9 -> BEAKER BREAKERS Episode 9 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('title', sci9Title(d.bg, 'Episode 9: The Fuse That Never Blew'), (t, g) => g.set(clamp((t - at('title')) / 1.1)));

  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* Location pill */
  const loc = ep9Pill(d.fg, 'Lab S2 · Year 9 Science · Singapore', { size: 25, stroke: SCI9.accent });

  /* Neel's chaotic Mega-Wiring Blueprint */
  const bp = G(d.fg);
  E('rect', { x: -265, y: -165, width: 530, height: 330, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, bp);
  const bpTab = chip(bp, "NEEL'S MEGA-WIRING BLUEPRINT", { size: 20, fill: '#DC2626', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(bpTab, -265 + 24 + bpTab.w / 2, -165, 1, -2);

  // Blunder 1: Current used up in series
  E('rect', { x: -242, y: -120, width: 484, height: 56, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#F87171', 'stroke-width': 2.2 }, bp);
  T(bp, 0, -86, 'Series current gets USED UP?!  (Same I!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const sl1 = strike(bp, -216, -93, 28, '#EF4444');

  // Blunder 2: Parallel resistors increase R
  E('rect', { x: -242, y: -52, width: 484, height: 56, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, bp);
  T(bp, 0, -18, 'Parallel resistors INCREASE R?!  (Lower R!)', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const sl2 = strike(bp, -218, -25, 34, '#EF4444');

  // Blunder 3: 13 A fuse in neutral wire
  E('rect', { x: -242, y: 16, width: 484, height: 56, rx: 12, fill: 'rgba(245,183,49,0.15)', stroke: SCI9.gold, 'stroke-width': 2 }, bp);
  T(bp, 0, 50, '13 A fuse in NEUTRAL wire?!  (LIVE wire!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  const sl3 = strike(bp, -212, 43, 30, '#EF4444');

  // Blunder 4: Friction rubs protons onto rods
  E('rect', { x: -242, y: 84, width: 484, height: 56, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: SCI9.violet, 'stroke-width': 2 }, bp);
  T(bp, 0, 118, 'Friction rubs PROTONS?!  (Electrons ONLY!)', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE', font: FB });
  const sl4 = strike(bp, -212, 111, 18, '#EF4444');

  /* Spark short-circuit card + stamp */
  const sparkCard = sci9Card(d.fg, '**FOUR SHORT CIRCUITS AT ONCE!**\nSeries current stays **identical everywhere** — and a parallel branch opens an **extra pathway**, **decreasing** total resistance!', {
    w: 660, size: 25, stroke: SCI9.gold, boldFill: '#FFE45C', tab: 'CIRCUIT ALERT', tabCol: '#B91C1C',
  });
  const stampErr = sci9Stamp(d.fg, 'SHORT CIRCUIT!', '#EF4444');

  /* Helix neutral-wire & 13 A fuse card */
  const helixCard = sci9Card(d.fg, '**DOUBLE MAINS SAFETY BLUNDER!**\nA **13 A fuse** in the **neutral** wire leaves a **1 A** lamp **live at 230 V** — and lets the flex overheat before it ever melts!', {
    w: 660, size: 25, stroke: SCI9.emerald, boldFill: '#56D69B', tab: 'MAINS SAFETY', tabCol: '#15803D',
  });

  /* Beaker locked-protons card */
  const beakerCard = sci9Card(d.fg, '**PROTONS NEVER MOVE IN FRICTION!**\nProtons stay locked inside atomic nuclei — static charging transfers **ONLY negatively charged electrons**!', {
    w: 660, size: 25, stroke: SCI9.violet, boldFill: '#FFE45C', tab: 'ATOMIC RULE', tabCol: '#6D28D9',
  });

  /* Ms Wong roadmap card */
  const roadmap = sci9Card(d.fg, "**FURTHER ELECTRICITY, CIRCUITS & RESISTANCE**\nCharge & Symbols · Series vs Parallel · Ohm's Law & Sensors · Power & 3-Pin Plugs · Static Electricity", {
    w: 700, size: 24.5, stroke: SCI9.accent, boldFill: '#56D69B',
  });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 310] })
    .shot(at('neel1') - 0.05, { set: 'room', cast: { neel: { x: 185, y: 480, s: 0.92, mood: 'happy' }, spark: { x: 1035, y: 465, s: 0.86, mood: 'shock' } } })
    .shot(at('spark1') - 0.05, { conf: 'spark', cast: { spark: { x: 255, y: 425, s: 1.06, mood: 'shock' } } })
    .shot(at('helix1') - 0.05, { set: 'room', cast: { helix: { x: 215, y: 465, s: 0.94, mood: 'annoyed' } } })
    .shot(at('beaker1') - 0.05, { conf: 'beaker', cast: { beaker: { x: 255, y: 425, s: 1.06, mood: 'annoyed' } } })
    .shot(at('wong1') - 0.05, { set: 'room', cast: { ms_wong: { x: 205, y: 480, s: 0.96, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      neel:    { x: 200, y: 625, s: 0.45, mood: 'happy' },
      ms_wong: { x: 400, y: 625, s: 0.45, mood: 'happy' },
      helix:   { x: 600, y: 625, s: 0.43, mood: 'happy' },
      beaker:  { x: 800, y: 625, s: 0.43, mood: 'happy' },
      spark:   { x: 1000, y: 625, s: 0.43, mood: 'smug' },
    } });

  d.lower('neel', at('neel1') + 0.1, 2.8);
  d.lower('spark', at('spark1') + 0.1, 2.8);
  d.lower('helix', at('helix1') + 0.1, 2.8);
  d.lower('beaker', at('beaker1') + 0.1, 2.8);
  d.lower('ms_wong', at('wong1') + 0.1, 2.8);
  d.shake(at('spark1') + 0.06, 9);
  d.shake(at('beaker1') + 0.06, 7);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 650, 520);
  d.pop(bp, at('neel1') + 0.08, end('neel1') + 0.2, 610, 320);
  d.pop(sparkCard, at('spark1') + 0.08, end('spark1') + 0.2, 785, 300);
  d.pop(helixCard, at('helix1') + 0.08, end('helix1') + 0.2, 775, 345);
  d.pop(beakerCard, at('beaker1') + 0.08, end('beaker1') + 0.2, 785, 355);
  d.pop(roadmap, at('wong1') + 0.08, end('wong1') + 0.2, 775, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    sl1.set(P(t, mid('neel1', 0.18), 0.25, easeOut));
    sl2.set(P(t, mid('neel1', 0.42), 0.25, easeOut));
    sl3.set(P(t, mid('neel1', 0.65), 0.25, easeOut));
    sl4.set(P(t, mid('neel1', 0.85), 0.25, easeOut));

    const showSt = t >= mid('spark1', 0.52) && t < end('spark1') + 0.2;
    if (showSt) {
      tr(stampErr, 785, 510);
      stampErr.set(P(t, mid('spark1', 0.52), 0.35, linear));
    } else op(stampErr, 0);
  };
});
