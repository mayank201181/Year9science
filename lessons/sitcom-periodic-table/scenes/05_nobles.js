/* Scene 5: Group 0 & the master trend map.
   Group 0 Noble Gases (He 2, Ne 2,8, Ar 2,8,8 — monatomic, inert, FULL outer shell!),
   Rising Boiling Points & Densities down Group 0 (He -269 -> Ne -246 -> Ar -186 -> Kr -153 °C),
   Everyday Noble Gas Trio (He airships vs H2, Ne glow signs, Ar bulbs & welding),
   SHOWPIECE: Grand 3-Group Master Matrix uniting Group 1, Group 7, and Group 0! */
scene('nobles', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('ms_wong'); d.who('spark'); d.who('helix'); d.who('beaker');

  // 1. Group 0 Noble Gases Bohr Rings (He, Ne, Ar) + Full Outer Shell rule
  const inG = G(d.fg);
  E('rect', { x: -358, y: -200, width: 716, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, inG);
  T(inG, 0, -154, 'GROUP 0: NOBLE GASES (MONATOMIC & INERT)', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const drawNoble = (cx, sym, shells, cfg, col) => {
    const g = G(inG); tr(g, cx, -26);
    const rs = [26, 44, 62];
    shells.forEach((cnt, si) => {
      const r = rs[si], isOut = si === shells.length - 1;
      E('circle', { r, fill: 'none', stroke: isOut ? col : '#64748B', 'stroke-width': isOut ? 3.2 : 1.8 }, g);
      for (let k = 0; k < cnt; k++) {
        const a = -Math.PI / 2 + k * TAU / cnt;
        E('circle', { cx: Math.cos(a) * r, cy: Math.sin(a) * r, r: isOut ? 5 : 3.5, fill: isOut ? col : '#CBD5E1' }, g);
      }
    });
    E('circle', { r: 14, fill: '#0F766E', stroke: '#5EEAD4', 'stroke-width': 2 }, g);
    T(g, 0, 5, sym, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 96, cfg, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 122, 'FULL shell!', { size: 17, weight: 800, anchor: 'middle', fill: col, font: FB });
    return g;
  };
  const nHe = drawNoble(-222, 'He', [2], 'He (2)', '#FFE45C');
  const nNe = drawNoble(0, 'Ne', [2, 8], 'Ne (2, 8)', '#38BDF8');
  const nAr = drawNoble(222, 'Ar', [2, 8, 8], 'Ar (2, 8, 8)', '#56D69B');
  const fullHook = chip(inG, 'Say “FULL OUTER SHELL” — NOT “8 outer electrons” (He has 2!)', { size: 18, fill: '#0F766E', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(fullHook, 0, 158);

  // 2. Group 0 Rising Boiling Point & Density Staircase
  const trG = G(d.fg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, trG);
  T(trG, 0, -144, 'DOWN GROUP 0: BOILING POINT & DENSITY INCREASE ↑', { size: 21, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const g0Bars = [
    ['He', '−269 °C', 110, '#38BDF8'],
    ['Ne', '−246 °C', 190, '#2DD4BF'],
    ['Ar', '−186 °C', 295, '#56D69B'],
    ['Kr', '−153 °C', 390, '#FFE45C'],
  ].map(([sym, bp, bw, col], i) => {
    const r = G(trG); tr(r, -295, -76 + i * 56);
    T(r, 0, 8, sym, { size: 24, weight: 800, fill: col });
    E('rect', { x: 54, y: -15, width: bw, height: 32, rx: 10, fill: col }, r);
    T(r, 70 + bw, 8, 'b.p. ' + bp, { size: 20, weight: 800, fill: '#FFFFFF', font: FB });
    return r;
  });
  T(trG, 0, 152, 'Heavier single atoms → stronger intermolecular attractions → higher b.p.!', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Everyday Noble Gas Trio
  const uG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, uG);
  T(uG, 0, -138, 'NOBLE GASES IN EVERYDAY LIFE', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const uCards = [
    [-222, 'HELIUM (He)', 'Balloons & airships:\nLow density +\nNON-FLAMMABLE\n(safer than H₂!)', '#FFE45C'],
    [0, 'NEON (Ne)', 'Glowing bright\nadvertising &\nshop signs', '#FB7185'],
    [222, 'ARGON (Ar)', 'Filament bulbs &\narc welding: inert\nshield blocks O₂!', '#38BDF8'],
  ].map(([x, hd, bd, col]) => {
    const g = G(uG); tr(g, x, 18);
    E('rect', { x: -102, y: -116, width: 204, height: 232, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -76, hd, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, -28, bd, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });
    return g;
  });

  // 4. SHOWPIECE: Grand 3-Group Master Matrix (Group 1 vs Group 7 vs Group 0)
  const matG = G(d.fg);
  E('rect', { x: -362, y: -202, width: 724, height: 404, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, matG);
  T(matG, 0, -156, 'ONE ATOMIC-SIZE RULE UNITES ALL THREE GROUPS!', { size: 21, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const cols = [
    [-232, 'GROUP 1', 'Alkali Metals', '#F87171', ['1 outer e⁻', 'LOSE 1 e⁻ (+1)', 'Reactivity ↑ down', 'm.p. DECREASES ↓', 'Soft metals']],
    [0, 'GROUP 7', 'Halogens', '#56D69B', ['7 outer e⁻', 'GAIN 1 e⁻ (−1)', 'Reactivity ↓ down', 'm.p./b.p. INCREASE ↑', 'Diatomic (X₂)']],
    [232, 'GROUP 0', 'Noble Gases', '#38BDF8', ['FULL outer shell', 'Keep electrons', 'INERT (unreactive)', 'b.p. INCREASES ↑', 'Monatomic gases']],
  ].map(([x, gNum, gName, col, lines]) => {
    const g = G(matG); tr(g, x, 14);
    E('rect', { x: -108, y: -136, width: 216, height: 292, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -96, gNum, { size: 23, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, -66, gName, { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    lines.forEach((ln, li) => T(g, 0, -22 + li * 40, ln, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    return g;
  });

  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('trend') - 0.05, { set: 'room', cast: { spark: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('uses') - 0.05, { set: 'stage', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('master') - 0.05, { set: 'stage', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(inG, at('inert') + 0.06, end('inert') + 0.2, 760, 385);
  d.pop(trG, at('trend') + 0.06, end('trend') + 0.2, 760, 385);
  d.pop(uG, at('uses') + 0.06, end('uses') + 0.2, 760, 380);
  d.pop(matG, at('master') + 0.06, end('master') + 0.25, 760, 385);

  return t => {
    d.upd(t);
    [nHe, nNe, nAr].forEach((n, i) => op(n, P(t, mid('inert', 0.1 + i * 0.16), 0.32, pop)));
    op(fullHook, P(t, mid('inert', 0.58), 0.3, pop));
    g0Bars.forEach((r, i) => op(r, P(t, mid('trend', 0.12 + i * 0.16), 0.28, pop)));
    uCards.forEach((c, i) => op(c, P(t, mid('uses', 0.12 + i * 0.24), 0.32, pop)));
    cols.forEach((c, i) => op(c, P(t, mid('master', 0.1 + i * 0.24), 0.32, pop)));
  };
});
