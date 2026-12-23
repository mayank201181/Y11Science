/* Scene 3: Arteries, veins, capillaries & tissue fluid exchange.
   Showpieces: (A) Animated Artery vs Vein vs 1-Cell Capillary Lumen Cross-Section Trio (pulsing elastic artery wall,
   valved wide-lumen vein + skeletal muscle squeeze, 1-cell-thick capillary with single-file RBCs & gas diffusion),
   (B) Organ Pipe Sequence (Artery -> Muscular Arteriole Gate -> Capillary -> Venule -> Vein) + Edexcel Named Vessels,
   (C) Animated Capillary Bed & Tissue Fluid Exchange (Arterial pressure filtration -> Cells -> Venous osmosis + Lymph). */
scene('vessels', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. SHOWPIECE 3A: Artery vs Vein vs 1-Cell Capillary Cross-Section Trio ('direction'..'capillary')
  const trioPanel = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, trioPanel);
  T(trioPanel, 0, -208, 'BLOOD VESSELS — DEFINE BY DIRECTION, NOT OXYGEN!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ruleChip = chip(trioPanel, 'ARTERIES AWAY (Pulm. Artery = Deoxy!)  ·  VEINS VISIT (Pulm. Vein = Oxy!)', { size: 15, fill: '#7F1D1D', stroke: '#FB7185', sw: 2 });
  tr(ruleChip, 0, -168);

  // Box 1: Artery (left)
  const bArt = G(trioPanel);
  E('rect', { x: -332, y: -134, width: 212, height: 320, rx: 16, fill: 'rgba(127,29,29,0.28)', stroke: '#FB7185', 'stroke-width': 3 }, bArt);
  T(bArt, -226, -104, 'ARTERY', { size: 19, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(bArt, -226, -82, 'High pressure · Away', { size: 14, weight: 700, anchor: 'middle', fill: '#FFE4E6', font: FB });
  const artRing = G(bArt); tr(artRing, -226, 2);
  E('circle', { r: 62, fill: '#991B1B', stroke: '#FB7185', 'stroke-width': 5 }, artRing);
  E('circle', { r: 44, fill: '#B91C1C', stroke: '#FCA5A5', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, artRing);
  E('circle', { r: 22, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 2.5 }, artRing);
  T(artRing, 0, 5, 'Narrow', { size: 12, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bArt, -226, 94, '**Thick muscular**', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDA4AF', font: FB });
  T(bArt, -226, 116, '& **elastic** recoil wall', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bArt, -226, 140, 'Narrow lumen · **No valves**', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFFFFF', font: FB });
  T(bArt, -226, 166, 'Stretch → recoil = pulse', { size: 13.5, weight: 600, anchor: 'middle', fill: '#FECDD3', font: FB });

  // Box 2: Vein (centre)
  const bVein = G(trioPanel);
  E('rect', { x: -106, y: -134, width: 212, height: 320, rx: 16, fill: 'rgba(30,58,138,0.34)', stroke: '#60A5FA', 'stroke-width': 3 }, bVein);
  T(bVein, 0, -104, 'VEIN', { size: 19, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(bVein, 0, -82, 'Low pressure · Towards', { size: 14, weight: 700, anchor: 'middle', fill: '#DBEAFE', font: FB });
  E('circle', { cx: 0, cy: 2, r: 62, fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 4 }, bVein);
  E('circle', { cx: 0, cy: 2, r: 52, fill: '#0F172A', stroke: '#60A5FA', 'stroke-width': 2 }, bVein);
  // Pocket valve flaps inside wide lumen
  const vFlapL = E('path', { d: 'M-44,-14 L-6,12', stroke: '#C4B5FD', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, bVein);
  const vFlapR = E('path', { d: 'M44,-14 L6,12', stroke: '#C4B5FD', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, bVein);
  T(bVein, 0, -24, 'Wide lumen', { size: 12.5, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(bVein, 0, 34, 'Pocket valves', { size: 12, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(bVein, 0, 94, '**Thin walls** +', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#93C5FD', font: FB });
  T(bVein, 0, 116, '**Wide lumen** (low R)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bVein, 0, 140, '**Valves** stop backflow', { size: 14.5, weight: 700, anchor: 'middle', fill: '#DDD6FE', boldFill: '#DDD6FE', font: FB });
  T(bVein, 0, 166, '+ Skeletal muscle squeeze', { size: 13.5, weight: 600, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Box 3: Capillary (right)
  const bCap = G(trioPanel);
  E('rect', { x: 120, y: -134, width: 212, height: 320, rx: 16, fill: 'rgba(20,83,45,0.36)', stroke: '#56D69B', 'stroke-width': 3 }, bCap);
  T(bCap, 226, -104, 'CAPILLARY', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bCap, 226, -82, 'Exchange surface (~0.5 µm)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });
  // Longitudinal single-file cutaway so RBCs visibly squeeze through 1-cell wall!
  E('rect', { x: 142, y: -32, width: 168, height: 64, rx: 14, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 4 }, bCap);
  // Endothelial cell bumps along top & bottom wall
  for (let i = 0; i < 4; i++) {
    E('ellipse', { cx: 164 + i * 42, cy: -32, rx: 16, ry: 4.5, fill: '#34D399' }, bCap);
    E('ellipse', { cx: 164 + i * 42, cy: 32, rx: 16, ry: 4.5, fill: '#34D399' }, bCap);
  }
  const sfRbcs = [];
  for (let i = 0; i < 3; i++) {
    const r = E('ellipse', { cx: 165, cy: 0, rx: 16, ry: 11, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 2 }, bCap);
    sfRbcs.push({ el: r, ph: i / 3 });
  }
  arrow(bCap, 226, -38, 226, -64, { color: '#FFE45C', width: 3.5, head: 8 });
  arrow(bCap, 226, 64, 226, 38, { color: '#38BDF8', width: 3.5, head: 8 });
  T(bCap, 266, -48, 'O₂ out', { size: 12.5, weight: 800, fill: '#FFE45C', font: FB });
  T(bCap, 266, 56, 'CO₂ in', { size: 12.5, weight: 800, fill: '#7DD3FC', font: FB });
  T(bCap, 226, 94, '**1-cell-thick** wall', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(bCap, 226, 116, '= **short diffusion path**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bCap, 226, 140, 'Huge SA · **Single-file** RBCs', { size: 14, weight: 700, anchor: 'middle', fill: '#DCFCE7', boldFill: '#FFFFFF', font: FB });
  T(bCap, 226, 166, 'Slows flow → max exchange', { size: 13.5, weight: 600, anchor: 'middle', fill: '#BBF7D0', font: FB });

  const trioFoot = T(trioPanel, 0, 218, '', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 2. SHOWPIECE 3B: Organ Vessel Sequence & Arteriole Muscle Gate ('order')
  const ordPanel = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, ordPanel);
  T(ordPanel, 0, -190, 'ORGAN CIRCUIT SEQUENCE & NAMED VESSELS', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const seq = [
    ['Artery', '#FB7185', -276],
    ['Arteriole', '#F59E0B', -138],
    ['Capillary', '#56D69B', 0],
    ['Venule', '#38BDF8', 138],
    ['Vein', '#60A5FA', 276],
  ];
  seq.forEach(([nm, col, xx], i) => {
    E('rect', { x: xx - 54, y: -124, width: 108, height: 54, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 3 }, ordPanel);
    T(ordPanel, xx, -90, nm, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    if (i < seq.length - 1) arrow(ordPanel, xx + 56, -97, xx + 80, -97, { color: '#FFE45C', width: 3.5, head: 8 });
  });

  // Arteriole muscle ring callout
  E('rect', { x: -326, y: -42, width: 652, height: 112, rx: 14, fill: 'rgba(180,83,9,0.24)', stroke: '#F59E0B', 'stroke-width': 2.5 }, ordPanel);
  const artGate = E('circle', { cx: -252, cy: 14, r: 30, fill: '#0F172A', stroke: '#F59E0B', 'stroke-width': 10 }, ordPanel);
  T(ordPanel, -190, -8, '**ARTERIOLE MUSCLE RING (FLOW STEERING):**', { size: 17, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C' });
  T(ordPanel, -190, 20, 'Constricts or relaxes to control blood into capillary beds', { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
  T(ordPanel, -190, 46, 'e.g. diverts blood from gut → active leg muscles during exercise!', { size: 15.5, weight: 600, fill: '#FDE68A', font: FB });

  // Named Vessels Grid (Edexcel 4BI1 2.69)
  E('rect', { x: -326, y: 90, width: 652, height: 108, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ordPanel);
  T(ordPanel, 0, 118, 'EDEXCEL NAMED ORGAN VESSELS (4BI1 · 2.69)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const nv = [
    ['LUNGS', 'Pulmonary artery / vein', -216, '#FDA4AF'],
    ['LIVER', 'Hepatic artery / vein + portal vein', 0, '#56D69B'],
    ['KIDNEYS', 'Renal artery / vein', 216, '#FFE45C'],
  ];
  nv.forEach(([org, ves, xx, col]) => {
    T(ordPanel, xx, 150, org, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(ordPanel, xx, 176, ves, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  });

  // 3. SHOWPIECE 3C: Animated Capillary Bed & Tissue Fluid Exchange ('tissue1'..'tissue2')
  const tfPanel = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, tfPanel);
  T(tfPanel, 0, -204, 'TISSUE FLUID & LYMPH (extra: beyond 4BI1)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Capillary tube across upper middle (y = -116..-46)
  E('rect', { x: -305, y: -116, width: 610, height: 70, rx: 16, fill: '#7F1D1D', stroke: '#FB7185', 'stroke-width': 3.5 }, tfPanel);
  T(tfPanel, -198, -130, 'ARTERIAL END (High Pressure)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(tfPanel, 196, -130, 'VENOUS END (Low Pressure)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  // RBCs & plasma proteins staying INSIDE capillary (top lane so zero overlap with label!)
  const tfRbcs = [];
  for (let i = 0; i < 4; i++) tfRbcs.push({ el: E('ellipse', { cx: -220, cy: -94, rx: 16, ry: 8.5, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 2 }, tfPanel), ph: i * 0.25 });
  T(tfPanel, 0, -58, 'RBCs & large plasma proteins STAY INSIDE!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Arterial pressure filtration arrows OUT (left)
  const gFilt = G(tfPanel);
  [-230, -172, -114].forEach(ax => arrow(gFilt, ax, -44, ax, 28, { color: '#56D69B', width: 4.5, head: 10 }));
  T(gFilt, -172, 54, '**Pressure filtration OUT:**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(gFilt, -172, 78, 'H₂O, glucose, O₂, amino acids, ions', { size: 14, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });

  // Body cells bathed in tissue fluid (centre-left bottom — plenty clear of lymph box on right!)
  const gCells = G(tfPanel);
  [[-86, 108], [-32, 122], [18, 98]].forEach(([cx, cy]) => {
    E('circle', { cx, cy, r: 22, fill: '#5B21B6', stroke: '#C4B5FD', 'stroke-width': 2.5 }, gCells);
    E('circle', { cx, cy, r: 6.5, fill: '#DDD6FE' }, gCells);
  });
  T(gCells, -42, 164, 'Body cells in tissue fluid', { size: 14, weight: 800, anchor: 'middle', fill: '#DDD6FE', font: FB });
  T(gCells, -42, 184, 'O₂ & glucose IN · CO₂ & waste OUT', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Venous osmosis return arrows IN (right) + Lymph drain
  const gRet = G(tfPanel);
  [158, 218].forEach(ax => arrow(gRet, ax, 28, ax, -42, { color: '#38BDF8', width: 4.5, head: 10 }));
  T(gRet, 196, 54, '**Osmosis back IN:**', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#7DD3FC', font: FB });
  T(gRet, 196, 76, 'Plasma proteins lower', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  T(gRet, 196, 96, 'blood water potential', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  // Lymph vessel blind-ended tube bottom right
  E('path', { d: 'M146,136 L296,136', stroke: '#A7F3D0', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0.4 }, gRet);
  arrow(gRet, 154, 136, 290, 136, { color: '#FFE45C', width: 3.5, head: 9 });
  T(gRet, 222, 166, 'Excess → **Lymph**\n(prevents oedema!)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', boldFill: '#FFE45C', font: FB });

  const tfFoot = T(tfPanel, 0, 218, '', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('artery') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('vein') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('capillary') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('order') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tissue1') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('tissue2') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(trioPanel, at('direction') + 0.05, end('capillary') + 0.2, 780, 385);
  d.pop(ordPanel, at('order') + 0.05, end('order') + 0.2, 780, 380);
  d.pop(tfPanel, at('tissue1') + 0.05, end('tissue2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('direction') && t <= end('capillary') + 0.3) {
      const sDir = t < at('artery') - 0.05;
      const sArt = t >= at('artery') - 0.05 && t < at('vein') - 0.05;
      const sVei = t >= at('vein') - 0.05 && t < at('capillary') - 0.05;
      const sCap = t >= at('capillary') - 0.05;
      op(bArt, (sDir || sArt) ? 1 : 0.42);
      op(bVein, (sDir || sVei) ? 1 : 0.42);
      op(bCap, (sDir || sCap) ? 1 : 0.42);
      // Elastic artery stretch-recoil pulse
      const pulse = 1 + 0.065 * wave(t, 1.0);
      tr(artRing, -226, 2, pulse);
      // Vein valve gentle open-shut motion
      const vOpen = wave(t, 1.5);
      attr(vFlapL, 'd', `M-44,-14 L${lerp(-6, -24, vOpen).toFixed(1)},${lerp(12, 6, vOpen).toFixed(1)}`);
      attr(vFlapR, 'd', `M44,-14 L${lerp(6, 24, vOpen).toFixed(1)},${lerp(12, 6, vOpen).toFixed(1)}`);
      // Capillary single-file RBCs gliding
      sfRbcs.forEach(r => {
        const p = (t * 0.35 + r.ph) % 1;
        attr(r.el, 'cx', lerp(158, 294, p));
        op(r.el, Math.sin(p * Math.PI));
      });
      if (sDir) setText(trioFoot, 'Arteries Away · Veins Visit · Never define vessels by oxygen content!');
      else if (sArt) setText(trioFoot, 'Artery: thick muscular & elastic walls stretch in systole and recoil in diastole');
      else if (sVei) setText(trioFoot, 'Vein: thin walls, wide lumen, pocket valves + skeletal muscle return');
      else setText(trioFoot, 'Capillary: 1-cell wall (short diffusion path) + single-file RBCs = max exchange!');
    }
    if (t >= at('order') && t <= end('order') + 0.3) {
      attr(artGate, 'r', lerp(22, 32, wave(t, 1.8)));
    }
    if (t >= at('tissue1') && t <= end('tissue2') + 0.3) {
      const s2 = t >= at('tissue2') - 0.05;
      op(gFilt, s2 ? 0.48 : 1);
      op(gRet, s2 ? 1 : 0.4);
      tfRbcs.forEach(r => {
        const p = (t * 0.25 + r.ph) % 1;
        attr(r.el, 'cx', lerp(-276, 276, p));
        op(r.el, Math.sin(p * Math.PI));
      });
      setText(tfFoot, s2
        ? 'Venous end: low pressure + remaining plasma proteins pull water back by osmosis'
        : 'Tissue fluid = plasma without its large proteins (beyond 4BI1)!');
    }
  };
});
