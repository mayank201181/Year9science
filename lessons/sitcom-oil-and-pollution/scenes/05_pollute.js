/* Scene 5: Acid rain, greenhouse gases & solutions.
   SO2 vs NOx twin sources (fuel sulfur impurities vs air 78% N2 + 21% O2 in hot car engines) ->
   Animated Acid Rain storm cloud harming lake fish, trees & limestone/metal bridges ->
   Worked evaluation of sulfur-free petrol claim ->
   SHOWPIECE: Animated Earth Enhanced Greenhouse Effect (short-wave sunlight in, long-wave IR trapped by CO2 & CH4) ->
   Sharp 4-row pollutant-effect map (preventing exam mix-ups) ->
   Desulfurisation & IMO 2020 shipping drop (3.5% -> 0.5%) ->
   Animated Three-Way Catalytic Converter (2CO + 2NO -> 2CO2 + N2; >90% reduction, still emits CO2!) ->
   Clean Energy 4-tile transition grid (EVs, Solar/Wind, Insulation, Hydrogen fuel cells -> water only). */
scene('pollute', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Twin Acid Rain Sources ('sources') */
  const srcPanel = sci9Compare(d.fg,
    { title: 'SULFUR DIOXIDE (SO₂)', body: '• Source: **sulfur impurities** trapped **inside** coal & diesel\n• Burns with O₂ during combustion\n• Fix: **desulfurisation** (low-sulfur fuel)', col: '#F59E0B' },
    { title: 'NITROGEN OXIDES (NOₓ)', body: '• NOT from nitrogen in petrol!\n• Source: **air N₂ (78%) + O₂ (21%)** reacting at extreme **car-engine heat**\n• Fix: **catalytic converter**', col: '#EF4444' },
    { w: 720 }
  );

  /* 2. Animated Acid Rain Impacts ('acidrain') */
  const rainPanel = ep6Panel(d.fg, 710, 424, '#F59E0B', 'ACID RAIN: SO₂ & NOₓ DISSOLVING IN RAINWATER');
  // Storm cloud across top
  E('path', { d: 'M-240,-92 Q-260,-138 -200,-142 Q-168,-168 -108,-146 Q-54,-170 20,-146 Q88,-168 148,-144 Q212,-142 222,-100 Q242,-68 192,-64 L-214,-64 Q-262,-68 -240,-92 Z', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 3 }, rainPanel);
  T(rainPanel, 0, -104, 'SO₂  +  NOₓ  +  Rainwater  →  ACID RAIN', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated falling raindrops
  const drops = [0, 1, 2, 3, 4, 5].map(i => E('line', { x1: -200 + i * 80, x2: -208 + i * 80, y1: -50, y2: -32, stroke: '#FDBA74', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, rainPanel));

  // 3 impact cards below
  const impacts = [
    [-222, 'AQUATIC LIFE', 'Lowers lake pH;\n**kills fish** & water\norganisms!', '#38BDF8'],
    [0,    'FORESTS & SOIL', 'Damages tree leaves\n& leaches vital\nsoil minerals!', '#22C55E'],
    [222,  'STONE & METAL', 'Corrodes **limestone**\nbuildings & **metal**\nbridges! (+ smog)', '#FCA5A5'],
  ];
  impacts.forEach(([cx, hd, bd, col]) => {
    E('rect', { x: cx - 102, y: 12, width: 204, height: 170, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: col, 'stroke-width': 2.5 }, rainPanel);
    T(rainPanel, cx, 46, hd, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(rainPanel, cx, 82, bd, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 23 });
  });

  /* 3. Worked Evaluation: Sulfur-Free Petrol Claim ('sulfurclaim') */
  const clmSteps = sci9Steps(d.fg, 'EVALUATE: "SULFUR-FREE PETROL STOPS CAR ACID RAIN"', [
    ['CLAIM',     '"Sulfur-free petrol stops car acid rain"'],
    ['SO₂ CHECK', 'Low sulfur **stops SO₂** from forming ✓'],
    ['NOₓ TRAP',  'Hot engines still make **NOₓ from air**!'],
    ['VERDICT',   '**WRONG!** Still need a **catalytic converter**!'],
  ], { w: 720, stroke: '#EF4444' });

  /* 4. SHOWPIECE: Animated Earth Enhanced Greenhouse Effect ('greenhouse') */
  const ghPanel = ep6Panel(d.fg, 730, 454, SCI9.emerald, 'THE ENHANCED GREENHOUSE EFFECT (CO₂ & CH₄)');
  // Sun top-left
  const ghSun = sun(ghPanel, 30); tr(ghSun, -276, -110);
  // Earth curved horizon at bottom
  E('path', { d: 'M-336,120 Q0,38 336,120 L336,196 L-336,196 Z', fill: linGrad('#15803D', '#0369A1', false), stroke: '#56D69B', 'stroke-width': 3 }, ghPanel);
  T(ghPanel, 0, 152, "EARTH'S SURFACE (WARMS UP)", { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Greenhouse gas atmosphere blanket arc
  E('path', { d: 'M-320,-8 Q0,-92 320,-8', fill: 'none', stroke: '#F59E0B', 'stroke-width': 22, opacity: 0.28, 'stroke-linecap': 'round' }, ghPanel);
  E('path', { d: 'M-320,-8 Q0,-92 320,-8', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '10 6' }, ghPanel);
  T(ghPanel, -28, -76, 'Greenhouse Gas Layer: CO₂ & CH₄', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Incoming short-wave yellow sunlight arrow
  const rayIn = arrow(ghPanel, -238, -82, -78, 66, { color: '#FFE45C', width: 5, head: 13 });
  T(ghPanel, -226, 28, 'Short-wave\nsunlight IN', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 20 });

  // Outgoing long-wave red IR heat reflecting back to Earth!
  const rayUp = arrow(ghPanel, -42, 66, 24, -36, { color: '#FF6B6B', width: 5, head: 12 });
  const rayDown = arrow(ghPanel, 34, -34, 108, 64, { color: '#FF6B6B', width: 5, head: 13 });
  T(ghPanel, 224, 24, 'Long-wave IR\nheat TRAPPED!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB, lh: 20 });

  // Right callout box: Sources & consequences
  E('rect', { x: 154, y: -164, width: 190, height: 112, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#56D69B', 'stroke-width': 2.2 }, ghPanel);
  T(ghPanel, 249, -140, 'MAIN SOURCES', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ghPanel, 249, -114, '**CO₂**: fossil fuels\n**CH₄**: cattle, rice\npaddies & landfills', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 19 });

  T(ghPanel, 0, 184, 'Result: Global warming · Rising sea levels · Extreme weather!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 5. Sharp 4-Row Pollutant-Effect Map ('distinct') */
  const distPanel = ep6Panel(d.fg, 720, 434, SCI9.gold, 'KEEP EVERY POLLUTANT EFFECT SHARPLY SEPARATE!');
  const pMap = [
    ['CO₂ & CH₄',  '**Global warming** (NOT acid rain or ozone hole!)', '#56D69B'],
    ['SO₂ & NOₓ',  '**Acid rain** (NOₓ also causes smog & asthma)', '#F59E0B'],
    ['CO',         'Binds **haemoglobin** (~200× O₂) · toxic, odourless', '#EF4444'],
    ['Soot (C)',   '**Global dimming**, blackened stone & **asthma**', '#94A3B8'],
  ];
  const pRows = pMap.map(([tag, desc, col], i) => {
    const g = G(distPanel), y = -114 + i * 82;
    E('rect', { x: -332, y: y - 30, width: 664, height: 68, rx: 12, fill: 'rgba(30,41,59,0.94)', stroke: col, 'stroke-width': 2.5 }, g);
    E('rect', { x: -316, y: y - 16, width: 128, height: 40, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: col, 'stroke-width': 2 }, g);
    T(g, -252, y + 10, tag, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(g, -172, y + 10, desc, { size: 17.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return g;
  });

  /* 6. Desulfurisation & IMO 2020 Shipping Rule ('desulf') */
  const desPanel = ep6Panel(d.fg, 710, 414, SCI9.sky, 'DESULFURISATION & IMO 2020 SHIPPING RULE');
  E('rect', { x: -326, y: -138, width: 652, height: 112, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, desPanel);
  T(desPanel, 0, -100, 'CUTTING SO₂ BEFORE & AFTER BURNING', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(desPanel, 0, -60, '• Remove sulfur from petrol & diesel before burning (**low-sulfur fuels**)\n• Scrub **SO₂** out of power-station chimneys before release', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });

  // IMO 2020 dramatic bar drop: 3.5% -> 0.5%
  E('rect', { x: -326, y: -6, width: 652, height: 186, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#56D69B', 'stroke-width': 2.5 }, desPanel);
  T(desPanel, 0, 28, 'IMO 2020 MARINE FUEL SULFUR LIMIT (PORT OF SINGAPORE)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(desPanel, -304, 78, 'Before 2020', { size: 16.5, weight: 800, fill: '#FCA5A5' });
  const barOld = E('rect', { x: -162, y: 56, width: 380, height: 32, rx: 8, fill: '#EF4444' }, desPanel);
  T(desPanel, 232, 78, '3.5%', { size: 19, weight: 800, fill: '#FCA5A5' });

  T(desPanel, -304, 134, 'IMO 2020', { size: 16.5, weight: 800, fill: '#56D69B' });
  const barNew = E('rect', { x: -162, y: 112, width: 54, height: 32, rx: 8, fill: '#22C55E' }, desPanel);
  T(desPanel, -94, 134, '0.5%  (7× cleaner air around ports!)', { size: 17.5, weight: 800, fill: '#56D69B' });

  /* 7. Three-Way Catalytic Converter ('catconv') */
  const catPanel = ep6Panel(d.fg, 720, 434, SCI9.violet, 'THREE-WAY CATALYTIC CONVERTERS IN CAR EXHAUSTS');
  // Honeycomb block in centre
  E('rect', { x: -332, y: -146, width: 664, height: 184, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#A78BFA', 'stroke-width': 2.5 }, catPanel);
  // Left input: Toxic 2CO + 2NO
  E('rect', { x: -312, y: -102, width: 174, height: 96, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 2.5 }, catPanel);
  T(catPanel, -225, -62, '2CO + 2NO', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(catPanel, -225, -30, 'Toxic & acid rain', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  arrow(catPanel, -134, -54, -84, -54, { color: '#EF4444', width: 5, head: 12 });

  // Centre honeycomb ceramic block
  E('rect', { x: -78, y: -116, width: 156, height: 124, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: SCI9.gold, 'stroke-width': 3 }, catPanel);
  T(catPanel, 0, -76, 'HONEYCOMB', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(catPanel, 0, -48, 'Pt · Rh · Pd\ncatalysts', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });
  T(catPanel, 0, -2, 'Cuts >90%!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  arrow(catPanel, 84, -54, 134, -54, { color: '#56D69B', width: 5, head: 12 });

  // Right output: 2CO2 + N2
  E('rect', { x: 138, y: -102, width: 174, height: 96, rx: 12, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 2.5 }, catPanel);
  T(catPanel, 225, -62, '2CO₂ + N₂', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(catPanel, 225, -30, 'Far less toxic!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // Think Deeper warning box below
  const tdCat = G(catPanel);
  E('rect', { x: -332, y: 58, width: 664, height: 128, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3 }, tdCat);
  T(tdCat, 0, 96, 'THINK DEEPER: DO CATALYTIC CONVERTERS STOP GLOBAL WARMING?', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(tdCat, 0, 132, '**NO!** Look at the equation: **2CO + 2NO → 2CO₂ + N₂**.\nThey eliminate toxic CO & NOₓ, yet **CO₂ is still a greenhouse gas**!', {
    size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24,
  });

  /* 8. Clean Energy Transition 4-Tile Grid ('clean') */
  const clnPanel = ep6Panel(d.fg, 710, 424, SCI9.emerald, 'CLEAN ENERGY SOLUTIONS TO CUT EMISSIONS');
  const tiles = [
    [-162, -62, 'ELECTRIC VEHICLES', 'Zero tailpipe CO, NOₓ\nor soot in city streets', '#38BDF8'],
    [162,  -62, 'SOLAR & WIND',      'Renewable electricity\nwithout burning oil/coal', '#FFE45C'],
    [-162, 92,  'INSULATION & FILTERS', 'Cut heating fuel waste +\ntrap diesel soot particles', '#A78BFA'],
    [162,  92,  'HYDROGEN FUEL CELLS', 'Clean fuel whose ONLY\nexhaust product is **H₂O**!', '#56D69B'],
  ];
  const tileEls = tiles.map(([cx, cy, hd, bd, col]) => {
    const g = G(clnPanel);
    E('rect', { x: cx - 150, y: cy - 66, width: 300, height: 132, rx: 16, fill: 'rgba(30,41,59,0.94)', stroke: col, 'stroke-width': 2.8 }, g);
    T(g, cx, cy - 26, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(g, cx, cy + 12, bd, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
    return g;
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { beaker: { x: 205, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('acidrain') - 0.05, { set: 'stage', cast: { helix: { x: 205, y: 465, s: 0.94, mood: 'sad' } } })
    .shot(at('sulfurclaim') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('greenhouse') - 0.05, { set: 'stage', cast: { spark: { x: 205, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('distinct') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('desulf') - 0.05, { set: 'stage', cast: { helix: { x: 205, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('catconv') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.04, mood: 'smug' } } })
    .shot(at('clean') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(srcPanel,  at('sources') + 0.06,     end('sources') + 0.2,     775, 365);
  d.pop(rainPanel, at('acidrain') + 0.06,    end('acidrain') + 0.2,    775, 365);
  d.pop(clmSteps,  at('sulfurclaim') + 0.06, end('sulfurclaim') + 0.2, 780, 365);
  d.pop(ghPanel,   at('greenhouse') + 0.06,  end('greenhouse') + 0.2,  780, 368);
  d.pop(distPanel, at('distinct') + 0.06,    end('distinct') + 0.2,    775, 365);
  d.pop(desPanel,  at('desulf') + 0.06,      end('desulf') + 0.2,      775, 365);
  d.pop(catPanel,  at('catconv') + 0.06,     end('catconv') + 0.2,     775, 365);
  d.pop(clnPanel,  at('clean') + 0.06,       end('clean') + 0.2,       775, 365);

  return t => {
    d.upd(t);
    ghSun.upd(t);

    // Falling acid rain streaks
    drops.forEach((dr, i) => {
      const f = (t * 1.4 + i * 0.17) % 1;
      const y = lerp(-56, 8, f);
      attr(dr, 'y1', y); attr(dr, 'y2', y + 18);
      op(dr, Math.sin(f * Math.PI));
    });

    clmSteps.step(1 + P(t, mid('sulfurclaim', 0.20), 0.3) + P(t, mid('sulfurclaim', 0.44), 0.3) + P(t, mid('sulfurclaim', 0.68), 0.3));

    // Greenhouse rays animate sequentially
    rayIn.set(P(t, at('greenhouse') + 0.15, 0.7, easeOut));
    rayUp.set(P(t, mid('greenhouse', 0.32), 0.5, easeOut));
    rayDown.set(P(t, mid('greenhouse', 0.48), 0.5, easeOut));

    pRows.forEach((r, i) => op(r, P(t, at('distinct') + 0.1 + i * 0.4, 0.3, easeOut)));
    op(tdCat, P(t, mid('catconv', 0.55), 0.35, pop));
    tileEls.forEach((el, i) => op(el, P(t, at('clean') + 0.1 + i * 0.32, 0.32, pop)));
  };
});
