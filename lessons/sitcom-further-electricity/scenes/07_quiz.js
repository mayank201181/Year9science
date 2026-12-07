/* Scene 7: Quick-fire quiz (5 Year 9 Electricity questions with 4s timer) + callback stinger
   (Neel unveils his Redeemed Wiring Certificate: ammeter in series, parallel lowers R, L-U-R-D & T-U-R-D,
   bLue Left / bRown Right / sTriped Top, and ONLY electrons move -> Spark slams CIRCUIT CERTIFIED!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, "NEEL'S REDEEMED WIRING CERTIFICATE", { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold, ls: 1 });

  // Left tile: Circuits & Sensors
  const leftTile = G(panel); tr(leftTile, -162, -26);
  E('rect', { x: -152, y: -68, width: 304, height: 136, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: SCI9.sky, 'stroke-width': 3.5 }, leftTile);
  T(leftTile, 0, -34, 'CIRCUITS & OHM\'S LAW', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(leftTile, 0, 4, 'A Series · V Parallel ✓', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(leftTile, 0, 40, 'Parallel ↓R · LURD & TURD!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right tile: 3-Pin Plug & Static
  const rightTile = G(panel); tr(rightTile, 162, -26);
  E('rect', { x: -152, y: -68, width: 304, height: 136, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: '#56D69B', 'stroke-width': 3.5 }, rightTile);
  T(rightTile, 0, -34, '3-PIN PLUG & STATIC', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(rightTile, 0, 4, 'bLue L · bRown R · sTriped T ✓', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rightTile, 0, 40, 'Live Fuse · Electrons ONLY!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const okStamp = sci9Stamp(panel, 'CIRCUIT CERTIFIED!', '#56D69B');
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
