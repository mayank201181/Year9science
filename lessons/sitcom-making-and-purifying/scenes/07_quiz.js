/* Scene 7: Quick-fire quiz (5 Year 9 questions with 4s timer) + callback stinger
   (Neel unveils his redeemed copper(II) sulfate bench tray — sparkling blue hydrated crystals +
   proper pencil-baseline chromatogram — and Beaker slams a green PURE FULL MARKS! stamp!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, "NEEL'S REDEEMED LAB S2 BENCH", { size: 25, weight: 800, anchor: 'middle', fill: SCI9.gold, ls: 1.5 });

  // Left tile: Pure blue CuSO4 crystals
  const leftTile = G(panel); tr(leftTile, -162, -24);
  E('rect', { x: -152, y: -74, width: 304, height: 148, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: SCI9.sky, 'stroke-width': 3.5 }, leftTile);
  T(leftTile, 0, -44, 'COPPER(II) SULFATE FIXED', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const cL = ep5Crystal(leftTile, 0.72); tr(cL, -46, 2);
  const cC = ep5Crystal(leftTile, 0.88); tr(cC, 0, -6);
  const cR = ep5Crystal(leftTile, 0.70); tr(cR, 46, 4);
  T(leftTile, 0, 56, 'Excess CuO → Filter → Cool slowly!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right tile: Pencil-baseline chromatogram
  const rightTile = G(panel); tr(rightTile, 162, -24);
  E('rect', { x: -152, y: -74, width: 304, height: 148, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: '#56D69B', 'stroke-width': 3.5 }, rightTile);
  T(rightTile, 0, -44, 'CHROMATOGRAPHY FIXED', { size: 16.5, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  E('rect', { x: -112, y: -26, width: 66, height: 84, rx: 4, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2 }, rightTile);
  E('rect', { x: -110, y: 44, width: 62, height: 12, fill: 'rgba(56,189,248,0.45)' }, rightTile);
  E('line', { x1: -112, y1: 36, x2: -46, y2: 36, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '4 2' }, rightTile);
  E('circle', { cx: -79, cy: 4, r: 7, fill: '#14B8A6' }, rightTile);
  T(rightTile, 46, -2, '✓ Pencil baseline', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(rightTile, 46, 24, '✓ Solvent below', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(rightTile, 46, 50, '✓ 0 < Rf < 1', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const okStamp = sci9Stamp(panel, 'PURE FULL MARKS!', '#56D69B');
  tr(okStamp, 0, 118, 0.78);

  const base = sci9QuizScene(S, {
    accent: SCI9.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci9Pop(panel, t, at('sting1'), 760, 395);
      op(leftTile, P(t, mid('sting1', 0.12), 0.35, pop));
      op(rightTile, P(t, mid('sting2', 0.08), 0.35, pop));
      const showOk = t >= mid('sting2', 0.45);
      if (showOk) okStamp.set(P(t, mid('sting2', 0.45), 0.35, linear));
      else op(okStamp, 0);
    },
  });
  return base;
});
