/* Scene 5: Antibiotics, antibiotic resistance (MRSA) & aseptic technique.
   Penicillin & Fleming (1928) -> Bacterium vs Virus Target Check ->
   Bespoke Animated Antibiotic Resistance Natural-Selection Petri Dish (3 stages:
   Variation by random mutation -> Selection pressure -> Rapid resistant MRSA reproduction) ->
   Day-3 Full-Course Discovery & 4 Resistance-Cutters -> 4-Rule Aseptic Lab Checklist. */
scene('antibiotics', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. What antibiotics are ('abx')
  const cAbx = sci11Card(d.fg,
    '**Antibiotics** kill bacteria or stop them reproducing **inside the body** without harming human cells.\n• **Penicillin** — discovered by **Alexander Fleming (1928)** from **Penicillium** mould\n• Disrupts building of bacterial **cell walls** (bacterium bursts); others block bacterial protein synthesis!',
    { w: 720, size: 23, tab: 'PENICILLIN · 1928', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 2. Bespoke Bacterium vs Virus Target Check ('virusno')
  const vPanel = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.bad, 'stroke-width': 4 }, vPanel);
  T(vPanel, 0, -182, 'WHY ANTIBIOTICS NEVER WORK ON VIRUSES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Bacterium bursting
  E('rect', { x: -336, y: -148, width: 324, height: 298, rx: 16, fill: 'rgba(20,83,45,0.22)', stroke: '#56D69B', 'stroke-width': 3 }, vPanel);
  T(vPanel, -174, -114, 'BACTERIUM — KILLED ✓', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const bBody = E('rect', { x: -244, y: -62, width: 140, height: 74, rx: 37, fill: 'rgba(86,214,155,0.25)', stroke: '#F5B731', 'stroke-width': 6, 'stroke-dasharray': '14 6' }, vPanel);
  T(vPanel, -174, -18, 'Cell wall bursts!', { size: 17, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  T(vPanel, -174, 52, 'Has bacterial **cell wall**\n& bacterial **ribosomes**\n→ clear drug target!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 24 });

  // Right: Non-cellular Virus hiding inside host cell
  E('rect', { x: 12, y: -148, width: 324, height: 298, rx: 16, fill: 'rgba(136,19,55,0.24)', stroke: '#FB7185', 'stroke-width': 3 }, vPanel);
  T(vPanel, 174, -114, 'VIRUS (FLU) — ZERO EFFECT ✗', { size: 19, weight: 800, anchor: 'middle', fill: '#FB7185' });
  // Host cell outline + virus inside
  E('ellipse', { cx: 174, cy: -24, rx: 78, ry: 44, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, vPanel);
  E('circle', { cx: 174, cy: -24, r: 17, fill: '#FB7185', stroke: '#FFE45C', 'stroke-width': 2.5 }, vPanel);
  const bouncePill = G(vPanel);
  E('rect', { x: -24, y: -9, width: 48, height: 18, rx: 9, fill: '#F5B731', stroke: '#FEF3C7', 'stroke-width': 2 }, bouncePill);
  T(vPanel, 174, 52, '**NO cell wall · NO ribosomes**\nReproduces **inside host cells**\n→ zero bacterial target!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FDA4AF', font: FB, lh: 24 });
  T(vPanel, 0, 188, 'Fight viruses with immunity, vaccines, or antivirals — NEVER antibiotics!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Bespoke Animated Antibiotic Resistance Natural-Selection Petri Dish (resist1 + resist2)
  const dishG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, dishG);
  T(dishG, 0, -196, 'ANTIBIOTIC RESISTANCE — NATURAL SELECTION (MRSA)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeDish = (cx, col, title, sub) => {
    const dg = G(dishG); tr(dg, cx, -48);
    E('circle', { r: 84, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 4 }, dg);
    E('circle', { r: 72, fill: 'rgba(245,183,49,0.08)', stroke: 'rgba(255,255,255,0.2)', 'stroke-width': 2 }, dg);
    T(dg, 0, -100, title, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(dg, 0, 112, sub, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 20 });
    return dg;
  };
  const d1 = makeDish(-232, '#38BDF8', '1. VARIATION', 'Random mutation\nBEFORE antibiotic');
  const d2 = makeDish(   0, '#F5B731', '2. SELECTION', 'Antibiotic kills\nnon-resistant bugs');
  const d3 = makeDish( 232, '#FB7185', '3. REPRODUCE', 'Resistant survivors\nmultiply → MRSA!');
  arrow(dishG, -142, -48, -94, -48, { color: '#CBD5E1', width: 4, head: 11 });
  arrow(dishG,   94, -48, 142, -48, { color: '#CBD5E1', width: 4, head: 11 });

  // Dish 1 bacteria: 6 blue normal + 1 amber-ringed crimson mutant
  const pts7 = [[-34, -32], [8, -40], [38, -12], [-40, 14], [-6, 36], [32, 30]];
  pts7.forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 9.5, fill: '#38BDF8', stroke: '#BAE6FD', 'stroke-width': 1.5 }, d1));
  const mut1 = E('circle', { cx: -2, cy: -2, r: 11, fill: '#FB7185', stroke: '#FFE45C', 'stroke-width': 3.5 }, d1);

  // Dish 2 bacteria: blue crossed out, mutant alive
  pts7.forEach(([x, y]) => {
    E('circle', { cx: x, cy: y, r: 8.5, fill: '#334155', stroke: '#64748B', 'stroke-width': 1.5 }, d2);
    tr(cross(d2, 6.5, '#EF4444'), x, y);
  });
  const mut2 = E('circle', { cx: -2, cy: -2, r: 12, fill: '#FB7185', stroke: '#FFE45C', 'stroke-width': 3.5 }, d2);
  const abxWave = E('circle', { r: 70, fill: 'none', stroke: '#F5B731', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, d2);

  // Dish 3 bacteria: all 8 resistant crimson colonies
  const d3Bugs = [[-34, -32], [8, -38], [40, -10], [-40, 16], [-4, 38], [34, 28], [-2, -4], [16, 12]].map(([x, y]) =>
    E('circle', { cx: x, cy: y, r: 10.5, fill: '#FB7185', stroke: '#FFE45C', 'stroke-width': 2.5 }, d3));

  // Bottom exam-rule banner
  E('rect', { x: -336, y: 122, width: 672, height: 90, rx: 14, fill: 'rgba(127,29,29,0.42)', stroke: '#FB7185', 'stroke-width': 2.5 }, dishG);
  const dishRule1 = T(dishG, 0, 156, '', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dishRule2 = T(dishG, 0, 190, '', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 4. Day-3 Full-Course Discovery & 4 Resistance Cutters ('course')
  const cCourse = sci11Card(d.fg,
    '**WHY FINISH A 10-DAY COURSE EVEN IF FINE ON DAY 3?**\n• Day 3 killed only the **weakest** bacteria — hardiest partly-resistant ones remain!\n• Stopping early lets resistant survivors **multiply and spread**\n• Cut resistance: **finish full course** · skip viral prescriptions · limit farming use · **hospital hygiene**!',
    { w: 720, size: 22, tab: 'STOP SUPERBUGS', tabCol: '#B91C1C', stroke: SCI11.gold, boldFill: '#56D69B' });

  // 5. 4-Rule Aseptic Lab Checklist ('aseptic')
  const asepSteps = sci11Steps(d.fg, 'ASEPTIC TECHNIQUE — SCHOOL MICROBIOLOGY', [
    ['STERILISE', 'Sterilise apparatus & agar medium beforehand'],
    ['FLAME',     'Flame bottle necks & inoculating loop'],
    ['TAPE LID',  'Lift slightly & **tape** (not airtight — no **anaerobes**)'],
    ['≤ 25 °C',   'Incubate **≤ 25 °C** (stops human pathogens)'],
  ], { w: 720, stroke: SCI11.accent });

  d.shot(0, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('virusno') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('resist1') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('resist2') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('course') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('aseptic') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(cAbx, at('abx') + 0.06, end('abx') + 0.2, 780, 370);
  d.pop(vPanel, at('virusno') + 0.05, end('virusno') + 0.2, 785, 385);
  d.pop(dishG, at('resist1') + 0.05, end('resist2') + 0.2, 785, 385);
  d.pop(cCourse, at('course') + 0.06, end('course') + 0.2, 785, 380);
  d.pop(asepSteps, at('aseptic') + 0.06, end('aseptic') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('virusno') && t <= end('virusno') + 0.3) {
      attr(bBody, 'stroke-dashoffset', (t * 20).toFixed(1));
      const bnc = Math.abs(Math.sin(t * 4.2)) * 28;
      tr(bouncePill, 174 + bnc * 1.4, -78 - bnc * 0.6, 1, -24);
    }
    if (t >= at('resist1') && t <= end('resist2') + 0.3) {
      const on2 = t >= at('resist2') - 0.05;
      op(d1, on2 ? 0.55 : 1);
      op(d2, on2 ? 1 : 0.25);
      op(d3, on2 ? P(t, at('resist2') + 1.2, 0.5, pop) : 0.2);
      attr(mut1, 'r', 11 + 2.5 * wave(t, 1.0));
      attr(mut2, 'r', 12 + 2.5 * wave(t, 1.0));
      tr(abxWave, 0, 0, 0.95 + 0.06 * wave(t, 1.3), (t * 22) % 360);
      d3Bugs.forEach((b, i) => op(b, on2 ? P(t, at('resist2') + 1.3 + i * 0.14, 0.3, pop) : 0));
      setText(dishRule1, on2
        ? 'SELECTION PRESSURE → SURVIVORS DIVIDE → RESISTANT MRSA!'
        : 'MUTATIONS ARE RANDOM — BACTERIA NEVER "WANT" TO MUTATE!');
      setText(dishRule2, on2
        ? 'Alleles pass to offspring & plasmids · BACTERIA resist (never "people immune"!)'
        : 'Variation exists BEFORE the antibiotic arrives · Antibiotic only SELECTS!');
    }
    if (t >= at('aseptic') && t <= end('aseptic') + 0.35) {
      const f = clamp((t - at('aseptic')) / Math.max(0.5, end('aseptic') - at('aseptic')));
      asepSteps.step(1 + f * 3.4);
    }
  };
});
