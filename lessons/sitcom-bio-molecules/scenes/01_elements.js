/* Scene 1: Elements, monomers & reactions. CHON element badges, Carbohydrate (2:1 H:O) vs Lipid
   (>2x energy/g) ratio bar, Nitrogen & Sulfur in proteins, Monomer -> Polymer chain, animated
   Condensation / Hydrolysis workbench (2 glucose -> maltose + H2O), (n - 1) water formula,
   and the 3 carbohydrate size tiers (monosaccharides, disaccharides, polysaccharides). */
scene('elements', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Organic & CHON card ('org')
  const cOrg = sci11Card(d.fg,
    '**Organic** = carbon-based molecules of life.\n• **Carbohydrates:** C, H, O only\n• **Lipids (fats/oils):** C, H, O only\n• **Proteins (CHON):** C, H, **O, N** (+ commonly **S**)',
    { w: 710, size: 27, tab: 'ELEMENTS · CHON', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. Carbs vs Lipids C,H,O ratio & energy bar ('ratio')
  const ratioG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, ratioG);
  T(ratioG, 0, -162, 'SAME 3 ELEMENTS (C, H, O) — DIFFERENT ENERGY!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: Carbs
  E('rect', { x: -325, y: -125, width: 305, height: 225, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, ratioG);
  T(ratioG, -172, -88, 'CARBOHYDRATES', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ratioG, -172, -52, 'H : O ratio = 2 : 1', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ratioG, -172, -18, 'Simple sugars: (CH₂O)n', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const mCarb = meter(ratioG, { w: 230, h: 24, color: '#38BDF8', label: 'Energy per gram (1×)', labelSize: 19, labelFill: '#BAE6FD' });
  tr(mCarb, -287, 45);
  // Right box: Lipids
  E('rect', { x: 20, y: -125, width: 305, height: 225, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 3 }, ratioG);
  T(ratioG, 172, -88, 'LIPIDS (FATS & OILS)', { size: 22, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(ratioG, 172, -52, 'H-rich · O-poor', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ratioG, 172, -18, 'Many C–H bonds', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const mFat = meter(ratioG, { w: 230, h: 24, color: '#F5B731', label: 'Energy per gram (>2×!)', labelSize: 19, labelFill: '#FDE68A' });
  tr(mFat, 58, 45);
  T(ratioG, 0, 152, 'C, H, O alone cannot tell carb from fat — run a food test!', { size: 22, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Nitrogen & Sulfur protein card ('protel')
  const cProt = sci11Card(d.fg,
    '**PROTEINS STAND OUT BY ELEMENTS:**\n• **Nitrogen (N)** — key element absent from carbs & lipids\n• **Sulfur (S)** — commonly present; forms **bridges** between chains to hold the **3-D shape** steady',
    { w: 710, size: 26, tab: 'PROTEIN ELEMENTS', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  // 4. Monomer -> Polymer chain ('mono')
  const monoG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, monoG);
  T(monoG, 0, -142, 'MONOMERS BUILD POLYMERS', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mUnits = [];
  for (let i = 0; i < 5; i++) {
    const u = molGlucose(monoG, 28, {});
    mUnits.push(u);
  }
  const mBonds = [];
  for (let i = 0; i < 4; i++) {
    mBonds.push(E('line', { x1: -144 + i * 72 + 24, y1: -15, x2: -144 + (i + 1) * 72 - 24, y2: -15, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, monoG));
  }
  T(monoG, -210, 68, 'MONOMER', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(monoG, -210, 98, 'Single repeating subunit\n(e.g. glucose)', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });
  T(monoG, 145, 68, 'POLYMER', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(monoG, 145, 98, 'Giant molecule made of\nmany joined monomers', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });

  // 5. Animated Condensation & Hydrolysis Workbench ('cond')
  const condG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, condG);
  const condTitle = T(condG, 0, -168, 'CONDENSATION vs HYDROLYSIS', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const g1 = molGlucose(condG, 42, { label: 'Glucose', labelSize: 20 });
  const g2 = molGlucose(condG, 42, { label: 'Glucose', labelSize: 20 });
  const glyBond = E('line', { x1: -44, y1: -25, x2: 44, y2: -25, stroke: '#A78BFA', 'stroke-width': 8, 'stroke-linecap': 'round' }, condG);
  const glyTag = chip(condG, 'Glycosidic bond', { size: 18, fill: '#3B0764', stroke: '#A78BFA', sw: 2.5, color: '#E9D5FF' }); tr(glyTag, 0, -96);
  const wDrop = molH2O(condG, 18, { letter: true });
  const wLbl = T(condG, 0, 128, 'H₂O released!', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const condMode = chip(condG, 'CONDENSATION: Join monomers + RELEASE H₂O', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(condMode, 0, 174);
  const hydMode = chip(condG, 'HYDROLYSIS: ADD H₂O to break polymer (digestion)', { size: 20, fill: '#7C2D12', stroke: '#FB923C', sw: 2.5, color: '#FFFFFF' });
  tr(hydMode, 0, 174);

  // 6. Bond counting (n - 1) panel ('count')
  const countG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, countG);
  T(countG, 0, -162, 'COUNT THE CONDENSATION BONDS: (n − 1)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Row 1: 5 glucose -> 4 bonds -> 4 H2O
  for (let i = 0; i < 5; i++) {
    const gx = -260 + i * 86;
    const u = molGlucose(countG, 24, {}); tr(u, gx, -68);
    if (i < 4) {
      E('line', { x1: gx + 24, y1: -68, x2: gx + 62, y2: -68, stroke: '#56D69B', 'stroke-width': 5 }, countG);
      T(countG, gx + 43, -98, String(i + 1), { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
    }
  }
  const c5Chip = chip(countG, '5 units → 4 H₂O', { size: 21, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' }); tr(c5Chip, 218, -68);
  // Row 2: 8 glucose -> 7 bonds -> 7 H2O
  for (let i = 0; i < 8; i++) {
    const gx = -295 + i * 54;
    const u = molGlucose(countG, 17, {}); tr(u, gx, 42);
    if (i < 7) E('line', { x1: gx + 17, y1: 42, x2: gx + 37, y2: 42, stroke: '#F5B731', 'stroke-width': 4 }, countG);
  }
  const c8Chip = chip(countG, '8 units → 7 H₂O', { size: 21, fill: '#78350F', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' }); tr(c8Chip, 218, 42);
  T(countG, 0, 142, '**n** monomers in a row → **(n − 1)** bonds & **(n − 1)** H₂O — NEVER n!', { size: 20, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 7. Three carbohydrate size tiers ('sizes')
  const tiers = sci11Steps(d.fg, 'CARBOHYDRATE SIZE TIERS (GLYCOSIDIC BONDS)', [
    ['MONO (1)', '**Glucose, fructose, galactose** (C₆H₁₂O₆)'],
    ['DI (2)', '**Maltose** · **Sucrose** · **Lactose**'],
    ['POLY (many)', '**Starch** · **Glycogen** · **Cellulose**'],
  ], { w: 720, stroke: SCI11.sky });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ratio') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('protel') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('mono') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cond') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('count') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('sizes') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(cOrg, at('org') + 0.06, end('org') + 0.2, 775, 365);
  d.pop(ratioG, at('ratio') + 0.06, end('ratio') + 0.2, 780, 380);
  d.pop(cProt, at('protel') + 0.06, end('protel') + 0.2, 780, 370);
  d.pop(monoG, at('mono') + 0.06, end('mono') + 0.2, 780, 375);
  d.pop(condG, at('cond') + 0.06, end('cond') + 0.2, 780, 380);
  d.pop(countG, at('count') + 0.06, end('count') + 0.2, 780, 380);
  d.pop(tiers, at('sizes') + 0.06, end('sizes') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('ratio') && t <= end('ratio') + 0.3) {
      const p = P(t, at('ratio') + 0.3, 1.4, easeOut);
      mCarb.set(0.42 * p);
      mFat.set(0.95 * p);
    }
    if (t >= at('mono') && t <= end('mono') + 0.3) {
      const p = P(t, mid('mono', 0.35), 1.0, ease);
      mUnits.forEach((u, i) => {
        const spreadX = -220 + i * 110;
        const joinedX = -144 + i * 72;
        tr(u, lerp(spreadX, joinedX, p), -15 + (1 - p) * Math.sin(t * 2 + i) * 12);
      });
      mBonds.forEach(b => op(b, P(t, mid('mono', 0.55), 0.4, linear)));
    }
    if (t >= at('cond') && t <= end('cond') + 0.3) {
      const isHyd = t >= mid('cond', 0.52);
      const pJoin = isHyd ? 1 - P(t, mid('cond', 0.58), 1.0, ease) : P(t, at('cond') + 0.4, 1.1, ease);
      tr(g1, lerp(-145, -72, pJoin), -25);
      tr(g2, lerp(145, 72, pJoin), -25);
      op(glyBond, pJoin > 0.7 ? (pJoin - 0.7) / 0.3 : 0);
      op(glyTag, pJoin > 0.7 ? (pJoin - 0.7) / 0.3 : 0);
      const wy = isHyd ? lerp(110, 12, P(t, mid('cond', 0.52), 0.8, ease)) : lerp(10, 82, P(t, at('cond') + 0.9, 0.9, easeOut));
      tr(wDrop, 0, wy);
      op(wDrop, isHyd ? 1 : P(t, at('cond') + 0.7, 0.4, linear));
      setText(wLbl, isHyd ? 'Add H₂O → bond breaks!' : 'Condensation: + H₂O released!');
      op(condMode, isHyd ? 0 : 1);
      op(hydMode, isHyd ? 1 : 0);
    }
    if (t >= at('sizes')) {
      const p = (t - at('sizes')) / Math.max(1, end('sizes') - at('sizes'));
      tiers.step(1 + p * 3.2);
    }
  };
});
