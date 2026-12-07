/* Scene 2: Photosynthesis, uses of glucose & the B-E-R-I starch test.
   Sub-1 g seed -> 10-tonne rain tree (mass from CO2 + H2O);
   Showpiece 1: Animated Word & Balanced Symbol Equation (6CO2 + 6H2O -> C6H12O6 + 6O2) with molecules;
   5 Uses of Glucose hub (24 h respiration, starch, cellulose, lipids, amino acids + nitrates);
   Destarching 24-48 h in darkness;
   Showpiece 2: Animated B-E-R-I 4-step Starch Test (Boil -> Bunsen OFF + Ethanol bath -> Rinse -> Iodine blue-black);
   3 Classic Control Leaves (variegated, black foil, soda lime / KOH). */
scene('photo', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('ms_wong'); d.who('beaker'); d.who('helix'); d.who('neel');

  // 1. Sub-1 g seed -> 10-tonne rain tree
  const treeG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, treeG);
  T(treeG, 0, -150, 'WHERE DOES A 10-TONNE TREE’S MASS COME FROM?', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Tiny seed left
  E('ellipse', { cx: -245, cy: 20, rx: 14, ry: 9, fill: '#D97706', stroke: '#FDE68A', 'stroke-width': 2 }, treeG);
  T(treeG, -245, 62, 'Seed < 1 g', { size: 20, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  const growArr = arrow(treeG, -185, 20, -45, 20, { color: '#56D69B', width: 6 });
  T(treeG, -115, -4, 'Photosynthesis', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // Big rain tree right
  E('rect', { x: 88, y: -12, width: 34, height: 112, rx: 6, fill: '#78350F', stroke: '#B45309', 'stroke-width': 2 }, treeG);
  [[105, -44, 62], [58, -22, 42], [152, -22, 42]].forEach(([cx, cy, r]) => {
    E('circle', { cx, cy, r, fill: '#15803D', stroke: '#4ADE80', 'stroke-width': 2.5 }, treeG);
  });
  E('rect', { x: 10, y: 94, width: 195, height: 22, rx: 8, fill: '#5C3A21' }, treeG);
  T(treeG, 118, 152, '10-tonne tree · Soil barely loses mass!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Incoming CO2 + Sun + Water tags
  const sunS = sun(treeG, 24); tr(sunS, 245, -78);
  const co2In = chip(treeG, 'CO₂ from air (main carbon!)', { size: 18, fill: '#1E293B', stroke: '#38BDF8', sw: 2.5, color: '#7DD3FC' });
  tr(co2In, -125, -88);
  const h2oIn = chip(treeG, 'Water from soil', { size: 18, fill: '#1E293B', stroke: '#4CC9F0', sw: 2.5, color: '#BAE6FD' });
  tr(h2oIn, -210, 114);

  // 2. Showpiece 1: Word + Balanced Symbol Equation with molecules
  const eqG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, eqG);
  T(eqG, 0, -172, 'PHOTOSYNTHESIS: ENDOTHERMIC REACTION', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Word equation bar
  E('rect', { x: -328, y: -146, width: 656, height: 84, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: '#4ADE80', 'stroke-width': 2.5 }, eqG);
  T(eqG, 0, -118, 'light + chlorophyll (over the arrow!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(eqG, 0, -82, 'carbon dioxide + water  →  glucose + oxygen', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Balanced symbol equation + molecules
  E('rect', { x: -328, y: -44, width: 656, height: 158, rx: 16, fill: 'rgba(15,23,42,0.85)', stroke: SCI9.sky, 'stroke-width': 2.5 }, eqG);
  T(eqG, 0, -8, '6CO₂  +  6H₂O   →   C₆H₁₂O₆  +  6O₂', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const mCo2 = molCO2(eqG, 13); tr(mCo2, -238, 48);
  T(eqG, -238, 92, '× 6 CO₂', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const mH2o = molH2O(eqG, 14); tr(mH2o, -108, 48);
  T(eqG, -108, 92, '× 6 H₂O', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(eqG, -20, 56, '→', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mGlu = molGlucose(eqG, 26); tr(mGlu, 82, 48);
  T(eqG, 82, 92, '1 Glucose', { size: 18, weight: 800, anchor: 'middle', fill: '#FFC247', font: FB });
  const mO2 = molO2(eqG, 13); tr(mO2, 224, 48);
  T(eqG, 224, 92, '× 6 O₂', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Balance + no-energy trap pill
  const eqWarn = chip(eqG, 'Balanced: 6 C · 12 H · 18 O  |  ✗ NEVER write “energy” as a product!', { size: 18, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(eqWarn, 0, 162);

  // 3. Five Uses of Glucose
  const gluG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#FFC247', 'stroke-width': 4 }, gluG);
  T(gluG, 0, -162, 'FIVE USES OF GLUCOSE IN PLANTS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFC247' });
  const gCenter = molGlucose(gluG, 36); tr(gCenter, 0, 12);
  T(gluG, 0, 18, 'GLUCOSE', { size: 15, weight: 800, anchor: 'middle', fill: '#1E293B' });
  const uses = [
    [-195, -92, '1. RESPIRATION (24 h/day!)', 'Day AND night for energy', '#FF6B6B'],
    [195, -92, '2. INSOLUBLE STARCH', 'Storage (won’t upset osmosis)', '#38BDF8'],
    [-215, 22, '3. CELLULOSE', 'Builds strong cell walls', '#4ADE80'],
    [215, 22, '4. LIPIDS / OILS', 'Energy store inside seeds', '#F59E0B'],
    [0, 140, '5. + NITRATE IONS → AMINO ACIDS → PROTEINS', 'Needed for growth & repair', '#C4B5FD'],
  ].map(([x, y, head, sub, col]) => {
    const g = G(gluG); tr(g, x, y);
    const w = y > 100 ? 540 : 272;
    E('rect', { x: -w / 2, y: -38, width: w, height: 76, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, -8, head, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 20, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  });

  // 4. Destarching card (24-48 hours in dark)
  const destG = G(d.fg);
  E('rect', { x: -345, y: -180, width: 690, height: 360, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.violet, 'stroke-width': 4 }, destG);
  T(destG, 0, -134, 'STEP ZERO: DESTARCHING THE PLANT', { size: 24, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Dark cupboard box
  E('rect', { x: -295, y: -92, width: 220, height: 205, rx: 14, fill: '#020617', stroke: '#64748B', 'stroke-width': 3 }, destG);
  T(destG, -185, -56, 'DARKNESS', { size: 21, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(destG, -185, -24, '24–48 hours', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dm = meter(destG, { w: 160, h: 22, color: '#38BDF8', label: 'Stored starch', labelSize: 18 });
  tr(dm, -265, 62);
  // Right explanation
  T(destG, 128, -54, 'Why destarch first?', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(destG, 128, -10, 'Plant respires in the dark\nand uses up stored starch.', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });
  T(destG, 128, 66, 'Then any starch you detect\nwas made DURING your test!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 28 });

  // 5. Showpiece 2: B-E-R-I 4-Step Animated Starch Test (stays across beri1 & beri2)
  const beriG = G(d.fg);
  E('rect', { x: -360, y: -215, width: 720, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, beriG);
  T(beriG, 0, -172, 'TESTING A LEAF FOR STARCH:  B · E · R · I', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const stepBox = (x, y, letter, title, desc, col) => {
    const g = G(beriG); tr(g, x, y);
    E('rect', { x: -165, y: -74, width: 330, height: 148, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 3 }, g);
    E('circle', { cx: -130, cy: -42, r: 20, fill: col }, g);
    T(g, -130, -35, letter, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, -98, -36, title, { size: 20, weight: 800, fill: col });
    T(g, -148, -4, desc, { size: 17, weight: 700, fill: '#F8FAFC', font: FB, lh: 22 });
    return g;
  };
  const b1 = stepBox(-175, -62, 'B', 'BOIL IN WATER (~1 min)', 'Kills cells, breaks membranes,\ndenatures enzymes.', '#38BDF8');
  const b2 = stepBox(175, -62, 'E', 'ETHANOL WATER BATH', 'Turn Bunsen OFF! (flammable!)\nRemoves green chlorophyll.', '#EF4444');
  const b3 = stepBox(-175, 110, 'R', 'RINSE IN WARM WATER', 'Washes off ethanol & softens\nbrittle leaf on a white tile.', '#F59E0B');
  const b4 = stepBox(175, 110, 'I', 'ADD IODINE SOLUTION', 'Orange-brown → BLUE-BLACK\n(starch!) · stays orange (none).', '#56D69B');
  // Mini visual badges inside B4 showing orange vs blue-black leaf
  E('ellipse', { cx: 66, cy: 52, rx: 22, ry: 11, fill: '#C2410C', stroke: '#FDBA74', 'stroke-width': 2 }, b4);
  E('ellipse', { cx: 122, cy: 52, rx: 22, ry: 11, fill: '#1E1B4B', stroke: '#818CF8', 'stroke-width': 2.5 }, b4);
  // Mini flame-OFF tag on B2
  const offPill = chip(b2, 'FLAME OFF!', { size: 15, fill: '#991B1B', stroke: '#FCA5A5', sw: 2, color: '#FFFFFF' });
  tr(offPill, 98, 52);

  // 6. Three Classic Control Experiments
  const ctrlG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, ctrlG);
  T(ctrlG, 0, -154, 'THREE CLASSIC PHOTOSYNTHESIS CONTROLS', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const ctrls = [
    [-228, 'VARIEGATED LEAF', 'Green → blue-black\nWhite → orange-brown', 'Proves CHLOROPHYLL', '#4ADE80'],
    [0, 'BLACK FOIL STRIP', 'Exposed → blue-black\nUnder foil → orange', 'Proves LIGHT', '#FFE45C'],
    [228, 'SODA LIME / KOH', 'Absorbs all CO₂ in flask\nLeaf stays orange-brown', 'Proves CO₂', '#38BDF8'],
  ].map(([x, title, res, proof, col], idx) => {
    const g = G(ctrlG); tr(g, x, 24);
    E('rect', { x: -104, y: -134, width: 208, height: 268, rx: 16, fill: 'rgba(30,41,59,0.94)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -98, title, { size: 18, weight: 800, anchor: 'middle', fill: col });
    // Mini leaf diagram
    if (idx === 0) {
      E('ellipse', { cx: 0, cy: -36, rx: 46, ry: 26, fill: '#F8FAFC', stroke: '#CBD5E1', 'stroke-width': 2 }, g);
      E('ellipse', { cx: 0, cy: -36, rx: 28, ry: 16, fill: '#1E1B4B', stroke: '#4ADE80', 'stroke-width': 2 }, g);
    } else if (idx === 1) {
      E('ellipse', { cx: 0, cy: -36, rx: 46, ry: 26, fill: '#1E1B4B', stroke: '#818CF8', 'stroke-width': 2 }, g);
      E('rect', { x: -14, y: -62, width: 28, height: 52, rx: 3, fill: '#C2410C', stroke: '#FDBA74', 'stroke-width': 2 }, g);
    } else {
      E('ellipse', { cx: 0, cy: -36, rx: 46, ry: 26, fill: '#C2410C', stroke: '#FDBA74', 'stroke-width': 2 }, g);
      T(g, 0, -31, 'NO CO₂', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    }
    T(g, 0, 22, res, { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 23 });
    E('rect', { x: -90, y: 74, width: 180, height: 42, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2 }, g);
    T(g, 0, 101, proof, { size: 16, weight: 800, anchor: 'middle', fill: col });
    return g;
  });

  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('eqn') - 0.05, { set: 'stage', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('glucose') - 0.05, { set: 'stage', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('destarch') - 0.05, { set: 'room', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('beri1') - 0.05, { set: 'stage', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'annoyed' } } })
    .shot(at('beri2') - 0.05, { set: 'stage', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('controls') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.0, mood: 'happy' } } });

  d.pop(treeG, at('mass') + 0.06, end('mass') + 0.2, 760, 385);
  d.pop(eqG, at('eqn') + 0.06, end('eqn') + 0.2, 760, 385);
  d.pop(gluG, at('glucose') + 0.06, end('glucose') + 0.2, 760, 385);
  d.pop(destG, at('destarch') + 0.06, end('destarch') + 0.2, 760, 380);
  d.pop(beriG, at('beri1') + 0.06, end('beri2') + 0.2, 760, 385);
  d.pop(ctrlG, at('controls') + 0.06, end('controls') + 0.25, 770, 385);

  return t => {
    d.upd(t);
    sunS.upd(S.reduce ? 0 : t);
    growArr.set(P(t, mid('mass', 0.12), 0.55, linear));
    op(eqWarn, P(t, mid('eqn', 0.65), 0.3, pop));
    uses.forEach((u, i) => op(u, P(t, mid('glucose', 0.05 + i * 0.16), 0.3, pop)));
    dm.set(1 - P(t, mid('destarch', 0.15), 1.6, ease));
    op(b1, P(t, at('beri1') + 0.1, 0.35, pop));
    op(b2, P(t, mid('beri1', 0.42), 0.35, pop));
    op(b3, P(t, at('beri2') + 0.08, 0.35, pop));
    op(b4, P(t, mid('beri2', 0.45), 0.35, pop));
    ctrls.forEach((c, i) => op(c, P(t, mid('controls', 0.08 + i * 0.26), 0.35, pop)));
  };
});
