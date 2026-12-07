/* Scene 4: Four blood components & clotting cascade.
   Showpieces: (A) Centrifuged Blood Column (~55% Plasma) + Animated Biconcave RBC (no nucleus) & Reversible
   Haemoglobin <-> Oxyhaemoglobin Shuttle, (B) White Blood Cell Immunity Arena (Phagocyte engulfing pathogen vs
   Lymphocyte firing specific Y-shaped Antibodies + Memory Cell receipt), (C) Animated Blood Clotting Cascade
   (Platelets -> Soluble Fibrinogen -> Insoluble Fibrin mesh trapping RBCs -> Scab + Thrombosis alert). */
scene('blood', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. SHOWPIECE 4A: Centrifuged Plasma Column + Biconcave RBC & Reversible Oxyhaemoglobin ('plasma'..'oxyhb')
  const prPanel = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, prPanel);
  T(prPanel, 0, -206, 'PLASMA (~55%)  &  RED BLOOD CELLS (OXYHAEMOGLOBIN)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Centrifuged Blood Test Tube
  const gTube = G(prPanel);
  E('rect', { x: -332, y: -172, width: 288, height: 358, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#FBBF24', 'stroke-width': 2.8 }, gTube);
  T(gTube, -188, -140, 'PLASMA (~55%)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FDE047' });
  // Tube graphic on left side of box
  E('rect', { x: -310, y: -116, width: 64, height: 226, rx: 24, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 3.5 }, gTube);
  // Plasma 55% top yellow layer
  E('rect', { x: -306, y: -108, width: 56, height: 120, rx: 14, fill: '#FEF08A', opacity: 0.92 }, gTube);
  T(gTube, -278, -42, '55%', { size: 17, weight: 800, anchor: 'middle', fill: '#713F12' });
  // Buffy coat (WBC + platelets) thin middle band
  E('rect', { x: -306, y: 12, width: 56, height: 12, fill: '#E2E8F0' }, gTube);
  // RBC 45% bottom crimson layer
  E('rect', { x: -306, y: 24, width: 56, height: 82, rx: 12, fill: '#DC2626' }, gTube);
  T(gTube, -278, 70, '45%', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gTube, -278, 134, 'Blood = tissue!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Dissolved plasma cargo list
  const cargo = ['• Glucose & amino acids', '• Hormones & urea', '• Heat & antibodies', '• Fibrinogen (clotting)', '• **CO₂ as HCO₃⁻ ions!**'];
  T(gTube, -234, -92, 'Transports:', { size: 15, weight: 800, fill: '#FFE45C' });
  cargo.forEach((ln, k) => T(gTube, -234, -64 + k * 28, ln, { size: 13.5, weight: 700, fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB }));
  T(gTube, -188, 166, 'Pale-yellow liquid (mostly H₂O)', { size: 13.5, weight: 600, anchor: 'middle', fill: '#FEF08A', font: FB });

  // Right: Biconcave RBC + Reversible Oxyhaemoglobin Dock
  const gRbc = G(prPanel);
  E('rect', { x: -28, y: -172, width: 360, height: 358, rx: 16, fill: 'rgba(127,29,29,0.34)', stroke: '#FB7185', 'stroke-width': 3 }, gRbc);
  T(gRbc, 152, -140, 'RED BLOOD CELL (ERYTHROCYTE)', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  // Big biconcave donut cross-section + top view
  const donutG = G(gRbc); tr(donutG, 62, -62);
  E('ellipse', { cx: 0, cy: 0, rx: 56, ry: 44, fill: ball('#EF4444', '#991B1B'), stroke: '#FCA5A5', 'stroke-width': 3 }, donutG);
  E('ellipse', { cx: 0, cy: 0, rx: 25, ry: 18, fill: '#7F1D1D', stroke: '#DC2626', 'stroke-width': 2.5 }, donutG);
  T(donutG, 0, 5, 'No nucleus', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FFE4E6' });

  // Two adaptation chips right of donut
  T(gRbc, 134, -94, '**1. No nucleus**', { size: 15.5, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });
  T(gRbc, 134, -72, 'More space for haemoglobin', { size: 13.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(gRbc, 134, -44, '**2. Biconcave disc**', { size: 15.5, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });
  T(gRbc, 134, -22, 'Large SA for fast O₂ diffusion', { size: 13.5, weight: 700, fill: '#FFFFFF', font: FB });

  // Reversible Oxyhaemoglobin Equation Box
  const gOxy = G(gRbc);
  E('rect', { x: -12, y: 8, width: 328, height: 162, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FFE45C', 'stroke-width': 2.5 }, gOxy);
  T(gOxy, 152, 34, 'REVERSIBLE OXYGEN BINDING', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gOxy, 152, 62, 'Haemoglobin + O₂  ⇌  **Oxyhaemoglobin**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FB7185', font: FB });
  // Lungs box left -> Tissues box right with moving O2 dot
  E('rect', { x: 4, y: 80, width: 134, height: 48, rx: 10, fill: '#0369A1', stroke: '#7DD3FC', 'stroke-width': 2 }, gOxy);
  T(gOxy, 71, 100, 'LUNGS (High O₂)', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gOxy, 71, 118, 'Loads → bright red', { size: 12, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: 166, y: 80, width: 134, height: 48, rx: 10, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 2 }, gOxy);
  T(gOxy, 233, 100, 'TISSUES (Low O₂)', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gOxy, 233, 118, 'Unloads O₂ fast!', { size: 12, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });

  const o2Dot = E('circle', { cx: 152, cy: 104, r: 7, fill: '#FB7185', stroke: '#FFE45C', 'stroke-width': 2 }, gOxy);
  T(gOxy, 152, 154, 'Higher CO₂ in active muscles speeds O₂ unloading!', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const prFoot = T(prPanel, 0, 218, '', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 2. SHOWPIECE 4B: White Blood Cell Immunity Arena ('phago'..'lympho')
  const wbcPanel = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, wbcPanel);
  T(wbcPanel, 0, -204, 'WHITE BLOOD CELLS (LEUCOCYTES) — HAVE A NUCLEUS!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Phagocyte (Non-specific Pac-Man!)
  const gPhag = G(wbcPanel);
  E('rect', { x: -328, y: -170, width: 314, height: 356, rx: 16, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 3 }, gPhag);
  T(gPhag, -171, -138, 'PHAGOCYTE (Non-Specific)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Pac-man lobed phagocyte centred at (-184, -14), r=52, mouth opening straight right toward pathogen!
  const phagBody = E('path', { d: 'M-139,-40 A52,52 0 1 0 -139,12 L-184,-14 Z', fill: '#60A5FA', stroke: '#DBEAFE', 'stroke-width': 3.5 }, gPhag);
  // Lobed nucleus inside phagocyte
  E('circle', { cx: -206, cy: -22, r: 12, fill: '#3B0764', stroke: '#C4B5FD', 'stroke-width': 2 }, gPhag);
  E('circle', { cx: -196, cy: -4, r: 11, fill: '#3B0764', stroke: '#C4B5FD', 'stroke-width': 2 }, gPhag);
  // Pathogen moving into phagocyte mouth
  const germEl = G(gPhag);
  E('circle', { r: 15, fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 2.5 }, germEl);
  T(germEl, 0, 5, 'P', { size: 14, weight: 800, anchor: 'middle', fill: '#052E16' });
  T(gPhag, -171, 74, '1. Surrounds & **engulfs** pathogen', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(gPhag, -171, 100, '2. **Digests** with **enzymes**', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gPhag, -171, 126, '(= **phagocytosis**)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#DCFCE7', boldFill: '#DCFCE7', font: FB });
  const noAb = chip(gPhag, 'ZERO ANTIBODIES!', { size: 14.5, fill: '#7F1D1D', stroke: '#FB7185', sw: 2 }); tr(noAb, -171, 160);

  // Right: Lymphocyte (Specific Antibody Sniper + Memory Cell!)
  const gLym = G(wbcPanel);
  E('rect', { x: 14, y: -170, width: 314, height: 356, rx: 16, fill: 'rgba(109,40,217,0.3)', stroke: '#C4B5FD', 'stroke-width': 3 }, gLym);
  T(gLym, 171, -138, 'LYMPHOCYTE (Specific)', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  // Lymphocyte cell (large round nucleus!)
  E('circle', { cx: 88, cy: -14, r: 46, fill: '#A78BFA', stroke: '#EDE9FE', 'stroke-width': 3 }, gLym);
  E('circle', { cx: 88, cy: -14, r: 30, fill: '#4C1D95', stroke: '#DDD6FE', 'stroke-width': 2 }, gLym);
  T(gLym, 88, -10, 'Nucleus', { size: 12, weight: 800, anchor: 'middle', fill: '#EDE9FE' });
  // Target pathogen with triangular antigens right
  E('circle', { cx: 266, cy: -14, r: 24, fill: '#EF4444', stroke: '#FECACA', 'stroke-width': 2.5 }, gLym);
  E('polygon', { points: '242,-14 232,-22 232,-6', fill: '#FFE45C' }, gLym);
  E('polygon', { points: '254,-34 246,-44 262,-44', fill: '#FFE45C' }, gLym);
  T(gLym, 266, 26, 'Antigens', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Animated Y-shaped antibodies flying toward antigen
  const yAbs = [];
  for (let i = 0; i < 2; i++) {
    const yg = G(gLym);
    E('path', { d: 'M-12,0 L2,0 M2,0 L12,-9 M2,0 L12,9', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, yg);
    yAbs.push({ yg, ph: i * 0.5, dy: i === 0 ? -18 : 14 });
  }
  T(gLym, 171, 74, '1. Secretes **specific antibodies**', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gLym, 171, 100, '2. Bind matching **antigens** →', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDA4AF', font: FB });
  T(gLym, 171, 124, 'mark / clump for destruction', { size: 14, weight: 700, anchor: 'middle', fill: '#EDE9FE', font: FB });
  const memChip = chip(gLym, '+ MEMORY CELLS (FAST RETURN!)', { size: 14, fill: '#14532D', stroke: '#56D69B', sw: 2 }); tr(memChip, 171, 160);

  const wbcFoot = T(wbcPanel, 0, 218, '', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 3. SHOWPIECE 4C: Animated Blood Clotting Cascade & Thrombosis ('clot'..'why')
  const clotPanel = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, clotPanel);
  T(clotPanel, 0, -204, 'PLATELETS & THE BLOOD CLOTTING CASCADE', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Cut vessel cutaway top (x: -315..315, y: -130..-34)
  E('rect', { x: -315, y: -128, width: 235, height: 14, rx: 4, fill: '#B91C1C', stroke: '#FCA5A5', 'stroke-width': 2 }, clotPanel);
  E('rect', { x: 80, y: -128, width: 235, height: 14, rx: 4, fill: '#B91C1C', stroke: '#FCA5A5', 'stroke-width': 2 }, clotPanel);
  E('rect', { x: -315, y: -114, width: 630, height: 84, fill: 'rgba(153,27,27,0.55)' }, clotPanel);
  E('rect', { x: -315, y: -30, width: 630, height: 14, rx: 4, fill: '#B91C1C', stroke: '#FCA5A5', 'stroke-width': 2 }, clotPanel);
  T(clotPanel, 0, -148, 'WOUND SITE — PATHOGENS BLOCKED!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Platelets clumping in gap (-75..75)
  [[-56, -118], [-22, -124], [18, -122], [54, -116], [-34, -102], [28, -104]].forEach(([px, py]) => {
    E('polygon', { points: `${px},${py - 7} ${px + 8},${py} ${px},${py + 7} ${px - 8},${py}`, fill: '#A78BFA', stroke: '#EDE9FE', 'stroke-width': 1.5 }, clotPanel);
  });
  // Trapped RBCs inside wound mesh
  [[-36, -86], [4, -92], [38, -84], [-14, -68], [22, -66]].forEach(([rx, ry]) => {
    E('ellipse', { cx: rx, cy: ry, rx: 14, ry: 9, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 2 }, clotPanel);
  });
  // Animated crisscrossing insoluble FIBRIN mesh threads
  const gMesh = G(clotPanel);
  [[-74, -120, 74, -68], [-72, -92, 72, -118], [-58, -126, 48, -56], [-48, -56, 58, -126], [-78, -74, 78, -98]].forEach(([x1, y1, x2, y2]) => {
    E('line', { x1, y1, x2, y2, stroke: '#FDE047', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, gMesh);
  });

  // 3 Cascade Step Boxes below vessel
  const cSteps = [
    ['1. PLATELETS CLUMP', 'Cell fragments (no nucleus) stick & release clotting factors (+ Ca²⁺, Vit K)', -222, '#C4B5FD'],
    ['2. FIBRINOGEN → FIBRIN', 'Soluble **fibrinogen** converts to insoluble **fibrin** threads!', 0, '#FFE45C'],
    ['3. CLOT → SCAB', '**Fibrin mesh** traps RBCs → stops blood loss & blocks pathogens!', 222, '#56D69B'],
  ];
  cSteps.forEach(([hd, bd, xx, col]) => {
    E('rect', { x: xx - 104, y: 8, width: 208, height: 126, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, clotPanel);
    T(clotPanel, xx, 36, hd, { size: 15, weight: 800, anchor: 'middle', fill: col });
    sci11Wrap(bd, 14, 186, FB, 700).forEach((ln, k) => T(clotPanel, xx - 92, 64 + k * 21, ln, { size: 13.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
  });

  // Thrombosis warning bar at bottom (illuminates on 'why')
  const thromBar = chip(clotPanel, 'THROMBOSIS: Clot inside an INTACT coronary artery causes a heart attack!', { size: 15.5, fill: '#7F1D1D', stroke: '#FB7185', sw: 2.5, color: '#FFFFFF' });
  tr(thromBar, 0, 174);
  const clotFoot = T(clotPanel, 0, 218, '', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('rbc') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('oxyhb') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('phago') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('lympho') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('clot') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('why') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(prPanel, at('plasma') + 0.05, end('oxyhb') + 0.2, 780, 385);
  d.pop(wbcPanel, at('phago') + 0.05, end('lympho') + 0.2, 780, 385);
  d.pop(clotPanel, at('clot') + 0.05, end('why') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('plasma') && t <= end('oxyhb') + 0.3) {
      const sPl = t < at('rbc') - 0.05;
      const sRbc = t >= at('rbc') - 0.05 && t < at('oxyhb') - 0.05;
      const sOxy = t >= at('oxyhb') - 0.05;
      op(gTube, sPl ? 1 : 0.42);
      op(gRbc, sPl ? 0.42 : 1);
      op(gOxy, sOxy ? 1 : (sRbc ? 0.6 : 0.4));
      tr(donutG, 62, -62, 1 + 0.04 * wave(t, 1.5));
      attr(o2Dot, 'cx', lerp(136, 168, wave(t, 1.4)));
      if (sPl) setText(prFoot, 'Plasma (~55%): carries glucose, urea, hormones, heat & CO₂ as HCO₃⁻');
      else if (sRbc) setText(prFoot, 'RBC adaptations: NO nucleus (more haemoglobin) + biconcave disc (large SA)');
      else setText(prFoot, 'Reversible binding: loads O₂ in lungs (high O₂), unloads in tissues (low O₂)');
    }
    if (t >= at('phago') && t <= end('lympho') + 0.3) {
      const sLy = t >= at('lympho') - 0.05;
      op(gPhag, sLy ? 0.42 : 1);
      op(gLym, sLy ? 1 : 0.42);
      // Pathogen gliding into phagocyte
      const gp = (t * 0.45) % 1;
      tr(germEl, lerp(-112, -172, gp), -14, 1 - 0.35 * gp);
      // Antibodies shooting toward antigen
      yAbs.forEach(a => {
        const ap = (t * 0.6 + a.ph) % 1;
        tr(a.yg, lerp(142, 224, ap), -14 + a.dy * (1 - ap));
        op(a.yg, Math.sin(ap * Math.PI));
      });
      setText(wbcFoot, sLy
        ? 'Lymphocytes = specific antibodies binding matching antigens + memory cells!'
        : 'Phagocytes = non-specific engulfing & enzyme digestion (phagocytosis)');
    }
    if (t >= at('clot') && t <= end('why') + 0.3) {
      const sWhy = t >= at('why') - 0.05;
      op(gMesh, P(t, at('clot') + 0.4, 1.2, ease));
      op(thromBar, sWhy ? 1 : 0.35);
      setText(clotFoot, sWhy
        ? 'Stops blood loss & pathogen entry · Always soluble fibrinogen → insoluble fibrin!'
        : 'Platelets + Ca²⁺ + Vitamin K → soluble fibrinogen converts to insoluble fibrin mesh');
    }
  };
});
