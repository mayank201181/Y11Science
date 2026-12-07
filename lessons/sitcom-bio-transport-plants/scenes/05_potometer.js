/* Scene 5: Potometer setup, limits & exact uptake maths.
   Showpieces: (A) Animated Bubble Potometer Bench (water beaker left -> horizontal capillary tube & 0..60 mm ruler ->
   live moving air bubble -> T-junction reservoir & tap -> airtight petroleum-jelly bung & cut leafy shoot right),
   (B) Step-by-Step Potometer Speed & Volume Calculation Board (Still Air 20 mm / 5 min = 4 mm/min = 3.1 mm³/min vs
   Breeze 50 mm / 5 min = 10 mm/min = 7.9 mm³/min = 2.5× faster!), (C) Maths Guardrails Card. */
scene('potometer', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. SHOWPIECE 5A: Animated Bubble Potometer Bench ('what'..'control')
  const potPanel = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, potPanel);
  T(potPanel, 0, -204, 'BUBBLE POTOMETER — SETUP & PRECAUTIONS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Water beaker on far left
  const bk = beaker(potPanel, 80, 96, { level: 0.72, liquid: '#0284C7' }); tr(bk, -286, 50);
  T(potPanel, -286, 114, 'Water beaker', { size: 13.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Glass capillary tube dipping into beaker -> horizontal across ruler -> up into shoot bung
  E('path', { d: 'M-278,56 L-278,24 L158,24 L158,-36', fill: 'none', stroke: '#CFE7F5', 'stroke-width': 15, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, potPanel);
  E('path', { d: 'M-278,56 L-278,24 L158,24 L158,-36', fill: 'none', stroke: '#0284C7', 'stroke-width': 8.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, potPanel);

  // Reservoir funnel & reset tap sitting above capillary tube at x=42
  E('rect', { x: 36, y: -96, width: 12, height: 120, fill: '#0284C7', stroke: '#CFE7F5', 'stroke-width': 2.5 }, potPanel);
  E('path', { d: 'M6,-152 L78,-152 L60,-96 L24,-96 Z', fill: 'rgba(56,189,248,0.45)', stroke: '#CFE7F5', 'stroke-width': 3 }, potPanel);
  // Tap valve handle
  E('rect', { x: 24, y: -56, width: 36, height: 12, rx: 4, fill: '#F59E0B', stroke: '#FEF08A', 'stroke-width': 2 }, potPanel);
  labelLine(potPanel, -40, -134, 16, -124, 'Water reservoir\n& reset tap', { size: 15, fill: '#FFE45C', line: '#F59E0B', anchor: 'end' });

  // Airtight petroleum-jelly rubber bung & leafy shoot on right (x=158)
  E('rect', { x: 136, y: -56, width: 44, height: 34, rx: 6, fill: '#92400E', stroke: '#FBBF24', 'stroke-width': 3 }, potPanel);
  // Stem & leaves emerging from bung
  E('path', { d: 'M158,-56 L158,-132', stroke: '#22C55E', 'stroke-width': 8, 'stroke-linecap': 'round' }, potPanel);
  const lf1 = leaf(potPanel, 0.44); tr(lf1, 158, -110, 0.44, -26);
  const lf2 = leaf(potPanel, 0.42); tr(lf2, 158, -88, 0.42, 204);
  const lf3 = leaf(potPanel, 0.38); tr(lf3, 158, -130, 0.38, -72);

  // Ruler scale right beneath horizontal capillary tube (-226..14 => 0..60 mm)
  E('rect', { x: -230, y: 40, width: 256, height: 36, rx: 6, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 2 }, potPanel);
  for (let i = 0; i <= 6; i++) {
    const rx = -218 + i * 38;
    E('line', { x1: rx, y1: 40, x2: rx, y2: 54, stroke: '#F8FAFC', 'stroke-width': 2 }, potPanel);
    T(potPanel, rx, 69, String(i * 10), { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  }
  T(potPanel, -72, 98, 'Scale (mm) → bubble moves toward shoot!', { size: 14, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Animated air bubble gliding left-to-right along capillary tube!
  const bubbleEl = E('ellipse', { cx: -206, cy: 24, rx: 11, ry: 4.5, fill: '#FFFFFF', stroke: '#FFE45C', 'stroke-width': 2.5 }, potPanel);
  const bubLbl = T(potPanel, -206, 4, 'Air bubble →', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Dynamic precaution chips
  const chipWhat = chip(potPanel, 'MEASURES WATER UPTAKE (~1% USED IN PHOTOSYNTHESIS & TURGOR)', { size: 14.2, fill: '#0F172A', stroke: '#38BDF8', sw: 2.5, color: '#BAE6FD' });
  tr(chipWhat, 0, 156);
  const chipSetup = chip(potPanel, 'CUT SHOOT UNDERWATER (NO AIRLOCKS!)  +  PETROLEUM JELLY SEAL', { size: 14.2, fill: '#7F1D1D', stroke: '#FBBF24', sw: 2.5, color: '#FFFFFF' });
  tr(chipSetup, 0, 156);
  const chipCtrl = chip(potPanel, 'CHANGE 1 VARIABLE ONLY  ·  CONTROL TEMP, LIGHT & HUMIDITY  ·  REPEAT!', { size: 13.8, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(chipCtrl, 0, 156);

  // Highlight callouts on shoot & seal during 'setup'
  const sealTag = chip(potPanel, 'AIRTIGHT SEAL', { size: 13.5, fill: '#B45309', stroke: '#FEF08A', sw: 2 }); tr(sealTag, 256, -40);
  const underTag = chip(potPanel, 'CUT UNDERWATER!', { size: 13.5, fill: '#0369A1', stroke: '#7DD3FC', sw: 2 }); tr(underTag, 254, 4);

  const potFoot = T(potPanel, 0, 212, '', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 2. SHOWPIECE 5B: Exact Potometer Speed & Volume Calculation Board ('distmath'..'volmath2')
  const mathPanel = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, mathPanel);
  T(mathPanel, 0, -202, 'POTOMETER MATHS — STILL AIR vs FAN BREEZE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mathPanel, 0, -172, 'Capillary radius r = 0.5 mm  (r² = 0.25 mm²)  ·  Time = 5 minutes', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Row 1: Distance Speed (mm/min)
  const rDist = G(mathPanel);
  E('rect', { x: -328, y: -146, width: 656, height: 96, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.8 }, rDist);
  T(rDist, -308, -116, '1. BUBBLE SPEED  =  distance ÷ time', { size: 18, weight: 800, fill: '#7DD3FC' });
  T(rDist, -308, -86, 'Still air: 20 mm ÷ 5 min = **4 mm/min**', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rDist, -4, -86, 'Fan breeze: 50 mm ÷ 5 min = **10 mm/min**', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(rDist, -308, -62, 'Never divide time by distance!  ·  Breeze = **2.5× faster**', { size: 15.5, weight: 600, fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // Row 2: Still Air Volume Rate (mm³/min)
  const rVol1 = G(mathPanel);
  E('rect', { x: -328, y: -36, width: 656, height: 100, rx: 14, fill: 'rgba(12,74,110,0.4)', stroke: '#FFE45C', 'stroke-width': 2.8 }, rVol1);
  T(rVol1, -308, -6, '2. STILL AIR VOLUME RATE  (Volume = π × r² × d)', { size: 18, weight: 800, fill: '#FFE45C' });
  T(rVol1, -308, 24, 'Volume = π × (0.5)² × 20  =  π × 0.25 × 20  ≈  **15.71 mm³**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(rVol1, -308, 52, 'Rate = 15.71 ÷ 5 min  ≈  **3.1 mm³ per minute**', { size: 18, weight: 800, fill: '#E0F2FE', boldFill: '#FFE45C', font: FB });

  // Row 3: Fan Breeze Volume Rate (mm³/min)
  const rVol2 = G(mathPanel);
  E('rect', { x: -328, y: 78, width: 656, height: 100, rx: 14, fill: 'rgba(20,83,45,0.42)', stroke: '#56D69B', 'stroke-width': 2.8 }, rVol2);
  T(rVol2, -308, 108, '3. FAN BREEZE VOLUME RATE  (d = 50 mm in 5 min)', { size: 18, weight: 800, fill: '#56D69B' });
  T(rVol2, -308, 138, 'Volume = π × (0.5)² × 50  =  π × 0.25 × 50  ≈  **39.27 mm³**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#86EFAC', font: FB });
  T(rVol2, -308, 166, 'Rate = 39.27 ÷ 5 min  ≈  **7.9 mm³ per minute**   (**50 ÷ 20 = 2.5×**!)', { size: 18, weight: 800, fill: '#DCFCE7', boldFill: '#FFE45C', font: FB });

  const mathFoot = T(mathPanel, 0, 214, 'Exact rate check:  7.85 ÷ 3.14 = 2.5×  (matches 50 mm ÷ 20 mm = 2.5×!)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Maths Guardrails Card ('mathwarn')
  const warnCard = sci11Card(d.fg,
    '**GUARD THREE EASY POTOMETER MATHS MARKS:**\n• **1. Divide by time!** Total volume (mm³) is NOT a rate (mm³/min)!\n• **2. Use radius r** — if given diameter, halve it first!\n• **3. Remember to square r** in **Volume = π × r² × distance**!',
    { w: 710, size: 24, tab: 'MATHS GUARDRAILS', tabCol: '#B91C1C', stroke: SCI11.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('setup') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('control') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('distmath') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('volmath1') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('volmath2') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('mathwarn') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(potPanel, at('what') + 0.05, end('control') + 0.2, 780, 385);
  d.pop(mathPanel, at('distmath') + 0.05, end('volmath2') + 0.2, 780, 385);
  d.pop(warnCard, at('mathwarn') + 0.06, end('mathwarn') + 0.3, 780, 370);

  return t => {
    d.upd(t);
    if (t >= at('what') && t <= end('control') + 0.3) {
      const sWhat = t < at('setup') - 0.05;
      const sSet = t >= at('setup') - 0.05 && t < at('control') - 0.05;
      const sCtrl = t >= at('control') - 0.05;
      op(chipWhat, sWhat ? 1 : 0);
      op(chipSetup, sSet ? 1 : 0);
      op(chipCtrl, sCtrl ? 1 : 0);
      op(sealTag, sSet ? 1 : 0.35);
      op(underTag, sSet ? 1 : 0.35);
      // Bubble moves left-to-right from 0 mm (-218) to 50 mm (-28)
      const bp = (t * (sCtrl ? 0.28 : 0.16)) % 1;
      const bx = lerp(-212, -28, bp);
      attr(bubbleEl, 'cx', bx);
      attr(bubLbl, 'x', bx);
      if (sWhat) setText(potFoot, 'Estimates transpiration via WATER UPTAKE (~1% used in photosynthesis & turgor)');
      else if (sSet) setText(potFoot, 'Underwater cut stops xylem airlocks · Petroleum jelly keeps joints airtight!');
      else setText(potFoot, 'Reset bubble via reservoir tap · Equilibrate · Repeat trials for a mean!');
    }
    if (t >= at('distmath') && t <= end('volmath2') + 0.3) {
      const s1 = t < at('volmath1') - 0.05;
      const s2 = t >= at('volmath1') - 0.05 && t < at('volmath2') - 0.05;
      const s3 = t >= at('volmath2') - 0.05;
      op(rDist, s1 ? 1 : 0.45);
      op(rVol1, s2 ? 1 : (s1 ? 0.2 : 0.55));
      op(rVol2, s3 ? 1 : 0.2);
      op(mathFoot, s3 ? 1 : 0.45);
    }
  };
});
