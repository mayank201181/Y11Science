/* Scene 1: Asexual vs sexual reproduction. Bespoke Clone Factory, Haploid->Diploid Fusion,
   Meiosis 8-Million Allele Shuffle, Animated Potato Blight Pathogen Wave, and Compare Cards. */
scene('asexual', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Asexual Clone Factory panel ('def')
  const asexG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, asexG);
  T(asexG, 0, -180, 'ASEXUAL REPRODUCTION — IDENTICAL CLONES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 1 parent -> mitosis -> 2 identical clones
  const pOrb = G(asexG); tr(pOrb, -210, -55);
  E('circle', { r: 46, fill: ball('#22C55E', '#15803D'), stroke: '#BBF7D0', 'stroke-width': 3 }, pOrb);
  T(pOrb, 0, 6, '1 Parent', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(asexG, -152, -55, -24, -55, { color: '#FFE45C', width: 5, head: 14 });
  T(asexG, -88, -76, 'MITOSIS', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(asexG, -88, -26, '0 gametes', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const cOrb1 = G(asexG); tr(cOrb1, 46, -98);
  const cOrb2 = G(asexG); tr(cOrb2, 46, -10);
  [cOrb1, cOrb2].forEach(o => {
    E('circle', { r: 34, fill: ball('#22C55E', '#15803D'), stroke: '#BBF7D0', 'stroke-width': 3 }, o);
    T(o, 0, 6, 'Clone', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  const idBadge = chip(asexG, '100% IDENTICAL CLONES', { size: 16.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(idBadge, 212, -55);
  // 4 example chips along bottom
  const exs = [
    ['Bacteria: binary fission', -168, 76],
    ['Yeast: budding', 168, 76],
    ['Strawberries: runners', -168, 146],
    ['Potatoes: tubers', 168, 146],
  ];
  exs.forEach(([txt, x, y]) => {
    const ch = chip(asexG, txt, { size: 19, w: 300, fill: 'rgba(255,255,255,0.07)', stroke: '#38BDF8', sw: 2.5, color: '#E2E8F0' });
    tr(ch, x, y);
  });

  // 2. Sexual Fusion diagram ('sex')
  const sexG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, sexG);
  T(sexG, 0, -174, 'SEXUAL REPRODUCTION — GAMETE FUSION', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gamM = G(sexG);
  E('circle', { r: 48, fill: ball('#38BDF8', '#0284C7'), stroke: '#BAE6FD', 'stroke-width': 3 }, gamM);
  T(gamM, 0, -4, 'Gamete 1', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gamM, 0, 20, 'Haploid (n)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C' });
  const gamF = G(sexG);
  E('circle', { r: 48, fill: ball('#F06A8A', '#BE185D'), stroke: '#FBCFE8', 'stroke-width': 3 }, gamF);
  T(gamF, 0, -4, 'Gamete 2', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gamF, 0, 20, 'Haploid (n)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C' });
  const zygG = G(sexG); tr(zygG, 0, -14);
  const zygGlow = E('circle', { r: 96, fill: glow('#FFE45C') }, zygG);
  E('circle', { r: 64, fill: ball('#A78BFA', '#6D28D9'), stroke: '#FFE45C', 'stroke-width': 4 }, zygG);
  T(zygG, 0, -6, 'ZYGOTE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(zygG, 0, 20, 'Diploid (2n)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sexG, 0, 114, 'Two **haploid gametes** fuse → **diploid zygote** (two sets of chromosomes)', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(sexG, 0, 156, 'Offspring inherit alleles from BOTH gametes → **GENETIC VARIATION!**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#38BDF8', font: FB });

  // 3. Meiosis 8-Million Allele Shuffle ('meio')
  const meioG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, meioG);
  T(meioG, 0, -174, 'WHY DO OFFSPRING VARY? MEIOSIS + FERTILISATION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated pair of crossing-over chromosomes on left
  const chrG = G(meioG); tr(chrG, -195, -24);
  E('rect', { x: -42, y: -74, width: 24, height: 148, rx: 12, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 3 }, chrG);
  E('rect', { x: 18, y: -74, width: 24, height: 148, rx: 12, fill: '#F06A8A', stroke: '#FCE7F3', 'stroke-width': 3 }, chrG);
  // Swapped tips representing crossing over
  E('rect', { x: -42, y: 26, width: 24, height: 48, rx: 10, fill: '#F06A8A' }, chrG);
  E('rect', { x: 18, y: 26, width: 24, height: 48, rx: 10, fill: '#38BDF8' }, chrG);
  T(chrG, 0, 102, 'Crossing over etc.\n(beyond 4BI1)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB, lh: 22 });
  arrow(meioG, -120, -24, -22, -24, { color: '#FFE45C', width: 5, head: 14 });
  // 4 varied gamete circles on right
  const gCols = ['#38BDF8', '#F06A8A', '#56D69B', '#F59E0B'];
  const gamDots = gCols.map((col, i) => {
    const gx = 55 + (i % 2) * 155, gy = -82 + Math.floor(i / 2) * 108;
    const gg = G(meioG); tr(gg, gx, gy);
    E('circle', { r: 36, fill: ball(col, '#1E293B'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, gg);
    T(gg, 0, 6, 'n = 23', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return gg;
  });
  const mBadge = chip(meioG, '23 pairs → > 8,000,000 GAMETE TYPES + RANDOM FERTILISATION', { size: 17.5, fill: '#3B0764', stroke: '#C4B5FD', sw: 2.5, color: '#FFE45C' });
  tr(mBadge, 0, 158);

  // 4. Asexual advantages card ('adv')
  const cAdv = sci11Card(d.fg,
    '**ASEXUAL ADVANTAGES (STABLE ENVIRONMENT):**\n• **Rapid** population growth — no mate needed\n• **All** offspring can reproduce\n• Preserves prized, well-adapted **high-yield genotype**',
    { w: 710, size: 25, tab: 'CLONE ADVANTAGE', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  // 5. SHOWPIECE: Animated Potato Blight Wave ('blight')
  const blightG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.bad, 'stroke-width': 4 }, blightG);
  T(blightG, 0, -186, 'PATHOGEN TEST: POTATO CLONES vs SEXUAL VARIATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top strip: Cloned potato field
  E('rect', { x: -322, y: -154, width: 644, height: 146, rx: 14, fill: 'rgba(239,68,68,0.08)', stroke: '#F87171', 'stroke-width': 2.5 }, blightG);
  T(blightG, -304, -126, 'ASEXUAL POTATO CLONES (Zero variation — identical susceptibility)', { size: 18, weight: 800, fill: '#FCA5A5', font: FB });
  const clonePlants = [];
  for (let i = 0; i < 6; i++) {
    const px = -252 + i * 100, py = -54;
    const pg = G(blightG); tr(pg, px, py);
    E('line', { x1: 0, y1: 30, x2: 0, y2: -10, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, pg);
    const crown = E('circle', { cx: 0, cy: -18, r: 22, fill: '#22C55E', stroke: '#BBF7D0', 'stroke-width': 2.5 }, pg);
    const xMark = cross(pg, 12, '#EF4444'); tr(xMark, 0, -18); op(xMark, 0);
    clonePlants.push({ x: px, crown, xMark });
  }
  // Bottom strip: Varied sexual population
  E('rect', { x: -322, y: 12, width: 644, height: 146, rx: 14, fill: 'rgba(34,197,94,0.08)', stroke: '#56D69B', 'stroke-width': 2.5 }, blightG);
  T(blightG, -304, 40, 'SEXUAL POPULATION (Genetic variation — some carry resistant alleles!)', { size: 18, weight: 800, fill: '#56D69B', font: FB });
  const varCols = ['#22C55E', '#38BDF8', '#A78BFA', '#22C55E', '#F59E0B', '#22C55E'];
  const varRes = [false, true, false, true, false, true];
  const sexPlants = [];
  for (let i = 0; i < 6; i++) {
    const px = -252 + i * 100, py = 112;
    const pg = G(blightG); tr(pg, px, py);
    E('line', { x1: 0, y1: 30, x2: 0, y2: -10, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, pg);
    const crown = E('circle', { cx: 0, cy: -18, r: 22, fill: varCols[i], stroke: '#FFFFFF', 'stroke-width': 2.5 }, pg);
    const xMark = cross(pg, 12, '#EF4444'); tr(xMark, 0, -18); op(xMark, 0);
    const okMark = tick(pg, 12, '#FFE45C'); tr(okMark, 0, -18); op(okMark, 0);
    sexPlants.push({ x: px, crown, xMark, okMark, res: varRes[i] });
  }
  // Sweeping red BLIGHT wave bar
  const waveBar = G(blightG);
  E('rect', { x: -12, y: -154, width: 24, height: 312, rx: 8, fill: 'rgba(239,68,68,0.45)', stroke: '#FF6B6B', 'stroke-width': 3 }, waveBar);
  E('rect', { x: -34, y: -178, width: 68, height: 26, rx: 8, fill: '#B91C1C', stroke: '#FCA5A5', 'stroke-width': 2 }, waveBar);
  T(waveBar, 0, -160, 'BLIGHT', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(blightG, 0, 198, 'All clones catch the same blight and die · Nearby strawberry patch unaffected', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 6. Compare Card ('insure')
  const cmp = sci11Compare(d.fg,
    { title: 'ASEXUAL (Clones)', col: SCI11.sky, body: '• **1 parent**, mitosis, 0 gametes\n• **Fast** · no mate needed\n• **Zero variation** → wiped out if disease or climate shifts' },
    { title: 'SEXUAL (Variation)', col: SCI11.emerald, body: '• **Usually 2 parents**, meiosis + fusion\n• Slower · only females give birth\n• **Genetic variation** → natural selection & adaptation!' },
    { w: 720 });

  // 7. Hook + Exam Trap ('hook')
  const cHook = sci11Card(d.fg,
    '**CLONES LOCK PERFECTION — SEX BUYS PLAGUE INSURANCE!**\n• **Exam trap:** Writing "clones" AND "genetically identical" counts as **ONE difference only**!\n• Pair: (1) Gametes fuse or not + (2) Offspring vary or not.',
    { w: 710, size: 24, tab: 'MEMORY HOOK', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('sex') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('meio') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('adv') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('blight') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'annoyed' } } })
    .shot(at('insure') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hook') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(asexG, at('def') + 0.05, end('def') + 0.2, 780, 385);
  d.pop(sexG, at('sex') + 0.05, end('sex') + 0.2, 780, 385);
  d.pop(meioG, at('meio') + 0.05, end('meio') + 0.2, 780, 385);
  d.pop(cAdv, at('adv') + 0.06, end('adv') + 0.2, 780, 365);
  d.pop(blightG, at('blight') + 0.05, end('blight') + 0.2, 780, 385);
  d.pop(cmp, at('insure') + 0.06, end('insure') + 0.2, 780, 385);
  d.pop(cHook, at('hook') + 0.06, end('hook') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('sex') && t <= end('sex') + 0.3) {
      const p = P(t, at('sex') + 0.25, 2.2, ease);
      tr(gamM, lerp(-230, -34, p), -14);
      tr(gamF, lerp(230, 34, p), -14);
      op(gamM, 1 - P(t, at('sex') + 2.1, 0.4, linear));
      op(gamF, 1 - P(t, at('sex') + 2.1, 0.4, linear));
      const zp = P(t, at('sex') + 2.0, 0.55, pop);
      op(zygG, clamp(zp * 2));
      tr(zygG, 0, -14, Math.max(0.01, zp));
      tr(zygGlow, 0, 0, 0.9 + 0.14 * wave(t, 1.3));
    }
    if (t >= at('meio') && t <= end('meio') + 0.3) {
      gamDots.forEach((gd, i) => {
        const gx = 55 + (i % 2) * 155, gy = -82 + Math.floor(i / 2) * 108;
        tr(gd, gx, gy + Math.sin(t * 2.8 + i) * 5);
      });
    }
    if (t >= at('blight') && t <= end('blight') + 0.3) {
      const p = P(t, at('blight') + 0.35, Math.max(2.5, end('blight') - at('blight') - 1.2), linear);
      const wx = lerp(-310, 315, p);
      tr(waveBar, wx, 0);
      op(waveBar, p > 0.02 && p < 0.98 ? 1 : 0);
      clonePlants.forEach(pl => {
        const hit = wx >= pl.x;
        attr(pl.crown, 'fill', hit ? '#7F1D1D' : '#22C55E');
        op(pl.xMark, hit ? 1 : 0);
      });
      sexPlants.forEach((pl, i) => {
        const hit = wx >= pl.x;
        if (!hit) { attr(pl.crown, 'fill', varCols[i]); op(pl.xMark, 0); op(pl.okMark, 0); }
        else if (pl.res) { attr(pl.crown, 'fill', '#22C55E'); op(pl.xMark, 0); op(pl.okMark, 1); }
        else { attr(pl.crown, 'fill', '#7F1D1D'); op(pl.xMark, 1); op(pl.okMark, 0); }
      });
    }
  };
});
