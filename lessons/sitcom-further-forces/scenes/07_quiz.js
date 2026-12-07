/* Scene 7: Quick-fire quiz (5 Year 9 Forces questions with 4s timer) + callback stinger
   (Neel unveils his Redeemed Stunt Report: parachute decelerates downward, y-axis circled,
   1 m^2 = 10 000 cm^2, Clock = Anti-Clock, extension only, and 72 kg mass stays constant on the Moon ->
   Spark slams a green PHYSICS APPROVED! stamp on it!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, "NEEL'S REDEEMED STUNT REPORT", { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold, ls: 1 });

  // Left tile: Parachute + Motion Graphs + Moon Mass
  const leftTile = G(panel); tr(leftTile, -162, -26);
  E('rect', { x: -152, y: -68, width: 304, height: 136, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: SCI9.sky, 'stroke-width': 3.5 }, leftTile);
  T(leftTile, 0, -34, 'FORCES & GRAPHS', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(leftTile, 0, 4, 'Chute decelerates ↓ ✓', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(leftTile, 0, 40, 'Y-axis circled · 72 kg mass!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right tile: Pressure + Moments + Hooke's Law
  const rightTile = G(panel); tr(rightTile, 162, -26);
  E('rect', { x: -152, y: -68, width: 304, height: 136, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: '#56D69B', 'stroke-width': 3.5 }, rightTile);
  T(rightTile, 0, -34, 'PRESSURE, MOMENTS & SPRINGS', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(rightTile, 0, 4, '1 m² = 10 000 cm² ✓', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rightTile, 0, 40, 'Clock = Anti-Clock · e = extra!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const okStamp = sci9Stamp(panel, 'PHYSICS APPROVED!', '#56D69B');
  tr(okStamp, 0, 114, 0.76);

  const base = sci9QuizScene(S, {
    accent: SCI9.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci9Pop(panel, t, at('sting1'), 760, 395);
      op(leftTile, P(t, mid('sting1', 0.12), 0.35, pop));
      op(rightTile, P(t, mid('sting1', 0.50), 0.35, pop));
      const showOk = t >= mid('sting2', 0.45);
      if (showOk) okStamp.set(P(t, mid('sting2', 0.45), 0.35, linear));
      else op(okStamp, 0);
    },
  });
  return base;
});
