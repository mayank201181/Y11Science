/* Scene 4: Rusting proof, galvanising & sacrificial protection.
   SHOWPIECE 4A: Animated 3-Tube Classic Rusting Proof (Dry air + anhydrous CaCl2, Boiled water + oil seal,
   Tap water + air with blooming flaky orange-brown rust on Nail 3!).
   SHOWPIECE 4B: Scratched Galvanised Steel Cross-Section showing exposed Iron protected by streaming electrons
   from Zinc (Zn -> Zn2+ + 2e-) + slamming "ZINC NEVER RUSTS!" stamp! */
scene('rusting', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Corrosion vs Rusting Card ('rustdef')
  const cDef = sci11Card(d.fg,
    '**CORROSION vs RUSTING — IRON & STEEL ONLY!**\n• **Corrosion** = gradual chemical attack on ANY metal\n• **Rusting** = ONLY **iron & steel** forming flaky **hydrated iron(III) oxide**:\n  **4Fe(s) + 3O₂(g) + 2xH₂O(l) → 2Fe₂O₃·xH₂O(s)**\n• Flaky & non-protective (unlike Al’s sealed Al₂O₃ skin!)',
    { w: 714, size: 22, tab: 'IRON ONLY!', tabCol: '#B91C1C', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // 2. Conditions Card ('conds')
  const cCond = G(d.fg);
  E('rect', { x: -355, y: -206, width: 710, height: 412, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, cCond);
  T(cCond, 0, -162, 'CONDITIONS REQUIRED FOR IRON TO RUST', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -316, y: -116, width: 280, height: 112, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, cCond);
  T(cCond, -176, -68, 'WATER (H₂O)', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(cCond, -176, -30, 'Essential condition #1', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(cCond, 0, -52, '+', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 36, y: -116, width: 280, height: 112, rx: 16, fill: 'rgba(251,113,133,0.16)', stroke: '#FB7185', 'stroke-width': 3 }, cCond);
  T(cCond, 176, -68, 'OXYGEN (O₂)', { size: 24, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(cCond, 176, -30, 'Essential condition #2', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: -316, y: 26, width: 632, height: 68, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, cCond);
  T(cCond, 0, 68, 'Remove EITHER water OR oxygen  →  RUSTING STOPS COMPLETELY!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -316, y: 112, width: 632, height: 68, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, cCond);
  T(cCond, 0, 140, 'Salt water speeds rusting as an **electrolyte** (higher conductivity)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(cCond, 0, 166, 'Salt is NOT a reactant — and CO₂ is NOT required!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 3. SHOWPIECE 4A: Animated 3-Tube Classic Rusting Proof ('tubes')
  const tbG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, tbG);
  T(tbG, 0, -202, 'CLASSIC 3-TUBE RUSTING PROOF — LEAVE FOR ONE WEEK', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const nail = (parent, x, y, angle) => {
    const ng = G(parent); tr(ng, x, y, 1, angle);
    E('rect', { x: -12, y: -52, width: 24, height: 7, rx: 2, fill: '#CBD5E1', stroke: '#475569', 'stroke-width': 1.5 }, ng);
    E('path', { d: 'M-4,-45 L4,-45 L3,40 L0,52 L-3,40 Z', fill: '#CBD5E1', stroke: '#475569', 'stroke-width': 1.5 }, ng);
    return ng;
  };

  // Tube 1: Dry air + anhydrous CaCl2 (x = -218)
  T(tbG, -218, -162, 'TUBE 1: DRY AIR', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const t1 = testTube(tbG, 72, 200, { level: 0.0, liquid: '#38BDF8' }); tr(t1, -218, -42);
  // Rubber bung + cotton + anhydrous CaCl2 white pellets
  E('rect', { x: -246, y: -150, width: 56, height: 18, rx: 4, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, tbG);
  for (let i = 0; i < 7; i++) E('circle', { cx: -238 + (i % 4) * 14, cy: 26 + Math.floor(i / 4) * 12, r: 5.5, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 1 }, tbG);
  E('rect', { x: -248, y: 8, width: 60, height: 10, rx: 4, fill: '#E2E8F0', opacity: 0.7 }, tbG);
  nail(tbG, -218, -50, -10);
  T(tbG, -218, 86, 'Anhydrous CaCl₂\n(air, NO water)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const v1 = chip(tbG, '✓ NO RUST', { size: 15, h: 32, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#FFFFFF' }); tr(v1, -218, 148);

  // Tube 2: Boiled water + Oil Layer (x = 0)
  T(tbG, 0, -162, 'TUBE 2: BOILED H₂O', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F5B731' });
  const t2 = testTube(tbG, 72, 200, { level: 0.62, liquid: '#38BDF8', opacity: 0.48 }); tr(t2, 0, -42);
  // Golden oil seal floating on top of boiled water
  E('rect', { x: -34, y: -76, width: 68, height: 16, rx: 3, fill: '#F59E0B', stroke: '#FDE047', 'stroke-width': 2 }, tbG);
  T(tbG, 0, -82, 'Oil layer', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FDE047' });
  nail(tbG, 0, -6, 8);
  T(tbG, 0, 86, 'Boiled H₂O + oil\n(water, NO O₂)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const v2 = chip(tbG, '✓ NO RUST', { size: 15, h: 32, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#FFFFFF' }); tr(v2, 0, 148);

  // Tube 3: Tap water + Air (x = 218) -> RUSTS!
  T(tbG, 218, -162, 'TUBE 3: H₂O + AIR', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FB7185' });
  const t3 = testTube(tbG, 72, 200, { level: 0.45, liquid: '#38BDF8', opacity: 0.5 }); tr(t3, 218, -42);
  nail(tbG, 218, -12, -8);
  // Animated orange-brown rust flakes blooming on Nail 3
  const rustFlakes = [
    [212, -32, 9], [224, -18, 10], [214, -4, 11], [225, 10, 9], [216, 22, 8],
  ].map(([rx, ry, rr]) => E('circle', { cx: rx, cy: ry, r: rr, fill: '#C2410C', stroke: '#FB923C', 'stroke-width': 2, opacity: 0 }, tbG));
  T(tbG, 218, 86, 'Tap water + open air\n(BOTH H₂O & O₂!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  const v3 = chip(tbG, '✗ RUSTS!', { size: 15, h: 32, fill: '#7F1D1D', stroke: '#EF4444', sw: 2, color: '#FFFFFF' }); tr(v3, 218, 148);

  E('rect', { x: -328, y: 178, width: 656, height: 46, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#FFE45C', 'stroke-width': 2.2 }, tbG);
  T(tbG, 0, 208, 'Why boil water? Drives out dissolved O₂ · Why oil? Stops air re-dissolving!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4. Barrier Methods Panel ('barrier')
  const barG = G(d.fg);
  E('rect', { x: -355, y: -214, width: 710, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, barG);
  T(barG, 0, -172, 'BARRIER METHODS — PHYSICALLY EXCLUDE WATER & O₂', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bTiles = [
    [-168, -74, 'PAINTING', 'Car bodies, bridges, gates', '#38BDF8'],
    [168, -74, 'OILING / GREASING', 'Moving tools & machinery', '#F5B731'],
    [-168, 30, 'PLASTIC COATING', 'Garden furniture & dish racks', '#A78BFA'],
    [168, 30, 'ELECTROPLATING', 'Tin food cans · Chrome taps', '#56D69B'],
  ];
  bTiles.forEach(([cx, cy, hd, sub, col]) => {
    E('rect', { x: cx - 154, y: cy - 40, width: 308, height: 80, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, barG);
    T(barG, cx, cy - 8, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(barG, cx, cy + 22, sub, { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  E('rect', { x: -322, y: 112, width: 644, height: 74, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.6 }, barG);
  T(barG, 0, 144, 'WEAKNESS: Scratch through paint or tin → water & O₂ hit iron → RUST!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(barG, 0, 172, 'We need chemistry that keeps fighting EVEN WHEN SCRATCHED!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 5. Sacrificial Protection Ship Hull ('sacrificial')
  const sacG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, sacG);
  T(sacG, 0, -180, 'SACRIFICIAL PROTECTION — SHIP HULLS, PIPELINES & RIGS', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Ocean waves background
  E('rect', { x: -322, y: -38, width: 644, height: 150, rx: 14, fill: 'rgba(14,116,144,0.32)', stroke: '#38BDF8', 'stroke-width': 2 }, sacG);
  // Steel Ship Hull
  E('path', { d: 'M-270,-92 L270,-92 L215,52 L-215,52 Z', fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 3.5 }, sacG);
  T(sacG, 0, -34, 'STEEL SHIP HULL (Fe)', { size: 22, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  // Bolted Zn / Mg sacrificial blocks underneath hull
  const blocks = [-140, 0, 140].map(bx => {
    const bg = G(sacG);
    E('rect', { x: bx - 36, y: 48, width: 72, height: 30, rx: 6, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, bg);
    T(bg, bx, 69, 'Zn / Mg', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return bg;
  });
  // Electron arrows going from Zn/Mg blocks UP into the steel hull
  const sacArrows = [-140, 0, 140].map((bx, i) => {
    const eg = G(sacG);
    E('circle', { r: 10, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 1.5 }, eg);
    T(eg, 0, 4, 'e⁻', { size: 10, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return { eg, bx, ph: i * 0.33 };
  });
  E('rect', { x: -322, y: 126, width: 644, height: 76, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, sacG);
  T(sacG, 0, 156, 'Zn & Mg sit **ABOVE Fe** in the reactivity series!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(sacG, 0, 186, 'More reactive metal **loses e⁻ & oxidises preferentially** — iron stays intact!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 6. SHOWPIECE 4B: Scratched Galvanised Steel Cross-Section ('galv')
  const gvG = G(d.fg);
  E('rect', { x: -356, y: -234, width: 712, height: 468, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gvG);
  T(gvG, 0, -194, 'GALVANISING (ZINC COAT) = BARRIER + SACRIFICIAL SHIELD!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Iron base block
  E('rect', { x: -290, y: -22, width: 580, height: 120, rx: 10, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 3 }, gvG);
  T(gvG, 0, 48, 'EXPOSED IRON / STEEL (STAYS BRIGHT & RUST-FREE!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  // Left & Right Zinc coating layers with deep V-scratch gap in center (-56..56)
  E('path', { d: 'M-290,-72 L-56,-72 L-30,-22 L-290,-22 Z', fill: '#56D69B', stroke: '#D1FAE5', 'stroke-width': 2.5 }, gvG);
  E('path', { d: 'M56,-72 L290,-72 L290,-22 L30,-22 Z', fill: '#56D69B', stroke: '#D1FAE5', 'stroke-width': 2.5 }, gvG);
  T(gvG, -172, -40, 'ZINC COAT (Zn)', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(gvG, 172, -40, 'ZINC COAT (Zn)', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // V-scratch callout + glowing shield over exposed iron
  T(gvG, 0, -138, 'DEEP SCRATCH (H₂O + O₂ enter!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  arrow(gvG, 0, -124, 0, -34, { color: '#EF4444', sw: 4, head: 12 });
  const shArc = E('path', { d: 'M-64,-18 Q0,-56 64,-18', fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, gvG);
  // Electrons streaming from left & right Zn into exposed iron
  const gElec = [-1, 1].map((dir, i) => {
    const eg = G(gvG);
    E('circle', { r: 12, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 2 }, eg);
    T(eg, 0, 4, 'e⁻', { size: 11, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return { eg, dir, ph: i * 0.5 };
  });
  T(gvG, 0, 134, 'Zn → Zn²⁺ + 2e⁻  (Zn is MORE reactive than Fe → oxidises FIRST!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const noRustSt = sci11Stamp(gvG, 'ZINC NEVER "RUSTS"!', '#EF4444');
  tr(noRustSt, 0, 186, 0.56);

  // 7. Scratched Tin vs Scratched Galvanised Zinc ('compare_coat')
  const coatCmp = sci11Compare(d.fg,
    { title: '✗  SCRATCHED TIN CAN (Sn)', col: SCI11.bad, body: '• Tin sits **BELOW** iron in reactivity\n• Pure **barrier only**\n• Scratch exposes iron → **Fe oxidises FIRST** and rusts rapidly!' },
    { title: '✓  SCRATCHED GALVANISED (Zn)', col: SCI11.good, body: '• Zinc sits **ABOVE** iron in reactivity\n• **Barrier + Sacrificial** protection\n• Scratch exposes iron → **Zn oxidises FIRST** so iron stays bright!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('conds') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('tubes') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('barrier') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('sacrificial') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('galv') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('compare_coat') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(mid('galv', 0.65), 7);

  d.pop(cDef, at('rustdef') + 0.05, end('rustdef') + 0.2, 780, 365);
  d.pop(cCond, at('conds') + 0.05, end('conds') + 0.2, 780, 380);
  d.pop(tbG, at('tubes') + 0.05, end('tubes') + 0.2, 780, 388);
  d.pop(barG, at('barrier') + 0.05, end('barrier') + 0.2, 780, 380);
  d.pop(sacG, at('sacrificial') + 0.05, end('sacrificial') + 0.2, 780, 384);
  d.pop(gvG, at('galv') + 0.05, end('galv') + 0.2, 780, 388);
  d.pop(coatCmp, at('compare_coat') + 0.05, end('compare_coat') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('tubes') && t <= end('tubes') + 0.3) {
      op(v1, P(t, mid('tubes', 0.18), 0.35, pop));
      op(v2, P(t, mid('tubes', 0.40), 0.35, pop));
      const rP = P(t, mid('tubes', 0.50), 1.1);
      op(v3, P(t, mid('tubes', 0.58), 0.35, pop));
      rustFlakes.forEach((f, i) => op(f, clamp(rP * 2 - i * 0.2)));
    }
    if (t >= at('sacrificial') && t <= end('sacrificial') + 0.3) {
      sacArrows.forEach(s => {
        const u = (t * 0.65 + s.ph) % 1;
        tr(s.eg, s.bx, lerp(58, 4, u));
        s.eg.style.opacity = (Math.sin(u * Math.PI) * 0.95).toFixed(3);
      });
    }
    if (t >= at('galv') && t <= end('galv') + 0.3) {
      attr(shArc, 'opacity', 0.55 + 0.45 * wave(t, 1.1));
      gElec.forEach(e => {
        const u = (t * 0.6 + e.ph) % 1;
        tr(e.eg, lerp(e.dir * 165, e.dir * 18, u), lerp(-42, -16, u));
      });
      if (t >= mid('galv', 0.62)) noRustSt.set(P(t, mid('galv', 0.62), 0.35, linear));
      else op(noRustSt, 0);
    }
  };
});
