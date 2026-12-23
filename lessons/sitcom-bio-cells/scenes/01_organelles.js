/* Scene 1: Animal, plant & bacterial cells. Bespoke animated Animal vs Plant vs Bacterial Cell Blueprint
   highlighting shared eukaryotic organelles, selectively permeable membrane, mitochondria cristae, ribosomes,
   plant-only CCV (cellulose cell wall, chloroplasts, permanent sap vacuole), prokaryotic bacteria (circular DNA,
   plasmids, murein wall, 70S ribosomes, capsule, flagellum), and the universal trio shared by ALL cells. */
scene('organelles', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Eukaryote intro card
  const cEuk = sci11Card(d.fg,
    '**Organelle:** specialised structure inside a cell with a specific job.\n**Eukaryotes** (animals & plants) house DNA inside a true **membrane-bound nucleus**.',
    { w: 720, size: 27, tab: 'EUKARYOTIC CELLS', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. Bespoke Animal Cell Blueprint panel (shared + memb + mito + ribo)
  const animPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, animPanel);
  const animTitle = T(animPanel, 0, -190, 'ANIMAL CELL — FIVE CORE STRUCTURES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const aCell = animalCell(animPanel, 180, 122, { fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', sw: 5, nx: -52, ny: -15, nr: 40, seed: 9 });
  tr(aCell, -68, 8);
  const aNucLbl = labelLine(animPanel, 155, -95, -90, -10, 'Nucleus (DNA)', { size: 20, fill: '#C4B5FD', line: '#A78BFA', anchor: 'start' });
  const aCytoLbl = labelLine(animPanel, 155, -45, 30, 52, 'Cytoplasm', { size: 20, fill: '#E2E8F0', line: '#94A3B8', anchor: 'start' });
  const aMemLbl = labelLine(animPanel, 155, 12, 110, 16, 'Cell membrane', { size: 20, fill: '#38BDF8', line: '#38BDF8', anchor: 'start' });
  const aMito1 = mitochondrion(animPanel, 80, 36, { glow: true, folds: 5 }); tr(aMito1, 22, -45, 1, -12);
  const aMito2 = mitochondrion(animPanel, 70, 32, { glow: true, folds: 4 }); tr(aMito2, -155, 70, 1, 18);
  const aMitoLbl = labelLine(animPanel, 155, 68, 52, -32, 'Mitochondria', { size: 20, fill: '#FF9466', line: '#FF9466', anchor: 'start' });
  const riboDots = G(animPanel);
  [[-22, 38], [-6, 48], [-16, 62], [-56, 74], [-40, 84], [10, 22]].forEach(([x, y]) => {
    E('circle', { cx: x, cy: y, r: 5.5, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 1.5 }, riboDots);
  });
  const aRiboLbl = labelLine(animPanel, 155, 124, -6, 52, 'Ribosomes', { size: 20, fill: '#FFE45C', line: '#F5B731', anchor: 'start' });
  const aFoot = T(animPanel, 0, 198, '', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Membrane gate animation overlay for 'memb'
  const memBadge = chip(animPanel, 'SELECTIVELY PERMEABLE · CONTROLS ENTRY & EXIT (NOT SUPPORT!)', { size: 17, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(memBadge, 0, 196);

  // Zoomed mitochondrion card for 'mito'
  const mitoCard = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: C.mito, 'stroke-width': 4 }, mitoCard);
  T(mitoCard, 0, -168, 'MITOCHONDRION — AEROBIC RESPIRATION', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bigMito = mitochondrion(mitoCard, 330, 145, { glow: true, folds: 7 }); tr(bigMito, 0, -20);
  const sp1 = spark(mitoCard, 22, { color: '#FFE45C', seed: 1 });
  const sp2 = spark(mitoCard, 20, { color: '#FFE45C', seed: 4 });
  const sp3 = spark(mitoCard, 18, { color: '#56D69B', seed: 7 });
  T(mitoCard, 0, 112, 'Folded **cristae** increase surface area for ATP enzymes', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(mitoCard, 0, 154, 'Glucose + O₂ → **RELEASES energy as ATP** (NEVER "makes" energy!)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 3. Bespoke Plant Cell Blueprint (CCV + plant + chloro)
  const plantPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, plantPanel);
  T(plantPanel, 0, -190, 'PLANT CELL — PLUS THREE EXTRA STRUCTURES (C-C-V)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Rigid cellulose cell wall
  E('rect', { x: -290, y: -145, width: 390, height: 280, rx: 24, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 9 }, plantPanel);
  // Cell membrane inside wall
  E('rect', { x: -277, y: -132, width: 364, height: 254, rx: 16, fill: 'rgba(20,54,70,0.92)', stroke: '#38BDF8', 'stroke-width': 3 }, plantPanel);
  // Permanent sap vacuole (turgid pulse)
  const vac = E('rect', { x: -165, y: -72, width: 215, height: 148, rx: 20, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, plantPanel);
  T(plantPanel, -58, 8, 'Sap Vacuole\n(tonoplast)', { size: 21, weight: 700, anchor: 'middle', fill: '#BAE6FD' });
  // Nucleus pushed to side
  E('circle', { cx: -222, cy: -80, r: 30, fill: 'rgba(167,139,250,0.35)', stroke: '#A78BFA', 'stroke-width': 3 }, plantPanel);
  T(plantPanel, -222, -74, 'DNA', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  // Chloroplasts
  const ch1 = chloroplast(plantPanel, 74, 34); tr(ch1, -222, 18, 1, -10);
  const ch2 = chloroplast(plantPanel, 74, 34); tr(ch2, -216, 80, 1, 8);
  const ch3 = chloroplast(plantPanel, 68, 30); tr(ch3, 28, -100, 1, 5);
  // Turgor pressure arrows (active on 'plant')
  const turgorG = G(plantPanel);
  [[-170, 0, -268, 0], [52, 0, 82, 0], [-58, -76, -58, -124], [-58, 78, -58, 118]].forEach(([x1, y1, x2, y2]) => {
    arrow(turgorG, x1, y1, x2, y2, { color: '#38BDF8', width: 4, head: 12 });
  });
  // Right-side CCV callouts
  const pC1 = chip(plantPanel, 'C · Cellulose cell wall', { size: 20, w: 224, fill: '#451A03', stroke: '#F5B731', sw: 2.5, color: '#FDE68A' }); tr(pC1, 224, -88);
  const pC2 = chip(plantPanel, 'C · Chloroplasts', { size: 20, w: 224, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#BBF7D0' }); tr(pC2, 224, -18);
  const pC3 = chip(plantPanel, 'V · Sap vacuole', { size: 20, w: 224, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#BAE6FD' }); tr(pC3, 224, 52);
  const pNote = T(plantPanel, 0, 186, '', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. Bespoke Bacterial Cell (Prokaryote) Blueprint
  const bactPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, bactPanel);
  T(bactPanel, 0, -190, 'BACTERIAL CELL — PROKARYOTE (ZERO NUCLEUS!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Slime capsule (dashed outer)
  E('rect', { x: -292, y: -110, width: 420, height: 210, rx: 105, fill: 'none', stroke: '#FB7185', 'stroke-width': 3, 'stroke-dasharray': '10 6' }, bactPanel);
  // Murein cell wall
  E('rect', { x: -278, y: -96, width: 392, height: 182, rx: 91, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 7 }, bactPanel);
  // Cell membrane
  E('rect', { x: -266, y: -84, width: 368, height: 158, rx: 79, fill: 'rgba(20,54,70,0.95)', stroke: '#38BDF8', 'stroke-width': 3 }, bactPanel);
  // Circular DNA (free loop in cytoplasm)
  E('path', { d: 'M-185,-10 C-195,-58 -115,-65 -98,-20 C-82,25 -140,62 -178,34 C-208,12 -152,-38 -115,-8 C-90,15 -140,48 -185,-10 Z', fill: 'none', stroke: '#A78BFA', 'stroke-width': 5, 'stroke-linecap': 'round' }, bactPanel);
  T(bactPanel, -142, 6, 'Circular DNA', { size: 19, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  // Plasmids
  const pl1 = E('circle', { cx: 12, cy: -34, r: 20, fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, bactPanel);
  const pl2 = E('circle', { cx: 38, cy: 26, r: 16, fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, bactPanel);
  T(bactPanel, 18, 64, 'Plasmids', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // 70S ribosomes
  [[-45, -40], [-32, 32], [-60, 44], [62, -12], [-220, -18], [-212, 24]].forEach(([x, y]) => {
    E('circle', { cx: x, cy: y, r: 4.5, fill: '#FFE45C' }, bactPanel);
  });
  // Animated flagellum
  const flagPath = E('path', { d: '', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 5, 'stroke-linecap': 'round' }, bactPanel);
  // Callout chips along bottom + top
  const bTags = [
    ['Murein wall', '#F5B731', -215, -138],
    ['Capsule', '#FB7185', -40, -138],
    ['70S ribosomes', '#FFE45C', 135, -138],
    ['Flagellum', '#CBD5E1', 260, -58],
  ];
  bTags.forEach(([txt, col, x, y]) => T(bactPanel, x, y, txt, { size: 20, weight: 800, anchor: 'middle', fill: col }));
  T(bactPanel, 0, 152, 'NO nucleus · NO mitochondria · NO chloroplasts', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(bactPanel, 0, 192, 'Plasmids carry extra genes (antibiotic resistance) · 70S vs 80S ribosomes', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 5. Triple Blueprint Comparison Card ('all3')
  const all3G = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, all3G);
  T(all3G, 0, -172, 'ANIMAL vs PLANT vs BACTERIAL — MASTER TABLE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 3 mini icons across top
  const cols = [
    ['ANIMAL', '#38BDF8', -220, 'Nucleus · Mito\nNo wall · No CCV'],
    ['PLANT', '#56D69B', 0, 'Nucleus · Mito\nCellulose · CCV'],
    ['BACTERIA', '#A78BFA', 220, 'Circular DNA\nMurein · Plasmids'],
  ];
  cols.forEach(([title, col, cx, sub]) => {
    E('rect', { x: cx - 98, y: -140, width: 196, height: 122, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, all3G);
    T(all3G, cx, -104, title, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(all3G, cx, -70, sub, { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });
  });
  // Highlighted shared bar
  E('rect', { x: -315, y: 12, width: 630, height: 84, rx: 14, fill: 'rgba(20,83,45,0.75)', stroke: '#56D69B', 'stroke-width': 3 }, all3G);
  T(all3G, 0, 46, 'PRESENT IN ALL THREE CELL TYPES:', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(all3G, 0, 78, 'Cell membrane  ·  Cytoplasm  ·  Ribosomes', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(all3G, 0, 146, 'Antibiotics hit **murein walls** & **70S ribosomes** — safe for human **80S** cells!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('shared') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('memb') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('mito') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('ribo') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ccv') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('plant') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('chloro') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('bact') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('all3') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(cEuk, at('euk') + 0.06, end('euk') + 0.2, 770, 365);
  d.pop(animPanel, at('shared') + 0.05, end('memb') + 0.2, 780, 385);
  d.pop(mitoCard, at('mito') + 0.06, end('mito') + 0.2, 780, 380);
  // Re-show animal panel briefly on ribo (using a dedicated ribosome highlight card to avoid double-popping same el)
  const riboCard = sci11Card(d.fg,
    '**RIBOSOMES — SITE OF PROTEIN SYNTHESIS**\n• Tiny structures with **NO membrane**\n• Found free in cytoplasm or on **endoplasmic reticulum**\n• Translate **mRNA** instructions to build proteins',
    { w: 700, size: 27, tab: 'PROTEIN BUILDERS', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });
  d.pop(riboCard, at('ribo') + 0.06, end('ribo') + 0.2, 780, 375);
  d.pop(plantPanel, at('ccv') + 0.05, end('chloro') + 0.2, 780, 385);
  d.pop(bactPanel, at('bact') + 0.06, end('bact') + 0.2, 780, 385);
  d.pop(all3G, at('all3') + 0.06, end('all3') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    // Animate animal cell panel
    if (t >= at('shared') && t <= end('memb') + 0.3) {
      aCell.upd(t); aMito1.upd(t); aMito2.upd(t);
      const onMemb = t >= at('memb') - 0.05;
      op(memBadge, onMemb ? 1 : 0);
      setText(aFoot, onMemb ? '' : 'Nucleus (double envelope + DNA) · Cytoplasm (site of reactions)');
      aNucLbl.set(onMemb ? 0.35 : 1);
      aCytoLbl.set(onMemb ? 0.35 : 1);
      aMemLbl.set(1);
      aMitoLbl.set(onMemb ? 0.35 : 0.7);
      aRiboLbl.set(onMemb ? 0.35 : 0.7);
    }
    // Animate zoomed mitochondrion
    if (t >= at('mito') && t <= end('mito') + 0.3) {
      bigMito.upd(t);
      tr(sp1, -195, -80 + Math.sin(t * 3) * 8); sp1.upd(t);
      tr(sp2, 200, -70 + Math.cos(t * 3.2) * 8); sp2.upd(t);
      tr(sp3, 185, 38 + Math.sin(t * 2.7) * 6); sp3.upd(t);
    }
    // Animate plant cell panel across ccv, plant, chloro
    if (t >= at('ccv') && t <= end('chloro') + 0.3) {
      const onPlant = t >= at('plant') - 0.05 && t < at('chloro') - 0.05;
      const onChloro = t >= at('chloro') - 0.05;
      op(turgorG, onPlant ? 0.45 + 0.55 * wave(t, 1.4) : 0);
      const vScale = onPlant ? 1 + 0.03 * wave(t, 1.4) : 1;
      tr(vac, -58 * (1 - vScale), 2 * (1 - vScale), vScale);
      op(pC1, onChloro ? 0.35 : 1);
      op(pC2, onPlant ? 0.35 : 1);
      op(pC3, onChloro ? 0.35 : 1);
      if (onChloro) setText(pNote, 'Chlorophyll + thylakoids = photosynthesis · Underground root cells have ZERO!');
      else if (onPlant) setText(pNote, 'Cellulose wall (freely permeable) resists swelling vacuole → TURGID cell');
      else setText(pNote, 'Plant cells have ALL animal organelles + Cell wall, Chloroplasts, Vacuole');
    }
    // Animate bacterial cell flagellum & plasmids
    if (t >= at('bact') && t <= end('bact') + 0.3) {
      let fd = 'M116,-5 ';
      for (let x = 0; x <= 190; x += 10) {
        const y = -5 + Math.sin(x * 0.055 - t * 9) * (6 + x * 0.14);
        fd += `L${(116 + x).toFixed(1)},${y.toFixed(1)} `;
      }
      attr(flagPath, 'd', fd);
      tr(pl1, 0, Math.sin(t * 2.5) * 3);
      tr(pl2, 0, Math.cos(t * 2.8) * 3);
    }
  };
});
