/* Scene 3: Alkenes, cracking & bromine water.
   Unsaturated alkenes & C=C -> Cracking industry why -> Cracking conditions (600-700 °C + silica/alumina) ->
   SHOWPIECE A: Cracking Atom-Ledger Splitter (C10H22 -> C8H18 + C2H4, live C & H counters) ->
   SHOWPIECE B: Alkane vs Alkene Bromine-Water Test Tubes (in the dark, orange -> COLOURLESS) +
   giant COLOURLESS, NOT CLEAR! stamp -> 4 Addition Reactions of Ethene. */
scene('alkenes', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  const drawC = (p, x, y, r, fillA, fillB) => {
    E('circle', { cx: x, cy: y, r: r || 16, fill: ball(fillA || '#38BDF8', fillB || '#0284C7'), stroke: '#BAE6FD', 'stroke-width': 2 }, p);
    T(p, x, y + 5.5, 'C', { size: (r || 16) * 1.05, weight: 800, anchor: 'middle', fill: '#0F172A' });
  };
  const drawH = (p, x, y, r) => {
    E('circle', { cx: x, cy: y, r: r || 12, fill: ball('#56D69B', '#15803D'), stroke: '#BBF7D0', 'stroke-width': 1.5 }, p);
    T(p, x, y + 4.5, 'H', { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  };

  // 1. Alkenes definition + C=C displayed molecules ('alkenedef')
  const alkenePanel = G(d.fg);
  E('rect', { x: -355, y: -218, width: 710, height: 436, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, alkenePanel);
  T(alkenePanel, 0, -174, 'ALKENES (CₙH₂ₙ) · UNSATURATED · AT LEAST ONE C=C', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Ethene
  E('rect', { x: -324, y: -140, width: 300, height: 215, rx: 14, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 2.5 }, alkenePanel);
  T(alkenePanel, -174, -108, 'Ethene · C₂H₄', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -214, y1: -28, x2: -134, y2: -28, stroke: '#FFE45C', 'stroke-width': 5 }, alkenePanel);
  E('line', { x1: -214, y1: -16, x2: -134, y2: -16, stroke: '#FFE45C', 'stroke-width': 5 }, alkenePanel);
  [[-214, -22, -252, -62], [-214, -22, -252, 18], [-134, -22, -96, -62], [-134, -22, -96, 18]].forEach(([x1, y1, x2, y2]) => {
    E('line', { x1, y1, x2, y2, stroke: '#F8FAFC', 'stroke-width': 3 }, alkenePanel);
    drawH(alkenePanel, x2, y2);
  });
  drawC(alkenePanel, -214, -22, 16); drawC(alkenePanel, -134, -22, 16);
  T(alkenePanel, -174, 54, 'Reactive C=C opens easily!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Propene
  E('rect', { x: 18, y: -140, width: 306, height: 215, rx: 14, fill: 'rgba(20,83,45,0.28)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, alkenePanel);
  T(alkenePanel, 171, -108, 'Propene · C₃H₆', { size: 20, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  E('line', { x1: 88, y1: -28, x2: 160, y2: -28, stroke: '#FFE45C', 'stroke-width': 5 }, alkenePanel);
  E('line', { x1: 88, y1: -16, x2: 160, y2: -16, stroke: '#FFE45C', 'stroke-width': 5 }, alkenePanel);
  E('line', { x1: 160, y1: -22, x2: 236, y2: -22, stroke: '#F8FAFC', 'stroke-width': 4 }, alkenePanel);
  drawC(alkenePanel, 88, -22, 16); drawC(alkenePanel, 160, -22, 16); drawC(alkenePanel, 236, -22, 16);
  T(alkenePanel, 171, 22, 'H₂C = CH – CH₃', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(alkenePanel, 171, 54, 'NO 1-carbon "methene" exists!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -324, y: 98, width: 648, height: 92, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: SCI11.gold, 'stroke-width': 2.5 }, alkenePanel);
  T(alkenePanel, 0, 134, 'Alkenes are FAR more reactive than alkanes!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(alkenePanel, 0, 166, 'The C=C double bond (pi bond) opens to let atoms ADD across it!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. Cracking industry why ('crackwhy')
  const crackComp = sci11Compare(d.fg,
    { title: 'SURPLUS (LOW DEMAND)', col: SCI11.bad,
      body: '• Heavy long-chain alkanes\n• **Fuel oil** & **bitumen**\n• Viscous, high boiling point, hard to ignite!' },
    { title: 'CRACKING PRODUCTS', col: SCI11.good,
      body: '• **Thermal decomposition!**\n• **Shorter alkanes** → petrol (high demand!)\n• **Alkenes** (ethene/propene) → monomers for **plastics**!' },
    { w: 720 });

  // 3. Cracking conditions ('crackcond')
  const condCard = sci11Card(d.fg,
    '**CRACKING CONDITIONS — BREAKING STRONG C–C BONDS:**\n• **Catalytic cracking:** high temp **600–700 °C** + **silica or alumina catalyst**\n• **Steam cracking:** very high temperature mixed with **steam**\n• Always breaks a large alkane into **shorter alkane + alkene**!',
    { w: 715, size: 22.5, tab: 'THERMAL DECOMPOSITION', tabCol: '#B45309', stroke: '#FF8A3D', boldFill: '#FFE45C' });

  // 4. SHOWPIECE A: Cracking Atom-Ledger Splitter ('crackeq')
  const ledgerPanel = G(d.fg);
  E('rect', { x: -360, y: -234, width: 720, height: 468, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, ledgerPanel);
  T(ledgerPanel, 0, -190, 'CRACKING ATOM-LEDGER SPLITTER · C₁₀H₂₂ → C₈H₁₈ + C₂H₄', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 10-carbon chain splitting into 8 (octane) + 2 (ethene)
  const octG = G(ledgerPanel), ethG = G(ledgerPanel);
  for (let i = 0; i < 8; i++) {
    const cx = -245 + i * 44;
    if (i < 7) E('line', { x1: cx, y1: -92, x2: cx + 44, y2: -92, stroke: '#F8FAFC', 'stroke-width': 4.5 }, octG);
    drawC(octG, cx, -92, 15, '#38BDF8', '#0284C7');
  }
  T(octG, -91, -50, 'Octane · C₈H₁₈ (alkane)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Ethene fragment (2 carbons with C=C)
  E('line', { x1: 152, y1: -98, x2: 204, y2: -98, stroke: '#FFE45C', 'stroke-width': 5 }, ethG);
  E('line', { x1: 152, y1: -86, x2: 204, y2: -86, stroke: '#FFE45C', 'stroke-width': 5 }, ethG);
  drawC(ethG, 152, -92, 15, '#56D69B', '#15803D');
  drawC(ethG, 204, -92, 15, '#56D69B', '#15803D');
  T(ethG, 178, -50, 'Ethene · C₂H₄ (alkene)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const splitSpark = spark(ledgerPanel, 22, { color: '#FF8A3D' });
  tr(splitSpark, 108, -92);
  const splitCut = T(ledgerPanel, 108, -134, '600–700 °C · SNAP!', { size: 16, weight: 800, anchor: 'middle', fill: '#FDBA74' });

  // Atom ledger check box
  E('rect', { x: -326, y: -12, width: 652, height: 146, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#56D69B', 'stroke-width': 3 }, ledgerPanel);
  T(ledgerPanel, 0, 22, 'CONSERVATION OF ATOMS LEDGER', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rowC = G(ledgerPanel), rowH = G(ledgerPanel);
  T(rowC, -290, 66, 'Carbon (C):', { size: 22, weight: 800, fill: '#38BDF8' });
  T(rowC, -50, 66, '10  =  8  +  2', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rowC, 185, 66, 'BALANCED ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rowH, -290, 110, 'Hydrogen (H):', { size: 22, weight: 800, fill: '#56D69B' });
  T(rowH, -50, 110, '22  =  18  +  4', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rowH, 185, 110, 'BALANCED ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Second cracking equation check
  E('rect', { x: -326, y: 154, width: 652, height: 60, rx: 12, fill: 'rgba(109,40,217,0.38)', stroke: '#C084FC', 'stroke-width': 2.5 }, ledgerPanel);
  T(ledgerPanel, 0, 191, 'Also check:  C₁₂H₂₆ → C₁₀H₂₂ + C₂H₄   (12 = 10 + 2 · 26 = 22 + 4 ✓)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. SHOWPIECE B: Alkane vs Alkene Bromine-Water Test Tubes ('bromine' + 'notclear')
  const bromPanel = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#FB923C', 'stroke-width': 4 }, bromPanel);
  T(bromPanel, 0, -188, 'TEST FOR C=C UNSATURATION · BROMINE WATER (IN THE DARK!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left card: Ethane (Alkane)
  E('rect', { x: -326, y: -152, width: 304, height: 290, rx: 16, fill: 'rgba(120,53,15,0.22)', stroke: '#FB923C', 'stroke-width': 3 }, bromPanel);
  T(bromPanel, -174, -118, 'ETHANE (Alkane · C–C)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const tubeAlk = testTube(bromPanel, 58, 175, { level: 0.58, liquid: '#F97316', opacity: 0.9 });
  tr(tubeAlk, -174, -6);
  T(bromPanel, -174, 108, 'NO CHANGE — stays ORANGE!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FB923C' });

  // Right card: Ethene (Alkene)
  E('rect', { x: 22, y: -152, width: 304, height: 290, rx: 16, fill: 'rgba(20,83,45,0.26)', stroke: '#56D69B', 'stroke-width': 3 }, bromPanel);
  T(bromPanel, 174, -118, 'ETHENE (Alkene · C=C)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const tubeEn = testTube(bromPanel, 58, 175, { level: 0.58, liquid: '#F97316', opacity: 0.9 });
  tr(tubeEn, 174, -6);
  const enResult = T(bromPanel, 174, 108, 'ORANGE → COLOURLESS!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom equation strip
  E('rect', { x: -326, y: 154, width: 652, height: 60, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: SCI11.gold, 'stroke-width': 2.5 }, bromPanel);
  T(bromPanel, 0, 191, 'Addition:  H₂C=CH₂ + Br₂ → BrCH₂–CH₂Br (1,2-dibromoethane · 1 product!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Giant stamp for 'notclear'
  const clearStamp = sci11Stamp(d.fg, 'COLOURLESS, NOT CLEAR!', '#EF4444');

  // 6. 4 Addition Reactions of Ethene ('additions')
  const addSteps = sci11Steps(d.fg, 'ALKENE ADDITION REACTIONS — ALWAYS ONE PRODUCT!', [
    ['+ Br₂', 'Ethene + Br₂ → **BrCH₂–CH₂Br** (1,2-dibromoethane)'],
    ['+ H₂', 'Ethene + H₂ → **C₂H₆** (ethane) · **Ni, ~150 °C**'],
    ['+ H₂O(g)', 'Ethene + H₂O → **C₂H₅OH** (**H₃PO₄, 300 °C, 60 atm**)'],
    ['+ HBr', 'Ethene + HBr → **CH₃CH₂Br** (bromoethane)'],
  ], { w: 726, stroke: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('crackwhy') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('crackcond') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('crackeq') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('bromine') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('notclear') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('additions') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.shake(at('notclear') + 0.12, 10);

  d.pop(alkenePanel, at('alkenedef') + 0.06, end('alkenedef') + 0.12, 780, 378);
  d.pop(crackComp, at('crackwhy') + 0.06, end('crackwhy') + 0.12, 780, 370);
  d.pop(condCard, at('crackcond') + 0.06, end('crackcond') + 0.12, 785, 365);
  d.pop(ledgerPanel, at('crackeq') + 0.05, end('crackeq') + 0.15, 780, 382);
  d.pop(bromPanel, at('bromine') + 0.05, end('notclear') + 0.15, 782, 382);
  d.pop(clearStamp, at('notclear') + 0.12, end('notclear') + 0.15, 782, 355, 0.86);
  d.pop(addSteps, at('additions') + 0.06, end('additions') + 0.2, 782, 375);

  return t => {
    d.upd(t);
    // Cracking splitter animation
    if (t >= at('crackeq') - 0.05 && t <= end('crackeq') + 0.2) {
      const pSplit = P(t, mid('crackeq', 0.12), 0.9, easeOut);
      tr(octG, -22 * pSplit, 0);
      tr(ethG, 22 * pSplit, 0);
      splitSpark.upd(t);
      op(splitSpark, pSplit > 0.1 && pSplit < 0.95 ? 1 : 0.25);
      op(splitCut, P(t, at('crackeq') + 0.1, 0.35));
      op(rowC, P(t, mid('crackeq', 0.38), 0.35, pop));
      op(rowH, P(t, mid('crackeq', 0.56), 0.35, pop));
    }
    // Bromine-water decolourisation animation
    if (t >= at('bromine') - 0.05 && t <= end('notclear') + 0.2) {
      const shakeAmt = t < mid('bromine', 0.8) ? Math.sin((t - at('bromine')) * 16) * 6 : 0;
      tr(tubeAlk, -174, -6, 1, shakeAmt);
      tr(tubeEn, 174, -6, 1, shakeAmt);
      const pFade = P(t, mid('bromine', 0.45), 1.4, ease);
      // Blend orange (#F97316 -> 249,115,22) to pale colourless water tint (#E2E8F0 -> 226,232,240) and lower opacity
      const rr = Math.round(lerp(249, 226, pFade));
      const gg = Math.round(lerp(115, 232, pFade));
      const bb = Math.round(lerp(22, 240, pFade));
      tubeEn.set(0.58, `rgb(${rr},${gg},${bb})`);
      tubeEn.liquid.setAttribute('opacity', lerp(0.9, 0.28, pFade).toFixed(3));
      op(enResult, 0.3 + 0.7 * pFade);
      if (t >= at('notclear') + 0.1) clearStamp.set(P(t, at('notclear') + 0.12, 0.35, linear));
    }
    if (t >= at('additions') - 0.05 && t <= end('additions') + 0.25) {
      addSteps.step(1 + 3.2 * P(t, at('additions') + 0.15, Math.max(2, end('additions') - at('additions') - 0.9), linear));
    }
  };
});
