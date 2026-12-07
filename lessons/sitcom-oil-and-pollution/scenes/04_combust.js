/* Scene 4: Complete & incomplete combustion.
   SHOWPIECE: Dual Bunsen burners burning methane — Air hole OPEN (roaring blue flame, clean beaker)
   vs Air hole CLOSED (flickering yellow flame, black soot coating beaker) ->
   Complete combustion formula + balanced CH4 + 2O2 -> CO2 + 2H2O ->
   Worked C -> H -> O balancing for Propane (C3H8 + 5O2 -> 3CO2 + 4H2O) ->
   Incomplete combustion (limited O2 -> toxic CO + soot C + H2O) ->
   Carbon monoxide haemoglobin cutaway (~200x tighter binding + Home CO Alarm) ->
   Carbon soot particulates (global dimming, blackened buildings, asthma + diesel particulate filters). */
scene('combust', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. SHOWPIECE: Dual Bunsen Burner Comparison ('bunsen') */
  const bunPanel = ep6Panel(d.fg, 720, 444, SCI9.gold, 'SAME METHANE GAS — TWO TOTALLY DIFFERENT FLAMES!');
  // Left: Air hole OPEN (roaring blue flame, spotless beaker)
  E('rect', { x: -332, y: -150, width: 320, height: 342, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, bunPanel);
  T(bunPanel, -172, -118, 'AIR HOLE OPEN', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const bkClean = beaker(bunPanel, 94, 84, { level: 0.55, liquid: '#38BDF8', marks: false }); tr(bkClean, -172, -52);
  const bBlue = bunsen(bunPanel, 0.72); tr(bBlue, -172, 114); bBlue.set('blue');
  T(bunPanel, -172, 152, 'Roaring **blue flame**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(bunPanel, -172, 178, 'Spotless beaker · Excess O₂', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Air hole CLOSED (yellow smoky flame, black soot on beaker!)
  E('rect', { x: 12, y: -150, width: 320, height: 342, rx: 16, fill: 'rgba(245,158,11,0.12)', stroke: '#F59E0B', 'stroke-width': 3 }, bunPanel);
  T(bunPanel, 172, -118, 'AIR HOLE CLOSED', { size: 20, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const bkSoot = beaker(bunPanel, 94, 84, { level: 0.55, liquid: '#38BDF8', marks: false }); tr(bkSoot, 172, -52);
  const sootLayer = E('rect', { x: 125, y: -14, width: 94, height: 10, rx: 5, fill: '#0F172A', stroke: '#475569', 'stroke-width': 1.5 }, bunPanel);
  const sootDots = [0, 1, 2, 3, 4].map(() => E('circle', { r: 4.5, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 1.2 }, bunPanel));
  const bYel = bunsen(bunPanel, 0.72); tr(bYel, 172, 114); bYel.set('yellow');
  T(bunPanel, 172, 152, 'Flickering **yellow flame**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bunPanel, 172, 178, 'Black soot · Limited O₂!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 2. Complete Combustion Panel ('complete') */
  const compPanel = ep6Panel(d.fg, 710, 424, SCI9.sky, 'COMPLETE COMBUSTION (EXCESS OXYGEN)');
  E('rect', { x: -326, y: -144, width: 652, height: 84, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 2.5 }, compPanel);
  T(compPanel, 0, -108, 'Hydrocarbon  +  Oxygen (excess)  →  Carbon dioxide  +  Water', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(compPanel, 0, -76, 'Hot clean blue flame  ·  Releases **maximum thermal energy**', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // Methane equation + molecule icons
  E('rect', { x: -326, y: -40, width: 652, height: 222, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#56D69B', 'stroke-width': 2.5 }, compPanel);
  T(compPanel, 0, -4, 'EXAMPLE: COMPLETE COMBUSTION OF METHANE', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(compPanel, 0, 46, 'CH₄  +  2O₂   →   CO₂  +  2H₂O', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Molecule icons underneath
  const mO2a = molO2(compPanel, 12); tr(mO2a, -108, 102);
  const mO2b = molO2(compPanel, 12); tr(mO2b, -64, 102);
  const mCO2 = molCO2(compPanel, 12); tr(mCO2, 86, 102);
  const mH2Oa = molH2O(compPanel, 12); tr(mH2Oa, 184, 102);
  const mH2Ob = molH2O(compPanel, 12); tr(mH2Ob, 236, 102);
  T(compPanel, 0, 158, 'Atom check:  **1 C = 1 C ✓**   ·   **4 H = 4 H ✓**   ·   **4 O = 2 + 2 O ✓**', {
    size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB,
  });

  /* 3. Worked C -> H -> O Balancing for Propane ('balance') */
  const balSteps = sci9Steps(d.fg, 'BALANCE BY C → H → O: PROPANE (C₃H₈)', [
    ['1. CARBON',   '3 C in C₃H₈  →  put **3** before CO₂ (**3CO₂**)'],
    ['2. HYDROGEN', '8 H in C₃H₈  →  put **4** before H₂O (**4H₂O**, 4×2 = 8)'],
    ['3. OXYGEN',   'Right side: 3(2) + 4(1) = **10 O atoms**  →  **5O₂**!'],
    ['BALANCED',    '**C₃H₈ + 5O₂  →  3CO₂ + 4H₂O**  (5 O₂ molecules ✓)'],
  ], { w: 720, stroke: SCI9.gold });

  /* 4. Incomplete Combustion Panel ('incomplete') */
  const incPanel = ep6Panel(d.fg, 710, 414, '#F59E0B', 'INCOMPLETE COMBUSTION (LIMITED OXYGEN)');
  E('rect', { x: -326, y: -138, width: 652, height: 92, rx: 14, fill: 'rgba(245,158,11,0.18)', stroke: '#F59E0B', 'stroke-width': 2.5 }, incPanel);
  T(incPanel, 0, -98, 'Hydrocarbon  +  Limited O₂  →  CO  +  C (soot)  +  H₂O', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(incPanel, 0, -64, 'Cooler, flickering **yellow smoky flame**  ·  Releases **LESS energy** per gram!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FF6B6B', font: FB });

  // Two danger tiles below
  E('rect', { x: -326, y: -24, width: 314, height: 198, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, incPanel);
  T(incPanel, -169, 14, 'TOXIC GAS: CO', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(incPanel, -169, 56, 'Carbon monoxide\n• Colourless & odourless\n• Blocks **haemoglobin** O₂\n• Can be **fatal**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });

  E('rect', { x: 12, y: -24, width: 314, height: 198, rx: 16, fill: 'rgba(148,163,184,0.16)', stroke: '#94A3B8', 'stroke-width': 2.5 }, incPanel);
  T(incPanel, 169, 14, 'SOLID SOOT: C', { size: 20, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(incPanel, 169, 56, 'Carbon particulates\n• **Global dimming**\n• Blackens buildings\n• Triggers **asthma**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FDBA74', font: FB, lh: 26 });

  /* 5. Carbon Monoxide & Haemoglobin Cutaway ('monoxide') */
  const coPanel = ep6Panel(d.fg, 720, 434, '#EF4444', 'WHY CARBON MONOXIDE (CO) IS SO DANGEROUS');
  // Red blood cell cutaway on left
  E('rect', { x: -332, y: -146, width: 344, height: 274, rx: 16, fill: 'rgba(127,29,29,0.28)', stroke: '#EF4444', 'stroke-width': 2.5 }, coPanel);
  T(coPanel, -160, -118, 'RED BLOOD CELL (HAEMOGLOBIN)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('ellipse', { cx: -160, cy: -10, rx: 112, ry: 74, fill: ball('#EF4444', '#991B1B'), stroke: '#FCA5A5', 'stroke-width': 3 }, coPanel);
  E('ellipse', { cx: -160, cy: -10, rx: 56, ry: 32, fill: 'rgba(127,29,29,0.55)' }, coPanel);
  // CO badge locking onto binding pocket while O2 bounces away!
  const coLock = chip(coPanel, 'CO LOCKED!', { size: 17, fill: '#0F172A', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' }); tr(coLock, -160, -10);
  const o2Bounce = chip(coPanel, 'O₂ blocked!', { size: 15, fill: '#0369A1', stroke: '#7DD3FC', sw: 2, color: '#FFFFFF' });
  T(coPanel, -160, 102, 'Binds **~200× tighter** than O₂!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Right: Key facts + Home CO Detector
  E('rect', { x: 28, y: -146, width: 304, height: 146, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#F87171', 'stroke-width': 2.5 }, coPanel);
  T(coPanel, 180, -114, 'SILENT HAZARD', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(coPanel, 180, -80, '• **Colourless & odourless**\n• From faulty gas boilers\n  & car exhausts\n• Starves body cells of O₂!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  E('rect', { x: 28, y: 14, width: 304, height: 114, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: SCI9.gold, 'stroke-width': 2.5 }, coPanel);
  const alarmLed = E('circle', { cx: 64, cy: 52, r: 9, fill: '#EF4444' }, coPanel);
  T(coPanel, 192, 56, 'HOME CO DETECTOR', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coPanel, 180, 92, 'Electronic alarm warns homes\nbefore toxic CO builds up!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });

  T(coPanel, 0, 174, 'Always keep gas appliances serviced & well ventilated!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 6. Carbon Soot Particulates & Filters ('soot') */
  const sootPanel = ep6Panel(d.fg, 710, 414, '#94A3B8', 'CARBON SOOT PARTICULATES (C) & FILTERS');
  const sTiles = [
    [-222, 'GLOBAL DIMMING', 'Dark soot reflects\nsunlight back to\nspace, cooling day\nsurface light!', '#F59E0B'],
    [0,    'LUNGS & HEALTH', 'Tiny particulates\nreach deep lungs,\ntriggering **asthma**\n& lung disease!', '#EF4444'],
    [222,  'THE SOLUTION',   '**Diesel particulate**\n**filters** trap black\nsoot before it enters\ncity air!', '#56D69B'],
  ];
  sTiles.forEach(([cx, hd, bd, col]) => {
    E('rect', { x: cx - 102, y: -136, width: 204, height: 242, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.5 }, sootPanel);
    T(sootPanel, cx, -98, hd, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(sootPanel, cx, -54, bd, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 25 });
  });
  T(sootPanel, 0, 154, 'Main sources: diesel engines & wood fires (incomplete combustion)', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { neel: { x: 195, y: 480, s: 0.94, mood: 'shock' } } })
    .shot(at('complete') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('balance') - 0.05, { set: 'stage', cast: { beaker: { x: 205, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('incomplete') - 0.05, { set: 'stage', cast: { spark: { x: 205, y: 465, s: 0.94, mood: 'annoyed' } } })
    .shot(at('monoxide') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.04, mood: 'shock' } } })
    .shot(at('soot') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'neutral' } } });

  d.pop(bunPanel,  at('bunsen') + 0.06,     end('bunsen') + 0.2,     775, 365);
  d.pop(compPanel, at('complete') + 0.06,   end('complete') + 0.2,   775, 365);
  d.pop(balSteps,  at('balance') + 0.06,    end('balance') + 0.2,    780, 365);
  d.pop(incPanel,  at('incomplete') + 0.06, end('incomplete') + 0.2, 775, 365);
  d.pop(coPanel,   at('monoxide') + 0.06,   end('monoxide') + 0.2,   775, 365);
  d.pop(sootPanel, at('soot') + 0.06,       end('soot') + 0.2,       775, 365);

  return t => {
    d.upd(t);
    bBlue.upd(t);
    bYel.upd(t);

    // Rising soot dots coating beaker on 'bunsen'
    sootDots.forEach((dot, i) => {
      const f = (t * 0.65 + i * 0.2) % 1;
      attr(dot, 'cx', 152 + i * 10 + Math.sin(t * 5 + i) * 5);
      attr(dot, 'cy', lerp(36, -12, f));
      op(dot, Math.sin(f * Math.PI));
    });
    op(sootLayer, P(t, mid('bunsen', 0.35), 0.8, easeOut));

    balSteps.step(1 + P(t, mid('balance', 0.18), 0.3) + P(t, mid('balance', 0.40), 0.3) + P(t, mid('balance', 0.68), 0.3));

    // O2 bouncing away from CO-blocked haemoglobin + blinking CO alarm LED
    const bx = -64 + Math.sin(t * 3.5) * 14, by = -78 + Math.cos(t * 3.5) * 10;
    tr(o2Bounce, bx, by);
    op(alarmLed, 0.25 + 0.75 * wave(t, 0.6));
  };
});
