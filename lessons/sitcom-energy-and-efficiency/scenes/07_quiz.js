/* Scene 7: Quick-fire quiz (5 Year 9 questions with 4s timer) + callback stinger
   (Neel unveils his redeemed Eco-Gadget Blueprint: 80% LED under 100%, shiny silver vacuum flask,
   SI units audited, Tengeh floating solar, warm less-dense air rises ->
   Spark slams a green CONSERVATION APPROVED! stamp on it!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, "NEEL'S REDEEMED ECO-GADGET BLUEPRINT", { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold, ls: 1 });

  // Left tile: Efficiency + Shiny Silver Flask
  const leftTile = G(panel); tr(leftTile, -162, -26);
  E('rect', { x: -152, y: -68, width: 304, height: 136, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: SCI9.sky, 'stroke-width': 3.5 }, leftTile);
  T(leftTile, 0, -34, 'EFFICIENCY & THERMAL', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(leftTile, 0, 4, '80% LED  (≤ 100% ✓)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(leftTile, 0, 40, 'Shiny silver vacuum flask!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right tile: Units + Tengeh Solar + Convection
  const rightTile = G(panel); tr(rightTile, 162, -26);
  E('rect', { x: -152, y: -68, width: 304, height: 136, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: '#56D69B', 'stroke-width': 3.5 }, rightTile);
  T(rightTile, 0, -34, 'UNITS & CLEAN POWER', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(rightTile, 0, 4, 'SI units + Tengeh solar', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rightTile, 0, 40, 'Warm less-dense air rises!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const okStamp = sci9Stamp(panel, 'CONSERVATION APPROVED!', '#56D69B');
  tr(okStamp, 0, 114, 0.72);

  const base = sci9QuizScene(S, {
    accent: SCI9.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci9Pop(panel, t, at('sting1'), 760, 395);
      op(leftTile, P(t, mid('sting1', 0.12), 0.35, pop));
      op(rightTile, P(t, mid('sting1', 0.54), 0.35, pop));
      const showOk = t >= mid('sting2', 0.45);
      if (showOk) okStamp.set(P(t, mid('sting2', 0.45), 0.35, linear));
      else op(okStamp, 0);
    },
  });
  return base;
});
