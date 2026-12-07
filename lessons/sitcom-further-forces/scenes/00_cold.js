/* Scene 0: Cold open (no card). Lab S2 chaos when Neel unveils his Action-Stunt Poster claiming
   parachutes blast skydivers upward, flat v-t lines mean stopped, 1 m^2 = 100 cm^2, and Hooke's Law uses total length ->
   Spark skydiver reality check + MYTH BUSTED stamp -> Helix y-axis alert -> Beaker 10 000 cm^2 & extension alert ->
   Ms Wong frames Episode 8 -> BEAKER BREAKERS Episode 8 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('title', sci9Title(d.bg, 'Episode 8: The Parachute That Flew Upward'), (t, g) => g.set(clamp((t - at('title')) / 1.1)));

  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* Location pill */
  const loc = ep8Pill(d.fg, 'Lab S2 · Year 9 Science · Singapore', { size: 25, stroke: SCI9.accent });

  /* Neel's disastrous Action-Stunt Poster */
  const bp = G(d.fg);
  E('rect', { x: -275, y: -162, width: 550, height: 324, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, bp);
  const bpTab = chip(bp, "NEEL'S ACTION-STUNT POSTER", { size: 21, fill: '#DC2626', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(bpTab, -275 + 26 + bpTab.w / 2, -162, 1, -2);

  // Blunder 1: Parachute blasts upward
  E('rect', { x: -248, y: -118, width: 496, height: 60, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#F87171', 'stroke-width': 2.5 }, bp);
  const miniDiv = ep8Skydiver(bp, { chute: true, chuteCol: '#EF4444', s: 0.56 });
  tr(miniDiv, -206, -80);
  T(bp, -42, -82, 'Parachute blasts UPWARD!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bp, 166, -82, '✗ Decelerates ↓', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  const sl1 = strike(bp, -172, -89, 86, '#EF4444');

  // Blunder 2: Flat v-t line = stopped
  E('rect', { x: -248, y: -46, width: 496, height: 54, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, bp);
  T(bp, 0, -12, 'Flat velocity–time line = Stopped?!  (Constant v!)', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Blunder 3: 1 m^2 = 100 cm^2
  E('rect', { x: -248, y: 20, width: 496, height: 54, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: SCI9.gold, 'stroke-width': 2 }, bp);
  T(bp, 0, 54, '1 m² = 100 cm²?!  (100 × 100 = 10 000 cm²!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Blunder 4: Total length in Hooke's Law
  E('rect', { x: -248, y: 86, width: 496, height: 54, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: SCI9.violet, 'stroke-width': 2 }, bp);
  T(bp, 0, 120, "Hooke's Law uses total length?!  (Extension only!)", { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE', font: FB });

  /* Spark parachute myth-bust card */
  const sparkCard = sci9Card(d.fg, '**PARACHUTES NEVER BLAST YOU UPWARD!**\nHuge drag creates an **upward resultant force** that makes the skydiver **decelerate downward**!', {
    w: 650, size: 26, stroke: SCI9.gold, boldFill: '#FFE45C', tab: 'PHYSICS ALERT', tabCol: '#B91C1C',
  });
  const stampErr = sci9Stamp(d.fg, 'MYTH BUSTED!', '#EF4444');

  /* Helix y-axis card */
  const helixCard = sci9Card(d.fg, '**CIRCLE THE Y-AXIS LABEL FIRST!**\nA flat horizontal line above zero on a **velocity–time graph** means **constant velocity**, NOT stationary!', {
    w: 650, size: 26, stroke: SCI9.emerald, boldFill: '#56D69B', tab: 'MOTION GRAPHS', tabCol: '#15803D',
  });

  /* Beaker unit conversion & Hooke's Law card */
  const beakerCard = sci9Card(d.fg, "**TWO MORE BLUNDERS BUSTED:**\n**1 m² = 100 cm × 100 cm = 10 000 cm²** (never 100!)\nHooke's Law uses **extension** — extra stretch only!", {
    w: 660, size: 25.5, stroke: SCI9.violet, boldFill: '#FFE45C', tab: 'PRESSURE & SPRINGS', tabCol: '#6D28D9',
  });

  /* Ms Wong roadmap card */
  const roadmap = sci9Card(d.fg, "**FURTHER FORCES, MOTION & PRESSURE**\nNewton's Laws & Skydivers · Motion Graphs · Solid, Liquid & Gas Pressure · Moments & Hooke's Law", {
    w: 700, size: 25, stroke: SCI9.accent, boldFill: '#56D69B',
  });

  /* Camera & Cast Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 310] })
    .shot(at('neel1') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 480, s: 0.94, mood: 'happy' }, spark: { x: 1030, y: 465, s: 0.86, mood: 'shock' } } })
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
  d.pop(bp, at('neel1') + 0.08, end('neel1') + 0.2, 625, 315);
  d.pop(sparkCard, at('spark1') + 0.08, end('spark1') + 0.2, 785, 305);
  d.pop(helixCard, at('helix1') + 0.08, end('helix1') + 0.2, 775, 345);
  d.pop(beakerCard, at('beaker1') + 0.08, end('beaker1') + 0.2, 785, 355);
  d.pop(roadmap, at('wong1') + 0.08, end('wong1') + 0.2, 775, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    sl1.set(P(t, mid('neel1', 0.35), 0.35, easeOut));

    const showSt = t >= mid('spark1', 0.52) && t < end('spark1') + 0.2;
    if (showSt) {
      tr(stampErr, 785, 505);
      stampErr.set(P(t, mid('spark1', 0.52), 0.35, linear));
    } else op(stampErr, 0);
  };
});
