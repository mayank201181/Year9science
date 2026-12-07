/* Scene 0: Cold open (no card). Lab S2 Monday morning:
   Disaster 1: Neel's 4-variable sugar fiasco (60 °C 100 cm³ icing sugar stirred vs 20 °C 250 cm³ cube unstirred),
   Disaster 2: Marble-chip table with circled 51.8 s outlier averaged into 38.75 s and 's' in every cell,
   Disaster 3: Un-tared balance at +2.5 g giving 52.5, 52.4, 52.6 g for a 50.0 g brass mass,
   Ms Wong's Universal Practical Toolkit hub, and the BEAKER BREAKERS Episode 1 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(15,23,42,0.94)', stroke: o.stroke || SCI9.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.add('title', sci9Title(d.bg, 'Episode 1: The Four-Variable Fiasco'), (t, g) => g.set(clamp((t - at('title')) / 1.4)));

  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  const loc = pill('Lab S2 · Year 9 Science Lab', { stroke: SCI9.accent });

  // Disaster 1: Two wildly mismatched sugar beakers
  const sugG = G(d.fg);
  E('rect', { x: -290, y: -155, width: 580, height: 310, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, sugG);
  T(sugG, 0, -112, 'DISASTER 1: NEEL’S “FAIR” SUGAR TEST', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const bkHot = beaker(sugG, 104, 118, { level: 0.42, liquid: '#FB923C' }); tr(bkHot, -145, -4);
  const hotWaves = heatWaves(sugG, { n: 3, h: 36, spacing: 18, color: '#FDBA74' }); tr(hotWaves, -145, -62);
  // Stirring rod oscillating inside hot beaker
  const rod = E('line', { x1: -165, y1: -82, x2: -125, y2: 38, stroke: '#E2E8F0', 'stroke-width': 5, 'stroke-linecap': 'round' }, sugG);
  T(sugG, -145, 86, '60 °C · 100 cm³', { size: 20, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(sugG, -145, 114, 'Icing sugar + STIR', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(sugG, 0, 0, 'vs', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bkCold = beaker(sugG, 104, 118, { level: 0.85, liquid: '#38BDF8' }); tr(bkCold, 145, -4);
  E('rect', { x: 133, y: 24, width: 24, height: 24, rx: 3, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2 }, sugG);
  T(sugG, 145, 86, '20 °C · 250 cm³', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(sugG, 145, 114, 'Sugar cube · NO stir', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Beaker's 4-variables-changed checklist + UNFAIR stamp
  const fourG = G(d.fg);
  E('rect', { x: -330, y: -185, width: 660, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.bad, 'stroke-width': 4 }, fourG);
  T(fourG, 0, -138, 'FOUR VARIABLES CHANGED AT ONCE!', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const fourItems = [
    ['1. Temperature', '60 °C  vs  20 °C'],
    ['2. Surface area', 'Icing sugar  vs  sugar cube'],
    ['3. Water volume', '100 cm³  vs  250 cm³'],
    ['4. Stirring', 'Rapid stir  vs  no stirring'],
  ].map(([k, v], i) => {
    const r = G(fourG); tr(r, 0, -76 + i * 62);
    E('rect', { x: -302, y: -22, width: 604, height: 48, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 2 }, r);
    T(r, -282, 9, k, { size: 21, weight: 800, fill: '#FFE45C' });
    T(r, 282, 9, v, { size: 20, weight: 700, anchor: 'end', fill: '#FFFFFF', font: FB });
    return r;
  });
  const unfairStamp = sci9Stamp(d.fg, 'UNFAIR TEST!', '#EF4444');

  // Disaster 2: Neel's marble-chip table card
  const tabG = G(d.fg);
  E('rect', { x: -290, y: -145, width: 580, height: 290, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.rose, 'stroke-width': 4 }, tabG);
  T(tabG, 0, -104, 'DISASTER 2: MARBLE-CHIP TABLE', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const cols = ['T1', 'T2', 'T3', 'T4', 'Mean'];
  const vals = ['34.2 s', '34.6 s', '51.8 s', '34.4 s', '38.75 s'];
  cols.forEach((c, i) => {
    const x = -220 + i * 110;
    E('rect', { x: x - 50, y: -74, width: 100, height: 42, rx: 6, fill: 'rgba(45,212,191,0.18)', stroke: SCI9.accent, 'stroke-width': 1.5 }, tabG);
    T(tabG, x, -46, c, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('rect', { x: x - 50, y: -28, width: 100, height: 54, rx: 6, fill: 'rgba(30,41,59,0.9)', stroke: i === 2 || i === 4 ? '#EF4444' : '#475569', 'stroke-width': 2 }, tabG);
    T(tabG, x, 8, vals[i], { size: 21, weight: 800, anchor: 'middle', fill: i === 2 ? '#FCA5A5' : '#FFFFFF' });
  });
  const badCirc = E('ellipse', { cx: 0, cy: -1, rx: 46, ry: 23, fill: 'none', stroke: '#EF4444', 'stroke-width': 4 }, tabG);
  T(tabG, 0, 72, '✗ Units in every cell   ✗ Outlier averaged in!', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(tabG, 0, 108, '✗ Jumped from 1 d.p. to 2 d.p. (38.75)!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const cHelix1 = sci9Card(d.fg, '**Helix’s Table Rules:**\n• Circle & **exclude** outlier **51.8 s**\n• Units go **ONLY** in column headers (**Time / s**)\n• Keep **1 d.p.** to match the raw stopwatch!', { w: 640, size: 27, stroke: SCI9.emerald, tab: 'DATA RESCUE', tabCol: '#15803D', boldFill: '#56D69B' });

  // Disaster 3: Un-tared digital balance (+2.5 g)
  const balG = G(d.fg);
  E('rect', { x: -340, y: -185, width: 680, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, balG);
  T(balG, 0, -140, 'DISASTER 3: THE UN-TARED BALANCE', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Balance graphic left
  E('rect', { x: -290, y: -32, width: 220, height: 112, rx: 14, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, balG);
  E('rect', { x: -272, y: -48, width: 184, height: 16, rx: 4, fill: '#CBD5E1', stroke: '#475569', 'stroke-width': 2 }, balG);
  E('rect', { x: -255, y: -8, width: 150, height: 48, rx: 8, fill: '#0F172A', stroke: '#EF4444', 'stroke-width': 2.5 }, balG);
  T(balG, -180, 26, '+2.5 g', { size: 30, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(balG, -180, 66, 'EMPTY PAN!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right breakdown
  T(balG, 118, -68, 'True brass mass: 50.0 g', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(balG, 118, -24, 'Neel’s trials:', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(balG, 118, 16, '52.5 g  ·  52.4 g  ·  52.6 g', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(balG, 118, 62, 'All shifted +2.5 g too high!', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const repeatWarn = chip(balG, '20 more repeats will NOT fix a zero error!', { size: 21, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(repeatWarn, 0, 134);

  // Ms Wong unifying hub: Universal Practical Toolkit
  const hubG = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, hubG);
  T(hubG, 0, -124, 'BIOLOGY · CHEMISTRY · PHYSICS', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const core = chip(hubG, 'UNIVERSAL PRACTICAL TOOLKIT', { size: 25, fill: '#0F766E', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(core, 0, 8);
  const nodes = [
    ['Fair Tests & CORMS', -182, -62, SCI9.emerald],
    ['2D Diagrams & Tables', 182, -62, SCI9.sky],
    ['Best-Fit Graphs & PEE', -182, 92, SCI9.gold],
    ['Errors & Upgrades', 182, 92, SCI9.violet],
  ].map(([txt, x, y, col]) => {
    const ch = chip(hubG, txt, { size: 20, fill: 'rgba(30,41,59,0.95)', stroke: col, sw: 3, color: '#FFFFFF' });
    tr(ch, x, y);
    return ch;
  });

  d.shot(0, { set: 'room', cam: [1, 1.04, 600, 350] })
    .shot(at('neel1') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 495, s: 0.92, mood: 'smug' }, beaker: { x: 1005, y: 475, s: 0.9, mood: 'shock' } } })
    .shot(at('beaker1') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.0, mood: 'annoyed', sweat: 0.7 } } })
    .shot(at('neel2') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 495, s: 0.92, mood: 'happy' }, helix: { x: 1005, y: 475, s: 0.9, mood: 'shock' } } })
    .shot(at('helix1') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('spark1') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.0, mood: 'shock', sweat: 0.8 } } })
    .shot(at('wong1') - 0.05, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      neel: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      ms_wong: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      helix: { x: 600, y: 635, s: 0.43, mood: 'happy' },
      beaker: { x: 800, y: 635, s: 0.43, mood: 'happy' },
      spark: { x: 1000, y: 635, s: 0.43, mood: 'happy' },
    } });

  d.lower('neel', at('neel1') + 0.1, 2.7);
  d.lower('beaker', at('beaker1') + 0.1, 2.6);
  d.lower('helix', at('helix1') + 0.1, 2.6);
  d.lower('spark', at('spark1') + 0.1, 2.6);
  d.lower('ms_wong', at('wong1') + 0.1, 2.8);
  d.shake(at('beaker1') + 0.06, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(sugG, at('neel1') + 0.06, end('neel1') + 0.2, 600, 275);
  d.pop(fourG, at('beaker1') + 0.06, end('beaker1') + 0.2, 770, 360);
  d.pop(tabG, at('neel2') + 0.06, end('neel2') + 0.2, 600, 275);
  d.pop(cHelix1, at('helix1') + 0.08, end('helix1') + 0.2, 770, 370);
  d.pop(balG, at('spark1') + 0.06, end('spark1') + 0.2, 770, 375);
  d.pop(hubG, at('wong1') + 0.06, end('wong1') + 0.25, 760, 385);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    hotWaves.upd(S.reduce ? 0 : t);
    const stirX = S.reduce ? 0 : Math.sin(t * 14) * 14;
    attr(rod, 'x1', -165 + stirX); attr(rod, 'x2', -125 - stirX * 0.5);
    fourItems.forEach((r, i) => op(r, P(t, mid('beaker1', 0.1 + i * 0.18), 0.28, pop)));
    const st = win(t, mid('beaker1', 0.65), end('beaker1') + 0.18, 0.15);
    op(unfairStamp, st);
    if (st > 0) { tr(unfairStamp, 770, 560); unfairStamp.set(P(t, mid('beaker1', 0.65), 0.35, linear)); }
    op(badCirc, P(t, mid('neel2', 0.45), 0.3, pop));
    op(repeatWarn, P(t, mid('spark1', 0.62), 0.35, pop));
    nodes.forEach((n, i) => op(n, P(t, at('wong1') + 0.2 + i * 0.22, 0.35, pop)));
  };
});
