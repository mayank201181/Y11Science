/* Scene 2: Specialised cells & stem cells. Bespoke animated Specialised Cell Adaptation Gallery:
   Red blood cell (biconcave, no nucleus), Ciliated epithelial cell (beating cilia + mitochondria),
   Sperm cell (acrosome, mitochondria midpiece, whipping flagellum), Egg cell & Neurone (impulse),
   Root hair cell (osmosis/active transport, 0 chloroplasts), Palisade mesophyll & dead lignified Xylem,
   plus Stem Cell Differentiation Tree & Embryonic vs Adult vs Meristem evaluation. */
scene('specialised', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  const panelBox = (title, stroke) => {
    const g = G(d.fg);
    E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: stroke || SCI11.accent, 'stroke-width': 4 }, g);
    T(g, 0, -184, title, { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return g;
  };

  // intro
  const cIntro = sci11Card(d.fg,
    '**SPECIALISED CELL:** structure is modified to carry out one specific function efficiently.\n**IGCSE Golden Rule:** always link **STRUCTURE → FUNCTION**!',
    { w: 710, size: 28, tab: 'STRUCTURE → FUNCTION', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 1. Red blood cell gallery panel
  const gRbc = panelBox('RED BLOOD CELL — OXYGEN COURIER', '#FB7185');
  // Top view biconcave disc
  const rbcTop = G(gRbc); tr(rbcTop, -175, -30);
  E('circle', { r: 86, fill: ball('#F43F5E', '#9F1239'), stroke: '#FDA4AF', 'stroke-width': 4 }, rbcTop);
  E('circle', { r: 44, fill: '#881337', opacity: 0.65 }, rbcTop);
  T(rbcTop, 0, 118, 'Biconcave disc', { size: 21, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  // Cross section biconcave
  const rbcSide = G(gRbc); tr(rbcSide, -175, 148);
  E('path', { d: 'M-78,-18 Q-55,-34 -24,-12 Q0,0 24,-12 Q55,-34 78,-18 Q94,0 78,18 Q55,34 24,12 Q0,0 -24,12 Q-55,34 -78,18 Q-94,0 -78,-18 Z', fill: '#E11D48', stroke: '#FDA4AF', 'stroke-width': 3 }, rbcSide);
  // Adaptation bullets on right
  const rbcBullets = [
    ['Biconcave disc', 'Maximises surface area for O₂ diffusion'],
    ['NO nucleus', 'More room for haemoglobin (cannot divide)'],
    ['Flexible membrane', 'Squeezes through narrow capillaries'],
  ];
  rbcBullets.forEach(([h, b], i) => {
    const y = -105 + i * 96;
    E('rect', { x: -48, y: y - 28, width: 376, height: 78, rx: 14, fill: 'rgba(244,63,94,0.14)', stroke: '#FB7185', 'stroke-width': 2 }, gRbc);
    T(gRbc, -30, y + 2, h, { size: 21, weight: 800, fill: '#FFE45C' });
    T(gRbc, -30, y + 32, b, { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  });

  // 2. Ciliated epithelial cell panel
  const gCilia = panelBox('CILIATED EPITHELIAL CELL — AIRWAY SWEEPER', SCI11.sky);
  // Cell body
  E('rect', { x: -245, y: -30, width: 170, height: 175, rx: 16, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 4 }, gCilia);
  E('ellipse', { cx: -160, cy: 88, rx: 36, ry: 26, fill: 'rgba(167,139,250,0.4)', stroke: '#A78BFA', 'stroke-width': 3 }, gCilia);
  const cMito1 = mitochondrion(gCilia, 54, 24, { glow: true, folds: 3 }); tr(cMito1, -198, 22);
  const cMito2 = mitochondrion(gCilia, 54, 24, { glow: true, folds: 3 }); tr(cMito2, -122, 22);
  // Beating cilia hairs
  const ciliaHairs = [];
  for (let i = 0; i < 9; i++) {
    ciliaHairs.push(E('path', { d: '', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, gCilia));
  }
  // Swept mucus blobs
  const mucus = [0, 1, 2].map(() => E('circle', { r: 10, fill: '#56D69B', opacity: 0.85 }, gCilia));
  const cilBullets = [
    ['Hair-like cilia', 'Beat rhythmically to sweep mucus & pathogens'],
    ['Clear airways', 'Sweeps trapped dust & microbes from lungs'],
    ['Many mitochondria', 'Release ATP to power constant cilia beating'],
  ];
  cilBullets.forEach(([h, b], i) => {
    const y = -100 + i * 95;
    E('rect', { x: -48, y: y - 28, width: 376, height: 78, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2 }, gCilia);
    T(gCilia, -30, y + 2, h, { size: 21, weight: 800, fill: '#FFE45C' });
    T(gCilia, -30, y + 32, b, { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
  });

  // 3. Sperm cell panel
  const gSperm = panelBox('SPERM CELL — STREAMLINED FERTILISATION', SCI11.gold);
  // Head + acrosome cap + nucleus
  E('path', { d: 'M-275,-35 Q-225,-82 -145,-62 L-145,-8 Q-225,12 -275,-35 Z', fill: 'rgba(56,189,248,0.25)', stroke: '#38BDF8', 'stroke-width': 4 }, gSperm);
  E('path', { d: 'M-275,-35 Q-245,-68 -216,-66 L-216,-4 Q-245,-2 -275,-35 Z', fill: '#F5B731', opacity: 0.9 }, gSperm);
  E('ellipse', { cx: -182, cy: -35, rx: 24, ry: 17, fill: 'rgba(167,139,250,0.65)', stroke: '#C4B5FD', 'stroke-width': 2.5 }, gSperm);
  // Midpiece packed with mitochondria
  E('rect', { x: -145, y: -55, width: 118, height: 40, rx: 14, fill: 'rgba(255,148,102,0.22)', stroke: '#FF9466', 'stroke-width': 3 }, gSperm);
  const sM1 = mitochondrion(gSperm, 42, 18, { folds: 3 }); tr(sM1, -114, -35);
  const sM2 = mitochondrion(gSperm, 42, 18, { folds: 3 }); tr(sM2, -58, -35);
  // Animated flagellum tail
  const spermTail = E('path', { d: '', fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, gSperm);
  // Labels (clean spacing!)
  T(gSperm, -252, -104, 'Acrosome\n(enzymes)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 20 });
  T(gSperm, -78, -96, 'Mitochondria (ATP)', { size: 17, weight: 800, anchor: 'middle', fill: '#FF9466' });
  T(gSperm, 180, -96, 'Flagellum (swimming)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gSperm, 0, 70, '• Streamlined head cuts resistance · Acrosome digests **zona pellucida**', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gSperm, 0, 110, '• Midpiece mitochondria release ATP to power the flagellum', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  const noChlChip = chip(gSperm, '✗  NEVER WRITE CHLOROPLASTS IN SPERM MIDPIECE!', { size: 19, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' });
  tr(noChlChip, 0, 170);

  // 4. Egg cell & Nerve cell split panel
  const gEggNerve = panelBox('EGG CELL (OVUM) & NERVE CELL (NEURONE)', SCI11.violet);
  // Left: Egg cell
  E('rect', { x: -328, y: -145, width: 312, height: 340, rx: 16, fill: 'rgba(245,183,49,0.08)', stroke: '#F5B731', 'stroke-width': 2.5 }, gEggNerve);
  T(gEggNerve, -172, -110, 'EGG CELL (OVUM)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('circle', { cx: -172, cy: -22, r: 64, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 6, 'stroke-dasharray': '6 4' }, gEggNerve);
  E('circle', { cx: -172, cy: -22, r: 50, fill: 'rgba(254,240,138,0.25)', stroke: '#FDE047', 'stroke-width': 2.5 }, gEggNerve);
  E('circle', { cx: -172, cy: -22, r: 17, fill: 'rgba(167,139,250,0.65)', stroke: '#C4B5FD', 'stroke-width': 2.5 }, gEggNerve);
  T(gEggNerve, -172, 74, '• Large **yolk** food store', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gEggNerve, -172, 108, '• Many **mitochondria**', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gEggNerve, -172, 142, '• **Jelly coat** blocks extra sperm', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  // Right: Neurone
  E('rect', { x: 16, y: -145, width: 312, height: 340, rx: 16, fill: 'rgba(167,139,250,0.08)', stroke: '#A78BFA', 'stroke-width': 2.5 }, gEggNerve);
  T(gEggNerve, 172, -110, 'NERVE CELL (NEURONE)', { size: 22, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Soma + dendrites + axon + myelin sheaths
  E('circle', { cx: 74, cy: -22, r: 22, fill: '#7C3AED', stroke: '#DDD6FE', 'stroke-width': 3 }, gEggNerve);
  [[-26, -24], [-30, 0], [-24, 24], [-8, -32], [-6, 32]].forEach(([dx, dy]) => {
    E('line', { x1: 74, y1: -22, x2: 74 + dx, y2: -22 + dy, stroke: '#C4B5FD', 'stroke-width': 3, 'stroke-linecap': 'round' }, gEggNerve);
  });
  E('line', { x1: 96, y1: -22, x2: 306, y2: -22, stroke: '#E9D5FF', 'stroke-width': 5 }, gEggNerve);
  [124, 174, 224, 274].forEach(x => E('rect', { x: x - 18, y: -33, width: 36, height: 22, rx: 9, fill: '#F5B731', stroke: '#B45309', 'stroke-width': 2 }, gEggNerve));
  const impulseDot = E('circle', { cx: 96, cy: -22, r: 8, fill: '#56D69B' }, gEggNerve);
  T(gEggNerve, 172, 74, '• Long **axon** (long distance)', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#C4B5FD', font: FB });
  T(gEggNerve, 172, 108, '• **Myelin sheath** (fast insulation)', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gEggNerve, 172, 142, '• Many **dendrites** receive signals', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 5. Root hair cell panel
  const gRoot = panelBox('ROOT HAIR CELL — SOIL ABSORPTION', SCI11.emerald);
  // Soil background band on right
  E('rect', { x: -325, y: -140, width: 650, height: 215, rx: 16, fill: 'rgba(107,74,51,0.32)', stroke: '#92400E', 'stroke-width': 2 }, gRoot);
  // Root hair cell outline (boxy base + long hair finger projecting right)
  E('path', { d: 'M-280,-105 L-115,-105 L-115,-45 L220,-45 Q265,-45 265,-15 Q265,15 220,15 L-115,15 L-115,50 L-280,50 Z', fill: 'rgba(34,197,94,0.2)', stroke: '#F5B731', 'stroke-width': 5, 'stroke-linejoin': 'round' }, gRoot);
  // Vacuole extending into hair
  E('path', { d: 'M-245,-78 L-135,-78 L-135,-28 L205,-28 Q230,-28 230,-15 Q230,-2 205,-2 L-135,-2 L-135,24 L-245,24 Z', fill: 'rgba(56,189,248,0.25)', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, gRoot);
  E('circle', { cx: -215, cy: -52, r: 18, fill: 'rgba(167,139,250,0.55)', stroke: '#A78BFA', 'stroke-width': 2 }, gRoot);
  // Absorption arrows
  const rArr1 = arrow(gRoot, 40, -108, 40, -52, { color: '#38BDF8', width: 5, head: 14 });
  const rArr2 = arrow(gRoot, 155, 68, 155, 22, { color: '#FFE45C', width: 5, head: 14 });
  T(gRoot, 140, -88, 'Water (osmosis)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gRoot, 238, 60, 'Minerals (active)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gRoot, 0, 124, '• Long hair extension = **huge surface area** · Thin cell wall', { size: 22, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(gRoot, 0, 168, '• Underground (no light) → **ZERO chloroplasts!**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Palisade mesophyll & Xylem vessel split panel
  const gPalXyl = panelBox('PALISADE MESOPHYLL & XYLEM VESSEL', SCI11.emerald);
  // Left: Palisade column cell
  E('rect', { x: -328, y: -145, width: 312, height: 340, rx: 16, fill: 'rgba(34,197,94,0.08)', stroke: '#56D69B', 'stroke-width': 2.5 }, gPalXyl);
  T(gPalXyl, -172, -110, 'PALISADE MESOPHYLL', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -222, y: -88, width: 100, height: 155, rx: 12, fill: 'rgba(34,197,94,0.2)', stroke: '#F5B731', 'stroke-width': 5 }, gPalXyl);
  [[-192, -62], [-152, -62], [-192, -26], [-152, -26], [-192, 10], [-152, 10], [-192, 42], [-152, 42]].forEach(([x, y]) => {
    const c_ = chloroplast(gPalXyl, 30, 15); tr(c_, x, y);
  });
  T(gPalXyl, -172, 102, '• Tall column near **top of leaf**', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(gPalXyl, -172, 138, '• Packed with **chloroplasts**', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gPalXyl, -172, 172, '• Maximum light capture', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  // Right: Dead hollow lignified xylem vessel
  E('rect', { x: 16, y: -145, width: 312, height: 340, rx: 16, fill: 'rgba(245,183,49,0.08)', stroke: '#F5B731', 'stroke-width': 2.5 }, gPalXyl);
  T(gPalXyl, 172, -110, 'XYLEM VESSEL (DEAD)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 132, y: -88, width: 80, height: 155, rx: 4, fill: 'rgba(56,189,248,0.18)', stroke: '#D97706', 'stroke-width': 8 }, gPalXyl);
  for (let k = 0; k < 5; k++) E('line', { x1: 132, y1: -66 + k * 28, x2: 212, y2: -54 + k * 28, stroke: '#F59E0B', 'stroke-width': 4 }, gPalXyl);
  const xylArr = arrow(gPalXyl, 172, 54, 172, -74, { color: '#38BDF8', width: 6, head: 16 });
  T(gPalXyl, 172, 102, '• **Dead hollow tube** (no end walls)', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gPalXyl, 172, 138, '• Waterproof **lignin** stops collapse', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#F5B731', font: FB });
  T(gPalXyl, 172, 172, '• Passive upward water pipe!', { size: 19, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });

  // 7. Stem cell differentiation tree
  const gStem = panelBox('STEM CELLS & DIFFERENTIATION', SCI11.accent);
  E('circle', { cx: 0, cy: -96, r: 44, fill: ball('#2DD4BF', '#0F766E'), stroke: '#FFFFFF', 'stroke-width': 3.5 }, gStem);
  T(gStem, 0, -90, 'STEM CELL', { size: 16, weight: 800, anchor: 'middle', fill: '#0C1826' });
  const br1 = arrow(gStem, -30, -54, -210, 32, { color: '#FFE45C', width: 4, head: 13 });
  const br2 = arrow(gStem, 0, -50, 0, 32, { color: '#FFE45C', width: 4, head: 13 });
  const br3 = arrow(gStem, 30, -54, 210, 32, { color: '#FFE45C', width: 4, head: 13 });
  const b1 = chip(gStem, 'Red Blood Cell', { size: 20, w: 184, fill: '#881337', stroke: '#FB7185', sw: 2.5 }); tr(b1, -215, 62);
  const b2 = chip(gStem, 'Nerve Cell', { size: 20, w: 166, fill: '#4C1D95', stroke: '#A78BFA', sw: 2.5 }); tr(b2, 0, 62);
  const b3 = chip(gStem, 'Muscle Cell', { size: 20, w: 174, fill: '#14532D', stroke: '#56D69B', sw: 2.5 }); tr(b3, 215, 62);
  T(gStem, 0, 128, '1. **Divide** by mitosis   +   2. **Differentiate** into specialised types', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gStem, 0, 168, 'Same DNA book — **specific genes switched ON / OFF** per job!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 8. Stem cell comparison & evaluation card
  const cStemCmp = sci11Card(d.fg,
    '• **Embryonic:** can become **ANY** cell type (versatile)\n• **Adult (bone marrow):** limited (e.g. blood cells for leukaemia)\n• **Plant meristems:** root & shoot tips divide **throughout life**\n• **Exam Evaluation:** 1 clinical pro + 1 risk (**rejection / tumour**) + 1 ethics point!',
    { w: 720, size: 24, tab: 'STEM CELLS IN MEDICINE', tabCol: '#0F766E', stroke: SCI11.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('rbc') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('cilia') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('gamete') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('eggnerve') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('plantsp') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('palxyl') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('stem') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('stemcmp') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(cIntro, at('intro') + 0.06, end('intro') + 0.2, 775, 365);
  d.pop(gRbc, at('rbc') + 0.06, end('rbc') + 0.2, 780, 385);
  d.pop(gCilia, at('cilia') + 0.06, end('cilia') + 0.2, 780, 385);
  d.pop(gSperm, at('gamete') + 0.06, end('gamete') + 0.2, 780, 385);
  d.pop(gEggNerve, at('eggnerve') + 0.06, end('eggnerve') + 0.2, 780, 385);
  d.pop(gRoot, at('plantsp') + 0.06, end('plantsp') + 0.2, 780, 385);
  d.pop(gPalXyl, at('palxyl') + 0.06, end('palxyl') + 0.2, 780, 385);
  d.pop(gStem, at('stem') + 0.06, end('stem') + 0.2, 780, 385);
  d.pop(cStemCmp, at('stemcmp') + 0.06, end('stemcmp') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('cilia') && t <= end('cilia') + 0.3) {
      cMito1.upd(t); cMito2.upd(t);
      ciliaHairs.forEach((h, i) => {
        const bx = -228 + i * 17, sw = Math.sin(t * 7 + i * 0.55) * 18;
        attr(h, 'd', `M${bx},-30 Q${(bx + sw * 0.5).toFixed(1)},-64 ${(bx + sw).toFixed(1)},-94`);
      });
      mucus.forEach((m, i) => {
        const p = (t * 0.45 + i * 0.33) % 1;
        attr(m, 'cx', -235 + p * 175);
        attr(m, 'cy', -112 + Math.sin(t * 5 + i) * 5);
      });
    }
    if (t >= at('gamete') && t <= end('gamete') + 0.3) {
      let sd = 'M-27,-35 ';
      for (let x = 0; x <= 325; x += 12) {
        const y = -35 + Math.sin(x * 0.045 - t * 11) * (5 + x * 0.11);
        sd += `L${(-27 + x).toFixed(1)},${y.toFixed(1)} `;
      }
      attr(spermTail, 'd', sd);
    }
    if (t >= at('eggnerve') && t <= end('eggnerve') + 0.3) {
      const p = (t * 0.8) % 1;
      attr(impulseDot, 'cx', 96 + p * 210);
    }
    if (t >= at('plantsp') && t <= end('plantsp') + 0.3) {
      rArr1.set(P(t, at('plantsp') + 0.3, 0.7, easeOut));
      rArr2.set(P(t, mid('plantsp', 0.35), 0.7, easeOut));
    }
    if (t >= at('palxyl') && t <= end('palxyl') + 0.3) {
      xylArr.set(P(t, mid('palxyl', 0.35), 0.7, easeOut));
    }
    if (t >= at('stem') && t <= end('stem') + 0.3) {
      const p = P(t, mid('stem', 0.2), 0.7, easeOut);
      br1.set(p); br2.set(p); br3.set(p);
    }
  };
});
