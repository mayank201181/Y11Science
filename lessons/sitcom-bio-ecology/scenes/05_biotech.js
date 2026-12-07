/* Scene 5: Sustainability, farming & GM biotech.
   Bespoke animated visuals:
   1. Sustainable Fishing, Forestry & Recycling dashboard
   2. Glasshouse Limiting Factors + Chemical Pesticides vs Biological Control compare
   3. Fish Farming 6-Pillar Blueprint (INTRAspecific size sorting vs INTERspecific overhead nets)
   4. Animated Yoghurt Temp Sequence (85-90°C -> 45°C) & Industrial Fermenter with Cooling Jacket
   5. SHOWPIECE: Animated GM Human Insulin Recombinant Plasmid Splicer + GM Crops Compare */
scene('biotech', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Sustainable Resource Use card (sustain)
  const cSust = sci11Card(d.fg,
    '**SUSTAINABLE DEVELOPMENT:** Meet today\'s needs without compromising future generations!\n• **Fishing:** Catch quotas, **larger mesh sizes** (young fish breed), closed seasons\n• **Forestry:** Replanting & selective cutting (protects habitats & soil)\n• **Recycling:** Paper, metals & glass save limited ores & extraction energy',
    { w: 720, size: 22.5, tab: 'SUSTAINABILITY', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#FFE45C' });

  // 2. Glasshouses & Limiting Factors card (glass)
  const cGlass = sci11Card(d.fg,
    '**GLASSHOUSES & POLYTHENE TUNNELS — BOOST CROP YIELD**\n• **Heaters:** Raise temperature toward enzyme optimum (more kinetic energy)\n• **Paraffin burners:** Double win — add heat AND **CO₂** above **0.04%** air limit!\n• **Artificial lights & NPK fertilisers:** NO₃⁻ (amino acids/proteins), Mg²⁺ (chlorophyll)',
    { w: 720, size: 22.5, tab: 'LIMITING FACTORS', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // 3. Pest Control compare (pest)
  const cPest = sci11Compare(d.fg,
    { title: 'CHEMICAL PESTICIDES', col: SCI11.bad, body: '✓ Fast & eradicates outbreaks\n✗ **Non-specific** (kills bees)\n✗ **Bioaccumulates** up chains\n✗ Pests evolve **resistance**' },
    { title: 'BIOLOGICAL CONTROL', col: SCI11.good, body: 'e.g. **Ladybirds** eating aphids\n✓ **Species-specific** & self-sustaining\n✓ Zero toxic residue / bioaccumulation\n✗ Slower, reduces rather than 100% wipeout' },
    { w: 730 });

  // 4. Fish Farming 6-Pillar Blueprint (fish)
  const fishPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, fishPanel);
  T(fishPanel, 0, -184, 'COMMERCIAL FISH FARMING — SIX PILLARS (5.9B)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Big highlighted INTRAspecific vs INTERspecific row on top
  E('rect', { x: -324, y: -152, width: 312, height: 112, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, fishPanel);
  T(fishPanel, -168, -118, 'INTRAspecific Predation', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fishPanel, -168, -88, 'Same species eating smaller fish\n→ **Sort cages by fish size!**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 24 });
  E('rect', { x: 12, y: -152, width: 312, height: 112, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 3 }, fishPanel);
  T(fishPanel, 168, -118, 'INTERspecific Predation', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fishPanel, 168, -88, 'Other species (birds & seals)\n→ **Overhead anti-predator nets!**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 24 });
  // Remaining 4 pillars below in a 2x2 grid
  const fRows = [
    ['Water Quality (O₂)', 'Paddlewheel aeration keeps dissolved O₂ high', '#2DD4BF', -168, 22],
    ['Disease Control', 'Antibiotics in feed or cleaner wrasse (sea lice)', '#FB7185', 168, 22],
    ['Waste Removal', 'Filter/tidal currents flush toxic NH₃ & faeces', '#F5B731', -168, 128],
    ['Feed & Selective Breeding', 'Small frequent high-protein meals + best stock', '#56D69B', 168, 128],
  ];
  fRows.forEach(([hd, desc, col, cx, cy]) => {
    E('rect', { x: cx - 156, y: cy - 42, width: 312, height: 84, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5 }, fishPanel);
    T(fishPanel, cx, cy - 12, hd, { size: 18.5, weight: 800, anchor: 'middle', fill: col });
    T(fishPanel, cx, cy + 18, desc, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  // 5. Yeast, Yoghurt & Animated Industrial Fermenter (yeast + yoghurt + ferm)
  const fermPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, fermPanel);
  T(fermPanel, 0, -190, 'BIOTECHNOLOGY — YEAST, YOGHURT & FERMENTERS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left side: Animated Industrial Fermenter Cross-Section
  // Blue water cooling jacket around tank
  E('rect', { x: -310, y: -124, width: 220, height: 246, rx: 32, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 4 }, fermPanel);
  // Inner stainless steel fermentation tank
  E('rect', { x: -290, y: -108, width: 180, height: 214, rx: 22, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 3 }, fermPanel);
  // Broth inside
  E('rect', { x: -284, y: -42, width: 168, height: 142, rx: 16, fill: 'rgba(245,183,49,0.28)' }, fermPanel);
  // Rotating stirrer shaft + paddles
  E('line', { x1: -200, y1: -146, x2: -200, y2: 70, stroke: '#E2E8F0', 'stroke-width': 5 }, fermPanel);
  const pad1 = E('rect', { x: -252, y: -10, width: 104, height: 12, rx: 5, fill: '#FFE45C' }, fermPanel);
  const pad2 = E('rect', { x: -252, y: 42, width: 104, height: 12, rx: 5, fill: '#FFE45C' }, fermPanel);
  // Rising sterile air bubbles
  const fBub = bubbles(fermPanel, -274, -36, 148, 128, { n: 10, r: 5.5, speed: 0.45, color: '#BAE6FD', seed: 17 });
  T(fermPanel, -200, 152, 'WATER COOLING JACKET\nRemoves respiration heat!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 20 });
  // Right side: 3 staged info boxes (yeast, yoghurt, fermenter)
  const bYeast = G(fermPanel);
  E('rect', { x: -64, y: -140, width: 388, height: 94, rx: 12, fill: 'rgba(139,92,246,0.18)', stroke: '#A78BFA', 'stroke-width': 2.5 }, bYeast);
  T(bYeast, 130, -110, 'YEAST & WASHING POWDERS', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(bYeast, 130, -82, 'Glucose → **Ethanol + CO₂** (bread rises, brewing)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bYeast, 130, -58, 'Bio washing powders: proteases, lipases, amylases', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const bYog = G(fermPanel);
  E('rect', { x: -64, y: -32, width: 388, height: 102, rx: 12, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, bYog);
  T(bYog, 130, -4, 'YOGHURT (Lactobacillus)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bYog, 130, 24, '1. Pasteurise **85–90 °C** → 2. Cool to **~45 °C**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bYog, 130, 50, '3. **Lactose → Lactic acid** (low pH thickens milk!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  const bFerm = G(fermPanel);
  E('rect', { x: -64, y: 84, width: 388, height: 94, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, bFerm);
  T(bFerm, 130, 112, 'INDUSTRIAL FERMENTER CONTROLS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(bFerm, 130, 140, 'Sterile air + paddles + pH probes + **cooling jacket**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bFerm, 130, 164, 'Stops microbial enzymes from **denaturing**!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 6. SHOWPIECE: Animated GM Insulin Plasmid Splicer (gmins + gmlig)
  const gmPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gmPanel);
  T(gmPanel, 0, -190, 'GENETIC MODIFICATION — HUMAN INSULIN IN E. COLI', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Step 1 (left): Human DNA + Circular Bacterial Plasmid cut by SAME Restriction Enzyme
  const gmCut = G(gmPanel);
  E('rect', { x: -326, y: -154, width: 310, height: 264, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#FB7185', 'stroke-width': 2.5 }, gmCut);
  T(gmCut, -171, -124, '1. CUT (Restriction Enzyme)', { size: 18, weight: 800, anchor: 'middle', fill: '#FB7185' });
  // Human insulin gene bar
  E('rect', { x: -275, y: -96, width: 208, height: 26, rx: 8, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 2.5 }, gmCut);
  E('rect', { x: -216, y: -96, width: 90, height: 26, rx: 4, fill: '#F5B731', stroke: '#FFE45C', 'stroke-width': 2 }, gmCut);
  T(gmCut, -171, -78, 'Insulin gene', { size: 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Open circular plasmid ring (gap at top facing insulin gene, center at y=-8, bottom at y=+28)
  E('path', { d: 'M-147,-34 A36,36 0 1,1 -195,-34', fill: 'none', stroke: '#56D69B', 'stroke-width': 9, 'stroke-linecap': 'round' }, gmCut);
  T(gmCut, -171, -10, 'Plasmid\n(open)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 16 });
  T(gmCut, -171, 68, 'Use **SAME** restriction enzyme →\ncomplementary **sticky ends**!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 20 });

  // Step 2 (right): DNA Ligase seals recombinant plasmid -> E. coli fermenter
  const gmJoin = G(gmPanel);
  arrow(gmJoin, -14, -22, 14, -22, { color: '#FFE45C', width: 5, head: 13 });
  E('rect', { x: 16, y: -154, width: 310, height: 264, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#56D69B', 'stroke-width': 2.5 }, gmJoin);
  T(gmJoin, 171, -124, '2. JOIN (DNA Ligase) & GROW', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Recombinant plasmid inside E. coli capsule
  E('rect', { x: 46, y: -96, width: 250, height: 118, rx: 59, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, gmJoin);
  // Sealed plasmid with gold insulin insert!
  const recPlas = G(gmJoin); tr(recPlas, 171, -37);
  E('circle', { r: 36, fill: 'none', stroke: '#56D69B', 'stroke-width': 8 }, recPlas);
  E('path', { d: 'M-24,-27 A36,36 0 0,1 24,-27', fill: 'none', stroke: '#F5B731', 'stroke-width': 10, 'stroke-linecap': 'round' }, recPlas);
  T(gmJoin, 171, -31, 'E. coli', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gmJoin, 171, 56, '**DNA ligase** seals **recombinant plasmid**', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#56D69B', font: FB });
  T(gmJoin, 171, 86, 'Fermenters → pure **Human Insulin**!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // Transgenic mammalian cloning hook bar along bottom
  const cloneBar = chip(gmPanel, 'Transgenic cloning: Enucleated egg + diploid nucleus + electric shock → surrogate!', { size: 14.5, fill: '#3B0764', stroke: '#C084FC', sw: 2.5, color: '#F3E8FF' });
  tr(cloneBar, 0, 174);

  // 7. GM Crops Benefits vs Concerns compare (gmcrop)
  const cGmCrop = sci11Compare(d.fg,
    { title: 'GM CROP BENEFITS', col: SCI11.good, body: '• **Higher yield** & drought tolerance\n• **Bt toxin** pest resistance (less spraying)\n• **Golden rice** (beta-carotene vitamin A)\n• Herbicide resistance' },
    { title: 'GM CROP CONCERNS', col: SCI11.bad, body: '• Reduced **biodiversity**\n• Gene escape → **superweeds**\n• Harm to non-target insects\n• Unknown long-term & ethical concerns' },
    { w: 730 });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('glass') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('pest') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('fish') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('yeast') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('yoghurt') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('ferm') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('gmins') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('gmlig') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('gmcrop') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(cSust, at('sustain') + 0.06, end('sustain') + 0.2, 780, 380);
  d.pop(cGlass, at('glass') + 0.06, end('glass') + 0.2, 780, 380);
  d.pop(cPest, at('pest') + 0.06, end('pest') + 0.2, 780, 380);
  d.pop(fishPanel, at('fish') + 0.06, end('fish') + 0.2, 780, 385);
  d.pop(fermPanel, at('yeast') + 0.05, end('ferm') + 0.2, 780, 385);
  d.pop(gmPanel, at('gmins') + 0.05, end('gmlig') + 0.2, 780, 385);
  d.pop(cGmCrop, at('gmcrop') + 0.06, end('gmcrop') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('yeast') && t <= end('ferm') + 0.3) {
      fBub.upd(t);
      const pw = 24 + Math.abs(Math.cos(t * 4.5)) * 80;
      attr(pad1, 'x', -200 - pw / 2); attr(pad1, 'width', pw);
      attr(pad2, 'x', -200 - pw / 2); attr(pad2, 'width', pw);
      const onYog = t >= at('yoghurt') - 0.05 && t < at('ferm') - 0.05;
      const onFerm = t >= at('ferm') - 0.05;
      op(bYeast, onYog || onFerm ? 0.45 : 1);
      op(bYog, onYog ? 1 : (onFerm ? 0.45 : 0.22));
      op(bFerm, onFerm ? 1 : 0.22);
    }
    if (t >= at('gmins') && t <= end('gmlig') + 0.3) {
      const onJoin = t >= at('gmlig') - 0.05;
      op(gmJoin, onJoin ? P(t, at('gmlig'), 0.4) : 0.16);
      op(cloneBar, P(t, mid('gmlig', 0.45), 0.35, pop));
      if (onJoin) tr(recPlas, 171, -37, 1, (t * 24) % 360);
    }
  };
});
