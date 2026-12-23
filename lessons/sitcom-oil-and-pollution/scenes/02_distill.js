/* Scene 2: Fractional distillation of crude oil.
   Raw crude oil injector problem ->
   SHOWPIECE: Live animated 6-fraction Jurong Island fractionating column (furnace 350-400 C, HOT bottom ~350 C,
   COOL top ~25 C, rising vapour bubbles, top 3 fractions then bottom 3 fractions + Really Polite Kids Don't Fight Bullies) ->
   Top-to-bottom trends gradient -> Physical separation & mixture card (>100 hydrocarbons in petrol) ->
   Worked 5-tray prediction (Hexadecane 287 C, Octane 126 C, Butane -0.5 C) ->
   Petrol vs Heavy Fuel Oil comparison + Jurong Island Singapore hub card. */
scene('distill', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Raw Crude Oil Problem ('problem') */
  const probPanel = ep6Panel(d.fg, 710, 404, SCI9.gold, 'WHY NOT BURN RAW CRUDE OIL DIRECTLY?');
  E('rect', { x: -326, y: -136, width: 288, height: 226, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#EF4444', 'stroke-width': 2.5 }, probPanel);
  const rawBk = beaker(probPanel, 118, 128, { level: 0.72, liquid: '#1E293B', marks: false }); tr(rawBk, -182, -26);
  T(probPanel, -182, 68, 'Thick black crude oil', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -18, y: -136, width: 344, height: 106, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, probPanel);
  T(probPanel, 154, -98, '✗  MIXED CHAINS (C₁ to >C₃₅)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(probPanel, 154, -62, 'Heavy tar clogs car fuel injectors\nand refuses to burn cleanly!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });

  E('rect', { x: -18, y: -12, width: 344, height: 102, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 2.5 }, probPanel);
  T(probPanel, 154, 24, '✓  USE BOILING POINTS!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(probPanel, 154, 58, 'Separate continuously into useful\n**fractions** in one giant tower!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  T(probPanel, 0, 144, 'Petrol · Jet Fuel · Diesel · Fuel Oil · Bitumen', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 2. SHOWPIECE: Animated 6-Fraction Column ('column' + 'fractions1' + 'fractions2') */
  const colPanel = ep6Panel(d.fg, 740, 478, SCI9.sky, 'INDUSTRIAL FRACTIONATING COLUMN (TOP → BOTTOM)');

  // Left: Furnace + crude oil inlet
  E('rect', { x: -350, y: 82, width: 112, height: 68, rx: 10, fill: 'rgba(239,68,68,0.28)', stroke: '#EF4444', 'stroke-width': 2.5 }, colPanel);
  T(colPanel, -294, 110, 'FURNACE', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(colPanel, -294, 134, '350–400 °C', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const cHeat = heatWaves(colPanel, { n: 3, h: 24, spacing: 18, width: 3.5 }); tr(cHeat, -294, 178);
  arrow(colPanel, -236, 116, -184, 116, { color: '#EF4444', width: 5, head: 12 });
  T(colPanel, -294, 70, 'Crude oil IN', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Vertical temperature gradient indicator left of tower
  arrow(colPanel, -206, 62, -206, -148, { color: '#38BDF8', width: 3.5, head: 10 });
  T(colPanel, -220, -144, 'COOL', { size: 16, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  T(colPanel, -220, -124, '~25 °C', { size: 15.5, weight: 800, anchor: 'end', fill: '#BAE6FD', font: FB });
  T(colPanel, -220, 12, 'HOT', { size: 16, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  T(colPanel, -220, 32, '~350 °C', { size: 15.5, weight: 800, anchor: 'end', fill: '#FCA5A5', font: FB });

  // Tower body (x=-180..-94, y=-168..162)
  E('rect', { x: -180, y: -168, width: 86, height: 330, rx: 18, fill: linGrad('#1E3A8A', '#7F1D1D', true), stroke: '#E2E8F0', 'stroke-width': 3.5 }, colPanel);
  // 5 internal dashed trays
  for (let i = 1; i <= 5; i++) {
    const ty = -168 + i * 55;
    E('line', { x1: -178, y1: ty, x2: -96, y2: ty, stroke: 'rgba(255,255,255,0.6)', 'stroke-width': 2, 'stroke-dasharray': '7 4' }, colPanel);
  }
  // Animated rising vapour dots inside column
  const vapDots = [0, 1, 2, 3, 4, 5].map(i => E('circle', { r: 5, fill: i < 3 ? '#BAE6FD' : '#FDE68A' }, colPanel));

  // 6 Output pipes & fraction strips on right
  const fracs = [
    ['1. Refinery gases', 'C₁–C₄ · <25 °C · Cooking/heating', '#7DD3FC', 'R'],
    ['2. Petrol',         'C₅–C₁₀ · 40–110 °C · Cars',       '#56D69B', 'P'],
    ['3. Kerosene',       'C₁₀–C₁₆ · 150–250 °C · Jet fuel', '#FFE45C', 'K'],
    ['4. Diesel oil',     'C₁₄–C₂₀ · 250–300 °C · Lorries',  '#FDBA74', 'D'],
    ['5. Heavy fuel oil', 'C₂₀–C₃₅ · 300–350 °C · Ships',    '#FB923C', 'F'],
    ['6. Bitumen',        '>C₃₅ · >350 °C · Roads & roofs',  '#94A3B8', 'B'],
  ];
  const fracRows = fracs.map(([name, info, col, init], i) => {
    const row = G(colPanel), y = -140 + i * 55;
    arrow(row, -94, y, -54, y, { color: col, width: 3.5, head: 10 });
    E('rect', { x: -48, y: y - 22, width: 400, height: 44, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.2 }, row);
    E('circle', { cx: -28, cy: y, r: 13, fill: col }, row);
    T(row, -28, y + 5, init, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(row, -8, y - 2, name, { size: 16.5, weight: 800, fill: col });
    T(row, -8, y + 16, info, { size: 13.5, weight: 700, fill: '#E2E8F0', font: FB });
    return row;
  });

  // Mnemonic ribbon at bottom of column panel (pops during fractions2)
  const mnemBar = G(colPanel);
  E('rect', { x: -350, y: 184, width: 702, height: 42, rx: 10, fill: 'rgba(34,197,94,0.2)', stroke: '#22C55E', 'stroke-width': 2 }, mnemBar);
  T(mnemBar, 0, 211, '**R**eally **P**olite **K**ids **D**on\'t **F**ight **B**ullies  (Top → Bottom)', {
    size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C',
  });

  /* 3. Trends Top → Bottom ('trends') */
  const trPanel = ep6Panel(d.fg, 710, 434, SCI9.gold, 'TRENDS DOWN THE COLUMN (TOP → BOTTOM)');
  // Colour-gradient column strip on left
  E('rect', { x: -312, y: -146, width: 74, height: 320, rx: 14, fill: linGrad('#E0F2FE', '#1E293B', true), stroke: '#CBD5E1', 'stroke-width': 3 }, trPanel);
  T(trPanel, -275, -118, 'TOP', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(trPanel, -275, -96, 'Colourless', { size: 12.5, weight: 700, anchor: 'middle', fill: '#0369A1', font: FB });
  T(trPanel, -275, -18, 'Yellow', { size: 14, weight: 700, anchor: 'middle', fill: '#FEF08A', font: FB });
  T(trPanel, -275, 64, 'Brown', { size: 14, weight: 700, anchor: 'middle', fill: '#FDBA74', font: FB });
  T(trPanel, -275, 134, 'BOTTOM', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(trPanel, -275, 156, 'Black', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  arrow(trPanel, -214, -134, -214, 162, { color: '#FFE45C', width: 5, head: 14 });

  const tList = [
    ['Chain length INCREASES ↑', 'C₁–C₄ at top  →  >C₃₅ at bottom', '#38BDF8'],
    ['Boiling point INCREASES ↑', '<25 °C at top  →  >350 °C at bottom', '#FF6B6B'],
    ['Viscosity INCREASES ↑', 'Runny gas/petrol  →  sticky tar', '#F59E0B'],
    ['Colour gets DARKER', 'Colourless → pale yellow → brown → black', '#CBD5E1'],
    ['Flammability DECREASES ↓', 'Ignites easily at top → hard to burn below', '#56D69B'],
  ];
  const tRows = tList.map(([h, sub, col], i) => {
    const g = G(trPanel), y = -120 + i * 64;
    E('rect', { x: -186, y: y - 24, width: 514, height: 52, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.2 }, g);
    T(g, -166, y - 1, h, { size: 18.5, weight: 800, fill: col });
    T(g, -166, y + 20, sub, { size: 15, weight: 700, fill: '#E2E8F0', font: FB });
    return g;
  });

  /* 4. Physical Separation & Still a Mixture ('physical') */
  const physPanel = sci9Compare(d.fg,
    { title: 'PHYSICAL SEPARATION', body: '• **NO covalent bonds** broken!\n• **NO new chemicals** created\n• Separates solely by different **boiling points**', col: '#38BDF8' },
    { title: 'FRACTION = STILL A MIXTURE', body: '• NOT one pure compound!\n• Similar chain lengths & b.p.\n• Petrol mixes **>100 hydrocarbons** (**C₅–C₁₀** e.g. C₇H₁₆ + C₈H₁₈)', col: '#56D69B' },
    { w: 720 }
  );

  /* 5. Worked 5-Tray Condensation Trace ('trays') */
  const trayPanel = ep6Panel(d.fg, 720, 444, SCI9.violet, 'WORKED: PREDICTING WHERE ALKANES CONDENSE');
  // Column of 5 trays on left
  const trayY = [132, 62, -8, -78, -148];
  const trayT = ['340 °C', '260 °C', '180 °C', '80 °C', '20 °C'];
  E('rect', { x: -322, y: -168, width: 120, height: 326, rx: 14, fill: linGrad('#1E3A8A', '#991B1B', true), stroke: '#E2E8F0', 'stroke-width': 3 }, trayPanel);
  trayY.forEach((y, i) => {
    E('line', { x1: -320, y1: y, x2: -204, y2: y, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '6 3' }, trayPanel);
    T(trayPanel, -262, y - 8, trayT[i], { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  // Animated rising indicator dots for the 3 alkanes
  const dHex = E('circle', { r: 8, fill: '#FDBA74', stroke: '#FFFFFF', 'stroke-width': 2 }, trayPanel);
  const dOct = E('circle', { r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, trayPanel);
  const dBut = E('circle', { r: 8, fill: '#7DD3FC', stroke: '#FFFFFF', 'stroke-width': 2 }, trayPanel);

  // Right: 3 worked result cards
  const resCards = [
    ['HEXADECANE (b.p. 287 °C)', 'Vapour at 340 °C → **260 < 287**\nCondenses at **260 °C (Diesel)**!', '#FDBA74', -106],
    ['OCTANE (b.p. 126 °C)',     'Past 340, 260, 180 → **80 < 126**\nCondenses at **80 °C (Petrol)**!', '#56D69B', 6],
    ['BUTANE (b.p. −0.5 °C)',    'Even **20 °C > −0.5 °C**!\nExits top as **Refinery gas**!',       '#7DD3FC', 118],
  ].map(([hd, bd, col, cy]) => {
    const g = G(trayPanel);
    E('rect', { x: -176, y: cy - 48, width: 504, height: 96, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -154, cy - 16, hd, { size: 18, weight: 800, fill: col });
    T(g, -154, cy + 12, bd, { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });
    return g;
  });

  /* 6. Petrol vs Heavy Fuel Oil + Jurong Island Singapore Hub ('compare') */
  const cmpPanel = ep6Panel(d.fg, 720, 434, SCI9.accent, 'PETROL vs HEAVY FUEL OIL · JURONG ISLAND HUB');
  // Top two compare boxes
  E('rect', { x: -332, y: -152, width: 320, height: 178, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, cmpPanel);
  T(cmpPanel, -172, -120, 'PETROL (NEAR TOP)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cmpPanel, -172, -84, '• **Shorter** carbon chains\n• **Lower** viscosity (runnier)\n• **Higher** flammability', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 27 });

  E('rect', { x: 12, y: -152, width: 320, height: 178, rx: 14, fill: 'rgba(251,146,60,0.14)', stroke: '#FB923C', 'stroke-width': 2.5 }, cmpPanel);
  T(cmpPanel, 172, -120, 'HEAVY FUEL OIL (BOTTOM)', { size: 19, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(cmpPanel, 172, -84, '• **Longer** carbon chains\n• **Higher** viscosity (thicker)\n• **Lower** flammability', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB, lh: 27 });

  // Bottom Jurong Island Singapore spotlight
  E('rect', { x: -332, y: 46, width: 664, height: 144, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, cmpPanel);
  T(cmpPanel, 0, 82, 'SINGAPORE · JURONG ISLAND REFINING HUB', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cmpPanel, 0, 118, 'One of the **world\'s major** refining & petrochemical hubs!\nSupplies **Changi Airport jet fuel**, **ship bunker fuel** & **ethene for plastics**.', {
    size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB, lh: 26,
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { neel: { x: 195, y: 480, s: 0.94, mood: 'shock' } } })
    .shot(at('column') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('fractions1') - 0.05, { set: 'stage', cast: { beaker: { x: 205, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('fractions2') - 0.05, { set: 'stage', cast: { helix: { x: 205, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('trends') - 0.05, { set: 'stage', cast: { spark: { x: 205, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('physical') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'smug' } } })
    .shot(at('trays') - 0.05, { set: 'stage', cast: { beaker: { x: 205, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('compare') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(probPanel, at('problem') + 0.06,  end('problem') + 0.2,    775, 365);
  d.pop(colPanel,  at('column') + 0.06,   end('fractions2') + 0.2, 780, 380);
  d.pop(trPanel,   at('trends') + 0.06,   end('trends') + 0.2,     775, 365);
  d.pop(physPanel, at('physical') + 0.06, end('physical') + 0.2,   775, 365);
  d.pop(trayPanel, at('trays') + 0.06,    end('trays') + 0.2,      775, 365);
  d.pop(cmpPanel,  at('compare') + 0.06,  end('compare') + 0.2,    775, 365);

  return t => {
    d.upd(t);
    cHeat.upd(t);

    // Rising vapour bubbles inside column
    vapDots.forEach((dot, i) => {
      const f = (t * 0.45 + i * 0.167) % 1;
      attr(dot, 'cx', -164 + (i % 3) * 26 + Math.sin(t * 4 + i) * 5);
      attr(dot, 'cy', lerp(146, -152, f));
      op(dot, Math.sin(f * Math.PI));
    });

    // Fraction rows reveal cleanly across column -> fractions1 -> fractions2
    const showTop = P(t, at('fractions1') + 0.05, 0.4, easeOut);
    const showBot = P(t, at('fractions2') + 0.05, 0.4, easeOut);
    fracRows.forEach((r, i) => {
      if (i < 3) op(r, Math.max(0.72, showTop) * P(t, at('column') + 0.3 + i * 0.1, 0.35, easeOut));
      else op(r, Math.max(0.72, showBot) * P(t, at('column') + 0.6 + (i - 3) * 0.1, 0.35, easeOut));
    });
    op(mnemBar, P(t, mid('fractions2', 0.62), 0.35, pop));

    // Trends sequential pop
    tRows.forEach((r, i) => op(r, P(t, at('trends') + 0.1 + i * 0.35, 0.3, easeOut)));

    // Worked 5-tray animated dot journeys
    const pHex = P(t, mid('trays', 0.18), 0.9, easeOut);
    const pOct = P(t, mid('trays', 0.44), 0.9, easeOut);
    const pBut = P(t, mid('trays', 0.68), 0.9, easeOut);
    attr(dHex, 'cx', -296); attr(dHex, 'cy', lerp(148, 62, pHex)); op(dHex, pHex > 0.02 ? 1 : 0);
    attr(dOct, 'cx', -262); attr(dOct, 'cy', lerp(148, -78, pOct)); op(dOct, pOct > 0.02 ? 1 : 0);
    attr(dBut, 'cx', -228); attr(dBut, 'cy', lerp(148, -172, pBut)); op(dBut, pBut > 0.02 ? 1 : 0);
    op(resCards[0], P(t, mid('trays', 0.15), 0.35, easeOut));
    op(resCards[1], P(t, mid('trays', 0.42), 0.35, easeOut));
    op(resCards[2], P(t, mid('trays', 0.66), 0.35, easeOut));
  };
});
