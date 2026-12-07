/* Scene 4: Critical angle, TIR & optical fibres.
   1 & 2. Bespoke Animated Semi-Circular Glass Block Critical Angle Sweeper (i < c refraction ->
          i = c = 41.8 deg grazing r = 90 deg -> i = 50 deg > c 100% TIR + two-condition banner).
   3. Critical angle formula derivation card (r = 90 deg -> sin c = 1 / n, n = 1 / sin c).
   4. Worked Glass (n = 1.5 -> 41.8 deg, 50 deg -> TIR) & Diamond (n = 2.42 -> 24.4 deg) steps.
   5 & 6. Bespoke Animated Optical Fibre TIR Bounce Tube (high-n core + lower-n cladding, glowing
          pulse zig-zagging around curve, crossed-out fake mirror myth).
   7. Bespoke Animated 45-45-90 deg Reflecting Prism (90 deg & 180 deg TIR bounce for periscopes,
      binoculars & SLR cameras). */
scene('tir', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('joule');

  // 1 & 2. Bespoke Semi-Circular Glass Block Critical Angle Sweeper (cond + tirdef)
  const gSemi = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gSemi);
  T(gSemi, 0, -182, 'SEMI-CIRCULAR GLASS BLOCK · CRITICAL ANGLE & TIR', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Boundary at y = -8; semi-circle glass block BELOW y = -8 (radius 145, centred at (0, -8))
  E('path', { d: 'M-145,-8 A145,145 0 0,0 145,-8 Z', fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3.5 }, gSemi);
  E('line', { x1: -280, y1: -8, x2: 280, y2: -8, stroke: '#64748B', 'stroke-width': 2 }, gSemi);
  T(gSemi, -265, -24, 'Air (less dense, n = 1.0)', { size: 16, weight: 800, fill: '#94A3B8', font: FB });
  T(gSemi, -265, 22, 'Glass (denser, n = 1.5)', { size: 16, weight: 800, fill: '#7DD3FC', font: FB });

  // Vertical dashed normal through centre (0, -8)
  E('line', { x1: 0, y1: -146, x2: 0, y2: 146, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, gSemi);
  T(gSemi, 10, -134, 'Normal', { size: 15, weight: 800, fill: '#FFE45C' });

  // Dynamic rays from inside glass (bottom-left) hitting (0, -8)
  const tirInc = E('line', { x1: -70, y1: 120, x2: 0, y2: -8, stroke: '#FFE45C', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, gSemi);
  const tirRefr = E('line', { x1: 0, y1: -8, x2: 110, y2: -110, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, gSemi);
  const tirRefl = E('line', { x1: 0, y1: -8, x2: 110, y2: 110, stroke: '#FF6B6B', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, gSemi);
  E('circle', { cx: 0, cy: -8, r: 7, fill: '#FFFFFF' }, gSemi);

  // Live angle & regime readout chip (right side)
  const stateChip = chip(gSemi, 'i = 25° < c  →  Refracts away', { size: 18, w: 290, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(stateChip, 195, -88);
  const stateSub = T(gSemi, 195, -42, 'r = 39° in air', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Two mandatory conditions footer banner (reveals on tirdef)
  const condBox = chip(gSemi, '2 CONDITIONS:  (1) DENSER → LESS DENSE   AND   (2) i > c', { size: 18, w: 646, fill: '#7F1D1D', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(condBox, 0, 178);

  // 3. Critical Angle Formula Card (formula)
  const cForm = sci11Card(d.fg,
    '**CRITICAL ANGLE FORMULA**\n• At **i = c**, the refracted ray grazes the surface: **r = 90°** (**sin 90° = 1**)\n• From Snell\'s law:  **sin c = 1 ÷ n**   (or   **n = 1 ÷ sin c**)\n• Higher refractive index **n** → **SMALLER** critical angle **c**!',
    { w: 720, size: 24, tab: 'sin c = 1 ÷ n', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // 4. Worked Glass & Diamond Critical Angle Steps (calc)
  const sCalc = sci11Steps(d.fg, 'CRITICAL ANGLE CALCULATIONS: GLASS vs DIAMOND', [
    ['GLASS', 'n = 1.5 → sin c = 1 ÷ 1.5 = **0.667** → **c = 41.8°**'],
    ['50° TEST', 'Glass → air at **50° > 41.8°** → **100% TIR!**'],
    ['DIAMOND', 'n = 2.42 → sin c = 1 ÷ 2.42 = **0.413** → **c = 24.4°**'],
    ['SPARKLE', 'Tiny **c = 24.4°** traps rays inside diamond via TIR!'],
  ], { w: 730, stroke: SCI11.sky });

  // 5 & 6. Bespoke Animated Optical Fibre TIR Bounce Tube (fibre + clad)
  const gFibre = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gFibre);
  T(gFibre, 0, -182, 'OPTICAL FIBRE TIR BOUNCE TUBE (HIGH-n CORE + CLADDING)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Outer lower-n cladding tube (gently curved S-pipe)
  const pipeCenter = 'M-305,15 Q-145,-105 0,-15 Q145,75 305,-40';
  E('path', { d: pipeCenter, fill: 'none', stroke: '#475569', 'stroke-width': 98, 'stroke-linecap': 'round' }, gFibre);
  // Inner high-n glass core
  E('path', { d: pipeCenter, fill: 'none', stroke: '#0C4A6E', 'stroke-width': 64, 'stroke-linecap': 'round' }, gFibre);
  // Subtle core boundary sheen
  E('path', { d: pipeCenter, fill: 'none', stroke: '#38BDF8', 'stroke-width': 64, 'stroke-linecap': 'round', opacity: 0.25 }, gFibre);

  // Zig-zag TIR laser path inside core (points carefully inside the S-curve!)
  const bouncePts = [
    [-300, 12], [-222, -62], [-124, -22], [-30, -56], [64, 34], [166, 38], [244, -26], [302, -40],
  ];
  const zzD = 'M' + bouncePts.map(p => p[0] + ',' + p[1]).join(' L');
  E('path', { d: zzD, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, gFibre);
  // Highlight TIR bounce dots
  bouncePts.slice(1, -1).forEach(([bx, by]) => {
    E('circle', { cx: bx, cy: by, r: 5, fill: '#56D69B' }, gFibre);
  });
  // Animated light pulse orb travelling along zig-zag path
  const pulseOrb = E('circle', { cx: -300, cy: 12, r: 10, fill: '#FFFFFF', stroke: '#FFE45C', 'stroke-width': 3.5 }, gFibre);

  // Labels pointing to core, cladding, and crossed-out mirror myth
  T(gFibre, -172, -124, 'Lower-n Cladding (protects)', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(gFibre, 172, -112, 'High-n Core (i > c bounces!)', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  const noMirror = chip(gFibre, '✗ NO MIRRORS INSIDE — 100% TIR!', { size: 17, w: 326, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(noMirror, -162, 124);
  const useChip = chip(gFibre, 'Uses: Broadband Internet · Endoscopes', { size: 17, w: 326, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(useChip, 168, 124);
  const cladFoot = T(gFibre, 0, 178, '**n_core > n_cladding**: ensures TIR, stops scratches/moisture & cross-fibre leaks!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 7. Bespoke 45-45-90 deg Reflecting Prisms (prism)
  const gPrism = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gPrism);
  T(gPrism, 0, -176, '45°–45°–90° REFLECTING PRISMS (45° > 42° → 100% TIR!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: 90 deg periscope prism
  E('rect', { x: -332, y: -144, width: 320, height: 290, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gPrism);
  T(gPrism, -172, -114, '90° TURN (Periscope)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('polygon', { points: '-245,-70 -95,-70 -245,80', fill: 'rgba(56,189,248,0.25)', stroke: '#38BDF8', 'stroke-width': 3.5 }, gPrism);
  const p90a = arrow(gPrism, -295, -20, -195, -20, { color: '#FFE45C', width: 4.5, head: 13 });
  const p90b = arrow(gPrism, -195, -20, -195, 118, { color: '#56D69B', width: 4.5, head: 13 });
  T(gPrism, -138, 36, 'i = 45° > 42°', { size: 16, weight: 800, fill: '#FFE45C' });

  // Right panel: 180 deg binocular / SLR prism
  E('rect', { x: 12, y: -144, width: 320, height: 290, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#56D69B', 'stroke-width': 2.5 }, gPrism);
  T(gPrism, 172, -114, '180° U-TURN (Binoculars / SLR)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('polygon', { points: '85,-65 255,-65 170,85', fill: 'rgba(56,189,248,0.25)', stroke: '#38BDF8', 'stroke-width': 3.5 }, gPrism);
  const p180a = arrow(gPrism, 130, -104, 130, 14, { color: '#FFE45C', width: 4.5, head: 13 });
  const p180b = arrow(gPrism, 130, 14, 210, 14, { color: '#FFE45C', width: 4.5, head: 13 });
  const p180c = arrow(gPrism, 210, 14, 210, -104, { color: '#56D69B', width: 4.5, head: 13 });
  T(gPrism, 172, 116, 'Two 45° TIR bounces!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(gPrism, 0, 180, 'Prisms reflect **100%** cleanly — no silvered mirror tarnishing or double ghosts!', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('tirdef') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('formula') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('calc') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fibre') - 0.05, { conf: 'cell', cast: { cell: { x: 235, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('clad') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('prism') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 435, s: 1.0, mood: 'smug' } } });

  d.pop(gSemi, at('cond') + 0.05, end('tirdef') + 0.2, 780, 385);
  d.pop(cForm, at('formula') + 0.06, end('formula') + 0.2, 780, 375);
  d.pop(sCalc, at('calc') + 0.05, end('calc') + 0.2, 780, 385);
  d.pop(gFibre, at('fibre') + 0.05, end('clad') + 0.2, 780, 385);
  d.pop(gPrism, at('prism') + 0.05, end('prism') + 0.3, 785, 385);

  // Precompute segment lengths of optical fibre zig-zag for smooth pulse motion
  const zzSegs = [];
  let zzTotal = 0;
  for (let i = 0; i < bouncePts.length - 1; i++) {
    const a = bouncePts[i], b = bouncePts[i + 1];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    zzSegs.push([zzTotal, len, a, b]);
    zzTotal += len;
  }

  return t => {
    d.upd(t);
    if (t >= at('cond') && t <= end('tirdef') + 0.3) {
      const inTir = t >= at('tirdef');
      let deg = 25;
      if (!inTir) {
        const p = clamp((t - at('cond')) / Math.max(0.1, end('cond') - at('cond')));
        deg = lerp(24, 41.8, ease(p));
      } else {
        const p = clamp((t - at('tirdef')) / Math.max(0.1, (end('tirdef') - at('tirdef')) * 0.45));
        deg = lerp(41.8, 52, easeOut(p));
      }
      const rad = deg * Math.PI / 180;
      const R = 142;
      attr(tirInc, 'x1', -Math.sin(rad) * R);
      attr(tirInc, 'y1', -8 + Math.cos(rad) * R);

      if (deg < 41.3) {
        const sinR = Math.min(1, 1.5 * Math.sin(rad));
        const rRad = Math.asin(sinR);
        op(tirRefr, 1); op(tirRefl, 0.18);
        attr(tirRefr, 'x2', Math.sin(rRad) * 140);
        attr(tirRefr, 'y2', -8 - Math.cos(rRad) * 140);
        attr(tirRefl, 'x2', Math.sin(rad) * R);
        attr(tirRefl, 'y2', -8 + Math.cos(rad) * R);
        setText(stateChip.label, `i = ${deg.toFixed(0)}° < c  →  Refracts away`);
        setText(stateSub, `r = ${(rRad * 180 / Math.PI).toFixed(0)}° in air`);
      } else if (deg <= 42.3) {
        op(tirRefr, 1); op(tirRefl, 0.35);
        attr(tirRefr, 'x2', 175); attr(tirRefr, 'y2', -8);
        attr(tirRefl, 'x2', Math.sin(rad) * R);
        attr(tirRefl, 'y2', -8 + Math.cos(rad) * R);
        setText(stateChip.label, 'i = c = 41.8°  →  Grazes boundary!');
        setText(stateSub, 'CRITICAL ANGLE: r = 90°!');
      } else {
        op(tirRefr, 0); op(tirRefl, 1);
        attr(tirRefl, 'x2', Math.sin(rad) * R);
        attr(tirRefl, 'y2', -8 + Math.cos(rad) * R);
        setText(stateChip.label, `i = ${deg.toFixed(0)}° > 41.8° → 100% TIR!`);
        setText(stateSub, 'ZERO refraction · i = r inside glass!');
      }
      op(condBox, inTir ? P(t, at('tirdef') + 0.15, 0.35, pop) : 0);
    }
    if (t >= at('calc') && t <= end('calc') + 0.3) {
      const f = clamp((t - at('calc')) / Math.max(0.1, end('calc') - at('calc')));
      sCalc.step(1 + f * 3.6);
    }
    if (t >= at('fibre') && t <= end('clad') + 0.3) {
      const dist = ((t - at('fibre')) * 260) % zzTotal;
      for (const [s0, len, a, b] of zzSegs) {
        if (dist <= s0 + len) {
          const u = (dist - s0) / len;
          attr(pulseOrb, 'cx', lerp(a[0], b[0], u));
          attr(pulseOrb, 'cy', lerp(a[1], b[1], u));
          break;
        }
      }
      op(cladFoot, P(t, at('clad') + 0.08, 0.35, linear));
    }
    if (t >= at('prism') && t <= end('prism') + 0.3) {
      p90a.set(P(t, at('prism') + 0.1, 0.45, easeOut));
      p90b.set(P(t, mid('prism', 0.28), 0.45, easeOut));
      p180a.set(P(t, mid('prism', 0.35), 0.4, easeOut));
      p180b.set(P(t, mid('prism', 0.55), 0.4, easeOut));
      p180c.set(P(t, mid('prism', 0.72), 0.4, easeOut));
    }
  };
});
