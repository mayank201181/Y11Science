/* Scene 2: Root hair uptake: osmosis & active transport.
   Showpieces: (A) Animated Root Hair Cell Cross-Section (long projection, large SA, thin wall, large vacuole,
   many pulsing mitochondria, ZERO chloroplasts), (B) Dual Transport & Cortex Pathway Overlay (Osmosis via symplast
   & apoplast blocked by Casparian strip + ATP-driven active transport of NO3-/Mg2+/K+), (C) Flooded vs Salty Soil. */
scene('roots', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. SHOWPIECE 2A: Animated Root Hair Cell Cross-Section ('adapt'..'nochloro')
  const rhPanel = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, rhPanel);
  T(rhPanel, 0, -200, 'ROOT HAIR CELL — STRUCTURE & ADAPTATIONS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Soil bed on left side
  E('rect', { x: -330, y: -162, width: 225, height: 300, rx: 14, fill: '#2D1E12', stroke: '#785136', 'stroke-width': 2.5 }, rhPanel);
  [[-290, -110, 22], [-250, -32, 18], [-295, 58, 25], [-210, 96, 20], [-200, -126, 16]].forEach(([sx, sy, sr]) => {
    E('circle', { cx: sx, cy: sy, r: sr, fill: '#4A311D', stroke: '#6B4A33', 'stroke-width': 2 }, rhPanel);
  });
  T(rhPanel, -238, -138, 'DILUTE SOIL WATER', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Root hair cell outline (long projection left into soil + main epidermal body right)
  const cellPath = 'M-282,-12 Q-294,10 -282,32 L-72,38 L-72,112 Q-72,126 -56,126 L165,126 Q180,126 180,110 L180,-112 Q180,-128 165,-128 L-56,-128 Q-72,-128 -72,-112 L-72,-18 Z';
  E('path', { d: cellPath, fill: '#0F3D2E', stroke: '#4ADE80', 'stroke-width': 4.5 }, rhPanel);
  // Thin partially permeable membrane inside
  E('path', { d: 'M-274,-4 Q-282,10 -274,24 L-64,30 L-64,106 L170,106 L170,-114 L-64,-114 L-64,-10 Z', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, rhPanel);
  // Large permanent vacuole
  E('path', { d: 'M-220,4 L-44,8 L-44,78 Q-44,92 -28,92 L126,92 Q142,92 142,76 L142,-58 Q142,-74 126,-74 L-28,-74 Q-44,-74 -44,-58 L-44,0 Z', fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 2.5 }, rhPanel);
  T(rhPanel, 48, 8, 'LARGE VACUOLE', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(rhPanel, 48, 32, '(Concentrated cell sap)', { size: 14.5, weight: 600, anchor: 'middle', fill: '#E0F2FE', font: FB });
  // Nucleus
  E('ellipse', { cx: 120, cy: -88, rx: 24, ry: 16, fill: '#6D28D9', stroke: '#DDD6FE', 'stroke-width': 2 }, rhPanel);
  T(rhPanel, 120, -83, 'Nuc.', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Many pulsing mitochondria!
  const mitos = [[-22, -92], [44, -92], [-18, 102], [58, 102], [126, 102]].map(([mx, my]) => {
    const m = mitochondrion(rhPanel, 44, 22, { glow: true });
    tr(m, mx, my);
    return m;
  });

  // Labels on right margin (x: 194..342)
  labelLine(rhPanel, 200, -104, 152, -98, 'Thin wall &\nmembrane', { size: 16.5, fill: '#FFE45C', line: '#F5B731', anchor: 'start' });
  labelLine(rhPanel, 200, -14, 144, 0, 'Large vacuole\n(low water pot.)', { size: 16, fill: '#7DD3FC', line: '#38BDF8', anchor: 'start' });
  labelLine(rhPanel, 200, 96, 148, 102, 'MANY\nmitochondria', { size: 16.5, fill: '#FCA5A5', line: '#FF9466', anchor: 'start' });
  T(rhPanel, -184, -74, 'Long thin hair\n→ HUGE SA!\nNo waxy cuticle', { size: 14.5, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  // Zero chloroplasts badge (pops on 'nochloro')
  const noChl = G(rhPanel); tr(noChl, 0, 178);
  E('rect', { x: -322, y: -28, width: 644, height: 56, rx: 14, fill: '#7F1D1D', stroke: '#FF6B6B', 'stroke-width': 3 }, noChl);
  const chlIcon = chloroplast(noChl, 48, 22); tr(chlIcon, -276, 0);
  const chlX = cross(noChl, 14, '#FF6B6B'); tr(chlX, -276, 0);
  T(noChl, 22, 6, 'UNDERGROUND = **ZERO CHLOROPLASTS** · **MANY MITOCHONDRIA**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const rhFoot = T(rhPanel, 0, 184, 'Long projection = large surface area · Thin wall = short diffusion distance', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 2. SHOWPIECE 2B: Osmosis + Cortex Pathways (Symplast/Apoplast/Casparian) + Active Transport ('osmosis'..'active')
  const pathPanel = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, pathPanel);
  T(pathPanel, 0, -200, 'SOIL → ROOT HAIR → CORTEX → ENDODERMIS → XYLEM', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top strip: Water potential gradient bar
  E('rect', { x: -322, y: -170, width: 644, height: 32, rx: 10, fill: linGrad('#0284C7', '#1E3A8A', false), stroke: '#7DD3FC', 'stroke-width': 2 }, pathPanel);
  T(pathPanel, -306, -148, 'HIGH water potential (dilute soil)', { size: 15.5, weight: 800, fill: '#FFFFFF', font: FB });
  T(pathPanel, 306, -148, 'LOW water potential (xylem)', { size: 15.5, weight: 800, anchor: 'end', fill: '#FFE45C', font: FB });

  // Zone boxes left to right: Soil | Root Hair | Cortex | Endodermis (Casparian) | Xylem
  const zones = [
    [-324, 96, '#2D1E12', '#92400E', 'SOIL'],
    [-218, 118, '#0F3D2E', '#4ADE80', 'ROOT HAIR'],
    [-90, 174, '#14532D', '#22C55E', 'CORTEX'],
    [94, 92, '#422006', '#F59E0B', 'ENDOD.'],
    [196, 128, '#082F49', '#38BDF8', 'XYLEM'],
  ];
  zones.forEach(([zx, zw, fill, stroke, lbl]) => {
    E('rect', { x: zx, y: -124, width: zw, height: 228, rx: 12, fill, stroke, 'stroke-width': 2.5 }, pathPanel);
    T(pathPanel, zx + zw / 2, -98, lbl, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  // Cortex cells divider
  E('rect', { x: -78, y: -64, width: 70, height: 58, rx: 10, fill: '#166534', stroke: '#86EFAC', 'stroke-width': 2 }, pathPanel);
  E('rect', { x: 4, y: -64, width: 70, height: 58, rx: 10, fill: '#166534', stroke: '#86EFAC', 'stroke-width': 2 }, pathPanel);
  // Casparian strip waterproof band in endodermis!
  E('rect', { x: 132, y: -84, width: 14, height: 180, rx: 4, fill: '#F59E0B', stroke: '#FEF08A', 'stroke-width': 2 }, pathPanel);
  T(pathPanel, 140, 124, 'Casparian strip\n(suberin)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Upper lane: Osmosis + Symplast (blue solid) & Apoplast (cyan dashed diverted at Casparian strip)
  const gWater = G(pathPanel);
  E('path', { d: 'M-292,-36 L-160,-36 L-44,-36 L40,-36 L140,-36 L256,-36', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5 }, gWater);
  E('path', { d: 'M-160,-76 L126,-76 L126,-36', fill: 'none', stroke: '#67E8F9', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, gWater);
  T(gWater, -4, -84, 'Apoplast (walls — blocked!)', { size: 13, weight: 700, anchor: 'middle', fill: '#67E8F9', font: FB });
  T(gWater, -4, -14, 'Symplast (cytoplasm)', { size: 13, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const wDots = [];
  for (let i = 0; i < 6; i++) wDots.push({ el: E('circle', { r: 6.5, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, gWater), ph: i / 6 });

  // Lower lane: Active transport of mineral ions (ATP-powered carrier protein!)
  const gIons = G(pathPanel);
  E('rect', { x: -234, y: 26, width: 30, height: 50, rx: 8, fill: '#7C3AED', stroke: '#DDD6FE', 'stroke-width': 3 }, gIons);
  arrow(gIons, -296, 51, -134, 51, { color: '#C084FC', width: 4.5, head: 10 });
  const ionSpark = spark(gIons, 10, { color: '#FFE45C', seed: 9 }); tr(ionSpark, -219, 90);
  T(gIons, -278, 22, 'Low [ions]', { size: 13, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });
  T(gIons, -156, 22, 'High [ions]', { size: 13, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(gIons, -4, 34, 'ACTIVE TRANSPORT', { size: 15, weight: 800, anchor: 'middle', fill: '#F5D0FE' });
  T(gIons, -4, 58, 'Carrier proteins + **ATP**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gIons, -4, 82, 'NO₃⁻ · Mg²⁺ · K⁺', { size: 14, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });
  const ionDot = E('circle', { r: 6.5, fill: '#F472B6', stroke: '#FFFFFF', 'stroke-width': 1.5 }, gIons);

  const pathFoot = T(pathPanel, 0, 198, '', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. SHOWPIECE 2C: Flooded Soil vs Excess Fertiliser / Salty Soil ('flood'..'salty')
  const stressPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, stressPanel);
  T(stressPanel, 0, -182, 'TWO EXAM ROOT-STRESS SCENARIOS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Flooded Soil
  const gFlood = G(stressPanel);
  E('rect', { x: -326, y: -146, width: 312, height: 326, rx: 16, fill: 'rgba(12,74,110,0.42)', stroke: '#38BDF8', 'stroke-width': 3 }, gFlood);
  T(gFlood, -170, -110, '1. FLOODED SOIL', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const o2Chip = chip(gFlood, '✗  NO OXYGEN (ANAEROBIC)', { size: 16, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2 }); tr(o2Chip, -170, -68);
  T(gFlood, -170, -24, '↓ Aerobic respiration\n↓ **ATP** production', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  arrow(gFlood, -170, 26, -170, 62, { color: '#FB7185', width: 4, head: 10 });
  T(gFlood, -170, 92, '**Active transport of ions**\n**STALLS!**', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });
  T(gFlood, -170, 152, 'Yellow mineral-deficient leaves', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE047', font: FB });

  // Right: Excess Fertiliser / Salty Soil
  const gSalt = G(stressPanel);
  E('rect', { x: 14, y: -146, width: 312, height: 326, rx: 16, fill: 'rgba(127,29,29,0.34)', stroke: '#FB7185', 'stroke-width': 3 }, gSalt);
  T(gSalt, 170, -110, '2. EXCESS FERTILISER', { size: 20, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const saltChip = chip(gSalt, 'SOIL WATER POTENTIAL < ROOT', { size: 15, fill: '#7C2D12', stroke: '#F59E0B', sw: 2 }); tr(saltChip, 170, -68);
  T(gSalt, 170, -24, 'Very concentrated salty soil\nreverses water gradient!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  arrow(gSalt, 170, 26, 170, 62, { color: '#38BDF8', width: 4, head: 10 });
  T(gSalt, 170, 92, 'Water **EXITS** roots by\n**OSMOSIS**!', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(gSalt, 170, 152, 'Plasmolysis → crops wilt!', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  d.shot(0, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('nochloro') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('osmosis') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cortex') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'neutral' } } })
    .shot(at('active') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('flood') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('salty') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'annoyed' } } });

  d.pop(rhPanel, at('adapt') + 0.05, end('nochloro') + 0.2, 780, 385);
  d.pop(pathPanel, at('osmosis') + 0.05, end('active') + 0.2, 780, 385);
  d.pop(stressPanel, at('flood') + 0.06, end('salty') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('adapt') && t <= end('nochloro') + 0.3) {
      mitos.forEach(m => m.upd(t));
      const isNoChl = t >= at('nochloro') - 0.05;
      op(noChl, isNoChl ? P(t, at('nochloro'), 0.35, pop) : 0);
      op(rhFoot, isNoChl ? 0 : 1);
    }
    if (t >= at('osmosis') && t <= end('active') + 0.3) {
      const sOsm = t < at('cortex') - 0.05;
      const sCor = t >= at('cortex') - 0.05 && t < at('active') - 0.05;
      const sAct = t >= at('active') - 0.05;
      op(gWater, sAct ? 0.38 : 1);
      op(gIons, sAct ? 1 : 0.35);
      ionSpark.upd(t);
      wDots.forEach(wd => {
        const p = ((t * 0.42) + wd.ph) % 1;
        attr(wd.el, 'cx', lerp(-292, 256, p));
        attr(wd.el, 'cy', -38);
        op(wd.el, Math.sin(p * Math.PI));
      });
      const ip = (t * 0.55) % 1;
      attr(ionDot, 'cx', lerp(-296, -138, ip));
      attr(ionDot, 'cy', 52);
      op(ionDot, Math.sin(ip * Math.PI));
      if (sOsm) setText(pathFoot, 'OSMOSIS: water enters down water potential gradient (NEVER "diffusion"!)');
      else if (sCor) setText(pathFoot, 'Casparian strip (suberin) blocks apoplast → forces water into endodermal cells');
      else setText(pathFoot, 'ACTIVE TRANSPORT: carrier proteins + ATP pump mineral ions AGAINST gradient!');
    }
    if (t >= at('flood') && t <= end('salty') + 0.3) {
      const isSalt = t >= at('salty') - 0.05;
      op(gFlood, isSalt ? 0.42 : 1);
      op(gSalt, isSalt ? 1 : 0.42);
    }
  };
});
