/* Scene 3: Organisation & variety of life. Bespoke animated Cell -> Tissue -> Organ -> Organ System ->
   Organism Ladder (O-C-T-O-OS-O), Tissue vs Organ comparator, MRS C GREN 8-badge grid, Eukaryote kingdoms
   (Plants/Animals), Saprotrophic Fungi (Mucor hyphae & extracellular enzymes), Protoctists, and
   Prokaryotic Bacteria vs Non-Living Viruses classifier board. */
scene('organisation', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Bespoke 6-rung Organisation Ladder (O-C-T-O-OS-O)
  const gLadder = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gLadder);
  T(gLadder, 0, -190, 'LEVELS OF ORGANISATION — O-C-T-O-OS-O', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const RUNGS = [
    ['1. ORGANELLE', 'Mitochondrion / chloroplast', '#38BDF8'],
    ['2. CELL', 'Muscle cell / palisade cell', '#2DD4BF'],
    ['3. TISSUE', 'Similar cells (muscle, xylem)', '#56D69B'],
    ['4. ORGAN', '2+ different tissues (heart, leaf)', '#FFE45C'],
    ['5. ORGAN SYSTEM', 'Circulatory / shoot system', '#FB923C'],
    ['6. ORGANISM', 'Complete human / rose plant', '#F06A8A'],
  ];
  const rungEls = RUNGS.map(([name, ex, col], i) => {
    const r = G(gLadder);
    const y = 160 - i * 62;
    const xL = -325 + i * 38;
    E('rect', { x: xL, y: y - 22, width: 460, height: 48, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, xL + 14, y + 8, name, { size: 17, weight: 800, fill: col });
    T(r, xL + 186, y + 7, ex, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  // 2. Tissue vs Organ comparison
  const cTissOrg = sci11Compare(d.fg, {
    title: 'TISSUE (SIMILAR CELLS)',
    body: 'Group of **similar cells** working together on one job.\n\nExamples: **muscle tissue**, **xylem tissue**, **mesophyll tissue**.',
    col: SCI11.sky,
  }, {
    title: 'ORGAN (2+ TISSUES)',
    body: '**Two or more different tissues** working together.\n\nExamples: **Heart** (muscle + epithelial + connective) or a **Leaf** (epidermis + mesophyll + xylem + phloem)!',
    col: SCI11.emerald,
  }, { w: 720 });

  // 3. Plant & Human Chain Card ('sys')
  const cSys = sci11Card(d.fg,
    '**PLANT CHAIN:** leaf cell → mesophyll tissue → **leaf (organ)** → **shoot system** → **plant**\n**HUMAN CHAIN:** muscle cell → muscle tissue → **heart (organ)** → **circulatory system** → **human**',
    { w: 720, size: 24, tab: 'SYSTEMS → ORGANISM', tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  // 4. MRS C GREN 8-badge grid
  const gMrs = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gMrs);
  T(gMrs, 0, -180, '8 LIFE PROCESSES — EDEXCEL MRS C GREN', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const MRS = [
    ['M', 'Movement', 'Change position / place', '#38BDF8'],
    ['R', 'Respiration', 'Release ATP in cells', '#56D69B'],
    ['S', 'Sensitivity', 'Detect & respond to stimuli', '#A78BFA'],
    ['C', 'Control ★', 'Homeostasis (steady internal)', '#FFE45C'],
    ['G', 'Growth', 'Increase size & dry mass', '#2DD4BF'],
    ['R', 'Reproduction', 'Produce offspring', '#FB7185'],
    ['E', 'Excretion ★', 'Toxic waste (CO₂, urea; NOT faeces!)', '#FB923C'],
    ['N', 'Nutrition', 'Take in / make nutrients', '#34D399'],
  ];
  const mrsEls = MRS.map(([ltr, name, desc, col], i) => {
    const colIdx = i % 2, rowIdx = Math.floor(i / 2);
    const x = colIdx === 0 ? -172 : 172;
    const y = -114 + rowIdx * 84;
    const rg = G(gMrs); tr(rg, x, y);
    E('rect', { x: -162, y: -32, width: 324, height: 68, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('circle', { cx: -128, cy: 2, r: 21, fill: col }, rg);
    T(rg, -128, 10, ltr, { size: 24, weight: 800, anchor: 'middle', fill: '#0C1826' });
    T(rg, -96, -4, name, { size: 20, weight: 800, fill: col });
    T(rg, -96, 22, desc, { size: 15, weight: 700, fill: '#E2E8F0', font: FB });
    return rg;
  });

  // 5. Plants vs Animals eukaryote card
  const cEuk4 = sci11Compare(d.fg, {
    title: 'PLANTS (EUKARYOTE)',
    body: '• Multicellular · **Chloroplasts**\n• **Cellulose** cell walls\n• Store **starch** or sucrose\n• Examples: **maize**, **pea**',
    col: SCI11.emerald,
  }, {
    title: 'ANIMALS (EUKARYOTE)',
    body: '• Multicellular · **No cell walls**\n• Nervous coordination\n• Store **glycogen**\n• Examples: **humans**, **mosquito**',
    col: SCI11.sky,
  }, { w: 720 });

  // 6. Bespoke Saprotrophic Fungi (Mucor) diagram
  const gFungi = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gFungi);
  T(gFungi, 0, -180, 'FUNGI — MUCOR HYPHAE & SAPROTROPHIC NUTRITION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Bread slice base
  E('rect', { x: -290, y: 12, width: 580, height: 68, rx: 14, fill: '#78350F', stroke: '#D97706', 'stroke-width': 4 }, gFungi);
  T(gFungi, 0, 54, 'DEAD ORGANIC MATTER (e.g. BREAD)', { size: 20, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  // Multinucleate hyphae threads arching across bread
  E('path', { d: 'M-220,12 Q-175,-90 -80,-55 Q20,-20 95,-95 Q160,-130 225,12', fill: 'none', stroke: '#DDD6FE', 'stroke-width': 16, 'stroke-linecap': 'round' }, gFungi);
  E('path', { d: 'M-220,12 Q-175,-90 -80,-55 Q20,-20 95,-95 Q160,-130 225,12', fill: 'none', stroke: '#A78BFA', 'stroke-width': 9, 'stroke-linecap': 'round' }, gFungi);
  [[-168, -50], [-102, -58], [-10, -40], [72, -80], [150, -88]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 6, fill: '#FFE45C' }, gFungi));
  // Secreted enzyme dots falling + soluble arrows rising
  const enzDots = [-120, -40, 45, 130].map(x => E('circle', { cx: x, cy: -18, r: 6, fill: '#FB7185' }, gFungi));
  T(gFungi, -170, -124, 'Hyphae / Mycelium (chitin wall)', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(gFungi, 180, -124, 'Secrete enzymes → Absorb soluble!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gFungi, 0, 126, '• **Chitin** wall (NOT cellulose!) · **Zero chloroplasts** · Single-celled **yeast** too', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gFungi, 0, 166, '• Store **GLYCOGEN** (NOT starch!) · **Extracellular digestion** — never say "eats"!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 7. Protoctists card
  const cProto = sci11Card(d.fg,
    '**PROTOCTISTS (Mostly Single-Celled Eukaryotes):**\n• **Amoeba:** pond water, animal-like\n• **Chlorella:** contains chloroplasts, plant-like\n• **Plasmodium:** pathogenic protoctist causing **malaria**',
    { w: 710, size: 27, tab: 'PROTOCTISTS', tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  // 8. Bacteria vs Non-Living Viruses panel
  const gProkVir = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#FB7185', 'stroke-width': 4 }, gProkVir);
  T(gProkVir, 0, -180, 'LIVING BACTERIA vs NON-LIVING VIRUSES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: Bacteria
  E('rect', { x: -330, y: -145, width: 315, height: 280, rx: 16, fill: 'rgba(139,92,246,0.12)', stroke: '#A78BFA', 'stroke-width': 3 }, gProkVir);
  T(gProkVir, -172, -110, 'PROKARYOTES (LIVING)', { size: 20, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('rect', { x: -245, y: -85, width: 62, height: 26, rx: 13, fill: '#A78BFA', stroke: '#F5B731', 'stroke-width': 3 }, gProkVir);
  E('circle', { cx: -115, cy: -72, r: 16, fill: '#A78BFA', stroke: '#F5B731', 'stroke-width': 3 }, gProkVir);
  T(gProkVir, -172, -24, '• **Lactobacillus bulgaricus** (rod)\n   ferments milk → yoghurt', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
  T(gProkVir, -172, 42, '• **Pneumococcus** (sphere)\n   causes pneumonia', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
  T(gProkVir, -172, 108, '✓ Antibiotics hit walls & 70S!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // Right box: Viruses
  E('rect', { x: 15, y: -145, width: 315, height: 280, rx: 16, fill: 'rgba(244,63,94,0.12)', stroke: '#FB7185', 'stroke-width': 3 }, gProkVir);
  T(gProkVir, 172, -110, 'VIRUSES (NON-LIVING!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  // Geometric capsid hexagon + inner RNA squiggle
  E('polygon', { points: '172,-96 196,-82 196,-54 172,-40 148,-54 148,-82', fill: 'rgba(244,63,94,0.35)', stroke: '#FB7185', 'stroke-width': 3.5 }, gProkVir);
  E('path', { d: 'M160,-74 Q172,-60 184,-74', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, gProkVir);
  T(gProkVir, 172, -12, '• NO cell structure (no wall/ribos)', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(gProkVir, 172, 22, '• **Protein capsid** + DNA or RNA', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gProkVir, 172, 56, '• **TMV**, **Influenza**, **HIV** (parasitic)', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FDA4AF', font: FB });
  T(gProkVir, 172, 108, '✗ Antibiotics have ZERO effect!', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(gProkVir, 0, 176, 'Antibiotics hit bacterial walls & 70S ribosomes — viruses own NEITHER!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tissorg') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('sys') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mrs') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('euk4') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('fungi') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('proto') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('prokvir') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(gLadder, at('ladder') + 0.05, end('ladder') + 0.2, 780, 385);
  d.pop(cTissOrg, at('tissorg') + 0.06, end('tissorg') + 0.2, 780, 380);
  d.pop(cSys, at('sys') + 0.06, end('sys') + 0.2, 780, 375);
  d.pop(gMrs, at('mrs') + 0.05, end('mrs') + 0.2, 780, 385);
  d.pop(cEuk4, at('euk4') + 0.06, end('euk4') + 0.2, 780, 380);
  d.pop(gFungi, at('fungi') + 0.06, end('fungi') + 0.2, 780, 385);
  d.pop(cProto, at('proto') + 0.06, end('proto') + 0.2, 780, 375);
  d.pop(gProkVir, at('prokvir') + 0.06, end('prokvir') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('ladder') && t <= end('ladder') + 0.3) {
      const f = clamp((t - at('ladder')) / Math.max(0.1, end('ladder') - at('ladder')));
      rungEls.forEach((el, i) => op(el, clamp((f * 6.5) - i)));
    }
    if (t >= at('mrs') && t <= end('mrs') + 0.3) {
      const f = clamp((t - at('mrs')) / Math.max(0.1, end('mrs') - at('mrs')));
      mrsEls.forEach((el, i) => op(el, clamp((f * 8.5) - i)));
    }
    if (t >= at('fungi') && t <= end('fungi') + 0.3) {
      enzDots.forEach((dot, i) => {
        const p = (t * 0.9 + i * 0.25) % 1;
        attr(dot, 'cy', -28 + p * 44);
        op(dot, 1 - p * 0.5);
      });
    }
  };
});
