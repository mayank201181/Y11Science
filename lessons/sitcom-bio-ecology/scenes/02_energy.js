/* Scene 2: Food webs, pyramids & the 10% tax.
   Bespoke animated visuals:
   1. Sun + Trophic Level Chain (TL1 -> TL4) + Food Web Trophic Cascade
   2. SHOWPIECE 1: 10% Energy Loss Sankey Funnel (heatWaves + egestion + excretion + uneaten)
      & 5-Level Clover -> Hawk 200,000 -> 20 kJ Cascade
   3. SHOWPIECE 2: Inverted Oak-Tree Pyramid of Numbers vs Upright Biomass vs Always-Upright Energy Pyramid */
scene('energy', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Sun & Trophic Level Chain (sun + chain)
  const chainPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, chainPanel);
  T(chainPanel, 0, -184, 'FOOD CHAINS & TROPHIC LEVELS (TL1 → TL4)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mySun = sun(chainPanel, 30); tr(mySun, -262, -104);
  T(chainPanel, -262, -28, 'SUN\nPrincipal energy', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 20 });
  arrow(chainPanel, -214, -104, -155, -104, { color: '#FFE45C', width: 5, head: 13 });
  const tiers = [
    ['TL1 · Producer', 'Grass (photosynthesis)', '#14532D', '#56D69B', -116],
    ['TL2 · Primary', 'Rabbit (herbivore)', '#0C4A6E', '#38BDF8', -30],
    ['TL3 · Secondary', 'Fox (carnivore)', '#4C1D95', '#A78BFA', 56],
    ['TL4 · Tertiary', 'Eagle (top predator)', '#7C2D12', '#FB7185', 142],
  ];
  const tierGs = tiers.map(([tl, desc, fill, stroke, cy], i) => {
    const tg = G(chainPanel);
    E('rect', { x: -145, y: cy - 30, width: 455, height: 58, rx: 14, fill, stroke, 'stroke-width': 3 }, tg);
    T(tg, -124, cy + 7, tl, { size: 20, weight: 800, fill: '#FFE45C' });
    T(tg, 70, cy + 7, desc, { size: 20, weight: 700, fill: '#FFFFFF', font: FB });
    if (i < 3) arrow(tg, 82, cy + 28, 82, cy + 56, { color: '#FFE45C', width: 4.5, head: 12 });
    return tg;
  });
  T(chainPanel, 0, 204, 'Producers are ALWAYS **TL1** (never TL0) · Arrows = **energy transfer**', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  // 2. Food Web & Trophic Cascade (web)
  const webPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, webPanel);
  T(webPanel, 0, -184, 'FOOD WEB, DECOMPOSERS & TROPHIC CASCADE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wNode = (x, y, txt, fill, stroke) => {
    const c = chip(webPanel, txt, { size: 19, w: 168, h: 46, fill, stroke, sw: 3 }); tr(c, x, y); return c;
  };
  wNode(0, 74, 'Grass (TL1)', '#14532D', '#56D69B');
  wNode(-195, -24, 'Rabbit (TL2)', '#0C4A6E', '#38BDF8');
  wNode(0, -24, 'Vole (TL2)', '#0C4A6E', '#38BDF8');
  wNode(195, -24, 'Caterpillar (TL2)', '#0C4A6E', '#38BDF8');
  wNode(-100, -124, 'Fox (TL3)', '#4C1D95', '#A78BFA');
  wNode(195, -124, 'Thrush (TL3)', '#4C1D95', '#A78BFA');
  arrow(webPanel, -45, 51, -165, 0, { color: '#56D69B', width: 3.5, head: 11 });
  arrow(webPanel, 0, 51, 0, 0, { color: '#56D69B', width: 3.5, head: 11 });
  arrow(webPanel, 45, 51, 165, 0, { color: '#56D69B', width: 3.5, head: 11 });
  arrow(webPanel, -175, -47, -120, -100, { color: '#38BDF8', width: 3.5, head: 11 });
  arrow(webPanel, -18, -47, -75, -100, { color: '#38BDF8', width: 3.5, head: 11 });
  arrow(webPanel, 195, -47, 195, -100, { color: '#38BDF8', width: 3.5, head: 11 });
  const rabCross = cross(webPanel, 24, '#FF6B6B'); tr(rabCross, -195, -24);
  const cascNote = chip(webPanel, 'No rabbits → Grass taller ↑ · Foxes eat more voles ↓', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FEF2F2' });
  tr(cascNote, 0, 144);
  T(webPanel, 0, 198, '**Decomposers** (bacteria, fungi) recycle minerals from dead matter — NEVER producers!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', boldFill: '#56D69B', font: FB });

  // 3. SHOWPIECE 1: 10% Energy Loss Sankey Funnel (losses + short)
  const sankey = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, sankey);
  T(sankey, 0, -190, 'WHY ~90% OF ENERGY IS LOST AT EVERY LEVEL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 100% Input bar on left
  E('rect', { x: -315, y: -120, width: 150, height: 220, rx: 12, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 3.5 }, sankey);
  T(sankey, -240, -18, '100%\nEnergy In', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 30 });
  // Slim 10% stream going straight across to next trophic level!
  E('path', { d: 'M-165,-112 L135,-112 L135,-76 L-165,-76 Z', fill: 'rgba(86,214,155,0.35)', stroke: '#56D69B', 'stroke-width': 3 }, sankey);
  const passBox = chip(sankey, '~10% NEXT LEVEL', { size: 20, w: 205, h: 48, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(passBox, 224, -94);
  const flowSpk = spark(sankey, 14, { color: '#56D69B', seed: 3 });
  // 4 orange/red 90% loss branches curving down/right
  const losses = [
    [-46, -24, 'Respiration & movement (HEAT)', '#FF8A3D'],
    [16, 26, 'Egestion (undigested faeces)', '#FB7185'],
    [54, 76, 'Excretion (urea in urine)', '#F06A8A'],
    [82, 126, 'Uneaten parts (bones, roots)', '#A78BFA'],
  ];
  losses.forEach(([y0, y1, lbl, col]) => {
    E('path', { d: `M-165,${y0} C-80,${y0} -50,${y1} 20,${y1}`, fill: 'none', stroke: col, 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0.85 }, sankey);
    E('rect', { x: 24, y: y1 - 19, width: 298, height: 38, rx: 9, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5 }, sankey);
    T(sankey, 173, y1 + 6, lbl, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });
  const hw = heatWaves(sankey, { n: 3, h: 36, spacing: 16, color: '#FF8A3D', width: 3.5 });
  tr(hw, -72, -16);
  const shortBar = chip(sankey, 'Heat cannot be recycled → Food chains stay short (3–5 links)!', { size: 18.5, fill: '#7C2D12', stroke: '#FF8A3D', sw: 2.5, color: '#FEF3C7' });
  tr(shortBar, 0, 190);

  // 4. % Transfer Formula & 5-Level 200,000 -> 20 kJ Calculation (tax + chainmath)
  const mathPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, mathPanel);
  T(mathPanel, 0, -190, 'THE 10% ENERGY TAX — STEP BY STEP', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top formula box
  E('rect', { x: -322, y: -158, width: 644, height: 84, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, mathPanel);
  T(mathPanel, 0, -124, '% transfer = (Energy at NEXT level ÷ Energy at PREVIOUS level) × 100', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(mathPanel, 0, -92, 'Example: (9,000 kJ ÷ 90,000 kJ) × 100 = **10%**  (Received ÷ Available)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  // 5-level cascade for chainmath
  const steps = [
    ['TL1', 'Clover', '200,000 kJ', '#14532D', '#56D69B', -266],
    ['TL2', 'Aphid', '20,000 kJ', '#0C4A6E', '#38BDF8', -133],
    ['TL3', 'Ladybird', '2,000 kJ', '#1E3A8A', '#60A5FA', 0],
    ['TL4', 'Sparrow', '200 kJ', '#4C1D95', '#A78BFA', 133],
    ['TL5', 'Hawk', '20 kJ', '#7C2D12', '#FB7185', 266],
  ];
  const stepGs = steps.map(([tl, org, val, fill, stroke, cx], i) => {
    const sg = G(mathPanel);
    E('rect', { x: cx - 56, y: -36, width: 112, height: 126, rx: 12, fill, stroke, 'stroke-width': 3 }, sg);
    T(sg, cx, -8, tl, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(sg, cx, 24, org, { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(sg, cx, 64, val, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    if (i < 4) {
      arrow(sg, cx + 56, 26, cx + 77, 26, { color: '#FFE45C', width: 3.5, head: 10 });
      T(sg, cx + 66, -12, '×0.1', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    }
    return sg;
  });
  const trapBadge = chip(mathPanel, '✗ TRAP: 200,000 × 0.1 = 20,000 (once!)   ✓ 4 arrows = 20 kJ', { size: 16.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(trapBadge, 0, 152);

  // 5. SHOWPIECE 2: Triple Ecological Pyramid Comparison (numbio + biomass + pyre)
  const pyrPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, pyrPanel);
  T(pyrPanel, 0, -190, 'THREE ECOLOGICAL PYRAMIDS COMPARED', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Col 1: Inverted Oak-Tree Pyramid of Numbers
  const colNum = G(pyrPanel);
  E('rect', { x: -332, y: -156, width: 212, height: 312, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#FB7185', 'stroke-width': 2.5 }, colNum);
  T(colNum, -226, -126, 'NUMBERS', { size: 20, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(colNum, -226, -100, '(Can be inverted!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // 20 birds (top)
  E('rect', { x: -264, y: -64, width: 76, height: 42, rx: 6, fill: '#4C1D95', stroke: '#A78BFA', 'stroke-width': 2 }, colNum);
  T(colNum, -226, -37, '20 Birds', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // 1,000 caterpillars (huge wide middle!)
  E('rect', { x: -316, y: -14, width: 180, height: 48, rx: 6, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 2.5 }, colNum);
  T(colNum, -226, 16, '1,000 Caterpillars', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // 1 Oak tree (tiny narrow base!)
  E('rect', { x: -246, y: 42, width: 40, height: 48, rx: 6, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 2.5 }, colNum);
  T(colNum, -226, 118, '1 Giant Oak Tree', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(colNum, -226, 142, 'Ignores organism size', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Col 2: Upright Pyramid of Biomass (Dry Mass)
  const colBio = G(pyrPanel);
  E('rect', { x: -106, y: -156, width: 212, height: 312, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#38BDF8', 'stroke-width': 2.5 }, colBio);
  T(colBio, 0, -126, 'BIOMASS', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(colBio, 0, -100, '(Dry mass · water out)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('rect', { x: -34, y: -64, width: 68, height: 42, rx: 6, fill: '#4C1D95', stroke: '#A78BFA', 'stroke-width': 2 }, colBio);
  T(colBio, 0, -37, 'Birds', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -62, y: -14, width: 124, height: 48, rx: 6, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 2.5 }, colBio);
  T(colBio, 0, 16, 'Caterpillars', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -92, y: 42, width: 184, height: 48, rx: 6, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 2.5 }, colBio);
  T(colBio, 0, 72, '1 Giant Oak Tree', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(colBio, 0, 118, 'Can invert in oceans:', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(colBio, 0, 140, 'fast phytoplankton turnover', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Col 3: ALWAYS Upright Pyramid of Energy
  const colEng = G(pyrPanel);
  E('rect', { x: 120, y: -156, width: 212, height: 312, rx: 14, fill: 'rgba(245,183,49,0.08)', stroke: '#FFE45C', 'stroke-width': 3 }, colEng);
  T(colEng, 226, -126, 'ENERGY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(colEng, 226, -100, '(kJ/m²/yr · ALWAYS!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const eBars = [
    [226, -68, 62, '10 kJ', '#7C2D12', '#FB7185'],
    [226, -24, 102, '100 kJ', '#4C1D95', '#A78BFA'],
    [226, 20, 142, '1,000 kJ', '#0C4A6E', '#38BDF8'],
    [226, 64, 184, '10,000 kJ', '#14532D', '#56D69B'],
  ];
  eBars.forEach(([cx, y, w, lbl, fill, stroke]) => {
    E('rect', { x: cx - w / 2, y, width: w, height: 36, rx: 5, fill, stroke, 'stroke-width': 2 }, colEng);
    T(colEng, cx, y + 24, lbl, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  T(colEng, 226, 124, 'ALWAYS true pyramid', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(colEng, 226, 144, 'Energy only decreases!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  const pyrFoot = T(pyrPanel, 0, 198, '', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('chain') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('web') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('losses') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.95, mood: 'annoyed' } } })
    .shot(at('short') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('tax') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('chainmath') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('numbio') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('biomass') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('pyre') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.95, mood: 'smug' } } });

  d.pop(chainPanel, at('sun') + 0.05, end('chain') + 0.2, 780, 385);
  d.pop(webPanel, at('web') + 0.06, end('web') + 0.2, 780, 385);
  d.pop(sankey, at('losses') + 0.05, end('short') + 0.2, 780, 385);
  d.pop(mathPanel, at('tax') + 0.05, end('chainmath') + 0.2, 780, 385);
  d.pop(pyrPanel, at('numbio') + 0.05, end('pyre') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('sun') && t <= end('chain') + 0.3) {
      mySun.upd(t);
      tierGs.forEach((tg, i) => op(tg, i === 0 ? 1 : P(t, at('chain') + (i - 1) * 0.5, 0.35, pop)));
    }
    if (t >= at('web') && t <= end('web') + 0.3) {
      op(rabCross, P(t, mid('web', 0.45), 0.3, pop));
      op(cascNote, P(t, mid('web', 0.55), 0.35, pop));
    }
    if (t >= at('losses') && t <= end('short') + 0.3) {
      hw.upd(t);
      const p = (t * 0.75) % 1;
      tr(flowSpk, lerp(-145, 118, p), -94); flowSpk.upd(t);
      op(shortBar, P(t, at('short') + 0.1, 0.4, pop));
    }
    if (t >= at('tax') && t <= end('chainmath') + 0.3) {
      stepGs.forEach((sg, i) => op(sg, P(t, at('chainmath') + i * 0.4, 0.35, pop)));
      op(trapBadge, P(t, mid('chainmath', 0.55), 0.35, pop));
    }
    if (t >= at('numbio') && t <= end('pyre') + 0.4) {
      const onBio = t >= at('biomass') - 0.05 && t < at('pyre') - 0.05;
      const onEng = t >= at('pyre') - 0.05;
      op(colNum, onBio || onEng ? 0.5 : 1);
      op(colBio, onBio ? 1 : (onEng ? 0.55 : 0.22));
      op(colEng, onEng ? 1 : 0.22);
      if (onEng) setText(pyrFoot, 'Energy pyramid is ALWAYS upright — energy is lost at every trophic level!');
      else if (onBio) setText(pyrFoot, 'Biomass = dry mass (water removed) · Marine phytoplankton can invert snapshots');
      else setText(pyrFoot, 'Pyramid of numbers ignores size: 1 oak tree supports 1,000 caterpillars!');
    }
  };
});
