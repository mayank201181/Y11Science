/* Scene 3: Human reproductive systems & gametes. Male & Female anatomy maps, Animated Sperm
   (acrosome + pulsing mitochondria + beating flagellum) vs Egg (yolk + hardening jelly coat preventing
   polyspermy), Animated Oviduct Fertilisation (23+23=46) -> Mitosis -> Uterus Implantation, and Puberty. */
scene('humans', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Male Reproductive Pathway ('male')
  const maleG = sci11Steps(d.fg, 'MALE REPRODUCTIVE SYSTEM — PATHWAY', [
    ['TESTES', 'In cooler **scrotum** · make **sperm** & **testosterone**'],
    ['SPERM DUCT', 'Vas deferens carries sperm toward urethra'],
    ['GLANDS', 'Prostate & seminal vesicles add fluid → **semen**'],
    ['URETHRA', 'In **penis** · carries semen OR urine (never both!)'],
  ], { w: 710, stroke: SCI11.sky });

  // 2. Female Reproductive Schematic ('female')
  const femG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, femG);
  T(femG, 0, -184, 'FEMALE REPRODUCTIVE SYSTEM', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Central uterus
  E('path', { d: 'M-64,-72 Q-78,12 -32,62 L-22,94 L22,94 L32,62 Q78,12 64,-72 Q0,-96 -64,-72 Z', fill: 'rgba(240,106,138,0.22)', stroke: '#F06A8A', 'stroke-width': 4.5 }, femG);
  // Endometrium inner lining
  E('path', { d: 'M-48,-58 Q-58,8 -22,48 L22,48 Q58,8 48,-58 Q0,-76 -48,-58 Z', fill: 'rgba(239,68,68,0.34)', stroke: '#FB7185', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, femG);
  // Cervix + vagina
  E('rect', { x: -20, y: 94, width: 40, height: 74, rx: 8, fill: 'rgba(240,106,138,0.18)', stroke: '#F06A8A', 'stroke-width': 3.5 }, femG);
  // Left & right oviducts
  E('path', { d: 'M-62,-56 Q-130,-96 -172,-32', fill: 'none', stroke: '#FBBF24', 'stroke-width': 12, 'stroke-linecap': 'round' }, femG);
  E('path', { d: 'M62,-56 Q130,-96 172,-32', fill: 'none', stroke: '#FBBF24', 'stroke-width': 12, 'stroke-linecap': 'round' }, femG);
  // Ovaries
  E('ellipse', { cx: -162, cy: -8, rx: 28, ry: 20, fill: '#A78BFA', stroke: '#EDE9FE', 'stroke-width': 3 }, femG);
  E('ellipse', { cx: 162, cy: -8, rx: 28, ry: 20, fill: '#A78BFA', stroke: '#EDE9FE', 'stroke-width': 3 }, femG);
  // Crisp labels (all well inside ±355 panel bounds)
  labelLine(femG, -196, -108, -120, -76, 'Oviduct (ciliated)', { size: 18, fill: '#FDE68A', line: '#FBBF24', anchor: 'end' });
  labelLine(femG, -196, 36, -162, 6, 'Ovary (eggs)', { size: 18, fill: '#DDD6FE', line: '#A78BFA', anchor: 'end' });
  labelLine(femG, 178, -108, 42, -56, 'Uterus (womb)', { size: 18, fill: '#FDA4AF', line: '#F06A8A', anchor: 'start' });
  labelLine(femG, 178, 36, 32, 18, 'Endometrium', { size: 18, fill: '#FCA5A5', line: '#EF4444', anchor: 'start' });
  labelLine(femG, 178, 102, 22, 92, 'Cervix', { size: 18, fill: '#E2E8F0', line: '#94A3B8', anchor: 'start' });
  labelLine(femG, 178, 152, 22, 140, 'Vagina', { size: 18, fill: '#E2E8F0', line: '#94A3B8', anchor: 'start' });

  // 3. Animated Sperm Blueprint ('sperm')
  const spermG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, spermG);
  T(spermG, 0, -180, 'SPERM (MALE GAMETE) — ADAPTATIONS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Head at x = -190
  E('ellipse', { cx: -182, cy: -16, rx: 68, ry: 40, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 4 }, spermG);
  // Acrosome cap at left front tip
  E('path', { d: 'M-250,-16 Q-242,-54 -204,-52 Q-222,-16 -204,20 Q-242,22 -250,-16 Z', fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2.5 }, spermG);
  // Haploid nucleus (23)
  E('ellipse', { cx: -168, cy: -16, rx: 32, ry: 22, fill: '#A78BFA', stroke: '#EDE9FE', 'stroke-width': 2.5 }, spermG);
  T(spermG, -168, -10, 'n = 23', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Midpiece packed with mitochondria
  E('rect', { x: -114, y: -38, width: 108, height: 44, rx: 14, fill: 'rgba(255,148,102,0.18)', stroke: '#FF9466', 'stroke-width': 3 }, spermG);
  const sm1 = mitochondrion(spermG, 44, 18, { glow: true, folds: 3 }); tr(sm1, -82, -26);
  const sm2 = mitochondrion(spermG, 44, 18, { glow: true, folds: 3 }); tr(sm2, -40, -8);
  const sAtp = spark(spermG, 15, { color: '#FFE45C', seed: 3 }); tr(sAtp, -60, -58);
  // Animated flagellum tail
  const sTail = E('path', { d: '', fill: 'none', stroke: '#38BDF8', 'stroke-width': 7, 'stroke-linecap': 'round' }, spermG);
  // 4 callouts
  T(spermG, -236, -96, 'Acrosome\n(digestive enzymes)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDE68A', lh: 21 });
  T(spermG, -46, -96, 'Midpiece: many\nMitochondria (ATP)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF9466', lh: 21 });
  T(spermG, 178, -88, 'Long Flagellum\n(swims to egg)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 21 });
  T(spermG, 0, 118, 'Streamlined head + **haploid nucleus (23)** + **ATP** swimming propulsion', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 4. Animated Egg Blueprint ('egg')
  const eggG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, eggG);
  T(eggG, 0, -180, 'EGG CELL (OVUM) — ADAPTATIONS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Outer jelly coat (hardens!)
  const jellyRing = E('circle', { cx: -152, cy: -8, r: 100, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 8, 'stroke-dasharray': '12 6' }, eggG);
  // Cytoplasm + yolk food reserves
  E('circle', { cx: -152, cy: -8, r: 82, fill: ball('#FDE68A', '#D97706'), opacity: 0.42 }, eggG);
  E('circle', { cx: -152, cy: -8, r: 82, fill: 'none', stroke: '#F06A8A', 'stroke-width': 4 }, eggG);
  [[-186, -42], [-114, -48], [-192, 28], [-110, 30], [-152, 48]].forEach(([yx, yy]) => {
    E('circle', { cx: yx, cy: yy, r: 9, fill: '#FBBF24', opacity: 0.8 }, eggG);
  });
  // Haploid nucleus
  E('circle', { cx: -152, cy: -14, r: 28, fill: '#A78BFA', stroke: '#EDE9FE', 'stroke-width': 3 }, eggG);
  T(eggG, -152, -8, 'n = 23', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Extra sperm bouncing off hardened jelly coat (between egg right edge -52 and callouts left edge +41!)
  const extraSp = G(eggG);
  E('ellipse', { cx: 0, cy: 0, rx: 13, ry: 6.5, fill: '#38BDF8' }, extraSp);
  E('line', { x1: 13, y1: 0, x2: 34, y2: 0, stroke: '#38BDF8', 'stroke-width': 3 }, extraSp);
  // Right callouts
  const eTags = [
    ['Large + Yolk reserves', 'Nourishes early embryo', '#FDE68A', 185, -88],
    ['Haploid nucleus (23)', 'Restores 46 on fusion', '#DDD6FE', 185, -8],
    ['Jelly coat HARDENS', 'Blocks extra sperm (polyspermy!)', '#56D69B', 185, 72],
  ];
  eTags.forEach(([hd, sub, col, cx, cy]) => {
    E('rect', { x: cx - 144, y: cy - 34, width: 288, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, eggG);
    T(eggG, cx, cy - 6, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(eggG, cx, cy + 20, sub, { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  const hardenPill = chip(eggG, 'JELLY COAT HARDENED — POLYSPERMY BLOCKED!', { size: 17.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(hardenPill, 0, 178);

  // 5. SHOWPIECE: Oviduct Fertilisation (23+23=46) -> Mitosis -> Uterus Implantation ('oviduct' + 'implant')
  const jourG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, jourG);
  T(jourG, 0, -190, 'OVIDUCT FERTILISATION  →  UTERUS IMPLANTATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Ovary -> curved Oviduct -> Right: Uterus with red endometrium
  E('ellipse', { cx: -275, cy: 18, rx: 38, ry: 26, fill: '#A78BFA', stroke: '#EDE9FE', 'stroke-width': 3 }, jourG);
  T(jourG, -275, 68, 'Ovary', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  // Wide oviduct channel
  E('path', { d: 'M-250,-16 Q-145,-120 -20,-42 L90,-42', fill: 'none', stroke: 'rgba(251,191,36,0.3)', 'stroke-width': 42, 'stroke-linecap': 'round' }, jourG);
  E('path', { d: 'M-250,-16 Q-145,-120 -20,-42 L90,-42', fill: 'none', stroke: '#FBBF24', 'stroke-width': 4, 'stroke-dasharray': '6 5' }, jourG);
  T(jourG, -108, -110, 'OVIDUCT (Fallopian tube)', { size: 19, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  // Right: Uterus box + plush endometrium lining
  E('path', { d: 'M92,-102 Q265,-118 286,28 Q265,144 102,134 Q82,66 92,-102 Z', fill: 'rgba(240,106,138,0.22)', stroke: '#F06A8A', 'stroke-width': 4 }, jourG);
  E('path', { d: 'M242,-86 Q278,18 238,118', fill: 'none', stroke: '#EF4444', 'stroke-width': 16, 'stroke-linecap': 'round' }, jourG);
  T(jourG, 188, -118, 'UTERUS (Endometrium)', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  // Fertilisation zone highlight inside oviduct
  const fertDot = G(jourG); tr(fertDot, -115, -62);
  E('circle', { r: 28, fill: glow('#FFE45C') }, fertDot);
  E('circle', { r: 17, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, fertDot);
  T(fertDot, 0, 5, '46', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Travelling dividing embryo (mitosis) -> implants on endometrium
  const embG = G(jourG);
  [[-9, -7], [9, -7], [-9, 9], [9, 9]].forEach(([ex, ey]) => {
    E('circle', { cx: ex, cy: ey, r: 9.5, fill: '#A78BFA', stroke: '#FEF08A', 'stroke-width': 2 }, embG);
  });
  // Red stamp FERTILISATION = OVIDUCT! (positioned cleanly right of Ovary label)
  const ovStamp = G(jourG); tr(ovStamp, -26, 86, 0.68, -4);
  E('rect', { x: -215, y: -32, width: 430, height: 64, rx: 10, fill: 'rgba(127,29,29,0.92)', stroke: '#EF4444', 'stroke-width': 5 }, ovStamp);
  T(ovStamp, 0, 10, 'FERTILISATION = OVIDUCT!', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const jFoot = T(jourG, 0, 198, '', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Puberty secondary sexual characteristics ('puberty' + 'oestpub')
  const pubCmp = sci11Compare(d.fg,
    { title: 'TESTOSTERONE (Males)', col: SCI11.sky, body: '• Deeper voice\n• Facial, body & pubic hair\n• Muscle development\n• Sperm production begins' },
    { title: 'OESTROGEN (Females)', col: SCI11.rose, body: '• Breast development\n• Widening of hips\n• Pubic & underarm hair\n• Growth of ovaries/uterus & **menstruation**' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('female') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('sperm') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('egg') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('oviduct') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('implant') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('puberty') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('oestpub') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(maleG, at('male') + 0.05, end('male') + 0.2, 780, 380);
  d.pop(femG, at('female') + 0.05, end('female') + 0.2, 780, 385);
  d.pop(spermG, at('sperm') + 0.05, end('sperm') + 0.2, 780, 385);
  d.pop(eggG, at('egg') + 0.05, end('egg') + 0.2, 780, 385);
  d.pop(jourG, at('oviduct') + 0.05, end('implant') + 0.2, 780, 385);
  d.pop(pubCmp, at('puberty') + 0.06, end('oestpub') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('male') && t <= end('male') + 0.3) {
      maleG.step(1 + 3.5 * P(t, at('male') + 0.2, Math.max(1.5, end('male') - at('male') - 0.8), linear));
    }
    if (t >= at('sperm') && t <= end('sperm') + 0.3) {
      sm1.upd(t); sm2.upd(t); sAtp.upd(t);
      let td = 'M-6,-16 ';
      for (let x = 0; x <= 290; x += 10) {
        const y = -16 + Math.sin(x * 0.048 - t * 11) * (5 + x * 0.12);
        td += `L${(-6 + x).toFixed(1)},${y.toFixed(1)} `;
      }
      attr(sTail, 'd', td);
    }
    if (t >= at('egg') && t <= end('egg') + 0.3) {
      const hp = P(t, mid('egg', 0.45), 0.5, linear);
      attr(jellyRing, 'stroke', hp > 0.3 ? '#56D69B' : '#38BDF8');
      attr(jellyRing, 'stroke-dasharray', hp > 0.3 ? 'none' : '12 6');
      const bx = -24 + Math.abs(Math.sin(t * 3.5)) * 22;
      tr(extraSp, bx, -14);
      op(hardenPill, clamp(hp * 2));
    }
    if (t >= at('oviduct') && t <= end('implant') + 0.3) {
      const onImp = t >= at('implant') - 0.05;
      const stP = P(t, at('oviduct') + 0.35, 0.35, pop);
      op(ovStamp, clamp(stP * 2));
      tr(ovStamp, -26, 86, Math.max(0.01, 0.68 * stP), -4);
      const mp = onImp ? P(t, at('implant') + 0.15, Math.max(1.8, end('implant') - at('implant') - 0.6), ease) : 0;
      op(embG, onImp ? 1 : 0);
      tr(embG, lerp(-95, 224, mp), lerp(-58, 12, mp), 0.85 + 0.25 * mp);
      setText(jFoot, onImp
        ? 'MITOSIS (keeps 46!) → Embryo IMPLANTS in uterus (6–10 days)'
        : 'Sperm (23) + Egg (23) → Zygote (46) in OVIDUCT — NEVER uterus!');
    }
  };
});
