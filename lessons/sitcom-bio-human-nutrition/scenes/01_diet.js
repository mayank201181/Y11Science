/* Scene 1: Balanced diet, deficiencies & energy requirements.
   Visuals: 7-Component Nutrition Dashboard, Macronutrient kcal/g Energy Comparison,
   3-Card Deficiency Detective Board (Scurvy / Rickets / Anaemia), Fibre & Water Split Panel,
   BMR & Energy Factors Gauge, and Malnutrition Undernutrition-vs-Overnutrition Seesaw. */
scene('diet', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Seven Components Balanced Diet Dashboard ('bal')
  const balPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, balPanel);
  T(balPanel, 0, -190, 'BALANCED DIET — SEVEN NUTRIENT CLASSES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const classes = [
    ['1. Carbohydrates', 'Main energy fuel', '#F59E0B', -170, -122],
    ['2. Fats (Lipids)', 'Energy store · Membranes', '#FB923C', 170, -122],
    ['3. Proteins', 'Growth · Repair · Enzymes', '#A78BFA', -170, -42],
    ['4. Vitamins', 'A sight · C gums · D bones', '#56D69B', 170, -42],
    ['5. Minerals', 'Calcium · Iron', '#38BDF8', -170, 38],
    ['6. Dietary Fibre', 'Cellulose · Peristalsis', '#F472B6', 170, 38],
    ['7. Water', 'Solvent · Transport · Sweat', '#2DD4BF', 0, 118],
  ];
  const clsEls = classes.map(([name, desc, col, x, y]) => {
    const cg = G(balPanel); tr(cg, x, y);
    E('rect', { x: -158, y: -30, width: 316, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, 0, -4, name, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 20, desc, { size: 16.5, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return cg;
  });
  const warnChip = chip(balPanel, 'TRAP: Starch & glucose are carbs — NOT separate classes!', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FECACA' });
  tr(warnChip, 0, 192);

  // 2. Macronutrients Energy Density + Protein Polymer ('macro')
  const macroPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, macroPanel);
  T(macroPanel, 0, -184, 'MACRONUTRIENTS — FUEL, STORE & STRUCTURE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Carb bar (4 kcal/g)
  T(macroPanel, -318, -124, 'CARBOHYDRATES (bread, rice, pasta)', { size: 20, weight: 800, fill: '#F5B731' });
  E('rect', { x: -318, y: -110, width: 520, height: 34, rx: 10, fill: '#0B2230', stroke: C.line, 'stroke-width': 2 }, macroPanel);
  const carbBar = E('rect', { x: -318, y: -110, width: 10, height: 34, rx: 10, fill: '#F5B731' }, macroPanel);
  T(macroPanel, 218, -86, '4 kcal/g', { size: 22, weight: 800, fill: '#FFE45C' });
  // Fat bar (9 kcal/g — ~2x)
  T(macroPanel, -318, -42, 'FATS / LIPIDS (butter, oils, nuts) — ~2× ENERGY!', { size: 20, weight: 800, fill: '#FB923C' });
  E('rect', { x: -318, y: -28, width: 520, height: 34, rx: 10, fill: '#0B2230', stroke: C.line, 'stroke-width': 2 }, macroPanel);
  const fatBar = E('rect', { x: -318, y: -28, width: 10, height: 34, rx: 10, fill: '#FB923C' }, macroPanel);
  T(macroPanel, 218, -4, '9 kcal/g', { size: 22, weight: 800, fill: '#FDBA74' });
  T(macroPanel, -318, 28, 'Concentrated energy store · Cell membranes · Thermal insulation', { size: 17.5, weight: 600, fill: '#CBD5E1', font: FB });
  // Protein chain box
  E('rect', { x: -318, y: 58, width: 636, height: 138, rx: 16, fill: 'rgba(139,92,246,0.16)', stroke: '#A78BFA', 'stroke-width': 3 }, macroPanel);
  T(macroPanel, -296, 92, 'PROTEINS (meat, eggs, fish, legumes, dairy)', { size: 21, weight: 800, fill: '#DDD6FE' });
  // Amino acid chain beads
  const aaCols = ['#F472B6', '#38BDF8', '#56D69B', '#F5B731', '#FB923C', '#A78BFA', '#38BDF8', '#56D69B'];
  for (let i = 0; i < 8; i++) {
    const bx = -255 + i * 72;
    if (i < 7) E('line', { x1: bx + 16, y1: 128, x2: bx + 56, y2: 128, stroke: '#CBD5E1', 'stroke-width': 4 }, macroPanel);
    E('circle', { cx: bx, cy: 128, r: 16, fill: ball(aaCols[i], '#1E293B'), stroke: '#FFFFFF', 'stroke-width': 1.5 }, macroPanel);
  }
  T(macroPanel, 0, 174, 'Built from **amino acids** → Growth · Repair · Enzymes · Hormones', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Deficiency Detective Board (shared across 'vitc', 'vitd', 'iron')
  const defPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, defPanel);
  T(defPanel, 0, -190, 'DEFICIENCY DETECTIVE BOARD — VITAMINS & MINERALS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const defCards = [
    { cx: -224, col: '#FB923C', badge: 'VITAMIN C', sub: 'Ascorbic acid', role: 'Collagen synthesis\n(connective tissue)', dis: 'SCURVY', symp: 'Bleeding gums\nSlow healing', src: 'Citrus · Peppers' },
    { cx: 0,    col: '#38BDF8', badge: 'VITAMIN D + Ca', sub: 'Calciferol + Calcium', role: 'Ca absorption &\nbone mineralisation', dis: 'RICKETS', symp: 'Soft, deformed\nbones in kids', src: 'Sunlight · Oily fish\nDairy · Greens' },
    { cx: 224,  col: '#FB7185', badge: 'IRON (Fe)', sub: 'Mineral ion', role: 'Builds haemoglobin\nin red blood cells', dis: 'ANAEMIA', symp: 'Less O₂ carried\nTired · Breathless', src: 'Red meat · Spinach\nLentils' },
  ].map(c => {
    const g = G(defPanel); tr(g, c.cx, -18);
    const box = E('rect', { x: -102, y: -140, width: 204, height: 298, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: c.col, 'stroke-width': 3 }, g);
    E('rect', { x: -102, y: -140, width: 204, height: 44, rx: 14, fill: c.col, opacity: 0.25 }, g);
    T(g, 0, -110, c.badge, { size: 20, weight: 800, anchor: 'middle', fill: c.col });
    T(g, 0, -76, c.sub, { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(g, 0, -44, c.role, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 21 });
    E('rect', { x: -86, y: 2, width: 172, height: 34, rx: 9, fill: '#7F1D1D', stroke: '#FF6B6B', 'stroke-width': 2 }, g);
    T(g, 0, 26, c.dis, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, 62, c.symp, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB, lh: 21 });
    T(g, 0, 118, c.src, { size: 15, weight: 600, anchor: 'middle', fill: '#56D69B', font: FB, lh: 19 });
    return { g, box, cx: c.cx };
  });
  const defFoot = T(defPanel, 0, 194, '', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Fibre & Water Split Panel ('fibre')
  const fwPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, fwPanel);
  T(fwPanel, 0, -180, 'DIETARY FIBRE & WATER — NOT DIGESTED, VITAL JOBS', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Fibre
  E('rect', { x: -328, y: -142, width: 314, height: 332, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 3 }, fwPanel);
  T(fwPanel, -171, -104, 'DIETARY FIBRE', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fwPanel, -171, -74, 'Plant cellulose (roughage)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const zChip = chip(fwPanel, 'ZERO HUMAN CELLULASE!', { size: 17.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FECACA' });
  tr(zChip, -171, -24);
  T(fwPanel, -171, 30, '• NOT digested for glucose!\n• Adds bulk to faeces\n• Stimulates **peristalsis**\n• Prevents constipation', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 30 });
  // Right: Water
  E('rect', { x: 14, y: -142, width: 314, height: 332, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, fwPanel);
  T(fwPanel, 171, -104, 'WATER (H₂O)', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Animated water drop icon
  const wDrop = E('path', { d: 'M171,-78 Q195,-44 195,-26 A24,24 0 1,1 147,-26 Q147,-44 171,-78 Z', fill: ball('#38BDF8', '#0284C7'), stroke: '#BAE6FD', 'stroke-width': 2.5 }, fwPanel);
  T(fwPanel, 171, 30, '• Solvent for all reactions\n• Transport in blood & lymph\n• Cooling via sweating\n• Yields **zero energy**', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 30 });

  // 5. BMR & Daily Energy Requirements ('bmr')
  const bmrPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, bmrPanel);
  T(bmrPanel, 0, -184, 'ENERGY REQUIREMENTS & BASAL METABOLIC RATE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bmrChip = chip(bmrPanel, 'BMR = Energy used for vital functions at rest', { size: 19, fill: '#1E3A5F', stroke: '#38BDF8', sw: 2.5, color: '#E0F2FE' });
  tr(bmrChip, 0, -134);
  // Two columns: Biological vs Lifestyle
  E('rect', { x: -326, y: -88, width: 312, height: 226, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, bmrPanel);
  T(bmrPanel, -170, -54, 'BIOLOGICAL FACTORS', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(bmrPanel, -306, -16, '• **Age:** Youth need more/kg\n   for growth (falls in old age)\n• **Sex:** Males ↑ muscle & BMR\n• **Body size:** More cells', { size: 18, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 29 });
  E('rect', { x: 14, y: -88, width: 312, height: 226, rx: 16, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 2.5 }, bmrPanel);
  T(bmrPanel, 170, -54, 'LIFESTYLE & CONDITIONS', { size: 20, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(bmrPanel, 34, -16, '• **Activity:** Athletes can\n   exceed **4,000 kcal/day**\n• **Late pregnancy:** **+200 kcal**\n• **Climate:** Cold ↑ demand', { size: 18, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 29 });
  const engBar = meter(bmrPanel, { w: 580, h: 24, color: '#F59E0B', label: 'Desk worker (~2,000 kcal)  →  Endurance athlete (>4,000 kcal)', labelSize: 18, labelFill: '#CBD5E1' });
  tr(engBar, -290, 176);

  // 6. Malnutrition Seesaw ('mal')
  const malPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, malPanel);
  T(malPanel, 0, -180, 'MALNUTRITION = ANY UNBALANCED DIET', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated seesaw beam
  const beamG = G(malPanel); tr(beamG, 0, 118);
  E('rect', { x: -240, y: -8, width: 480, height: 16, rx: 8, fill: '#F5B731', stroke: SC_INK, 'stroke-width': 2.5 }, beamG);
  E('polygon', { points: '-36,178 36,178 0,126', fill: '#94A3B8', stroke: SC_INK, 'stroke-width': 3 }, malPanel);
  // Two columns above beam
  E('rect', { x: -328, y: -136, width: 312, height: 220, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, malPanel);
  T(malPanel, -172, -98, 'UNDERNUTRITION', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(malPanel, -172, -56, 'Too little food or nutrient:\n• Protein lack → **Kwashiorkor**\n• Total food lack → **Marasmus**\n• Deficiency diseases', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 30 });
  E('rect', { x: 16, y: -136, width: 312, height: 220, rx: 16, fill: 'rgba(244,63,94,0.14)', stroke: '#FB7185', 'stroke-width': 3 }, malPanel);
  T(malPanel, 172, -98, 'OVERNUTRITION', { size: 22, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(malPanel, 172, -56, 'Excess energy intake:\n• Stored as fat → **Obesity**\n• ↑ Risk of **Type 2 diabetes**\n• ↑ Risk of **Heart disease**', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB, lh: 30 });
  T(malPanel, 0, 204, 'Exam trap: Malnutrition is NOT just starvation — it includes excess intake!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('macro') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('vitc') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('vitd') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('iron') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('fibre') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('bmr') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('mal') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(balPanel, at('bal') + 0.05, end('bal') + 0.2, 780, 385);
  d.pop(macroPanel, at('macro') + 0.05, end('macro') + 0.2, 780, 385);
  d.pop(defPanel, at('vitc') + 0.05, end('iron') + 0.2, 780, 385);
  d.pop(fwPanel, at('fibre') + 0.05, end('fibre') + 0.2, 785, 380);
  d.pop(bmrPanel, at('bmr') + 0.05, end('bmr') + 0.2, 780, 385);
  d.pop(malPanel, at('mal') + 0.05, end('mal') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('bal') && t <= end('bal') + 0.3) {
      clsEls.forEach((el, i) => op(el, P(t, at('bal') + 0.1 + i * 0.32, 0.35, pop)));
    }
    if (t >= at('macro') && t <= end('macro') + 0.3) {
      attr(carbBar, 'width', lerp(10, 230, P(t, at('macro') + 0.2, 0.8)));
      attr(fatBar, 'width', lerp(10, 515, P(t, mid('macro', 0.32), 0.9)));
    }
    if (t >= at('vitc') && t <= end('iron') + 0.3) {
      const idx = t >= at('iron') - 0.05 ? 2 : (t >= at('vitd') - 0.05 ? 1 : 0);
      defCards.forEach((c, i) => {
        const active = i === idx;
        op(c.g, active ? 1 : 0.42);
        tr(c.g, c.cx, active ? -24 : -16, active ? 1.04 : 0.96);
      });
      const notes = [
        '1700s sailors lacked Vitamin C → weak collagen → bleeding gums (scurvy)!',
        'Vitamin D lets gut absorb Calcium → strong mineralised bones & muscle contraction',
        'Anaemia = low haemoglobin → less O₂ for respiration → tiredness & breathlessness',
      ];
      setText(defFoot, notes[idx]);
    }
    if (t >= at('fibre') && t <= end('fibre') + 0.3) {
      tr(wDrop, 0, Math.sin(t * 3.5) * 4);
    }
    if (t >= at('bmr') && t <= end('bmr') + 0.3) {
      engBar.set(0.35 + 0.62 * P(t, mid('bmr', 0.35), 1.4));
    }
    if (t >= at('mal') && t <= end('mal') + 0.3) {
      tr(beamG, 0, 118, 1, Math.sin(t * 2.2) * 7);
    }
  };
});
