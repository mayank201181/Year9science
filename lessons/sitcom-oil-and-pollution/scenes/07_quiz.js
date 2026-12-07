/* Scene 7: Quick-fire quiz (5 Year 9 questions with 4s timer) + callback stinger
   (Neel unveils his redeemed Jurong Island showcase — HOT 350 C bottom to COOL 25 C top tower,
   roaring blue Bunsen flame, ethene turning orange bromine water COLOURLESS, and hydrocarbon ONLY poster —
   and Beaker slams a green REFINERY MASTERED! stamp!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -348, y: -198, width: 696, height: 396, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -146, "NEEL'S REDEEMED JURONG ISLAND SHOWCASE", { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold, ls: 1 });

  // Left tile: Right-way-up Column + Blue Bunsen
  const leftTile = G(panel); tr(leftTile, -166, -24);
  E('rect', { x: -156, y: -76, width: 312, height: 152, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: SCI9.sky, 'stroke-width': 3.5 }, leftTile);
  T(leftTile, 0, -48, 'TOWER & FLAME FIXED', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const okTow = ep6TowerMini(leftTile, 0.48, false); tr(okTow, -96, 4);
  const okBun = bunsen(leftTile, 0.32); tr(okBun, 84, 34); okBun.set('blue');
  T(leftTile, -10, -14, 'COOL 25 °C', { size: 13.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(leftTile, -10, 28, 'HOT 350 °C', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(leftTile, 0, 62, 'Physical separation · Complete O₂!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right tile: Ethene + Bromine Water -> COLOURLESS + ONLY poster
  const rightTile = G(panel); tr(rightTile, 166, -24);
  E('rect', { x: -156, y: -76, width: 312, height: 152, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: '#56D69B', 'stroke-width': 3.5 }, rightTile);
  T(rightTile, 0, -48, 'TESTS & RULES FIXED', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const okTube = testTube(rightTile, 36, 94, { level: 0.58, liquid: '#CBD5E1', opacity: 0.32 }); tr(okTube, -94, 8);
  T(rightTile, 38, -12, '✓ Orange → COLOURLESS', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(rightTile, 38, 16, '✓ Hydrocarbon: C & H ONLY', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(rightTile, 38, 44, '✓ C → H → O balanced!', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const okStamp = sci9Stamp(panel, 'REFINERY MASTERED!', '#56D69B');
  tr(okStamp, 0, 118, 0.78);

  const base = sci9QuizScene(S, {
    accent: SCI9.accent,
    extra: t => {
      okBun.upd(t);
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
