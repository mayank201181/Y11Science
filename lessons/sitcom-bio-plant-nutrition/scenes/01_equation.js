/* Scene 1: Photosynthesis & fate of glucose.
   Showpieces: (A) Balanced Symbol Equation & Atom-Count Ledger (6CO2 + 6H2O -> C6H12O6 + 6O2, 6C/12H/18O),
   (B) Chlorophyll Light-Spectrum Panel (red & blue absorbed, green reflected) + 24/7 Day/Dusk/Night Gas Dial,
   (C) Animated 6-Branch Fate-of-Glucose Radial Web + Starch vs Glucose Osmosis Compare. */
scene('equation', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Definition & Endothermic card ('def')
  const cDef = sci11Card(d.fg,
    '**PHOTOSYNTHESIS (ENDOTHERMIC REACTION)**\n• Green plants use **light energy** absorbed by **chlorophyll** (in chloroplasts)\n• Converts **carbon dioxide + water** into **glucose + oxygen**\n• **Endothermic:** takes in energy, storing it as **chemical energy** in glucose',
    { w: 710, size: 24, tab: 'ENDOTHERMIC', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. Word Equation Panel ('word')
  const wordPanel = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, wordPanel);
  T(wordPanel, 0, -148, 'WORD EQUATION — CONDITIONS ON THE ARROW', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rBox = chip(wordPanel, 'carbon dioxide  +  water', { size: 22, w: 280, fill: '#0C4A6E', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' });
  tr(rBox, -190, -16);
  const pBox = chip(wordPanel, 'glucose  +  oxygen', { size: 22, w: 240, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(pBox, 200, -16);
  const wArr = arrow(wordPanel, -42, -16, 70, -16, { color: '#FFE45C', width: 6, head: 15 });
  const cLight = chip(wordPanel, 'light energy', { size: 19, fill: '#451A03', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(cLight, 14, -68);
  const cChl = chip(wordPanel, 'chlorophyll', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#BBF7D0' });
  tr(cChl, 14, 38);
  E('rect', { x: -320, y: 92, width: 640, height: 68, rx: 14, fill: 'rgba(185,28,28,0.28)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, wordPanel);
  T(wordPanel, 0, 134, 'Light & chlorophyll are **CONDITIONS** — NEVER write them as reactants!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. SHOWPIECE 1A: Balanced Symbol Equation & Atom-Count Ledger ('bal')
  const balPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, balPanel);
  T(balPanel, 0, -184, 'BALANCED SYMBOL EQUATION — ATOM CONSERVATION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Big formula banner
  E('rect', { x: -325, y: -152, width: 650, height: 76, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#A78BFA', 'stroke-width': 3 }, balPanel);
  T(balPanel, 0, -104, '6CO₂  +  6H₂O   →   C₆H₁₂O₆  +  6O₂', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Mini molecules
  const mCo2 = molCO2(balPanel, 13); tr(mCo2, -238, -36);
  const mH2o = molH2O(balPanel, 13); tr(mH2o, -110, -36);
  const mArr = arrow(balPanel, -48, -36, 36, -36, { color: '#FFE45C', width: 5, head: 13 });
  const mGlu = molGlucose(balPanel, 24); tr(mGlu, 110, -36);
  const mO2 = molO2(balPanel, 13); tr(mO2, 232, -36);
  // Left vs Right Ledger boxes
  const mkLedger = (cx, title, col, rows) => {
    const g = G(balPanel);
    E('rect', { x: cx - 150, y: 12, width: 300, height: 146, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 3 }, g);
    T(g, cx, 42, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    rows.forEach((r, idx) => T(g, cx, 74 + idx * 28, r, { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return g;
  };
  const ledL = mkLedger(-170, 'REACTANTS (LEFT)', '#38BDF8', ['C:  6  (from 6CO₂)', 'H:  12 (from 6H₂O)', 'O:  12 + 6 = 18 O']);
  const ledR = mkLedger(170, 'PRODUCTS (RIGHT)', '#56D69B', ['C:  6  (in C₆H₁₂O₆)', 'H:  12 (in C₆H₁₂O₆)', 'O:  6 + 12 = 18 O']);
  const eqSign = T(balPanel, 0, 102, '=', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(balPanel, 0, 196, '6 C · 12 H · 18 O on both sides!  Isotope test: **O₂ comes from splitting H₂O**', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  // 4. SHOWPIECE 1B: Chlorophyll Light Spectrum ('chloro')
  const specPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, specPanel);
  T(specPanel, 0, -168, 'CHLOROPHYLL — WHY LEAVES LOOK GREEN', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bigChl = chloroplast(specPanel, 240, 116); tr(bigChl, 30, 32);
  // Three colour beams coming from top-left
  const redBeam = arrow(specPanel, -275, -104, -56, 4, { color: '#EF4444', width: 7, head: 15 });
  const blueBeam = arrow(specPanel, -275, 4, -76, 38, { color: '#3B82F6', width: 7, head: 15 });
  const greenIn = arrow(specPanel, -275, 82, -68, 66, { color: '#22C55E', width: 7, head: 15 });
  const greenOut = arrow(specPanel, 130, 10, 275, -88, { color: '#22C55E', width: 7, head: 15 });
  T(specPanel, -275, -120, 'RED light → ABSORBED', { size: 17.5, weight: 800, fill: '#FCA5A5' });
  T(specPanel, -275, -12, 'BLUE light → ABSORBED', { size: 17.5, weight: 800, fill: '#93C5FD' });
  T(specPanel, -275, 114, 'GREEN light', { size: 17.5, weight: 800, fill: '#86EFAC' });
  T(specPanel, 200, -104, 'REFLECTED\nto our eyes!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 24 });
  T(specPanel, 0, 174, 'Absorbs **RED & BLUE** wavelengths · **REFLECTS GREEN** light!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 5. 24/7 Day / Compensation Point / Night Gas Exchange ('daynight')
  const dnPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, dnPanel);
  T(dnPanel, 0, -178, 'NET GAS EXCHANGE — RESPIRATION RUNS 24/7!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dnCols = [
    ['BRIGHT DAY', '#F5B731', -222, 'Photo > Resp\n\n**NET CO₂ IN**\n**NET O₂ OUT**'],
    ['DAWN / DUSK', '#A78BFA', 0, 'Photo = Resp\n(Compensation Pt)\n**ZERO NET**\n**EXCHANGE**'],
    ['DARKNESS', '#38BDF8', 222, 'Resp ONLY\n(No Photo)\n**NET O₂ IN**\n**NET CO₂ OUT**'],
  ].map(([title, col, cx, body]) => {
    const g = G(dnPanel);
    E('rect', { x: cx - 102, y: -144, width: 204, height: 248, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 3 }, g);
    T(g, cx, -108, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(g, cx, -62, body, { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 28 });
    return g;
  });
  E('rect', { x: -324, y: 126, width: 648, height: 68, rx: 14, fill: 'rgba(20,83,45,0.65)', stroke: '#56D69B', 'stroke-width': 2.5 }, dnPanel);
  T(dnPanel, 0, 168, 'Aerobic respiration (**glucose + O₂ → CO₂ + H₂O**) NEVER stops!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 6. SHOWPIECE 1C: 6-Branch Fate-of-Glucose Radial Web ('uses1' + 'uses2')
  const webPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: C.glucose, 'stroke-width': 4 }, webPanel);
  T(webPanel, 0, -190, 'SIX FATES OF GLUCOSE IN A PLANT', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const branches = [
    [-218, -104, '1. RESPIRATION', 'Releases ATP energy', '#FF9466'],
    [-218, 12, '2. CELLULOSE', 'Rigid cell walls', '#F5B731'],
    [-218, 128, '3. SUCROSE', 'Phloem transport', '#38BDF8'],
    [218, -104, '4. STARCH', 'Insoluble storage', '#56D69B'],
    [218, 12, '5. AMINO ACIDS', '+ NO₃⁻ → Proteins', '#A78BFA'],
    [218, 128, '6. FATS & OILS', 'Stored in seeds', '#FB7185'],
  ];
  const branchGs = branches.map(([bx, by, t1, t2, col]) => {
    const g = G(webPanel);
    const sx = bx < 0 ? -48 : 48, ex = bx < 0 ? bx + 114 : bx - 114;
    arrow(g, sx, 12, ex, by, { color: col, width: 4, head: 10 });
    E('rect', { x: bx - 114, y: by - 36, width: 228, height: 74, rx: 14, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 3 }, g);
    T(g, bx, by - 6, t1, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(g, bx, by + 22, t2, { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });
  const hubGlu = molGlucose(webPanel, 42); tr(hubGlu, 0, 12);
  T(webPanel, 0, 19, 'C₆H₁₂O₆', { size: 15, weight: 800, anchor: 'middle', fill: '#1E293B' });

  // 7. Starch vs Glucose Compare ('starchwhy')
  const cmpStarch = sci11Compare(d.fg,
    { title: '✗ STORING GLUCOSE', col: SCI11.bad, body: '**Soluble** in cell sap.\nLowers water potential and draws water in by **osmosis**!' },
    { title: '✓ STORING STARCH', col: SCI11.good, body: '**Insoluble & compact!**\nDoes **NOT affect water potential** or osmosis.\n(¹⁴CO₂ traces C into starch, cellulose & proteins)' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('word') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('bal') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('chloro') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('daynight') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('uses1') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('uses2') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('starchwhy') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 780, 370);
  d.pop(wordPanel, at('word') + 0.06, end('word') + 0.2, 780, 380);
  d.pop(balPanel, at('bal') + 0.06, end('bal') + 0.2, 780, 385);
  d.pop(specPanel, at('chloro') + 0.06, end('chloro') + 0.2, 780, 385);
  d.pop(dnPanel, at('daynight') + 0.06, end('daynight') + 0.2, 780, 385);
  d.pop(webPanel, at('uses1') + 0.06, end('uses2') + 0.2, 780, 385);
  d.pop(cmpStarch, at('starchwhy') + 0.06, end('starchwhy') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('word') && t <= end('word') + 0.3) {
      wArr.set(P(t, at('word') + 0.2, 0.55, easeOut));
    }
    if (t >= at('bal') && t <= end('bal') + 0.3) {
      mArr.set(P(t, at('bal') + 0.25, 0.5, easeOut));
      op(ledL, P(t, mid('bal', 0.22), 0.35, linear));
      op(ledR, P(t, mid('bal', 0.48), 0.35, linear));
      op(eqSign, P(t, mid('bal', 0.55), 0.3, pop));
    }
    if (t >= at('chloro') && t <= end('chloro') + 0.3) {
      redBeam.set(P(t, at('chloro') + 0.15, 0.45, easeOut));
      blueBeam.set(P(t, at('chloro') + 0.3, 0.45, easeOut));
      greenIn.set(P(t, mid('chloro', 0.42), 0.35, easeOut));
      greenOut.set(P(t, mid('chloro', 0.55), 0.4, easeOut));
    }
    if (t >= at('daynight') && t <= end('daynight') + 0.3) {
      op(dnCols[0], P(t, mid('daynight', 0.18), 0.35, linear));
      op(dnCols[1], P(t, mid('daynight', 0.65), 0.35, linear));
      op(dnCols[2], P(t, mid('daynight', 0.42), 0.35, linear));
    }
    if (t >= at('uses1') && t <= end('uses2') + 0.3) {
      const k = 1 + 0.04 * wave(t, 1.8);
      tr(hubGlu, 0, 12, k);
      const on2 = t >= at('uses2') - 0.05;
      op(branchGs[0], P(t, at('uses1') + 0.15, 0.3, linear));
      op(branchGs[1], P(t, mid('uses1', 0.38), 0.3, linear));
      op(branchGs[2], P(t, mid('uses1', 0.68), 0.3, linear));
      op(branchGs[3], on2 ? P(t, at('uses2') + 0.12, 0.3, linear) : 0.14);
      op(branchGs[4], on2 ? P(t, mid('uses2', 0.36), 0.3, linear) : 0.14);
      op(branchGs[5], on2 ? P(t, mid('uses2', 0.68), 0.3, linear) : 0.14);
    }
  };
});
