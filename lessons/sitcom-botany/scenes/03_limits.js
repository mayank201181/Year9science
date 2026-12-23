/* Scene 3: Limiting factors, temperature denaturation & pondweed bubble-rate practical.
   Limiting factor definition + bakery bottleneck;
   Showpiece 1a: Animated Light Intensity & CO2 plateau graph (0.04% CO2 -> 30 vs 0.1% CO2 -> 52; 200 & 600 lux);
   Showpiece 1b: Animated Temperature curve peaking ~35 °C -> plunging >45 °C + warping enzyme active site (DENATURED);
   Singapore vertical hydroponic farms + midnight glasshouse CO2 shut-off;
   Showpiece 2: Animated Pondweed (Elodea / Cabomba) setup with LED lamp, NaHCO3, rising O2 bubbles & gas syringe;
   Worked Example: 46, 48, 19, 50 bubbles in 2 min -> drop 19 -> 48 / 2 = 24 bubbles/min. */
scene('limits', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('ms_wong'); d.who('spark'); d.who('helix'); d.who('neel'); d.who('beaker');

  // 1. Limiting factor definition + 3 factors
  const defG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, defG);
  T(defG, 0, -144, 'WHAT IS A LIMITING FACTOR?', { size: 25, weight: 800, anchor: 'middle', fill: SCI9.gold });
  T(defG, 0, -96, 'Whichever factor is in shortest supply holds back the rate!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -315, y: -62, width: 630, height: 78, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: SCI9.accent, 'stroke-width': 2.5 }, defG);
  T(defG, 0, -28, 'Bakery analogy: doubling bread (CO₂) makes zero difference', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(defG, 0, 2, 'if the room is pitch dark (light is the bottleneck)!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const facChips = [
    ['1. LIGHT INTENSITY', -215, '#FACC15'],
    ['2. CO₂ CONCENTRATION', 0, '#38BDF8'],
    ['3. TEMPERATURE', 215, '#FB923C'],
  ].map(([txt, x, col]) => {
    const ch = chip(defG, txt, { size: 18, fill: 'rgba(30,41,59,0.96)', stroke: col, sw: 3, color: col });
    tr(ch, x, 94);
    return ch;
  });

  // 2. Showpiece 1a: Animated Light Intensity & CO2 Plateau Graph (200 lux & 600 lux)
  const platG = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, platG);
  T(platG, 0, -178, 'LIMITING FACTOR GRAPH: LIGHT INTENSITY & CO₂ (25 °C)', { size: 21, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Axes: origin (-260, 125), x -> 290 (800 lux), y -> -125 (60 units)
  E('line', { x1: -260, y1: 125, x2: 295, y2: 125, stroke: '#E2E8F0', 'stroke-width': 3 }, platG);
  E('line', { x1: -260, y1: 125, x2: -260, y2: -130, stroke: '#E2E8F0', 'stroke-width': 3 }, platG);
  T(platG, 20, 174, 'Light intensity (lux)', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const yLbl = T(platG, -315, 0, 'Rate (units)', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  yLbl.setAttribute('transform', 'rotate(-90 -315 0)');
  // Ticks: 0, 200, 400, 600, 800 -> x = -260, -125, 10, 145, 280
  [[0, -260], [200, -125], [400, 10], [600, 145], [800, 280]].forEach(([v, x]) => {
    E('line', { x1: x, y1: 125, x2: x, y2: 133, stroke: '#94A3B8', 'stroke-width': 2 }, platG);
    T(platG, x, 152, String(v), { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });
  // Y ticks: 30 -> y = 0, 52 -> y = -92
  [[30, 0], [52, -92]].forEach(([v, y]) => {
    E('line', { x1: -268, y1: y, x2: -260, y2: y, stroke: '#94A3B8', 'stroke-width': 2 }, platG);
    T(platG, -276, y + 6, String(v), { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });
  // Low CO2 (0.04%) curve: 0 -> 30 at 400 lux, flat to 800 lux
  const lowC = E('path', { d: 'M-260,125 L-125,42 Q-57,0 10,0 L280,0', fill: 'none', stroke: '#94A3B8', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1' }, platG);
  // High CO2 (0.1%) curve: climbs to 52 at 800 lux
  const highC = E('path', { d: 'M-260,125 L10,-41 Q93,-92 145,-92 L280,-92', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5.5, pathLength: 1, 'stroke-dasharray': '1 1' }, platG);
  T(platG, 185, -108, '0.1% CO₂ (52 units)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(platG, 290, -14, '0.04% CO₂ (30)', { size: 17, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  // Highlight dots at 200 lux & 600 lux
  const pt200 = G(platG);
  E('circle', { cx: -125, cy: 42, r: 9, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, pt200);
  T(pt200, -108, 92, '200 lux: LIGHT limits', { size: 18, weight: 800, fill: '#56D69B' });
  const pt600 = G(platG);
  E('circle', { cx: 145, cy: 0, r: 9, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, pt600);
  const liftArr = arrow(pt600, 145, -10, 145, -84, { color: '#FFE45C', width: 4 });
  T(pt600, 145, 38, '600 lux (0.04%): CO₂ limits!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Showpiece 1b: Temperature Graph + Enzyme Active-Site Denaturation
  const tempG = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#FB923C', 'stroke-width': 4 }, tempG);
  T(tempG, 0, -178, 'TEMPERATURE & ENZYME DENATURATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FB923C' });
  // Graph left (x = -300..55)
  E('line', { x1: -295, y1: 118, x2: 55, y2: 118, stroke: '#E2E8F0', 'stroke-width': 3 }, tempG);
  E('line', { x1: -295, y1: 118, x2: -295, y2: -125, stroke: '#E2E8F0', 'stroke-width': 3 }, tempG);
  const tCurve = E('path', { d: 'M-285,108 Q-175,35 -105,-98 Q-72,-106 -46,-10 L-10,116', fill: 'none', stroke: '#FB923C', 'stroke-width': 5.5, pathLength: 1, 'stroke-dasharray': '1 1' }, tempG);
  E('line', { x1: -95, y1: -102, x2: -95, y2: 118, stroke: '#56D69B', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, tempG);
  E('circle', { cx: -95, cy: -100, r: 7, fill: '#56D69B' }, tempG);
  T(tempG, -95, -116, 'Optimum (~35 °C)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tempG, -95, 146, '35 °C', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(tempG, -10, 146, '45+ °C', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(tempG, -120, 178, 'Temperature (°C)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(tempG, -230, 32, 'More kinetic\nenergy', { size: 16, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB, lh: 21 });
  // Enzyme visual right (x = 90..330)
  E('rect', { x: 84, y: -126, width: 252, height: 244, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: '#EF4444', 'stroke-width': 2.5 }, tempG);
  T(tempG, 210, -94, 'ENZYME ACTIVE SITE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const enzShape = E('path', { d: '', fill: '#22C55E', stroke: '#DCFCE7', 'stroke-width': 3 }, tempG);
  const enzLbl = T(tempG, 210, 62, 'Fits substrate (35 °C)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(tempG, 210, 96, '✗ NEVER say “killed”!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const denStamp = sci9Stamp(d.fg, 'DENATURED!', '#EF4444');

  // 4. Singapore Vertical Hydroponic Farms & Glasshouse Night Rule
  const farmG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, farmG);
  T(farmG, 0, -150, 'SINGAPORE VERTICAL HYDROPONIC FARMS', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // 3 stacked LED grow trays left
  for (let i = 0; i < 3; i++) {
    const ty = -88 + i * 74;
    E('rect', { x: -308, y: ty, width: 270, height: 10, rx: 4, fill: '#A855F7' }, farmG);
    E('rect', { x: -308, y: ty + 10, width: 270, height: 36, fill: 'rgba(192,132,252,0.14)' }, farmG);
    for (let k = 0; k < 5; k++) E('circle', { cx: -280 + k * 54, cy: ty + 36, r: 13, fill: '#22C55E', stroke: '#86EFAC', 'stroke-width': 1.5 }, farmG);
    E('rect', { x: -314, y: ty + 46, width: 282, height: 12, rx: 4, fill: '#475569' }, farmG);
  }
  T(farmG, -173, 152, 'Red/blue LEDs · 24 °C · Enriched CO₂', { size: 17, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });
  // Right midnight glasshouse rule
  E('rect', { x: 10, y: -102, width: 318, height: 228, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: SCI9.gold, 'stroke-width': 3 }, farmG);
  T(farmG, 169, -62, 'GLASSHOUSE AT NIGHT?', { size: 21, weight: 800, anchor: 'middle', fill: SCI9.gold });
  T(farmG, 169, -18, 'Switch CO₂ generator OFF!', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(farmG, 169, 26, 'In darkness, LIGHT = 0 is\nalready the limiting factor.', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });
  T(farmG, 169, 96, 'Pumping CO₂ wastes money!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Showpiece 2: Animated Pondweed (Elodea / Cabomba) Practical Setup
  const pondG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, pondG);
  T(pondG, 0, -156, 'PONDWEED (ELODEA / CABOMBA) PRACTICAL', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // LED Lamp left
  const lampGlow = E('circle', { cx: -245, cy: 10, r: 70, fill: glow('#FFE45C') }, pondG);
  E('rect', { x: -292, y: -16, width: 42, height: 52, rx: 8, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2.5 }, pondG);
  E('polygon', { points: '-250,-16 -222,-34 -222,54 -250,36', fill: '#FDE047', opacity: 0.7 }, pondG);
  T(pondG, -255, 84, 'LED lamp\n(no heat!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 22 });
  // Beaker + pondweed shoot + rising O2 bubbles
  const pBk = beaker(pondG, 152, 182, { level: 0.84, liquid: '#0EA5E9', opacity: 0.42 }); tr(pBk, -55, 18);
  E('path', { d: 'M-55,95 L-55,-18', stroke: '#22C55E', 'stroke-width': 6, 'stroke-linecap': 'round' }, pondG);
  for (let i = 0; i < 5; i++) {
    const yy = 78 - i * 20;
    E('ellipse', { cx: -72, cy: yy, rx: 14, ry: 6, fill: '#4ADE80', transform: `rotate(-25 -72 ${yy})` }, pondG);
    E('ellipse', { cx: -38, cy: yy - 6, rx: 14, ry: 6, fill: '#4ADE80', transform: `rotate(25 -38 ${yy - 6})` }, pondG);
  }
  const o2Bub = bubbles(pondG, -70, -60, 30, 62, { n: 8, r: 5.5, speed: 0.6, color: '#BAE6FD', seed: 31 });
  T(pondG, -55, 146, 'NaHCO₃ solution (excess CO₂)', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  // Control & upgrade checklist right
  E('rect', { x: 46, y: -108, width: 284, height: 238, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: '#56D69B', 'stroke-width': 2.5 }, pondG);
  T(pondG, 188, -72, 'FAIR TEST CONTROLS', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pondG, 66, -32, '• Count **O₂ bubbles/min**\n• Better: **gas syringe** (cm³)\n• **NaHCO₃** = excess CO₂\n• **LED / water shield** = \n  constant temperature!', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 28 });

  // 6. Worked Example: Pondweed Bubble Rate Excluding Anomaly (46, 48, 19, 50)
  const pmSteps = sci9Steps(d.fg, 'WORKED EXAMPLE: PONDWEED RATE (LAMP AT 20 cm)', [
    ['4 Trials', '2 min counts: **46, 48, 19, and 50** bubbles'],
    ['Anomaly', '**19** is far too low — circle & **EXCLUDE 19**!'],
    ['Mean (2 m)', '**(46 + 48 + 50) ÷ 3 = 144 ÷ 3 = 48** bubbles'],
    ['Rate / min', '**48 ÷ 2 min = 24 bubbles/min**!'],
  ], { w: 720, stroke: SCI9.gold });

  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('plateau') - 0.05, { set: 'stage', cast: { spark: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('temp') - 0.05, { set: 'stage', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'annoyed' } } })
    .shot(at('farms') - 0.05, { set: 'room', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pondkit') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('pondmath') - 0.05, { set: 'stage', cast: { spark: { x: 200, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(defG, at('define') + 0.06, end('define') + 0.2, 760, 380);
  d.pop(platG, at('plateau') + 0.06, end('plateau') + 0.2, 765, 385);
  d.pop(tempG, at('temp') + 0.06, end('temp') + 0.2, 765, 385);
  d.pop(farmG, at('farms') + 0.06, end('farms') + 0.2, 760, 385);
  d.pop(pondG, at('pondkit') + 0.06, end('pondkit') + 0.2, 770, 385);
  d.pop(pmSteps, at('pondmath') + 0.06, end('pondmath') + 0.25, 760, 385);

  return t => {
    d.upd(t);
    facChips.forEach((c, i) => op(c, P(t, mid('define', 0.45 + i * 0.14), 0.3, pop)));
    const pLow = P(t, at('plateau') + 0.12, 1.4, ease);
    attr(lowC, 'stroke-dashoffset', 1 - pLow);
    const pHigh = P(t, mid('plateau', 0.48), 1.2, ease);
    attr(highC, 'stroke-dashoffset', 1 - pHigh);
    op(pt200, P(t, mid('plateau', 0.25), 0.3, pop));
    op(pt600, P(t, mid('plateau', 0.65), 0.3, pop));
    liftArr.set(P(t, mid('plateau', 0.68), 0.45, linear));
    // Temperature curve + enzyme morphing from intact notch to warped denatured blob
    const pTemp = P(t, at('temp') + 0.1, 1.5, ease);
    attr(tCurve, 'stroke-dashoffset', 1 - pTemp);
    const warp = P(t, mid('temp', 0.42), 0.8, ease);
    const notch = lerp(0, 26, warp);
    attr(enzShape, 'd', `M148,-46 L186,-46 L${(210 + notch * 0.6).toFixed(1)},${(-12 + notch).toFixed(1)} L234,-46 L272,-46 Q292,-10 272,26 Q210,${(40 - notch * 0.8).toFixed(1)} 148,26 Q128,-10 148,-46 Z`);
    attr(enzShape, 'fill', warp > 0.5 ? '#EF4444' : '#22C55E');
    setText(enzLbl, warp > 0.5 ? 'Warped active site (>45 °C)!' : 'Fits substrate (~35 °C)');
    const dSt = win(t, mid('temp', 0.56), end('temp') + 0.18, 0.15);
    op(denStamp, dSt);
    if (dSt > 0) { tr(denStamp, 975, 570, 0.65); denStamp.set(P(t, mid('temp', 0.56), 0.35, linear)); }
    op(lampGlow, 0.7 + 0.3 * wave(S.reduce ? 0 : t, 1.6));
    o2Bub.upd(S.reduce ? 0 : t, 1);
    pmSteps.step(P(t, at('pondmath') + 0.12, Math.max(1, (end('pondmath') - at('pondmath')) * 0.75), linear) * 4.6);
  };
});
