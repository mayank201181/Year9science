/* Scene 7: Quick-fire quiz + stinger (Neel fixes his sugar fair test with one beaker in the fridge
   and one on a Bunsen burner, only for Ms Wong to catch his missing safety goggles and the +2.5 g balance!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -190, width: 690, height: 380, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, 'NEEL’S “FIXED” FAIR TEST CHECK', { size: 26, weight: 800, anchor: 'middle', fill: SCI9.gold, ls: 1.5 });
  T(panel, 0, -82, '✓ 100 cm³ water   ✓ 5.0 g sugar   ✓ No stirring', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(panel, 0, -34, 'Fridge vs Bunsen burner — ONLY temperature changed!', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const catchBox = G(panel);
  E('rect', { x: -305, y: 2, width: 610, height: 112, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, catchBox);
  T(catchBox, 0, 44, '✗ NO SAFETY GOGGLES!', { size: 29, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(catchBox, 0, 88, '✗ BALANCE STILL READS +2.5 g EMPTY!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sub = T(panel, 0, 152, '“Press TARE first, Neel!” — Ms Wong', { size: 22, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const base = sci9QuizScene(S, {
    accent: SCI9.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci9Pop(panel, t, at('sting1'), 760, 395);
      op(catchBox, P(t, at('sting2'), 0.35, pop));
      op(sub, P(t, mid('sting2', 0.3), 0.35, linear));
    },
  });
  return base;
});
