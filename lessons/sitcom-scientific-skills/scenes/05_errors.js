/* Scene 5: Errors, resolution & upgrades.
   Systematic error card (one direction, zero error / parallax, hurts accuracy, repeats DON'T fix),
   Random error card (unpredictable scatter above/below, reaction time / eye / draughts, repeats + mean help),
   Showpiece 1a: Positive zero error on newton meter (+0.4 N -> 6.2 - 0.4 = 5.8 N + F1 calibration note),
   Showpiece 1b: Negative zero error on balance (-0.3 g -> 42.5 - (-0.3) = 42.8 g),
   Resolution zoomed scale (50 cm³ cylinder 10 ÷ 10 = 1 cm³, 0.1 °C vs 1 °C thermometer, 1 mm ruler),
   Stopwatch resolution vs ±0.2 s reaction time (time 10 swings ÷ 10 / light gates),
   Showpiece 2: Concrete Apparatus Upgrade Matrix (never write "be more careful!"). */
scene('errors', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('ms_wong'); d.who('spark'); d.who('beaker'); d.who('neel'); d.who('helix');

  const cSys = sci9Card(d.fg, '**Systematic Error:**\nShifts EVERY reading in **one consistent direction**\n• Examples: **zero error** (un-tared balance) · angled **parallax error**\n• Cuts **accuracy** — repeats will **NEVER** fix it!\n• Fix: Press **TARE / ZERO**, recalibrate, or subtract the offset.', { w: 700, size: 25, stroke: SCI9.bad, tab: 'SYSTEMATIC ERROR', tabCol: '#B91C1C', boldFill: '#FFE45C' });

  const cRand = sci9Card(d.fg, '**Random Error:**\nUnpredictable scatter **above & below** the true value\n• Examples: stopwatch reaction time · eye-judging cloudy cross · draughts\n• Cuts **precision** (widens spread / range)\n• Fix: **More repeats + mean** (wobbles cancel!) or automated sensors!', { w: 700, size: 25, stroke: SCI9.sky, tab: 'RANDOM ERROR', tabCol: '#0284C7', boldFill: '#56D69B' });

  // Showpiece 1a: Positive Zero Error (+0.4 N on Newton Meter -> 5.8 N)
  const z1G = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, z1G);
  T(z1G, 0, -150, 'TRUE VALUE  =  MEASURED READING  −  ZERO ERROR', { size: 21, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Stylized Newton meter on left
  E('rect', { x: -310, y: -116, width: 112, height: 204, rx: 14, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, z1G);
  for (let i = 0; i <= 6; i++) {
    const yy = -88 + i * 25;
    E('line', { x1: -288, y1: yy, x2: -264, y2: yy, stroke: '#E2E8F0', 'stroke-width': 2.5 }, z1G);
    T(z1G, -252, yy + 6, `${i} N`, { size: 16, weight: 700, fill: '#CBD5E1' });
  }
  const nmPtr = E('polygon', { points: '-296,-78 -282,-84 -282,-72', fill: '#EF4444' }, z1G);
  T(z1G, -254, 118, 'Empty: +0.4 N', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Right calculation card
  E('rect', { x: -168, y: -112, width: 484, height: 220, rx: 16, fill: 'rgba(30,41,59,0.94)', stroke: '#56D69B', 'stroke-width': 2.5 }, z1G);
  T(z1G, 74, -72, 'Positive Zero Error (+0.4 N)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(z1G, 74, -30, 'Meter reads 6.2 N with stone hanging', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(z1G, 74, 16, 'True weight = 6.2 − 0.4', { size: 24, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  const z1Ans = T(z1G, 74, 74, '=  5.8 N', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(z1G, 0, 162, 'F1 wind tunnels zero pressure sensors before every run!', { size: 19, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Showpiece 1b: Negative Zero Error (-0.3 g on Balance -> 42.8 g)
  const z2G = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.violet, 'stroke-width': 4 }, z2G);
  T(z2G, 0, -150, 'WATCH NEGATIVE ZERO ERRORS!  (− AND − MAKES +)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Digital balance box left
  E('rect', { x: -312, y: -62, width: 214, height: 126, rx: 14, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, z2G);
  E('rect', { x: -292, y: -78, width: 174, height: 16, rx: 4, fill: '#CBD5E1' }, z2G);
  E('rect', { x: -282, y: -34, width: 154, height: 52, rx: 8, fill: '#0F172A', stroke: '#A78BFA', 'stroke-width': 2.5 }, z2G);
  T(z2G, -205, 2, '−0.3 g', { size: 30, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(z2G, -205, 44, 'EMPTY PAN', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right calculation
  T(z2G, 118, -80, 'Loaded display:  42.5 g', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(z2G, 118, -32, 'True mass = 42.5 − (−0.3)', { size: 24, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const z2Plus = T(z2G, 118, 22, '=  42.5 + 0.3', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const z2Ans = T(z2G, 118, 88, '=  42.8 g', { size: 46, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(z2G, 0, 156, 'Balance started 0.3 g too LOW → add 0.3 g back!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Resolution zoomed cylinder scale
  const resG = G(d.fg);
  E('rect', { x: -360, y: -200, width: 720, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, resG);
  T(resG, 0, -156, 'RESOLUTION  =  SMALLEST SCALE DIVISION', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Zoomed measuring cylinder ticks on left (10 cm³ to 20 cm³ with 10 subdivisions)
  E('rect', { x: -332, y: -116, width: 102, height: 242, rx: 10, fill: 'rgba(56,189,248,0.12)', stroke: '#CFE7F5', 'stroke-width': 3 }, resG);
  for (let i = 0; i <= 10; i++) {
    const yy = 96 - i * 18;
    const major = i === 0 || i === 10 || i === 5;
    E('line', { x1: -332, y1: yy, x2: major ? -286 : -304, y2: yy, stroke: major ? '#FFE45C' : '#CBD5E1', 'stroke-width': major ? 3 : 2 }, resG);
  }
  T(resG, -278, 102, '10', { size: 18, weight: 800, fill: '#FFE45C' });
  T(resG, -278, -78, '20', { size: 18, weight: 800, fill: '#FFE45C' });
  T(resG, -281, 154, '50 cm³ cyl.', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Formula + examples right
  const resSteps = sci9Steps(resG, 'Resolution = Interval ÷ Divisions', [
    ['Cylinder', '10 cm³ ÷ 10 = **1 cm³**'],
    ['Thermo.', 'Digital **0.1 °C** > Alcohol **1 °C**'],
    ['Ruler', '10 mm ÷ 10 = **1 mm**'],
  ], { w: 540, stroke: SCI9.accent });
  tr(resSteps, 76, 8, 0.94);

  // Stopwatch vs Reaction Time card
  const pendG = sci9Card(d.fg, '**High Resolution ≠ High Accuracy!**\n• Stopwatch resolution: **0.01 s**\n• Human reaction-time random error: **± 0.2 s**!\n• **Fix:** Time **10 pendulum swings ÷ 10** (cuts reaction error **10×**!) or use Olympic **light gates**!', { w: 700, size: 25, stroke: SCI9.gold, tab: 'REACTION-TIME TRAP', tabCol: '#B45309', boldFill: '#56D69B' });

  // Showpiece 2: Concrete Apparatus Upgrade Matrix
  const upG = G(d.fg);
  E('rect', { x: -360, y: -215, width: 720, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, upG);
  T(upG, 0, -172, 'CONCRETE UPGRADES  (NEVER WRITE “BE MORE CAREFUL!”)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const upRows = [
    ['Measuring cylinder', 'Gas syringe', 'Higher resolution · stops gas dissolving'],
    ['Glass thermometer', 'Digital probe / logger', 'Higher resolution · no parallax error'],
    ['Bunsen burner', 'Water bath', 'Maintains steady controlled temperature'],
    ['Stopwatch / by eye', 'Light gate / colorimeter', 'Removes reaction time & eye judgment'],
  ].map(([oldK, newK, why], i) => {
    const r = G(upG); tr(r, 0, -108 + i * 82);
    E('rect', { x: -336, y: -30, width: 672, height: 66, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: SCI9.emerald, 'stroke-width': 2 }, r);
    T(r, -320, -2, `✗ ${oldK}`, { size: 17, weight: 700, fill: '#FCA5A5', font: FB });
    T(r, -320, 22, `✓ ${newK}`, { size: 19, weight: 800, fill: '#56D69B' });
    T(r, 320, 10, why, { size: 17, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
    return r;
  });

  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('random') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('zero1') - 0.05, { set: 'stage', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('zero2') - 0.05, { set: 'room', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('res') - 0.05, { set: 'stage', cast: { spark: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('pendulum') - 0.05, { conf: 'ms_wong', cast: { ms_wong: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('upgrades') - 0.05, { set: 'stage', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(cSys, at('compare') + 0.08, end('compare') + 0.2, 760, 380);
  d.pop(cRand, at('random') + 0.08, end('random') + 0.2, 770, 380);
  d.pop(z1G, at('zero1') + 0.06, end('zero1') + 0.2, 760, 385);
  d.pop(z2G, at('zero2') + 0.06, end('zero2') + 0.2, 760, 385);
  d.pop(resG, at('res') + 0.06, end('res') + 0.2, 760, 385);
  d.pop(pendG, at('pendulum') + 0.08, end('pendulum') + 0.2, 770, 380);
  d.pop(upG, at('upgrades') + 0.06, end('upgrades') + 0.25, 760, 385);

  return t => {
    d.upd(t);
    const pNm = P(t, mid('zero1', 0.24), 0.55, easeOut);
    tr(nmPtr, 0, lerp(0, 145, pNm));
    op(z1Ans, P(t, mid('zero1', 0.56), 0.35, pop));
    op(z2Plus, P(t, mid('zero2', 0.44), 0.3, pop));
    op(z2Ans, P(t, mid('zero2', 0.68), 0.35, pop));
    resSteps.step(P(t, at('res') + 0.15, Math.max(1, (end('res') - at('res')) * 0.65), linear) * 3.6);
    upRows.forEach((r, i) => op(r, P(t, mid('upgrades', 0.08 + i * 0.16), 0.3, pop)));
  };
});
