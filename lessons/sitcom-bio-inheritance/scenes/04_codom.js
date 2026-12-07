/* Scene 4: Codominance, ABO blood groups, X-linked recessive inheritance & pedigree charts.
   Bespoke animated Codominance ABO Blood-Group Matrix + live I^A I^O x I^B I^O cross (25% Group O),
   X vs Y chromosome comparison + Haemophilia Punnett square, and animated Pedigree Chart. */
scene('codom', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Codominance Intro Card ('codom')
  const cCodom = sci11Card(d.fg,
    '**CODOMINANCE:** BOTH alleles are fully expressed in the heterozygote — neither masks the other!\n• **Snapdragons:** CᴿCᵂ = **pink** heterozygote\n• **Sickle-cell anaemia:** HbᴬHbˢ (trait) makes **BOTH** normal & abnormal haemoglobin!',
    { w: 720, size: 25, tab: 'BOTH ALLELES EXPRESSED', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Codominance ABO Blood-Group Matrix + Hidden I^O Cross ('abo' + 'abocross')
  const aboPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, aboPanel);
  const aboTitle = T(aboPanel, 0, -192, 'CODOMINANCE MATRIX — ABO BLOOD GROUPS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Sub-layer A: 4-row Matrix ('abo')
  const matG = G(aboPanel);
  T(matG, 0, -154, '3 alleles:  Iᴬ & Iᴮ (codominant)  ·  both dominant over recessive Iᴼ (or i)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const rows = [
    ['Group A', 'IᴬIᴬ  or  IᴬIᴼ', 'Antigen A on RBCs', '#38BDF8'],
    ['Group B', 'IᴮIᴮ  or  IᴮIᴼ', 'Antigen B on RBCs', '#A78BFA'],
    ['Group AB', 'IᴬIᴮ', 'BOTH A & B antigens (codominant)', '#56D69B'],
    ['Group O', 'IᴼIᴼ  (or  ii)', 'NO antigens (recessive)', '#F5B731'],
  ];
  const matRows = rows.map(([grp, geno, anti, col], i) => {
    const rg = G(matG), y = -112 + i * 74;
    E('rect', { x: -326, y: y - 28, width: 652, height: 60, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('circle', { cx: -288, cy: y + 2, r: 20, fill: ball(col, SC_INK), stroke: '#FFFFFF', 'stroke-width': 2 }, rg);
    T(rg, -288, y + 8, grp.replace('Group ', ''), { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(rg, -252, y + 9, grp, { size: 20, weight: 800, fill: col });
    T(rg, -134, y + 9, geno, { size: 19.5, weight: 800, fill: '#FFFFFF' });
    T(rg, 36, y + 8, anti, { size: 16.5, weight: 700, fill: '#E2E8F0', font: FB });
    return rg;
  });

  // Sub-layer B: Live I^A I^O x I^B I^O Cross ('abocross')
  const crossG = G(aboPanel);
  // Top gametes: I^B, I^O
  [['Iᴮ', -115], ['Iᴼ', 25]].forEach(([txt, cx]) => {
    E('circle', { cx, cy: -124, r: 24, fill: '#4C1D95', stroke: '#A78BFA', 'stroke-width': 3 }, crossG);
    T(crossG, cx, -116, txt, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });
  // Left gametes: I^A, I^O
  [['Iᴬ', -42], ['Iᴼ', 50]].forEach(([txt, cy]) => {
    E('circle', { cx: -222, cy, r: 24, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 3 }, crossG);
    T(crossG, -222, cy + 8, txt, { size: 22, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  });
  const aboCells = [
    ['IᴬIᴮ', 'Group AB', '#14532D', '#56D69B'],
    ['IᴬIᴼ', 'Group A', '#16324F', '#38BDF8'],
    ['IᴮIᴼ', 'Group B', '#2E1A47', '#C4B5FD'],
    ['IᴼIᴼ', 'Group O · 25%', '#78350F', '#FFE45C'],
  ];
  const aboBoxes = aboCells.map(([geno, ph, bg, col], idx) => {
    const r = Math.floor(idx / 2), c = idx % 2;
    const bx = -185 + c * 140, by = -88 + r * 92;
    E('rect', { x: bx, y: by, width: 140, height: 92, fill: bg, stroke: col, 'stroke-width': 3 }, crossG);
    const inner = G(crossG);
    T(inner, bx + 70, by + 42, geno, { size: 26, weight: 800, anchor: 'middle', fill: col });
    T(inner, bx + 70, by + 72, ph, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return inner;
  });
  // Right callout comparing I^A I^O x I^B I^O vs AB x O
  E('rect', { x: 112, y: -124, width: 222, height: 112, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: SCI11.gold, 'stroke-width': 3 }, crossG);
  T(crossG, 223, -90, 'HIDDEN Iᴼ SURPRISE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(crossG, 223, -58, 'IᴬIᴼ × IᴮIᴼ', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(crossG, 223, -26, 'Group O = 1/4 = 25%!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: 112, y: 2, width: 222, height: 108, rx: 14, fill: 'rgba(127,29,29,0.35)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, crossG);
  T(crossG, 223, 34, 'CONTRAST: AB × O', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(crossG, 223, 66, 'IᴬIᴮ × IᴼIᴼ', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(crossG, 223, 96, '50% A or B · 0% O!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  T(crossG, 0, 178, 'AB parent has NO Iᴼ allele — so AB × O can NEVER produce Group O!', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. X-Linked Recessive Panel ('xlink' + 'haem')
  const xlPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, xlPanel);
  const xlTitle = T(xlPanel, 0, -192, 'X-LINKED RECESSIVE — WHY MALES ARE HIT HARDER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Sub-layer A: X vs Y Chromosome visual ('xlink')
  const xyG = G(xlPanel);
  // Large X chromosome
  E('rect', { x: -275, y: -135, width: 58, height: 220, rx: 28, fill: 'rgba(240,106,138,0.28)', stroke: '#F06A8A', 'stroke-width': 4 }, xyG);
  E('rect', { x: -275, y: -86, width: 58, height: 22, fill: '#F5B731' }, xyG);
  E('rect', { x: -275, y: -26, width: 58, height: 22, fill: '#38BDF8' }, xyG);
  T(xyG, -246, 118, 'Large X', { size: 20, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  // Small Y chromosome
  E('rect', { x: -165, y: 5, width: 46, height: 80, rx: 22, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 4 }, xyG);
  T(xyG, -142, 118, 'Tiny Y', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Explanation cards on right
  E('rect', { x: -85, y: -138, width: 416, height: 112, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, xyG);
  T(xyG, 123, -104, 'MALES (XY) — ONLY ONE X!', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(xyG, 123, -70, 'No matching allele on Y → 1 recessive allele\nis expressed! Males CANNOT be carriers.', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });

  E('rect', { x: -85, y: -10, width: 416, height: 108, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 2.5 }, xyG);
  T(xyG, 123, 24, 'FEMALES (XX) — TWO Xs!', { size: 19, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(xyG, 123, 56, 'Heterozygous XᴴXʰ = unaffected **carrier**!\n**Colour blindness (Xⁿ)** & **haemophilia (Xʰ)**', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });

  const xRule = chip(xyG, 'EXAM RULE: ALWAYS ATTACH ALLELES TO X (XᴴXʰ, XʰY)!', { size: 18.5, fill: '#78350F', stroke: '#FFE45C', sw: 3, color: '#FFFFFF' });
  tr(xRule, 0, 174);

  // Sub-layer B: Haemophilia Cross X^H X^h x X^H Y ('haem')
  const hmG = G(xlPanel);
  [['Xᴴ', -115], ['Y', 25]].forEach(([txt, cx]) => {
    E('circle', { cx, cy: -124, r: 24, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 3 }, hmG);
    T(hmG, cx, -116, txt, { size: 22, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  });
  [['Xᴴ', -42], ['Xʰ', 50]].forEach(([txt, cy]) => {
    E('circle', { cx: -222, cy, r: 24, fill: '#4C1D3D', stroke: '#F06A8A', 'stroke-width': 3 }, hmG);
    T(hmG, -222, cy + 8, txt, { size: 22, weight: 800, anchor: 'middle', fill: '#FBCFE8' });
  });
  const hmCells = [
    ['XᴴXᴴ', 'Unaffected ♀', '#14532D', '#56D69B'],
    ['XᴴY', 'Unaffected ♂', '#16324F', '#38BDF8'],
    ['XᴴXʰ', 'Carrier ♀', '#4C1D95', '#C4B5FD'],
    ['XʰY', 'Haemophilia ♂', '#7F1D1D', '#FF6B6B'],
  ];
  const hmBoxes = hmCells.map(([geno, ph, bg, col], idx) => {
    const r = Math.floor(idx / 2), c = idx % 2;
    const bx = -185 + c * 140, by = -88 + r * 92;
    E('rect', { x: bx, y: by, width: 140, height: 92, fill: bg, stroke: col, 'stroke-width': 3 }, hmG);
    const inner = G(hmG);
    T(inner, bx + 70, by + 42, geno, { size: 25, weight: 800, anchor: 'middle', fill: col });
    T(inner, bx + 70, by + 72, ph, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return inner;
  });
  E('rect', { x: 112, y: -116, width: 222, height: 214, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#FFE45C', 'stroke-width': 3 }, hmG);
  T(hmG, 223, -78, 'READ CAREFULLY!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hmG, 223, -38, 'Daughters affected:', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(hmG, 223, -10, '0% (0 / 2)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hmG, 223, 30, 'Sons affected:', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(hmG, 223, 58, '50% (1 / 2)', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(hmG, 223, 86, '(25% of all children)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(hmG, 0, 178, 'Carrier mother (XᴴXʰ) × Unaffected father (XᴴY) — half of sons affected!', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 4. SHOWPIECE: Animated Pedigree Chart ('pedigree')
  const pedPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, pedPanel);
  T(pedPanel, 0, -184, 'PEDIGREE CHARTS — FAMILY INHERITANCE CLUES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Legend top right
  E('circle', { cx: 165, cy: -130, r: 12, fill: 'none', stroke: '#CBD5E1', 'stroke-width': 3 }, pedPanel);
  T(pedPanel, 188, -124, 'Female', { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
  E('rect', { x: 153, y: -104, width: 24, height: 24, fill: 'none', stroke: '#CBD5E1', 'stroke-width': 3 }, pedPanel);
  T(pedPanel, 188, -86, 'Male', { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
  E('rect', { x: 153, y: -66, width: 24, height: 24, fill: '#F06A8A', stroke: '#F06A8A', 'stroke-width': 3 }, pedPanel);
  T(pedPanel, 188, -48, 'Affected', { size: 17, weight: 700, fill: '#FCA5A5', font: FB });

  // Generation I parents (unshaded carriers)
  E('circle', { cx: -155, cy: -95, r: 28, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 4 }, pedPanel);
  T(pedPanel, -155, -88, '♀', { size: 22, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(pedPanel, -155, -50, 'Carrier (Aa)', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  E('rect', { x: -23, y: -123, width: 56, height: 56, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 4 }, pedPanel);
  T(pedPanel, 5, -88, '♂', { size: 22, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(pedPanel, 5, -50, 'Carrier (Aa)', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Couple & drop lines
  E('line', { x1: -127, y1: -95, x2: -23, y2: -95, stroke: '#CBD5E1', 'stroke-width': 4 }, pedPanel);
  E('line', { x1: -75, y1: -95, x2: -75, y2: -8, stroke: '#CBD5E1', 'stroke-width': 4 }, pedPanel);
  E('line', { x1: -215, y1: -8, x2: 65, y2: -8, stroke: '#CBD5E1', 'stroke-width': 4 }, pedPanel);
  [-215, -75, 65].forEach(cx => E('line', { x1: cx, y1: -8, x2: cx, y2: 24, stroke: '#CBD5E1', 'stroke-width': 4 }, pedPanel));

  // Generation II children
  E('circle', { cx: -215, cy: 52, r: 26, fill: 'rgba(255,255,255,0.06)', stroke: '#CBD5E1', 'stroke-width': 4 }, pedPanel);
  const affChild = G(pedPanel);
  E('rect', { x: -101, y: 26, width: 52, height: 52, fill: '#F06A8A', stroke: '#FFE45C', 'stroke-width': 4 }, affChild);
  T(affChild, -75, 59, 'aa', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(affChild, -75, 102, 'Affected!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('circle', { cx: 65, cy: 52, r: 26, fill: 'rgba(255,255,255,0.06)', stroke: '#CBD5E1', 'stroke-width': 4 }, pedPanel);

  // Golden shortcut banner
  E('rect', { x: -326, y: 124, width: 652, height: 84, rx: 14, fill: 'rgba(20,83,45,0.65)', stroke: '#56D69B', 'stroke-width': 3 }, pedPanel);
  T(pedPanel, 0, 158, 'GOLDEN RULE: 2 unaffected parents + affected child = RECESSIVE!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pedPanel, 0, 190, 'Every generation → suspect **dominant**  ·  Nearly all males → suspect **X-linked**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('abo') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('abocross') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('xlink') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('haem') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pedigree') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(cCodom, at('codom') + 0.06, end('codom') + 0.2, 780, 375);
  d.pop(aboPanel, at('abo') + 0.05, end('abocross') + 0.2, 780, 385);
  d.pop(xlPanel, at('xlink') + 0.05, end('haem') + 0.2, 780, 385);
  d.pop(pedPanel, at('pedigree') + 0.06, end('pedigree') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('abo') && t <= end('abocross') + 0.3) {
      const onCross = t >= at('abocross') - 0.05;
      op(matG, onCross ? 0 : 1);
      op(crossG, onCross ? 1 : 0);
      setText(aboTitle, onCross ? 'SURPRISE CROSS: IᴬIᴼ × IᴮIᴼ → 25% GROUP O!' : 'CODOMINANCE MATRIX — ABO BLOOD GROUPS');
      matRows.forEach((r, i) => op(r, P(t, at('abo') + 0.15 + i * 0.28, 0.35, pop)));
      aboBoxes.forEach((b, i) => op(b, onCross ? P(t, at('abocross') + 0.15 + i * 0.25, 0.35, pop) : 0));
    }
    if (t >= at('xlink') && t <= end('haem') + 0.3) {
      const onHm = t >= at('haem') - 0.05;
      op(xyG, onHm ? 0 : 1);
      op(hmG, onHm ? 1 : 0);
      setText(xlTitle, onHm ? 'HAEMOPHILIA CROSS: XᴴXʰ × XᴴY' : 'X-LINKED RECESSIVE — WHY MALES ARE HIT HARDER');
      hmBoxes.forEach((b, i) => op(b, onHm ? P(t, at('haem') + 0.15 + i * 0.25, 0.35, pop) : 0));
    }
    if (t >= at('pedigree') && t <= end('pedigree') + 0.3) {
      const pulse = 1 + 0.04 * wave(t, 1.3);
      tr(affChild, -75 * (1 - pulse), 52 * (1 - pulse), pulse);
    }
  };
});
