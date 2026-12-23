/* Scene 2: Mitosis vs meiosis. Bespoke animated Side-by-Side Split Diagram showing Mitosis
   (1 division -> 2 identical diploid clones, 2n=46) vs Meiosis (2 divisions + crossing over ->
   4 genetically different haploid gametes, n=23), plus fertilisation check (23 + 23 = 46). */
scene('division', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('joule');

  // 1. Diploid vs Haploid opener
  const cIntro = sci11Card(d.fg,
    '**DIPLOID (2n = 46):** Two full sets of chromosomes (23 homologous pairs) — human **body cells**.\n**HAPLOID (n = 23):** One single set of chromosomes — **gametes** (sperm & egg).',
    { w: 720, size: 26, tab: 'CHROMOSOME SETS', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Mitosis vs Meiosis Animated Split Panel ('mito', 'meio', 'vary')
  const splitPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, splitPanel);
  T(splitPanel, 0, -192, 'MITOSIS vs MEIOSIS — CELL DIVISION SPLIT', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 0, y1: -162, x2: 0, y2: 140, stroke: '#334155', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, splitPanel);

  // LEFT HALF: MITOSIS
  const mitoG = G(splitPanel);
  T(mitoG, -178, -144, 'MITOSIS (1 Division)', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Parent cell 2n=46
  E('circle', { cx: -178, cy: -88, r: 36, fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 4 }, mitoG);
  T(mitoG, -178, -81, '2n = 46', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const mArr1 = arrow(mitoG, -196, -50, -242, 4, { color: '#38BDF8', width: 4, head: 12 });
  const mArr2 = arrow(mitoG, -160, -50, -114, 4, { color: '#38BDF8', width: 4, head: 12 });
  // 2 identical diploid clones
  const mD1 = G(mitoG);
  E('circle', { cx: -252, cy: 44, r: 34, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 4 }, mD1);
  T(mD1, -252, 50, '2n = 46', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const mD2 = G(mitoG);
  E('circle', { cx: -104, cy: 44, r: 34, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 4 }, mD2);
  T(mD2, -104, 50, '2n = 46', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mitoG, -178, 108, '2 IDENTICAL diploid clones', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(mitoG, -178, 134, 'Growth · Repair · Asexual', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // RIGHT HALF: MEIOSIS
  const meioG = G(splitPanel);
  T(meioG, 178, -144, 'MEIOSIS (2 Divisions)', { size: 22, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  // Parent cell 2n=46
  E('circle', { cx: 178, cy: -94, r: 32, fill: 'rgba(167,139,250,0.2)', stroke: '#A78BFA', 'stroke-width': 4 }, meioG);
  T(meioG, 178, -88, '2n = 46', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Division 1 -> 2 intermediate n=23
  const meA1 = arrow(meioG, 160, -60, 122, -22, { color: '#A78BFA', width: 3.5, head: 10 });
  const meA2 = arrow(meioG, 196, -60, 234, -22, { color: '#A78BFA', width: 3.5, head: 10 });
  const midC = G(meioG);
  E('circle', { cx: 112, cy: -2, r: 22, fill: 'rgba(167,139,250,0.16)', stroke: '#C4B5FD', 'stroke-width': 3, 'stroke-dasharray': '5 3' }, midC);
  T(midC, 112, 4, 'n', { size: 16, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  E('circle', { cx: 244, cy: -2, r: 22, fill: 'rgba(167,139,250,0.16)', stroke: '#C4B5FD', 'stroke-width': 3, 'stroke-dasharray': '5 3' }, midC);
  T(midC, 244, 4, 'n', { size: 16, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  // Division 2 -> 4 genetically different haploid gametes (distinct colours!)
  const gamCols = ['#A78BFA', '#F06A8A', '#56D69B', '#F5B731'];
  const gamX = [64, 140, 216, 292];
  const gamArrs = [
    arrow(meioG, 102, 20, 72, 42, { color: '#C4B5FD', width: 3, head: 9 }),
    arrow(meioG, 122, 20, 136, 42, { color: '#C4B5FD', width: 3, head: 9 }),
    arrow(meioG, 234, 20, 220, 42, { color: '#C4B5FD', width: 3, head: 9 }),
    arrow(meioG, 254, 20, 284, 42, { color: '#C4B5FD', width: 3, head: 9 }),
  ];
  const gamCells = gamX.map((gx, i) => {
    const c = G(meioG);
    E('circle', { cx: gx, cy: 70, r: 26, fill: 'rgba(15,23,42,0.85)', stroke: gamCols[i], 'stroke-width': 4 }, c);
    T(c, gx, 76, 'n=23', { size: 14.5, weight: 800, anchor: 'middle', fill: gamCols[i] });
    return c;
  });
  T(meioG, 178, 120, '4 VARIED haploid gametes', { size: 18, weight: 800, anchor: 'middle', fill: '#F0ABFC' });

  // Bottom bar dynamically highlights variation engines on 'vary'
  const varyBar = G(splitPanel);
  E('rect', { x: -330, y: 152, width: 660, height: 64, rx: 14, fill: 'rgba(109,40,217,0.32)', stroke: '#C4B5FD', 'stroke-width': 2.5 }, varyBar);
  T(varyBar, 0, 178, 'VARIATION ENGINES (BEYOND 4BI1):', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(varyBar, 0, 204, '**Crossing over** (DNA swap)  +  **Independent assortment** (random order)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const splitFoot = T(splitPanel, 0, 192, 'DNA copies once → divides ONCE → 2 genetically identical diploid cells', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 3. Fertilisation Halving Check ('fert')
  const fertPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, fertPanel);
  T(fertPanel, 0, -168, 'WHY GAMETES MUST BE HAPLOID (n = 23)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const spm = G(fertPanel);
  E('circle', { r: 46, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 3.5 }, spm);
  E('path', { d: 'M-46,0 Q-76,-14 -102,4', fill: 'none', stroke: '#BAE6FD', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, spm);
  T(spm, 0, -4, 'Sperm', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(spm, 0, 20, 'n = 23', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const egg = G(fertPanel);
  E('circle', { r: 52, fill: ball('#F06A8A', '#9D174D'), stroke: '#FBCFE8', 'stroke-width': 3.5 }, egg);
  T(egg, 0, -4, 'Egg', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(egg, 0, 20, 'n = 23', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(fertPanel, -125, -22, '+', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(fertPanel, 28, -32, 92, -32, { color: '#56D69B', width: 5, head: 15 });
  const zyg = G(fertPanel);
  E('circle', { r: 62, fill: ball('#22C55E', '#15803D'), stroke: '#BBF7D0', 'stroke-width': 4.5 }, zyg);
  T(zyg, 0, -8, 'Zygote', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(zyg, 0, 22, '2n = 46 ✓', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  tr(zyg, 185, -32);

  // Red runaway doubling box
  E('rect', { x: -310, y: 74, width: 620, height: 102, rx: 16, fill: 'rgba(127,29,29,0.45)', stroke: '#FF6B6B', 'stroke-width': 3 }, fertPanel);
  T(fertPanel, 0, 112, '✗  If gametes had 46 chromosomes:', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(fertPanel, 0, 150, '46 + 46 → 92 → 184 → 368 (DOUBLING EVERY GENERATION!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 4. Master Compare ('summary')
  const cmpCard = sci11Compare(d.fg,
    { title: 'MITOSIS', col: SCI11.sky, body: '• **1 division**\n• **2** genetically **identical** cells\n• **Diploid (2n = 46)**\n• Growth, repair & asexual' },
    { title: 'MEIOSIS', col: SCI11.violet, body: '• **2 divisions** (reduction)\n• **4** genetically **different** cells\n• **Haploid (n = 23)** gametes\n• Crossing over + assortment' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('mito') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('meio') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('vary') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('fert') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('summary') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(cIntro, at('intro') + 0.06, end('intro') + 0.2, 780, 370);
  d.pop(splitPanel, at('mito') + 0.05, end('vary') + 0.2, 780, 385);
  d.pop(fertPanel, at('fert') + 0.06, end('fert') + 0.2, 780, 385);
  d.pop(cmpCard, at('summary') + 0.06, end('summary') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('mito') && t <= end('vary') + 0.3) {
      const onMeio = t >= at('meio') - 0.05;
      const onVary = t >= at('vary') - 0.05;
      op(mitoG, onMeio ? 0.45 : 1);
      op(meioG, onMeio ? 1 : 0.22);
      const pm = P(t, mid('mito', 0.2), 0.6, easeOut);
      mArr1.set(pm); mArr2.set(pm);
      op(mD1, P(t, mid('mito', 0.38), 0.45, pop));
      op(mD2, P(t, mid('mito', 0.46), 0.45, pop));
      const p1 = P(t, mid('meio', 0.15), 0.5, easeOut);
      meA1.set(p1); meA2.set(p1); op(midC, onMeio ? p1 : 0);
      const p2 = P(t, mid('meio', 0.42), 0.5, easeOut);
      gamArrs.forEach(a => a.set(p2));
      gamCells.forEach((c, i) => {
        const gp = P(t, mid('meio', 0.48 + i * 0.08), 0.4, pop);
        op(c, onMeio ? gp : 0);
        if (onVary) tr(c, 0, Math.sin(t * 4 + i * 1.4) * 5);
        else tr(c, 0, 0);
      });
      op(varyBar, onVary ? P(t, at('vary') + 0.1, 0.35, pop) : 0);
      op(splitFoot, onVary ? 0 : 1);
      setText(splitFoot, onMeio ? '2 successive divisions halve 2n = 46 → 4 genetically varied n = 23 gametes!' : 'DNA copies once → divides ONCE → 2 genetically identical diploid cells');
    }
    if (t >= at('fert') && t <= end('fert') + 0.3) {
      const p = P(t, mid('fert', 0.12), 0.9, easeOut);
      tr(spm, lerp(-255, -210, p), -32 + Math.sin(t * 4) * 3);
      tr(egg, lerp(-25, -45, p), -32);
      const zp = P(t, mid('fert', 0.35), 0.5, pop);
      op(zyg, clamp(zp * 2)); tr(zyg, 185, -32, 0.75 + 0.25 * zp);
    }
  };
});
