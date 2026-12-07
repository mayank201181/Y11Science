/* Scene 5: Uses of enzymes at home & in industry. Why industry loves enzymes, SHOWPIECE 35 C vs 90 C
   Biological Washing Machine (proteases & lipases vs denaturation), Advantages vs Limitations compare,
   Food & Drink Gallery (pectinase & lactase), Industrial Steps (carbohydrases, isomerase, baby-food proteases),
   and SHOWPIECE Animated Immobilised Lactase Alginate-Bead Column. */
scene('uses', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Why industry uses enzymes
  const cWhy = sci11Card(d.fg,
    '**WHY INDUSTRY & HOMES USE ENZYMES:**\n• **Fast & specific** — target one exact reaction cleanly.\n• **Reused in tiny amounts** — biological catalysts are not consumed.\n• Work in **mild conditions** (low temperature, no harsh strong acids or alkalis).',
    { w: 720, size: 25, tab: 'MILD CATALYSIS', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Animated 35 C Cool Wash vs 90 C Boil Wash Drums
  const gWash = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gWash);
  T(gWash, 0, -178, 'BIOLOGICAL WASHING POWDERS: PROTEASES & LIPASES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left washer: 35 C Cool Wash (Works!)
  const wL = G(gWash); tr(wL, -168, -6);
  E('rect', { x: -135, y: -135, width: 270, height: 270, rx: 18, fill: '#1E293B', stroke: '#56D69B', 'stroke-width': 4 }, wL);
  E('rect', { x: -115, y: -118, width: 120, height: 30, rx: 8, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 2 }, wL);
  T(wL, -55, -97, '35 °C ✓', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('circle', { cx: 0, cy: 14, r: 80, fill: '#0C4A6E', stroke: '#CBD5E1', 'stroke-width': 8 }, wL);
  const spinL = G(wL); tr(spinL, 0, 14);
  E('circle', { cx: -28, cy: -18, r: 16, fill: '#F06A8A', opacity: 0.85 }, spinL);
  E('circle', { cx: 26, cy: 18, r: 14, fill: '#F5B731', opacity: 0.85 }, spinL);
  E('path', { d: 'M-52,0 A52,52 0 0 1 52,0', fill: 'none', stroke: '#99F6E4', 'stroke-width': 4, 'stroke-dasharray': '10 8' }, spinL);
  T(wL, 0, 118, 'Stains → **SOLUBLE!**', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C' });

  // Right washer: 90 C Boil Wash (Denatured!)
  const wR = G(gWash); tr(wR, 168, -6);
  E('rect', { x: -135, y: -135, width: 270, height: 270, rx: 18, fill: '#1E293B', stroke: '#FF6B6B', 'stroke-width': 4 }, wR);
  E('rect', { x: -115, y: -118, width: 120, height: 30, rx: 8, fill: '#7F1D1D', stroke: '#FF6B6B', 'stroke-width': 2 }, wR);
  T(wR, -55, -97, '90 °C ✗', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('circle', { cx: 0, cy: 14, r: 80, fill: '#450A0A', stroke: '#CBD5E1', 'stroke-width': 8 }, wR);
  const hw = heatWaves(wR, { n: 3, h: 55, spacing: 26, color: '#FF8A3D', width: 4.5 }); tr(hw, 0, 48);
  T(wR, 0, 118, 'Enzymes **DENATURED!**', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FF6B6B' });

  T(gWash, 0, 166, '**Proteases** → blood/egg/grass (amino acids)\n**Lipases** → fat & grease (fatty acids + glycerol)', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });

  // 3. Advantages vs Limitations compare
  const cWashPros = sci11Compare(d.fg,
    { title: 'ADVANTAGES', col: '#56D69B', body: '• Digest insoluble protein & fat stains into **soluble** products.\n• Work at **30–40 °C** → save electricity, money & delicate fabrics!' },
    { title: 'LIMITATIONS', col: '#FF6B6B', body: '• **Denatured** by very hot washes (e.g. **90 °C**).\n• Can trigger **skin allergies**.\n• Less effective in **very hard water**.' },
    { w: 730 });

  // 4. Food & Drink Gallery 1 (Pectinase & Lactase)
  const cFood1 = sci11Compare(d.fg,
    { title: 'PECTINASE (JUICE)', col: '#F5B731', body: '• Breaks down **pectin** in plant cell walls.\n• Releases **MORE fruit juice** (higher yield) and produces **CLEARER** juice!' },
    { title: 'LACTASE (MILK)', col: '#38BDF8', body: '• Splits **lactose** into **glucose + galactose**.\n• Makes **lactose-free milk** for lactose-intolerant people!' },
    { w: 730 });

  // 5. Industrial Enzyme Steps (Carbohydrases, Isomerase, Baby-Food Proteases)
  const sFood2 = sci11Steps(d.fg, 'MORE FOOD & INDUSTRIAL ENZYMES', [
    ['AMYLASES', 'Carbohydrases convert **starch → sugar syrup**'],
    ['ISOMERASE', 'Converts **glucose → sweeter fructose** (diet food)'],
    ['PROTEASES', 'Pre-digest protein in **baby foods** for absorption'],
  ], { w: 730, stroke: SCI11.gold });

  // 6. SHOWPIECE: Animated Immobilised Lactase Alginate-Bead Column
  const gImmob = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gImmob);
  T(gImmob, 0, -178, 'IMMOBILISED ENZYMES — ALGINATE-BEAD COLUMN', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Vertical glass column on left
  E('rect', { x: -245, y: -115, width: 112, height: 220, rx: 14, fill: 'rgba(200,230,250,0.1)', stroke: '#CFE7F5', 'stroke-width': 4 }, gImmob);
  E('rect', { x: -201, y: 105, width: 24, height: 34, fill: 'rgba(200,230,250,0.15)', stroke: '#CFE7F5', 'stroke-width': 3 }, gImmob);
  // Alginate beads packed inside column
  const beads = [[-215, -72], [-170, -72], [-222, -32], [-189, -32], [-156, -32], [-212, 8], [-172, 8], [-222, 48], [-189, 48], [-156, 48], [-208, 82], [-172, 82]];
  beads.forEach(([bx, by]) => E('circle', { cx: bx, cy: by, r: 15, fill: ball('#22C55E', '#15803D'), stroke: '#86EFAC', 'stroke-width': 1.5 }, gImmob));
  // Flowing milk drops entering top & lactose-free drops exiting bottom
  const topDrops = [0, 1, 2].map(() => E('circle', { r: 7, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 1.5 }, gImmob));
  const botDrops = [0, 1, 2].map(() => E('circle', { r: 7, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 1.5 }, gImmob));
  T(gImmob, -189, -124, 'Milk (lactose) IN ↓', { size: 16, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  T(gImmob, -189, 186, 'Lactose-free milk OUT', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Callout cards on right side of column
  const im1 = sci11Card(gImmob, '**FIXED ON ALGINATE BEADS:** Lactase stays trapped inside the column as milk flows past.', { w: 410, size: 21, stroke: '#56D69B', boldFill: '#56D69B' }); tr(im1, 112, -62);
  const im2 = sci11Card(gImmob, '**CONTINUOUS REUSE:** Same enzyme reused over and over — **zero enzyme lost!**', { w: 410, size: 21, stroke: '#38BDF8', boldFill: '#38BDF8' }); tr(im2, 112, 42);
  const im3 = chip(gImmob, '✓  PRODUCT STAYS ENZYME-FREE!', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' }); tr(im3, 112, 146);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('wash') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('washpros') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 480, s: 0.96, mood: 'smug' } } })
    .shot(at('food1') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('food2') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('immob') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(cWhy, at('why') + 0.06, end('why') + 0.2, 780, 365);
  d.pop(gWash, at('wash') + 0.05, end('wash') + 0.2, 780, 385);
  d.pop(cWashPros, at('washpros') + 0.06, end('washpros') + 0.2, 780, 380);
  d.pop(cFood1, at('food1') + 0.06, end('food1') + 0.2, 780, 380);
  d.pop(sFood2, at('food2') + 0.05, end('food2') + 0.2, 780, 385);
  d.pop(gImmob, at('immob') + 0.05, end('immob') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('wash') && t <= end('wash') + 0.3) {
      tr(spinL, 0, 14, 1, S.reduce ? 0 : (t * 110) % 360);
      hw.upd(t);
    }
    if (t >= at('food2') && t <= end('food2') + 0.3) {
      const f = clamp((t - at('food2')) / Math.max(0.1, end('food2') - at('food2')));
      sFood2.step(1 + f * 2.8);
    }
    if (t >= at('immob') && t <= end('immob') + 0.3) {
      topDrops.forEach((el, i) => {
        const ph = ((t * 0.7 + i / 3) % 1);
        tr(el, -189, lerp(-124, -84, ph));
        op(el, Math.sin(ph * Math.PI));
      });
      botDrops.forEach((el, i) => {
        const ph = ((t * 0.7 + i / 3) % 1);
        tr(el, -189, lerp(136, 168, ph));
        op(el, Math.sin(ph * Math.PI));
      });
    }
  };
});
