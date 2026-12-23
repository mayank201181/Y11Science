/* Scene 1: Equations, Mr & the Mole Central Hub.
   Balancing & state symbols -> Animated Spectator-Ion Cancellation (BaSO4) -> Ar & Mr definitions ->
   3-row Mr Breakdown (H2O, CaCO3, Al2(SO4)3) -> NH4NO3 Two-Nitrogen % Composition -> Avogadro constant ->
   SHOWPIECE: Animated 4-Spoke MOLE CENTRAL HUB with live Mass (2.24 g Fe) & Particles (9.0 g H2O) readouts. */
scene('molehub', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Balancing & State Symbols ('stoich')
  const balPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, balPanel);
  T(balPanel, 0, -168, 'BALANCING EQUATIONS & STATE SYMBOLS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -132, width: 644, height: 90, rx: 16, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 3 }, balPanel);
  T(balPanel, 0, -90, '4Fe(s)  +  3O₂(g)  →  2Fe₂O₃(s)', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(balPanel, 0, -56, 'Fe: 4 = 4 ✓   ·   O: 6 = 6 ✓   (Conservation of mass!)', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  const badSub = chip(balPanel, '✗ NEVER CHANGE SUBSCRIPTS (H₂O → H₂O₂)   ·   ✓ BIG COEFFICIENTS ONLY!', { size: 16.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(badSub, 0, -2);
  [
    ['(s)', 'Solid', -240, '#F5B731'],
    ['(l)', 'Liquid', -80, '#38BDF8'],
    ['(g)', 'Gas', 80, '#A78BFA'],
    ['(aq)', 'Aqueous', 240, '#56D69B'],
  ].forEach(([sym, lbl, cx, col]) => {
    E('rect', { x: cx - 72, y: 52, width: 144, height: 118, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, balPanel);
    T(balPanel, cx, 102, sym, { size: 34, weight: 800, anchor: 'middle', fill: col });
    T(balPanel, cx, 144, lbl, { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  });

  // 2. Animated Net Ionic Equation & Spectator Cancellation ('ionic')
  const ionPanel = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, ionPanel);
  T(ionPanel, 0, -162, 'NET IONIC EQUATION — CANCEL SPECTATOR IONS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ionPanel, 0, -112, 'Full ionic (barium sulfate precipitation):', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Reactants row
  T(ionPanel, -268, -62, 'Ba²⁺(aq) +', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ionPanel, -124, -62, '2Cl⁻(aq)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ionPanel, -48, -62, '+', { size: 22, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(ionPanel, 34, -62, '2Na⁺(aq)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ionPanel, 198, -62, '+ SO₄²⁻(aq)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Products row
  T(ionPanel, -182, -10, '→  BaSO₄(s)  +', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ionPanel, -8, -10, '2Na⁺(aq)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ionPanel, 68, -10, '+', { size: 22, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(ionPanel, 152, -10, '2Cl⁻(aq)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Animated strike-throughs on the 4 spectator ions
  const st1 = strike(ionPanel, -178, -68, -70, '#EF4444');
  const st2 = strike(ionPanel, -20, -68, 88, '#EF4444');
  const st3 = strike(ionPanel, -62, -16, 46, '#EF4444');
  const st4 = strike(ionPanel, 98, -16, 206, '#EF4444');
  const specTag = chip(ionPanel, 'SPECTATOR IONS (2Na⁺ & 2Cl⁻) UNCHANGED → CANCELLED!', { size: 17.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(specTag, 0, 48);
  const netBox = G(ionPanel);
  E('rect', { x: -318, y: 90, width: 636, height: 88, rx: 16, fill: 'rgba(20,83,45,0.7)', stroke: '#56D69B', 'stroke-width': 3.5 }, netBox);
  T(netBox, 0, 122, 'NET IONIC EQUATION:', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', ls: 1 });
  T(netBox, 0, 158, 'Ba²⁺(aq)  +  SO₄²⁻(aq)  →  BaSO₄(s)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 3. Ar & Mr Definitions ('armr')
  const cArMr = sci11Card(d.fg,
    '**Relative Atomic Mass (Ar):**\nWeighted mean mass of an atom relative to **1/12 the mass of a carbon-12 atom** (no units — read from Periodic Table).\n**Relative Formula Mass (Mr):**\nSum of all **Ar** values in **ONE** formula unit.',
    { w: 710, size: 24, tab: 'Ar & Mr DEFINITIONS', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 4. Mr Bracket Breakdown ('mrcalc')
  const mrSteps = sci11Steps(d.fg, 'CALCULATING Mr — WATCH BRACKETS!', [
    ['H₂O', '2(1) + 16  =  **18**'],
    ['CaCO₃', '40 + 12 + 3(16) = 40 + 12 + 48  =  **100**'],
    ['Al₂(SO₄)₃', '2(27) + 3(32 + 4×16) = 54 + 3×96  =  **342**'],
  ], { w: 720, stroke: SCI11.violet });

  // 5. NH4NO3 Two-Nitrogen Spotlight ('pctn')
  const pctPanel = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, pctPanel);
  T(pctPanel, 0, -162, '% COMPOSITION BY MASS — AMMONIUM NITRATE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pctPanel, 0, -124, '% element = (number of atoms × Ar) ÷ Mr × 100', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Big NH4NO3 highlighting both N's
  E('rect', { x: -245, y: -92, width: 490, height: 102, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#56D69B', 'stroke-width': 3 }, pctPanel);
  T(pctPanel, -148, -26, 'N', { size: 54, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pctPanel, -68, -26, 'H₄', { size: 50, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(pctPanel, 24, -26, 'N', { size: 54, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pctPanel, 114, -26, 'O₃', { size: 50, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  E('circle', { cx: -148, cy: -44, r: 31, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, pctPanel);
  E('circle', { cx: 24, cy: -44, r: 31, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, pctPanel);
  T(pctPanel, 0, 44, 'TWO Nitrogen atoms!   2 × 14 = 28   (Mr = 80)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -315, y: 74, width: 325, height: 94, rx: 14, fill: 'rgba(20,83,45,0.65)', stroke: '#56D69B', 'stroke-width': 3 }, pctPanel);
  T(pctPanel, -152, 112, '✓ (28 ÷ 80) × 100', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pctPanel, -152, 148, '= 35.0% N', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 26, y: 74, width: 290, height: 94, rx: 14, fill: 'rgba(127,29,29,0.55)', stroke: '#EF4444', 'stroke-width': 3 }, pctPanel);
  T(pctPanel, 171, 112, '✗ (14 ÷ 80) × 100', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pctPanel, 171, 148, '= 17.5%  (missed N!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // 6. The Mole & Avogadro Constant ('avog')
  const cAvog = sci11Card(d.fg,
    '**THE MOLE (mol) & AVOGADRO CONSTANT (Nₐ):**\n• **1 mol = 6.02 × 10²³ particles** (atoms, molecules, or ions)\n• **Molar mass (M)** in **g/mol** numerically equals **Mr**!\n• e.g. **Mr(H₂O) = 18** → **1 mol H₂O weighs 18 g**',
    { w: 710, size: 24, tab: "THE CHEMIST'S DOZEN", tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 7. SHOWPIECE: MOLE CENTRAL HUB (Animated 4-Spoke Radial Diagram) ('hub1' + 'hub2' + 'hub3')
  const hubPanel = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, hubPanel);
  const hubTitle = T(hubPanel, 0, -198, 'MOLE CENTRAL HUB — FOUR SPOKES, ONE CENTRE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const hubCY = -20;
  // 4 animated arrows radiating from centre (0, hubCY) to 4 spoke boxes
  const spLines = [
    arrow(hubPanel, -58, hubCY - 28, -142, hubCY - 76, { color: '#38BDF8', width: 5 }),
    arrow(hubPanel, 58, hubCY - 28, 142, hubCY - 76, { color: '#A78BFA', width: 5 }),
    arrow(hubPanel, -58, hubCY + 28, -142, hubCY + 76, { color: '#56D69B', width: 5 }),
    arrow(hubPanel, 58, hubCY + 28, 142, hubCY + 76, { color: '#F5B731', width: 5 }),
  ];

  // Spoke boxes
  const makeSpoke = (cx, cy, title, eq1, eq2, col) => {
    const b = G(hubPanel);
    const r = E('rect', { x: cx - 122, y: cy - 52, width: 244, height: 104, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, b);
    T(b, cx, cy - 22, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(b, cx, cy + 8, eq1, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, cx, cy + 36, eq2, { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    b.box = r;
    return b;
  };
  const spMass = makeSpoke(-215, hubCY - 96, 'MASS (g)', 'n = m ÷ M', 'm = n × M', '#38BDF8');
  const spPart = makeSpoke(215, hubCY - 96, 'PARTICLES', 'N = n × 6.02×10²³', 'n = N ÷ 6.02×10²³', '#A78BFA');
  const spGas  = makeSpoke(-215, hubCY + 96, 'GAS VOL (r.t.p.)', 'V = n × 24 dm³', 'n = V ÷ 24', '#56D69B');
  const spSol  = makeSpoke(215, hubCY + 96, 'SOLUTIONS', 'n = c × V (dm³)', 'cm³ ÷ 1,000 = dm³!', '#F5B731');

  // Glowing centre core
  const coreHalo = E('circle', { cx: 0, cy: hubCY, r: 84, fill: glow('#8B5CF6'), opacity: 0.65 }, hubPanel);
  E('circle', { cx: 0, cy: hubCY, r: 62, fill: ball('#8B5CF6', '#4C1D95'), stroke: '#FFE45C', 'stroke-width': 4 }, hubPanel);
  T(hubPanel, 0, hubCY - 6, 'MOLES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hubPanel, 0, hubCY + 24, 'n  (mol)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Live worked-example strip at bottom of Hub panel
  E('rect', { x: -332, y: 146, width: 664, height: 76, rx: 14, fill: 'rgba(20,83,45,0.65)', stroke: '#56D69B', 'stroke-width': 3 }, hubPanel);
  const hubRead1 = T(hubPanel, 0, 177, 'Every quantitative calculation passes through MOLES (n) at the hub!', { size: 19, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  const hubRead2 = T(hubPanel, 0, 208, 'Mass  ↔  Moles  ↔  Particles / Gas Volume / Solution', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ionic') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('armr') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('mrcalc') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('pctn') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('avog') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('hub1') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('hub2') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hub3') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } });

  d.pop(balPanel, at('stoich') + 0.05, end('stoich') + 0.2, 780, 375);
  d.pop(ionPanel, at('ionic') + 0.05, end('ionic') + 0.2, 780, 375);
  d.pop(cArMr, at('armr') + 0.06, end('armr') + 0.2, 780, 365);
  d.pop(mrSteps, at('mrcalc') + 0.05, end('mrcalc') + 0.2, 780, 375);
  d.pop(pctPanel, at('pctn') + 0.05, end('pctn') + 0.2, 785, 375);
  d.pop(cAvog, at('avog') + 0.06, end('avog') + 0.2, 780, 365);
  d.pop(hubPanel, at('hub1') + 0.05, end('hub3') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Spectator ion strike-through animation
    if (t >= at('ionic') && t <= end('ionic') + 0.3) {
      const pSt = P(t, mid('ionic', 0.28), 0.55, easeOut);
      st1.set(pSt); st2.set(pSt); st3.set(pSt); st4.set(pSt);
      op(specTag, P(t, mid('ionic', 0.38), 0.3));
      op(netBox, P(t, mid('ionic', 0.52), 0.35));
    }
    // Step through Mr bracket calculations
    if (t >= at('mrcalc') && t <= end('mrcalc') + 0.3) {
      const f = clamp((t - at('mrcalc')) / Math.max(1, end('mrcalc') - at('mrcalc')));
      mrSteps.step(1 + f * 3.2);
    }
    // Animate Mole Central Hub spokes & highlights
    if (t >= at('hub1')) {
      const onH2 = t >= at('hub2') - 0.05;
      const onH3 = t >= at('hub3') - 0.05;
      const pulse = 0.92 + 0.08 * wave(t, 1.5);
      tr(coreHalo, 0, hubCY, pulse);
      spLines.forEach((a, idx) => a.set(P(t, at('hub1') + 0.2 + idx * 0.22, 0.45, easeOut)));
      op(spMass, onH3 ? 1 : (onH2 ? 1 : P(t, at('hub1') + 0.15, 0.35)));
      op(spPart, onH2 && !onH3 ? 0.35 : P(t, at('hub1') + 0.35, 0.35));
      op(spGas,  onH2 || onH3 ? 0.32 : P(t, at('hub1') + 0.55, 0.35));
      op(spSol,  onH2 || onH3 ? 0.32 : P(t, at('hub1') + 0.75, 0.35));
      if (onH3) {
        setText(hubTitle, 'MASS → MOLES → PARTICLES  (WATER EXAMPLE)');
        setText(hubRead1, '9.0 g H₂O (Mr = 18)  →  n = 9.0 ÷ 18 = 0.50 mol');
        setText(hubRead2, 'N = 0.50 × 6.02 × 10²³  =  3.01 × 10²³ molecules ✓');
      } else if (onH2) {
        setText(hubTitle, 'MASS SPOKE CHECK  (IRON NAILS: Ar = 56)');
        setText(hubRead1, 'n = m ÷ M = 2.24 g ÷ 56 g/mol  =  0.04 mol Fe');
        setText(hubRead2, '1 full mole (6.02 × 10²³ atoms) weighs 56 g ✓');
      } else {
        setText(hubTitle, 'MOLE CENTRAL HUB — FOUR SPOKES, ONE CENTRE');
        setText(hubRead1, 'Every quantitative calculation passes through MOLES (n) at the hub!');
        setText(hubRead2, 'Mass  ↔  Moles  ↔  Particles / Gas Volume / Solution');
      }
    }
  };
});
