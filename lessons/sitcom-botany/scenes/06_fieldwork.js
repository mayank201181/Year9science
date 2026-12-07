/* Scene 6: Ecological Fieldwork — Abiotic vs Biotic, Random Quadrats & Belt Transects.
   Abiotic vs Biotic factors compare;
   Random quadrat (x, y) grid with random number generator vs crossed-out thrown quadrat (BIAS);
   10+ quadrats & 10x10 gridded quadrat percentage cover for moss/grass;
   Showpiece 1: 1 m x 1 m square tiled into FOUR 0.5 m x 0.5 m = 0.25 m^2 quadrats + Population Formula;
   Worked Example: Gippsland 20 m x 15 m clearing (300 m^2), 10 random 0.25 m^2 quadrats, 35 ferns -> 4200 ferns;
   Showpiece 2: Animated Shade-to-Sun Belt Transect (0 m, 4 m, 8 m, 12 m) + Light/Clover up vs Ferns down graph;
   Worked Example: Singapore Mimosa pudica 10 m belt transect + light meter. */
scene('fieldwork', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('ms_wong'); d.who('spark'); d.who('helix'); d.who('beaker'); d.who('neel');

  // 1. Abiotic vs Biotic compare
  const abCmp = sci9Compare(d.fg,
    { title: 'ABIOTIC (NON-LIVING)', body: '• **Light intensity**\n• **Temperature**\n• **Soil moisture**\n• **Soil pH**\n• **Wind speed**', col: SCI9.sky },
    { title: 'BIOTIC (LIVING)', body: '• **Grazing animals**\n• **Competition** (taller plants)\n• **Pests & pathogens**\n(Living organisms shaping\nwhere plants survive!)', col: SCI9.good },
    { w: 720 });

  // 2. Random Quadrat Method: (x, y) tape grid + RNG vs NO blind throwing
  const rndG = G(d.fg);
  E('rect', { x: -358, y: -205, width: 716, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, rndG);
  T(rndG, 0, -162, 'RANDOM SAMPLING: ESTIMATE TOTAL POPULATION', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Grid meadow left
  E('rect', { x: -316, y: -120, width: 320, height: 240, rx: 10, fill: '#14532D', stroke: '#4ADE80', 'stroke-width': 2.5 }, rndG);
  // Tape measures along bottom & left edges
  E('line', { x1: -316, y1: 120, x2: 4, y2: 120, stroke: '#FACC15', 'stroke-width': 6 }, rndG);
  E('line', { x1: -316, y1: -120, x2: -316, y2: 120, stroke: '#FACC15', 'stroke-width': 6 }, rndG);
  T(rndG, -156, 148, 'Tape measure X (0–20 m)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const yTape = T(rndG, -334, 0, 'Tape Y', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  yTape.setAttribute('transform', 'rotate(-90 -334 0)');
  // 10 deterministic random quadrat positions lighting up
  const qCoords = [[-280, -88], [-210, -40], [-110, -96], [-48, -30], [-265, 36], [-185, 62], [-96, 12], [-42, 68], [-152, -74], [-228, 12]];
  const qBoxes = qCoords.map(([x, y]) => E('rect', { x, y, width: 24, height: 24, fill: 'rgba(250,204,21,0.28)', stroke: '#FACC15', 'stroke-width': 2.5 }, rndG));
  // Rules right
  E('rect', { x: 24, y: -120, width: 308, height: 240, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: SCI9.accent, 'stroke-width': 2.5 }, rndG);
  T(rndG, 44, -84, '1. Lay **two tape measures**\n   at right angles (x, y grid)\n2. Pick coords with a **random**\n   **number generator**\n3. **NEVER throw blindly!**\n   Throwing causes **human bias**!', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 29 });
  T(rndG, 0, 180, 'Unbiased mean across a UNIFORM habitat!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. 10+ Quadrats & 10x10 Gridded Quadrat Percentage Cover
  const covG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, covG);
  T(covG, 0, -150, '10+ QUADRATS & PERCENTAGE COVER', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // 10x10 gridded quadrat left (200x200 px)
  const gx0 = -296, gy0 = -102, cell = 20;
  E('rect', { x: gx0, y: gy0, width: 200, height: 200, fill: '#0F291E', stroke: '#FACC15', 'stroke-width': 4 }, covG);
  const mossMask = [
    1,1,1,1,0,0,0,0,0,0,
    1,1,1,1,1,0,0,0,0,0,
    1,1,1,1,1,1,0,0,0,0,
    0,1,1,1,1,1,0,0,0,0,
    0,0,1,1,1,0,0,0,0,0,
    0,0,0,0,0,0,1,1,0,0,
    0,0,0,0,0,1,1,1,1,0,
    0,0,0,0,0,1,1,1,1,0,
    0,0,0,0,0,0,1,1,0,0,
    0,0,0,0,0,0,0,0,0,0,
  ]; // 37 shaded squares = 37% cover
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      if (mossMask[r * 10 + c]) E('rect', { x: gx0 + c * cell + 1, y: gy0 + r * cell + 1, width: cell - 2, height: cell - 2, fill: 'rgba(34,197,94,0.68)' }, covG);
      E('rect', { x: gx0 + c * cell, y: gy0 + r * cell, width: cell, height: cell, fill: 'none', stroke: 'rgba(250,204,21,0.45)', 'stroke-width': 1 }, covG);
    }
  }
  T(covG, -196, 134, '10 × 10 grid → 37% moss cover', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // Right text card
  E('rect', { x: -46, y: -102, width: 372, height: 212, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: SCI9.sky, 'stroke-width': 2.5 }, covG);
  T(covG, -24, -64, '• Sample at least **10 quadrats**\n  for a **reliable mean**.\n• **Count individuals** (e.g. ferns).\n• For dense mats (**moss / grass**),\n  count shaded squares out of 100\n  for **percentage cover**!', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 29 });

  // 4. Showpiece 1: 0.5 m x 0.5 m = 0.25 m^2 Area Zoom + Formula
  const areaG = G(d.fg);
  E('rect', { x: -358, y: -210, width: 716, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, areaG);
  T(areaG, 0, -166, 'THE QUADRAT AREA TRAP: 0.5 m × 0.5 m = 0.25 m²!', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // 1 m x 1 m square tiled into 4 exact 0.25 m^2 sub-squares
  const sx0 = -286, sy0 = -114, sw = 200;
  E('rect', { x: sx0, y: sy0, width: sw, height: sw, fill: 'rgba(56,189,248,0.1)', stroke: '#E2E8F0', 'stroke-width': 3.5 }, areaG);
  const subQs = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([c, r], idx) => {
    const g = G(areaG);
    E('rect', { x: sx0 + c * 100, y: sy0 + r * 100, width: 100, height: 100, fill: idx === 0 ? 'rgba(250,204,21,0.34)' : 'rgba(34,197,94,0.16)', stroke: '#FACC15', 'stroke-width': 2.5 }, g);
    T(g, sx0 + c * 100 + 50, sy0 + r * 100 + 56, '0.25 m²', { size: 19, weight: 800, anchor: 'middle', fill: idx === 0 ? '#FFE45C' : '#86EFAC' });
    return g;
  });
  T(areaG, sx0 + 100, -124, '1.0 m', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(areaG, sx0 - 30, sy0 + 105, '1.0 m', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(areaG, sx0 + 100, 114, 'FOUR 0.25 m² quadrats in 1 m²!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // Right formula box
  E('rect', { x: -34, y: -116, width: 368, height: 234, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: SCI9.gold, 'stroke-width': 3 }, areaG);
  T(areaG, 150, -82, 'POPULATION FORMULA', { size: 20, weight: 800, anchor: 'middle', fill: SCI9.gold });
  T(areaG, 150, -38, '0.5 m × 0.5 m = 0.25 m²', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(areaG, 150, -4, '✗ NOT 0.5 m²!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(areaG, 150, 38, 'Estimated Population =\nmean per quadrat ×\n(total area ÷ quadrat area)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });
  const formPill = chip(areaG, 'Always compute ONE quadrat’s area FIRST!', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(formPill, 0, 166);

  // 5. Worked Example: Gippsland 20 m x 15 m Bracken Ferns (4200 ferns!)
  const fernSteps = sci9Steps(d.fg, 'WORKED EXAMPLE: GIPPSLAND BRACKEN FERNS', [
    ['1. Mean', '**35** ferns across **10** quadrats → **35 ÷ 10 = 3.5**'],
    ['2. Quadrat', '**0.5 m × 0.5 m = 0.25 m²** per quadrat'],
    ['3. Clearing', '**20 m × 15 m = 300 m²** total habitat area'],
    ['4. Count', '**300 ÷ 0.25 = 1200** quadrats fit in clearing'],
    ['5. Total', '**3.5 × 1200 = 4200 bracken ferns**!'],
  ], { w: 720, stroke: SCI9.emerald });

  // 6. Showpiece 2: Animated Shade-to-Sun Belt Transect
  const tranG = G(d.fg);
  E('rect', { x: -360, y: -215, width: 720, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, tranG);
  T(tranG, 0, -172, 'SYSTEMATIC SAMPLING: BELT TRANSECT ACROSS A GRADIENT', { size: 20, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Canopy tree on left, Sun on right
  E('rect', { x: -292, y: -82, width: 22, height: 84, fill: '#78350F' }, tranG);
  E('circle', { cx: -281, cy: -102, r: 46, fill: '#15803D', stroke: '#4ADE80', 'stroke-width': 2.5 }, tranG);
  T(tranG, -281, -98, 'SHADE', { size: 16, weight: 800, anchor: 'middle', fill: '#DCFCE7' });
  const trSun = sun(tranG, 24); tr(trSun, 268, -110);
  T(tranG, 268, -62, 'BRIGHT SUN', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Ground tape measure with 4 regular quadrats (0 m, 4 m, 8 m, 12 m)
  E('line', { x1: -308, y1: 2, x2: 308, y2: 2, stroke: '#FACC15', 'stroke-width': 5 }, tranG);
  const trQs = [[-260, '0 m'], [-86, '4 m'], [88, '8 m'], [262, '12 m']].map(([x, lbl]) => {
    const g = G(tranG);
    E('rect', { x: x - 22, y: -14, width: 44, height: 32, rx: 4, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 2.5 }, g);
    T(g, x, 40, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    return g;
  });
  // Synchronized gradient graph below tape
  E('rect', { x: -312, y: 58, width: 624, height: 130, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: '#475569', 'stroke-width': 2 }, tranG);
  const lnClover = E('path', { d: 'M-268,168 L-86,142 L88,108 L266,82', fill: 'none', stroke: '#FACC15', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, tranG);
  const lnFern = E('path', { d: 'M-268,86 L-86,106 L88,140 L266,168', fill: 'none', stroke: '#4ADE80', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, tranG);
  T(tranG, 290, 86, 'Light ↑ & Clover ↑', { size: 17, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(tranG, 290, 174, 'Shade Ferns ↓', { size: 17, weight: 800, anchor: 'end', fill: '#4ADE80' });

  // 7. Worked Example: Singapore Mimosa pudica Belt Transect
  const mimSteps = sci9Steps(d.fg, 'SINGAPORE EXAMPLE: MIMOSA PUDICA GRADIENT', [
    ['Pattern', '**Sunny walkway** → fades under **rain-tree** (10 m)'],
    ['Method', 'Clear gradient → choose a **BELT TRANSECT**!'],
    ['Tape', 'Lay **10 m tape**; place quadrat every **1–2 m**'],
    ['Record', '**Mimosa** % cover + **light intensity** (light meter)'],
  ], { w: 720, stroke: SCI9.gold });

  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('random') - 0.05, { set: 'stage', cast: { spark: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('cover') - 0.05, { set: 'stage', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('area') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('ferns') - 0.05, { set: 'stage', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('transect') - 0.05, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('mimosa') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.0, mood: 'happy' } } });

  d.pop(abCmp, at('factors') + 0.06, end('factors') + 0.2, 760, 380);
  d.pop(rndG, at('random') + 0.06, end('random') + 0.2, 765, 385);
  d.pop(covG, at('cover') + 0.06, end('cover') + 0.2, 760, 385);
  d.pop(areaG, at('area') + 0.06, end('area') + 0.2, 770, 385);
  d.pop(fernSteps, at('ferns') + 0.06, end('ferns') + 0.2, 760, 385);
  d.pop(tranG, at('transect') + 0.06, end('transect') + 0.2, 765, 385);
  d.pop(mimSteps, at('mimosa') + 0.06, end('mimosa') + 0.25, 770, 385);

  return t => {
    d.upd(t);
    qBoxes.forEach((b, i) => op(b, P(t, mid('random', 0.14 + i * 0.05), 0.25, pop)));
    subQs.forEach((q, i) => op(q, P(t, mid('area', 0.08 + i * 0.12), 0.28, pop)));
    fernSteps.step(P(t, at('ferns') + 0.12, Math.max(1, (end('ferns') - at('ferns')) * 0.78), linear) * 5.6);
    trSun.upd(S.reduce ? 0 : t);
    trQs.forEach((q, i) => op(q, P(t, mid('transect', 0.14 + i * 0.12), 0.28, pop)));
    const pTr = P(t, mid('transect', 0.45), 1.4, ease);
    attr(lnClover, 'stroke-dashoffset', 1 - pTr);
    attr(lnFern, 'stroke-dashoffset', 1 - pTr);
    mimSteps.step(P(t, at('mimosa') + 0.12, Math.max(1, (end('mimosa') - at('mimosa')) * 0.72), linear) * 4.6);
  };
});
