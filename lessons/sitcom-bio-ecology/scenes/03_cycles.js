/* Scene 3: Carbon, nitrogen & water cycles.
   Bespoke animated visuals:
   1. Energy One-Way vs Matter Recycling comparison card
   2. Animated Carbon Cycle Loop (ONLY Photosynthesis removes CO2 vs 3 return routes + Fossilisation)
   3. SHOWPIECE: Animated Nitrogen Cycle 4-Bacteria Squad Loop (Nitrogen-fixing, Decomposers,
      Nitrifying, Waterlogged Anaerobic Denitrifying villain + Lightning)
   4. Animated Water Cycle Cross-Section (Evaporation + Transpiration -> Condensation -> Precipitation -> Run-off) */
scene('cycles', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Energy vs Matter intro card
  const cMatter = sci11Compare(d.fg,
    { title: 'ENERGY FLOWS ONE WAY', col: SCI11.gold, body: 'Enters as **sunlight**\nLost at every step as **heat**\n**NEVER recycled** — needs constant Sun input!' },
    { title: 'MATTER IS RECYCLED', col: SCI11.emerald, body: 'Atoms of **Carbon**, **Nitrogen**, & **Water** cycle endlessly between biotic & abiotic stores!' },
    { w: 710 });

  // 2. Animated Carbon Cycle Loop (cphoto + creturn)
  const cPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, cPanel);
  T(cPanel, 0, -190, 'THE CARBON CYCLE — ONE REMOVAL, THREE RETURNS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Atmosphere CO2 box
  const cAtm = chip(cPanel, 'CO₂ IN ATMOSPHERE', { size: 22, w: 300, h: 48, fill: '#0C4A6E', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' });
  tr(cAtm, 0, -132);
  // 4 reservoirs
  const cPlant = chip(cPanel, 'Plants & Algae', { size: 20, w: 185, h: 48, fill: '#14532D', stroke: '#56D69B', sw: 3 }); tr(cPlant, -220, 4);
  const cAnim = chip(cPanel, 'Animals', { size: 20, w: 145, h: 48, fill: '#1E3A8A', stroke: '#60A5FA', sw: 3 }); tr(cAnim, 10, 4);
  const cDec = chip(cPanel, 'Decomposers', { size: 20, w: 175, h: 48, fill: '#451A03', stroke: '#F5B731', sw: 3 }); tr(cDec, -110, 128);
  const cFoss = chip(cPanel, 'Fossil Fuels', { size: 20, w: 175, h: 48, fill: '#3B0764', stroke: '#FB7185', sw: 3 }); tr(cFoss, 210, 128);
  // ONE green downward arrow: Photosynthesis
  const arrPhoto = arrow(cPanel, -105, -106, -218, -22, { color: '#56D69B', width: 7, head: 18 });
  const photoTag = chip(cPanel, 'ONLY Photosynthesis ↓', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#BBF7D0' }); tr(photoTag, -226, -74);
  // Feeding arrow
  arrow(cPanel, -124, 4, -66, 4, { color: '#A78BFA', width: 4, head: 11 });
  T(cPanel, -95, -10, 'eating', { size: 15, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });
  // Return arrows (shown on creturn)
  const retG = G(cPanel);
  arrow(retG, 10, -22, 10, -106, { color: '#38BDF8', width: 5, head: 13 });
  T(retG, 62, -62, 'Respiration ↑', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  arrow(retG, -172, -22, -55, -106, { color: '#38BDF8', width: 3.5, head: 11 });
  arrow(retG, -180, 28, -135, 102, { color: '#F5B731', width: 3.5, head: 10 });
  arrow(retG, -20, 28, -75, 102, { color: '#F5B731', width: 3.5, head: 10 });
  arrow(retG, -95, 102, -32, -106, { color: '#F5B731', width: 4.5, head: 12 });
  T(retG, -156, 66, 'Decomp. resp. ↑', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  arrow(retG, -20, 128, 120, 128, { color: '#FB7185', width: 3.5, head: 10 });
  T(retG, 52, 154, 'fossilisation', { size: 15, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });
  arrow(retG, 210, 102, 125, -106, { color: '#FB7185', width: 6, head: 16 });
  T(retG, 232, -14, 'Combustion ↑', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const cFoot = T(cPanel, 0, 198, '', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 3. SHOWPIECE: Animated Nitrogen Cycle 4-Bacteria Squad Loop (nintro..ndenit)
  const nPanel = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, nPanel);
  T(nPanel, 0, -194, 'THE NITROGEN CYCLE — FOUR BACTERIA SQUADS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top N2 cloud
  const nCloud = chip(nPanel, 'AIR: 78% N₂ GAS (unusable by leaves!)', { size: 18.5, w: 400, h: 42, fill: '#1E293B', stroke: '#94A3B8', sw: 3, color: '#F8FAFC' });
  tr(nCloud, 0, -146);
  const zap = bolt(nPanel, 0.34, '#FFE45C'); tr(zap, -252, -144);
  T(nPanel, -252, -104, 'Lightning', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Key molecule nodes around the loop (spaced cleanly with zero overlap!)
  const nPlant = chip(nPanel, 'Plant Proteins', { size: 18, w: 158, h: 42, fill: '#14532D', stroke: '#56D69B', sw: 3 }); tr(nPlant, 148, -14);
  const nNH4 = chip(nPanel, 'Ammonium (NH₄⁺)', { size: 17.5, w: 186, h: 44, fill: '#451A03', stroke: '#F5B731', sw: 3 }); tr(nNH4, -198, 126);
  const nNO3 = chip(nPanel, 'Nitrates (NO₃⁻)', { size: 18, w: 178, h: 44, fill: '#0C4A6E', stroke: '#38BDF8', sw: 3 }); tr(nNO3, 198, 126);

  // Squad 1: Nitrogen-fixing (N2 -> NH4+)
  const sq1 = G(nPanel);
  arrow(sq1, -198, -122, -198, 102, { color: '#56D69B', width: 5, head: 13 });
  E('rect', { x: -336, y: -56, width: 226, height: 80, rx: 12, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3 }, sq1);
  T(sq1, -223, -27, '1. NITROGEN-FIXING', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sq1, -223, -4, 'Rhizobium (nodules) & Azotobacter', { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(sq1, -223, 16, 'N₂ gas → NH₄⁺', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Squad 2: Decomposers (Plant/animal dead matter -> NH4+)
  const sq2 = G(nPanel);
  arrow(sq2, 66, -4, -112, 104, { color: '#F5B731', width: 4.5, head: 13 });
  E('rect', { x: -96, y: -42, width: 172, height: 68, rx: 12, fill: '#451A03', stroke: '#F5B731', 'stroke-width': 3 }, sq2);
  T(sq2, -10, -14, '2. DECOMPOSERS', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sq2, -10, 10, 'Proteins/urea → NH₄⁺', { size: 14, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Squad 3: Nitrifying (NH4+ -> NO2- -> NO3- -> Plants assimilation)
  const sq3 = G(nPanel);
  arrow(sq3, -102, 126, 106, 126, { color: '#38BDF8', width: 5, head: 13 });
  E('rect', { x: -86, y: 86, width: 174, height: 74, rx: 12, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 3 }, sq3);
  T(sq3, 1, 112, '3. NITRIFYING', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sq3, 1, 134, 'NH₄⁺ → NO₂⁻ → NO₃⁻', { size: 14.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(sq3, 1, 152, '(aerated soil)', { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  arrow(sq3, 156, 102, 156, 10, { color: '#56D69B', width: 4.5, head: 12 });
  T(sq3, 122, 62, 'Roots\nabsorb', { size: 13.5, weight: 800, anchor: 'end', fill: '#56D69B', lh: 16, font: FB });

  // Squad 4: Denitrifying villain (NO3- -> N2 in waterlogged anaerobic soil) on clean far-right arc!
  const sq4 = G(nPanel);
  arrow(sq4, 272, 102, 212, -130, { color: '#FF6B6B', width: 5, head: 14, bend: 58 });
  E('rect', { x: 112, y: -112, width: 226, height: 52, rx: 10, fill: '#7F1D1D', stroke: '#FF6B6B', 'stroke-width': 3 }, sq4);
  T(sq4, 225, -88, '4. DENITRIFYING (Villain!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sq4, 225, -68, 'Waterlogged soil: NO₃⁻ → N₂', { size: 14, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const nFoot = T(nPanel, 0, 204, '', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. Animated Water Cycle Cross-Section (water)
  const wPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, wPanel);
  T(wPanel, 0, -178, 'THE WATER CYCLE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wSun = sun(wPanel, 34); tr(wSun, -268, -122);
  // Cloud
  E('ellipse', { cx: 0, cy: -102, rx: 122, ry: 42, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 3 }, wPanel);
  T(wPanel, 0, -96, 'CONDENSATION (Clouds)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Sea + land + tree
  E('rect', { x: -315, y: 78, width: 325, height: 84, rx: 8, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 2.5 }, wPanel);
  T(wPanel, -152, 128, 'SEA / LAKES', { size: 20, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  E('rect', { x: 10, y: 94, width: 305, height: 68, rx: 8, fill: '#452C1E', stroke: '#92400E', 'stroke-width': 2.5 }, wPanel);
  T(wPanel, 162, 136, 'LAND & GROUNDWATER', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  // Tree on land
  E('rect', { x: 205, y: 38, width: 20, height: 58, fill: '#78350F' }, wPanel);
  E('circle', { cx: 215, cy: 18, r: 40, fill: '#15803D', stroke: '#56D69B', 'stroke-width': 3 }, wPanel);
  // Evaporation + Transpiration arrows
  arrow(wPanel, -165, 72, -75, -60, { color: '#38BDF8', width: 5, head: 14 });
  T(wPanel, -196, 12, 'Evaporation', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  arrow(wPanel, 200, -18, 100, -76, { color: '#56D69B', width: 5, head: 14 });
  T(wPanel, 214, -56, 'Transpiration\n(leaves)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 21 });
  // Animated rain drops
  const rainG = G(wPanel);
  const drops = [-45, -10, 25, 60].map((rx, i) => ({
    el: E('line', { x1: rx, y1: -50, x2: rx - 6, y2: -32, stroke: '#7DD3FC', 'stroke-width': 4, 'stroke-linecap': 'round' }, rainG),
    rx, ph: i * 0.25
  }));
  T(wPanel, -4, 10, 'Precipitation', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Run-off arrow
  arrow(wPanel, 125, 102, 16, 102, { color: '#FFE45C', width: 5, head: 13 });
  T(wPanel, 96, 82, 'Run-off & percolation', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(wPanel, 0, 198, 'Deforestation cuts **transpiration** → fewer clouds and lower local rainfall!', { size: 18.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('cphoto') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('creturn') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('nintro') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('nfix') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('ndecomp') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('nnit') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('ndenit') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('water') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.95, mood: 'happy' } } });

  d.pop(cMatter, at('matter') + 0.06, end('matter') + 0.2, 780, 380);
  d.pop(cPanel, at('cphoto') + 0.05, end('creturn') + 0.2, 780, 385);
  d.pop(nPanel, at('nintro') + 0.05, end('ndenit') + 0.2, 780, 385);
  d.pop(wPanel, at('water') + 0.06, end('water') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('cphoto') && t <= end('creturn') + 0.3) {
      const onRet = t >= at('creturn') - 0.05;
      arrPhoto.set(P(t, at('cphoto') + 0.15, 0.5));
      op(retG, onRet ? P(t, at('creturn'), 0.45) : 0.14);
      setText(cFoot, onRet ? 'Returns CO₂: Respiration + Decomposer Respiration + Combustion of fossil fuels!' : 'ONLY photosynthesis removes CO₂ from the atmosphere!');
    }
    if (t >= at('nintro') && t <= end('ndenit') + 0.3) {
      const s1 = t >= at('nfix') - 0.05, s2 = t >= at('ndecomp') - 0.05, s3 = t >= at('nnit') - 0.05, s4 = t >= at('ndenit') - 0.05;
      op(sq1, s1 ? (s2 ? 0.58 : 1) : 0.16);
      op(sq2, s2 ? (s3 ? 0.58 : 1) : 0.16);
      op(sq3, s3 ? (s4 ? 0.58 : 1) : 0.16);
      op(sq4, s4 ? 1 : 0.14);
      op(zap, s1 ? 0.65 + 0.35 * wave(t, 0.8) : 0.2);
      if (s4) setText(nFoot, 'Drain & plough fields to keep soil aerated and slow denitrifying bacteria!');
      else if (s3) setText(nFoot, 'Nitrifying bacteria need O₂: NH₄⁺ → nitrites → nitrates (NO₃⁻)');
      else if (s2) setText(nFoot, 'Decomposers recycle dead proteins & urea → ammonium (ammonification)');
      else if (s1) setText(nFoot, 'Nitrogen-fixing bacteria (Rhizobium in root nodules) + lightning fix N₂');
      else setText(nFoot, 'Plants absorb soil nitrates (NO₃⁻) to build amino acids & proteins');
    }
    if (t >= at('water') && t <= end('water') + 0.4) {
      wSun.upd(t);
      drops.forEach(dr => {
        const p = ((t * 1.1) + dr.ph) % 1;
        const y = lerp(-56, 72, p);
        attr(dr.el, 'y1', y); attr(dr.el, 'y2', y + 18);
        dr.el.style.opacity = Math.sin(p * Math.PI).toFixed(3);
      });
    }
  };
});
