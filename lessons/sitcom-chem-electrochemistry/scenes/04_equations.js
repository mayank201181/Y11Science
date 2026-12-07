/* Scene 4: CuSO4 electrodes & ionic half-equations.
   SHOWPIECE 4: CuSO4(aq) Inert Carbon vs Active Copper Electrodes Split Tank (left fades blue + O2 bubbles + Cu coat;
   right Cu anode dissolves -> Cu2+ ions cross -> cathode grows -> blue stays CONSTANT!).
   Plus Half-Equation definition, 4-Step Checklist (sci11Steps), Animated Atom & Charge Auditor for 4OH- -> O2 + 2H2O + 4e-,
   and Electron-Cancelling Combiner (2Cu2+ + 4OH- -> 2Cu + O2 + 2H2O). */
scene('equations', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. SHOWPIECE 4: CuSO4(aq) Inert Carbon vs Active Copper Split Tank ('split' + 'inert_cu' + 'active_cu')
  const spG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, spG);
  T(spG, 0, -202, 'CuSO₄(aq) SPLIT TANK — INERT CARBON vs ACTIVE COPPER', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // LEFT TANK: Inert Carbon Electrodes
  const leftBox = E('rect', { x: -340, y: -166, width: 332, height: 394, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.8 }, spG);
  T(spG, -174, -134, 'TANK 1: INERT CARBON', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const bk1 = beaker(spG, 232, 158, { level: 0.80, liquid: '#0284C7', opacity: 0.62, marks: false });
  tr(bk1, -174, -18);
  // Left carbon anode (+) & right carbon cathode (-)
  E('rect', { x: -252, y: -108, width: 20, height: 136, rx: 4, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, spG);
  T(spG, -242, -82, '+', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -116, y: -108, width: 20, height: 136, rx: 4, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, spG);
  T(spG, -106, -82, '−', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Pink-brown Cu coating growing on cathode 1
  const cuCoat1 = E('rect', { x: -119, y: -42, width: 26, height: 70, rx: 4, fill: '#D97706', stroke: '#FDBA74', 'stroke-width': 2 }, spG);
  // Colourless O2 bubbles at carbon anode 1
  const o2Bub1 = bubbles(spG, -264, -110, 44, 128, { n: 8, r: 5.5, speed: 0.45, color: '#F8FAFC', seed: 61 });
  T(spG, -174, 92, 'Cathode (−): Cu²⁺ + 2e⁻ → Cu', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(spG, -174, 118, 'Anode (+): 4OH⁻ → O₂+2H₂O+4e⁻', { size: 14.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const fadeChip = chip(spG, 'BLUE COLOUR FADES!', { size: 16, h: 36, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 2, color: '#FFFFFF' });
  tr(fadeChip, -174, 166);
  T(spG, -174, 210, 'Cu²⁺ removed & NOT replaced', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // RIGHT TANK: Active Copper Electrodes
  const rightBox = E('rect', { x: 8, y: -166, width: 332, height: 394, rx: 16, fill: 'rgba(86,214,155,0.08)', stroke: '#56D69B', 'stroke-width': 2.8 }, spG);
  T(spG, 174, -134, 'TANK 2: ACTIVE COPPER', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const bk2 = beaker(spG, 232, 158, { level: 0.80, liquid: '#0284C7', opacity: 0.65, marks: false });
  tr(bk2, 174, -18);
  // Copper anode (+, dissolves/thins!) & Copper cathode (-, thickens!)
  const cuAn2 = E('rect', { x: 96, y: -108, width: 24, height: 136, rx: 4, fill: '#B45309', stroke: '#FDBA74', 'stroke-width': 2 }, spG);
  T(spG, 108, -82, '+', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cuCat2 = E('rect', { x: 230, y: -108, width: 20, height: 136, rx: 4, fill: '#B45309', stroke: '#FDBA74', 'stroke-width': 2 }, spG);
  T(spG, 240, -82, '−', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Cu2+ ions crossing from dissolving anode to growing cathode
  const cuIons = [];
  for (let i = 0; i < 3; i++) {
    const cg = G(spG);
    E('circle', { r: 14, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, cg);
    T(cg, 0, 5, 'Cu²⁺', { size: 10.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    cuIons.push({ cg, y: -42 + i * 32, ph: i * 0.33 });
  }
  T(spG, 174, 92, 'Cathode (−): Cu²⁺ + 2e⁻ → Cu', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(spG, 174, 118, 'Anode (+): Cu → Cu²⁺ + 2e⁻', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const constChip = chip(spG, '[Cu²⁺] & BLUE CONSTANT!', { size: 15.5, h: 36, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#FFFFFF' });
  tr(constChip, 174, 166);
  T(spG, 174, 210, 'Anode dissolves to replace Cu²⁺', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Half-Equation Definition ('half_def')
  const cHalf = sci11Card(d.fg,
    '**IONIC HALF-EQUATION:** shows the reaction at **ONE electrode only**.\n• Includes electrons (**e⁻**) explicitly\n• MUST balance **ATOMS** on both sides\n• MUST balance **TOTAL CHARGE** on both sides!',
    { w: 710, size: 24, tab: 'HALF-EQUATION RULES', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 3. 4-Step Half-Equation Checklist ('foursteps')
  const stG = G(d.fg);
  const stCard = sci11Steps(stG, '4 STEPS TO WRITE ANY HALF-EQUATION', [
    ['STEP 1', 'Write the **starting ion** and **product**'],
    ['STEP 2', 'Balance atoms (diatomic **H₂, Cl₂, Br₂, O₂**)'],
    ['STEP 3', 'Balance O with **H₂O** and H with **H⁺**'],
    ['STEP 4', 'Add **e⁻** to the more positive side!'],
  ], { w: 720, stroke: SCI11.gold });
  tr(stCard, 0, -24);
  const lrChip = chip(stG, 'CATHODE (Reduction) = e⁻ LEFT  ·  ANODE (Oxidation) = e⁻ RIGHT', { size: 16.5, fill: '#0F172A', stroke: '#56D69B', sw: 2.5, color: '#FFE45C' });
  tr(lrChip, 0, 192);

  // 4. Atom & Charge Audit for 4OH- -> O2 + 2H2O + 4e- ('oh_check')
  const ohG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.good, 'stroke-width': 4 }, ohG);
  T(ohG, 0, -184, 'ATOM & CHARGE AUDIT — NON-HALIDE ANODE EQUATION', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eqPill = chip(ohG, '4OH⁻   →   O₂   +   2H₂O   +   4e⁻', { size: 30, fill: '#1E293B', stroke: '#38BDF8', sw: 3.5, color: '#FFFFFF' });
  tr(eqPill, 0, -112);

  const audRows = [
    ['OXYGEN (O)', 'Left:  4 O', 'Right:  2 O (in O₂) + 2 O (in 2H₂O) = 4 O  ✓', '#38BDF8', -24],
    ['HYDROGEN (H)', 'Left:  4 H', 'Right:  2 × 2 = 4 H (in 2H₂O)  ✓', '#A78BFA', 56],
    ['TOTAL CHARGE', 'Left:  4 × (−1) = −4', 'Right:  0 + 0 + 4 × (−1) = −4  ✓', '#56D69B', 136],
  ].map(([lbl, lhs, rhs, col, y]) => {
    const r = G(ohG);
    E('rect', { x: -332, y: y - 30, width: 664, height: 62, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -310, y + 7, lbl, { size: 17.5, weight: 800, fill: col });
    T(r, -148, y + 7, lhs, { size: 18, weight: 700, fill: '#FFE45C', font: FB });
    T(r, 314, y + 7, rhs, { size: 17, weight: 800, anchor: 'end', fill: '#FFFFFF', font: FB });
    return r;
  });
  T(ohG, 0, 200, 'Electrons on RIGHT = Oxidation (OIL) · Memorise this equation cold!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Electron-Cancelling Combiner ('combine')
  const cbG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, cbG);
  T(cbG, 0, -184, 'COMBINING HALF-EQUATIONS — INERT CuSO₄(aq)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Row 1: Cathode x2 — separate 4e- pill for pixel-perfect strike-through!
  E('rect', { x: -332, y: -136, width: 664, height: 68, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, cbG);
  T(cbG, -308, -94, 'CATHODE (×2)', { size: 18, weight: 800, fill: '#56D69B' });
  T(cbG, -108, -94, '2Cu²⁺   +', { size: 23, weight: 800, anchor: 'start', fill: '#FFFFFF' });
  E('rect', { x: 18, y: -120, width: 64, height: 36, rx: 8, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 2 }, cbG);
  T(cbG, 50, -94, '4e⁻', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cbG, 102, -94, '→   2Cu', { size: 23, weight: 800, anchor: 'start', fill: '#FFFFFF' });
  const str1 = strike(cbG, 14, -102, 86, '#EF4444');

  // Row 2: Anode x1 — separate 4e- pill for pixel-perfect strike-through!
  E('rect', { x: -332, y: -44, width: 664, height: 68, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cbG);
  T(cbG, -308, -2, 'ANODE  (×1)', { size: 18, weight: 800, fill: '#38BDF8' });
  T(cbG, -108, -2, '4OH⁻   →   O₂  +  2H₂O  +', { size: 22, weight: 800, anchor: 'start', fill: '#FFFFFF' });
  E('rect', { x: 222, y: -28, width: 64, height: 36, rx: 8, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 2 }, cbG);
  T(cbG, 254, -2, '4e⁻', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const str2 = strike(cbG, 218, -10, 290, '#EF4444');

  const cancLbl = chip(cbG, 'Series circuit: 4e⁻ gained = 4e⁻ lost → CANCEL!', { size: 17.5, h: 36, fill: '#7F1D1D', stroke: '#EF4444', sw: 2.5, color: '#FFE45C' });
  tr(cancLbl, 0, 56);

  // Row 3: Overall ionic equation
  const ovBox = G(cbG);
  E('rect', { x: -332, y: 94, width: 664, height: 76, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: '#FFE45C', 'stroke-width': 3 }, ovBox);
  T(ovBox, -308, 140, 'OVERALL', { size: 19, weight: 800, fill: '#FFE45C' });
  T(ovBox, 58, 140, '2Cu²⁺  +  4OH⁻  →  2Cu  +  O₂  +  2H₂O', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ovBox, 0, 200, 'Atoms: 2 Cu, 4 O, 4 H both sides  ·  Charge: 2(+2) + 4(−1) = 0  ✓', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('inertcu') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('activecu') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('halfdef') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('foursteps') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ohcheck') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('combine') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } });

  d.pop(spG, at('split') + 0.05, end('activecu') + 0.2, 780, 388);
  d.pop(cHalf, at('halfdef') + 0.06, end('halfdef') + 0.2, 780, 365);
  d.pop(stG, at('foursteps') + 0.05, end('foursteps') + 0.2, 780, 385);
  d.pop(ohG, at('ohcheck') + 0.05, end('ohcheck') + 0.2, 780, 385);
  d.pop(cbG, at('combine') + 0.05, end('combine') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('split') && t <= end('activecu') + 0.3) {
      const in1 = t >= at('inertcu') - 0.05;
      const in2 = t >= at('activecu') - 0.05;
      attr(leftBox, 'stroke-width', in1 && !in2 ? 4.5 : 2.5);
      attr(rightBox, 'stroke-width', in2 ? 4.5 : 2.5);

      // Tank 1 fades blue during inertcu
      const fadeP = in1 ? P(t, mid('inertcu', 0.25), 2.5) : 0;
      attr(bk1.liquid, 'opacity', lerp(0.65, 0.18, fadeP));
      attr(cuCoat1, 'opacity', clamp(fadeP * 1.4));
      o2Bub1.upd(t, in1 ? 1 : 0.2);

      // Tank 2 copper anode dissolves, cathode thickens, Cu2+ ions travel across
      const actP = in2 ? P(t, mid('activecu', 0.18), 2.4) : 0;
      attr(cuAn2, 'width', lerp(24, 11, actP));
      attr(cuAn2, 'x', lerp(96, 102, actP));
      attr(cuCat2, 'width', lerp(20, 32, actP));
      attr(cuCat2, 'x', lerp(230, 224, actP));
      cuIons.forEach(ci => {
        op(ci.cg, in2 ? 1 : 0.25);
        const u = (t * 0.42 + ci.ph) % 1;
        tr(ci.cg, lerp(128, 212, u), ci.y + Math.sin(t * 3 + ci.ph * 8) * 5);
      });
    }
    if (t >= at('foursteps') && t <= end('foursteps') + 0.3) {
      stCard.step(lerp(0.6, 4.2, P(t, at('foursteps') + 0.1, end('foursteps') - at('foursteps') - 0.7, linear)));
    }
    if (t >= at('ohcheck') && t <= end('ohcheck') + 0.3) {
      audRows.forEach((r, idx) => op(r, P(t, mid('ohcheck', 0.16 + idx * 0.24), 0.32)));
    }
    if (t >= at('combine') && t <= end('combine') + 0.3) {
      const sp = P(t, mid('combine', 0.48), 0.45);
      str1.set(sp);
      str2.set(sp);
      op(cancLbl, P(t, mid('combine', 0.45), 0.3));
      op(ovBox, P(t, mid('combine', 0.62), 0.35));
    }
  };
});
