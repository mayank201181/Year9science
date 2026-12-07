/* Scene 1: Atoms, isotopes & electron shells.
   Discovery +8 jump mystery (Li 3 -> Na 11 -> K 19 vs Ne 10 -> Ar 18),
   Subatomic Particle Table (p+, n0, e-), Sodium tile (23, 11) + PEN & MAN,
   Chlorine-35 vs Chlorine-37 isotopes & Ar = 35.5,
   SHOWPIECE: Animated 2, 8, 8, 2 Bohr Shell Builder (Li, Cl, Ca + He exception),
   Worked Examples: Potassium (19p, 20n, 19e, 2,8,8,1) & Element X (Per 3 Grp 6 -> 2,8,6 -> Sulfur). */
scene('atoms', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('ms_wong'); d.who('beaker'); d.who('neel'); d.who('helix');

  // 1. Discovery: +8 pattern jumps
  const jumpG = G(d.fg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, jumpG);
  T(jumpG, 0, -138, 'WHY DOES CHEMISTRY REPEAT EVERY +8?', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Reactive row
  E('rect', { x: -315, y: -96, width: 630, height: 108, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 2.5 }, jumpG);
  T(jumpG, -295, -62, 'FIZZ / IGNITE IN WATER:', { size: 18, weight: 800, fill: '#FCA5A5' });
  [[-210, 'Li (3)', '2, 1'], [0, 'Na (11)', '2, 8, 1'], [210, 'K (19)', '2, 8, 8, 1']].forEach(([x, lbl, cfg]) => {
    E('rect', { x: x - 62, y: -48, width: 124, height: 50, rx: 10, fill: '#1E293B', stroke: '#F87171', 'stroke-width': 2 }, jumpG);
    T(jumpG, x, -26, lbl, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(jumpG, x, -5, cfg, { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  });
  T(jumpG, -105, -20, '+8 →', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(jumpG, 105, -20, '+8 →', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Unreactive row
  E('rect', { x: -315, y: 34, width: 630, height: 108, rx: 14, fill: 'rgba(45,212,191,0.14)', stroke: SCI9.accent, 'stroke-width': 2.5 }, jumpG);
  T(jumpG, -295, 68, 'UNREACTIVE (FULL SHELL OF 8):', { size: 18, weight: 800, fill: '#5EEAD4' });
  [[-120, 'Ne (10)', '2, 8'], [120, 'Ar (18)', '2, 8, 8']].forEach(([x, lbl, cfg]) => {
    E('rect', { x: x - 72, y: 82, width: 144, height: 50, rx: 10, fill: '#1E293B', stroke: SCI9.accent, 'stroke-width': 2 }, jumpG);
    T(jumpG, x, 104, lbl, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(jumpG, x, 125, cfg, { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  });
  T(jumpG, 0, 110, '+8 →', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 2. Subatomic Particles Table
  const partG = G(d.fg);
  E('rect', { x: -355, y: -180, width: 710, height: 360, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, partG);
  T(partG, 0, -134, 'INSIDE EVERY ATOM: SUBATOMIC PARTICLES', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const hdrs = [[-250, 'Particle'], [-75, 'Location'], [110, 'Rel. Mass'], [265, 'Charge']];
  E('rect', { x: -330, y: -102, width: 660, height: 42, rx: 8, fill: 'rgba(56,189,248,0.2)', stroke: SCI9.sky, 'stroke-width': 1.5 }, partG);
  hdrs.forEach(([x, h]) => T(partG, x, -74, h, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' }));
  const pRows = [
    ['Proton (p⁺)', 'Nucleus', '1', '+1', '#F87171'],
    ['Neutron (n⁰)', 'Nucleus', '1', '0 (neutral)', '#94A3B8'],
    ['Electron (e⁻)', 'Shells', '≈ 1/1836', '−1', '#38BDF8'],
  ].map(([p, loc, m, q, col], i) => {
    const r = G(partG); tr(r, 0, -24 + i * 74);
    E('rect', { x: -330, y: -28, width: 660, height: 60, rx: 10, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -250, 8, p, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(r, -75, 8, loc, { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(r, 110, 8, m, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(r, 265, 8, q, { size: 20, weight: 800, anchor: 'middle', fill: col });
    return r;
  });

  // 3. Sodium Tile (23, 11) + PEN & MAN
  const tileG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, tileG);
  T(tileG, 0, -148, 'READING ANY ELEMENT TILE: PEN & MAN', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Big tile left
  E('rect', { x: -310, y: -102, width: 170, height: 210, rx: 16, fill: '#1E293B', stroke: SCI9.gold, 'stroke-width': 4 }, tileG);
  T(tileG, -225, -52, '23', { size: 36, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(tileG, -225, 18, 'Na', { size: 62, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(tileG, -225, 76, '11', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Callouts right
  const tNote1 = G(tileG);
  E('rect', { x: -110, y: -102, width: 430, height: 84, rx: 14, fill: 'rgba(251,146,60,0.15)', stroke: '#FB923C', 'stroke-width': 2.5 }, tNote1);
  T(tNote1, -90, -68, 'LARGER = Mass Number (p + n)', { size: 20, weight: 800, fill: '#FB923C' });
  T(tNote1, -90, -34, 'MAN:  Neutrons = 23 − 11 = 12 n⁰', { size: 20, weight: 700, fill: '#FFFFFF', font: FB });

  const tNote2 = G(tileG);
  E('rect', { x: -110, y: 6, width: 430, height: 94, rx: 14, fill: 'rgba(86,214,155,0.15)', stroke: '#56D69B', 'stroke-width': 2.5 }, tNote2);
  T(tNote2, -90, 40, 'SMALLER = Atomic Number (protons)', { size: 20, weight: 800, fill: '#56D69B' });
  T(tNote2, -90, 76, 'PEN:  11 p⁺ = 11 e⁻ (neutral atom)', { size: 20, weight: 700, fill: '#FFFFFF', font: FB });

  const tWarn = chip(tileG, 'Check LARGER vs SMALLER — never rely on top vs bottom!', { size: 19, fill: '#7C2D12', stroke: '#FDBA74', sw: 2.5, color: '#FFFFFF' });
  tr(tWarn, 0, 148);

  // 4. Isotopes: Cl-35 vs Cl-37 + Ar = 35.5
  const isoG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, isoG);
  T(isoG, 0, -148, 'ISOTOPES: SAME PROTONS, DIFFERENT NEUTRONS', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  [
    [-168, 'Chlorine-35', '17 p⁺  ·  18 n⁰', '75% abundance', '#56D69B'],
    [168, 'Chlorine-37', '17 p⁺  ·  20 n⁰', '25% abundance', '#38BDF8'],
  ].forEach(([x, name, pn, ab, col]) => {
    const g = G(isoG); tr(g, x, -24);
    E('rect', { x: -152, y: -92, width: 304, height: 184, rx: 16, fill: 'rgba(30,41,59,0.94)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -54, name, { size: 24, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, -12, pn, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 26, 'Shells: 2, 8, 7  (identical!)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(g, 0, 62, ab, { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  const isoAr = G(isoG);
  E('rect', { x: -320, y: 88, width: 640, height: 80, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 2.5 }, isoAr);
  T(isoAr, 0, 118, 'Same electrons → SAME chemical properties!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(isoAr, 0, 150, 'Aᵣ = (75 × 35 + 25 × 37) ÷ 100 = 3550 ÷ 100 = 35.5', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. SHOWPIECE: Animated 2, 8, 8, 2 Bohr Shell Builder (Li, Cl, Ca + He exception)
  const shG = G(d.fg);
  E('rect', { x: -358, y: -200, width: 716, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, shG);
  T(shG, 0, -154, '2, 8, 8, 2 SHELL RULE  →  PERIOD & GROUP', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const drawBohr = (parent, cx, cy, sym, shells, outerCol, lbl1, lbl2) => {
    const g = G(parent); tr(g, cx, cy);
    const radii = [24, 42, 60, 78];
    shells.forEach((cnt, si) => {
      const r = radii[si], isOut = si === shells.length - 1;
      E('circle', { r, fill: 'none', stroke: isOut ? outerCol : '#64748B', 'stroke-width': isOut ? 3 : 1.8, 'stroke-dasharray': isOut ? '5 4' : '' }, g);
      for (let k = 0; k < cnt; k++) {
        const a = -Math.PI / 2 + k * TAU / cnt;
        E('circle', { cx: Math.cos(a) * r, cy: Math.sin(a) * r, r: isOut ? 5.2 : 3.8, fill: isOut ? outerCol : '#CBD5E1' }, g);
      }
    });
    E('circle', { r: 14, fill: '#1E3A5F', stroke: SCI9.accent, 'stroke-width': 2 }, g);
    T(g, 0, 5, sym, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 108, lbl1, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 134, lbl2, { size: 17, weight: 700, anchor: 'middle', fill: outerCol, font: FB });
    return g;
  };
  const bLi = drawBohr(shG, -225, -24, 'Li', [2, 1], '#F87171', 'Li: 2, 1', 'Per 2 · Grp 1');
  const bCl = drawBohr(shG, 0, -24, 'Cl', [2, 8, 7], '#56D69B', 'Cl: 2, 8, 7', 'Per 3 · Grp 7');
  const bCa = drawBohr(shG, 225, -24, 'Ca', [2, 8, 8, 2], '#FFE45C', 'Ca: 2, 8, 8, 2', 'Per 4 · Grp 2');
  const heExc = chip(shG, 'EXCEPTION: Helium (2) has a FULL 1st shell → GROUP 0!', { size: 19, fill: '#0F766E', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(heExc, 0, 156);

  // 6. Worked Example 1: Potassium (Z=19, A=39) + Fluorine bonus
  const kSteps = sci9Steps(d.fg, 'WORKED EXAMPLE 1: POTASSIUM (Z = 19, A = 39)', [
    ['Protons & e⁻', '**19 protons** and **19 electrons** (neutral atom)'],
    ['Neutrons', 'Mass − Atomic = **39 − 19 = 20 neutrons**'],
    ['2,8,8,2 rule', 'Shells = **2, 8, 8, 1** (sum 2+8+8+1 = **19**!)'],
    ['Grp & Per', '4 shells → **Period 4** · 1 outer e⁻ → **Group 1**'],
    ['Quick check', 'Fluorine (A=19, Z=9) → **19 − 9 = 10 neutrons**'],
  ], { w: 720, stroke: SCI9.gold });

  // 7. Worked Example 2: Mystery Element X (Period 3, Group 6) + Al bonus
  const xSteps = sci9Steps(d.fg, 'WORKED EXAMPLE 2: ELEMENT X (PERIOD 3, GROUP 6)', [
    ['Period 3', '**3 occupied shells** → first two full (**2, 8, ...**)'],
    ['Group 6', '**6 outer electrons** → configuration **2, 8, 6**'],
    ['Atomic No.', 'Sum = **2 + 8 + 6 = 16** → **Sulfur (S)**!'],
    ['Bonus check', 'Aluminium (Z = 13) → **2, 8, 3** (Per 3, Grp 3)'],
  ], { w: 720, stroke: SCI9.accent });

  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('particles') - 0.05, { set: 'room', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('tile') - 0.05, { set: 'stage', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('isotopes') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('shells') - 0.05, { set: 'stage', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('kwork') - 0.05, { set: 'room', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('xwork') - 0.05, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(jumpG, at('jump') + 0.06, end('jump') + 0.2, 760, 380);
  d.pop(partG, at('particles') + 0.06, end('particles') + 0.2, 760, 380);
  d.pop(tileG, at('tile') + 0.06, end('tile') + 0.2, 760, 385);
  d.pop(isoG, at('isotopes') + 0.06, end('isotopes') + 0.2, 770, 385);
  d.pop(shG, at('shells') + 0.06, end('shells') + 0.2, 760, 385);
  d.pop(kSteps, at('kwork') + 0.06, end('kwork') + 0.2, 760, 385);
  d.pop(xSteps, at('xwork') + 0.06, end('xwork') + 0.25, 760, 385);

  return t => {
    d.upd(t);
    pRows.forEach((r, i) => op(r, P(t, mid('particles', 0.1 + i * 0.24), 0.3, pop)));
    op(tNote1, P(t, mid('tile', 0.38), 0.3, pop));
    op(tNote2, P(t, mid('tile', 0.14), 0.3, pop));
    op(tWarn, P(t, mid('tile', 0.58), 0.3, pop));
    op(isoAr, P(t, mid('isotopes', 0.48), 0.35, pop));
    [bLi, bCl, bCa].forEach((b, i) => op(b, P(t, mid('shells', 0.1 + i * 0.15), 0.35, pop)));
    op(heExc, P(t, mid('shells', 0.58), 0.35, pop));
    kSteps.step(P(t, at('kwork') + 0.12, Math.max(1, (end('kwork') - at('kwork')) * 0.78), linear) * 5.5);
    xSteps.step(P(t, at('xwork') + 0.12, Math.max(1, (end('xwork') - at('xwork')) * 0.75), linear) * 4.5);
  };
});
