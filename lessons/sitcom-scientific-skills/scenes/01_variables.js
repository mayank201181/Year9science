/* Scene 1: Variables, hypotheses & fair tests.
   IV vs DV compare, Control Variables (never 'amount' -> volume/mass/concentration),
   Showpiece 1: Animated 3-beaker Fair Test Lab (20, 40, 60 °C with locked CVs),
   Control experiments & outdoor field sampling,
   Worked Example 1: HCl + Mg ribbon (+ wire thickness CV check),
   Testable hypothesis, Showpiece 2: CORMS method planner, Worked Example 2: Hazard-Risk-Precaution board. */
scene('variables', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('ms_wong'); d.who('beaker'); d.who('neel'); d.who('helix'); d.who('spark');

  const cIntro = sci9Compare(d.fg,
    { title: 'INDEPENDENT (IV)', body: 'The **ONE** factor you change\nSensible range + **5+ evenly spaced values**\ne.g. **20, 30, 40, 50, 60 °C**', col: SCI9.sky },
    { title: 'DEPENDENT (DV)', body: 'The factor you **measure**\nState **what**, **instrument**, **unit**\ne.g. time (stopwatch, **s**)', col: SCI9.good },
    { w: 710 });

  // Control variables card with crossed-out "amount"
  const cvG = G(d.fg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, cvG);
  T(cvG, 0, -138, 'CONTROL VARIABLES → VALID FAIR TEST', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  T(cvG, 0, -90, 'Keep EVERY other influential factor strictly constant!', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: -290, y: -56, width: 580, height: 64, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, cvG);
  T(cvG, -52, -16, '✗  NEVER write vague', { size: 24, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  T(cvG, 108, -16, '“amount of water”', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const cvStrike = strike(cvG, -2, -24, 218, '#EF4444');
  const cvChips = [
    ['VOLUME (cm³)', -205, SCI9.sky],
    ['MASS (g)', 0, SCI9.emerald],
    ['CONCENTRATION', 205, SCI9.gold],
  ].map(([txt, x, col]) => {
    const ch = chip(cvG, txt, { size: 20, fill: 'rgba(30,41,59,0.96)', stroke: col, sw: 3, color: '#FFFFFF' });
    tr(ch, x, 64);
    return ch;
  });
  T(cvG, 0, 142, 'e.g. 100 cm³ water  ·  5.0 g sugar  ·  1.0 mol/dm³ acid', { size: 21, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Showpiece 1: Animated 3-Beaker Fair Test (20 °C, 40 °C, 60 °C)
  const fairG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.good, 'stroke-width': 4 }, fairG);
  T(fairG, 0, -172, 'ANATOMY OF A FAIR TEST: ONLY TEMPERATURE CHANGES', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const lockBar = chip(fairG, 'LOCKED CONTROLS:  100 cm³ water  ·  5.0 g sugar  ·  NO stirring', { size: 19, fill: '#1E293B', stroke: SCI9.gold, sw: 2.5, color: '#FFE45C' });
  tr(lockBar, 0, -124);
  const bks = [
    [-215, '20 °C', '#38BDF8', 0],
    [0, '40 °C', '#F59E0B', 0.45],
    [215, '60 °C', '#F97316', 0.9],
  ].map(([x, lbl, col, heatLvl]) => {
    const b = G(fairG); tr(b, x, 36);
    const bk = beaker(b, 118, 128, { level: 0.62, liquid: col });
    E('circle', { cx: 0, cy: 44, r: 9, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2 }, b);
    const hw = heatLvl > 0 ? heatWaves(b, { n: heatLvl > 0.6 ? 3 : 2, h: 30, spacing: 18, color: col }) : null;
    if (hw) tr(hw, 0, -70);
    T(b, 0, 96, lbl, { size: 25, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, 124, '100 cm³ · 5.0 g', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { b, bk, hw };
  });
  T(fairG, 0, 194, 'DV: Time to dissolve (stopwatch, s)  →  Valid conclusion!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const cBase = sci9Card(d.fg, '**Control Experiment (Baseline):**\nShows what happens **without** the treatment:\n• Boiled enzyme · Plain water · Drug-trial **placebo**\n**Outdoor Field Studies:** When soil/wind can’t be locked, use **large random samples**!', { w: 690, size: 25, stroke: SCI9.emerald, tab: 'CONTROL BASELINE', tabCol: '#15803D', boldFill: '#56D69B' });

  // Worked Example 1: HCl + Mg ribbon
  const mgSteps = sci9Steps(d.fg, 'WORKED EXAMPLE:  HCl + MAGNESIUM RIBBON', [
    ['IV (Change)', 'Acid **concentration** (0.5–2.0 mol/dm³)'],
    ['DV (Measure)', '**H₂ gas volume** in 60 s (cm³, gas syringe)'],
    ['CV 1 & CV 2', '**25 cm³** acid volume · **3.0 cm** Mg ribbon'],
    ['CV 3 & Check', '**25 °C** start temp · wire thickness = **CV**!'],
  ], { w: 710, stroke: SCI9.sky });

  const cHypo = sci9Card(d.fg, '**Testable Hypothesis = Prediction + Science Reason:**\n“As **water temperature** increases, the **time** for **5.0 g** of sugar to dissolve **decreases**, because particles have more **kinetic energy** and **collide more frequently**.”', { w: 700, size: 26, stroke: SCI9.gold, tab: 'HYPOTHESIS', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Showpiece 2: CORMS Method Planner
  const cormsSteps = sci9Steps(d.fg, 'REPEATABLE METHOD CHECKLIST:  CORMS', [
    ['C · Change', '**Independent variable** + range (**5+ values**)'],
    ['O · Object', 'Same **organism / object** tested each time'],
    ['R · Repeats', 'At least **3 repeats** per value (for a mean)'],
    ['M · Measure', '**Dependent variable** + **instrument** + **unit**'],
    ['S · Same', 'Exact **CV numbers** + kit (**100 cm³** cylinder)'],
  ], { w: 740, stroke: SCI9.gold });

  // Worked Example 2: Hazard -> Risk -> Precaution Board
  const riskG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.rose, 'stroke-width': 4 }, riskG);
  T(riskG, 0, -142, 'RISK ASSESSMENT: HEATING 50 cm³ SULFURIC ACID', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(riskG, 0, -104, '1.0 mol/dm³ sulfuric acid + copper oxide (gently warmed)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const rCols = [
    [-228, 'HAZARD', 'Hot dilute\nsulfuric acid\n(irritant / corrosive)', '#EF4444'],
    [0, 'RISK', 'Splashes could\ndamage eyes or\nburn skin', '#F59E0B'],
    [228, 'PRECAUTION', 'Wear goggles,\nwarm gently, stand\nup, wipe spills', '#22C55E'],
  ].map(([x, title, body, col]) => {
    const g = G(riskG); tr(g, x, 36);
    E('rect', { x: -102, y: -112, width: 204, height: 224, rx: 16, fill: 'rgba(30,41,59,0.94)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -72, title, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, -24, body, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });
    return g;
  });

  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('controls') - 0.05, { set: 'room', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'annoyed' } } })
    .shot(at('sugarfix') - 0.05, { set: 'stage', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('baseline') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('magnesium') - 0.05, { set: 'stage', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('hypo') - 0.05, { set: 'room', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('corms') - 0.05, { set: 'stage', cast: { spark: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('risk') - 0.05, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'neutral' } } });

  d.pop(cIntro, at('intro') + 0.08, end('intro') + 0.2, 760, 380);
  d.pop(cvG, at('controls') + 0.06, end('controls') + 0.2, 760, 380);
  d.pop(fairG, at('sugarfix') + 0.06, end('sugarfix') + 0.2, 760, 385);
  d.pop(cBase, at('baseline') + 0.08, end('baseline') + 0.2, 770, 380);
  d.pop(mgSteps, at('magnesium') + 0.06, end('magnesium') + 0.2, 760, 385);
  d.pop(cHypo, at('hypo') + 0.08, end('hypo') + 0.2, 760, 380);
  d.pop(cormsSteps, at('corms') + 0.06, end('corms') + 0.2, 760, 385);
  d.pop(riskG, at('risk') + 0.06, end('risk') + 0.25, 760, 385);

  return t => {
    d.upd(t);
    cvStrike.set(P(t, mid('controls', 0.34), 0.25, linear));
    cvChips.forEach((c, i) => op(c, P(t, mid('controls', 0.38 + i * 0.10), 0.28, pop)));
    bks.forEach(({ b, hw }, i) => {
      op(b, P(t, mid('sugarfix', 0.08 + i * 0.16), 0.35, pop));
      if (hw) hw.upd(S.reduce ? 0 : t);
    });
    mgSteps.step(P(t, at('magnesium') + 0.15, Math.max(1, (end('magnesium') - at('magnesium')) * 0.65), linear) * 4.6);
    cormsSteps.step(P(t, at('corms') + 0.15, Math.max(1, (end('corms') - at('corms')) * 0.65), linear) * 5.6);
    rCols.forEach((c, i) => op(c, P(t, mid('risk', 0.10 + i * 0.20), 0.32, pop)));
  };
});
