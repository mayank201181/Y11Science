/* Scene 2: Reacting masses, limiting reactants, % yield & % purity.
   SHOWPIECE 1: 3-Step Reacting-Mass Bridge (8 g H2 -> 72 g H2O) + slamming red stamp DON'T INCLUDE COEFFICIENTS IN Mr!
   Limiting reactant definition -> SHOWPIECE 2: Animated Reaction Bottleneck (N2 + 3H2 -> 2NH3 hoppers draining) ->
   Iron vs Sulfur gram-mass trap -> % yield (87.5%) -> % purity (80.0%). */
scene('masses', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // SHOWPIECE 1: 3-Step Reacting-Mass Bridge ('bridge' + 'waterex' + 'coefftrap')
  const bridgePanel = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, bridgePanel);
  const brTitle = T(bridgePanel, 0, -192, 'THE 3-STEP REACTING-MASS BRIDGE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const brEq = T(bridgePanel, 0, -154, '2H₂(g)  +  O₂(g)  →  2H₂O(l)', { size: 24, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // 4 bridge boxes (widened gaps for crisp arrow labels)
  const bX = [-266, -89, 89, 266];
  const brBoxes = [
    ['1. KNOWN', 'Mass (g)', '8 g H₂', '#38BDF8'],
    ['2. MOLES', 'n(known)', '4 mol H₂', '#A78BFA'],
    ['3. RATIO', 'n(wanted)', '4 mol H₂O', '#56D69B'],
    ['4. ANSWER', 'Mass (g)', '72 g H₂O', '#F5B731'],
  ].map(([topL, midL, valL, col], i) => {
    const b = G(bridgePanel);
    E('rect', { x: bX[i] - 58, y: -110, width: 116, height: 148, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, b);
    T(b, bX[i], -78, topL, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(b, bX[i], -48, midL, { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    const valT = T(b, bX[i], 8, valL, { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    b.valT = valT;
    return b;
  });

  // 3 bridge arrows with step labels placed cleanly above arrows
  const brArrows = [
    [arrow(bridgePanel, -206, -34, -149, -34, { color: '#FFE45C', width: 5, head: 14 }), -177, -122, '÷ Mr(2)'],
    [arrow(bridgePanel, -29, -34, 29, -34, { color: '#56D69B', width: 5, head: 14 }), 0, -122, '2 : 2'],
    [arrow(bridgePanel, 149, -34, 206, -34, { color: '#FFE45C', width: 5, head: 14 }), 177, -122, '× Mr(18)'],
  ].map(([ar, lx, ly, lbl]) => {
    const tEl = T(bridgePanel, lx, ly, lbl, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return { ar, tEl };
  });

  // Bottom readout bar inside bridge panel
  E('rect', { x: -330, y: 66, width: 660, height: 144, rx: 16, fill: 'rgba(15,23,42,0.85)', stroke: '#334155', 'stroke-width': 2.5 }, bridgePanel);
  const brLine1 = T(bridgePanel, 0, 108, 'Step 1: n(H₂) = 8 ÷ 2 = 4 mol   (Mr of H₂ = 2)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const brLine2 = T(bridgePanel, 0, 146, 'Step 2: Ratio 2 : 2 = 1 : 1  →  n(H₂O) = 4 mol', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const brLine3 = T(bridgePanel, 0, 184, 'Step 3: m(H₂O) = 4 × 18 = 72 g   (Mr of H₂O = 18 ✓)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Slamming coefficient warning stamp
  const coeffStamp = sci11Stamp(bridgePanel, "DON'T PUT COEFFICIENTS IN Mr!", '#EF4444');
  tr(coeffStamp, 0, 34, 0.64);

  // 2. Limiting Reactant Definition ('limdef')
  const cLimDef = sci11Card(d.fg,
    '**LIMITING vs EXCESS REACTANT:**\n• **Limiting reactant:** completely used up FIRST — sets the **maximum product**.\n• **Excess reactant:** still left over at the end.\n• **Rule:** divide **moles ÷ coefficient** — **SMALLEST WINS!**',
    { w: 710, size: 24, tab: 'LIMITING RULE', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // SHOWPIECE 2: Limiting Reactant Reaction Bottleneck ('limbot')
  const botPanel = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, botPanel);
  T(botPanel, 0, -188, 'REACTION BOTTLENECK — N₂ + 3H₂ → 2NH₃', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(botPanel, 0, -152, 'Given: 1.0 mol N₂  and  4.0 mol H₂  —  divide moles ÷ coefficient!', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Left Hopper: N2 (runs out completely!)
  E('rect', { x: -322, y: -120, width: 294, height: 228, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#FF6B6B', 'stroke-width': 3 }, botPanel);
  T(botPanel, -175, -86, 'N₂  (coeff = 1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(botPanel, -175, -54, '1.0 ÷ 1  =  1.00', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mN2 = meter(botPanel, { w: 234, h: 28, color: '#FF6B6B', label: 'N₂ remaining (hits 0.0 mol!)', labelSize: 16.5, labelFill: '#FCA5A5' });
  tr(mN2, -292, -6);
  const n2Badge = chip(botPanel, 'SMALLER → LIMITING!', { size: 18, fill: '#991B1B', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(n2Badge, -175, 68);

  // Right Hopper: H2 (1 mol leftover!)
  E('rect', { x: 28, y: -120, width: 294, height: 228, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 3 }, botPanel);
  T(botPanel, 175, -86, 'H₂  (coeff = 3)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(botPanel, 175, -54, '4.0 ÷ 3  =  1.33', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const mH2 = meter(botPanel, { w: 234, h: 28, color: '#56D69B', label: 'H₂ remaining (1.0 mol left!)', labelSize: 16.5, labelFill: '#A7F3D0' });
  tr(mH2, 58, -6);
  const h2Badge = chip(botPanel, 'LARGER → IN EXCESS', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(h2Badge, 175, 68);

  E('rect', { x: -322, y: 128, width: 644, height: 80, rx: 14, fill: 'rgba(20,83,45,0.6)', stroke: '#56D69B', 'stroke-width': 3 }, botPanel);
  T(botPanel, 0, 160, 'Reaction stops the instant N₂ hits ZERO (1.0 mol N₂ reacts with 3.0 mol H₂)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(botPanel, 0, 192, 'Maximum NH₃ formed = 2.0 mol   ·   1.0 mol H₂ unused!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Iron vs Sulfur Gram-Mass Trap ('fetrap')
  const cFeTrap = sci11Compare(d.fg,
    { title: '✗ GRAM-MASS TRAP', col: '#EF4444', body: '**4.00 g Fe** vs **3.20 g S**\n(Fe + S → FeS)\n"Sulfur has less mass so S must run out first!" **WRONG!**' },
    { title: '✓ COMPARE MOLES!', col: '#56D69B', body: '**n(Fe) = 4.00 ÷ 56 = 0.0714 mol**\n**n(S) = 3.20 ÷ 32 = 0.100 mol**\nRatio 1 : 1 → **Fe is LIMITING!**' },
    { w: 720 });

  // 4. Percentage Yield Definition ('yielddef')
  const cYieldDef = sci11Card(d.fg,
    '**% YIELD = (actual yield ÷ theoretical yield) × 100%**\n• Can NEVER exceed **100%** if pure and dry!\n• Why less than 100%? **Reversible reactions**, **side reactions**, **mechanical transfer loss**, or **impure reagents**.',
    { w: 710, size: 23.5, tab: 'PERCENTAGE YIELD', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 5. Percentage Yield Worked Example ('yieldex')
  const yieldSteps = sci11Steps(d.fg, '% YIELD WORKED EXAMPLE — HEATING CaCO₃', [
    ['MOLES', '8.0 g CaCO₃ (Mr = 100) → **0.080 mol CaCO₃**'],
    ['THEORY', '1 : 1 → 0.080 mol CaO (Mr = 56) = **4.48 g**'],
    ['ACTUAL', 'Only **3.92 g** of CaO collected in the crucible'],
    ['% YIELD', '(3.92 ÷ 4.48) × 100  =  **87.5%**  (≤ 100% ✓)'],
  ], { w: 720, stroke: SCI11.gold });

  // 6. Percentage Purity Worked Example ('purityex')
  const puritySteps = sci11Steps(d.fg, '% PURITY — WORK BACK FROM PRODUCT!', [
    ['FORMULA', '% purity = (mass of pure ÷ total sample) × 100'],
    ['PRODUCT', '5.00 g impure CaCO₃ releases **0.0400 mol CO₂**'],
    ['PURE MASS', '1 : 1 → 0.0400 mol × 100  =  **4.00 g pure CaCO₃**'],
    ['% PURITY', '(4.00 ÷ 5.00) × 100  =  **80.0%**  ✓'],
  ], { w: 720, stroke: SCI11.sky });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('waterex') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('coefftrap') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('limdef') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('limbot') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('fetrap') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('yielddef') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('yieldex') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('purityex') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(at('coefftrap') + 0.5, 10);

  d.pop(bridgePanel, at('bridge') + 0.05, end('coefftrap') + 0.2, 780, 385);
  d.pop(cLimDef, at('limdef') + 0.06, end('limdef') + 0.2, 780, 365);
  d.pop(botPanel, at('limbot') + 0.05, end('limbot') + 0.2, 780, 385);
  d.pop(cFeTrap, at('fetrap') + 0.06, end('fetrap') + 0.2, 780, 375);
  d.pop(cYieldDef, at('yielddef') + 0.06, end('yielddef') + 0.2, 780, 365);
  d.pop(yieldSteps, at('yieldex') + 0.05, end('yieldex') + 0.2, 780, 380);
  d.pop(puritySteps, at('purityex') + 0.05, end('purityex') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    // Bridge progression & coefficient stamp
    if (t >= at('bridge') && t <= end('coefftrap') + 0.3) {
      const onEx = t >= at('waterex') - 0.05;
      const onTrap = t >= at('coefftrap') - 0.05;
      brArrows.forEach(({ ar, tEl }, idx) => {
        ar.set(P(t, at('bridge') + 0.25 + idx * 0.45, 0.45, easeOut));
        op(tEl, P(t, at('bridge') + 0.35 + idx * 0.45, 0.3));
      });
      brBoxes.forEach((b, i) => op(b.valT, onEx ? P(t, at('waterex') + i * 0.55, 0.3) : 0));
      op(brLine1, onEx ? P(t, at('waterex') + 0.2, 0.3) : P(t, at('bridge') + 0.15, 0.3));
      op(brLine2, onEx ? P(t, mid('waterex', 0.42), 0.3) : P(t, mid('bridge', 0.35), 0.3));
      op(brLine3, onEx ? P(t, mid('waterex', 0.7), 0.3) : P(t, mid('bridge', 0.65), 0.3));
      setText(brLine1, onEx ? 'Step 1: n(H₂) = 8 ÷ 2 = 4 mol   (Mr of H₂ = 2)'
        : '1. Write & balance the equation first');
      setText(brLine2, onEx ? 'Step 2: Ratio 2 : 2 = 1 : 1  →  n(H₂O) = 4 mol'
        : '2. Known mass → Moles (÷ Mr) → apply Mole Ratio');
      setText(brLine3, onEx ? 'Step 3: m(H₂O) = 4 × 18 = 72 g   (Mr of H₂O = 18 ✓)'
        : '3. Wanted moles → Wanted mass (× Mr of ONE formula)');
      setText(brTitle, onTrap ? 'ROHAN TRIED Mr(2H₂O) = 36 — BLOCKED!'
        : onEx ? 'WORKED EXAMPLE: 8 g H₂ → 72 g H₂O'
        : 'THE 3-STEP REACTING-MASS BRIDGE');
      if (onTrap) coeffStamp.set(P(t, at('coefftrap') + 0.5, 0.35, linear));
      else op(coeffStamp, 0);
    }
    // Limiting Reactant Hoppers draining live
    if (t >= at('limbot') && t <= end('limbot') + 0.3) {
      const drain = easeOut(clamp((t - at('limbot') - 0.5) / 2.6));
      mN2.set(lerp(1.0, 0.0, drain));
      mH2.set(lerp(1.0, 0.25, drain)); // 4 mol -> 1 mol left = 25%!
      op(n2Badge, P(t, mid('limbot', 0.5), 0.35));
      op(h2Badge, P(t, mid('limbot', 0.55), 0.35));
    }
    if (t >= at('yieldex') && t <= end('yieldex') + 0.3) {
      const f = clamp((t - at('yieldex')) / Math.max(1, end('yieldex') - at('yieldex')));
      yieldSteps.step(1 + f * 4.5);
    }
    if (t >= at('purityex')) {
      const f = clamp((t - at('purityex')) / Math.max(1, end('purityex') - at('purityex')));
      puritySteps.step(1 + f * 4.5);
    }
  };
});
