/* Scene 1: Ions, the pH ladder & indicators.
   Ion definitions -> Bases vs Alkalis Subset Venn -> Brønsted-Lowry Proton Baseball ->
   SHOWPIECE: pH 0-14 Log-10 Ladder (with ×10 step hops) -> 3 Sharp-Endpoint Indicators Bench ->
   Universal Indicator Spectrum + Red Stamp "NO UNIVERSAL INDICATOR IN TITRATIONS!" -> pH Meter Card. */
scene('ph', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Ion Definitions Compare ('ions')
  const ionComp = sci11Compare(d.fg,
    { title: 'ACIDS → H⁺(aq)', col: '#FF6B6B', body: 'Dissolve in water to produce **H⁺(aq)** ions.\n\n**HCl(g) → H⁺(aq) + Cl⁻(aq)**\n\nLab acids: **HCl · H₂SO₄ · HNO₃**' },
    { title: 'ALKALIS → OH⁻(aq)', col: '#38BDF8', body: 'Dissolve in water to produce **OH⁻(aq)** ions.\n\n**NaOH(s) → Na⁺(aq) + OH⁻(aq)**\n\nLab alkalis: **NaOH · KOH · Ca(OH)₂ · NH₃(aq)**' },
    { w: 726 });

  // 2. Bases vs Alkalis Subset Venn Panel ('venn')
  const vennPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, vennPanel);
  T(vennPanel, 0, -170, 'ALL ALKALIS ARE BASES — NOT ALL BASES ARE ALKALIS!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Outer ellipse: BASES
  E('ellipse', { cx: 0, cy: 10, rx: 305, ry: 148, fill: 'rgba(139,92,246,0.2)', stroke: '#A78BFA', 'stroke-width': 4 }, vennPanel);
  T(vennPanel, -210, -76, 'BASES', { size: 24, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(vennPanel, -205, -48, 'Neutralise acids', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const cuoChip = chip(vennPanel, 'CuO (insoluble)', { size: 18, fill: '#3B0764', stroke: '#A78BFA', sw: 2.5, color: '#FFFFFF' });
  tr(cuoChip, -195, 16);
  const mgoChip = chip(vennPanel, 'MgO · Fe₂O₃', { size: 17, fill: '#3B0764', stroke: '#A78BFA', sw: 2.5, color: '#E2E8F0' });
  tr(mgoChip, -195, 74);
  // Inner ellipse: ALKALIS (soluble bases)
  const alkG = G(vennPanel);
  E('ellipse', { cx: 112, cy: 14, rx: 172, ry: 110, fill: 'rgba(14,165,233,0.28)', stroke: '#38BDF8', 'stroke-width': 4 }, alkG);
  T(alkG, 112, -52, 'ALKALIS', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(alkG, 112, -24, 'SOLUBLE bases → OH⁻(aq)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(alkG, 112, 16, 'NaOH · KOH · Ca(OH)₂', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const nh3Chip = chip(alkG, 'NH₃(aq) — NO METAL!', { size: 17, fill: '#0369A1', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(nh3Chip, 112, 68);
  T(vennPanel, 0, 186, 'CuO is a base, NOT an alkali — it does not dissolve in water!', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Brønsted-Lowry Proton Baseball Panel ('bronsted')
  const blPanel = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, blPanel);
  T(blPanel, 0, -152, 'BRØNSTED–LOWRY PROTON TRANSFER', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(blPanel, 0, -112, 'NH₃(aq)  +  H₂O(l)   ⇌   NH₄⁺(aq)  +  OH⁻(aq)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Pitcher (H2O = Acid / Proton Donor)
  E('rect', { x: -315, y: -62, width: 250, height: 148, rx: 18, fill: 'rgba(127,29,29,0.45)', stroke: '#FF6B6B', 'stroke-width': 3 }, blPanel);
  T(blPanel, -190, -22, 'H₂O  →  OH⁻', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(blPanel, -190, 16, 'PROTON DONOR', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(blPanel, -190, 52, 'Acts as the ACID!', { size: 18, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  // Catcher (NH3 = Base / Proton Acceptor)
  E('rect', { x: 65, y: -62, width: 250, height: 148, rx: 18, fill: 'rgba(12,74,110,0.45)', stroke: '#38BDF8', 'stroke-width': 3 }, blPanel);
  T(blPanel, 190, -22, 'NH₃  →  NH₄⁺', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(blPanel, 190, 16, 'PROTON ACCEPTOR', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(blPanel, 190, 52, 'Acts as the BASE!', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Animated flying H+ proton ball
  const protonBall = G(blPanel);
  E('circle', { r: 24, fill: ball('#FFE45C', '#D97706'), stroke: '#FFFFFF', 'stroke-width': 3 }, protonBall);
  T(protonBall, 0, 8, 'H⁺', { size: 21, weight: 800, anchor: 'middle', fill: '#0C1826' });
  const blHook = chip(blPanel, 'ACID = PROTON DONOR  ·  BASE = PROTON CATCHER!', { size: 20, fill: '#1E293B', stroke: SCI11.gold, sw: 3, color: '#FFE45C' });
  tr(blHook, 0, 138);

  // 4. SHOWPIECE: pH 0-14 Log-10 Ladder ('phscale' + 'phlog')
  const phPanel = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, phPanel);
  T(phPanel, 0, -188, 'THE pH 0–14 LOGARITHMIC LADDER (×10 PER UNIT)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const PH_COLS = ['#991B1B', '#DC2626', '#EF4444', '#EA580C', '#F97316', '#EAB308', '#FACC15', '#22C55E', '#10B981', '#0EA5E9', '#3B82F6', '#6366F1', '#7C3AED', '#9333EA', '#6B21A8'];
  const barX0 = -322, cellW = 43;
  const cells = [];
  for (let p = 0; p <= 14; p++) {
    const cx = barX0 + p * cellW;
    const cg = G(phPanel);
    E('rect', { x: cx, y: -74, width: cellW - 3, height: 68, rx: 6, fill: PH_COLS[p], stroke: p === 7 ? '#FFFFFF' : 'rgba(255,255,255,0.22)', 'stroke-width': p === 7 ? 3 : 1.5 }, cg);
    T(cg, cx + (cellW - 3) / 2, -32, String(p), { size: 20, weight: 800, anchor: 'middle', fill: p >= 5 && p <= 6 ? '#0F172A' : '#FFFFFF' });
    cells.push(cg);
  }
  // Zone headers
  T(phPanel, -185, -138, '◀  ACIDIC (pH < 7)', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(phPanel, -1, -138, 'NEUTRAL (7)', { size: 18, weight: 800, anchor: 'middle', fill: '#22C55E' });
  T(phPanel, 185, -138, 'ALKALINE (pH > 7)  ▶', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Example tags below bar
  [
    [1, 'HCl', '#FCA5A5'],
    [2.3, 'lemon', '#FDBA74'],
    [4, 'acid rain', '#FDE047'],
    [7, 'water', '#56D69B'],
    [8.2, 'blood 7.4', '#67E8F9'],
    [11, 'NH₃(aq)', '#A5B4FC'],
    [13.4, 'NaOH', '#D8B4FE'],
  ].forEach(([p, lbl, col]) => {
    const px = barX0 + p * cellW + 20;
    T(phPanel, px, 26, lbl, { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
  });
  // Log-10 jump overlays (shown on 'phlog')
  const logOverlay = G(phPanel);
  const hop1 = arrow(logOverlay, barX0 + 5 * cellW + 20, -78, barX0 + 3 * cellW + 20, -78, { color: '#FFE45C', width: 4, bend: 36 });
  const hop2 = arrow(logOverlay, barX0 + 7 * cellW + 20, -78, barX0 + 4 * cellW + 20, -78, { color: '#38BDF8', width: 4, bend: 52 });
  E('rect', { x: -328, y: 58, width: 312, height: 142, rx: 16, fill: 'rgba(127,29,29,0.48)', stroke: '#FFE45C', 'stroke-width': 3 }, logOverlay);
  T(logOverlay, -172, 96, 'pH 5  →  pH 3', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(logOverlay, -172, 134, '2 units = 10 × 10 = 100×', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(logOverlay, -172, 172, '100× higher [H⁺] (NOT 2×!)', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: 16, y: 58, width: 312, height: 142, rx: 16, fill: 'rgba(12,74,110,0.48)', stroke: '#38BDF8', 'stroke-width': 3 }, logOverlay);
  T(logOverlay, 172, 96, 'pH 7  →  pH 4 (Acid Rain)', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(logOverlay, 172, 134, '3 units = 10³ = 1,000×', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(logOverlay, 172, 172, '1,000× higher [H⁺] than water!', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 5. SHOWPIECE: 3 Sharp-Endpoint Indicators Bench ('ind3')
  const indPanel = G(d.fg);
  E('rect', { x: -358, y: -224, width: 716, height: 448, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#F472B6', 'stroke-width': 4 }, indPanel);
  T(indPanel, 0, -180, '3 SHARP-ENDPOINT INDICATORS BENCH', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const indCols = [
    { cx: -222, name: 'LITMUS', acidC: '#EF4444', alkC: '#3B82F6', acidT: 'RED', alkT: 'BLUE', note: 'Purple at neutral\nAcid vs alkali test', stroke: '#94A3B8' },
    { cx: 0, name: 'PHENOLPHTHALEIN', acidC: '#94A3B8', alkC: '#EC4899', acidT: 'COLOURLESS', alkT: 'HOT PINK', note: 'Colourless in acid/neutral\n★ Titration star!', stroke: '#EC4899' },
    { cx: 222, name: 'METHYL ORANGE', acidC: '#EF4444', alkC: '#FACC15', acidT: 'RED', alkT: 'YELLOW', note: 'Orange endpoint (~pH 4)\nSharp titration change', stroke: '#F59E0B' },
  ];
  const indCards = indCols.map(ic => {
    const ig = G(indPanel);
    E('rect', { x: ic.cx - 102, y: -146, width: 204, height: 342, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: ic.stroke, 'stroke-width': 3 }, ig);
    T(ig, ic.cx, -112, ic.name, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    const tAcid = testTube(ig, 36, 118, { level: 0.65, liquid: ic.acidC, opacity: ic.name === 'PHENOLPHTHALEIN' ? 0.16 : 0.9 });
    tr(tAcid, ic.cx - 44, -20);
    const tAlk = testTube(ig, 36, 118, { level: 0.65, liquid: ic.alkC, opacity: 0.92 });
    tr(tAlk, ic.cx + 44, -20);
    T(ig, ic.cx - 44, 62, 'ACID', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    T(ig, ic.cx + 44, 62, 'ALKALI', { size: 14, weight: 800, anchor: 'middle', fill: '#93C5FD' });
    T(ig, ic.cx - 44, 86, ic.acidT, { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(ig, ic.cx + 44, 86, ic.alkT, { size: 13.5, weight: 800, anchor: 'middle', fill: ic.alkC });
    T(ig, ic.cx, 134, ic.note, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });
    return ig;
  });

  // 6. Universal Indicator + Red Stamp ('ui')
  const uiPanel = G(d.fg);
  E('rect', { x: -358, y: -215, width: 716, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, uiPanel);
  T(uiPanel, 0, -168, 'UNIVERSAL INDICATOR — CONTINUOUS SPECTRUM', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    [-256, '#EF4444', 'pH 1–3', 'Red-Orange'],
    [-128, '#FACC15', 'pH 4–6', 'Yellow'],
    [0, '#22C55E', 'pH 7', 'Green'],
    [128, '#3B82F6', 'pH 8–10', 'Blue'],
    [256, '#9333EA', 'pH 11–14', 'Purple'],
  ].forEach(([cx, col, phR, cname]) => {
    E('rect', { x: cx - 58, y: -130, width: 116, height: 88, rx: 14, fill: col }, uiPanel);
    T(uiPanel, cx, -90, phR, { size: 19, weight: 800, anchor: 'middle', fill: col === '#FACC15' ? '#0F172A' : '#FFFFFF' });
    T(uiPanel, cx, -60, cname, { size: 15.5, weight: 700, anchor: 'middle', fill: col === '#FACC15' ? '#0F172A' : '#FFFFFF', font: FB });
  });
  T(uiPanel, 0, -6, 'Great for estimating pH — terrible for spotting one exact drop!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const uiStamp = sci11Stamp(uiPanel, 'NO UNIVERSAL INDICATOR IN TITRATIONS!', '#EF4444');
  tr(uiStamp, 0, 96, 0.62);

  // 7. pH Meter Summary Card ('meter')
  const cMeter = sci11Card(d.fg,
    '**PICK THE RIGHT TOOL:**\n• **Litmus**: quick acid (red) vs alkali (blue) check\n• **Phenolphthalein / Methyl orange**: sharp titration endpoints\n• **Universal indicator**: estimate approximate pH\n• **Digital pH meter**: exact numeric value (e.g. blood **pH 7.4**)!',
    { w: 710, size: 23, tab: 'INDICATOR CHEAT SHEET', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('venn') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('bronsted') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('phscale') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('phlog') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ind3') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('ui') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('meter') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.shake(mid('ui', 0.48), 8);

  d.pop(ionComp, at('ions') + 0.06, end('ions') + 0.2, 780, 375);
  d.pop(vennPanel, at('venn') + 0.05, end('venn') + 0.2, 780, 378);
  d.pop(blPanel, at('bronsted') + 0.05, end('bronsted') + 0.2, 780, 375);
  d.pop(phPanel, at('phscale') + 0.05, end('phlog') + 0.25, 780, 382);
  d.pop(indPanel, at('ind3') + 0.05, end('ind3') + 0.2, 780, 380);
  d.pop(uiPanel, at('ui') + 0.05, end('ui') + 0.2, 785, 375);
  d.pop(cMeter, at('meter') + 0.06, end('meter') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('venn') && t <= end('venn') + 0.3) {
      op(alkG, P(t, mid('venn', 0.25), 0.45, pop));
    }
    if (t >= at('bronsted') && t <= end('bronsted') + 0.3) {
      const f = ((t - at('bronsted')) * 0.45) % 1;
      const bx = lerp(-95, 95, ease(f)), by = -18 - Math.sin(f * Math.PI) * 58;
      tr(protonBall, bx, by);
    }
    if (t >= at('phscale') - 0.05 && t <= end('phlog') + 0.35) {
      cells.forEach((cg, i) => op(cg, P(t, at('phscale') + 0.12 + i * 0.06, 0.25, pop)));
      const onLog = t >= at('phlog') - 0.05;
      op(logOverlay, onLog ? P(t, at('phlog') + 0.08, 0.4, easeOut) : 0);
      hop1.set(onLog ? P(t, at('phlog') + 0.25, 0.7, easeOut) : 0);
      hop2.set(onLog ? P(t, mid('phlog', 0.45), 0.7, easeOut) : 0);
    }
    if (t >= at('ind3') && t <= end('ind3') + 0.3) {
      indCards.forEach((ig, i) => op(ig, P(t, at('ind3') + 0.15 + i * 0.65, 0.4, pop)));
    }
    if (t >= at('ui') && t <= end('ui') + 0.3) {
      uiStamp.set(P(t, mid('ui', 0.48), 0.35, linear));
    }
  };
});
