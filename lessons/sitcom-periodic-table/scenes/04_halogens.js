/* Scene 4: Group 7: Halogens & displacement.
   Group 7 intro (F2, Cl2, Br2, I2 — 7 outer e-, diatomic X2, gain 1 e- -> -1 halide ions),
   4-Row Halogen Ladder (states, colours, rising m.p./b.p., intermolecular forces + Fly/Brews/Ice hook),
   Worked Example 1: State-at-Temperature Number Line for Bromine (-20 solid, 25 liquid, 80 gas) + Cl2 at -60 liquid,
   Reactivity DECREASES Chain (opposite to Group 1 — more shells/shielding -> harder to gain 1 e-; Smaller = Stronger Grabber),
   SHOWPIECE: Animated 4-Test-Tube Halogen Displacement Rack (Cl2+KBr orange-brown, Cl2+KI & Br2+KI brown, Br2+KCl NO REACTION!),
   Everyday Halogen Uses (F- teeth, Cl2 Singapore water & pools, I2 hospital wounds). */
scene('halogens', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('ms_wong'); d.who('beaker'); d.who('spark'); d.who('helix');

  // 1. Group 7 overview + diatomic pair graphic
  const inG = G(d.fg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, inG);
  T(inG, 0, -138, 'GROUP 7: THE HALOGENS (7 OUTER ELECTRONS)', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Diatomic molecules row
  [
    [-225, 'F₂', '#FDE047', '#CA8A04'],
    [-75, 'Cl₂', '#86EFAC', '#16A34A'],
    [75, 'Br₂', '#FB923C', '#9A3412'],
    [225, 'I₂', '#C084FC', '#581C87'],
  ].forEach(([x, lbl, c1, c2]) => {
    const g = G(inG); tr(g, x, -42);
    E('circle', { cx: -20, cy: 0, r: 22, fill: ball(c1, c2), stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('circle', { cx: 20, cy: 0, r: 22, fill: ball(c1, c2), stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    T(g, 0, 52, lbl, { size: 24, weight: 800, anchor: 'middle', fill: c1 });
  });
  E('rect', { x: -315, y: 38, width: 630, height: 118, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: SCI9.accent, 'stroke-width': 2.5 }, inG);
  T(inG, 0, 74, '• Toxic non-metals · Travel as DIATOMIC pairs (F₂, Cl₂, Br₂, I₂)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(inG, 0, 112, '• Gain 1 electron → form −1 HALIDE IONS (F⁻, Cl⁻, Br⁻, I⁻)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. 4-Row Halogen States & Boiling Points Ladder
  const stG = G(d.fg);
  E('rect', { x: -360, y: -205, width: 720, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, stG);
  T(stG, 0, -162, 'GROUP 7 PHYSICAL TRENDS AT 20 °C (M.P. & B.P. ↑)', { size: 21, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const hRows = [
    ['F₂', 'Pale yellow GAS', 'm.p. −220 · b.p. −188 °C', '#FDE047'],
    ['Cl₂', 'Pale green GAS', 'm.p. −101 · b.p. −35 °C', '#86EFAC'],
    ['Br₂', 'Red-brown LIQUID', 'm.p. −7 · b.p. 59 °C', '#FB923C'],
    ['I₂', 'Dark grey SOLID (purple vapour)', 'm.p. 114 · b.p. 184 °C', '#C084FC'],
  ].map(([sym, desc, temp, col], i) => {
    const r = G(stG); tr(r, 0, -104 + i * 62);
    E('rect', { x: -334, y: -24, width: 668, height: 50, rx: 10, fill: 'rgba(30,41,59,0.94)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -296, 8, sym, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(r, -242, 8, desc, { size: 19, weight: 800, fill: '#FFFFFF', font: FB });
    T(r, 318, 8, temp, { size: 17, weight: 700, anchor: 'end', fill: '#FFE45C', font: FB });
    return r;
  });
  const flyHook = chip(stG, 'F & Cl Fly (Gas) · Br Brews (Liquid) · I is Ice-solid (Solid)', { size: 18, fill: '#1E293B', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(flyHook, 0, 160);

  // 3. Worked Example 1: State-at-Temperature Number Line (Bromine + Chlorine bonus)
  const nlG = G(d.fg);
  E('rect', { x: -358, y: -200, width: 716, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, nlG);
  T(nlG, 0, -154, 'WORKED EXAMPLE 1: PREDICTING STATE AT TEMP T', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  T(nlG, 0, -114, 'Bromine (Br₂):  m.p. = −7 °C   ·   b.p. = 59 °C', { size: 21, weight: 800, anchor: 'middle', fill: '#FB923C' });
  // 3 state zones
  E('rect', { x: -320, y: -76, width: 204, height: 112, rx: 12, fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 2.5 }, nlG);
  T(nlG, -218, -36, 'SOLID', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(nlG, -218, -4, 'T < −7 °C', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nlG, -218, 24, 'e.g. −20 °C', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -102, y: -76, width: 204, height: 112, rx: 12, fill: 'rgba(251,146,60,0.2)', stroke: '#FB923C', 'stroke-width': 2.5 }, nlG);
  T(nlG, 0, -36, 'LIQUID', { size: 24, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(nlG, 0, -4, '−7 °C < T < 59 °C', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nlG, 0, 24, '25 °C (Singapore!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 116, y: -76, width: 204, height: 112, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: '#F87171', 'stroke-width': 2.5 }, nlG);
  T(nlG, 218, -36, 'GAS', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(nlG, 218, -4, 'T > 59 °C', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nlG, 218, 24, 'e.g. 80 °C', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Boundary markers
  E('line', { x1: -109, y1: -86, x2: -109, y2: 46, stroke: '#FFE45C', 'stroke-width': 3.5 }, nlG);
  E('line', { x1: 109, y1: -86, x2: 109, y2: 46, stroke: '#FFE45C', 'stroke-width': 3.5 }, nlG);
  T(nlG, -109, 72, 'm.p. −7 °C', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nlG, 109, 72, 'b.p. 59 °C', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const clCheck = chip(nlG, 'Bonus: Cl₂ (m.p. −101, b.p. −35 °C) at −60 °C → LIQUID!', { size: 19, fill: '#15803D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(clCheck, 0, 146);

  // 4. Reactivity DECREASES Chain (Opposite to Group 1!)
  const wdG = G(d.fg);
  E('rect', { x: -358, y: -200, width: 716, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, wdG);
  T(wdG, 0, -154, 'WHY REACTIVITY DECREASES DOWN GROUP 7', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  [
    [-205, 'F', [18, 30], '2 shells · strong pull'],
    [0, 'Cl', [16, 28, 40], '3 shells · medium pull'],
    [205, 'Br', [14, 24, 35, 47], '4 shells · weak pull'],
  ].forEach(([x, sym, rs, lbl], idx) => {
    const g = G(wdG); tr(g, x, -74);
    rs.forEach((r, ri) => E('circle', { r, fill: 'none', stroke: ri === rs.length - 1 ? '#56D69B' : '#64748B', 'stroke-width': ri === rs.length - 1 ? 2.6 : 1.5 }, g));
    E('circle', { r: 10, fill: '#15803D' }, g);
    T(g, 0, 4, sym, { size: 12, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    // Incoming electron arrow pointing INWARD on F
    if (idx === 0) {
      E('circle', { cx: 68, cy: 0, r: 5, fill: '#FFE45C' }, g);
      E('line', { x1: 60, y1: 0, x2: 36, y2: 0, stroke: '#56D69B', 'stroke-width': 3 }, g);
      E('polygon', { points: '32,0 41,-5 41,5', fill: '#56D69B' }, g);
    }
    T(g, 0, 68, lbl, { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  const wdRows = [
    '1. More shells → outer shell further from + nucleus + more shielding',
    '2. Weaker electrostatic attraction for an INCOMING electron',
    '3. Harder to GAIN 1 electron (−1 halide ion) → Reactivity DECREASES!',
  ].map((txt, i) => {
    const r = G(wdG); tr(r, 0, 24 + i * 44);
    E('rect', { x: -332, y: -17, width: 664, height: 36, rx: 9, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 1.8 }, r);
    T(r, 0, 7, txt, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return r;
  });
  const grabHook = chip(wdG, 'GROUP 7 HOOK: Smaller atom = Stronger Grabber (Reactivity ↓)', { size: 19, fill: '#14532D', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(grabHook, 0, 166);

  // 5. SHOWPIECE: Animated 4-Test-Tube Halogen Displacement Rack
  const dispG = G(d.fg);
  E('rect', { x: -362, y: -202, width: 724, height: 404, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, dispG);
  T(dispG, 0, -158, 'HALOGEN DISPLACEMENT: HIGHER IN GROUP 7 WINS!', { size: 21, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const tubes = [
    [-255, 'Cl₂ + 2KBr', '→ 2KCl + Br₂', 'Orange-brown!', '#EA580C'],
    [-85, 'Cl₂ + 2KI', '→ 2KCl + I₂', 'Brown (I₂)!', '#92400E'],
    [85, 'Br₂ + 2KI', '→ 2KBr + I₂', 'Brown (I₂)!', '#92400E'],
    [255, 'Br₂ + KCl', 'I₂ + KBr', 'NO REACTION!', '#475569'],
  ].map(([x, eq1, eq2, res, col]) => {
    const g = G(dispG); tr(g, x, -12);
    E('rect', { x: -78, y: -120, width: 156, height: 266, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: col === '#475569' ? '#EF4444' : col, 'stroke-width': 2.5 }, g);
    const tt = testTube(g, 42, 122, { level: 0.68, liquid: '#CBD5E1' }); tr(tt, 0, -40);
    T(g, 0, 54, eq1, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 80, eq2, { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(g, 0, 114, res, { size: 17, weight: 800, anchor: 'middle', fill: col === '#475569' ? '#FCA5A5' : '#56D69B', font: FB });
    return { g, tt, col };
  });
  T(dispG, 0, 174, 'Never forget the subscript ₂ — halogens are DIATOMIC (Cl₂, Br₂, I₂)!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Everyday Halogens Trio
  const useG = G(d.fg);
  E('rect', { x: -350, y: -180, width: 700, height: 360, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, useG);
  T(useG, 0, -134, 'HALOGENS IN EVERYDAY LIFE', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const useCards = [
    [-218, 'FLUORIDE (F⁻)', 'Strengthens\ntooth enamel\nagainst decay', '#FDE047'],
    [0, 'CHLORINE (Cl₂)', 'Disinfects\nSingapore tap\nwater & pools', '#56D69B'],
    [218, 'IODINE (I₂)', 'Antiseptic\nsolutions sterilise\nhospital wounds', '#C084FC'],
  ].map(([x, hd, bd, col]) => {
    const g = G(useG); tr(g, x, 20);
    E('rect', { x: -98, y: -112, width: 196, height: 224, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -70, hd, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, -22, bd, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 30 });
    return g;
  });

  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('states') - 0.05, { set: 'room', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('statework') - 0.05, { set: 'stage', cast: { spark: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('whydown') - 0.05, { set: 'stage', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('displace') - 0.05, { set: 'stage', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('uses') - 0.05, { set: 'room', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(inG, at('intro') + 0.06, end('intro') + 0.2, 760, 380);
  d.pop(stG, at('states') + 0.06, end('states') + 0.2, 760, 385);
  d.pop(nlG, at('statework') + 0.06, end('statework') + 0.2, 760, 385);
  d.pop(wdG, at('whydown') + 0.06, end('whydown') + 0.2, 760, 385);
  d.pop(dispG, at('displace') + 0.06, end('displace') + 0.2, 760, 385);
  d.pop(useG, at('uses') + 0.06, end('uses') + 0.25, 760, 380);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('states', 0.08 + i * 0.13), 0.28, pop)));
    op(flyHook, P(t, mid('states', 0.6), 0.3, pop));
    op(clCheck, P(t, mid('statework', 0.6), 0.3, pop));
    wdRows.forEach((r, i) => op(r, P(t, mid('whydown', 0.1 + i * 0.16), 0.3, pop)));
    op(grabHook, P(t, mid('whydown', 0.6), 0.3, pop));
    // Animate each test tube turning colour as its reaction is narrated!
    tubes.forEach(({ g, tt, col }, i) => {
      op(g, P(t, mid('displace', 0.08 + i * 0.2), 0.32, pop));
      const turned = t >= mid('displace', 0.18 + i * 0.2);
      tt.set(0.68, turned && col !== '#475569' ? col : '#CBD5E1');
    });
    useCards.forEach((c, i) => op(c, P(t, mid('uses', 0.12 + i * 0.24), 0.32, pop)));
  };
});
