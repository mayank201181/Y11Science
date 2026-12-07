/* Scene 1: Exothermic, endothermic & ΔH signs.
   Enthalpy change definition -> SHOWPIECE: Dual Exothermic vs Endothermic Lab Beakers with Live Thermometers,
   Heat Waves & Sign Chips -> Ammonium Nitrate Sign-Flip Pitfall (+28 not -28) -> Classic Exo & Endo Examples ->
   Cold Pack Wording Trap -> Cell's Respiration vs Photosynthesis Bridge -> Evidence Trap (Temp Change ONLY). */
scene('exoendo', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('mole'); d.who('cell');

  // 1. Enthalpy Change Definition ('enthalpy')
  const cEnth = sci11Card(d.fg,
    '**ENTHALPY CHANGE (ΔH):**\nHeat energy change at constant pressure, in **kJ mol⁻¹**.\n**ΔH = H(products) − H(reactants)**\nEnergy is conserved between the **system** and **surroundings**!',
    { w: 710, size: 25, tab: 'ENTHALPY CHANGE ΔH', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Dual Exothermic vs Endothermic Beakers + Live Thermometers ('exo' + 'endo')
  const duelPanel = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, duelPanel);
  T(duelPanel, 0, -190, 'EXOTHERMIC vs ENDOTHERMIC — SURROUNDINGS TEST', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: EXOTHERMIC
  const exoSide = G(duelPanel);
  E('rect', { x: -332, y: -158, width: 318, height: 368, rx: 18, fill: 'rgba(127,29,29,0.28)', stroke: '#FF6B6B', 'stroke-width': 3 }, exoSide);
  T(exoSide, -173, -124, 'EXOTHERMIC', { size: 24, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(exoSide, -173, -98, 'EXO = energy EXITS system', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  const bkExo = beaker(exoSide, 118, 122, { level: 0.58, liquid: '#FB7185' });
  tr(bkExo, -214, 24);
  const hwExo = heatWaves(exoSide, { n: 3, h: 36, spacing: 22, color: '#FF8A3D', width: 4 });
  tr(hwExo, -214, -44);
  const thExo = thermometer(exoSide, 122, '#EF4444');
  tr(thExo, -86, 78);
  const exoTlbl = T(exoSide, -86, -60, 'T RISES ▲', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const exoSign = chip(exoSide, 'ΔH NEGATIVE (−)', { size: 19, fill: '#991B1B', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(exoSign, -173, 138);
  T(exoSide, -173, 186, 'Products sit LOWER in energy', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // Right box: ENDOTHERMIC
  const endoSide = G(duelPanel);
  E('rect', { x: 14, y: -158, width: 318, height: 368, rx: 18, fill: 'rgba(12,74,110,0.34)', stroke: '#38BDF8', 'stroke-width': 3 }, endoSide);
  T(endoSide, 173, -124, 'ENDOTHERMIC', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(endoSide, 173, -98, 'ENDO = energy ENTERS system', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const bkEndo = beaker(endoSide, 118, 122, { level: 0.58, liquid: '#38BDF8' });
  tr(bkEndo, 132, 24);
  const inArr1 = arrow(endoSide, 34, 4, 72, 20, { color: '#38BDF8', width: 4 });
  const inArr2 = arrow(endoSide, 224, 4, 192, 20, { color: '#38BDF8', width: 4 });
  const thEndo = thermometer(endoSide, 122, '#38BDF8');
  tr(thEndo, 260, 78);
  const endoTlbl = T(endoSide, 260, -60, 'T FALLS ▼', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const endoSign = chip(endoSide, 'ΔH POSITIVE (+)', { size: 19, fill: '#0369A1', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(endoSign, 173, 138);
  T(endoSide, 173, 186, 'Products sit HIGHER in energy', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 3. Sign-Flip Pitfall Panel ('signflip')
  const flipPanel = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, flipPanel);
  T(flipPanel, 0, -152, 'AMMONIUM NITRATE SIGN-FLIP PITFALL!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(flipPanel, 0, -110, 'Water cools from  21 °C  →  14 °C   (ΔT = −7 °C fall)', { size: 22, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  // Wrong vs Right boxes
  E('rect', { x: -322, y: -74, width: 300, height: 156, rx: 16, fill: 'rgba(127,29,29,0.55)', stroke: '#EF4444', 'stroke-width': 3 }, flipPanel);
  T(flipPanel, -172, -30, '✗ COMMON ERROR', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(flipPanel, -172, 16, 'ΔH = −28 kJ mol⁻¹', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(flipPanel, -172, 56, '"Temp dropped, so minus?"', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const flipStrike = strike(flipPanel, -292, 8, -52, '#EF4444');
  E('rect', { x: 22, y: -74, width: 300, height: 156, rx: 16, fill: 'rgba(20,83,45,0.65)', stroke: '#56D69B', 'stroke-width': 3.5 }, flipPanel);
  T(flipPanel, 172, -30, '✓ MARK-SCHEME TRUTH', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(flipPanel, 172, 16, 'ΔH = +28 kJ mol⁻¹', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(flipPanel, 172, 56, 'Absorbed heat → ENDOTHERMIC!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  const flipRule = chip(flipPanel, 'TEMP DROP = ENDOTHERMIC = POSITIVE +ΔH!', { size: 20, fill: '#0C4A6E', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' });
  tr(flipRule, 0, 136);

  // 4. Classic Exothermic Examples ('exoex')
  const exoSteps = sci11Steps(d.fg, 'CLASSIC EXOTHERMIC REACTIONS  (ΔH NEGATIVE)', [
    ['Combustion', 'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)  (**heat released**)'],
    ['Neutralisation', 'HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)  (**~6 °C rise**)'],
    ['Metal + Acid', 'Mg + 2HCl → MgCl₂ + H₂  ·  **rusting** & **hand warmers**'],
  ], { w: 724, stroke: '#FF6B6B' });

  // 5. Classic Endothermic Examples ('endoex')
  const endoSteps = sci11Steps(d.fg, 'CLASSIC ENDOTHERMIC REACTIONS  (ΔH POSITIVE)', [
    ['Decomp.', 'CaCO₃(s) → CaO(s) + CO₂(g)  (**needs continuous heat!**)'],
    ['Acid + HCO₃⁻', 'Citric acid + sodium hydrogencarbonate  (**21 → 14 °C**)'],
    ['Cold Packs', 'Dissolving **ammonium nitrate** in water  (**temp drops**)'],
  ], { w: 724, stroke: '#38BDF8' });

  // 6. Cold Pack Wording Trap ('coldpack')
  const cCold = sci11Card(d.fg,
    '**SPORTS COLD-PACK WORDING TRAP:**\n• ✗ NEVER write: "the cold pack adds cold to the injury"\n• ✓ ALWAYS write: dissolving ammonium nitrate **absorbs energy from the surroundings (skin/water)**, so their temperature **falls**!',
    { w: 710, size: 24, tab: 'EXACT WORDING', tabCol: '#B91C1C', stroke: '#38BDF8', boldFill: '#FFE45C' });

  // 7. Biology Mirror ('biolink')
  const bioComp = sci11Compare(d.fg,
    { title: 'RESPIRATION (EXO)', col: '#FF6B6B', body: '**C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O**\n\nReleases chemical energy from glucose for cells.\n\n**ΔH NEGATIVE (−)**' },
    { title: 'PHOTOSYNTHESIS (ENDO)', col: '#56D69B', body: '**6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂**\n\nAbsorbs **light energy** and stores it in glucose.\n\n**ΔH POSITIVE (+)**' },
    { w: 724 });

  // 8. Evidence Trap Panel ('evidence')
  const evPanel = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, evPanel);
  T(evPanel, 0, -152, 'WHAT PROVES EXOTHERMIC OR ENDOTHERMIC?', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    [-225, 'Gas Bubbles', 'CaCO₃ → CO₂ (endo!)'],
    [0, 'Colour Shift', 'Not energy flow'],
    [225, 'Precipitate', 'Not energy flow'],
  ].forEach(([cx, lbl, sub]) => {
    E('rect', { x: cx - 102, y: -112, width: 204, height: 128, rx: 14, fill: 'rgba(127,29,29,0.45)', stroke: '#EF4444', 'stroke-width': 2.5 }, evPanel);
    tr(cross(evPanel, 14, '#FF6B6B'), cx, -74);
    T(evPanel, cx, -32, lbl, { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    T(evPanel, cx, -4, sub, { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  const evGood = G(evPanel);
  E('rect', { x: -326, y: 42, width: 652, height: 120, rx: 18, fill: 'rgba(20,83,45,0.72)', stroke: '#56D69B', 'stroke-width': 3.5 }, evGood);
  tr(tick(evGood, 18, '#56D69B'), -272, 102);
  T(evGood, -225, 88, 'ONLY TEMPERATURE CHANGE OF SURROUNDINGS!', { size: 22, weight: 800, fill: '#56D69B' });
  T(evGood, -225, 126, 'Rise → Exothermic (−ΔH)   ·   Fall → Endothermic (+ΔH)', { size: 20, weight: 700, fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('exo') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('endo') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('signflip') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('exoex') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('endoex') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('coldpack') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('biolink') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('evidence') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(cEnth, at('enthalpy') + 0.06, end('enthalpy') + 0.2, 780, 365);
  d.pop(duelPanel, at('exo') + 0.05, end('endo') + 0.25, 780, 382);
  d.pop(flipPanel, at('signflip') + 0.05, end('signflip') + 0.2, 785, 375);
  d.pop(exoSteps, at('exoex') + 0.05, end('exoex') + 0.2, 780, 375);
  d.pop(endoSteps, at('endoex') + 0.05, end('endoex') + 0.2, 780, 375);
  d.pop(cCold, at('coldpack') + 0.06, end('coldpack') + 0.2, 785, 370);
  d.pop(bioComp, at('biolink') + 0.06, end('biolink') + 0.2, 785, 375);
  d.pop(evPanel, at('evidence') + 0.05, end('evidence') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    // Showpiece dual beaker thermometer animation
    if (t >= at('exo') - 0.05 && t <= end('endo') + 0.35) {
      const pExo = P(t, at('exo') + 0.2, 2.2, easeOut);
      const onEndo = t >= at('endo') - 0.05;
      const pEndo = P(t, at('endo') + 0.2, 2.2, easeOut);
      thExo.set(0.28 + 0.62 * pExo);
      hwExo.upd(t);
      op(exoSign, P(t, mid('exo', 0.45), 0.35, pop));
      op(exoSide, onEndo ? 0.55 : 1);
      op(endoSide, onEndo ? 1 : 0.32);
      thEndo.set(0.76 - 0.56 * pEndo);
      inArr1.set(onEndo ? P(t, at('endo') + 0.3, 0.6, easeOut) : 0);
      inArr2.set(onEndo ? P(t, at('endo') + 0.45, 0.6, easeOut) : 0);
      op(endoSign, onEndo ? P(t, mid('endo', 0.45), 0.35, pop) : 0);
      op(exoTlbl, pExo > 0.2 ? 1 : 0.4);
      op(endoTlbl, onEndo && pEndo > 0.2 ? 1 : 0.35);
    }
    if (t >= at('signflip') && t <= end('signflip') + 0.3) {
      flipStrike.set(P(t, mid('signflip', 0.25), 0.45, easeOut));
    }
    if (t >= at('exoex') && t <= end('exoex') + 0.3) {
      const f = clamp((t - at('exoex')) / Math.max(1, end('exoex') - at('exoex')));
      exoSteps.step(1 + f * 3.1);
    }
    if (t >= at('endoex') && t <= end('endoex') + 0.3) {
      const f = clamp((t - at('endoex')) / Math.max(1, end('endoex') - at('endoex')));
      endoSteps.step(1 + f * 3.1);
    }
    if (t >= at('evidence') && t <= end('evidence') + 0.35) {
      op(evGood, P(t, mid('evidence', 0.42), 0.4, pop));
    }
  };
});
