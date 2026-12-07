/* Scene 5: Mineral ions — nitrate (NO3-) & magnesium (Mg2+).
   Showpieces: (A) Root Hair Active Transport Pump (ATP sparks lifting ions against the concentration gradient),
   (B) Animated 3-Culture Seedling Comparison (Culture A Complete Control vs Culture B No Nitrate vs Culture C
   No Magnesium) + Nitrate vs Magnesium Molecular Roles & Exam Distinguisher. */
scene('minerals', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. SHOWPIECE 5A: Root Hair Active Transport Panel ('uptake')
  const upPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, upPanel);
  T(upPanel, 0, -184, 'ROOT HAIR MINERAL UPTAKE — ACTIVE TRANSPORT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Soil water side (left, LOW conc) vs Root cell side (right, HIGH conc)
  E('rect', { x: -322, y: -136, width: 274, height: 256, rx: 14, fill: 'rgba(107,74,51,0.42)', stroke: '#A16207', 'stroke-width': 3 }, upPanel);
  T(upPanel, -185, -104, 'SOIL WATER (LOW conc)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  E('rect', { x: 48, y: -136, width: 274, height: 256, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, upPanel);
  T(upPanel, 185, -104, 'ROOT CELL (HIGH conc)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Membrane barrier with carrier pump
  E('rect', { x: -24, y: -136, width: 48, height: 256, rx: 8, fill: '#1E293B', stroke: '#38BDF8', 'stroke-width': 3 }, upPanel);
  // Few ions on soil side, many on root side
  [[-240, -35, 'NO₃⁻', '#A78BFA'], [-140, 35, 'Mg²⁺', '#56D69B']].forEach(([x, y, txt, col]) => {
    E('circle', { cx: x, cy: y, r: 22, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5 }, upPanel);
    T(upPanel, x, y + 6, txt, { size: 15, weight: 800, anchor: 'middle', fill: col });
  });
  [[120, -52, 'NO₃⁻', '#A78BFA'], [215, -45, 'NO₃⁻', '#A78BFA'], [155, 8, 'Mg²⁺', '#56D69B'],
   [255, 18, 'NO₃⁻', '#A78BFA'], [120, 68, 'Mg²⁺', '#56D69B'], [220, 74, 'Mg²⁺', '#56D69B']].forEach(([x, y, txt, col]) => {
    E('circle', { cx: x, cy: y, r: 19, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5 }, upPanel);
    T(upPanel, x, y + 5, txt, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
  });
  // Animated moving ion crossing uphill + ATP spark
  const pumpIon = G(upPanel);
  E('circle', { r: 22, fill: '#4C1D95', stroke: '#FFE45C', 'stroke-width': 3 }, pumpIon);
  T(pumpIon, 0, 6, 'ION', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const atpSp = spark(upPanel, 18, { color: '#FFE45C', seed: 3 }); tr(atpSp, 0, 62);
  T(upPanel, 0, 102, 'ATP', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  arrow(upPanel, -72, -16, 72, -16, { color: '#FFE45C', width: 5, head: 13 });
  T(upPanel, 0, 174, 'Moves **AGAINST gradient** using **ATP** — NEVER diffusion or osmosis!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Nitrate Molecular Card ('nitrate')
  const cNit = sci11Card(d.fg,
    '**NITRATE IONS (NO₃⁻) → AMINO ACIDS & PROTEINS**\n• Supply **nitrogen** to combine with glucose carbon skeletons\n• Builds **amino acids** → linked into **proteins**\n• Proteins are essential for **growth (new cells) & enzymes**!',
    { w: 710, size: 24, tab: 'NO₃⁻ · NITROGEN', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 3. Magnesium Molecular Card ('mag')
  const cMag = sci11Card(d.fg,
    '**MAGNESIUM IONS (Mg²⁺) → CHLOROPHYLL**\n• **Mg²⁺** sits as the **central atom** inside every **chlorophyll** molecule\n• Essential to absorb **red & blue light** for photosynthesis\n• Without Mg²⁺, chlorophyll synthesis fails → **yellow leaves (chlorosis)**!',
    { w: 710, size: 24, tab: 'Mg²⁺ · CHLOROPHYLL', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  // 4. Exam Distinguisher Compare ('dist')
  const cmpDef = sci11Compare(d.fg,
    { title: 'NO₃⁻ DEFICIENCY', col: SCI11.rose, body: '**Nitrate = Tall Protein!**\nNo nitrogen → no proteins → **STUNTED GROWTH** + **yellowing of older leaves**!' },
    { title: 'Mg²⁺ DEFICIENCY', col: SCI11.gold, body: '**Magnesium = Green Chlorophyll!**\nNo chlorophyll → **YELLOW LEAVES (chlorosis)** · Growth **less severely stunted**!' },
    { w: 720 });

  // 5. SHOWPIECE 5B: Animated 3-Culture Seedling Comparison ('ndef', 'mdef', 'culture')
  const mkPlantPanel = (title, hlIdx, footText) => {
    const g = G(d.fg);
    E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, g);
    T(g, 0, -190, title, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    const pots = [
      { cx: -218, name: 'A · COMPLETE', sub: 'Tall & healthy green\n(Control)', h: 126, leaves: ['#22C55E', '#22C55E', '#22C55E', '#22C55E'], col: '#56D69B' },
      { cx: 0, name: 'B · NO NITRATE', sub: 'STUNTED + yellow\nolder leaves', h: 66, leaves: ['#EAB308', '#EAB308', '#84CC16', '#84CC16'], col: '#FB7185' },
      { cx: 218, name: 'C · NO MAGNESIUM', sub: 'Near-normal height\nYELLOW leaves', h: 112, leaves: ['#EAB308', '#EAB308', '#CA8A04', '#4ADE80'], col: '#F5B731' },
    ];
    pots.forEach((p, idx) => {
      const dim = hlIdx !== null && hlIdx !== idx;
      const cg = G(g);
      op(cg, dim ? 0.28 : 1);
      E('rect', { x: p.cx - 98, y: -150, width: 196, height: 296, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: p.col, 'stroke-width': dim ? 2 : 3.5 }, cg);
      T(cg, p.cx, -118, p.name, { size: 17.5, weight: 800, anchor: 'middle', fill: p.col });
      // Water culture jar
      E('rect', { x: p.cx - 34, y: 24, width: 68, height: 52, rx: 8, fill: 'rgba(56,189,248,0.22)', stroke: '#93C5FD', 'stroke-width': 2.5 }, cg);
      // Stem
      E('rect', { x: p.cx - 4, y: 26 - p.h, width: 8, height: p.h, rx: 3, fill: '#4ADE80' }, cg);
      // 4 leaves along stem
      const ys = [26 - p.h * 0.28, 26 - p.h * 0.48, 26 - p.h * 0.72, 26 - p.h * 0.92];
      ys.forEach((ly, li) => {
        const side = li % 2 === 0 ? -1 : 1;
        E('ellipse', { cx: p.cx + side * 24, cy: ly, rx: 22, ry: 10, fill: p.leaves[li], stroke: '#0F172A', 'stroke-width': 1.8, transform: `rotate(${side * -18} ${p.cx + side * 24} ${ly})` }, cg);
      });
      T(cg, p.cx, 102, p.sub, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });
    });
    T(g, 0, 192, footText, { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    return g;
  };

  const pNdef = mkPlantPanel('NITRATE DEFICIENCY — STUNTED + YELLOW OLDER LEAVES', 1, 'No NO₃⁻ → no proteins for new cells → stunted growth + older-leaf chlorosis!');
  const pMdef = mkPlantPanel('MAGNESIUM DEFICIENCY — YELLOW LEAVES (CHLOROSIS)', 2, 'No Mg²⁺ → no chlorophyll (yellow), yet proteins still build → less stunted!');
  const pAll = mkPlantPanel('THREE WATER CULTURES — CONTROLLED DEFICIENCY TEST', null, 'Same light & temperature · Compare B & C against Complete Control A!');

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('nitrate') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('ndef') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'sad' } } })
    .shot(at('mag') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('mdef') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('dist') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('culture') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(upPanel, at('uptake') + 0.06, end('uptake') + 0.2, 780, 385);
  d.pop(cNit, at('nitrate') + 0.06, end('nitrate') + 0.2, 780, 375);
  d.pop(pNdef, at('ndef') + 0.06, end('ndef') + 0.2, 780, 385);
  d.pop(cMag, at('mag') + 0.06, end('mag') + 0.2, 780, 375);
  d.pop(pMdef, at('mdef') + 0.06, end('mdef') + 0.2, 780, 385);
  d.pop(cmpDef, at('dist') + 0.06, end('dist') + 0.2, 780, 380);
  d.pop(pAll, at('culture') + 0.06, end('culture') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('uptake') && t <= end('uptake') + 0.3) {
      const f = (t * 0.55) % 1;
      tr(pumpIon, lerp(-115, 115, ease(f)), -16);
      atpSp.upd(t);
    }
  };
});
