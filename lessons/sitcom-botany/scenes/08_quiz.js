/* Scene 8: Quick-fire quiz + callback stinger (Neel fixes his coordinates, flame-off ethanol, and quadrat,
   only for Ms Wong to catch that his random coordinates landed in the koi pond and he destarched the hibiscus for 3 weeks!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -190, width: 690, height: 380, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, 'NEEL’S “FIXED” BOTANY EXPEDITION', { size: 25, weight: 800, anchor: 'middle', fill: SCI9.gold, ls: 1.2 });
  T(panel, 0, -82, '✓ Random (x, y) coordinates   ✓ Bunsen OFF before ethanol', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(panel, 0, -36, '✓ Zero quadrats thrown over his shoulder!', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const catchBox = G(panel);
  E('rect', { x: -310, y: 2, width: 620, height: 112, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, catchBox);
  T(catchBox, 0, 44, '✗ COORDINATES LANDED IN THE KOI POND!', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(catchBox, 0, 88, '✗ DESTARCHED HIBISCUS FOR 3 WEEKS (NOT 24 h)!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sub = T(panel, 0, 152, '“Back to Lab S2, Neel!” — Ms Wong', { size: 22, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const base = sci9QuizScene(S, {
    accent: SCI9.emerald,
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
