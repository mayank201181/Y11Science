/* Scene 5: Fertility, contraception & HIV/AIDS. Hormone Lever Split (FSH/LH Fertility & IVF vs
   Oestrogen/Progesterone Contraceptive Pill), 4-Group Contraception Grid, HIV Transmission vs Myth,
   and Animated HIV vs T-Helper Lymphocyte Collapse Meter + Prevention Shield. */
scene('fertility', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Rohan's Hormone Paradox ('opposite')
  const cOpp = sci11Card(d.fg,
    '**HORMONE PARADOX?!**\nHow can hormones BOTH **treat infertility** AND **prevent pregnancy** inside the contraceptive pill — when both act on the ovary?',
    { w: 700, size: 27, tab: 'BEYOND 4BI1', tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 1: Hormone Lever Split ('lever' + 'pill')
  const levG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, levG);
  T(levG, 0, -184, 'OPPOSITE HORMONES  →  OPPOSITE OUTCOMES!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left column: Fertility drugs & IVF
  const fertCol = G(levG);
  E('rect', { x: -332, y: -152, width: 318, height: 356, rx: 16, fill: 'rgba(34,197,94,0.1)', stroke: '#56D69B', 'stroke-width': 3 }, fertCol);
  T(fertCol, -173, -118, 'FERTILITY DRUGS & IVF', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const fl1 = chip(fertCol, 'Give FSH + LH', { size: 19, w: 256, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' }); tr(fl1, -173, -64);
  arrow(fertCol, -173, -36, -173, 4, { color: '#56D69B', width: 4, head: 12 });
  T(fertCol, -173, 30, 'Stimulates follicles\nto mature & **OVULATE**', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
  arrow(fertCol, -173, 72, -173, 108, { color: '#56D69B', width: 4, head: 12 });
  T(fertCol, -173, 134, '**IVF:** Eggs fertilised outside\nbody → embryo in uterus', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', boldFill: '#FFE45C', font: FB, lh: 23 });
  // Right column: Contraceptive Pill
  const pillCol = G(levG);
  E('rect', { x: 14, y: -152, width: 318, height: 356, rx: 16, fill: 'rgba(240,106,138,0.1)', stroke: '#FB7185', 'stroke-width': 3 }, pillCol);
  T(pillCol, 173, -118, 'CONTRACEPTIVE PILL', { size: 20, weight: 800, anchor: 'middle', fill: '#FB7185' });
  const pl1 = chip(pillCol, 'Give Oestrogen / Progest.', { size: 17.5, w: 266, fill: '#7F1D1D', stroke: '#FB7185', sw: 2.5, color: '#FFFFFF' }); tr(pl1, 173, -64);
  arrow(pillCol, 173, -36, 173, 4, { color: '#FB7185', width: 4, head: 12 });
  T(pillCol, 173, 30, 'High levels **INHIBIT FSH**\n& suppress **LH surge**', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB, lh: 24 });
  arrow(pillCol, 173, 72, 173, 108, { color: '#FB7185', width: 4, head: 12 });
  T(pillCol, 173, 134, '**NO OVULATION** (no egg)\n→ NO fertilisation!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FF6B6B', font: FB, lh: 23 });

  // 3. 4-Group Contraception Grid ('contra')
  const conG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, conG);
  T(conG, 0, -180, 'FOUR CONTRACEPTION GROUPS (BEYOND 4BI1)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const groups = [
    ['NATURAL', 'Abstinence or rhythm method\n(rhythm method is less reliable)', '#38BDF8', -170, -68],
    ['BARRIER (★ STI SHIELD)', 'Condom or diaphragm blocks sperm\nCondoms ALSO reduce STIs!', '#56D69B', 170, -68],
    ['CHEMICAL / HORMONAL', 'Spermicides kill/immobilise sperm\nPill, implant, injection stop ovulation', '#F59E0B', -170, 96],
    ['SURGICAL (STERILISATION)', 'Cutting & tying sperm ducts\nor oviducts (usually permanent)', '#A78BFA', 170, 96],
  ];
  groups.forEach(([hd, body, col, cx, cy]) => {
    E('rect', { x: cx - 156, y: cy - 68, width: 312, height: 136, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, conG);
    T(conG, cx, cy - 32, hd, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(conG, cx, cy + 4, body, { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });
  });

  // 4. HIV Transmission vs Casual Contact Myth ('hiv')
  const hivCmp = sci11Compare(d.fg,
    { title: 'HIV SPREADS VIA BODY FLUIDS', col: SCI11.bad, body: '• Unprotected sexual intercourse\n• Sharing contaminated needles\n• Infected blood transfusion\n• Mother → child (pregnancy, birth, breast milk)' },
    { title: 'NEVER CASUAL CONTACT!', col: SCI11.good, body: '• **NOT** handshakes or hugging\n• **NOT** sharing food or drinks\n• **NOT** toilet seats or insects\n• Other STI example: **gonorrhoea** (bacterial)' },
    { w: 720 });

  // 5. SHOWPIECE 2: HIV vs T-Helper Lymphocytes + Prevention Shield ('aids')
  const aidsG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, aidsG);
  T(aidsG, 0, -184, 'HIV  →  T-HELPER COLLAPSE  →  AIDS  (BEYOND 4BI1)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // T-helper bar meter
  const tMeter = meter(aidsG, { w: 460, h: 32, color: '#56D69B', label: 'T-Helper Lymphocyte Count (Immune Coordinator)' });
  tr(tMeter, -230, -96);
  // Animated HIV virus icons attacking
  const vDots = [];
  for (let i = 0; i < 4; i++) {
    const vg = G(aidsG);
    E('circle', { r: 15, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 2.5 }, vg);
    T(vg, 0, 5, 'HIV', { size: 11, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    vDots.push(vg);
  }
  const aidsWarn = chip(aidsG, 'AIDS: Opportunistic infections (pneumonia, TB) become fatal!', { size: 18, fill: '#7F1D1D', stroke: '#EF4444', sw: 3, color: '#FFFFFF' });
  tr(aidsWarn, 0, 22);
  // 4 Prevention shields along bottom
  T(aidsG, 0, 84, 'PREVENTION & CONTROL:', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const prevs = [
    ['Condoms', -246, 134],
    ['Clean needles', -82, 134],
    ['Screened blood', 82, 134],
    ['ART (suppresses)', 246, 134],
  ];
  prevs.forEach(([txt, x, y]) => {
    const ch = chip(aidsG, txt, { size: 14, w: 152, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#FFFFFF' });
    tr(ch, x, y);
  });
  T(aidsG, 0, 194, 'ART suppresses HIV to undetectable levels (prevents transmission, not a cure)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  d.shot(0, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('lever') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pill') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('contra') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('hiv') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('aids') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.95, mood: 'annoyed' } } });

  d.pop(cOpp, at('opposite') + 0.06, end('opposite') + 0.2, 780, 365);
  d.pop(levG, at('lever') + 0.05, end('pill') + 0.2, 780, 385);
  d.pop(conG, at('contra') + 0.05, end('contra') + 0.2, 780, 385);
  d.pop(hivCmp, at('hiv') + 0.06, end('hiv') + 0.2, 780, 380);
  d.pop(aidsG, at('aids') + 0.05, end('aids') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('lever') && t <= end('pill') + 0.3) {
      const onPill = t >= at('pill') - 0.05;
      op(fertCol, onPill ? 0.38 : 1);
      op(pillCol, onPill ? 1 : 0.38);
    }
    if (t >= at('aids') && t <= end('aids') + 0.3) {
      const drop = P(t, at('aids') + 0.25, 3.0, ease);
      tMeter.set(lerp(0.95, 0.14, drop));
      vDots.forEach((vg, i) => {
        const vx = -180 + i * 115 + Math.sin(t * 3 + i) * 14;
        const vy = -38 + Math.cos(t * 3.5 + i * 1.4) * 10;
        tr(vg, vx, vy);
      });
      op(aidsWarn, P(t, mid('aids', 0.35), 0.4, pop));
    }
  };
});
