/* Scene 2: Temperature vs Internal Energy, Thermometric Properties & Fixed-Point Calibration,
   and SHOWPIECE: Dual °C <-> K Thermometer with +273 Lock & Absolute Zero 0 K = -273 °C Floor
   stamping "NEVER PLUG CELSIUS INTO P₁/T₁ = P₂/T₂!". */
scene('kelvin', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('joule');

  // 1. Temperature vs Internal Energy Split Card
  const cTempInt = sci11Compare(d.fg,
    { title: 'TEMPERATURE (average)', col: '#FB923C',
      body: 'Measures **average kinetic energy** per particle.\n\n**Boiling teacup:** high T (100 °C), few particles.' },
    { title: 'INTERNAL ENERGY (total)', col: '#38BDF8',
      body: '**TOTAL KE + PE** of ALL particles combined.\n\n**Cool pool:** lower T, billions more particles → **MORE internal energy!**' },
    { w: 730 });

  // 2. Thermometric Properties Panel
  const gProp = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gProp);
  T(gProp, 0, -172, 'THERMOMETRIC PROPERTIES — STEADY & REPRODUCIBLE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const props = [
    ['LIQUID VOLUME', 'Mercury or alcohol expands\nalong a glass capillary tube', -172, -62, '#FB7185'],
    ['THERMISTOR', 'Resistance DROPS sharply as\ntemperature rises (digital)', 172, -62, '#38BDF8'],
    ['THERMOCOUPLE', '2 joined metals give voltage\n(e.m.f.) — ideal for furnaces!', -172, 92, '#F5B731'],
    ['GAS PRESSURE', 'Fixed mass of gas at constant\nvolume tracks absolute T', 172, 92, '#A78BFA'],
  ];
  props.forEach(([hd, bd, cx, cy, col]) => {
    E('rect', { x: cx - 155, y: cy - 62, width: 310, height: 132, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, gProp);
    T(gProp, cx, cy - 26, hd, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(gProp, cx, cy + 12, bd, { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
  });

  // 3. Calibration & Fixed Points Thermometer
  const gCal = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gCal);
  T(gCal, 0, -174, 'CALIBRATING A THERMOMETER — TWO FIXED POINTS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const thCal = thermometer(gCal, 230, '#FB7185');
  tr(thCal, -225, 118);
  // Fixed point markers
  E('line', { x1: -265, y1: -88, x2: -192, y2: -88, stroke: '#FB7185', 'stroke-width': 3 }, gCal);
  T(gCal, -272, -82, '100 °C', { size: 20, weight: 800, anchor: 'end', fill: '#FB7185' });
  T(gCal, -178, -82, 'Upper fixed point (steam)', { size: 17.5, weight: 800, fill: '#FDA4AF', font: FB });
  E('line', { x1: -265, y1: 68, x2: -192, y2: 68, stroke: '#38BDF8', 'stroke-width': 3 }, gCal);
  T(gCal, -272, 74, '0 °C', { size: 20, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(gCal, -178, 74, 'Lower fixed point (melting ice)', { size: 17.5, weight: 800, fill: '#7DD3FC', font: FB });
  T(gCal, -178, -4, '100 equal Celsius divisions', { size: 18, weight: 800, fill: '#FFE45C', font: FB });
  // Four thermometer specs box on right
  E('rect', { x: 132, y: -120, width: 204, height: 270, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, gCal);
  T(gCal, 234, -86, 'KEY SPECS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gCal, 146, -46, '• **Sensitivity:**\n  narrower bore or\n  larger bulb\n• **Range** (min–max)\n• **Linearity** (even)\n• **Responsiveness**', { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 26 });
  T(gCal, 0, 178, 'Mark **0 °C** in pure melting ice & **100 °C** in steam above boiling water!', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 4. SHOWPIECE: Dual °C <-> K Thermometer with +273 Lock & Absolute Zero Floor + Stamp
  const gDual = G(d.fg);
  E('rect', { x: -362, y: -232, width: 724, height: 464, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI11.gold, 'stroke-width': 4 }, gDual);
  T(gDual, 0, -188, 'DUAL °C ↔ KELVIN THERMOMETER  &  +273 LOCK', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Central dual-scale glass stem
  E('rect', { x: -122, y: -140, width: 34, height: 290, rx: 17, fill: '#0F172A', stroke: '#94A3B8', 'stroke-width': 3.5 }, gDual);
  const mercuryCol = E('rect', { x: -114, y: 142, width: 18, height: 8, rx: 9, fill: '#38BDF8' }, gDual);
  E('circle', { cx: -105, cy: 158, r: 24, fill: '#38BDF8', stroke: '#94A3B8', 'stroke-width': 3.5 }, gDual);

  // Reference tick marks: y from 136 (0 K / -273 C) up to -126 (373 K / 100 C)
  const marks = [
    ['100 °C', '373 K', -126, '#FB7185'],
    ['40 °C',  '313 K', -82,  '#F59E0B'],
    ['27 °C',  '300 K', -56,  '#FFE45C'],
    ['20 °C',  '293 K', -30,  '#FDE68A'],
    ['0 °C',   '273 K',  14,  '#56D69B'],
    ['−273 °C','0 K',   136,  '#38BDF8'],
  ];
  marks.forEach(([cTxt, kTxt, yy, col]) => {
    E('line', { x1: -136, y1: yy, x2: -122, y2: yy, stroke: col, 'stroke-width': 3 }, gDual);
    E('line', { x1: -88, y1: yy, x2: -74, y2: yy, stroke: col, 'stroke-width': 3 }, gDual);
    T(gDual, -144, yy + 6, cTxt, { size: 18, weight: 800, anchor: 'end', fill: col });
    T(gDual, -66, yy + 6, kTxt, { size: 18, weight: 800, anchor: 'start', fill: col });
  });
  T(gDual, -186, -152, 'CELSIUS', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(gDual, -26, -152, 'KELVIN', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Absolute zero glowing floor line (segmented cleanly outside the -273 °C / 0 K labels)
  E('line', { x1: -332, y1: 136, x2: -222, y2: 136, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, gDual);
  E('line', { x1: -22, y1: 136, x2: 332, y2: 136, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, gDual);
  T(gDual, -330, 166, 'ABSOLUTE ZERO FLOOR', { size: 15.5, weight: 800, fill: '#38BDF8' });

  // Right-side dynamic info cards inside gDual (switch between abszero / conv / crime)
  const pAbs = G(gDual);
  E('rect', { x: 26, y: -134, width: 312, height: 248, rx: 16, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 3 }, pAbs);
  T(pAbs, 182, -96, 'ABSOLUTE ZERO', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(pAbs, 182, -52, '0 K  =  −273 °C', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pAbs, 182, -2, '• Lowest possible temperature\n• Minimum particle KE\n• Zero gas pressure (0 Pa)', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 28 });
  // Frozen dots at bottom of pAbs
  const zDots = [-60, -20, 20, 60].map(dx => E('circle', { cx: 182 + dx, cy: 88, r: 8, fill: '#7DD3FC', stroke: '#FFFFFF', 'stroke-width': 2 }, pAbs));

  const pConv = G(gDual);
  E('rect', { x: 26, y: -134, width: 312, height: 248, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#FFE45C', 'stroke-width': 3 }, pConv);
  T(pConv, 182, -96, '+273 CONVERSION LOCK', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lockChip = chip(pConv, 'T(K) = T(°C) + 273', { size: 24, w: 274, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(lockChip, 182, -46);
  T(pConv, 182, 12, '0 °C  →  **273 K**\n27 °C  →  **300 K**\n100 °C  →  **373 K**', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 28 });
  T(pConv, 182, 98, 'Step size: Δ1 K = Δ1 °C', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const pCrime = G(gDual);
  E('rect', { x: 26, y: -134, width: 312, height: 248, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 3 }, pCrime);
  T(pCrime, 182, -98, 'ROHAN\'S RATIO CRIME!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pCrime, 182, -62, '20 °C → 40 °C  =  293 K → 313 K', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(pCrime, 182, -30, 'Only **+7% KE** — NOT double!', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B', boldFill: '#FF6B6B', font: FB });
  T(pCrime, 182, 12, 'True 2× KE from 293 K:\n**586 K  =  313 °C**!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB, lh: 26 });
  // Bold red stamp bar inside pCrime
  const banBar = G(pCrime); tr(banBar, 182, 82);
  E('rect', { x: -146, y: -22, width: 292, height: 44, rx: 8, fill: '#7F1D1D', stroke: '#FF6B6B', 'stroke-width': 3 }, banBar);
  T(banBar, 0, 5, 'NEVER PLUG °C INTO P₁/T₁ = P₂/T₂!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('thermo') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('calib') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('abszero') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('conv') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('crime') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 465, s: 0.98, mood: 'shock' } } });

  d.shake(at('crime') + 0.15, 7);

  d.pop(cTempInt, at('tempint') + 0.06, end('tempint') + 0.2, 780, 385);
  d.pop(gProp, at('thermo') + 0.05, end('thermo') + 0.2, 780, 385);
  d.pop(gCal, at('calib') + 0.05, end('calib') + 0.2, 780, 385);
  d.pop(gDual, at('abszero') + 0.05, end('crime') + 0.35, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('calib') && t <= end('calib') + 0.3) {
      thCal.set(0.2 + 0.72 * wave(t, 4.0));
    }
    if (t >= at('abszero')) {
      const mode = t < at('conv') - 0.05 ? 0 : (t < at('crime') - 0.05 ? 1 : 2);
      op(pAbs, mode === 0 ? 1 : 0);
      op(pConv, mode === 1 ? 1 : 0);
      op(pCrime, mode === 2 ? 1 : 0);
      // Animate thermometer mercury column height
      let topY = 136, col = '#38BDF8';
      if (mode === 0) {
        const drop = P(t, at('abszero') + 0.15, 1.4, easeOut);
        topY = lerp(14, 136, drop);
        const amp = (1 - drop) * 5;
        zDots.forEach((dot, i) => attr(dot, 'cy', 88 + Math.sin(t * 16 + i) * amp));
      } else if (mode === 1) {
        const climb = P(t, at('conv') + 0.1, 1.6, easeOut);
        topY = lerp(14, -126, climb);
        col = '#FFE45C';
      } else {
        const jump = P(t, at('crime') + 0.2, 1.0, easeOut);
        topY = lerp(-30, -82, jump);
        col = '#FF6B6B';
        const sb = P(t, mid('crime', 0.45), 0.35, pop);
        tr(banBar, 182, 82, 0.85 + 0.15 * sb, -2);
      }
      attr(mercuryCol, 'y', topY);
      attr(mercuryCol, 'height', Math.max(8, 150 - topY));
      attr(mercuryCol, 'fill', col);
    }
  };
});
