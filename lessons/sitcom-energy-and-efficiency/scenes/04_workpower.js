/* Scene 4: Work done, power & store equations.
   Staircase Power Showdown (Priya 4s -> 750 W vs Liam 12s -> 250 W; same 3000 J work) ->
   SHOWPIECE Work Done triangle (W = F x d, zero work when d = 0) ->
   SHOWPIECE Power triangle (P = E / t = W / t, 1 W = 1 J/s) ->
   Lab Trolley 2-step worked example (45 N x 8.0 m = 360 J; 360 / 6.0 = 60 W) ->
   SI Unit Audit (min -> s, cm -> m, kW -> W) ->
   2.4 kW Kettle Unit Conversion (2400 W x 90 s = 216 000 J = 216 kJ) ->
   Look-Ahead Store Equations (GPE = mgh, KE = 1/2 m v^2, 2x speed -> 4x KE). */
scene('workpower', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Staircase Showdown ('stairs') */
  const stairPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, stairPanel);
  T(stairPanel, 0, -182, 'SAME WORK (3000 J) — DIFFERENT POWER!', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stairPanel, 0, -148, 'Two 60 kg students climb the exact same 5 m staircase (600 N × 5 m = 3000 J)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Priya bar (4 s -> 750 W)
  T(stairPanel, -310, -86, 'Priya — Sprint (4 s)', { size: 20, weight: 800, fill: '#56D69B' });
  const mPriya = meter(stairPanel, { w: 460, h: 38, color: '#56D69B' }); tr(mPriya, -310, -72);
  T(stairPanel, 316, -46, '750 W', { size: 26, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(stairPanel, -310, -10, '3000 J ÷ 4 s = 750 J/s', { size: 17, weight: 700, fill: '#BBF7D0', font: FB });

  // Liam bar (12 s -> 250 W)
  T(stairPanel, -310, 46, 'Liam — Walk (12 s)', { size: 20, weight: 800, fill: '#FF8A3D' });
  const mLiam = meter(stairPanel, { w: 460, h: 38, color: '#FF8A3D' }); tr(mLiam, -310, 60);
  T(stairPanel, 316, 86, '250 W', { size: 26, weight: 800, anchor: 'end', fill: '#FF8A3D' });
  T(stairPanel, -310, 122, '3000 J ÷ 12 s = 250 J/s', { size: 17, weight: 700, fill: '#FED7AA', font: FB });

  E('rect', { x: -310, y: 146, width: 620, height: 54, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 2.5 }, stairPanel);
  T(stairPanel, 0, 180, 'Same work done — **3× faster** means **3× greater power**!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. SHOWPIECE: Work Done Triangle ('work') */
  const workPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, workPanel);
  T(workPanel, 0, -176, 'WORK DONE: ENERGY TRANSFERRED BY A FORCE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const triW = ep7Triangle(workPanel, 'W', 'F', 'd', { col: '#38BDF8', s: 1.08 }); tr(triW, -184, -18);
  T(workPanel, -184, 96, 'W = F × d', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(workPanel, -184, 126, '1 J = 1 N × 1 m', { size: 17, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  E('rect', { x: -46, y: -128, width: 374, height: 158, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2.5 }, workPanel);
  T(workPanel, -24, -92, '**W** = work done in **joules (J)**', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(workPanel, -24, -56, '**F** = force in **newtons (N)**', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(workPanel, -24, -20, '**d** = distance in **metres (m)**', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(workPanel, -24, 12, '(must move in direction of force!)', { size: 16, weight: 700, fill: '#94A3B8', font: FB });

  E('rect', { x: -46, y: 48, width: 374, height: 118, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, workPanel);
  T(workPanel, 141, 86, 'HOLDING A HEAVY BAG STILL?', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(workPanel, 141, 120, 'd = 0 m  →  W = F × 0 = **0 J**!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(workPanel, 141, 148, 'Zero mechanical work done on the bag!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 3. SHOWPIECE: Power Triangle ('power') */
  const powPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, powPanel);
  T(powPanel, 0, -176, 'POWER: RATE OF ENERGY TRANSFER', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const triP = ep7Triangle(powPanel, 'E', 'P', 't', { col: '#56D69B', s: 1.08 }); tr(triP, -184, -18);
  T(powPanel, -184, 96, 'P = E ÷ t = W ÷ t', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(powPanel, -184, 126, 'E = P × t   ·   t = E ÷ P', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -46, y: -128, width: 374, height: 158, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#56D69B', 'stroke-width': 2.5 }, powPanel);
  T(powPanel, -24, -92, '**P** = power in **watts (W)**', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(powPanel, -24, -56, '**E** (or **W**) = energy in **joules (J)**', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(powPanel, -24, -20, '**t** = time in **seconds (s)**', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(powPanel, -24, 14, '**1 W = 1 J/s**   ·   **1 kW = 1000 W**', { size: 17.5, weight: 800, fill: '#FDE68A', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -46, y: 48, width: 374, height: 118, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, powPanel);
  T(powPanel, 141, 90, 'SAME JOB IN HALF THE TIME?', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(powPanel, 141, 130, 'Dividing by ½ t → **2× THE POWER!**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 4. Two-Step Lab Trolley Worked Example ('trolley') */
  const trolleySteps = sci9Steps(d.fg, 'WORKED EXAMPLE: PUSHING A LAB TROLLEY', [
    ['SI UNITS', 'F = **45 N**  ·  d = **8.0 m**  ·  t = **6.0 s** (all SI ✓)'],
    ['(a) WORK', '**W = F × d = 45 × 8.0 = 360 J**'],
    ['(b) POWER', '**P = W ÷ t = 360 ÷ 6.0 = 60 W**'],
  ], { w: 720, stroke: SCI9.accent });

  /* 5. SI Unit Audit ('units') */
  const auditPanel = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, auditPanel);
  T(auditPanel, 0, -164, 'SI UNIT AUDIT — CONVERT BEFORE SUBSTITUTING!', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const CONV = [
    ['Minutes → Seconds', '× 60', '1.5 min = 90 s', '#FF6B6B'],
    ['Centimetres → Metres', '÷ 100', '50 cm = 0.50 m', '#38BDF8'],
    ['Kilowatts → Watts', '× 1000', '2.4 kW = 2400 W', '#56D69B'],
  ];
  const convBoxes = CONV.map(([lbl, opTxt, ex, col], i) => {
    const g = G(auditPanel), y = -114 + i * 102;
    E('rect', { x: -318, y, width: 636, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, g);
    T(g, -292, y + 36, lbl, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(g, -292, y + 66, 'Example: ' + ex, { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
    const pill = ep7Pill(g, opTxt, { size: 25, stroke: col, color: col, w: 150 });
    tr(pill, 224, y + 42);
    return g;
  });

  /* 6. 2.4 kW Kettle Unit Conversion ('kettle') */
  const kettleSteps = sci9Steps(d.fg, 'WORKED EXAMPLE: 2.4 kW KETTLE FOR 1.5 MINUTES', [
    ['POWER', 'Convert kW → W: **2.4 × 1000 = 2400 W**'],
    ['TIME', 'Convert min → s: **1.5 × 60 = 90 s**'],
    ['ENERGY', '**E = P × t = 2400 × 90 = 216 000 J**'],
    ['KILOJOULES', 'Divide by 1000: **216 000 ÷ 1000 = 216 kJ** ✓'],
  ], { w: 720, stroke: SCI9.gold });

  /* 7. Look-Ahead GPE & KE Store Equations ('gpeke') */
  const storeEqCmp = sci9Compare(d.fg,
    { title: 'GPE (HEIGHT STORE)', col: SCI9.emerald, body: '**Eₚ = m × g × h**\n\nm = mass (kg)\ng ≈ **9.8** or **10 N/kg**\nh = vertical height (m)\n\nWork done lifting against weight m g!' },
    { title: 'KINETIC ENERGY (MOTION)', col: SCI9.sky, body: '**Eₖ = ½ × m × v²**\n\nm = mass (kg)\nv = speed (m/s)\n\nBecause of **v²**, doubling speed **quadruples (4×)** kinetic energy!' },
    { w: 720 }
  );

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('work') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('power') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('trolley') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('units') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('kettle') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('gpeke') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } });

  d.pop(stairPanel, at('stairs') + 0.05, end('stairs') + 0.2, 780, 385);
  d.pop(workPanel, at('work') + 0.05, end('work') + 0.2, 780, 385);
  d.pop(powPanel, at('power') + 0.05, end('power') + 0.2, 780, 385);
  d.pop(trolleySteps, at('trolley') + 0.05, end('trolley') + 0.2, 780, 380);
  d.pop(auditPanel, at('units') + 0.05, end('units') + 0.2, 780, 385);
  d.pop(kettleSteps, at('kettle') + 0.05, end('kettle') + 0.2, 780, 380);
  d.pop(storeEqCmp, at('gpeke') + 0.05, end('gpeke') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('stairs') && t <= end('stairs') + 0.3) {
      mPriya.set(P(t, mid('stairs', 0.26), 0.7, easeOut) * 1.0);
      mLiam.set(P(t, mid('stairs', 0.42), 0.7, easeOut) * 0.333);
    }
    trolleySteps.step(
      P(t, mid('trolley', 0.08), 0.24, linear) +
      P(t, mid('trolley', 0.36), 0.24, linear) +
      P(t, mid('trolley', 0.66), 0.24, linear)
    );
    if (t >= at('units') && t <= end('units') + 0.3) {
      convBoxes.forEach((g, i) => op(g, P(t, mid('units', 0.14 + i * 0.24), 0.28, pop)));
    }
    kettleSteps.step(
      P(t, mid('kettle', 0.06), 0.20, linear) +
      P(t, mid('kettle', 0.22), 0.20, linear) +
      P(t, mid('kettle', 0.38), 0.20, linear) +
      P(t, mid('kettle', 0.54), 0.20, linear)
    );
  };
});
