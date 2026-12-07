/* Scene 2: Leaf structure & adaptations.
   Showpieces: (A) Full-height Animated Dicotyledonous Leaf Cross-Section Blueprint (waxy cuticle, transparent
   upper epidermis, vertical chloroplast-packed palisade mesophyll, spongy mesophyll with air spaces + animated
   CO2/O2 diffusion, lower epidermis + stomata, vascular bundle), (B) Interactive Guard-Cell Osmosis Zoom
   (turgid/open vs flaccid/closed), (C) Xylem vs Phloem Vein Split & Stomatal Density Maths Card. */
scene('leaf', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Lamina overview card ('blade')
  const bladePanel = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, bladePanel);
  T(bladePanel, 0, -162, 'EXTERNAL LEAF ADAPTATION — THE LAMINA', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bigLeaf = leaf(bladePanel, 1.55); tr(bigLeaf, -170, -18);
  const sunA = sun(bladePanel, 30); tr(sunA, -245, -108);
  T(bladePanel, 0, 108, '**Broad & flat lamina:** huge surface area for light & CO₂ capture', { size: 21, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(bladePanel, 0, 148, '**Thin blade:** short diffusion distance for gases & light penetration', { size: 21, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. SHOWPIECE 2A: Animated Leaf Cross-Section Layer Blueprint ('top' .. 'stomata')
  const xsPanel = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, xsPanel);
  T(xsPanel, 0, -206, 'LEAF CROSS-SECTION — LAYER BLUEPRINT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Cross-section block on left (x: -320..90, width 410), labels cleanly on right (x: 112..340)
  const X0 = -318, BW = 396;
  // Sunlight rays coming down from top
  const sunRays = G(xsPanel);
  [-260, -175, -90, -5].forEach(rx => {
    arrow(sunRays, rx, -194, rx, -112, { color: '#FFE45C', width: 3.5, head: 9 });
  });
  // Layer 1: Waxy cuticle
  const lyCut = G(xsPanel);
  E('rect', { x: X0, y: -168, width: BW, height: 18, rx: 4, fill: '#F5B731', opacity: 0.9 }, lyCut);
  // Layer 2: Upper epidermis (transparent, no chloroplasts)
  const lyUp = G(xsPanel);
  E('rect', { x: X0, y: -150, width: BW, height: 32, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 2 }, lyUp);
  for (let i = 1; i < 6; i++) E('line', { x1: X0 + i * 66, y1: -150, x2: X0 + i * 66, y2: -118, stroke: '#38BDF8', 'stroke-width': 1.5, opacity: 0.7 }, lyUp);
  // Layer 3: Palisade mesophyll (tightly packed vertical columns + chloroplasts)
  const lyPal = G(xsPanel);
  E('rect', { x: X0, y: -118, width: BW, height: 102, fill: '#14532D', stroke: '#22C55E', 'stroke-width': 2.5 }, lyPal);
  for (let i = 0; i < 9; i++) {
    const cx = X0 + i * 44;
    if (i > 0) E('line', { x1: cx, y1: -118, x2: cx, y2: -16, stroke: '#4ADE80', 'stroke-width': 1.8 }, lyPal);
    // Chloroplast dots inside each column
    [[-98, 12], [-74, 30], [-52, 14], [-32, 28]].forEach(([cy, dx]) => {
      E('ellipse', { cx: cx + dx, cy, rx: 6, ry: 4, fill: '#56D69B', stroke: '#15803D', 'stroke-width': 1 }, lyPal);
    });
  }
  // Layer 4: Spongy mesophyll (irregular cells + large dark air spaces + vein)
  const lySpo = G(xsPanel);
  E('rect', { x: X0, y: -16, width: BW, height: 118, fill: '#0A2533', stroke: '#15803D', 'stroke-width': 2 }, lySpo);
  const spoCells = [
    [-280, 12, 30, 20], [-200, 18, 32, 20], [-95, 16, 30, 22], [18, 16, 34, 20],
    [-265, 68, 34, 20], [-148, 66, 32, 20], [-18, 72, 30, 18], [46, 62, 24, 22],
  ];
  spoCells.forEach(([cx, cy, rx, ry]) => {
    E('ellipse', { cx, cy, rx, ry, fill: '#166534', stroke: '#4ADE80', 'stroke-width': 2 }, lySpo);
    E('circle', { cx: cx - 7, cy: cy - 3, r: 3.5, fill: '#56D69B' }, lySpo);
    E('circle', { cx: cx + 9, cy: cy + 4, r: 3.5, fill: '#56D69B' }, lySpo);
  });
  // Vascular bundle embedded inside spongy layer
  E('circle', { cx: -152, cy: 36, r: 22, fill: '#3B0764', stroke: '#C084FC', 'stroke-width': 3 }, lySpo);
  T(lySpo, -152, 41, 'Vein', { size: 13, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  // Animated CO2 dots diffusing UP through stomata & air spaces
  const gasDots = [];
  const gasPaths = [
    [[-210, 152], [-210, 108], [-228, 46], [-192, -6]],
    [[-64, 152], [-64, 104], [-58, 42], [-88, -6]],
    [[-64, 152], [-52, 92], [-12, 40], [18, -6]],
  ];
  gasPaths.forEach((pts, idx) => {
    const c = E('circle', { r: 6, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, lySpo);
    gasDots.push({ el: c, pts, ph: idx * 0.33 });
  });
  // Layer 5: Lower epidermis + two stomata pores + guard cells
  const lyLow = G(xsPanel);
  // 3 epidermis segments leaving gaps at x=-210 and x=-64
  [[-318, 86], [-188, 102], [-42, 120]].forEach(([x, w]) => {
    E('rect', { x, y: 102, width: w, height: 28, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 2 }, lyLow);
  });
  // Guard cells framing each pore
  [-210, -64].forEach(sx => {
    E('ellipse', { cx: sx - 17, cy: 116, rx: 9, ry: 15, fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 2 }, lyLow);
    E('ellipse', { cx: sx + 17, cy: 116, rx: 9, ry: 15, fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 2 }, lyLow);
  });
  T(lyLow, -210, 158, 'CO₂ in ↑', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(lyLow, -64, 158, 'Stomata (underside)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right-side clean stacked callout labels
  const lblCut = labelLine(xsPanel, 104, -154, 78, -159, 'Waxy cuticle', { size: 19, fill: '#FFE45C', line: '#F5B731', anchor: 'start' });
  const lblUp = labelLine(xsPanel, 104, -124, 78, -134, 'Upper epidermis', { size: 19, fill: '#93C5FD', line: '#38BDF8', anchor: 'start' });
  const lblPal = labelLine(xsPanel, 104, -62, 78, -68, 'Palisade\nmesophyll', { size: 19, fill: '#56D69B', line: '#22C55E', anchor: 'start' });
  const lblSpo = labelLine(xsPanel, 104, 34, 78, 36, 'Spongy mesophyll\n(air spaces)', { size: 18, fill: '#86EFAC', line: '#4ADE80', anchor: 'start' });
  const lblLow = labelLine(xsPanel, 104, 120, 78, 116, 'Lower epidermis\n+ Stomata', { size: 18, fill: '#FFE45C', line: '#F5B731', anchor: 'start' });

  const xsFoot = T(xsPanel, 0, 214, '', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. SHOWPIECE 2B: Interactive Guard-Cell Osmosis Zoom ('guard')
  const guardPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, guardPanel);
  T(guardPanel, 0, -178, 'GUARD CELLS — TURGID (OPEN) vs FLACCID (CLOSED)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: TURGID OPEN
  E('rect', { x: -322, y: -140, width: 300, height: 270, rx: 16, fill: 'rgba(20,83,45,0.42)', stroke: '#56D69B', 'stroke-width': 3 }, guardPanel);
  T(guardPanel, -172, -104, 'TURGID → STOMA OPEN', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Two bowed bean-shaped guard cells
  const gOpenL = E('path', { d: 'M-172,-66 C-228,-58 -236,30 -172,38 C-198,10 -198,-38 -172,-66 Z', fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 3.5 }, guardPanel);
  const gOpenR = E('path', { d: 'M-172,-66 C-116,-58 -108,30 -172,38 C-146,10 -146,-38 -172,-66 Z', fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 3.5 }, guardPanel);
  arrow(guardPanel, -280, -14, -222, -14, { color: '#38BDF8', width: 4, head: 10 });
  arrow(guardPanel, -64, -14, -122, -14, { color: '#38BDF8', width: 4, head: 10 });
  T(guardPanel, -172, -10, 'Pore', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(guardPanel, -172, 74, 'Water enters by **osmosis**', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFFFFF', font: FB });
  T(guardPanel, -172, 102, 'Inner walls bow apart', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Right: FLACCID CLOSED
  E('rect', { x: 22, y: -140, width: 300, height: 270, rx: 16, fill: 'rgba(127,29,29,0.28)', stroke: '#FB7185', 'stroke-width': 3 }, guardPanel);
  T(guardPanel, 172, -104, 'FLACCID → STOMA CLOSED', { size: 20, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  E('path', { d: 'M172,-66 C134,-54 134,26 172,38 C166,10 166,-38 172,-66 Z', fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 3 }, guardPanel);
  E('path', { d: 'M172,-66 C210,-54 210,26 172,38 C178,10 178,-38 172,-66 Z', fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 3 }, guardPanel);
  arrow(guardPanel, 130, -14, 72, -14, { color: '#FB7185', width: 4, head: 10 });
  arrow(guardPanel, 214, -14, 272, -14, { color: '#FB7185', width: 4, head: 10 });
  T(guardPanel, 172, 74, 'Water exits → limp cells', { size: 18, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  T(guardPanel, 172, 102, 'Saves water on hot dry days!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(guardPanel, 0, 182, 'Trade-off: closing stomata saves water, but **reduces CO₂ uptake**!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 4. Vascular Bundles: Xylem vs Phloem ('veins')
  const veinCmp = sci11Compare(d.fg,
    { title: 'XYLEM  (IN ↑)', col: SCI11.sky, body: 'Delivers **water & mineral ions** from roots **INTO** the leaf for photosynthesis.' },
    { title: 'PHLOEM  (OUT ↓)', col: SCI11.violet, body: 'Transports dissolved **sucrose AWAY** from the leaf to roots, shoots & storage organs.' },
    { w: 720 });

  // 5. Stomatal Density Maths + Desert Adaptation ('density')
  const densCard = sci11Card(d.fg,
    '**STOMATAL DENSITY WORKED EXAMPLE:**\n• Count **60 stomata** in **2 mm²** → **60 ÷ 2 = 30 stomata per mm²**\n• **Sun leaves:** higher stomatal density for faster CO₂ intake\n• **Desert leaves:** thick cuticle + **sunken stomata** trap humid air (cuts water loss; trade-off: less CO₂)',
    { w: 710, size: 23, tab: 'MATHS & HABITATS', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('top') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('palisade') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('spongy') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('stomata') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('guard') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('veins') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('density') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(bladePanel, at('blade') + 0.06, end('blade') + 0.2, 780, 380);
  d.pop(xsPanel, at('top') + 0.05, end('stomata') + 0.2, 780, 385);
  d.pop(guardPanel, at('guard') + 0.06, end('guard') + 0.2, 780, 385);
  d.pop(veinCmp, at('veins') + 0.06, end('veins') + 0.2, 780, 380);
  d.pop(densCard, at('density') + 0.06, end('density') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('blade') && t <= end('blade') + 0.3) sunA.upd(t);
    if (t >= at('top') && t <= end('stomata') + 0.3) {
      const sTop = t < at('palisade') - 0.05;
      const sPal = t >= at('palisade') - 0.05 && t < at('spongy') - 0.05;
      const sSpo = t >= at('spongy') - 0.05 && t < at('stomata') - 0.05;
      const sSto = t >= at('stomata') - 0.05;
      op(lyCut, sTop ? 1 : 0.45); op(lyUp, sTop ? 1 : 0.45);
      op(lyPal, sPal ? 1 : 0.45);
      op(lySpo, sSpo ? 1 : 0.45);
      op(lyLow, sSto ? 1 : 0.45);
      lblCut.set(sTop ? 1 : 0.35); lblUp.set(sTop ? 1 : 0.35);
      lblPal.set(sPal ? 1 : 0.35);
      lblSpo.set(sSpo ? 1 : 0.35);
      lblLow.set(sSto ? 1 : 0.35);
      op(sunRays, sTop || sPal ? 0.75 + 0.25 * wave(t, 1.3) : 0.25);
      // Animate CO2 dots climbing through stomata & spongy air spaces
      gasDots.forEach(gd => {
        const u = ((t * 0.38) + gd.ph) % 1;
        const seg = Math.min(2, Math.floor(u * 3));
        const f = (u * 3) - seg;
        const a = gd.pts[seg], b = gd.pts[seg + 1];
        attr(gd.el, 'cx', lerp(a[0], b[0], f));
        attr(gd.el, 'cy', lerp(a[1], b[1], f));
        op(gd.el, (sSpo || sSto) ? Math.sin(u * Math.PI) : 0.25);
      });
      if (sTop) setText(xsFoot, 'Waxy cuticle REDUCES evaporation (never "prevents all"!) · Clear upper epidermis');
      else if (sPal) setText(xsFoot, 'Palisade mesophyll: tight vertical columns jammed with chloroplasts!');
      else if (sSpo) setText(xsFoot, 'Spongy mesophyll air spaces allow rapid CO₂ & O₂ diffusion!');
      else setText(xsFoot, 'Stomata mainly on shaded, cooler underside → less water lost!');
    }
    if (t >= at('guard') && t <= end('guard') + 0.3) {
      const pulse = 1 + 0.03 * wave(t, 1.5);
      tr(gOpenL, -172 * (1 - pulse), -14 * (1 - pulse), pulse);
      tr(gOpenR, -172 * (1 - pulse), -14 * (1 - pulse), pulse);
    }
  };
});
