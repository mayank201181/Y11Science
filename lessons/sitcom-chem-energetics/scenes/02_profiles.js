/* Scene 2: Energy level diagrams, Ea & catalysts.
   Definitions -> SHOWPIECE 1: Exothermic & Endothermic Reaction Pathway Rollercoaster with STRICT single-headed
   Ea (Reactants UP to Peak) and ΔH (Reactants to Products) arrows + numeric y-axis & Ea-from-zero trap ->
   SHOWPIECE 2: Catalyst Overlay Curve (lower peak, same valleys, ΔH UNCHANGED!) ->
   Heating vs Catalyst compare -> Reverse Reaction ΔH Sign-Flip. */
scene('profiles', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('mole');

  // 1. Definitions ('diagram')
  const cDef = sci11Card(d.fg,
    '**ENERGY LEVEL DIAGRAM (REACTION PATHWAY):**\n• Plots **Energy** (y-axis) vs **Reaction pathway** (x-axis)\n• Peak = **Transition state** (highest energy point)\n• **Activation energy (Ea):** minimum collision energy to react!',
    { w: 715, size: 24, tab: 'REACTION PATHWAY', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 1: Exothermic & Endothermic Reaction Pathway Rollercoaster ('exoprof'..'eatrap')
  const profPanel = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, profPanel);
  const profTitle = T(profPanel, 0, -198, 'EXOTHERMIC ENERGY LEVEL DIAGRAM', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes (origin of plot at x=-265, y=108; plot width 530, height 270 -> y=-162..108)
  E('line', { x1: -265, y1: -158, x2: -265, y2: 112, stroke: '#94A3B8', 'stroke-width': 3.5 }, profPanel);
  E('line', { x1: -265, y1: 112, x2: 315, y2: 112, stroke: '#94A3B8', 'stroke-width': 3.5 }, profPanel);
  const yLbl = T(profPanel, -308, -22, 'Energy', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  yLbl.setAttribute('transform', 'rotate(-90 -308 -22)');
  T(profPanel, 25, 144, 'Reaction pathway', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(profPanel, -276, 118, '0', { size: 17, weight: 700, anchor: 'end', fill: '#64748B', font: FB });

  // --- Mode A: EXOTHERMIC (Reactants 120 -> y=4, Peak 300 -> y=-140, Products 60 -> y=58) ---
  const gExo = G(profPanel);
  E('path', { d: 'M-240,4 L-145,4 C-90,4 -65,-140 -10,-140 C45,-140 70,58 125,58 L260,58', fill: 'none', stroke: '#F5B731', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, gExo);
  // Dashed guide lines
  E('line', { x1: -265, y1: 4, x2: 245, y2: 4, stroke: '#34D399', 'stroke-width': 2, 'stroke-dasharray': '6 5', opacity: 0.65 }, gExo);
  E('line', { x1: -265, y1: -140, x2: 10, y2: -140, stroke: '#FF6B6B', 'stroke-width': 2, 'stroke-dasharray': '5 5', opacity: 0.55 }, gExo);
  E('line', { x1: -265, y1: 58, x2: 125, y2: 58, stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '5 5', opacity: 0.55 }, gExo);
  T(gExo, -274, -134, '300', { size: 17, weight: 800, anchor: 'end', fill: '#FF6B6B', font: FB });
  T(gExo, -274, 10, '120', { size: 17, weight: 800, anchor: 'end', fill: '#56D69B', font: FB });
  T(gExo, -274, 64, '60', { size: 17, weight: 800, anchor: 'end', fill: '#38BDF8', font: FB });
  T(gExo, -192, -10, 'Reactants', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gExo, 195, 84, 'Products', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Single-headed Ea arrow UP from Reactants (y=4) to Peak (y=-140)
  const exoEaArr = arrow(gExo, -24, 4, -24, -138, { color: '#FF6B6B', width: 4.5, head: 14 });
  const exoEaLbl = T(gExo, -12, -46, 'Ea = 180', { size: 18, weight: 800, anchor: 'start', fill: '#FF6B6B' });
  // Single-headed ΔH arrow DOWN from Reactants (y=4) to Products (y=58)
  const exoDhArr = arrow(gExo, 206, 4, 206, 56, { color: '#C084FC', width: 4.5, head: 14 });
  const exoDhLbl = T(gExo, 218, 36, 'ΔH = −60', { size: 19, weight: 800, fill: '#C084FC' });

  // --- Mode B: ENDOTHERMIC (Reactants 80 -> y=42, Peak 200 -> y=-132, Products 120 -> y=-16) ---
  const gEndo = G(profPanel);
  E('path', { d: 'M-240,42 L-145,42 C-90,42 -65,-132 -10,-132 C45,-132 70,-16 125,-16 L260,-16', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, gEndo);
  E('line', { x1: -265, y1: 42, x2: 245, y2: 42, stroke: '#34D399', 'stroke-width': 2, 'stroke-dasharray': '6 5', opacity: 0.65 }, gEndo);
  E('line', { x1: -265, y1: -132, x2: 10, y2: -132, stroke: '#FF6B6B', 'stroke-width': 2, 'stroke-dasharray': '5 5', opacity: 0.55 }, gEndo);
  E('line', { x1: -265, y1: -16, x2: 125, y2: -16, stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '5 5', opacity: 0.55 }, gEndo);
  T(gEndo, -274, -126, '200', { size: 17, weight: 800, anchor: 'end', fill: '#FF6B6B', font: FB });
  T(gEndo, -274, -10, '120', { size: 17, weight: 800, anchor: 'end', fill: '#38BDF8', font: FB });
  T(gEndo, -274, 48, '80', { size: 17, weight: 800, anchor: 'end', fill: '#56D69B', font: FB });
  T(gEndo, -192, 68, 'Reactants', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gEndo, 195, -28, 'Products', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Single-headed Ea arrow UP from Reactants (y=42) to Peak (y=-132)
  const endoEaArr = arrow(gEndo, -24, 42, -24, -130, { color: '#56D69B', width: 4.5, head: 14 });
  const endoEaLbl = T(gEndo, -12, -32, 'Ea = 120 ✓', { size: 17.5, weight: 800, anchor: 'start', fill: '#56D69B' });
  // Single-headed ΔH arrow UP from Reactants (y=42) to Products (y=-16)
  const endoDhArr = arrow(gEndo, 206, 42, 206, -14, { color: '#C084FC', width: 4.5, head: 14 });
  const endoDhLbl = T(gEndo, 218, 18, 'ΔH = +40', { size: 19, weight: 800, fill: '#C084FC' });

  // Ea-from-zero trap overlay inside Mode B (appears on 'eatrap')
  const gTrap = G(gEndo);
  E('line', { x1: -102, y1: 112, x2: -102, y2: -130, stroke: '#EF4444', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, gTrap);
  const trapChip = chip(gTrap, '✗ NEVER FROM ZERO (200) · SINGLE-HEADED ONLY!', { size: 16.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(trapChip, 25, -164);

  // Live calculation strip at bottom of profPanel
  E('rect', { x: -332, y: 162, width: 664, height: 64, rx: 14, fill: 'rgba(20,83,45,0.62)', stroke: '#56D69B', 'stroke-width': 3 }, profPanel);
  const profRead = T(profPanel, 0, 202, 'Ea = 300 − 120 = 180 kJ mol⁻¹   (Reactants → Peak)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. SHOWPIECE 2: Catalyst Overlay Diagram ('catdef' + 'catcurve')
  const catPanel = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, catPanel);
  T(catPanel, 0, -194, 'EFFECT OF A CATALYST — LOWER PEAK, SAME ΔH!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -275, y1: -152, x2: -275, y2: 110, stroke: '#94A3B8', 'stroke-width': 3.5 }, catPanel);
  E('line', { x1: -275, y1: 110, x2: 315, y2: 110, stroke: '#94A3B8', 'stroke-width': 3.5 }, catPanel);
  // Uncatalysed high curve
  E('path', { d: 'M-250,-10 L-160,-10 C-100,-10 -75,-144 -10,-144 C55,-144 80,68 140,68 L255,68', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 5 }, catPanel);
  T(catPanel, -10, -154, 'Uncatalysed (higher Ea)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Catalysed lower dashed green curve (animated via stroke-dashoffset)
  const catCurvePath = E('path', {
    d: 'M-250,-10 L-160,-10 C-105,-10 -75,-74 -10,-74 C55,-74 80,68 140,68 L255,68',
    fill: 'none', stroke: '#56D69B', 'stroke-width': 5.5, 'stroke-dasharray': '12 7', pathLength: 1,
  }, catPanel);
  const catPeakLbl = T(catPanel, 90, -90, 'With catalyst (lower Ea!)', { size: 18, weight: 800, fill: '#56D69B' });
  // Reactants & Products dashed levels
  E('line', { x1: -275, y1: -10, x2: 245, y2: -10, stroke: '#CBD5E1', 'stroke-width': 2, 'stroke-dasharray': '5 5', opacity: 0.55 }, catPanel);
  T(catPanel, -206, -24, 'Reactants', { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  T(catPanel, 198, 94, 'Products', { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  // Two single-headed Ea arrows
  const eaHi = arrow(catPanel, -36, -10, -36, -142, { color: '#FF6B6B', width: 4, head: 12 });
  const eaLo = arrow(catPanel, 16, -10, 16, -72, { color: '#56D69B', width: 4.5, head: 12 });
  // Locked ΔH arrow
  const catDh = arrow(catPanel, 240, -10, 240, 66, { color: '#FFE45C', width: 5, head: 14 });
  const dhLock = chip(catPanel, 'ΔH UNCHANGED!', { size: 18, fill: '#713F12', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(dhLock, 200, 148);
  T(catPanel, -120, 154, 'Lower mountain pass — same two valleys!', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('rect', { x: -332, y: 178, width: 664, height: 46, rx: 12, fill: 'rgba(20,83,45,0.6)', stroke: '#56D69B', 'stroke-width': 2.5 }, catPanel);
  T(catPanel, 0, 208, 'Catalyst: alternative pathway with LOWER Ea · NOT used up · ΔH fixed!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Heating vs Catalyst Compare ('heatrate')
  const heatComp = sci11Compare(d.fg,
    { title: 'HEATING (TEMP ↑)', col: '#FF8A3D', body: '• **Ea DOES NOT CHANGE!**\n• **ΔH DOES NOT CHANGE!**\n• Particles gain **kinetic energy** → more collisions have **E ≥ Ea**!' },
    { title: 'CATALYST', col: '#56D69B', body: '• **LOWERS Ea** (lower peak)\n• **ΔH DOES NOT CHANGE!**\n• Alternative pathway → more collisions exceed the lower **Ea**!' },
    { w: 724 });

  // 5. Reverse Reaction Sign-Flip ('reverse')
  const revPanel = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, revPanel);
  T(revPanel, 0, -138, 'REVERSING A REACTION FLIPS THE SIGN OF ΔH!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -90, width: 630, height: 100, rx: 16, fill: 'rgba(12,74,110,0.45)', stroke: '#38BDF8', 'stroke-width': 3 }, revPanel);
  T(revPanel, 0, -48, 'FORWARD:  Reactants  →  Products', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(revPanel, 0, -10, 'Endothermic:   ΔH = +80 kJ mol⁻¹', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -315, y: 34, width: 630, height: 100, rx: 16, fill: 'rgba(127,29,29,0.45)', stroke: '#FF6B6B', 'stroke-width': 3 }, revPanel);
  T(revPanel, 0, 76, 'REVERSE:   Products  →  Reactants', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(revPanel, 0, 114, 'Exothermic:    ΔH = −80 kJ mol⁻¹   (same size, opposite sign!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('exoprof') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('endoprof') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('eatrap') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('catdef') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('catcurve') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('heatrate') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('reverse') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cDef, at('diagram') + 0.06, end('diagram') + 0.2, 780, 365);
  d.pop(profPanel, at('exoprof') + 0.05, end('eatrap') + 0.25, 780, 384);
  d.pop(catPanel, at('catdef') + 0.05, end('catcurve') + 0.25, 780, 384);
  d.pop(heatComp, at('heatrate') + 0.06, end('heatrate') + 0.2, 785, 375);
  d.pop(revPanel, at('reverse') + 0.05, end('reverse') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    // Showpiece 1: Exo vs Endo Profile Rollercoaster
    if (t >= at('exoprof') - 0.05 && t <= end('eatrap') + 0.3) {
      const isEndo = t >= at('endoprof') - 0.05;
      const isTrap = t >= at('eatrap') - 0.05;
      op(gExo, isEndo ? 0 : 1);
      op(gEndo, isEndo ? 1 : 0);
      if (!isEndo) {
        setText(profTitle, 'EXOTHERMIC ENERGY LEVEL DIAGRAM');
        exoEaArr.set(P(t, at('exoprof') + 0.5, 0.7, easeOut));
        op(exoEaLbl, P(t, mid('exoprof', 0.45), 0.3));
        const onDh = t >= at('exodh') - 0.05;
        exoDhArr.set(onDh ? P(t, at('exodh') + 0.3, 0.7, easeOut) : 0);
        op(exoDhLbl, onDh ? P(t, mid('exodh', 0.35), 0.3) : 0);
        setText(profRead, onDh
          ? 'ΔH = Products − Reactants = 60 − 120 = −60 kJ mol⁻¹  (EXOTHERMIC)'
          : 'Ea = Peak − Reactants = 300 − 120 = 180 kJ mol⁻¹  (Single-headed UP!)');
      } else {
        setText(profTitle, isTrap ? 'TRAP CHECK: ALWAYS MEASURE FROM REACTANTS!' : 'ENDOTHERMIC ENERGY LEVEL DIAGRAM');
        endoEaArr.set(P(t, at('endoprof') + 0.3, 0.65, easeOut));
        op(endoEaLbl, P(t, mid('endoprof', 0.3), 0.3));
        endoDhArr.set(P(t, mid('endoprof', 0.48), 0.65, easeOut));
        op(endoDhLbl, P(t, mid('endoprof', 0.62), 0.3));
        op(gTrap, isTrap ? P(t, at('eatrap') + 0.15, 0.35) : 0);
        setText(profRead, isTrap
          ? 'Ea = 200 − 80 = 120 ✓  (NEVER 200 from zero! Zero double-headed arrows!)'
          : 'Ea = 200 − 80 = 120 kJ mol⁻¹   ·   ΔH = 120 − 80 = +40 kJ mol⁻¹ (ENDO)');
      }
    }
    // Showpiece 2: Catalyst Overlay
    if (t >= at('catdef') - 0.05 && t <= end('catcurve') + 0.3) {
      const onCurv = t >= at('catcurve') - 0.05;
      const pCat = onCurv ? P(t, at('catcurve') + 0.1, 1.1, easeOut) : 0;
      catCurvePath.style.opacity = pCat > 0.01 ? '1' : '0';
      catCurvePath.setAttribute('stroke-dashoffset', (1 - pCat).toFixed(3));
      op(catPeakLbl, onCurv ? P(t, mid('catcurve', 0.3), 0.35) : 0);
      eaHi.set(P(t, at('catdef') + 0.2, 0.6, easeOut));
      eaLo.set(onCurv ? P(t, mid('catcurve', 0.25), 0.6, easeOut) : 0);
      catDh.set(P(t, at('catdef') + 0.5, 0.6, easeOut));
      op(dhLock, onCurv ? P(t, mid('catcurve', 0.55), 0.35, pop) : 0);
    }
  };
});
