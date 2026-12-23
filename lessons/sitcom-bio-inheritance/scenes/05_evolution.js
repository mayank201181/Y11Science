/* Scene 5: Variation, natural selection, selective breeding, genetic modification & cloning.
   Bespoke Continuous vs Discontinuous graphs, 5-Step Natural Selection Chain + Antibiotic Dish
   stamping NO INTENTIONAL MUTATIONS!, Peppered Moth split bark, and GM Human Insulin Plasmid diagram. */
scene('evolution', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Continuous vs Discontinuous Variation Graphs ('vary')
  const varPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, varPanel);
  T(varPanel, 0, -184, 'VARIATION PATTERNS (NAMES BEYOND 4BI1)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 0, y1: -148, x2: 0, y2: 148, stroke: '#334155', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, varPanel);

  // Left: Continuous bell curve
  T(varPanel, -176, -132, 'CONTINUOUS', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -306, y1: 56, x2: -46, y2: 56, stroke: '#94A3B8', 'stroke-width': 3 }, varPanel);
  E('line', { x1: -306, y1: 56, x2: -306, y2: -94, stroke: '#94A3B8', 'stroke-width': 3 }, varPanel);
  const bellP = E('path', { d: 'M-296,52 C-240,52 -224,-80 -176,-82 C-128,-80 -112,52 -56,52', fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1' }, varPanel);
  T(varPanel, -176, 86, 'Height · Mass · Leaf length', { size: 17.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(varPanel, -176, 118, '**Many genes** + **Environment**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Right: Discontinuous separate bars
  T(varPanel, 176, -132, 'DISCONTINUOUS', { size: 22, weight: 800, anchor: 'middle', fill: '#F5B731' });
  E('line', { x1: 46, y1: 56, x2: 310, y2: 56, stroke: '#94A3B8', 'stroke-width': 3 }, varPanel);
  E('line', { x1: 46, y1: 56, x2: 46, y2: -94, stroke: '#94A3B8', 'stroke-width': 3 }, varPanel);
  const barData = [['A', 72, '#38BDF8'], ['B', 74, '#A78BFA'], ['AB', 18, '#56D69B'], ['O', 132, '#F5B731']];
  const bars = barData.map(([lbl, h, col], i) => {
    const bx = 70 + i * 58;
    const r = E('rect', { x: bx, y: 56 - h, width: 38, height: h, rx: 5, fill: col }, varPanel);
    T(varPanel, bx + 19, 80, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { r, h };
  });
  T(varPanel, 176, 118, '**1 or few genes** · Little environment', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(varPanel, 0, 188, 'Hook: **Blood Group = Genes Only  ·  Height = Genes + Diet!**', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C' });

  // 2. Mutations & Mutagens Panel ('mutagens')
  const mutG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, mutG);
  T(mutG, 0, -180, 'MUTATIONS & MUTAGENS — TWO SCALES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left col: Gene mutation
  E('rect', { x: -330, y: -140, width: 318, height: 186, rx: 16, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 3 }, mutG);
  T(mutG, -171, -104, 'GENE (POINT) MUTATION', { size: 19, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(mutG, -171, -68, 'Single base change in 1 gene\nExample: **Sickle-cell anaemia (Hbˢ)**\nAlters haemoglobin shape', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });
  // Right col: Chromosomal mutation
  E('rect', { x: 12, y: -140, width: 318, height: 186, rx: 16, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 3 }, mutG);
  T(mutG, 171, -104, 'CHROMOSOMAL MUTATION', { size: 19, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(mutG, 171, -68, 'Whole chromosome / large change\nExample: **Down\'s syndrome**\n3 copies of chromosome 21', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });
  // Bottom mutagens & inheritance rule
  E('rect', { x: -330, y: 68, width: 660, height: 128, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: SCI11.gold, 'stroke-width': 3 }, mutG);
  T(mutG, 0, 102, 'MUTAGENS: Ionising radiation (X-rays, gamma, UV) · Tobacco tar', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(mutG, 0, 136, 'Body-cell mutation → uncontrolled division (**cancer**) — NOT inherited', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFFFFF', font: FB });
  T(mutG, 0, 170, '✓  In humans, **ONLY GAMETE MUTATIONS** pass to offspring!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C' });

  // 3. SHOWPIECE PART 1: 5-Step Natural Selection Chain ('darwin')
  const natSteps = sci11Steps(d.fg, '5-STEP NATURAL SELECTION CHAIN (DARWIN, 1859)', [
    ['1. MUTATE', '**Random mutation** creates a new allele'],
    ['2. VARY', '**Genetic variation** exists in population'],
    ['3. SELECT', '**Selection pressure** kills less-adapted'],
    ['4. SURVIVE', 'Better-adapted **survive & reproduce**'],
    ['5. INHERIT', 'Alleles pass on → **frequency rises**'],
  ], { w: 720, stroke: SCI11.emerald });

  // 4. SHOWPIECE PART 2: Antibiotic Resistance Petri Dish + NO INTENTIONAL MUTATIONS Stamp ('abx')
  const abxPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, abxPanel);
  T(abxPanel, 0, -184, 'ANTIBIOTIC RESISTANCE — NATURAL SELECTION LIVE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left petri dish (Before) -> Right petri dish (After)
  E('circle', { cx: -175, cy: -22, r: 108, fill: 'rgba(15,44,58,0.9)', stroke: '#38BDF8', 'stroke-width': 4 }, abxPanel);
  T(abxPanel, -175, -144, 'Before Antibiotic', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  const sensBact = [[-220, -56], [-152, -74], [-210, 14], [-134, 24], [-182, -16], [-120, -24]].map(([bx, by]) =>
    E('ellipse', { cx: bx, cy: by, rx: 14, ry: 7, fill: '#22C55E', stroke: SC_INK, 'stroke-width': 2 }, abxPanel));
  // 1 pre-existing resistant bacterium in left dish
  E('ellipse', { cx: -182, cy: 44, rx: 16, ry: 8, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2.5 }, abxPanel);

  arrow(abxPanel, -52, -22, 48, -22, { color: '#38BDF8', width: 6, head: 16 });
  T(abxPanel, -2, -44, 'Antibiotic\n(Pressure)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', lh: 20 });

  E('circle', { cx: 175, cy: -22, r: 108, fill: 'rgba(15,44,58,0.9)', stroke: '#F5B731', 'stroke-width': 4 }, abxPanel);
  T(abxPanel, 175, -144, 'After Selection', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const resBact = [[132, -56], [202, -64], [148, 8], [218, 12], [176, -22], [182, 48], [130, 38]].map(([bx, by]) =>
    E('ellipse', { cx: bx, cy: by, rx: 15, ry: 7.5, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2 }, abxPanel));

  const abxStamp = sci11Stamp(abxPanel, 'NO INTENTIONAL MUTATIONS!', '#EF4444');
  tr(abxStamp, 0, 140, 0.78);

  // 5. Peppered Moth Split Bark Visual ('moth')
  const mothPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, mothPanel);
  T(mothPanel, 0, -180, 'PEPPERED MOTH (Biston betularia)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left bark: Pale lichen bark
  E('rect', { x: -326, y: -140, width: 306, height: 245, rx: 16, fill: '#CBD5E1', stroke: '#94A3B8', 'stroke-width': 3 }, mothPanel);
  T(mothPanel, -173, -108, 'Pre-Industry (Pale Lichen)', { size: 18, weight: 800, anchor: 'middle', fill: '#1E293B' });
  // Camouflaged pale moth + exposed dark moth
  const drawMoth = (parent, x, y, col, stroke) => {
    const m = G(parent); tr(m, x, y);
    E('path', { d: 'M0,-12 L-34,-22 L-24,18 L0,8 L24,18 L34,-22 Z', fill: col, stroke: stroke, 'stroke-width': 2.5 }, m);
    E('ellipse', { cx: 0, cy: 0, rx: 4, ry: 14, fill: stroke }, m);
    return m;
  };
  drawMoth(mothPanel, -238, -26, '#E2E8F0', '#94A3B8');
  T(mothPanel, -238, 22, 'Hidden ✓', { size: 17, weight: 800, anchor: 'middle', fill: '#15803D' });
  drawMoth(mothPanel, -108, -26, '#1E293B', '#0F172A');
  T(mothPanel, -108, 22, 'Eaten ✗', { size: 17, weight: 800, anchor: 'middle', fill: '#B91C1C' });
  T(mothPanel, -173, 82, 'Pale form thrives', { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Right bark: Soot-blackened bark
  E('rect', { x: 20, y: -140, width: 306, height: 245, rx: 16, fill: '#1E293B', stroke: '#475569', 'stroke-width': 3 }, mothPanel);
  T(mothPanel, 173, -108, 'Industrial Soot (Dark Bark)', { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  drawMoth(mothPanel, 108, -26, '#E2E8F0', '#94A3B8');
  T(mothPanel, 108, 22, 'Eaten ✗', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  drawMoth(mothPanel, 238, -26, '#334155', '#475569');
  T(mothPanel, 238, 22, 'Hidden ✓', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mothPanel, 173, 82, 'Dark (melanic) form thrives', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(mothPanel, 0, 152, 'Bird predation = **selection pressure**! Clean-air laws → pale moths recovered!', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 6. Natural Selection vs Selective Breeding ('selbreed')
  const selCmp = sci11Compare(d.fg,
    { title: 'NATURAL SELECTION', col: SCI11.emerald, body: '• **Environment** selects\n• Favours survival & breeding\n• Drives **evolution** in wild\n• Examples: bacteria, moths' },
    { title: 'SELECTIVE BREEDING', col: SCI11.gold, body: '• **Humans** choose parents\n• High-yield crops, milky cows, dogs\n• Slow · **Within 1 species**\n• **Reduces** genetic diversity!' },
    { w: 720 });

  // 7. SHOWPIECE PART 3: GM Human Insulin Plasmid Diagram ('gm')
  const gmPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gmPanel);
  T(gmPanel, 0, -184, 'GENETIC MODIFICATION — MAKING HUMAN INSULIN', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Step 1: Human DNA + Restriction Enzyme
  const gm1 = G(gmPanel);
  E('rect', { x: -328, y: -136, width: 204, height: 130, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gm1);
  T(gm1, -226, -108, '1. CUT GENE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -302, y1: -64, x2: -150, y2: -64, stroke: '#38BDF8', 'stroke-width': 6 }, gm1);
  E('rect', { x: -252, y: -74, width: 52, height: 20, rx: 4, fill: '#F5B731' }, gm1);
  T(gm1, -226, -30, 'Restriction enzyme', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Step 2: Bacterial Plasmid Vector cut with SAME enzyme
  const gm2 = G(gmPanel);
  arrow(gm2, -118, -70, -84, -70, { color: '#FFE45C', width: 4, head: 12 });
  E('rect', { x: -78, y: -136, width: 204, height: 130, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, gm2);
  T(gm2, 24, -108, '2. CUT PLASMID', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('circle', { cx: 24, cy: -64, r: 26, fill: 'none', stroke: '#56D69B', 'stroke-width': 6, 'stroke-dasharray': '135 28' }, gm2);
  T(gm2, 24, -22, 'SAME restriction enzyme', { size: 15, weight: 800, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // Step 3: DNA Ligase -> Recombinant DNA
  const gm3 = G(gmPanel);
  arrow(gm3, 132, -70, 166, -70, { color: '#FFE45C', width: 4, head: 12 });
  E('rect', { x: 172, y: -136, width: 156, height: 130, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2.5 }, gm3);
  T(gm3, 250, -108, '3. DNA LIGASE', { size: 17, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  E('circle', { cx: 250, cy: -64, r: 26, fill: 'none', stroke: '#56D69B', 'stroke-width': 6 }, gm3);
  E('rect', { x: 236, y: -96, width: 28, height: 14, rx: 4, fill: '#F5B731' }, gm3);
  T(gm3, 250, -22, 'Recombinant DNA', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Step 4: Bacterium in Fermenter
  const gm4 = G(gmPanel);
  arrow(gm4, 250, 0, 250, 34, { color: '#56D69B', width: 4, head: 12 });
  E('rect', { x: -328, y: 40, width: 656, height: 148, rx: 16, fill: 'rgba(20,83,45,0.4)', stroke: '#56D69B', 'stroke-width': 3 }, gm4);
  T(gm4, -120, 84, '4. INSERT INTO BACTERIA → FERMENTERS', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gm4, -120, 122, 'Plasmid acts as a **vector** · Bacteria multiply rapidly', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(gm4, -120, 156, 'Mass-produces cheap, pure **human insulin**!', { size: 18, weight: 800, anchor: 'middle', fill: '#BBF7D0', font: FB });
  E('ellipse', { cx: 225, cy: 114, rx: 68, ry: 38, fill: 'rgba(167,139,250,0.22)', stroke: '#C4B5FD', 'stroke-width': 3.5 }, gm4);
  E('circle', { cx: 225, cy: 114, r: 16, fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, gm4);
  E('rect', { x: 217, y: 94, width: 16, height: 8, rx: 2, fill: '#F5B731' }, gm4);

  // 8. GM Crops & Cloning Card ('clone')
  const cloneCard = sci11Card(d.fg,
    '**GM CROPS:** Pest/herbicide resistance, **golden rice** (vitamin A) — weigh yields & cheap medicines vs ecological & ethical risks.\n\n**CLONING (Identical Copies):** Plant **cuttings / tissue culture** · Animal **nuclear transfer** (**Dolly, 1996**).\n⚠ **Trade-off:** **LOW GENETIC VARIATION** → 1 disease can wipe out all clones!',
    { w: 720, size: 23, tab: 'GM CROPS & CLONING', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('mutagens') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'annoyed' } } })
    .shot(at('darwin') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('abx') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('moth') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('selbreed') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('gm') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('clone') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'neutral' } } });

  d.shake(mid('abx', 0.68), 9);

  d.pop(varPanel, at('vary') + 0.05, end('vary') + 0.2, 780, 385);
  d.pop(mutG, at('mutagens') + 0.06, end('mutagens') + 0.2, 780, 385);
  d.pop(natSteps, at('darwin') + 0.05, end('darwin') + 0.2, 780, 385);
  d.pop(abxPanel, at('abx') + 0.05, end('abx') + 0.2, 780, 385);
  d.pop(mothPanel, at('moth') + 0.06, end('moth') + 0.2, 780, 385);
  d.pop(selCmp, at('selbreed') + 0.06, end('selbreed') + 0.2, 780, 380);
  d.pop(gmPanel, at('gm') + 0.05, end('gm') + 0.2, 780, 385);
  d.pop(cloneCard, at('clone') + 0.06, end('clone') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('vary') && t <= end('vary') + 0.3) {
      const bp = P(t, at('vary') + 0.15, 0.9, easeOut);
      bellP.setAttribute('stroke-dashoffset', (1 - bp).toFixed(4));
      bars.forEach((b, i) => {
        const p = P(t, mid('vary', 0.42 + i * 0.08), 0.4, pop);
        const hh = b.h * clamp(p);
        attr(b.r, 'y', 56 - hh); attr(b.r, 'height', hh);
      });
    }
    if (t >= at('darwin') && t <= end('darwin') + 0.3) {
      const stepN = 1 + 4.5 * P(t, mid('darwin', 0.18), (end('darwin') - at('darwin')) * 0.72, linear);
      natSteps.step(stepN);
    }
    if (t >= at('abx') && t <= end('abx') + 0.3) {
      const kill = P(t, mid('abx', 0.25), 0.7, linear);
      sensBact.forEach(b => op(b, 1 - 0.75 * kill));
      resBact.forEach((b, i) => op(b, P(t, mid('abx', 0.35 + i * 0.05), 0.35, pop)));
      abxStamp.set(P(t, mid('abx', 0.66), 0.35, linear));
    }
    if (t >= at('gm') && t <= end('gm') + 0.3) {
      op(gm1, P(t, at('gm') + 0.08, 0.35, pop));
      op(gm2, P(t, mid('gm', 0.22), 0.35, pop));
      op(gm3, P(t, mid('gm', 0.42), 0.35, pop));
      op(gm4, P(t, mid('gm', 0.58), 0.35, pop));
    }
  };
});
