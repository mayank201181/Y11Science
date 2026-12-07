/* Scene 1: DNA, genes & protein synthesis. Bespoke animated DNA Double Helix & Chromosome Gene Band,
   DNA vs RNA comparison, Showpiece Transcription (Nucleus: TAC GGA CTT -> AUG CCU GAA) & Translation
   (Ribosome: mRNA codons + tRNA anticodons -> Met-Pro-Glu), tRNA mark-scheme trap, and Mutation -> Active Site warp. */
scene('dnaprotein', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Animated DNA Double Helix + Chromosome Gene panel ('dna' and 'gene')
  const dnaPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, dnaPanel);
  const dnaHead = T(dnaPanel, 0, -190, 'DNA DOUBLE HELIX — COMPLEMENTARY BASE PAIRING', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left sub-view: Double helix (active on 'dna', dimmed slightly on 'gene')
  const helixG = G(dnaPanel);
  const rungs = [];
  const pairs = [['A', 'T', '#38BDF8', '#F5B731'], ['C', 'G', '#56D69B', '#F06A8A'], ['T', 'A', '#F5B731', '#38BDF8'],
                 ['G', 'C', '#F06A8A', '#56D69B'], ['A', 'T', '#38BDF8', '#F5B731'], ['C', 'G', '#56D69B', '#F06A8A'], ['T', 'A', '#F5B731', '#38BDF8']];
  for (let i = 0; i < pairs.length; i++) {
    const y = -125 + i * 38;
    const l1 = E('line', { x1: -210, y1: y, x2: -130, y2: y, stroke: pairs[i][2], 'stroke-width': 6, 'stroke-linecap': 'round' }, helixG);
    const l2 = E('line', { x1: -130, y1: y, x2: -50, y2: y, stroke: pairs[i][3], 'stroke-width': 6, 'stroke-linecap': 'round' }, helixG);
    const b1 = T(helixG, -172, y + 6, pairs[i][0], { size: 17, weight: 800, anchor: 'middle', fill: '#0C1826' });
    const b2 = T(helixG, -88, y + 6, pairs[i][1], { size: 17, weight: 800, anchor: 'middle', fill: '#0C1826' });
    rungs.push({ y, l1, l2, b1, b2 });
  }
  const strand1 = E('path', { d: '', fill: 'none', stroke: '#93C5FD', 'stroke-width': 7, 'stroke-linecap': 'round' }, helixG);
  const strand2 = E('path', { d: '', fill: 'none', stroke: '#6EE7B7', 'stroke-width': 7, 'stroke-linecap': 'round' }, helixG);
  T(helixG, -130, 142, 'Sugar–phosphate backbones', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right sub-view on 'dna': base pairing rule chips
  const dnaRules = G(dnaPanel);
  const bp1 = chip(dnaRules, 'A (Adenine)  ══  T (Thymine)', { size: 20, w: 325, fill: '#0C4A6E', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' }); tr(bp1, 155, -86);
  const bp2 = chip(dnaRules, 'C (Cytosine)  ══  G (Guanine)', { size: 20, w: 325, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' }); tr(bp2, 155, -16);
  E('rect', { x: -8, y: 32, width: 326, height: 102, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: SCI11.gold, 'stroke-width': 2.5 }, dnaRules);
  T(dnaRules, 155, 68, 'Nucleotide = Sugar + Phosphate + Base', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(dnaRules, 155, 102, 'Strands joined by **hydrogen bonds**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });

  // Right sub-view on 'gene': chromosome + gene band + diploid/haploid/alleles
  const geneOverlay = G(dnaPanel);
  // X-shaped chromosome
  E('path', { d: 'M32,-120 C52,-50 52,50 32,120 M92,-120 C72,-50 72,50 92,120', fill: 'none', stroke: '#A78BFA', 'stroke-width': 18, 'stroke-linecap': 'round' }, geneOverlay);
  E('rect', { x: 24, y: -42, width: 76, height: 22, rx: 6, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2 }, geneOverlay);
  T(geneOverlay, 62, -26, 'GENE', { size: 15, weight: 800, anchor: 'middle', fill: '#0C1826' });
  E('rect', { x: 120, y: -124, width: 214, height: 248, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: '#A78BFA', 'stroke-width': 2.5 }, geneOverlay);
  T(geneOverlay, 227, -86, 'Gene = DNA length', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(geneOverlay, 227, -58, 'coding for 1 protein', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(geneOverlay, 227, -14, 'Diploid: 2n = 46', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(geneOverlay, 227, 16, 'Haploid: n = 23', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(geneOverlay, 227, 60, 'Alleles = gene versions', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(geneOverlay, 227, 92, 'Homozygous (same)\nHeterozygous (diff)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 22 });

  const dnaFoot = T(dnaPanel, 0, 198, 'Two polynucleotide strands wound into a double helix inside the nucleus', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 2. DNA vs RNA compare card ('rna')
  const rnaCmp = sci11Compare(d.fg,
    { title: 'DNA (Nucleus)', col: SCI11.sky, body: '• **Double-stranded** helix\n• **Deoxyribose** sugar\n• Bases: **A – T**, **C – G**\n• Too large to leave nucleus' },
    { title: 'RNA (Messenger)', col: SCI11.gold, body: '• **Single-stranded** copy\n• **Ribose** sugar\n• Replaces T with **Uracil (U)**\n• **A pairs with U** · Exits pore' },
    { w: 720 });

  // 3. SHOWPIECE: Transcription & Translation Split Panel ('transc' + 'transl')
  const synthPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, synthPanel);
  T(synthPanel, 0, -190, 'PROTEIN SYNTHESIS — TRANSCRIPTION → TRANSLATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Transcription (Nucleus)
  const trG = G(synthPanel);
  E('rect', { x: -332, y: -154, width: 312, height: 300, rx: 16, fill: 'rgba(91,33,182,0.22)', stroke: '#A78BFA', 'stroke-width': 3 }, trG);
  T(trG, -176, -120, '1. TRANSCRIPTION (Nucleus)', { size: 19, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(trG, -176, -86, 'DNA template strand:', { size: 16.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const dnaCodons = ['TAC', 'GGA', 'CTT'];
  const mrnaCodons = ['AUG', 'CCU', 'GAA'];
  dnaCodons.forEach((cod, i) => {
    const cx = -270 + i * 94;
    E('rect', { x: cx - 38, y: -70, width: 76, height: 36, rx: 8, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 2.5 }, trG);
    T(trG, cx, -45, cod, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  // Pairing arrows
  const trArrows = [];
  mrnaCodons.forEach((cod, i) => {
    const cx = -270 + i * 94;
    const ar = arrow(trG, cx, -30, cx, 8, { color: '#FFE45C', width: 3.5, head: 10 });
    const box = G(trG);
    E('rect', { x: cx - 38, y: 12, width: 76, height: 36, rx: 8, fill: '#78350F', stroke: '#F5B731', 'stroke-width': 2.5 }, box);
    T(box, cx, 37, cod, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    trArrows.push({ ar, box });
  });
  T(trG, -176, 80, 'mRNA: A→U · T→A · C→G · G→C', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(trG, -176, 118, 'Exits nucleus via **nuclear pore** →', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // Pore bridge arrow
  const poreArr = arrow(synthPanel, -16, -6, 18, -6, { color: '#56D69B', width: 5, head: 14 });

  // Right half: Translation (Ribosome)
  const tlG = G(synthPanel);
  E('rect', { x: 20, y: -154, width: 312, height: 300, rx: 16, fill: 'rgba(15,118,110,0.22)', stroke: '#2DD4BF', 'stroke-width': 3 }, tlG);
  T(tlG, 176, -120, '2. TRANSLATION (Ribosome)', { size: 19, weight: 800, anchor: 'middle', fill: '#99F6E4' });
  // Ribosome shell
  E('rect', { x: 38, y: -88, width: 276, height: 144, rx: 24, fill: 'rgba(20,184,166,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.5, 'stroke-dasharray': '8 5' }, tlG);
  // mRNA codons inside ribosome
  mrnaCodons.forEach((cod, i) => {
    const cx = 82 + i * 94;
    E('rect', { x: cx - 36, y: 12, width: 72, height: 34, rx: 8, fill: '#78350F', stroke: '#F5B731', 'stroke-width': 2 }, tlG);
    T(tlG, cx, 35, cod, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });
  // Animated tRNA shuttles + amino acids
  const antiCodons = [['UAC', 'Met', '#38BDF8'], ['GGA', 'Pro', '#F06A8A'], ['CUU', 'Glu', '#56D69B']];
  const trnaShuttles = antiCodons.map(([ac, aa, col], i) => {
    const g = G(tlG);
    const cx = 82 + i * 94;
    E('circle', { cx, cy: -60, r: 20, fill: ball(col, SC_INK), stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    T(g, cx, -54, aa, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    E('line', { x1: cx, y1: -40, x2: cx, y2: -24, stroke: '#CBD5E1', 'stroke-width': 3 }, g);
    E('rect', { x: cx - 32, y: -24, width: 64, height: 28, rx: 6, fill: '#4C1D95', stroke: '#C4B5FD', 'stroke-width': 2 }, g);
    T(g, cx, -4, ac, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  });
  // Peptide bonds linking amino acids
  const pepBond1 = E('line', { x1: 102, y1: -60, x2: 156, y2: -60, stroke: '#FFE45C', 'stroke-width': 5 }, tlG);
  const pepBond2 = E('line', { x1: 196, y1: -60, x2: 250, y2: -60, stroke: '#FFE45C', 'stroke-width': 5 }, tlG);
  T(tlG, 176, 86, 'tRNA anticodons match mRNA codons', { size: 16.5, weight: 800, anchor: 'middle', fill: '#99F6E4', font: FB });
  T(tlG, 176, 118, 'Peptide bonds → **Polypeptide chain**', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  const synthFoot = T(synthPanel, 0, 194, 'DNA unzips in nucleus → single-stranded mRNA exits nuclear pore', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. tRNA mark-scheme trap card ('trnapit')
  const pitCard = sci11Card(d.fg,
    '✗  "Amino acids pair directly with mRNA codons"\n✓  **tRNA anticodons** pair with mRNA codons; tRNA **carries** the amino acid!\n\nHook: **C before L** — **Transcription** (nucleus) → **Translation** (ribosome)',
    { w: 720, size: 25, tab: 'EXAMINER TRAP', tabCol: '#B91C1C', stroke: SCI11.gold, boldFill: '#56D69B' });

  // 5. Mutation -> Warped Active Site panel ('mut')
  const mutPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, mutPanel);
  T(mutPanel, 0, -184, 'GENE MUTATION → WARPED 3D ACTIVE SITE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Base change row
  const m1 = chip(mutPanel, 'DNA Base Swap', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' }); tr(m1, -234, -112);
  arrow(mutPanel, -140, -112, -104, -112, { color: '#FFE45C', width: 4, head: 12 });
  const m2 = chip(mutPanel, 'New mRNA Codon', { size: 18, fill: '#78350F', stroke: '#F5B731', sw: 2.5, color: '#FFFFFF' }); tr(m2, 2, -112);
  arrow(mutPanel, 104, -112, 138, -112, { color: '#FFE45C', width: 4, head: 12 });
  const m3 = chip(mutPanel, 'New Amino Acid', { size: 18, fill: '#4C1D95', stroke: '#A78BFA', sw: 2.5, color: '#FFFFFF' }); tr(m3, 236, -112);

  // Normal vs Warped enzyme diagram
  // Left: Normal enzyme + substrate fitting
  E('path', { d: 'M-280,-38 L-120,-38 L-120,62 L-280,62 L-280,28 L-230,12 L-280,-4 Z', fill: 'rgba(34,197,94,0.28)', stroke: '#56D69B', 'stroke-width': 4 }, mutPanel);
  T(mutPanel, -154, 18, 'Normal\nActive Site', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BBF7D0', lh: 21 });
  const normSub = E('polygon', { points: '-315,-4 -265,12 -315,28', fill: '#F5B731', stroke: '#FEF3C7', 'stroke-width': 2.5 }, mutPanel);
  T(mutPanel, -200, 92, 'Substrate fits ✓', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  arrow(mutPanel, -95, 12, 10, 12, { color: '#FF6B6B', width: 5, head: 14 });
  T(mutPanel, -42, -6, 'Mutation', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right: Warped enzyme + substrate bouncing off
  E('path', { d: 'M45,-38 L225,-38 L225,62 L45,62 L45,32 L78,32 L64,12 L84,-8 L45,-12 Z', fill: 'rgba(239,68,68,0.25)', stroke: '#FF6B6B', 'stroke-width': 4 }, mutPanel);
  T(mutPanel, 162, 18, 'Warped\nActive Site', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FECACA', lh: 21 });
  const badSub = E('polygon', { points: '-12,-4 38,12 -12,28', fill: '#F5B731', stroke: '#FEF3C7', 'stroke-width': 2.5 }, mutPanel);
  T(mutPanel, 135, 92, 'No longer binds ✗', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Bottom bar: Silent / non-coding zero effect
  E('rect', { x: -322, y: 124, width: 644, height: 78, rx: 14, fill: 'rgba(15,118,110,0.35)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, mutPanel);
  T(mutPanel, 0, 155, 'MOST MUTATIONS = ZERO PHENOTYPE EFFECT:', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mutPanel, 0, 185, '**Non-coding DNA**, OR silent codon gives same amino acid (**64** for **20**)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('gene') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('rna') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('transc') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('transl') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('trnapit') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('mut') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } });

  d.pop(dnaPanel, at('dna') + 0.05, end('gene') + 0.2, 780, 385);
  d.pop(rnaCmp, at('rna') + 0.06, end('rna') + 0.2, 780, 380);
  d.pop(synthPanel, at('transc') + 0.05, end('transl') + 0.2, 780, 385);
  d.pop(pitCard, at('trnapit') + 0.06, end('trnapit') + 0.2, 785, 380);
  d.pop(mutPanel, at('mut') + 0.06, end('mut') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Animate DNA double helix + switch right side from base rules to gene/chromosome
    if (t >= at('dna') && t <= end('gene') + 0.3) {
      let p1 = '', p2 = '';
      for (let i = 0; i <= 24; i++) {
        const y = -135 + i * 10.6;
        const dx = Math.sin(i * 0.45 + t * 2.2) * 76;
        const x1 = -130 - dx, x2 = -130 + dx;
        p1 += (i ? 'L' : 'M') + x1.toFixed(1) + ',' + y.toFixed(1);
        p2 += (i ? 'L' : 'M') + x2.toFixed(1) + ',' + y.toFixed(1);
      }
      attr(strand1, 'd', p1); attr(strand2, 'd', p2);
      rungs.forEach((r, idx) => {
        const dx = Math.sin((idx * 3.6 + 1) * 0.45 + t * 2.2) * 76;
        const lx = -130 - dx, rx = -130 + dx;
        attr(r.l1, 'x1', lx); attr(r.l1, 'x2', -130);
        attr(r.l2, 'x1', -130); attr(r.l2, 'x2', rx);
        attr(r.b1, 'x', (lx - 130) / 2); attr(r.b2, 'x', (rx - 130) / 2);
        const vis = Math.abs(dx) > 22 ? 1 : 0;
        op(r.b1, vis); op(r.b2, vis);
      });
      const onGene = t >= at('gene') - 0.05;
      op(dnaRules, onGene ? 0 : 1);
      op(geneOverlay, onGene ? 1 : 0);
      setText(dnaHead, onGene ? 'CHROMOSOME · GENE · DIPLOID (46) vs HAPLOID (23)' : 'DNA DOUBLE HELIX — COMPLEMENTARY BASE PAIRING');
      setText(dnaFoot, onGene ? 'Alleles = gene versions · Homozygous (same) · Heterozygous (different)' : 'Two polynucleotide strands wound into a double helix inside the nucleus');
    }
    // Animate Transcription & Translation showpiece
    if (t >= at('transc') && t <= end('transl') + 0.3) {
      const onTl = t >= at('transl') - 0.05;
      op(trG, onTl ? 0.55 : 1);
      op(tlG, onTl ? 1 : 0.25);
      trArrows.forEach(({ ar, box }, i) => {
        const p = P(t, mid('transc', 0.15 + i * 0.2), 0.5, easeOut);
        ar.set(p); op(box, p);
      });
      poreArr.set(P(t, mid('transc', 0.72), 0.5, easeOut));
      trnaShuttles.forEach((sh, i) => {
        const p = P(t, mid('transl', 0.12 + i * 0.22), 0.55, pop);
        op(sh, onTl ? clamp(p * 2) : 0);
        tr(sh, 0, -34 * (1 - clamp(p)));
      });
      op(pepBond1, onTl ? P(t, mid('transl', 0.45), 0.3, linear) : 0);
      op(pepBond2, onTl ? P(t, mid('transl', 0.68), 0.3, linear) : 0);
      setText(synthFoot, onTl ? 'Ribosome reads 3-base codons · tRNA anticodons deliver amino acids!' : 'DNA unzips in nucleus → single-stranded mRNA exits nuclear pore');
    }
    // Animate Mutation enzyme substrate bounce
    if (t >= at('mut') && t <= end('mut') + 0.3) {
      const fit = wave(t, 2.2) * 16;
      tr(normSub, fit, 0);
      const bounce = -10 - Math.abs(Math.sin(t * 4.5)) * 22;
      tr(badSub, bounce, Math.sin(t * 4.5) * 6);
    }
  };
});
