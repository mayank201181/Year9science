/* Scene 5: Renewable & non-renewable energy resources.
   Non-renewable vs Renewable split -> Fossil fuels trade-offs ->
   Nuclear myth smasher (NON-RENEWABLE + ZERO CO2) -> Solar & Wind comparison ->
   Hydroelectric, Geothermal & Biomass matrix ->
   SHOWPIECE Singapore Clean Energy (95% natural gas -> Tengeh Reservoir 60 MW floating solar + pumped storage) ->
   Two-Axis Evaluation exam strategy. */
scene('resources', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Non-Renewable vs Renewable Split ('split') */
  const splitCmp = sci9Compare(d.fg,
    { title: 'NON-RENEWABLE (FINITE)', col: SCI9.bad, body: 'Will eventually **run out** (cannot replenish on a human timescale).\n\n• **Coal, oil, natural gas** (fossil fuels)\n• **Nuclear (uranium)**' },
    { title: 'RENEWABLE (REPLENISHED)', col: SCI9.good, body: 'Naturally **replenished** as fast as (or faster than) we use them.\n\n• **Solar, wind, hydroelectric**\n• **Tidal, wave, geothermal, biomass**' },
    { w: 720 }
  );

  /* 2. Fossil Fuels Trade-Off ('fossil') */
  const fosCmp = sci9Compare(d.fg,
    { title: '✓  FOSSIL FUEL ADVANTAGES', col: SCI9.good, body: '• **Reliable** 24/7 power output\n• High energy density\n• Natural gas plants **start up fast** to meet demand' },
    { title: '✗  FOSSIL FUEL LIMITATIONS', col: SCI9.bad, body: '• **Finite** — will run out\n• Emit **CO₂** (major greenhouse gas → global warming)\n• Gases cause **acid rain**' },
    { w: 720 }
  );

  /* 3. Nuclear Myth Smasher ('nuclear') */
  const nucPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, nucPanel);
  T(nucPanel, 0, -172, 'NUCLEAR POWER: ZERO CO₂  ≠  RENEWABLE!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const nBadge1 = ep7Pill(nucPanel, '✗  NON-RENEWABLE (Uranium is finite)', { size: 20, stroke: '#FF6B6B', color: '#FCA5A5', w: 580 }); tr(nBadge1, 0, -106);
  const nBadge2 = ep7Pill(nucPanel, '✓  ZERO CO₂ emitted during operation', { size: 20, stroke: '#56D69B', color: '#56D69B', w: 580 }); tr(nBadge2, 0, -34);

  E('rect', { x: -318, y: 20, width: 304, height: 158, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, nucPanel);
  T(nucPanel, -166, 56, 'KEY ADVANTAGES', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nucPanel, -166, 94, '• Huge, reliable output\n• Zero CO₂ in operation', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });

  E('rect', { x: 14, y: 20, width: 304, height: 158, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, nucPanel);
  T(nucPanel, 166, 56, 'KEY LIMITATIONS', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(nucPanel, 166, 94, '• Radioactive waste\n• High decommissioning cost\n• Finite uranium ore', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });

  /* 4. Solar & Wind ('solarwind') */
  const swCmp = sci9Compare(d.fg,
    { title: 'SOLAR (PV PANELS)', col: SCI9.gold, body: '✓ Silent, zero **CO₂**, scales from rooftops to farms\n\n✗ **Intermittent** — no output at night; depends on weather' },
    { title: 'WIND TURBINES', col: SCI9.sky, body: '✓ Low running cost, zero **CO₂** in operation\n\n✗ **Unreliable** when calm; visual & noise concerns' },
    { w: 720 }
  );

  /* 5. Hydroelectric, Geothermal & Biomass ('hydrogeo') */
  const hgPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, hgPanel);
  T(hgPanel, 0, -176, 'HYDROELECTRIC, GEOTHERMAL & BIOMASS', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const HG = [
    ['Hydroelectric', '✓ Reliable, fast start-up, zero CO₂', '✗ Floods valleys, disrupts rivers; needs hills', '#38BDF8'],
    ['Geothermal', '✓ 24/7 reliable baseload, zero/very low CO₂', '✗ Best sites are in volcanically active regions', '#FF8A3D'],
    ['Biomass', '✓ Reliable, uses organic waste (~carbon-neutral)', '✗ Needs large land area; local air pollution', '#56D69B'],
  ];
  const hgRows = HG.map(([nm, pro, con, col], i) => {
    const g = G(hgPanel), y = -132 + i * 112;
    E('rect', { x: -324, y, width: 648, height: 96, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -300, y + 30, nm, { size: 20, weight: 800, fill: col });
    T(g, -300, y + 58, pro, { size: 16.5, weight: 700, fill: '#BBF7D0', font: FB });
    T(g, -300, y + 82, con, { size: 16.5, weight: 700, fill: '#FECACA', font: FB });
    return g;
  });

  /* 6. SHOWPIECE: Singapore Clean Energy & Tengeh Reservoir Floating Solar ('singapore') */
  const sgPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, sgPanel);
  T(sgPanel, 0, -182, 'SINGAPORE ENERGY: TENGEH RESERVOIR FLOATING SOLAR', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Reservoir water + animated sun + floating solar panels
  const sgSun = sun(sgPanel, 30); tr(sgSun, -264, -108);
  E('rect', { x: -318, y: -62, width: 636, height: 112, rx: 14, fill: linGrad('#0C4A6E', '#082F49', true), stroke: '#38BDF8', 'stroke-width': 2.5 }, sgPanel);
  // 5 floating PV panels bobbing gently on reservoir water
  const pvPanels = [];
  for (let i = 0; i < 5; i++) {
    const g = G(sgPanel);
    E('polygon', { points: '-42,-16 42,-16 52,14 -32,14', fill: '#1E3A8A', stroke: '#93C5FD', 'stroke-width': 2 }, g);
    E('line', { x1: -14, y1: -16, x2: -4, y2: 14, stroke: '#60A5FA', 'stroke-width': 1.5 }, g);
    E('line', { x1: 14, y1: -16, x2: 24, y2: 14, stroke: '#60A5FA', 'stroke-width': 1.5 }, g);
    E('line', { x1: -37, y1: 0, x2: 47, y2: 0, stroke: '#60A5FA', 'stroke-width': 1.5 }, g);
    pvPanels.push({ g, bx: -212 + i * 106, ph: i * 0.7 });
  }
  T(sgPanel, 0, 32, 'Water cools panels → higher efficiency!   45 ha · 122 000 panels · 60 MW', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Bottom 2 callouts: SG mix + Pumped storage
  E('rect', { x: -318, y: 66, width: 306, height: 126, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: SCI9.gold, 'stroke-width': 2.5 }, sgPanel);
  T(sgPanel, -165, 100, 'SINGAPORE REALITY', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sgPanel, -165, 132, '~95% natural gas today;\nlittle spare land, weak wind\n→ floating solar + imports!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 21 });

  E('rect', { x: 12, y: 66, width: 306, height: 126, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, sgPanel);
  T(sgPanel, 165, 100, 'BATTERY STORAGE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sgPanel, 165, 132, 'Spare midday solar charges\nbatteries (chemical store) →\npower for the evening peak!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 21 });

  /* 7. Two-Axis Evaluation Strategy ('eval') */
  const evalCard = sci9Card(d.fg, '**EXAM STRATEGY: TWO-AXIS EVALUATION**\nWhenever comparing energy resources, ALWAYS include:\n\n1. **Environmental factor** — CO₂ emissions, habitat loss, radioactive waste\n2. **Practical factor** — reliability / intermittency, cost, location', {
    w: 700, size: 24, stroke: SCI9.gold, boldFill: '#56D69B', tab: 'FULL-MARK HABIT', tabCol: '#0F766E',
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('fossil') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'neutral' } } })
    .shot(at('nuclear') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('solarwind') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('hydrogeo') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('singapore') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('eval') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } });

  d.pop(splitCmp, at('split') + 0.05, end('split') + 0.2, 780, 380);
  d.pop(fosCmp, at('fossil') + 0.05, end('fossil') + 0.2, 780, 380);
  d.pop(nucPanel, at('nuclear') + 0.05, end('nuclear') + 0.2, 780, 385);
  d.pop(swCmp, at('solarwind') + 0.05, end('solarwind') + 0.2, 780, 380);
  d.pop(hgPanel, at('hydrogeo') + 0.05, end('hydrogeo') + 0.2, 780, 385);
  d.pop(sgPanel, at('singapore') + 0.05, end('singapore') + 0.2, 780, 385);
  d.pop(evalCard, at('eval') + 0.05, end('eval') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('hydrogeo') && t <= end('hydrogeo') + 0.3) {
      hgRows.forEach((g, i) => op(g, P(t, mid('hydrogeo', 0.08 + i * 0.28), 0.28, pop)));
    }
    if (t >= at('singapore') && t <= end('singapore') + 0.3) {
      sgSun.upd(t);
      pvPanels.forEach(p => tr(p.g, p.bx, -16 + Math.sin(t * 2.4 + p.ph) * 4));
    }
  };
});
