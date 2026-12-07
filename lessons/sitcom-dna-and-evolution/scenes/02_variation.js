/* Scene 2: Inherited vs environmental variation & continuous vs discontinuous graphs.
   Identical twins Maya & Sara -> Interspecific vs Intraspecific ->
   3 Causes (Inherited, Environmental, Combined/Both) -> In-Between Test ->
   SHOWPIECE Animated Dual-Chart Visualizer (Continuous Histogram Bell Curve vs Discontinuous Bar Chart with gaps) ->
   Worked classification on 120 Year 9 students (hand span mm vs ABO blood group). */
scene('variation', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Identical Twins Maya & Sara ('twins') */
  const twinPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, twinPanel);
  T(twinPanel, 0, -180, 'DISCOVERY: IDENTICAL TWINS MAYA & SARA (100% SAME DNA)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const drawTwin = (cx, name, col, traits) => {
    const g = G(twinPanel); tr(g, cx, -12);
    E('rect', { x: -152, y: -136, width: 304, height: 292, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -96, name, { size: 25, weight: 800, anchor: 'middle', fill: col });
    traits.forEach(([txt, tcol], i) => {
      E('rect', { x: -134, y: -74 + i * 54, width: 268, height: 42, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: tcol, 'stroke-width': 2 }, g);
      T(g, 0, -47 + i * 54, txt, { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    });
  };
  drawTwin(-174, 'MAYA (Age 15)', '#38BDF8', [
    ['Blood group O · Brown eyes', '#56D69B'],
    ['3 cm TALLER (Both)', '#F5B731'],
    ['Fluent Mandarin (Beijing)', '#F06A8A'],
    ['Small chin scar (Env.)', '#F06A8A'],
  ]);
  drawTwin(174, 'SARA (Age 15)', '#A78BFA', [
    ['Blood group O · Brown eyes', '#56D69B'],
    ['3 cm shorter (Both)', '#F5B731'],
    ['No Mandarin (Env.)', '#F06A8A'],
    ['No chin scar (Env.)', '#F06A8A'],
  ]);
  T(twinPanel, 0, 188, 'Same DNA proves DNA alone does NOT control every human trait!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 2. Interspecific vs Intraspecific ('vocab') */
  const vocCmp = sci9Compare(d.fg,
    { title: 'INTERSPECIFIC', col: SCI9.sky, body: 'Differences **between different species**.\n\nExample: a tiger vs a shark vs a banana plant.' },
    { title: 'INTRASPECIFIC', col: SCI9.good, body: 'Differences **within the same species**.\n\nExample: heights, blood groups, and scars among Year 9 humans!' },
    { w: 720 }
  );

  /* 3. Three Causes of Variation ('causes' + 'both') */
  const causePanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, causePanel);
  T(causePanel, 0, -180, 'THREE CAUSES OF VARIATION', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = [
    ['INHERITED\n(Genetic only)', '#38BDF8', 'From DNA in gametes:\n• ABO blood group\n• Natural eye colour\n• Attached earlobes\n• Cystic fibrosis', -228],
    ['ENVIRONMENTAL\n(NOT inherited)', '#F06A8A', 'From life / surroundings:\n• Scars & piercings\n• Language & accent\n• Suntan\n• Yellow plant (low light)', 0],
    ['COMBINED\n(Genes + Env.)', '#56D69B', 'DNA + diet / health:\n• Human height\n• Body mass\n• Skin tone & leaf size\n• Athletic fitness', 228],
  ];
  const causeCols = cols.map(([hd, col, body, cx]) => {
    const g = G(causePanel); tr(g, cx, 12);
    E('rect', { x: -106, y: -156, width: 212, height: 326, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -118, hd, { size: 18, weight: 800, anchor: 'middle', fill: col, lh: 23 });
    T(g, -92, -52, body, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB, lh: 26 });
    return g;
  });

  /* 4. The In-Between Test ('inbetween') */
  const ibCard = sci9Card(d.fg, '**THE IN-BETWEEN TEST**\n• Halfway between **161 cm** and **162 cm**? YES (**161.4 cm**) → **CONTINUOUS**!\n• Blood group halfway between **A** and **O**? NO → **DISCONTINUOUS**!', {
    w: 710, size: 26, tab: 'EXAM SHORTCUT', tabCol: '#0284C7', stroke: SCI9.sky, boldFill: '#FFE45C',
  });

  /* 5. SHOWPIECE: Continuous Bell-Curve Histogram vs Discontinuous Bar Chart ('cont' + 'disc') */
  const chartPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, chartPanel);
  T(chartPanel, 0, -182, 'CONTINUOUS (HISTOGRAM)  vs  DISCONTINUOUS (BAR CHART)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left chart: Continuous Histogram
  const contG = G(chartPanel); tr(contG, -172, 14);
  E('rect', { x: -162, y: -164, width: 324, height: 342, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 3 }, contG);
  T(contG, 0, -130, 'CONTINUOUS', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(contG, 0, -104, 'Any value in a range · Many genes + env.', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Axes
  E('line', { x1: -132, y1: 66, x2: 136, y2: 66, stroke: '#E2E8F0', 'stroke-width': 3 }, contG);
  E('line', { x1: -132, y1: 66, x2: -132, y2: -76, stroke: '#E2E8F0', 'stroke-width': 3 }, contG);
  const hHeights = [24, 58, 104, 128, 102, 54, 22];
  const histBars = hHeights.map((bh, i) =>
    E('rect', { x: -118 + i * 34, y: 66, width: 34, height: 0, fill: 'rgba(56,189,248,0.55)', stroke: '#38BDF8', 'stroke-width': 2 }, contG)
  );
  const bellPath = E('path', { d: 'M-112,56 Q-55,34 -18,-48 Q0,-86 18,-48 Q55,34 112,56', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, contG);
  T(contG, 0, 96, 'Height / cm (TOUCHING bars)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(contG, 0, 126, 'Histogram → Bell-shaped', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(contG, 0, 150, 'normal distribution curve', { size: 16.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Right chart: Discontinuous Bar Chart
  const discG = G(chartPanel); tr(discG, 172, 14);
  E('rect', { x: -162, y: -164, width: 324, height: 342, rx: 16, fill: 'rgba(34,197,94,0.08)', stroke: '#56D69B', 'stroke-width': 3 }, discG);
  T(discG, 0, -130, 'DISCONTINUOUS', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(discG, 0, -104, 'Distinct categories · Single gene', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: -132, y1: 66, x2: 136, y2: 66, stroke: '#E2E8F0', 'stroke-width': 3 }, discG);
  E('line', { x1: -132, y1: 66, x2: -132, y2: -76, stroke: '#E2E8F0', 'stroke-width': 3 }, discG);
  const dData = [['A', 102], ['B', 54], ['AB', 28], ['O', 118]];
  const discBars = dData.map(([lbl, bh], i) => {
    const bx = -112 + i * 62;
    const r = E('rect', { x: bx, y: 66, width: 42, height: 0, rx: 4, fill: 'rgba(86,214,155,0.82)', stroke: '#BBF7D0', 'stroke-width': 2 }, discG);
    T(discG, bx + 21, 90, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { r, bh };
  });
  T(discG, 0, 126, 'ABO Blood Group (GAPS!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(discG, 0, 150, 'Bar chart · No intermediates', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 6. Worked Example: 120 Year 9 Students ('classex') */
  const exCmp = sci9Compare(d.fg,
    { title: '(a) Hand Span (mm)', col: SCI9.sky, body: 'Values: 168, 168.5, 169 mm\n• Type: **Continuous**\n• Cause: **Both** (genes + env.)\n• Graph: **Histogram** (touching bars)' },
    { title: '(b) ABO Blood Group', col: SCI9.good, body: 'Categories: A, B, AB, O\n• Type: **Discontinuous**\n• Cause: **Genetic only**\n• Graph: **Bar chart with gaps**' },
    { w: 720 }
  );

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('vocab') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('causes') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('both') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('inbetween') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'smug' } } })
    .shot(at('cont') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('disc') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('classex') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } });

  d.pop(twinPanel, at('twins') + 0.05, end('twins') + 0.2, 780, 385);
  d.pop(vocCmp, at('vocab') + 0.06, end('vocab') + 0.2, 780, 375);
  d.pop(causePanel, at('causes') + 0.05, end('both') + 0.2, 780, 385);
  d.pop(ibCard, at('inbetween') + 0.06, end('inbetween') + 0.2, 785, 375);
  d.pop(chartPanel, at('cont') + 0.05, end('disc') + 0.2, 780, 385);
  d.pop(exCmp, at('classex') + 0.06, end('classex') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    // Highlight 3rd cause column during 'both'
    if (t >= at('causes') && t <= end('both') + 0.3) {
      const onBoth = t >= at('both') - 0.05;
      op(causeCols[0], onBoth ? 0.5 : P(t, mid('causes', 0.05), 0.3, pop));
      op(causeCols[1], onBoth ? 0.5 : P(t, mid('causes', 0.52), 0.3, pop));
      op(causeCols[2], onBoth ? P(t, at('both') + 0.08, 0.35, pop) : 0.25);
    }
    // Animate Dual Charts
    if (t >= at('cont') && t <= end('disc') + 0.3) {
      const onDisc = t >= at('disc') - 0.05;
      op(contG, onDisc ? 0.65 : 1);
      op(discG, onDisc ? 1 : 0.3);
      histBars.forEach((r, i) => {
        const p = P(t, mid('cont', 0.12 + i * 0.07), 0.4, easeOut);
        const h = hHeights[i] * p;
        attr(r, 'y', 66 - h); attr(r, 'height', h);
      });
      attr(bellPath, 'stroke-dashoffset', (1 - P(t, mid('cont', 0.6), 0.65, ease)).toFixed(4));
      discBars.forEach(({ r, bh }, i) => {
        const p = onDisc ? P(t, mid('disc', 0.14 + i * 0.12), 0.4, easeOut) : 0;
        const h = bh * p;
        attr(r, 'y', 66 - h); attr(r, 'height', h);
      });
    }
  };
});
