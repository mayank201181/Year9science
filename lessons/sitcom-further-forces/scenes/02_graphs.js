/* Scene 2: Distance-time & velocity-time graphs.
   Flat-line mystery ("Circle the y-axis FIRST!") -> Core equations (v = d/t, a = (v-u)/t) ->
   SHOWPIECE Side-by-side Distance-Time vs Velocity-Time Decoder + G-A-A-D ->
   Curves & downward slopes comparison -> Cyclist worked example (12 m/s; overall 300/40 = 7.5 m/s) ->
   MRT Train Velocity-Time worked example (a = 2.0 m/s^2; Area = 100 + 500 + 50 = 650 m) ->
   Why Area = Distance & Formula 1 Singapore Night Race braking link. */
scene('graphs', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Y-Axis Mystery ('yaxis') */
  const yPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, yPanel);
  T(yPanel, 0, -172, 'ONE FLAT LINE — TWO RIGHT ANSWERS?!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Distance-Time flat
  E('rect', { x: -324, y: -136, width: 306, height: 236, rx: 14, fill: 'rgba(239,68,68,0.10)', stroke: '#FF6B6B', 'stroke-width': 2.8 }, yPanel);
  T(yPanel, -171, -104, 'y-axis = DISTANCE (m)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('line', { x1: -286, y1: 42, x2: -56, y2: 42, stroke: '#CBD5E1', 'stroke-width': 3 }, yPanel);
  E('line', { x1: -286, y1: 42, x2: -286, y2: -76, stroke: '#CBD5E1', 'stroke-width': 3 }, yPanel);
  E('line', { x1: -286, y1: -22, x2: -66, y2: -22, stroke: '#FF6B6B', 'stroke-width': 5 }, yPanel);
  T(yPanel, -171, -36, 'Horizontal line', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(yPanel, -171, 78, '**STATIONARY** (speed = 0)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });

  // Right: Velocity-Time flat
  E('rect', { x: 18, y: -136, width: 306, height: 236, rx: 14, fill: 'rgba(86,214,155,0.10)', stroke: '#56D69B', 'stroke-width': 2.8 }, yPanel);
  T(yPanel, 171, -104, 'y-axis = VELOCITY (m/s)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 56, y1: 42, x2: 286, y2: 42, stroke: '#CBD5E1', 'stroke-width': 3 }, yPanel);
  E('line', { x1: 56, y1: 42, x2: 56, y2: -76, stroke: '#CBD5E1', 'stroke-width': 3 }, yPanel);
  E('line', { x1: 56, y1: -22, x2: 276, y2: -22, stroke: '#56D69B', 'stroke-width': 5 }, yPanel);
  T(yPanel, 171, -36, 'v = 20 m/s (above 0)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(yPanel, 171, 78, '**CONSTANT VELOCITY** (a = 0)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const yStamp = ep8Pill(yPanel, 'RULE 1: CIRCLE THE Y-AXIS LABEL FIRST!', { size: 20, stroke: SCI9.gold, color: '#FFE45C' });
  tr(yStamp, 0, 152);

  /* 2. Core Motion Equations ('eqs') */
  const eqPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, eqPanel);
  T(eqPanel, 0, -172, 'CORE MOTION EQUATIONS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -322, y: -134, width: 644, height: 126, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, eqPanel);
  T(eqPanel, 0, -96, 'AVERAGE SPEED', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(eqPanel, 0, -56, 'v  =  d ÷ t', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(eqPanel, 0, -24, 'Speed (m/s) = total distance (m) ÷ total time (s)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: -322, y: 16, width: 644, height: 164, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, eqPanel);
  T(eqPanel, 0, 52, 'ACCELERATION (rate of change of velocity)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(eqPanel, 0, 96, 'a  =  (v − u) ÷ t', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(eqPanel, 0, 130, 'u = initial velocity · v = final velocity · t = time (s) · unit: **m/s²**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(eqPanel, 0, 160, 'Negative acceleration = **deceleration** (slowing down)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FF6B6B', font: FB });

  /* 3. SHOWPIECE: Side-by-side Graph Decoder + G-A-A-D ('decode') */
  const decPanel = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI9.accent, 'stroke-width': 4 }, decPanel);
  T(decPanel, 0, -184, 'MOTION GRAPH DECODER: DISTANCE–TIME vs VELOCITY–TIME', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: Distance-Time
  E('rect', { x: -334, y: -154, width: 316, height: 292, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, decPanel);
  T(decPanel, -176, -126, 'Distance–Time Graph', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -292, y1: 68, x2: -42, y2: 68, stroke: '#E2E8F0', 'stroke-width': 2.5 }, decPanel);
  E('line', { x1: -292, y1: 68, x2: -292, y2: -94, stroke: '#E2E8F0', 'stroke-width': 2.5 }, decPanel);
  T(decPanel, -166, 90, 'Time (s)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const dtLine = E('path', { d: 'M-292,68 L-214,-4 L-144,-4 L-66,-82', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, decPanel);
  T(decPanel, -252, 4, 'Steady', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(decPanel, -179, -16, 'Stationary', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(decPanel, -86, -24, 'Faster!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(decPanel, -176, 122, '**Gradient = Speed (m/s)**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Right box: Velocity-Time
  E('rect', { x: 18, y: -154, width: 316, height: 292, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 2.5 }, decPanel);
  T(decPanel, 176, -126, 'Velocity–Time Graph', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const vtShade = E('polygon', { points: '60,68 128,-54 236,-54 294,68', fill: 'rgba(86,214,155,0.22)' }, decPanel);
  E('line', { x1: 60, y1: 68, x2: 310, y2: 68, stroke: '#E2E8F0', 'stroke-width': 2.5 }, decPanel);
  E('line', { x1: 60, y1: 68, x2: 60, y2: -94, stroke: '#E2E8F0', 'stroke-width': 2.5 }, decPanel);
  T(decPanel, 186, 90, 'Time (s)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const vtLine = E('path', { d: 'M60,68 L128,-54 L236,-54 L294,68', fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, decPanel);
  T(decPanel, 90, -18, 'Accel.', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(decPanel, 182, -66, 'Constant v', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(decPanel, 286, -12, 'Decel.', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(decPanel, 182, 22, 'AREA = DISTANCE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(decPanel, 176, 122, '**Gradient = Accel | Area = Dist**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const gaad = ep8Pill(decPanel, 'G-A-A-D: Gradients Are Acceleration · Area = Distance', { size: 18.5, stroke: SCI9.gold, color: '#FFE45C' });
  tr(gaad, 0, 182);

  /* 4. Curves & Downward Slopes ('curve') */
  const curveComp = sci9Compare(d.fg,
    { title: 'DISTANCE–TIME', col: '#38BDF8', body: '**Upward curve (steeper):**\nSpeed increasing (**accelerating**)\n\n**Straight slope down:**\nMoving **back to start** at steady speed' },
    { title: 'VELOCITY–TIME', col: '#56D69B', body: '**Straight slope down:**\n**Constant deceleration** (negative gradient)\n\n**Horizontal at v = 0 ONLY:**\nStationary!' },
    { w: 720 }
  );

  /* 5. Cyclist Worked Example ('cyclist') */
  const cycSteps = sci9Steps(d.fg, 'CYCLIST DISTANCE–TIME: 180 m → STOP → 120 m', [
    ['STAGE 1', 'Speed = gradient = **180 m ÷ 15 s = 12 m/s**'],
    ['TOTALS', '**300 m** (180+120) · **40 s** (15+10+15)'],
    ['OVERALL', 'Avg speed = **300 ÷ 40 = 7.5 m/s** (with stop!)'],
    ['WARNING', 'NEVER just average two stage speeds!'],
  ], { w: 720, stroke: SCI9.sky });

  /* 6. MRT Train Velocity-Time Worked Example ('mrt1' + 'mrt2') */
  const mrtPanel = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI9.gold, 'stroke-width': 4 }, mrtPanel);
  T(mrtPanel, 0, -184, 'MRT TRAIN VELOCITY–TIME GRAPH (0 → 20 m/s → REST)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Plot area: x = -270 (t=0) to +250 (t=40s) -> 13 px per second; y = 40 (v=0) to -120 (v=20 m/s) -> 8 px per m/s
  // Points: (0,0)->(-270,40), (10,20)->(-140,-120), (35,20)->(185,-120), (40,0)->(250,40)
  const polyTri1 = E('polygon', { points: '-270,40 -140,-120 -140,40', fill: 'rgba(56,189,248,0.28)' }, mrtPanel);
  const polyRect = E('polygon', { points: '-140,-120 185,-120 185,40 -140,40', fill: 'rgba(86,214,155,0.24)' }, mrtPanel);
  const polyTri2 = E('polygon', { points: '185,-120 250,40 185,40', fill: 'rgba(245,183,49,0.32)' }, mrtPanel);
  E('line', { x1: -140, y1: -120, x2: -140, y2: 40, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, mrtPanel);
  E('line', { x1: 185, y1: -120, x2: 185, y2: 40, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, mrtPanel);
  // Axes
  E('line', { x1: -270, y1: 40, x2: 290, y2: 40, stroke: '#F8FAFC', 'stroke-width': 3 }, mrtPanel);
  E('line', { x1: -270, y1: 40, x2: -270, y2: -146, stroke: '#F8FAFC', 'stroke-width': 3 }, mrtPanel);
  // Ticks
  T(mrtPanel, -284, -114, '20', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C', font: FB });
  T(mrtPanel, -284, 46, '0', { size: 16, weight: 800, anchor: 'end', fill: '#94A3B8', font: FB });
  T(mrtPanel, -310, -44, 'v (m/s)', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  [[-270, '0s'], [-140, '10s'], [185, '35s'], [250, '40s']].forEach(([x, lbl]) => {
    T(mrtPanel, x, 64, lbl, { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  E('polyline', { points: '-270,40 -140,-120 185,-120 250,40', fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, mrtPanel);

  // Part A callout (mrt1)
  const mrtAccBox = G(mrtPanel);
  E('rect', { x: -328, y: 86, width: 656, height: 112, rx: 14, fill: 'rgba(15,23,42,0.95)', stroke: '#38BDF8', 'stroke-width': 2.8 }, mrtAccBox);
  T(mrtAccBox, 0, 122, '(a) Initial Acceleration = Gradient of first slope', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(mrtAccBox, 0, 166, 'a = (20 − 0) ÷ 10 = **2.0 m/s²**', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  // Part B labels & sum box (mrt2)
  const lblTri1 = T(mrtPanel, -182, -16, 'Tri 1\n100 m', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', lh: 21 });
  const lblRect = T(mrtPanel, 22, -46, 'Rectangle\n25 × 20 = 500 m', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 22 });
  const lblTri2 = T(mrtPanel, 212, 8, '50 m', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mrtAreaBox = G(mrtPanel);
  E('rect', { x: -328, y: 86, width: 656, height: 112, rx: 14, fill: 'rgba(15,23,42,0.95)', stroke: '#56D69B', 'stroke-width': 2.8 }, mrtAreaBox);
  T(mrtAreaBox, 0, 120, '(b) Area = ½(10×20) + (25×20) + ½(5×20)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(mrtAreaBox, 0, 166, 'Total Distance = 100 + 500 + 50 = **650 m**!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  /* 7. Formula 1 Singapore Night Race & Why Area = Distance ('f1') */
  const f1Card = sci9Card(d.fg, '**WHY AREA = DISTANCE**\nConstant v: **d = v × t** (exact rectangle area!)\n0 → v steadily: average speed is **½ v**, so **d = ½ v × t** (triangle!)\n\n**SINGAPORE F1 NIGHT RACE TELEMETRY**\nCarbon brakes deliver over **50 m/s²** deceleration — razor-steep downward slopes on v–t graphs!', {
    w: 700, size: 22.5, stroke: SCI9.rose, boldFill: '#FFE45C', tab: 'WHY IT WORKS · F1', tabCol: '#BE123C',
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('eqs') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('decode') - 0.05, { set: 'stage', cast: { helix: { x: 190, y: 470, s: 0.92, mood: 'happy' } } })
    .shot(at('curve') - 0.05, { set: 'room', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('cyclist') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('mrt1') - 0.05, { set: 'stage', cast: { spark: { x: 190, y: 470, s: 0.92, mood: 'happy' } } })
    .shot(at('mrt2') - 0.05, { set: 'stage', cast: { ms_wong: { x: 190, y: 485, s: 0.92, mood: 'happy' } } })
    .shot(at('f1') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } });

  d.pop(yPanel, at('yaxis') + 0.05, end('yaxis') + 0.2, 780, 385);
  d.pop(eqPanel, at('eqs') + 0.05, end('eqs') + 0.2, 780, 385);
  d.pop(decPanel, at('decode') + 0.05, end('decode') + 0.2, 785, 385);
  d.pop(curveComp, at('curve') + 0.05, end('curve') + 0.2, 780, 380);
  d.pop(cycSteps, at('cyclist') + 0.05, end('cyclist') + 0.2, 780, 380);
  d.pop(mrtPanel, at('mrt1') + 0.05, end('mrt2') + 0.2, 785, 385);
  d.pop(f1Card, at('f1') + 0.05, end('f1') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('yaxis') && t <= end('yaxis') + 0.3) {
      op(yStamp, P(t, mid('yaxis', 0.58), 0.35, pop));
    }
    if (t >= at('decode') && t <= end('decode') + 0.3) {
      const p1 = P(t, mid('decode', 0.08), 1.4, easeOut);
      attr(dtLine, 'stroke-dashoffset', (1 - p1).toFixed(4));
      const p2 = P(t, mid('decode', 0.44), 1.4, easeOut);
      attr(vtLine, 'stroke-dashoffset', (1 - p2).toFixed(4));
      op(vtShade, P(t, mid('decode', 0.65), 0.45, linear));
      op(gaad, P(t, mid('decode', 0.72), 0.35, pop));
    }
    cycSteps.step(
      P(t, mid('cyclist', 0.22), 0.22, linear) +
      P(t, mid('cyclist', 0.45), 0.22, linear) +
      P(t, mid('cyclist', 0.68), 0.22, linear) +
      P(t, mid('cyclist', 0.85), 0.22, linear)
    );
    if (t >= at('mrt1') && t <= end('mrt2') + 0.3) {
      const inB = t >= at('mrt2') - 0.05;
      op(mrtAccBox, inB ? 0 : P(t, mid('mrt1', 0.48), 0.35, pop));
      op(mrtAreaBox, inB ? P(t, mid('mrt2', 0.12), 0.35, pop) : 0);
      op(polyTri1, inB ? P(t, mid('mrt2', 0.16), 0.3, linear) : 0);
      op(lblTri1, inB ? P(t, mid('mrt2', 0.20), 0.3, pop) : 0);
      op(polyRect, inB ? P(t, mid('mrt2', 0.40), 0.3, linear) : 0);
      op(lblRect, inB ? P(t, mid('mrt2', 0.44), 0.3, pop) : 0);
      op(polyTri2, inB ? P(t, mid('mrt2', 0.64), 0.3, linear) : 0);
      op(lblTri2, inB ? P(t, mid('mrt2', 0.68), 0.3, pop) : 0);
    }
  };
});
