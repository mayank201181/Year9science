/* Scene 7: Quick-fire quiz + callback stinger (Neel fixes Helium to Group 0 and Potassium to 2,8,8,1,
   then drops a piece of potassium into his water bottle for a "gentle fizz" — lilac flame bursts out!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -190, width: 690, height: 380, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -140, 'NEEL’S “FIXED” PERIODIC TABLE CHECK', { size: 25, weight: 800, anchor: 'middle', fill: SCI9.gold, ls: 1.2 });
  T(panel, 0, -86, '✓ Helium (2) → Group 0    ✓ Potassium → 2, 8, 8, 1', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(panel, 0, -40, '“Just a tiny piece of potassium in my water bottle…”', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const catchBox = G(panel);
  E('rect', { x: -305, y: -4, width: 610, height: 118, rx: 16, fill: 'rgba(168,85,247,0.2)', stroke: '#C084FC', 'stroke-width': 3.5 }, catchBox);
  // Lilac flame graphic on left of catchBox
  const fl = G(catchBox); tr(fl, -235, 84);
  E('ellipse', { cx: 0, cy: -34, rx: 30, ry: 38, fill: glow('#C084FC') }, fl);
  E('path', { d: 'M0,0 C-18,-18 -14,-48 0,-64 C14,-48 18,-18 0,0 Z', fill: '#C084FC', stroke: '#F3E8FF', 'stroke-width': 2 }, fl);
  E('path', { d: 'M0,-4 C-8,-14 -7,-30 0,-42 C7,-30 8,-14 0,-4 Z', fill: '#FAF5FF' }, fl);
  T(catchBox, 32, 42, 'LILAC FLAME ALERT!', { size: 30, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(catchBox, 32, 86, '2K + 2H₂O → 2KOH + H₂  (VIOLENT!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sub = T(panel, 0, 152, '“Safety screen UP, Lab S2!” — Ms Wong', { size: 22, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const base = sci9QuizScene(S, {
    accent: SCI9.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci9Pop(panel, t, at('sting1'), 760, 395);
      op(catchBox, P(t, at('sting2'), 0.35, pop));
      tr(fl, -235, 84, S.reduce ? 1 : 1 + 0.1 * Math.sin(t * 15));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
