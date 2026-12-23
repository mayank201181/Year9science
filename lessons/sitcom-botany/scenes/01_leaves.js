/* Scene 1: Organs, leaf layers & specialised plant cells.
   4 plant organs grid; Showpiece: Animated Leaf Cross-Section (top-to-bottom W-U-P-S-L with sun rays,
   palisade chloroplasts, diffusing CO2/O2 in spongy air spaces, xylem/phloem bundle);
   Turgid vs Flaccid guard cells animation; Neel's root-hair misconception -> Root Hair Cell cutaway;
   Worked Example: Tanglin hibiscus stomatal density (38, 42, 40 in 0.25 mm^2 -> 160 stomata/mm^2);
   Structure -> Function exam rule card. */
scene('leaves', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('neel'); d.who('spark');

  // 1. Four main plant organs card
  const orgG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, orgG);
  T(orgG, 0, -150, 'FOUR MAIN PLANT ORGANS', { size: 25, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const orgs = [
    [-168, -48, 'LEAVES', 'Broad (max sunlight) & thin\n(short gas diffusion path)', SCI9.emerald],
    [168, -48, 'STEMS', 'Support leaves & flowers;\ncontain xylem & phloem', SCI9.sky],
    [-168, 92, 'ROOTS', 'Anchor plant; absorb water\n& dissolved mineral ions', '#FB923C'],
    [168, 92, 'FLOWERS', 'Reproductive organs making\ngametes, seeds & fruits', SCI9.rose],
  ].map(([x, y, title, body, col]) => {
    const g = G(orgG); tr(g, x, y);
    E('rect', { x: -156, y: -58, width: 312, height: 118, rx: 16, fill: 'rgba(30,41,59,0.94)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -24, title, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 10, body, { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 25 });
    return g;
  });

  // 2. Showpiece: Animated Leaf Cross-Section (used across topmid & lowmid)
  const leafG = G(d.fg);
  E('rect', { x: -365, y: -230, width: 730, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, leafG);
  T(leafG, 0, -190, 'LEAF CROSS-SECTION (TOP TO BOTTOM)', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const mnem = chip(leafG, 'Wet Umbrellas Protect Sunny Leaves', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFE45C' });
  tr(mnem, 0, -150);

  // Sun rays hitting upper leaf
  const raysG = G(leafG);
  [-260, -190, -120, -50].forEach(rx => {
    E('line', { x1: rx - 18, y1: -124, x2: rx, y2: -94, stroke: '#FDE047', 'stroke-width': 4, 'stroke-linecap': 'round' }, raysG);
  });

  // Cross-section diagram box (left half x = -335..-15)
  const lx = -335, lw = 330;
  // Waxy cuticle
  E('rect', { x: lx, y: -96, width: lw, height: 16, rx: 4, fill: 'rgba(56,189,248,0.45)', stroke: '#38BDF8', 'stroke-width': 2 }, leafG);
  // Upper epidermis (flat transparent cells)
  for (let i = 0; i < 5; i++) E('rect', { x: lx + i * 66, y: -80, width: 66, height: 30, fill: 'rgba(241,245,249,0.16)', stroke: '#CBD5E1', 'stroke-width': 2 }, leafG);
  // Palisade mesophyll (tall vertical columns packed with chloroplasts)
  const paliChls = [];
  for (let i = 0; i < 8; i++) {
    const px = lx + 5 + i * 40.5;
    E('rect', { x: px, y: -46, width: 35, height: 78, rx: 7, fill: 'rgba(34,197,94,0.22)', stroke: '#4ADE80', 'stroke-width': 2 }, leafG);
    [[-10, -32], [8, -14], [-8, 12], [8, 22]].forEach(([dx, dy]) => {
      paliChls.push(E('circle', { cx: px + 17 + dx * 0.7, cy: dy, r: 4.5, fill: '#22C55E', stroke: '#86EFAC', 'stroke-width': 1 }, leafG));
    });
  }
  // Spongy mesophyll + air spaces
  E('rect', { x: lx, y: 36, width: lw, height: 102, fill: 'rgba(15,23,42,0.55)', stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, leafG);
  [[-295, 66], [-242, 102], [-186, 68], [-55, 70], [-36, 114]].forEach(([cx, cy]) => {
    E('circle', { cx, cy, r: 21, fill: 'rgba(34,197,94,0.24)', stroke: '#4ADE80', 'stroke-width': 2 }, leafG);
    [[-9, -6], [8, 7]].forEach(([dx, dy]) => E('circle', { cx: cx + dx, cy: cy + dy, r: 4.5, fill: '#22C55E', stroke: '#86EFAC', 'stroke-width': 1 }, leafG));
  });
  // Vascular bundle (vein): Xylem upper, Phloem lower
  const vein = G(leafG); tr(vein, -120, 88);
  E('circle', { r: 34, fill: '#1E293B', stroke: '#E2E8F0', 'stroke-width': 2.5 }, vein);
  E('path', { d: 'M-30,0 A30,30 0 0 1 30,0 Z', fill: 'rgba(56,189,248,0.45)', stroke: '#38BDF8', 'stroke-width': 2 }, vein);
  E('path', { d: 'M-30,0 A30,30 0 0 0 30,0 Z', fill: 'rgba(245,183,49,0.45)', stroke: '#F5B731', 'stroke-width': 2 }, vein);
  T(vein, 0, -9, 'Xylem', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(vein, 0, 18, 'Phloem', { size: 13, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Diffusing CO2/O2 particles in air spaces
  const gasDots = [[-258, 60, '#94A3B8'], [-204, 112, '#94A3B8'], [-180, 148, '#38BDF8'], [-222, 132, '#FF6B6B']].map(([x, y, col]) => ({
    el: E('circle', { cx: x, cy: y, r: 5, fill: col }, leafG), x, y,
  }));

  // Lower epidermis with stoma gap & guard cells
  E('rect', { x: lx, y: 138, width: 112, height: 26, fill: 'rgba(241,245,249,0.16)', stroke: '#CBD5E1', 'stroke-width': 2 }, leafG);
  E('rect', { x: lx + 206, y: 138, width: 124, height: 26, fill: 'rgba(241,245,249,0.16)', stroke: '#CBD5E1', 'stroke-width': 2 }, leafG);
  E('ellipse', { cx: lx + 132, cy: 151, rx: 17, ry: 11, fill: '#22C55E', stroke: '#86EFAC', 'stroke-width': 2 }, leafG);
  E('ellipse', { cx: lx + 186, cy: 151, rx: 17, ry: 11, fill: '#22C55E', stroke: '#86EFAC', 'stroke-width': 2 }, leafG);
  T(leafG, lx + 159, 198, 'Stoma (CO₂ in · O₂ & H₂O out)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Labels on right half (x = 24..345)
  const topLabels = [
    [-88, 'Waxy cuticle (waterproof)', '#38BDF8'],
    [-58, 'Upper epidermis (clear)', '#E2E8F0'],
    [-4, 'Palisade mesophyll (chloroplasts!)', '#4ADE80'],
  ].map(([y, txt, col]) => {
    const g = G(leafG);
    E('line', { x1: -2, y1: y, x2: 20, y2: y, stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 28, y + 6, txt, { size: 19, weight: 800, fill: col, font: FB });
    return g;
  });
  const lowLabels = [
    [60, 'Spongy mesophyll + air spaces', '#86EFAC'],
    [98, 'Vascular bundle (xylem / phloem)', '#FFE45C'],
    [152, 'Lower epidermis & guard cells', '#7DD3FC'],
  ].map(([y, txt, col]) => {
    const g = G(leafG);
    E('line', { x1: -2, y1: y, x2: 20, y2: y, stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 28, y + 6, txt, { size: 19, weight: 800, fill: col, font: FB });
    return g;
  });

  // 3. Guard Cells Turgid (OPEN) vs Flaccid (CLOSED) animated diagram
  const guardG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, guardG);
  T(guardG, 0, -150, 'GUARD CELLS CONTROL EACH STOMA', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Left: Turgid OPEN
  E('rect', { x: -325, y: -115, width: 305, height: 270, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 3 }, guardG);
  T(guardG, -172, -78, 'TURGID → OPEN', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('path', { d: 'M-192,-46 C-246,-30 -246,42 -192,58 C-212,26 -212,-14 -192,-46 Z', fill: '#22C55E', stroke: '#DCFCE7', 'stroke-width': 4 }, guardG);
  E('path', { d: 'M-152,-46 C-98,-30 -98,42 -152,58 C-132,26 -132,-14 -152,-46 Z', fill: '#22C55E', stroke: '#DCFCE7', 'stroke-width': 4 }, guardG);
  const openPore = E('ellipse', { cx: -172, cy: 6, rx: 17, ry: 34, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 2.5 }, guardG);
  T(guardG, -172, 96, 'Water enters → cells swell', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(guardG, -172, 126, 'CO₂ diffuses IN (daylight)', { size: 18, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  // Right: Flaccid CLOSED
  E('rect', { x: 20, y: -115, width: 305, height: 270, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#F87171', 'stroke-width': 3 }, guardG);
  T(guardG, 172, -78, 'FLACCID → CLOSED', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('path', { d: 'M170,-46 C128,-36 128,48 170,58 Z', fill: '#65A30D', stroke: '#FEF08A', 'stroke-width': 3.5 }, guardG);
  E('path', { d: 'M174,-46 C216,-36 216,48 174,58 Z', fill: '#65A30D', stroke: '#FEF08A', 'stroke-width': 3.5 }, guardG);
  E('line', { x1: 172, y1: -42, x2: 172, y2: 54, stroke: '#0F172A', 'stroke-width': 4 }, guardG);
  T(guardG, 172, 96, 'Water leaves → cells limp', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(guardG, 172, 126, 'Closes pore to conserve water', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Neel's palisade vs root hair question card
  const cPalRoot = sci9Card(d.fg, '**Palisade Cell:**\nLarge central **vacuole** pushes chloroplasts to the cell edge where sunlight & CO₂ arrive first!\n**Neel asks:** Why don’t **root hair cells** do the same?', { w: 680, size: 26, stroke: SCI9.gold, tab: 'SPECIALISED CELLS', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 5. Root Hair Cell detailed cutaway
  const rootG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#FB923C', 'stroke-width': 4 }, rootG);
  T(rootG, 0, -154, 'ROOT HAIR CELL (UNDERGROUND IN DARKNESS)', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Soil background on right
  E('rect', { x: -30, y: -114, width: 350, height: 226, rx: 14, fill: 'rgba(120,53,15,0.35)', stroke: '#92400E', 'stroke-width': 2 }, rootG);
  // Cell outline with long finger projection
  E('path', { d: 'M-305,-94 L-115,-94 L-115,-34 L255,-34 Q288,-10 255,14 L-115,14 L-115,82 L-305,82 Z', fill: 'rgba(251,146,60,0.18)', stroke: '#FDBA74', 'stroke-width': 4 }, rootG);
  // Large vacuole + nucleus + mitochondria
  E('path', { d: 'M-275,-66 L-135,-66 L-135,-18 L220,-18 Q236,-10 220,-2 L-135,-2 L-135,54 L-275,54 Z', fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 2 }, rootG);
  E('circle', { cx: -242, cy: -36, r: 20, fill: 'rgba(167,139,250,0.55)', stroke: '#C4B5FD', 'stroke-width': 2.5 }, rootG);
  const m1 = mitochondrion(rootG, 44, 22); tr(m1, -184, 34, 1, -15);
  const m2 = mitochondrion(rootG, 44, 22); tr(m2, -148, -50, 1, 10);
  // Water osmosis & mineral active transport arrows
  const arrW = arrow(rootG, 210, -82, 130, -34, { color: '#38BDF8', width: 4 });
  T(rootG, 188, -90, 'Water (osmosis)', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  const arrM = arrow(rootG, 210, 68, 130, 16, { color: '#FFE45C', width: 4 });
  T(rootG, 175, 92, 'Minerals (active transport)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Bottom badges
  const noChl = chip(rootG, '✗ NO CHLOROPLASTS (dark underground)', { size: 18, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(noChl, -142, 146);
  const phlBadge = chip(rootG, '✓ Sugars arrive via PHLOEM', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(phlBadge, 186, 146);

  // 6. Worked Example: Stomatal Density (Tanglin hibiscus)
  const densSteps = sci9Steps(d.fg, 'WORKED EXAMPLE: TANGLIN HIBISCUS STOMATAL DENSITY', [
    ['Field Area', 'View area = **0.25 mm²** (nail-varnish peel)'],
    ['3 Counts', 'Three random spots: **38, 42, and 40** stomata'],
    ['Mean', '**(38 + 42 + 40) ÷ 3 = 120 ÷ 3 = 40** stomata'],
    ['Density', '**40 ÷ 0.25 = 160 stomata/mm²** (with units!)'],
  ], { w: 720, stroke: SCI9.sky });

  // 7. Structure -> Function golden rule card
  const cRule = sci9Card(d.fg, '**Exam Golden Rule: Structure → Function**\n✗ “Root hair cells have a long projection.”\n✓ “Root hair cells have a long projection **which increases surface area** to absorb water & minerals **faster**.”\n• Check units on density: **stomata / mm²**!', { w: 700, size: 25, stroke: SCI9.gold, tab: 'EXAM RULE', tabCol: '#B45309', boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('topmid') - 0.05, { set: 'stage', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('lowmid') - 0.05, { set: 'stage', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('guard') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('roothair') - 0.05, { set: 'room', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('rootfix') - 0.05, { set: 'stage', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('density') - 0.05, { set: 'stage', cast: { spark: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('rule') - 0.05, { set: 'room', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(orgG, at('organs') + 0.06, end('organs') + 0.2, 760, 380);
  d.pop(leafG, at('topmid') + 0.06, end('lowmid') + 0.2, 765, 385);
  d.pop(guardG, at('guard') + 0.06, end('guard') + 0.2, 765, 380);
  d.pop(cPalRoot, at('roothair') + 0.08, end('roothair') + 0.2, 760, 380);
  d.pop(rootG, at('rootfix') + 0.06, end('rootfix') + 0.2, 760, 385);
  d.pop(densSteps, at('density') + 0.06, end('density') + 0.2, 760, 385);
  d.pop(cRule, at('rule') + 0.08, end('rule') + 0.25, 760, 380);

  return t => {
    d.upd(t);
    orgs.forEach((g, i) => op(g, P(t, mid('organs', 0.06 + i * 0.18), 0.3, pop)));
    op(raysG, 0.7 + 0.3 * wave(S.reduce ? 0 : t, 1.8));
    topLabels.forEach((g, i) => op(g, P(t, mid('topmid', 0.12 + i * 0.22), 0.3, linear)));
    lowLabels.forEach((g, i) => op(g, P(t, mid('lowmid', 0.08 + i * 0.24), 0.3, linear)));
    gasDots.forEach((g, i) => {
      const w = S.reduce ? 0 : Math.sin(t * 2.5 + i * 1.4);
      attr(g.el, 'cx', g.x + w * 9);
      attr(g.el, 'cy', g.y + (S.reduce ? 0 : Math.cos(t * 2.1 + i) * 7));
    });
    const pulse = 1 + (S.reduce ? 0 : 0.08 * Math.sin(t * 3));
    tr(openPore, -172, 6, pulse);
    arrW.set(P(t, mid('rootfix', 0.22), 0.45, linear));
    arrM.set(P(t, mid('rootfix', 0.38), 0.45, linear));
    op(noChl, P(t, mid('rootfix', 0.42), 0.3, pop));
    op(phlBadge, P(t, mid('rootfix', 0.56), 0.3, pop));
    densSteps.step(P(t, at('density') + 0.12, Math.max(1, (end('density') - at('density')) * 0.75), linear) * 4.6);
  };
});
