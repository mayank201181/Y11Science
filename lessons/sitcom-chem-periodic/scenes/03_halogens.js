/* Scene 3: Group VII — Halogens & opposite trends.
   SHOWPIECE 1: Group VII Physical State & Colour Strip (Cl2 pale yellow-green gas -> Br2 red-brown liquid + orange vapour ->
   I2 grey-black solid + purple vapour -> At2 black solid prediction) + Intermolecular forces BP rise.
   SHOWPIECE 2: Opposite Reactivity Arena comparing Group I (Lose e- ↑ DOWN) vs Group VII (Gain e- ↓ DOWN).
   SHOWPIECE 3: HCl in Water (mobile H+ & Cl- ions, acidic & conductive) vs Methylbenzene (neutral covalent molecules). */
scene('halogens', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Halogen vs Halide & Diatomic intro ('intro')
  const cIntro = sci11Card(d.fg,
    '**GROUP VII HALOGENS (F₂, Cl₂, Br₂, I₂, At₂)**\n• **7 outer electrons** → gain **1e⁻** to form **1− halide ions** (**F⁻, Cl⁻, Br⁻, I⁻**)\n• Exist as **diatomic molecules** (two covalently bonded atoms: **X₂**)\n• **Halogen** = element (**Cl₂**)   ·   **Halide** = negative ion (**Cl⁻**)',
    { w: 710, size: 23.5, tab: 'HALOGEN vs HALIDE', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 1: Group VII State & Colour Strip ('states', 'bp', 'astatine')
  const stG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, stG);
  const stHead = T(stG, 0, -190, 'GROUP VII AT ROOM TEMPERATURE — COLOUR DARKENS & BP RISES', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const jars = [
    { sym: 'Cl₂', x: -246, state: 'GAS',    col: '#BEF264', bg: 'rgba(190,242,100,0.22)', desc: 'Pale yellow-green\ngas', bp: '−34 °C' },
    { sym: 'Br₂', x: -82,  state: 'LIQUID', col: '#EA580C', bg: 'rgba(234,88,12,0.28)',   desc: 'Red-brown liquid\n(orange vapour)', bp: '59 °C' },
    { sym: 'I₂',  x: 82,   state: 'SOLID',  col: '#A855F7', bg: 'rgba(168,85,247,0.25)',  desc: 'Grey-black solid\n(purple vapour)', bp: '184 °C' },
    { sym: 'At₂', x: 246,  state: 'SOLID?', col: '#94A3B8', bg: 'rgba(15,23,42,0.85)',    desc: 'PREDICT: Black solid\nLeast reactive!', bp: 'Higher!' },
  ];
  const jarNodes = jars.map((j, ji) => {
    const g = G(stG); tr(g, j.x, -42);
    E('rect', { x: -66, y: -96, width: 132, height: 158, rx: 14, fill: j.bg, stroke: j.col, 'stroke-width': 3 }, g);
    // Stopper
    E('rect', { x: -36, y: -110, width: 72, height: 18, rx: 5, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2 }, g);
    if (ji === 0) {
      // Gas diatomic pairs floating
      [[-24, -44], [22, -16], [-18, 22], [24, 34]].forEach(([px, py]) => {
        E('circle', { cx: px - 6, cy: py, r: 7, fill: '#BEF264', stroke: '#365314', 'stroke-width': 1.5 }, g);
        E('circle', { cx: px + 6, cy: py, r: 7, fill: '#BEF264', stroke: '#365314', 'stroke-width': 1.5 }, g);
      });
    } else if (ji === 1) {
      // Red-brown liquid + orange vapour haze
      E('rect', { x: -62, y: 12, width: 124, height: 46, rx: 10, fill: '#9A3412', opacity: 0.92 }, g);
      E('ellipse', { cx: 0, cy: -28, rx: 46, ry: 34, fill: glow('#FB923C'), opacity: 0.55 }, g);
    } else if (ji === 2) {
      // Grey-black crystals + purple vapour
      E('ellipse', { cx: 0, cy: -34, rx: 48, ry: 38, fill: glow('#C084FC'), opacity: 0.65 }, g);
      [[-34, 42], [-10, 46], [14, 42], [32, 46], [-20, 28], [6, 30]].forEach(([cx, cy]) => {
        E('polygon', { points: `${cx},${cy - 10} ${cx + 10},${cy} ${cx + 4},${cy + 10} ${cx - 10},${cy + 6}`, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 1.5 }, g);
      });
    } else {
      // Black solid crystals for Astatine
      [[-30, 40], [-6, 44], [18, 40], [32, 46], [-16, 24], [12, 26]].forEach(([cx, cy]) => {
        E('polygon', { points: `${cx},${cy - 12} ${cx + 12},${cy} ${cx + 5},${cy + 12} ${cx - 12},${cy + 8}`, fill: '#020617', stroke: '#64748B', 'stroke-width': 2 }, g);
      });
      T(g, 0, -28, 'At₂', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    }
    T(g, 0, -70, `${j.sym} · ${j.state}`, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 88, j.desc, { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', lh: 21, font: FB });
    return g;
  });

  // Bottom IMF explanation banner (shown on 'bp' & 'astatine')
  const imfBox = G(stG);
  E('rect', { x: -328, y: 112, width: 656, height: 96, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, imfBox);
  const imfL1 = T(imfBox, 0, 146, 'Larger molecules + more e⁻  →  **stronger INTERMOLECULAR forces**!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  const imfL2 = T(imfBox, 0, 180, 'More energy needed to separate molecules → **BP INCREASES** (covalent bonds stay intact!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  // 3. SHOWPIECE 2: Opposite Reactivity Arena ('opp')
  const oppG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, oppG);
  T(oppG, 0, -190, 'OPPOSITE REACTIVITY TRENDS — SAME CAUSE, OPPOSITE JOB!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Shared cause header pill
  E('rect', { x: -332, y: -158, width: 664, height: 58, rx: 12, fill: 'rgba(45,212,191,0.16)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, oppG);
  T(oppG, 0, -122, 'BOTH GROUPS DOWN: More shells + distance + shielding → WEAKER pull', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Left column: Group I
  E('rect', { x: -332, y: -82, width: 318, height: 286, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, oppG);
  T(oppG, -173, -44, 'GROUP I (METALS)', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(oppG, -173, -10, 'Job: **LOSE** 1 outer e⁻', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(oppG, -155, 34, 'Li  (least reactive)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(oppG, -155, 68, 'Na', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(oppG, -155, 102, 'K   (MOST reactive!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const arrG1 = arrow(oppG, -296, 22, -296, 114, { color: '#56D69B', width: 6, head: 16 });
  T(oppG, -173, 150, 'Weaker pull = **EASIER** to lose!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  T(oppG, -173, 182, 'Reactivity INCREASES down ↓', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right column: Group VII
  E('rect', { x: 14, y: -82, width: 318, height: 286, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 3 }, oppG);
  T(oppG, 173, -44, 'GROUP VII (HALOGENS)', { size: 22, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(oppG, 173, -10, 'Job: **GAIN** 1 incoming e⁻', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FF6B6B' });
  T(oppG, 155, 34, 'F₂ > Cl₂  (MOST!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(oppG, 155, 68, 'Br₂', { size: 18, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  T(oppG, 155, 102, 'I₂  (least reactive)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  const arrG7 = arrow(oppG, 296, 114, 296, 22, { color: '#FF6B6B', width: 6, head: 16 });
  T(oppG, 173, 150, 'Weaker pull = **HARDER** to gain!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });
  T(oppG, 173, 182, 'Reactivity DECREASES down ↓', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 4. Hydrogen Halides ('hh')
  const cHH = sci11Card(d.fg,
    '**HYDROGEN HALIDES: H₂(g) + Cl₂(g) → 2HCl(g)**\n• Covalent gases formed when halogens react with hydrogen\n• **Chlorine:** reacts fast (explosively in sunlight!)\n• **Iodine:** reacts only **slowly and reversibly** (less reactive!)',
    { w: 710, size: 23.5, tab: 'HYDROGEN HALIDES', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  // 5. SHOWPIECE 3: HCl in Water vs Methylbenzene Split Beakers ('water')
  const watG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, watG);
  T(watG, 0, -190, 'SOLVENT TRAP — HCl IN WATER vs METHYLBENZENE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Beaker: HCl in Water (ionised H+ and Cl-)
  const bkL = beaker(watG, 210, 185, { level: 0.72, liquid: '#38BDF8', opacity: 0.28 });
  tr(bkL, -168, -28);
  T(watG, -168, -142, 'HCl IN WATER', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const ionPts = [[-222, -40, 'H⁺', '#FF6B6B'], [-124, -18, 'Cl⁻', '#56D69B'], [-194, 24, 'Cl⁻', '#56D69B'], [-136, 32, 'H⁺', '#FF6B6B']];
  const ionEls = ionPts.map(([ix, iy, lbl, col]) => {
    const g = G(watG); tr(g, ix, iy);
    E('circle', { r: 19, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    T(g, 0, 7, lbl, { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return { g, ix, iy };
  });
  T(watG, -172, 102, 'IONISES → Mobile **H⁺ + Cl⁻**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(watG, -172, 132, '✓ Acidic · ✓ Conducts · ✓ Fizzes Mg', { size: 15.5, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  // Right Beaker: HCl in Methylbenzene (neutral covalent molecules)
  const bkR = beaker(watG, 210, 185, { level: 0.72, liquid: '#F5B731', opacity: 0.18 });
  tr(bkR, 172, -28);
  T(watG, 172, -142, 'HCl IN METHYLBENZENE', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const molPts = [[128, -36], [212, -14], [144, 26], [208, 34]];
  const molEls = molPts.map(([mx, my]) => {
    const g = G(watG); tr(g, mx, my);
    E('circle', { cx: -11, cy: 0, r: 11, fill: '#E2E8F0', stroke: '#0F172A', 'stroke-width': 1.8 }, g);
    E('circle', { cx: 11, cy: 0, r: 14, fill: '#94A3B8', stroke: '#0F172A', 'stroke-width': 1.8 }, g);
    T(g, -11, 5, 'H', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, 11, 5, 'Cl', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return { g, mx, my };
  });
  T(watG, 172, 102, 'Neutral **covalent HCl** molecules', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(watG, 172, 132, '✗ No H⁺ · ✗ No charge · ✗ Not acidic', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -290, y: 158, width: 580, height: 48, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: '#F5B731', 'stroke-width': 2.5 }, watG);
  T(watG, 0, 190, 'HOOK:  NO WATER  =  NO H⁺ IONS  =  NOT ACIDIC!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('states') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('bp') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('astatine') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('opp') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('hh') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('water') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(cIntro, at('intro') + 0.05, end('intro') + 0.2, 780, 365);
  d.pop(stG, at('states') + 0.05, end('astatine') + 0.2, 780, 385);
  d.pop(oppG, at('opp') + 0.05, end('opp') + 0.2, 780, 385);
  d.pop(cHH, at('hh') + 0.05, end('hh') + 0.2, 780, 365);
  d.pop(watG, at('water') + 0.05, end('water') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('states') && t <= end('astatine') + 0.3) {
      const isBp = t >= at('bp') - 0.05;
      const isAt = t >= at('astatine') - 0.05;
      op(jarNodes[0], P(t, at('states') + 0.05, 0.35));
      op(jarNodes[1], P(t, mid('states', 0.32), 0.35));
      op(jarNodes[2], P(t, mid('states', 0.65), 0.35));
      op(jarNodes[3], isAt ? P(t, at('astatine') + 0.05, 0.4, pop) : 0.14);
      op(imfBox, isBp ? P(t, at('bp') + 0.05, 0.35) : 0);
      if (isAt) {
        setText(stHead, 'PREDICT ASTATINE (At₂) — DARKER SOLID & LESS REACTIVE!');
        setText(imfL1, 'At₂: Diatomic molecule · Black / very dark solid · Higher BP!');
        setText(imfL2, 'More shells + shielding → harder to gain e⁻ → LESS reactive than I₂!');
      } else if (isBp) {
        setText(stHead, 'WHY BOILING POINTS INCREASE DOWN GROUP VII (Cl₂ → Br₂ → I₂)');
        setText(imfL1, 'Larger molecules + more e⁻ → stronger INTERMOLECULAR forces!');
        setText(imfL2, 'More energy needed to separate molecules (covalent bonds do NOT break!)');
      } else {
        setText(stHead, 'GROUP VII AT ROOM TEMPERATURE — COLOUR DARKENS & STATES CHANGE');
      }
    }
    if (t >= at('opp') && t <= end('opp') + 0.3) {
      arrG1.set(P(t, mid('opp', 0.3), 0.7));
      arrG7.set(P(t, mid('opp', 0.55), 0.7));
    }
    if (t >= at('water')) {
      const mv = S.reduce ? 0 : 1;
      ionEls.forEach(({ g, ix, iy }, i) => tr(g, ix + Math.sin(t * 2.5 + i * 1.7) * 10 * mv, iy + Math.cos(t * 2.1 + i) * 8 * mv));
      molEls.forEach(({ g, mx, my }, i) => tr(g, mx + Math.sin(t * 1.3 + i * 2) * 5 * mv, my + Math.cos(t * 1.1 + i) * 4 * mv));
    }
  };
});
