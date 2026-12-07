/* Scene 4: Xylem, Phloem, Transpiration & Bubble Potometer.
   90 m Gippsland Mountain Ash vs 30-storey HDB block (cohesion pull);
   Showpiece 1: Side-by-side animated Xylem (dead, lignin spirals, one-way UP) vs Phloem (living sieve plates, companion cells, two-way);
   Transpiration leaf-to-root stream chain; 4 environmental factors dashboard;
   Worked Example: Humid Singapore (88%) vs Dry Gippsland (35%) water-vapour concentration gradient;
   Showpiece 2: Animated Bubble Potometer (underwater slanted stem cut, petroleum jelly seal, moving air bubble);
   Worked Example: Still air 18/6 = 3 mm/min vs Fan 42/6 = 7 mm/min -> +133%. */
scene('transport', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark'); d.who('neel');

  // 1. 90 m Gippsland Mountain Ash vs 30-storey HDB block
  const tallG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, tallG);
  T(tallG, 0, -160, '90-METRE GIPPSLAND MOUNTAIN ASH — NO PUMP!', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // HDB tower left
  E('rect', { x: -275, y: -102, width: 88, height: 226, rx: 6, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, tallG);
  for (let r = 0; r < 9; r++) for (let c = 0; c < 3; c++) E('rect', { x: -262 + c * 24, y: -90 + r * 22, width: 14, height: 12, rx: 2, fill: '#7DD3FC', opacity: 0.7 }, tallG);
  T(tallG, -231, 152, '30-storey HDB', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Towering Eucalyptus tree middle
  E('rect', { x: -96, y: -74, width: 28, height: 198, rx: 5, fill: '#78350F', stroke: '#D97706', 'stroke-width': 2 }, tallG);
  E('circle', { cx: -82, cy: -86, r: 44, fill: '#15803D', stroke: '#4ADE80', 'stroke-width': 2.5 }, tallG);
  // Rising cohesive water dots up the trunk
  const cohDots = [];
  for (let i = 0; i < 6; i++) cohDots.push(E('circle', { cx: -82, cy: 110 - i * 32, r: 5.5, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 1.5 }, tallG));
  T(tallG, -82, 152, '90+ m Eucalyptus', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // Right explanation card
  E('rect', { x: 16, y: -102, width: 310, height: 226, rx: 16, fill: 'rgba(30,41,59,0.94)', stroke: SCI9.sky, 'stroke-width': 2.5 }, tallG);
  T(tallG, 171, -60, 'HOW WATER CLIMBS 90 m', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(tallG, 36, -18, '• Sun evaporates water\n  from top leaves.\n• Water molecules stick\n  together (**cohesion**).\n• Pulls one continuous\n  column up the xylem!', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 27 });

  // 2. Showpiece 1: Side-by-side Xylem & Phloem Cutaway (persists across xylem & phloem)
  const vascG = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, vascG);
  T(vascG, -180, -176, 'XYLEM (XY GOES HIGH!)', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(vascG, 180, -176, 'PHLOEM (Ph = FOOD!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 0, y1: -195, x2: 0, y2: 195, stroke: '#334155', 'stroke-width': 2.5 }, vascG);

  // Left half: Xylem tube + lignin spirals + rising blue water droplets
  const xylHalf = G(vascG);
  E('rect', { x: -322, y: -136, width: 76, height: 254, rx: 8, fill: 'rgba(56,189,248,0.16)', stroke: '#EF4444', 'stroke-width': 5 }, xylHalf);
  for (let i = 0; i < 6; i++) {
    const yy = -114 + i * 42;
    E('line', { x1: -322, y1: yy, x2: -246, y2: yy + 18, stroke: '#F87171', 'stroke-width': 3.5, opacity: 0.8 }, xylHalf);
  }
  const xylDrops = [];
  for (let i = 0; i < 5; i++) xylDrops.push(E('circle', { cx: -284, cy: 100 - i * 48, r: 7, fill: '#38BDF8' }, xylHalf));
  T(xylHalf, -228, -108, '**ONE-WAY UP**\nRoots → Leaves\n\n• **Water + minerals**\n  (nitrates, Mg)\n• **Dead, hollow**\n  (NO end walls)\n• **Lignin** rings\n• **Passive** pull', { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB, lh: 24 });
  T(xylHalf, -180, 166, 'Process: TRANSPIRATION STREAM', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Right half: Phloem living sieve tube + sieve plates + companion cell + two-way sugar dots
  const phlHalf = G(vascG);
  E('rect', { x: 28, y: -136, width: 74, height: 254, rx: 8, fill: 'rgba(245,183,49,0.16)', stroke: '#22C55E', 'stroke-width': 4 }, phlHalf);
  // Perforated sieve plates
  [-46, 38].forEach(yy => E('line', { x1: 28, y1: yy, x2: 102, y2: yy, stroke: '#4ADE80', 'stroke-width': 4, 'stroke-dasharray': '7 6' }, phlHalf));
  // Companion cell beside sieve tube with mitochondria
  E('rect', { x: 102, y: -136, width: 32, height: 254, rx: 6, fill: 'rgba(34,197,94,0.18)', stroke: '#4ADE80', 'stroke-width': 2.5 }, phlHalf);
  E('ellipse', { cx: 118, cy: -72, rx: 8, ry: 15, fill: '#FB923C' }, phlHalf);
  E('ellipse', { cx: 118, cy: 62, rx: 8, ry: 15, fill: '#FB923C' }, phlHalf);
  const phlUp = [], phlDn = [];
  for (let i = 0; i < 4; i++) {
    phlUp.push(E('circle', { cx: 50, cy: 96 - i * 56, r: 6.5, fill: '#FFE45C' }, phlHalf));
    phlDn.push(E('circle', { cx: 80, cy: -112 + i * 56, r: 6.5, fill: '#F59E0B' }, phlHalf));
  }
  T(phlHalf, 152, -108, '**BOTH WAYS**\nUp & Down!\n\n• **Dissolved sugars**\n  (sucrose + amino)\n• **Living** cells +\n  **sieve plates**\n• **Companion cells**\n  supply **ATP**!', { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
  T(phlHalf, 180, 166, 'Process: TRANSLOCATION', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Transpiration Stream Chain (Evaporation -> Diffusion -> Xylem Pull -> Root Osmosis)
  const strSteps = sci9Steps(d.fg, 'THE TRANSPIRATION STREAM (4 LINKED STEPS)', [
    ['1. Evaporate', 'Water **evaporates** off spongy mesophyll walls'],
    ['2. Diffusion', 'Vapour **diffuses** out through open **stomata**'],
    ['3. Xylem Pull', 'Lower pressure pulls water column up **xylem**'],
    ['4. Osmosis', 'Soil water enters **root hair cells** by **osmosis**'],
  ], { w: 720, stroke: SCI9.sky });

  // 4. Four Environmental Factors Increasing Transpiration
  const f4G = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, f4G);
  T(f4G, 0, -150, '4 FACTORS THAT SPEED UP TRANSPIRATION', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const f4Cards = [
    [-168, -46, '1. HIGHER TEMP ↑', 'More kinetic energy →\nfaster evaporation & diffusion', '#FB923C'],
    [168, -46, '2. BRIGHTER LIGHT ↑', 'Stomata open wider for CO₂ →\nmore water vapour escapes', '#FACC15'],
    [-168, 96, '3. FASTER WIND ↑', 'Sweeps humid air away →\nsteeper gradient outside leaf', '#38BDF8'],
    [168, 96, '4. LOWER HUMIDITY ↑', 'Drier air → steeper water-\nvapour concentration gradient', '#56D69B'],
  ].map(([x, y, head, body, col]) => {
    const g = G(f4G); tr(g, x, y);
    E('rect', { x: -156, y: -58, width: 312, height: 118, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -24, head, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 12, body, { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
    return g;
  });

  // 5. Singapore (88%) vs Gippsland (35%) Humidity Comparison
  const humCmp = sci9Compare(d.fg,
    { title: 'SHOOT A · SINGAPORE (88%)', body: 'Humid tropical air (**22 °C**)\nInside leaf (~100%) vs **88%**\n**Shallow** water-vapour\nconcentration gradient\n→ **Slower** transpiration!', col: SCI9.sky },
    { title: 'SHOOT B · GIPPSLAND (35%)', body: 'Dry air (**22 °C**)\nInside leaf (~100%) vs **35%**\n**STEEPER** water-vapour\nconcentration gradient\n→ **Loses mass FASTER!**', col: SCI9.good },
    { w: 720 });

  // 6. Showpiece 2: Animated Bubble Potometer Setup
  const potG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, potG);
  T(potG, 0, -156, 'BUBBLE POTOMETER: MEASURES WATER UPTAKE', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Leafy shoot left -> rubber seal -> horizontal capillary tube -> water beaker right
  E('path', { d: 'M-220,24 L-220,-54', stroke: '#22C55E', 'stroke-width': 7, 'stroke-linecap': 'round' }, potG);
  const pLf1 = leaf(potG, 0.38, { color: '#4ADE80' }); tr(pLf1, -220, -40, 1, -35);
  const pLf2 = leaf(potG, 0.38, { color: '#4ADE80' }); tr(pLf2, -220, -34, 1, -145);
  E('rect', { x: -234, y: 12, width: 28, height: 22, rx: 4, fill: '#F59E0B', stroke: '#FFE45C', 'stroke-width': 2 }, potG);
  // Capillary tube + water fill
  E('path', { d: 'M-220,34 L-220,66 L220,66 L220,104', fill: 'none', stroke: '#38BDF8', 'stroke-width': 12, 'stroke-linejoin': 'round' }, potG);
  E('path', { d: 'M-220,34 L-220,66 L220,66 L220,104', fill: 'none', stroke: '#E0F2FE', 'stroke-width': 2.5, 'stroke-linejoin': 'round', opacity: 0.7 }, potG);
  // Ruler ticks under capillary tube
  for (let i = 0; i <= 10; i++) {
    const rx = -170 + i * 34;
    E('line', { x1: rx, y1: 76, x2: rx, y2: 88, stroke: '#CBD5E1', 'stroke-width': 2 }, potG);
  }
  T(potG, 0, 108, 'Capillary ruler scale (mm)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Moving air bubble inside capillary tube
  const airBub = E('ellipse', { cx: 140, cy: 66, rx: 12, ry: 5.5, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 2 }, potG);
  const bubLbl = T(potG, 140, 44, 'Air bubble ←', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Beaker reservoir at right
  const resBk = beaker(potG, 74, 84, { level: 0.75, liquid: '#38BDF8', marks: false }); tr(resBk, 220, 120);
  // Rules top right
  E('rect', { x: -96, y: -118, width: 430, height: 122, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: '#56D69B', 'stroke-width': 2.5 }, potG);
  T(potG, -78, -84, '• Measures **water uptake** (~98–99% transpired)\n• Cut stem **underwater at a slant** (no air locks!)\n• Seal joints airtight with **petroleum jelly**', { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 29 });
  T(potG, -18, 166, 'Rate = distance moved ÷ time  (mm/min)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 7. Worked Example: Potometer Still Air vs Fan (+133%)
  const potMath = sci9Steps(d.fg, 'WORKED EXAMPLE: POTOMETER STILL AIR vs FAN', [
    ['Still Air', '**18 mm** in **6 min** → **18 ÷ 6 = 3 mm/min**'],
    ['Fan ON', '**42 mm** in **6 min** → **42 ÷ 6 = 7 mm/min**'],
    ['Increase', '**7 − 3 = 4 mm/min** faster with moving air'],
    ['% Change', '**(4 ÷ 3) × 100 ≈ 133%** (steeper gradient!)'],
  ], { w: 720, stroke: SCI9.gold });

  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('xylem') - 0.05, { set: 'stage', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('phloem') - 0.05, { set: 'stage', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('stream') - 0.05, { set: 'room', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('factors') - 0.05, { set: 'stage', cast: { spark: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('gradient') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('potometer') - 0.05, { set: 'stage', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('potomath') - 0.05, { set: 'stage', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(tallG, at('tall') + 0.06, end('tall') + 0.2, 760, 385);
  d.pop(vascG, at('xylem') + 0.06, end('phloem') + 0.2, 765, 385);
  d.pop(strSteps, at('stream') + 0.06, end('stream') + 0.2, 760, 385);
  d.pop(f4G, at('factors') + 0.06, end('factors') + 0.2, 760, 385);
  d.pop(humCmp, at('gradient') + 0.06, end('gradient') + 0.2, 770, 385);
  d.pop(potG, at('potometer') + 0.06, end('potometer') + 0.2, 760, 385);
  d.pop(potMath, at('potomath') + 0.06, end('potomath') + 0.25, 760, 385);

  return t => {
    d.upd(t);
    cohDots.forEach((c, i) => {
      const f = ((S.reduce ? 0.3 : t * 0.45) + i / 6) % 1;
      attr(c, 'cy', 112 - f * 184);
    });
    op(xylHalf, P(t, at('xylem') + 0.08, 0.35, linear));
    op(phlHalf, P(t, at('phloem') + 0.08, 0.35, linear));
    xylDrops.forEach((c, i) => {
      const f = ((S.reduce ? 0.4 : t * 0.5) + i / 5) % 1;
      attr(c, 'cy', 108 - f * 234);
    });
    phlUp.forEach((c, i) => {
      const f = ((S.reduce ? 0.4 : t * 0.42) + i / 4) % 1;
      attr(c, 'cy', 108 - f * 234);
    });
    phlDn.forEach((c, i) => {
      const f = ((S.reduce ? 0.4 : t * 0.42) + i / 4) % 1;
      attr(c, 'cy', -126 + f * 234);
    });
    strSteps.step(P(t, at('stream') + 0.12, Math.max(1, (end('stream') - at('stream')) * 0.72), linear) * 4.6);
    f4Cards.forEach((c, i) => op(c, P(t, mid('factors', 0.08 + i * 0.19), 0.3, pop)));
    const bx = lerp(140, -110, P(t, at('potometer') + 0.4, 3.6, linear));
    attr(airBub, 'cx', bx);
    attr(bubLbl, 'x', bx);
    potMath.step(P(t, at('potomath') + 0.12, Math.max(1, (end('potomath') - at('potomath')) * 0.72), linear) * 4.6);
  };
});
