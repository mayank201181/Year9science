/* Scene 3: Ohm's law, I-V curves & sensors.
   Ohm's Law (V = I x R, constant T) -> Worked example (6 V / 0.4 A = 15 ohm) ->
   Ohmic I-V graph (steeper = LOWER resistance, gradient = 1/R) ->
   SHOWPIECE Filament Lamp S-curve + animated vibrating hot tungsten lattice colliding with electrons ->
   Diode one-way I-V curve (~0.7 V forward bias, zero reverse bias) ->
   Semiconductor Sensors: L-U-R-D (LDR) & T-U-R-D (NTC Thermistor) ->
   LDR 12 V Worked Example (200 ohm -> 0.06 A vs 4000 ohm -> 0.003 A) ->
   Singapore Streetlights, MRT Tunnel Lighting & Classroom AC Thermostats. */
scene('ohmslaw', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Ohm's Law Definition ('ohm') */
  const ohmPanel = G(d.fg);
  E('rect', { x: -355, y: -218, width: 710, height: 436, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, ohmPanel);
  T(ohmPanel, 0, -176, "RESISTANCE & OHM'S LAW", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -322, y: -144, width: 644, height: 150, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: SCI9.gold, 'stroke-width': 3 }, ohmPanel);
  T(ohmPanel, 0, -86, 'V = I × R', { size: 52, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ohmPanel, 0, -34, '**V** = Potential difference (V)  ·  **I** = Current (A)  ·  **R** = Resistance (ohms, Ω)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(ohmPanel, 0, -6, 'Rearranged:  **R = V ÷ I**   and   **I = V ÷ R**', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -322, y: 26, width: 644, height: 158, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, ohmPanel);
  T(ohmPanel, 0, 62, 'OHMIC CONDUCTOR CONDITION:', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ohmPanel, 0, 102, 'Current (**I**) is **directly proportional** to PD (**V**)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ohmPanel, 0, 138, '**PROVIDED TEMPERATURE STAYS CONSTANT!**', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(ohmPanel, 0, 168, '(e.g. a fixed metal resistor at steady room temperature)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 2. Ohm's Law Worked Example ('ohmwork') */
  const ohmSteps = sci9Steps(d.fg, "WORKED EXAMPLE: OHM'S LAW (6 V, 0.4 A)", [
    ['FORMULA', '**V = I × R**'],
    ['REARRANGE', 'Make R the subject:  **R = V ÷ I**'],
    ['SUBSTITUTE', 'R = **6 V ÷ 0.4 A**'],
    ['ANSWER', 'R = **15 Ω** ✓'],
  ], { w: 700, stroke: SCI9.sky });

  /* 3. Ohmic I-V Graph ('ivres') */
  const ivPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, ivPanel);
  T(ivPanel, 0, -178, 'OHMIC RESISTOR I–V GRAPH (CONSTANT TEMP)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes centred at (-110, 6)
  E('rect', { x: -324, y: -146, width: 396, height: 292, rx: 14, fill: '#07131E', stroke: '#334155', 'stroke-width': 2 }, ivPanel);
  const ox = -126, oy = 0;
  E('line', { x1: ox, y1: -130, x2: ox, y2: 130, stroke: '#94A3B8', 'stroke-width': 2.5 }, ivPanel);
  E('line', { x1: ox - 175, y1: oy, x2: ox + 175, y2: oy, stroke: '#94A3B8', 'stroke-width': 2.5 }, ivPanel);
  T(ivPanel, ox + 14, -112, 'I (A)', { size: 16.5, weight: 800, fill: '#FFE45C' });
  T(ivPanel, ox + 150, -10, 'V (V)', { size: 16.5, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Steep green line = LOWER R; shallow amber line = HIGHER R
  const steepL = E('line', { x1: ox - 86, y1: oy + 114, x2: ox + 86, y2: oy - 114, stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, ivPanel);
  const shalL = E('line', { x1: ox - 154, y1: oy + 52, x2: ox + 154, y2: oy - 52, stroke: '#F59E0B', 'stroke-width': 4, 'stroke-dasharray': '8 6', 'stroke-linecap': 'round' }, ivPanel);
  T(ivPanel, ox + 96, -114, 'Steeper\n= LOW R', { size: 15, weight: 800, fill: '#56D69B', font: FB, lh: 18 });
  T(ivPanel, ox - 164, 78, 'Flatter\n= HIGH R', { size: 14.5, weight: 800, anchor: 'start', fill: '#FDE68A', font: FB, lh: 18 });

  // Right callout box
  E('rect', { x: 90, y: -146, width: 238, height: 292, rx: 14, fill: 'rgba(86,214,155,0.10)', stroke: '#56D69B', 'stroke-width': 2.5 }, ivPanel);
  T(ivPanel, 209, -110, 'KEY I–V RULE', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ivPanel, 209, -68, 'Straight line\nthrough **(0, 0)**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });
  T(ivPanel, 209, 4, 'Gradient = I ÷ V\n= **1 ÷ R**', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB, lh: 24 });
  T(ivPanel, 209, 76, 'Steeper line =\n**LOWER R**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 24 });

  E('rect', { x: -324, y: 162, width: 652, height: 42, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 2 }, ivPanel);
  T(ivPanel, 0, 189, 'Always check axes (I vs V) — then compute **R = V ÷ I** from coordinates!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 4. SHOWPIECE: Filament Lamp S-Curve + Vibrating Tungsten Lattice ('filament') */
  const filPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: '#FF6B6B', 'stroke-width': 4 }, filPanel);
  T(filPanel, 0, -182, 'FILAMENT LAMP (NON-OHMIC): WHY IT CURVES FLAT', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: S-curve I-V graph
  E('rect', { x: -330, y: -150, width: 320, height: 274, rx: 14, fill: '#07131E', stroke: '#475569', 'stroke-width': 2 }, filPanel);
  const fx = -170, fy = -12;
  E('line', { x1: fx, y1: -134, x2: fx, y2: 106, stroke: '#94A3B8', 'stroke-width': 2.2 }, filPanel);
  E('line', { x1: fx - 140, y1: fy, x2: fx + 140, y2: fy, stroke: '#94A3B8', 'stroke-width': 2.2 }, filPanel);
  T(filPanel, fx + 10, -118, 'I', { size: 16, weight: 800, fill: '#FFE45C' });
  T(filPanel, fx + 128, -20, 'V', { size: 16, weight: 800, fill: '#FFE45C' });
  E('path', { d: `M${fx - 122},${fy + 84} C${fx - 64},${fy + 80} ${fx - 26},${fy + 52} ${fx},${fy} C${fx + 26},${fy - 52} ${fx + 64},${fy - 80} ${fx + 122},${fy - 84}`, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, filPanel);
  T(filPanel, fx, 98, 'S-curve flattens → R INCREASES!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: Hot vibrating tungsten lattice
  E('rect', { x: 10, y: -150, width: 320, height: 274, rx: 14, fill: '#1F1114', stroke: '#FF8A3D', 'stroke-width': 2.8 }, filPanel);
  T(filPanel, 170, -120, 'HOT TUNGSTEN FILAMENT', { size: 17, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const filHalo = E('ellipse', { cx: 170, cy: -16, rx: 135, ry: 88, fill: glow('#FF8A3D'), opacity: 0.35 }, filPanel);
  const filIons = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const ix = 68 + col * 68, iy = -70 + row * 56;
      const ion = ep9Charge(filPanel, '+', 13);
      tr(ion, ix, iy);
      filIons.push({ el: ion, x: ix, y: iy, ph: (row * 4 + col) * 1.1 });
    }
  }
  const filE = [];
  for (let i = 0; i < 4; i++) {
    const eDot = ep9Charge(filPanel, '-', 9);
    filE.push({ el: eDot, x0: 36 + i * 74, y: -42 + (i % 2) * 56 });
  }
  T(filPanel, 170, 102, 'Hot ions vibrate faster → MORE collisions!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Causal chain bar at bottom
  E('rect', { x: -330, y: 140, width: 660, height: 64, rx: 12, fill: 'rgba(255,107,107,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.2 }, filPanel);
  T(filPanel, 0, 179, 'Higher I → **Temp rises** → Metal ions **vibrate more** → **More collisions** → **R rises!**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Diode I-V Curve ('diode') */
  const dioPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, dioPanel);
  T(dioPanel, 0, -178, 'DIODE I–V GRAPH: ONE-WAY CURRENT VALVE', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -326, y: -146, width: 380, height: 280, rx: 14, fill: '#07131E', stroke: '#334155', 'stroke-width': 2 }, dioPanel);
  const dx = -136, dy = 48;
  E('line', { x1: dx, y1: -128, x2: dx, y2: 112, stroke: '#94A3B8', 'stroke-width': 2.2 }, dioPanel);
  E('line', { x1: dx - 165, y1: dy, x2: dx + 165, y2: dy, stroke: '#94A3B8', 'stroke-width': 2.2 }, dioPanel);
  T(dioPanel, dx + 10, -112, 'I', { size: 16, weight: 800, fill: '#FFE45C' });
  T(dioPanel, dx + 150, dy - 10, 'V', { size: 16, weight: 800, fill: '#FFE45C' });
  // Diode curve: flat 0 for -V up to +0.7 V, then shoots up
  E('path', { d: `M${dx - 150},${dy} L${dx + 46},${dy} C${dx + 76},${dy} ${dx + 94},${dy - 36} ${dx + 108},${dy - 160}`, fill: 'none', stroke: '#56D69B', 'stroke-width': 4.8, 'stroke-linecap': 'round' }, dioPanel);
  E('circle', { cx: dx + 46, cy: dy, r: 5.5, fill: '#FFE45C' }, dioPanel);
  T(dioPanel, dx + 52, dy + 26, '~0.7 V', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(dioPanel, dx - 82, dy - 18, 'Reverse: I = 0', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });

  // Right explanation + diode symbol
  const dSym = ep9Sym(dioPanel, 'diode', { s: 1.4 }); tr(dSym, 198, -94);
  E('rect', { x: 74, y: -38, width: 254, height: 172, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.4 }, dioPanel);
  T(dioPanel, 201, -4, 'Reverse bias (−V):', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(dioPanel, 201, 22, 'Huge R → **I = 0 A**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });
  T(dioPanel, 201, 66, 'Forward bias (> 0.7 V):', { size: 17, weight: 800, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(dioPanel, 201, 94, 'Low R → **I rises steeply!**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  E('rect', { x: -326, y: 150, width: 652, height: 48, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: SCI9.accent, 'stroke-width': 2 }, dioPanel);
  T(dioPanel, 0, 181, 'Allows current in **ONE direction only** — an LED also emits light!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 6. Semiconductor Sensors: L-U-R-D & T-U-R-D ('sensors') */
  const senPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.violet, 'stroke-width': 4 }, senPanel);
  T(senPanel, 0, -182, 'SMART SEMICONDUCTOR SENSORS: L-U-R-D & T-U-R-D', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const drawSensor = (cx, title, symKind, xLbl, mnem, sub, col) => {
    E('rect', { x: cx - 156, y: -150, width: 312, height: 286, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.8 }, senPanel);
    T(senPanel, cx, -118, title, { size: 18.5, weight: 800, anchor: 'middle', fill: col });
    const s = ep9Sym(senPanel, symKind, { s: 0.95 }); tr(s, cx + 78, -68);
    // Downward curve
    const gx = cx - 122, gy = 38;
    E('line', { x1: gx, y1: gy - 104, x2: gx, y2: gy, stroke: '#94A3B8', 'stroke-width': 2.2 }, senPanel);
    E('line', { x1: gx, y1: gy, x2: gx + 230, y2: gy, stroke: '#94A3B8', 'stroke-width': 2.2 }, senPanel);
    E('path', { d: `M${gx + 14},${gy - 94} C${gx + 34},${gy - 34} ${gx + 86},${gy - 14} ${gx + 218},${gy - 8}`, fill: 'none', stroke: col, 'stroke-width': 4.2, 'stroke-linecap': 'round' }, senPanel);
    T(senPanel, gx - 14, gy - 84, 'R', { size: 16, weight: 800, fill: '#FFE45C' });
    T(senPanel, gx + 124, gy + 22, xLbl, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(senPanel, cx, 92, mnem, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(senPanel, cx, 120, sub, { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  };
  drawSensor(-170, 'LDR (Light Sensor)', 'ldr', 'Light Intensity →', 'L-U-R-D', 'Light Up → R Down', '#38BDF8');
  drawSensor(170, 'NTC THERMISTOR', 'thermistor', 'Temperature →', 'T-U-R-D', 'Temp Up → R Down', '#FF6B6B');

  E('rect', { x: -326, y: 150, width: 652, height: 54, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: SCI9.violet, 'stroke-width': 2.2 }, senPanel);
  T(senPanel, 0, 184, 'Opposite of a metal filament: light/heat frees **more charge carriers** → **R drops**!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 7. LDR Worked Example on 12 V ('ldrex') */
  const ldrCmp = sci9Compare(d.fg,
    { title: 'BRIGHT SUNLIGHT (12 V)', col: '#FFE45C',
      body: 'LDR resistance drops low:\n**R = 200 Ω**\n\nI = V ÷ R = 12 ÷ 200\n= **0.06 A (60 mA)**\n\nLarge current flows!' },
    { title: 'DARKNESS (12 V)', col: '#38BDF8',
      body: 'LDR resistance jumps 20×:\n**R = 4000 Ω**\n\nI = V ÷ R = 12 ÷ 4000\n= **0.003 A (3 mA)**\n\nCurrent drops to **1/20**!' },
    { w: 720 });

  /* 8. Singapore Real-World Applications ('real') */
  const realCard = sci9Card(d.fg, '**SMART SENSORS AROUND SINGAPORE**\n\n• **Automatic Streetlights & Garden Lights (LDR):** At tropical dusk or monsoon clouds, darkness raises LDR resistance, triggering LED lights automatically.\n\n• **Classroom Air-Conditioners (NTC Thermistor):** As the room cools, thermistor resistance rises until the controller switches off the compressor to save energy!', {
    w: 710, size: 22, stroke: SCI9.emerald, boldFill: '#FFE45C', tab: 'SINGAPORE PHYSICS', tabCol: '#15803D',
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('ohmwork') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('ivres') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('filament') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'shock' } } })
    .shot(at('diode') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('sensors') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('ldrex') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('real') - 0.05, { set: 'room', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } });

  d.pop(ohmPanel, at('ohm') + 0.05, end('ohm') + 0.2, 780, 385);
  d.pop(ohmSteps, at('ohmwork') + 0.05, end('ohmwork') + 0.2, 780, 385);
  d.pop(ivPanel, at('ivres') + 0.05, end('ivres') + 0.2, 780, 385);
  d.pop(filPanel, at('filament') + 0.05, end('filament') + 0.2, 780, 385);
  d.pop(dioPanel, at('diode') + 0.05, end('diode') + 0.2, 780, 385);
  d.pop(senPanel, at('sensors') + 0.05, end('sensors') + 0.2, 780, 385);
  d.pop(ldrCmp, at('ldrex') + 0.05, end('ldrex') + 0.2, 780, 385);
  d.pop(realCard, at('real') + 0.05, end('real') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    const sp = S.reduce ? 0 : 1;
    if (t >= at('ohmwork') && t <= end('ohmwork') + 0.3) {
      ohmSteps.step(1 + P(t, mid('ohmwork', 0.12), 2.0, linear) * 3.5);
    }
    if (t >= at('filament') && t <= end('filament') + 0.3) {
      const heat = clamp((t - at('filament')) / 3.0);
      op(filHalo, 0.2 + 0.55 * heat);
      const amp = (2 + 6 * heat) * sp;
      filIons.forEach(ion => {
        tr(ion.el, ion.x + Math.sin(t * 28 + ion.ph) * amp, ion.y + Math.cos(t * 33 + ion.ph) * amp);
      });
      filE.forEach(({ el, x0, y }, i) => {
        const x = 34 + (((x0 - 34) + t * 52 * sp) % 272);
        tr(el, x, y + Math.sin(t * 14 + i * 2) * 8 * sp);
      });
    }
  };
});
