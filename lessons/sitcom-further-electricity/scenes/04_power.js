/* Scene 4: Electrical power, energy & 3-pin plugs.
   Hairdryer 1840 W / 230 V = 8 A -> 13 A fuse drawer puzzle ->
   Power & Energy equations (P = I x V, E = P x t, 1 W = 1 J/s, cancellation proof) ->
   Kettle worked example (2300 W, 230 V, 2 min -> 10 A, 13 A fuse, 276 000 J = 276 kJ) ->
   USB-C fast charging (5 V x 12 A vs 20 V x 3 A for 60 W) ->
   SHOWPIECE Animated UK/Singapore BS 1363 3-Pin Plug (bLue Left, bRown Right + Fuse, sTriped Top) ->
   Earth Wire + Live Fuse Fault Protection sequence + RCCB/MCB circuit breaker ->
   Double Insulation (plastic case, double-square symbol) vs 13 A fuse on 1 A lamp fire hazard. */
scene('power', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Hairdryer Fuse Puzzle ('hairdryer') */
  const hdPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, hdPanel);
  T(hdPanel, 0, -178, 'DISCOVERY: PICK THE RIGHT PLUG FUSE!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -146, width: 652, height: 112, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, hdPanel);
  T(hdPanel, 0, -110, 'Singapore Mains Hairdryer:  **P = 1840 W**  on  **V = 230 V**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(hdPanel, 0, -64, 'Normal current:  **I = P ÷ V = 1840 ÷ 230 = 8 A**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  // 3 Fuses from drawer
  const FUSES = [
    { cx: -210, lbl: '3 A FUSE', sub: 'Melts in normal use! ✗', col: '#FF6B6B', ok: false },
    { cx: 0,    lbl: '5 A FUSE', sub: 'Melts in normal use! ✗', col: '#FF6B6B', ok: false },
    { cx: 210,  lbl: '13 A FUSE', sub: 'Next above 8 A! ✓', col: '#56D69B', ok: true },
  ];
  const fuseTiles = FUSES.map(f => {
    const g = G(hdPanel);
    E('rect', { x: f.cx - 96, y: -12, width: 192, height: 142, rx: 14, fill: f.ok ? 'rgba(86,214,155,0.16)' : 'rgba(239,68,68,0.12)', stroke: f.col, 'stroke-width': f.ok ? 3.5 : 2.2 }, g);
    // Cartridge icon
    E('rect', { x: f.cx - 50, y: 12, width: 100, height: 34, rx: 6, fill: '#1E293B', stroke: f.col, 'stroke-width': 3 }, g);
    E('rect', { x: f.cx - 58, y: 14, width: 14, height: 30, rx: 3, fill: '#CBD5E1' }, g);
    E('rect', { x: f.cx + 44, y: 14, width: 14, height: 30, rx: 3, fill: '#CBD5E1' }, g);
    T(g, f.cx, 35, f.lbl.split(' ')[0] + ' A', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, f.cx, 78, f.lbl, { size: 18, weight: 800, anchor: 'middle', fill: f.col });
    T(g, f.cx, 108, f.sub, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  });

  E('rect', { x: -326, y: 148, width: 652, height: 52, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 2 }, hdPanel);
  T(hdPanel, 0, 181, 'Rule: pick the standard rating (**3 A, 5 A, 13 A**) just **ABOVE** normal current!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 2. Power & Energy Equations + Proof ('powereq') */
  const eqPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, eqPanel);
  T(eqPanel, 0, -178, 'ELECTRICAL POWER (W) & ENERGY TRANSFERRED (J)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -146, width: 312, height: 156, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: SCI9.gold, 'stroke-width': 2.8 }, eqPanel);
  T(eqPanel, -170, -110, 'POWER (1 W = 1 J/s)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(eqPanel, -170, -56, 'P = I × V', { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(eqPanel, -170, -14, 'watts = amps × volts', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  E('rect', { x: 14, y: -146, width: 312, height: 156, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.8 }, eqPanel);
  T(eqPanel, 170, -110, 'ENERGY TRANSFERRED', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(eqPanel, 170, -56, 'E = P × t', { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(eqPanel, 170, -14, 'joules = W × s  (or I × V × t)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  E('rect', { x: -326, y: 32, width: 652, height: 164, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, eqPanel);
  T(eqPanel, 0, 68, 'WHY DOES P = I × V WORK?', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(eqPanel, 0, 114, 'I × V  =  (Q ÷ t) × (E ÷ Q)  =  **E ÷ t  =  P**', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(eqPanel, 0, 154, 'Coulombs (Q) cancel cleanly — leaving **joules per second (watts)**!', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  /* 3. Kettle Worked Example ('kettle') */
  const ketSteps = sci9Steps(d.fg, 'WORKED EXAMPLE: 2300 W KETTLE ON 230 V FOR 2 MIN', [
    ['(a) CURRENT', 'I = P ÷ V = 2300 ÷ 230 = **10 A**'],
    ['(b) FUSE', 'Next rating above 10 A → fit a **13 A fuse** ✓'],
    ['(c) TIME', 'Convert minutes:  t = 2 × 60 = **120 s**'],
    ['(c) ENERGY', 'E = 2300 × 120 = **276 000 J = 276 kJ** ✓'],
  ], { w: 710, stroke: SCI9.sky });

  /* 4. USB-C Fast Charging ('usbc') */
  const usbCmp = sci9Compare(d.fg,
    { title: 'OLD 5 V CHARGER (60 W)', col: '#FF6B6B',
      body: 'To deliver **60 W** at only **5 V**:\n\nI = 60 ÷ 5 = **12 A**!\n\nHuge current heats up the wire → needs thick, hot cables.' },
    { title: 'USB-C 20 V FAST CHARGE (60 W)', col: '#56D69B',
      body: 'Boost voltage **4×** to **20 V**:\n\nI = 60 ÷ 20 = **3 A**!\n\nOne-quarter the current → **thin, cool** laptop charging cables!' },
    { w: 720 });

  /* 5. SHOWPIECE: UK / Singapore BS 1363 3-Pin Plug ('plug') */
  const plugPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI9.gold, 'stroke-width': 4 }, plugPanel);
  T(plugPanel, 0, -182, 'UK / SINGAPORE BS 1363 3-PIN PLUG (230 V AC, 50 Hz)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bigPlug = ep9Plug(plugPanel, { s: 0.96 }); tr(bigPlug, 0, 22);

  // Left callout: Neutral (Blue)
  E('rect', { x: -334, y: -56, width: 190, height: 106, rx: 12, fill: 'rgba(59,130,246,0.16)', stroke: '#3B82F6', 'stroke-width': 2.5 }, plugPanel);
  T(plugPanel, -239, -24, 'bLue → LEFT', { size: 18, weight: 800, anchor: 'middle', fill: '#60A5FA' });
  T(plugPanel, -239, 6, 'NEUTRAL (0 V)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(plugPanel, -239, 32, 'Completes circuit', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right callout: Live (Brown + Fuse)
  E('rect', { x: 144, y: -56, width: 190, height: 106, rx: 12, fill: 'rgba(180,83,9,0.24)', stroke: '#F59E0B', 'stroke-width': 2.5 }, plugPanel);
  T(plugPanel, 239, -24, 'bRown → RIGHT', { size: 18, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  T(plugPanel, 239, 6, 'LIVE (230 V)', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(plugPanel, 239, 32, 'Fuse & switch here!', { size: 14, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Top callout: Earth (Striped)
  const earthPill = ep9Pill(plugPanel, 'sTriped → TOP · EARTH (Green/Yellow, 0 V)', { size: 17.5, stroke: '#22C55E', color: '#86EFAC' });
  tr(earthPill, 0, -142);

  // Bottom strip
  E('rect', { x: -334, y: 160, width: 668, height: 44, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: SCI9.accent, 'stroke-width': 2 }, plugPanel);
  T(plugPanel, 0, 188, 'Brass pins **conduct** · Plastic case **insulates** · Cable grip anchors wires!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 6. Earth Wire + Live Fuse Fault Protection ('earth') */
  const earthPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: '#FF6B6B', 'stroke-width': 4 }, earthPanel);
  T(earthPanel, 0, -182, 'HOW EARTH WIRE + LIVE FUSE STOP ELECTRIC SHOCK', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mini metal-cased appliance diagram on top
  E('rect', { x: -324, y: -152, width: 648, height: 158, rx: 14, fill: '#0A1926', stroke: '#475569', 'stroke-width': 2 }, earthPanel);
  // Metal Toaster box on right
  E('rect', { x: 112, y: -124, width: 176, height: 106, rx: 12, fill: '#334155', stroke: '#CBD5E1', 'stroke-width': 3.5 }, earthPanel);
  T(earthPanel, 200, -76, 'METAL CASE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(earthPanel, 200, -48, 'Toaster', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Live wire with fuse from left to metal case fault
  const faultLive = wire(earthPanel, [[-294, -104], [112, -104]], { color: '#B45309', width: 6, dot: 6, dotColor: '#FF6B6B', spacing: 48 });
  E('rect', { x: -164, y: -122, width: 88, height: 36, rx: 6, fill: '#33151B', stroke: '#FF6B6B', 'stroke-width': 3 }, earthPanel);
  const fMeltGlow = E('circle', { cx: -120, cy: -104, r: 34, fill: glow('#FF6B6B') }, earthPanel);
  T(earthPanel, -120, -98, 'LIVE FUSE', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const faultZap = spark(earthPanel, 18, { color: '#FFE45C', seed: 9 }); tr(faultZap, 112, -104);

  // Low-resistance Earth wire draining fault safely away
  const faultEarth = wire(earthPanel, [[112, -46], [-294, -46]], { color: '#16A34A', width: 6, dot: 6, dotColor: '#FACC15', spacing: 46 });
  T(earthPanel, -120, -20, 'Low-R Earth Wire (0 V) → Ground', { size: 15, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });

  // 3 causal steps below
  const eRows = [
    ['1. FAULT', 'Loose **230 V live wire** touches the **metal casing**.', '#FF6B6B'],
    ['2. SURGE', 'Huge current rushes down the **low-resistance earth wire**.', '#FACC15'],
    ['3. CUT-OFF', '**Live fuse melts** (or resettable **circuit breaker** trips) → SAFE! ✓', '#56D69B'],
  ].map(([tag, desc, col], i) => {
    const g = G(earthPanel), y = 24 + i * 62;
    E('rect', { x: -324, y, width: 648, height: 52, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.2 }, g);
    T(g, -268, y + 33, tag, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(g, -206, y + 33, desc, { size: 16, weight: 700, fill: '#FFFFFF', boldFill: col, font: FB });
    return g;
  });

  /* 7. Double Insulation vs Oversized Fuse Hazard ('double') */
  const dblPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.violet, 'stroke-width': 4 }, dblPanel);
  T(dblPanel, 0, -178, 'DOUBLE INSULATION & FUSE SIZING SAFETY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Double Insulation
  E('rect', { x: -328, y: -144, width: 314, height: 332, rx: 16, fill: 'rgba(86,214,155,0.10)', stroke: '#56D69B', 'stroke-width': 2.8 }, dblPanel);
  T(dblPanel, -171, -108, 'DOUBLE INSULATION', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Double-square official icon
  E('rect', { x: -206, y: -84, width: 70, height: 70, rx: 4, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4 }, dblPanel);
  E('rect', { x: -191, y: -69, width: 40, height: 40, rx: 3, fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5 }, dblPanel);
  T(dblPanel, -171, 20, 'Plastic outer casing\n(e.g. phone charger)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });
  T(dblPanel, -171, 86, 'Outer case CANNOT\nbecome live →\n**NO earth wire needed!**', { size: 17, weight: 700, anchor: 'middle', fill: '#BBF7D0', boldFill: '#FFE45C', font: FB, lh: 24 });

  // Right: Oversized Fuse Trap
  E('rect', { x: 14, y: -144, width: 314, height: 332, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 2.8 }, dblPanel);
  T(dblPanel, 171, -108, 'OVERSIZED FUSE TRAP!', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(dblPanel, 171, -54, '1 A Lamp + 13 A Fuse ✗', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dblPanel, 171, 4, 'A dangerous **10 A fault**\nwill NOT melt a 13 A fuse!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB, lh: 25 });
  T(dblPanel, 171, 86, 'Thin flex overheats &\ncatches fire! Fit a **3 A** fuse!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#56D69B', font: FB, lh: 25 });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('powereq') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('kettle') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('usbc') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('plug') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('earth') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'shock' } } })
    .shot(at('double') - 0.05, { set: 'room', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'annoyed' } } });

  d.pop(hdPanel, at('hairdryer') + 0.05, end('hairdryer') + 0.2, 780, 385);
  d.pop(eqPanel, at('powereq') + 0.05, end('powereq') + 0.2, 780, 385);
  d.pop(ketSteps, at('kettle') + 0.05, end('kettle') + 0.2, 780, 385);
  d.pop(usbCmp, at('usbc') + 0.05, end('usbc') + 0.2, 780, 385);
  d.pop(plugPanel, at('plug') + 0.05, end('plug') + 0.2, 780, 385);
  d.pop(earthPanel, at('earth') + 0.05, end('earth') + 0.2, 780, 385);
  d.pop(dblPanel, at('double') + 0.05, end('double') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    const sp = S.reduce ? 0 : 1;
    if (t >= at('hairdryer') && t <= end('hairdryer') + 0.3) {
      fuseTiles.forEach((g, i) => op(g, P(t, mid('hairdryer', 0.28 + i * 0.16), 0.3, pop)));
    }
    if (t >= at('kettle') && t <= end('kettle') + 0.3) {
      ketSteps.step(1 + P(t, mid('kettle', 0.1), 2.8, linear) * 3.5);
    }
    if (t >= at('earth') && t <= end('earth') + 0.3) {
      const blown = t >= mid('earth', 0.65);
      faultLive.set(blown ? 0 : 1);
      faultEarth.set(blown ? 0 : 1);
      faultLive.upd(t, 125 * sp);
      faultEarth.upd(t, 125 * sp);
      op(fMeltGlow, blown ? 0.95 : 0.3 + 0.4 * wave(t, 0.5));
      faultZap.upd(t);
      op(faultZap, blown ? 0 : 1);
      eRows.forEach((g, i) => op(g, P(t, mid('earth', 0.1 + i * 0.25), 0.3, pop)));
    }
  };
});
