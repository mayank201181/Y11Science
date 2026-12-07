/* Scene 4: Ion formation & nuclear symbol counting.
   SHOWPIECE: Animated Electron-Transfer Ion Vault locking the Nucleus with slamming
   PROTONS NEVER MOVE! stamp while an outer electron transfers from Na (2,8,1) to Cl (2,8,7) ->
   Na+ (2,8) and Cl- (2,8,8); Cations vs Anions compare card; Isoelectronic (S2- & Ar) vs Isotopes;
   and 3-row Protons | Neutrons | Electrons tables for Fe2+, P3-, and Al3+. */
scene('ions', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Ion & noble gas definition ('def')
  const cDef = sci11Card(d.fg,
    '**ION:** a charged particle formed when an atom **loses or gains electrons**.\n• Atoms transfer outer electrons to reach a stable full outer shell — a **noble gas configuration** (e.g. **2,8** or **2,8,8**).',
    { w: 710, size: 25, tab: 'ION FORMATION', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Animated Electron-Transfer Ion Vault ('vault')
  const vaultPanel = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, vaultPanel);
  T(vaultPanel, 0, -186, 'ELECTRON-TRANSFER ION VAULT — Na + Cl → Na⁺ + Cl⁻', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left atom: Na -> Na+
  const naX = -190, atomY = -12;
  E('circle', { cx: naX, cy: atomY, r: 84, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, vaultPanel);
  E('circle', { cx: naX, cy: atomY, r: 54, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5 }, vaultPanel);
  // Locked Steel Vault Ring around Na Nucleus
  E('circle', { cx: naX, cy: atomY, r: 30, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 5 }, vaultPanel);
  T(vaultPanel, naX, atomY + 7, '11p⁺', { size: 19, weight: 800, anchor: 'middle', fill: '#FB7185' });
  const naTag = T(vaultPanel, naX, atomY + 118, 'Na  (2,8,1)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right atom: Cl -> Cl-
  const clX = 190;
  E('circle', { cx: clX, cy: atomY, r: 84, fill: 'none', stroke: '#56D69B', 'stroke-width': 2.5 }, vaultPanel);
  E('circle', { cx: clX, cy: atomY, r: 54, fill: 'none', stroke: '#56D69B', 'stroke-width': 2.5 }, vaultPanel);
  // Locked Steel Vault Ring around Cl Nucleus
  E('circle', { cx: clX, cy: atomY, r: 30, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 5 }, vaultPanel);
  T(vaultPanel, clX, atomY + 7, '17p⁺', { size: 19, weight: 800, anchor: 'middle', fill: '#FB7185' });
  const clTag = T(vaultPanel, clX, atomY + 118, 'Cl  (2,8,7)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Static outer electrons on Cl (7 dots, leaving top-left gap at -160 deg for incoming electron)
  for (let i = 0; i < 7; i++) {
    const a = -0.55 + i * TAU / 8;
    E('circle', { cx: clX + Math.cos(a) * 84, cy: atomY + Math.sin(a) * 84, r: 7, fill: '#34D399', stroke: '#0F172A', 'stroke-width': 1.5 }, vaultPanel);
  }
  // Dashed transfer arc from Na outer shell to Cl outer shell
  E('path', { d: `M${naX + 84},${atomY} Q0,-128 ${clX - 78},${atomY - 30}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, vaultPanel);
  T(vaultPanel, 0, -112, '1 electron transfers (e⁻)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Flying electron bead + glow
  const flyG = G(vaultPanel);
  E('circle', { r: 22, fill: glow('#FFE45C') }, flyG);
  E('circle', { r: 10, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, flyG);
  T(flyG, 0, 4, 'e⁻', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Slamming PROTONS NEVER MOVE! stamp
  const pStamp = sci11Stamp(vaultPanel, 'PROTONS NEVER MOVE!', '#EF4444');
  tr(pStamp, 0, 174, 0.56);

  // 3. Cations vs Anions Compare Card ('cat' + 'an')
  const ionCmp = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, ionCmp);
  T(ionCmp, 0, -184, 'CATIONS (POSITIVE) vs ANIONS (NEGATIVE)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left column: Metals -> Cations
  const catCol = G(ionCmp);
  E('rect', { x: -332, y: -146, width: 320, height: 292, rx: 16, fill: 'rgba(20,83,45,0.38)', stroke: '#56D69B', 'stroke-width': 3 }, catCol);
  T(catCol, -172, -108, 'METALS → CATIONS (+)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(catCol, -172, -74, 'LOSE negative electrons', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(catCol, -172, -32, 'Na → Na⁺ + e⁻   (10e⁻)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(catCol, -172, 6, 'Mg → Mg²⁺ + 2e⁻ (12p, 10e⁻)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(catCol, -172, 44, 'Al → Al³⁺ + 3e⁻ (13p, 10e⁻)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const catRule = chip(catCol, 'n+ ion:  e⁻ = Z − n', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(catRule, -172, 104);

  // Right column: Non-metals -> Anions
  const anCol = G(ionCmp);
  E('rect', { x: 12, y: -146, width: 320, height: 292, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, anCol);
  T(anCol, 172, -108, 'NON-METALS → ANIONS (−)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(anCol, 172, -74, 'GAIN negative electrons', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(anCol, 172, -26, 'Cl + e⁻ → Cl⁻  (18e⁻ · 2,8,8)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(anCol, 172, 16, 'O + 2e⁻ → O²⁻  (10e⁻ · 2,8)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const anRule = chip(anCol, 'n− ion:  e⁻ = Z + n', { size: 19, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(anRule, 172, 104);

  T(ionCmp, 0, 190, 'Universal check:  Ion charge  =  Protons − Electrons', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Isoelectronic vs Isotopes Trap ('iso')
  const isoPanel = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, isoPanel);
  T(isoPanel, 0, -162, 'ISOELECTRONIC ≠ ISOTOPES!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -320, y: -122, width: 295, height: 184, rx: 16, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 3 }, isoPanel);
  T(isoPanel, -172, -82, 'Sulphide Ion  S²⁻', { size: 22, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(isoPanel, -172, -38, 'Protons = 16  (Z = 16)', { size: 19, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(isoPanel, -172, 2, 'Electrons = 16 + 2 = 18', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(isoPanel, -172, 38, 'Config:  2, 8, 8', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 25, y: -122, width: 295, height: 184, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, isoPanel);
  T(isoPanel, 172, -82, 'Argon Atom  Ar', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(isoPanel, 172, -38, 'Protons = 18  (Z = 18)', { size: 19, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(isoPanel, 172, 2, 'Electrons = 18', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(isoPanel, 172, 38, 'Config:  2, 8, 8', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const isoChip = chip(isoPanel, 'SAME e⁻ = ISOELECTRONIC  ·  DIFFERENT p⁺ ≠ ISOTOPES!', { size: 17.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(isoChip, 0, 128);

  // 5. Reusable 3-row Nuclear Symbol Calculator Card builder ('fe2', 'p3', 'al3')
  const makeIonTable = (title, A, Z, sym, chg, pVal, nCalc, eCalc, foot, stroke) => {
    const g = G(d.fg);
    E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke, 'stroke-width': 4 }, g);
    T(g, 0, -168, title, { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('rect', { x: -322, y: -126, width: 220, height: 228, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke, 'stroke-width': 3 }, g);
    T(g, -278, -56, String(A), { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, -278, 30, String(Z), { size: 38, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(g, -196, 16, sym, { size: 84, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, -134, -46, chg, { size: 36, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    T(g, -212, 82, 'Nucleus unchanged!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
    const rows = [
      ['Protons', pVal, '#FB7185', -86],
      ['Neutrons', nCalc, '#A78BFA', -10],
      ['Electrons', eCalc, '#34D399', 66],
    ].map(([lbl, val, col, y]) => {
      const r = G(g);
      E('rect', { x: -78, y: y - 28, width: 400, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
      T(r, -56, y + 10, lbl, { size: 21, weight: 800, fill: col });
      T(r, 70, y + 10, val, { size: 22, weight: 800, fill: '#FFFFFF' });
      return r;
    });
    T(g, 0, 166, foot, { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
    g.rows = rows;
    return g;
  };

  const feCard = makeIonTable('THREE-ROW TABLE — IRON(II) ION  ⁵⁶₂₆Fe²⁺', 56, 26, 'Fe', '2+', '= 26  (unchanged)', '= 56 − 26 = 30', '= 26 − 2 = 24', '2+ charge = LOST 2 negative electrons → subtract 2 from Z!', SCI11.sky);
  const pCard = makeIonTable('THREE-ROW TABLE — PHOSPHIDE ION  ³¹₁₅P³⁻', 31, 15, 'P', '3−', '= 15  (unchanged)', '= 31 − 15 = 16', '= 15 + 3 = 18', '3− charge = GAINED 3 electrons → 2,8,8 (matches Argon!)', SCI11.emerald);
  const alCard = makeIonTable('BONUS CHECK — ALUMINIUM ION  ²⁷₁₃Al³⁺', 27, 13, 'Al', '3+', '= 13  (unchanged)', '= 27 − 13 = 14', '= 13 − 3 = 10', '3+ cation = LOST 3 electrons → 2,8 (isoelectronic with Neon!)', SCI11.violet);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('vault') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('cat') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('an') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('iso') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('fe2') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('p3') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('al3') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.shake(at('vault') + 0.5, 7);
  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 780, 365);
  d.pop(vaultPanel, at('vault') + 0.05, end('vault') + 0.2, 780, 385);
  d.pop(ionCmp, at('cat') + 0.05, end('an') + 0.2, 780, 385);
  d.pop(isoPanel, at('iso') + 0.06, end('iso') + 0.2, 780, 385);
  d.pop(feCard, at('fe2') + 0.06, end('fe2') + 0.2, 780, 385);
  d.pop(pCard, at('p3') + 0.06, end('p3') + 0.2, 780, 385);
  d.pop(alCard, at('al3') + 0.06, end('al3') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    // Animate Electron-Transfer Ion Vault
    if (t >= at('vault') && t <= end('vault') + 0.3) {
      pStamp.set(P(t, at('vault') + 0.45, 0.35, linear));
      const u = ease(clamp((t - mid('vault', 0.32)) / 2.2));
      const x0 = naX + 84, y0 = atomY, cx = 0, cy = -128, x1 = clX - 78, y1 = atomY - 30;
      const ex = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1;
      const ey = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y1;
      tr(flyG, ex, ey);
      setText(naTag, u > 0.8 ? 'Na⁺  (2,8)  ✓' : 'Na  (2,8,1)');
      setText(clTag, u > 0.8 ? 'Cl⁻  (2,8,8)  ✓' : 'Cl  (2,8,7)');
      attr(naTag, 'fill', u > 0.8 ? '#56D69B' : '#FFFFFF');
      attr(clTag, 'fill', u > 0.8 ? '#38BDF8' : '#FFFFFF');
    }
    // Highlight Cations vs Anions columns
    if (t >= at('cat') && t <= end('an') + 0.3) {
      const onAn = t >= at('an') - 0.05;
      op(catCol, onAn ? 0.45 : 1);
      op(anCol, onAn ? 1 : 0.25);
    }
    // Step 3-row tables
    [['fe2', feCard], ['p3', pCard], ['al3', alCard]].forEach(([id, cardEl]) => {
      if (t >= at(id) && t <= end(id) + 0.3) {
        op(cardEl.rows[0], P(t, at(id) + 0.1, 0.3));
        op(cardEl.rows[1], P(t, mid(id, 0.33), 0.3));
        op(cardEl.rows[2], P(t, mid(id, 0.62), 0.3));
      }
    });
  };
});
