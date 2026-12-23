/* Scene 2: Ohm's law, 3 I-V characteristic graphs, LDR & Thermistor inverse curves, and Potential Divider.
   V = IR & Wire Factors -> SHOWPIECE 3-Panel I-V Characteristic Lab (Resistor, Filament Lamp + vibrating metal ions, Diode) ->
   LDR & NTC Thermistor Inverse Resistance Curves -> Animated Potential Divider (6 V: Cold 2 V -> Warm 4 V spinning fan!). */
scene('ivgraphs', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('mole');

  // 1. Ohm's Law & Wire Factors ('ohm')
  const ohmPanel = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, ohmPanel);
  T(ohmPanel, 0, -168, "RESISTANCE & OHM'S LAW", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ohmEq = chip(ohmPanel, 'R = V ÷ I   (V = I × R)   ·   Unit: ohm (Ω)', { size: 21, fill: '#0F2433', stroke: SCI11.gold, sw: 3, color: '#FFFFFF' });
  tr(ohmEq, 0, -110);
  T(ohmPanel, 0, -56, "Ohm's Law: I ∝ V  PROVIDED TEMPERATURE STAYS CONSTANT!", { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Wire length & CSA visual
  E('rect', { x: -326, y: -24, width: 310, height: 186, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ohmPanel);
  T(ohmPanel, -171, 10, 'WIRE LENGTH (beyond 4PH1)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -296, y: 36, width: 110, height: 14, rx: 7, fill: '#F59E0B' }, ohmPanel);
  T(ohmPanel, -152, 48, 'Short → Low R', { size: 15, weight: 700, fill: '#CBD5E1', font: FB });
  E('rect', { x: -296, y: 80, width: 250, height: 14, rx: 7, fill: '#EF4444' }, ohmPanel);
  T(ohmPanel, -171, 126, 'Longer = more collisions → HIGHER R!', { size: 14, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 16, y: -24, width: 310, height: 186, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 2.5 }, ohmPanel);
  T(ohmPanel, 171, 10, 'CROSS-SECTION (beyond 4PH1)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 48, y: 36, width: 130, height: 10, rx: 5, fill: '#EF4444' }, ohmPanel);
  T(ohmPanel, 194, 46, 'Thin → High R', { size: 15, weight: 700, fill: '#CBD5E1', font: FB });
  E('rect', { x: 48, y: 74, width: 130, height: 28, rx: 10, fill: '#22C55E' }, ohmPanel);
  T(ohmPanel, 194, 94, 'Wide → Low R', { size: 15, weight: 700, fill: '#56D69B', font: FB });
  T(ohmPanel, 171, 134, 'Wider = more paths → LOWER R!', { size: 14, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. SHOWPIECE 3-Panel I-V Characteristic Graphs ('resistor' .. 'diode')
  const ivPanel = G(d.fg);
  E('rect', { x: -362, y: -226, width: 724, height: 452, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, ivPanel);
  T(ivPanel, 0, -182, 'THE 3 I–V CHARACTERISTIC GRAPHS  (IGCSE MUST-KNOW)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeIVBox = (cx, title, col) => {
    const g = G(ivPanel); tr(g, cx, -32);
    E('rect', { x: -108, y: -120, width: 216, height: 244, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, -90, title, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    // Axes centered at (0, 6)
    E('line', { x1: -84, y1: 6, x2: 84, y2: 6, stroke: '#94A3B8', 'stroke-width': 2 }, g);
    E('line', { x1: 0, y1: -66, x2: 0, y2: 78, stroke: '#94A3B8', 'stroke-width': 2 }, g);
    T(g, 88, 12, 'V', { size: 14, weight: 800, fill: '#94A3B8' });
    T(g, 8, -60, 'I', { size: 14, weight: 800, fill: '#94A3B8' });
    return g;
  };

  // Panel 1: Fixed Ohmic Resistor
  const bRes = makeIVBox(-232, '1. FIXED RESISTOR', '#38BDF8');
  const pRes = E('path', { d: 'M-68,62 L68,-50', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, bRes);
  T(bRes, 0, 102, 'Straight through origin\nConstant R (const T)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Panel 2: Filament Lamp
  const bLamp = makeIVBox(0, '2. FILAMENT LAMP', '#FBBF24');
  const pLamp = E('path', { d: 'M-74,48 Q-34,42 0,6 Q34,-30 74,-36', fill: 'none', stroke: '#FBBF24', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, bLamp);
  T(bLamp, 0, 102, 'Symmetric S-curve\nHotter → R INCREASES!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Panel 3: Silicon Diode
  const bDiode = makeIVBox(232, '3. DIODE (1-WAY)', '#34D399');
  const pDiode = E('path', { d: 'M-76,6 L22,6 Q34,4 42,-20 L56,-62', fill: 'none', stroke: '#34D399', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, bDiode);
  T(bDiode, 52, 24, '0.6 V', { size: 12.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bDiode, 0, 102, 'Forward ONLY (>0.6 V)\nReverse bias: I ≈ 0', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Bottom strip inside I-V panel: Microscopic Tungsten Lattice (highlights on 'lamp') + Diode summary (on 'diode')
  const microStrip = G(ivPanel);
  E('rect', { x: -336, y: 108, width: 672, height: 96, rx: 14, fill: 'rgba(251,191,36,0.12)', stroke: '#FBBF24', 'stroke-width': 2.5 }, microStrip);
  T(microStrip, -316, 136, 'WHY LAMP CURVES:', { size: 16, weight: 800, fill: '#FFE45C' });
  T(microStrip, -316, 162, 'Hotter filament → ions vibrate MORE → more collisions → R ↑!', { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(microStrip, -316, 188, '(Temperature change — NEVER blame alternating current!)', { size: 14, weight: 700, fill: '#FCA5A5', font: FB });
  // Vibrating positive ions mini-box on right of strip (well clear of text!)
  const vibIons = [];
  for (let i = 0; i < 4; i++) {
    const ig = E('circle', { cx: 222 + i * 28, cy: 156, r: 9.5, fill: '#FF8A3D', stroke: '#FFE45C', 'stroke-width': 2 }, microStrip);
    vibIons.push({ el: ig, bx: 222 + i * 28, by: 156, ph: i * 1.4 });
  }

  const diodeStrip = G(ivPanel);
  E('rect', { x: -336, y: 108, width: 672, height: 96, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.5 }, diodeStrip);
  T(diodeStrip, -316, 136, 'DIODE ONE-WAY VALVE:', { size: 16.5, weight: 800, fill: '#56D69B' });
  T(diodeStrip, -316, 164, '• Reverse bias = huge R (current ≈ 0)', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(diodeStrip, -316, 188, '• Forward > 0.6–0.7 V = steep current rise!', { size: 15.5, weight: 700, fill: '#FFE45C', font: FB });
  // Diode symbol cleanly placed on right
  E('polygon', { points: '220,136 220,176 256,156', fill: '#34D399' }, diodeStrip);
  E('line', { x1: 258, y1: 136, x2: 258, y2: 176, stroke: '#FFFFFF', 'stroke-width': 4 }, diodeStrip);
  E('line', { x1: 196, y1: 156, x2: 282, y2: 156, stroke: '#FFFFFF', 'stroke-width': 3 }, diodeStrip);

  // 3. LDR & Thermistor Inverse Curves ('ldr' & 'therm')
  const sensPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, sensPanel);
  T(sensPanel, 0, -176, 'INPUT SENSORS: LDR & NTC THERMISTOR', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Left: LDR Graph
  const ldrG = G(sensPanel);
  E('rect', { x: -332, y: -138, width: 316, height: 322, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#FBBF24', 'stroke-width': 3 }, ldrG);
  T(ldrG, -174, -104, 'LDR (LIGHT-DEPENDENT)', { size: 17, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  E('line', { x1: -292, y1: 42, x2: -54, y2: 42, stroke: '#94A3B8', 'stroke-width': 2.5 }, ldrG);
  E('line', { x1: -292, y1: -72, x2: -292, y2: 42, stroke: '#94A3B8', 'stroke-width': 2.5 }, ldrG);
  T(ldrG, -308, -62, 'R', { size: 16, weight: 800, fill: '#FBBF24' });
  T(ldrG, -174, 66, 'Light Intensity →', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const pLDR = E('path', { d: 'M-278,-58 Q-242,26 -64,34', fill: 'none', stroke: '#FBBF24', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, ldrG);
  T(ldrG, -174, 108, 'Bright light → LOW R\nDark → HIGH R', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ldrG, -174, 160, 'Uses: street & security lights', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: NTC Thermistor Graph
  const thmG = G(sensPanel);
  E('rect', { x: 16, y: -138, width: 316, height: 322, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#34D399', 'stroke-width': 3 }, thmG);
  T(thmG, 174, -104, 'NTC THERMISTOR (HEAT)', { size: 17, weight: 800, anchor: 'middle', fill: '#34D399' });
  E('line', { x1: 56, y1: 42, x2: 294, y2: 42, stroke: '#94A3B8', 'stroke-width': 2.5 }, thmG);
  E('line', { x1: 56, y1: -72, x2: 56, y2: 42, stroke: '#94A3B8', 'stroke-width': 2.5 }, thmG);
  T(thmG, 40, -62, 'R', { size: 16, weight: 800, fill: '#34D399' });
  T(thmG, 174, 66, 'Temperature →', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const pThm = E('path', { d: 'M70,-58 Q106,26 284,34', fill: 'none', stroke: '#34D399', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, thmG);
  T(thmG, 174, 108, 'Hot → LOW R  ·  Cold → HIGH R', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const oppBadge = chip(thmG, 'OPPOSITE TO FILAMENT LAMP!', { size: 14, fill: '#991B1B', stroke: '#FF6B6B', sw: 2, color: '#FFFFFF' });
  tr(oppBadge, 174, 152);

  // 4. Potential Divider Worked Circuit ('divider')
  const divPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, divPanel);
  T(divPanel, 0, -176, 'DIVIDER (sums: 4PH1 2.19): V_out = V_s × R₂ ÷ (R₁ + R₂)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Vertical potential divider schematic on left
  E('line', { x1: -230, y1: -116, x2: -230, y2: 140, stroke: '#F2F7FA', 'stroke-width': 4 }, divPanel);
  T(divPanel, -230, -128, '6 V Supply', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(divPanel, -230, 166, '0 V', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  // R1 Thermistor box
  E('rect', { x: -262, y: -92, width: 64, height: 76, rx: 8, fill: '#0F2433', stroke: '#FF8A3D', 'stroke-width': 3.5 }, divPanel);
  T(divPanel, -230, -56, 'NTC', { size: 16, weight: 800, anchor: 'middle', fill: '#FF8A3D' });
  const rThmLbl = T(divPanel, -230, -32, '2,000 Ω', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // R2 Fixed Resistor box
  E('rect', { x: -262, y: 24, width: 64, height: 76, rx: 8, fill: '#0F2433', stroke: '#38BDF8', 'stroke-width': 3.5 }, divPanel);
  T(divPanel, -230, 58, 'Fixed', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(divPanel, -230, 82, '1,000 Ω', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // V_out tap lines to right readout
  E('path', { d: 'M-230,4 L-124,4 M-230,124 L-124,124', fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '6 5' }, divPanel);
  const vOutBox = G(divPanel); tr(vOutBox, -100, 64);
  E('circle', { r: 28, fill: '#0F2433', stroke: '#56D69B', 'stroke-width': 3.5 }, vOutBox);
  const vOutTxt = T(vOutBox, 0, 8, '2 V', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right side: Cold vs Warm state boxes + spinning fan!
  const coldBox = G(divPanel);
  E('rect', { x: -26, y: -116, width: 356, height: 112, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, coldBox);
  T(coldBox, 152, -82, 'COLD ROOM  (Thermistor = 2,000 Ω)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(coldBox, 152, -48, 'V_fixed = 6 × 1,000 ÷ (2,000 + 1,000)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(coldBox, 152, -20, '= 6,000 ÷ 3,000 = 2 V   (Fan OFF)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  const warmBox = G(divPanel);
  E('rect', { x: -26, y: 18, width: 356, height: 124, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3.5 }, warmBox);
  T(warmBox, 152, 52, 'WARM ROOM  (Thermistor drops to 500 Ω)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(warmBox, 152, 84, 'V_fixed = 6 × 1,000 ÷ (500 + 1,000)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(warmBox, 152, 116, '= 6,000 ÷ 1,500 = 4 V   (FAN ON!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated cooling fan icon bottom right (cleanly right of caption!)
  const fanG = G(divPanel); tr(fanG, 306, 178, 0.86);
  E('circle', { r: 24, fill: '#0F2433', stroke: '#56D69B', 'stroke-width': 3 }, fanG);
  const fanBlades = G(fanG);
  [0, 120, 240].forEach(a => E('ellipse', { cx: 0, cy: -10, rx: 5, ry: 11, fill: '#56D69B', transform: `rotate(${a})` }, fanBlades));
  E('circle', { r: 4.5, fill: '#FFE45C' }, fanG);
  T(divPanel, 82, 184, 'Hotter → Thermistor R ↓ → I ↑ → V_fixed ↑!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.98, mood: 'happy' } } })
    .shot(at('resistor') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('lamp') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('diode') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.98, mood: 'smug' } } })
    .shot(at('ldr') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('therm') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('divider') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.98, mood: 'happy' } } });

  d.pop(ohmPanel, at('ohm') + 0.05, end('ohm') + 0.2, 780, 378);
  d.pop(ivPanel, at('resistor') + 0.05, end('diode') + 0.2, 782, 382);
  d.pop(sensPanel, at('ldr') + 0.05, end('therm') + 0.2, 780, 380);
  d.pop(divPanel, at('divider') + 0.05, end('divider') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('resistor') && t <= end('diode') + 0.3) {
      const pr = P(t, at('resistor') + 0.2, 0.9, easeOut);
      pRes.setAttribute('stroke-dashoffset', (1 - pr).toFixed(4));
      const onLamp = t >= at('lamp') - 0.05;
      const pl = onLamp ? P(t, at('lamp') + 0.15, 0.9, easeOut) : 0;
      pLamp.setAttribute('stroke-dashoffset', (1 - pl).toFixed(4));
      op(bLamp, onLamp ? 1 : 0.22);
      const onDiode = t >= at('diode') - 0.05;
      const pd = onDiode ? P(t, at('diode') + 0.15, 0.9, easeOut) : 0;
      pDiode.setAttribute('stroke-dashoffset', (1 - pd).toFixed(4));
      op(bDiode, onDiode ? 1 : 0.22);
      op(microStrip, onLamp && !onDiode ? 1 : 0);
      op(diodeStrip, onDiode ? 1 : 0);
      if (onLamp && !onDiode) {
        vibIons.forEach(v => {
          attr(v.el, 'cx', v.bx + Math.sin(t * 28 + v.ph) * 4.5);
          attr(v.el, 'cy', v.by + Math.cos(t * 32 + v.ph) * 4.5);
        });
      }
    }
    if (t >= at('ldr') && t <= end('therm') + 0.3) {
      const p1 = P(t, at('ldr') + 0.2, 0.9, easeOut);
      pLDR.setAttribute('stroke-dashoffset', (1 - p1).toFixed(4));
      const onThm = t >= at('therm') - 0.05;
      op(thmG, onThm ? 1 : 0.2);
      const p2 = onThm ? P(t, at('therm') + 0.2, 0.9, easeOut) : 0;
      pThm.setAttribute('stroke-dashoffset', (1 - p2).toFixed(4));
      op(oppBadge, onThm ? P(t, mid('therm', 0.45), 0.35, pop) : 0);
    }
    if (t >= at('divider') && t <= end('divider') + 0.35) {
      const isWarm = t >= mid('divider', 0.56);
      op(warmBox, isWarm ? 1 : 0.32);
      setText(rThmLbl, isWarm ? '500 Ω' : '2,000 Ω');
      setText(vOutTxt, isWarm ? '4 V' : '2 V');
      tr(fanBlades, 0, 0, 1, isWarm ? (t * 420) % 360 : 0);
    }
  };
});
