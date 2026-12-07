/* Scene 7: Quick-fire quiz (5 Year 9 questions with 4s timer) + callback stinger
   (Neel unveils his redeemed Biology poster: 23+23=46, 25% coin toss, random mutation, touching-bar histogram ->
   Helix slams a green LAB S2 APPROVED! stamp on it!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, "NEEL'S REDEEMED BIOLOGY POSTER", { size: 25, weight: 800, anchor: 'middle', fill: SCI9.gold, ls: 1.5 });

  // Left tile: Chromosomes + Coin toss
  const leftTile = G(panel); tr(leftTile, -162, -26);
  E('rect', { x: -152, y: -68, width: 304, height: 136, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: SCI9.sky, 'stroke-width': 3.5 }, leftTile);
  T(leftTile, 0, -34, 'DNA & PUNNETT FIXED', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(leftTile, 0, 4, '23 + 23 = 46 (zygote)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(leftTile, 0, 40, 'Bb × Bb → 25% coin toss!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right tile: Natural Selection + Histogram
  const rightTile = G(panel); tr(rightTile, 162, -26);
  E('rect', { x: -152, y: -68, width: 304, height: 136, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: '#56D69B', 'stroke-width': 3.5 }, rightTile);
  T(rightTile, 0, -34, 'EVOLUTION & GRAPHS', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(rightTile, 0, 4, 'Random mutation (V-C-S-R-G)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rightTile, 0, 40, 'Height = touching-bar histogram', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const okStamp = sci9Stamp(panel, 'LAB S2 APPROVED!', '#56D69B');
  tr(okStamp, 0, 114, 0.78);

  const base = sci9QuizScene(S, {
    accent: SCI9.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci9Pop(panel, t, at('sting1'), 760, 395);
      op(leftTile, P(t, mid('sting1', 0.12), 0.35, pop));
      op(rightTile, P(t, mid('sting1', 0.56), 0.35, pop));
      const showOk = t >= mid('sting2', 0.45);
      if (showOk) okStamp.set(P(t, mid('sting2', 0.45), 0.35, linear));
      else op(okStamp, 0);
    },
  });
  return base;
});
