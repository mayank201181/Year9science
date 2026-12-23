/* Scene 2: Sankey diagrams & efficiency.
   Filament (10%) vs LED (60%) discovery -> SHOWPIECE Proportional Scale Sankey Diagram (100 J -> 70 J + 30 J) ->
   Efficiency Formulas (energy & power, t cancels) -> Guardrails (no units, <= 100%, subtract waste first) ->
   Motor Worked Example (800 J -> 600 J = 75%) -> Wind Turbine Rearranging (420 / 0.35 = 1200 kJ) ->
   Electric Space Heater Twist (99%) -> 4 Ways Engineers Boost Efficiency -> Singapore MRT Regenerative Braking. */
scene('sankey', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Filament vs LED Comparison ('bulbs') */
  const bulbPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, bulbPanel);
  T(bulbPanel, 0, -182, 'SAME BRIGHTNESS (6 J/s LIGHT): FILAMENT vs LED', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Old Filament Bulb
  E('rect', { x: -326, y: -146, width: 312, height: 280, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 3 }, bulbPanel);
  T(bulbPanel, -170, -112, 'Old Filament Bulb', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const bFil = ep7Bulb(bulbPanel, { glowCol: '#FF8A3D', glassCol: '#FED7AA', s: 1.05 }); tr(bFil, -170, -48);
  const filHeat = heatWaves(bulbPanel, { n: 4, h: 48, spacing: 18, color: '#FF6B6B', width: 4 }); tr(filHeat, -170, -72);
  T(bulbPanel, -170, 22, 'Input: **60 J/s**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bulbPanel, -170, 52, 'Useful light: **6 J/s**  ·  Waste: **54 J/s**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FF6B6B', font: FB });
  const pFil = ep7Pill(bulbPanel, '6 ÷ 60 = 10% efficient', { size: 19, stroke: '#FF6B6B', color: '#FF6B6B' }); tr(pFil, -170, 96);

  // Right: Modern LED Bulb
  E('rect', { x: 14, y: -146, width: 312, height: 280, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 3 }, bulbPanel);
  T(bulbPanel, 170, -112, 'Modern LED Bulb', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const bLed = ep7Bulb(bulbPanel, { glowCol: '#56D69B', glassCol: '#FEF9C3', s: 1.05 }); tr(bLed, 170, -48);
  T(bulbPanel, 170, 22, 'Input: **10 J/s**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bulbPanel, 170, 52, 'Useful light: **6 J/s**  ·  Waste: **4 J/s**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', boldFill: '#56D69B', font: FB });
  const pLed = ep7Pill(bulbPanel, '6 ÷ 10 = 60% efficient', { size: 19, stroke: '#56D69B', color: '#56D69B' }); tr(pLed, 170, 96);

  E('rect', { x: -326, y: 150, width: 652, height: 52, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 2.5 }, bulbPanel);
  T(bulbPanel, 0, 183, 'LED is **6× more efficient** for the exact same brightness!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. SHOWPIECE: Proportional Scale Sankey Diagram ('sankey') */
  const sankeyPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, sankeyPanel);
  T(sankeyPanel, 0, -182, 'SCALE SANKEY DIAGRAM  (1 grid step = 20 J · 1 px = 1 J)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Grid lines: y = -130 to -30 (100 px total height = 100 J)
  for (let i = 0; i <= 5; i++) {
    const yy = -130 + i * 20;
    E('line', { x1: -310, y1: yy, x2: 310, y2: yy, stroke: 'rgba(148,163,184,0.22)', 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }, sankeyPanel);
  }
  // Straight useful band: 70 px thick (y=-130..-60)
  const skUseful = E('path', { d: 'M-270,-130 L210,-130 L210,-148 L286,-95 L210,-42 L210,-60 L-270,-60 Z', fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 3.5 }, sankeyPanel);
  // Curving waste band: 30 px thick (y=-60..-30 -> turns down 30 px wide x=20..50)
  const skWaste = E('path', { d: 'M-270,-60 L-40,-60 Q50,-60 50,35 L66,35 L35,80 L4,35 L20,35 Q20,-30 -40,-30 L-270,-30 Z', fill: 'rgba(255,107,107,0.26)', stroke: '#FF6B6B', 'stroke-width': 3.5 }, sankeyPanel);
  // Left bracket 100 J
  E('path', { d: 'M-282,-130 L-294,-130 L-294,-30 L-282,-30', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, sankeyPanel);
  T(sankeyPanel, -168, -96, 'Total Input', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sankeyPanel, -168, -72, '100 J (100 px)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  T(sankeyPanel, 118, -100, 'Useful Output', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sankeyPanel, 118, -76, '70 J (70 px)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(sankeyPanel, 198, 22, 'Wasted Thermal', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(sankeyPanel, 198, 48, '30 J (30 px wide)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('line', { x1: 72, y1: 35, x2: 112, y2: 35, stroke: '#FF6B6B', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, sankeyPanel);

  // Rule banner + conservation equation
  const widthBadge = ep7Pill(sankeyPanel, 'WIDTH = ENERGY   ·   LENGTH DOES NOT MATTER!', { size: 18.5, stroke: SCI9.gold, color: '#FFE45C' });
  tr(widthBadge, 0, 126);
  T(sankeyPanel, 0, 182, '70 J + 30 J = 100 J   ·   Efficiency = 70 ÷ 100 = 0.70 (70%)', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* 3. Efficiency Formula Panel ('formula') */
  const formPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.violet, 'stroke-width': 4 }, formPanel);
  T(formPanel, 0, -172, 'EFFICIENCY EQUATIONS (ENERGY OR POWER)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -318, y: -134, width: 636, height: 102, rx: 14, fill: 'rgba(45,212,191,0.14)', stroke: SCI9.accent, 'stroke-width': 2.8 }, formPanel);
  T(formPanel, 0, -96, 'Efficiency (decimal)  =  Useful output ÷ Total input', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(formPanel, 0, -56, 'Efficiency (%)  =  (Useful output ÷ Total input) × 100%', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -318, y: -10, width: 636, height: 186, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#64748B', 'stroke-width': 2 }, formPanel);
  T(formPanel, 0, 28, 'WHY POWER (W) WORKS JUST LIKE ENERGY (J):', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(formPanel, 0, 70, 'Power is energy per second:  P = E ÷ t', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(formPanel, 0, 110, 'P useful ÷ P total  =  (E useful ÷ t) ÷ (E total ÷ t)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(formPanel, 0, 150, 'Time t cancels completely  →  same efficiency!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 4. Two Iron Guardrails ('guard') */
  const guardCard = sci9Card(d.fg, '**TWO IRON EFFICIENCY GUARDRAILS**\n1. **NO UNITS** — decimal (**0 to 1**) OR percentage (**0% to 100%**).\n2. **NEVER > 1 (100%)** — above 100% means you divided upside down!\n\nAlways match **kJ/J** or **kW/W**, and subtract **wasted** from **total** first!', {
    w: 680, size: 24, stroke: '#EF4444', boldFill: '#FFE45C', tab: 'EXAM GUARDRAILS', tabCol: '#B91C1C',
  });

  /* 5. Motor Worked Example ('motor') */
  const motorSteps = sci9Steps(d.fg, 'WORKED EXAMPLE: ELECTRIC MOTOR (800 J IN)', [
    ['GIVEN', 'Total input = **800 J** · Useful lift = **600 J**'],
    ['WASTED', '**800 − 600 = 200 J** dissipated thermally'],
    ['DECIMAL', 'Efficiency = **600 ÷ 800 = 0.75** (no units!)'],
    ['PERCENT', '**0.75 × 100% = 75%**  (check: ≤ 100% ✓)'],
  ], { w: 720, stroke: SCI9.sky });

  /* 6. Wind Turbine Rearranging ('wind') */
  const windSteps = sci9Steps(d.fg, 'REARRANGING: 35% EFFICIENT WIND TURBINE', [
    ['DECIMAL', 'Convert **35%** → **0.35**'],
    ['REARRANGE', 'Total input = **Useful ÷ Efficiency**'],
    ['SUBSTITUTE', 'Total = **420 kJ ÷ 0.35 = 1200 kJ**'],
    ['CHECK', '**1200 kJ > 420 kJ** — total MUST exceed useful ✓'],
  ], { w: 720, stroke: SCI9.gold });

  /* 7. Electric Space Heater Twist ('heater') */
  const heaterCard = sci9Card(d.fg, '**PLOT TWIST: ELECTRIC SPACE HEATER**\nTotal input = **2000 J** electrical\nOutput = **1980 J** thermal + **20 J** light glow\n\nEfficiency = **1980 ÷ 2000 = 0.99 (99%)**!\nBecause in a heater, **thermal IS the useful output**!', {
    w: 700, size: 25, stroke: SCI9.emerald, boldFill: '#FFE45C', tab: 'THINK DEEPER', tabCol: '#15803D',
  });

  /* 8. 4 Ways Engineers Boost Efficiency ('boost') */
  const boostPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, boostPanel);
  T(boostPanel, 0, -172, 'SHRINKING WASTE: 4 EFFICIENCY UPGRADES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const BOOSTS = [
    ['1. Lubrication (oil / grease)', 'Oil film separates parts: less friction & heat', '#38BDF8'],
    ['2. Streamlining', 'Aerodynamic shapes cut air resistance (drag)', '#56D69B'],
    ['3. Thermal insulation', 'Traps air / low conductivity slows heat loss', '#F5B731'],
    ['4. Tight parts & ball bearings', 'Cuts wasted sound vibrations & sliding friction', '#A78BFA'],
  ];
  const boostRows = BOOSTS.map(([t1, t2, col], i) => {
    const g = G(boostPanel), y = -126 + i * 82;
    E('rect', { x: -322, y, width: 644, height: 68, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -296, y + 30, t1, { size: 20, weight: 800, fill: col });
    T(g, -296, y + 54, t2, { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
    return g;
  });

  /* 9. Singapore MRT Regenerative Braking ('mrt') */
  const mrtCard = sci9Card(d.fg, '**SINGAPORE REAL WORLD: MRT & EV BRAKING**\nNormal brakes dump all **kinetic energy** into hot brake pads.\n\n**Regenerative braking** runs the motor backwards as a **generator** — sending energy back to the supply or a battery’s chemical store!', {
    w: 700, size: 25, stroke: SCI9.sky, boldFill: '#56D69B', tab: 'REGENERATIVE BRAKING', tabCol: '#0369A1',
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('sankey') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('formula') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('guard') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('motor') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('wind') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('heater') - 0.05, { set: 'room', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('boost') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('mrt') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'smug' } } });

  d.pop(bulbPanel, at('bulbs') + 0.05, end('bulbs') + 0.2, 780, 385);
  d.pop(sankeyPanel, at('sankey') + 0.05, end('sankey') + 0.2, 780, 385);
  d.pop(formPanel, at('formula') + 0.05, end('formula') + 0.2, 780, 385);
  d.pop(guardCard, at('guard') + 0.05, end('guard') + 0.2, 780, 380);
  d.pop(motorSteps, at('motor') + 0.05, end('motor') + 0.2, 780, 380);
  d.pop(windSteps, at('wind') + 0.05, end('wind') + 0.2, 780, 380);
  d.pop(heaterCard, at('heater') + 0.05, end('heater') + 0.2, 780, 380);
  d.pop(boostPanel, at('boost') + 0.05, end('boost') + 0.2, 780, 385);
  d.pop(mrtCard, at('mrt') + 0.05, end('mrt') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('bulbs') && t <= end('bulbs') + 0.3) {
      filHeat.upd(t);
      op(bFil.halo, 0.55 + 0.25 * wave(t, 1.4));
      op(bLed.halo, 0.7 + 0.25 * wave(t, 1.4, 0.3));
    }
    if (t >= at('sankey') && t <= end('sankey') + 0.3) {
      op(skUseful, P(t, mid('sankey', 0.14), 0.45, easeOut));
      op(skWaste, P(t, mid('sankey', 0.38), 0.45, easeOut));
      op(widthBadge, P(t, mid('sankey', 0.22), 0.35, pop));
    }
    motorSteps.step(
      P(t, mid('motor', 0.06), 0.20, linear) +
      P(t, mid('motor', 0.22), 0.20, linear) +
      P(t, mid('motor', 0.38), 0.20, linear) +
      P(t, mid('motor', 0.54), 0.20, linear)
    );
    windSteps.step(
      P(t, mid('wind', 0.06), 0.20, linear) +
      P(t, mid('wind', 0.22), 0.20, linear) +
      P(t, mid('wind', 0.38), 0.20, linear) +
      P(t, mid('wind', 0.54), 0.20, linear)
    );
    if (t >= at('boost') && t <= end('boost') + 0.3) {
      boostRows.forEach((g, i) => op(g, P(t, mid('boost', 0.10 + i * 0.18), 0.28, pop)));
    }
  };
});
