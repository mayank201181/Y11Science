/* Scene 4: Alcohols, carboxylic acids & esters.
   Alcohols & ethanol combustion -> SHOWPIECE A: Ethanol Dual-Route Factory (Fermentation vs Hydration) ->
   Ethanol Oxidation Tube (orange -> green dichromate(VI)) -> Ethanoic acid weak acid & reactions ->
   SHOWPIECE B: Bespoke Animated Ester Naming Flip-Machine (ethyl ethanoate & methyl propanoate trap!). */
scene('alcohols', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Alcohols & Ethanol combustion ('alcdef')
  const alcCard = sci11Card(d.fg,
    '**ALCOHOLS — –OH (HYDROXYL) FUNCTIONAL GROUP:**\n• **Methanol** (CH₃OH) & IGCSE star **ethanol** (**C₂H₅OH**)\n• Uses: clean-burning **fuel** (gasohol) & **solvent** (perfumes, medicines)\n• Combustion: **C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O** (count ethanol\'s 1 O: 1 + 6 = 7!)',
    { w: 720, size: 22, tab: 'ALCOHOLS · –OH', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 2. SHOWPIECE A: Ethanol Dual-Route Factory ('ferment' + 'hydrate')
  const ethFactory = G(d.fg);
  E('rect', { x: -360, y: -236, width: 720, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, ethFactory);
  const facTitle = T(ethFactory, 0, -194, 'MAKING ETHANOL — FERMENTATION vs HYDRATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left side: Fermentation vat
  const fermBox = G(ethFactory);
  const fermRect = E('rect', { x: -332, y: -160, width: 318, height: 374, rx: 16, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 3.5 }, fermBox);
  T(fermBox, -173, -128, '1. FERMENTATION (BIO)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const fermFl = flask(fermBox, 0.62, { level: 0.52, liquid: '#FDE047', opacity: 0.78 });
  tr(fermFl, -173, -52);
  const fermBub = bubbles(fermBox, -206, -98, 66, 76, { n: 8, r: 5, color: '#FEF08A', speed: 0.55, seed: 44 });
  T(fermBox, -173, 28, 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fermBox, -173, 62, '• Glucose + yeast (zymase)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fermBox, -173, 88, '• ~30–37 °C · ANAEROBIC (no air)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fermBox, -173, 122, '✓ Renewable · Low energy', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(fermBox, -173, 150, '✗ Slow batch · ~15% impure', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(fermBox, -173, 176, '(needs fractional distillation!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right side: Catalytic Hydration reactor
  const hydBox = G(ethFactory);
  const hydRect = E('rect', { x: 14, y: -160, width: 318, height: 374, rx: 16, fill: 'rgba(180,83,9,0.24)', stroke: '#FF8A3D', 'stroke-width': 3.5 }, hydBox);
  T(hydBox, 173, -128, '2. HYDRATION (INDUSTRIAL)', { size: 19, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  // Reactor vessel icon
  E('rect', { x: 125, y: -102, width: 96, height: 98, rx: 14, fill: '#334155', stroke: '#FF8A3D', 'stroke-width': 3 }, hydBox);
  const hydGlow = E('circle', { cx: 173, cy: -53, r: 30, fill: glow('#FF8A3D') }, hydBox);
  T(hydBox, 173, -58, 'H₃PO₄', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hydBox, 173, -36, '300 °C · 60 atm', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hydBox, 173, 28, 'C₂H₄ + H₂O(g) → C₂H₅OH', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hydBox, 173, 62, '• Ethene (cracking) + steam', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hydBox, 173, 88, '• H₃PO₄ catalyst · 300 °C · 60 atm', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hydBox, 173, 122, '✓ Fast continuous · High purity', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(hydBox, 173, 150, '✗ Non-renewable crude oil', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(hydBox, 173, 176, '✗ High energy cost!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 3. Oxidation of Ethanol -> Ethanoic Acid ('oxidise')
  const oxPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, oxPanel);
  T(oxPanel, 0, -170, 'OXIDATION OF ETHANOL → ETHANOIC ACID (CH₃COOH)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated colour-shifting dichromate(VI) test tube (left)
  const oxTube = testTube(oxPanel, 58, 170, { level: 0.56, liquid: '#F97316', opacity: 0.9 });
  tr(oxTube, -225, -18);
  T(oxPanel, -225, 96, 'ORANGE → GREEN', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Right info stack
  E('rect', { x: -140, y: -124, width: 462, height: 224, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, oxPanel);
  T(oxPanel, 91, -86, 'CH₃CH₂OH + 2[O] → CH₃COOH + H₂O', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(oxPanel, 91, -38, '1. Lab: warm with potassium dichromate(VI)\n    in dilute H₂SO₄ (orange → green!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 25 });
  T(oxPanel, 91, 34, '2. Air & bacteria: slowly oxidise ethanol in\n    open wine → sour vinegar (ethanoic acid)!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB, lh: 25 });
  E('rect', { x: -322, y: 126, width: 644, height: 64, rx: 12, fill: 'rgba(20,83,45,0.52)', stroke: '#56D69B', 'stroke-width': 2.5 }, oxPanel);
  T(oxPanel, 0, 165, 'Ethanoic acid (CH₃COOH) is the sharp-smelling acid in vinegar!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Carboxylic acids — weak acid & typical reactions ('carbacid')
  const acidSteps = sci11Steps(d.fg, 'CARBOXYLIC ACIDS (–COOH) · WEAK ACID REACTIONS', [
    ['WEAK ACID', '**CH₃COOH ⇌ CH₃COO⁻ + H⁺** (partial ≠ dilute!)'],
    ['+ METAL', '2CH₃COOH + Mg → **(CH₃COO)₂Mg + H₂** (salt + H₂)'],
    ['+ BASE', 'CH₃COOH + NaOH → **CH₃COONa + H₂O** (salt + H₂O)'],
    ['+ CARB.', '2CH₃COOH + Na₂CO₃ → **2CH₃COONa + H₂O + CO₂**'],
  ], { w: 726, stroke: '#FB923C' });

  // 5. SHOWPIECE B: Bespoke Animated Ester Naming Flip-Machine ('ester' + 'estername')
  const esterPanel = G(d.fg);
  E('rect', { x: -358, y: -234, width: 716, height: 468, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#F472B6', 'stroke-width': 4 }, esterPanel);
  const estTitle = T(esterPanel, 0, -190, 'ESTERIFICATION · ACID + ALCOHOL ⇌ ESTER + WATER', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const estCat = chip(esterPanel, 'Reversible (⇌) · Conc. H₂SO₄ catalyst · Gentle warming', { size: 16.5, fill: '#831843', stroke: '#F472B6', sw: 2.5, color: '#FFFFFF' });
  tr(estCat, 0, -142);

  // Two-tile naming machine
  // Left tile: Alcohol -> -yl FIRST!
  E('rect', { x: -326, y: -98, width: 300, height: 158, rx: 16, fill: 'rgba(109,40,217,0.32)', stroke: '#C084FC', 'stroke-width': 3.5 }, esterPanel);
  T(esterPanel, -176, -66, '1st: FROM ALCOHOL (-yl)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C084FC' });
  const estAlcSrc = T(esterPanel, -176, -24, 'Ethanol (C₂H₅OH)', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const estAlcOut = T(esterPanel, -176, 30, 'ETHYL', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right tile: Acid -> -anoate SECOND!
  E('rect', { x: 26, y: -98, width: 300, height: 158, rx: 16, fill: 'rgba(180,83,9,0.3)', stroke: '#FB923C', 'stroke-width': 3.5 }, esterPanel);
  T(esterPanel, 176, -66, '2nd: FROM ACID (-anoate)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const estAcidSrc = T(esterPanel, 176, -24, 'Ethanoic acid (CH₃COOH)', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const estAcidOut = T(esterPanel, 176, 30, 'ETHANOATE', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });

  T(esterPanel, 0, -12, '+', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Result bar
  E('rect', { x: -326, y: 80, width: 652, height: 64, rx: 14, fill: 'rgba(20,83,45,0.62)', stroke: '#56D69B', 'stroke-width': 3 }, esterPanel);
  const estRes = T(esterPanel, 0, 119, 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ (ethyl ethanoate) + H₂O', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Bottom uses / trap strip
  E('rect', { x: -326, y: 160, width: 652, height: 54, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: SCI11.gold, 'stroke-width': 2.5 }, esterPanel);
  const estFoot = T(esterPanel, 0, 194, 'Contains –COO– ester link · Sweet, fruity smells → flavourings, perfumes & solvents!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ferment') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('hydrate') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('oxidise') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('carbacid') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ester') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('estername') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(alcCard, at('alcdef') + 0.06, end('alcdef') + 0.12, 780, 365);
  d.pop(ethFactory, at('ferment') + 0.05, end('hydrate') + 0.15, 780, 382);
  d.pop(oxPanel, at('oxidise') + 0.06, end('oxidise') + 0.12, 780, 375);
  d.pop(acidSteps, at('carbacid') + 0.06, end('carbacid') + 0.12, 782, 375);
  d.pop(esterPanel, at('ester') + 0.05, end('estername') + 0.2, 782, 382);

  return t => {
    d.upd(t);
    if (t >= at('ferment') - 0.05 && t <= end('hydrate') + 0.25) {
      fermBub.upd(t, 1);
      const onHyd = t >= at('hydrate') - 0.05;
      op(fermBox, onHyd ? 0.45 : 1);
      op(hydBox, onHyd ? 1 : 0.45);
      attr(fermRect, 'stroke-width', onHyd ? 2 : 4);
      attr(hydRect, 'stroke-width', onHyd ? 4 : 2);
      op(hydGlow, onHyd ? (0.65 + 0.3 * Math.sin(t * 5)) : 0.2);
      setText(facTitle, onHyd
        ? 'ROUTE 2: CATALYTIC HYDRATION OF ETHENE (FAST & PURE)'
        : 'ROUTE 1: FERMENTATION OF GLUCOSE (RENEWABLE & LOW ENERGY)');
    }
    if (t >= at('oxidise') - 0.05 && t <= end('oxidise') + 0.2) {
      const pOx = P(t, mid('oxidise', 0.28), 1.6, ease);
      const rr = Math.round(lerp(249, 34, pOx));
      const gg = Math.round(lerp(115, 197, pOx));
      const bb = Math.round(lerp(22, 94, pOx));
      oxTube.set(0.56, `rgb(${rr},${gg},${bb})`);
    }
    if (t >= at('carbacid') - 0.05 && t <= end('carbacid') + 0.2) {
      acidSteps.step(1 + 3.2 * P(t, at('carbacid') + 0.15, Math.max(2, end('carbacid') - at('carbacid') - 0.9), linear));
    }
    if (t >= at('ester') - 0.05 && t <= end('estername') + 0.25) {
      const onTrap = t >= mid('estername', 0.48);
      setText(estTitle, t >= at('estername') - 0.05
        ? 'ESTER NAMING RULE · ALCOHOL (-yl) FIRST, ACID (-anoate) SECOND!'
        : 'ESTERIFICATION · ACID + ALCOHOL ⇌ ESTER + WATER');
      setText(estAlcSrc, onTrap ? 'Methanol (CH₃OH)' : 'Ethanol (C₂H₅OH)');
      setText(estAlcOut, onTrap ? 'METHYL' : 'ETHYL');
      setText(estAcidSrc, onTrap ? 'Propanoic acid (C₂H₅COOH)' : 'Ethanoic acid (CH₃COOH)');
      setText(estAcidOut, onTrap ? 'PROPANOATE' : 'ETHANOATE');
      setText(estRes, onTrap
        ? 'Methanol + Propanoic acid ⇌ METHYL PROPANOATE + H₂O!'
        : 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ (ethyl ethanoate) + H₂O');
      setText(estFoot, onTrap
        ? 'TRAP CAUGHT: NEVER say "propyl methanoate" — alcohol ALWAYS goes first!'
        : 'Contains –COO– ester link · Sweet, fruity smells → flavourings, perfumes & solvents!');
    }
  };
});
