/* Scene 5: Addition vs condensation polymers & plastics.
   SHOWPIECE A: Addition Polymerisation Repeat-Unit Machine (C=C opening into single C-C with extension arms +
   NO C=C IN POLYMER! stamp + poly(propene)/PVC/PTFE) -> Reverse Monomer Trick & Mr=28 chain length math ->
   SHOWPIECE B: Condensation Polymerisation Machine (diol + diacid -> PET + H2O; diamine + diacid -> nylon + H2O) ->
   Non-biodegradable plastics properties & disposal trade-offs (landfill, incineration/PVC HCl, recycling). */
scene('polymers', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const drawC = (p, x, y, r) => {
    E('circle', { cx: x, cy: y, r: r || 15, fill: ball('#38BDF8', '#0284C7'), stroke: '#BAE6FD', 'stroke-width': 2 }, p);
    T(p, x, y + 5.5, 'C', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  };
  const drawH = (p, x, y, lbl, cA, cB) => {
    E('circle', { cx: x, cy: y, r: 12, fill: ball(cA || '#56D69B', cB || '#15803D'), stroke: '#BBF7D0', 'stroke-width': 1.5 }, p);
    T(p, x, y + 4.5, lbl || 'H', { size: 12.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  };

  // 1. SHOWPIECE A: Addition Polymerisation Repeat-Unit Machine ('addpoly' + 'repeatrule')
  const polyMachine = G(d.fg);
  E('rect', { x: -360, y: -236, width: 720, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, polyMachine);
  const polyTitle = T(polyMachine, 0, -194, 'ADDITION POLYMERISATION · C=C OPENS TO SINGLE C–C!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top row: 3 ethene monomers sliding together
  T(polyMachine, -268, -148, 'Monomers:', { size: 16, weight: 800, fill: '#BAE6FD', font: FB });
  const mons = [-150, 0, 150].map(cx => {
    const mg = G(polyMachine); tr(mg, cx, -124);
    E('line', { x1: -26, y1: -5, x2: 26, y2: -5, stroke: '#FFE45C', 'stroke-width': 4.5 }, mg);
    E('line', { x1: -26, y1: 5, x2: 26, y2: 5, stroke: '#FFE45C', 'stroke-width': 4.5 }, mg);
    drawC(mg, -26, 0, 13); drawC(mg, 26, 0, 13);
    T(mg, -26, -20, 'H', { size: 13, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(mg, 26, -20, 'H', { size: 13, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(mg, -26, 30, 'H', { size: 13, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(mg, 26, 30, 'H', { size: 13, weight: 800, anchor: 'middle', fill: '#56D69B' });
    return { mg, cx };
  });
  arrow(polyMachine, 0, -82, 0, -40, { color: '#FFE45C', width: 5, head: 14 });
  const openLbl = T(polyMachine, 145, -56, 'C=C opens · NO by-product!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Middle: Giant Repeat Unit box with square brackets + crossing extension arms + subscript n
  const repG = G(polyMachine); tr(repG, -108, 34);
  // Extension arms crossing brackets!
  E('line', { x1: -124, y1: 0, x2: 124, y2: 0, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, repG);
  // Vertical C-H bonds
  [-44, 44].forEach(cx => E('line', { x1: cx, y1: -44, x2: cx, y2: 44, stroke: '#F8FAFC', 'stroke-width': 3.5 }, repG));
  drawC(repG, -44, 0, 16); drawC(repG, 44, 0, 16);
  drawH(repG, -44, -44); drawH(repG, 44, -44); drawH(repG, -44, 44); drawH(repG, 44, 44);
  // Square brackets
  E('path', { d: 'M-82,-64 L-96,-64 L-96,64 L-82,64', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, repG);
  E('path', { d: 'M82,-64 L96,-64 L96,64 L82,64', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, repG);
  T(repG, 114, 72, 'n', { size: 30, weight: 800, fill: '#FFE45C' });
  T(repG, 0, 94, 'Poly(ethene): –(CH₂–CH₂)ₙ–', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Right callout beside repeat unit: rules + stamp
  const ruleBox = G(polyMachine);
  E('rect', { x: 46, y: 4, width: 288, height: 126, rx: 14, fill: 'rgba(127,29,29,0.42)', stroke: '#FF6B6B', 'stroke-width': 3 }, ruleBox);
  T(ruleBox, 190, 34, 'REPEAT-UNIT CHECKLIST', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ruleBox, 190, 62, '1. SINGLE C–C bond ONLY!\n2. Square brackets + subscript n\n3. Bonds CROSS both brackets!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });

  // Bottom strip: other addition polymers (lights up on 'repeatrule')
  E('rect', { x: -332, y: 148, width: 664, height: 68, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: SCI11.gold, 'stroke-width': 2.5 }, polyMachine);
  const polyFoot1 = T(polyMachine, 0, 175, 'n CH₂=CH₂  →  –(CH₂–CH₂)ₙ–   (ONE product only — no by-product!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const polyFoot2 = T(polyMachine, 0, 202, 'Poly(propene): –CH₂–CH(CH₃)–  ·  PVC: –CH₂–CHCl–  ·  PTFE: –CF₂–CF₂–', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const noDoubleStamp = sci11Stamp(d.fg, 'NO C=C IN POLYMER!', '#EF4444');

  // 2. Reverse Monomer Trick & Mr Calculation ('revmono')
  const revPanel = G(d.fg);
  E('rect', { x: -355, y: -218, width: 710, height: 436, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, revPanel);
  T(revPanel, 0, -174, 'TWO HIGH-YIELD POLYMER EXAM TRICKS!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Trick 1
  E('rect', { x: -322, y: -138, width: 644, height: 150, rx: 16, fill: 'rgba(14,116,144,0.28)', stroke: '#38BDF8', 'stroke-width': 3 }, revPanel);
  T(revPanel, 0, -104, 'TRICK 1: FIND THE MONOMER (RESTORE C=C!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(revPanel, 0, -56, '–[CH₂ – CHCl]ₙ–    →    CH₂ = CHCl', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(revPanel, 0, -14, 'Strip brackets & extension arms, put back C=C → chloroethene (monomer of PVC)!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Trick 2
  E('rect', { x: -322, y: 34, width: 644, height: 154, rx: 16, fill: 'rgba(20,83,45,0.42)', stroke: '#56D69B', 'stroke-width': 3 }, revPanel);
  T(revPanel, 0, 68, 'TRICK 2: COUNT MONOMERS (n = TOTAL Mr ÷ REPEAT Mr)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(revPanel, 0, 114, 'Repeat unit –CH₂–CH₂–  has  Mr = 28', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(revPanel, 0, 156, 'Polymer Mr = 56,000  →  n = 56,000 ÷ 28 = 2,000 ethene monomers!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. SHOWPIECE B: Condensation Polymerisation Machine ('condpoly')
  const condPanel = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, condPanel);
  T(condPanel, 0, -188, 'CONDENSATION POLYMERISATION — SMALL MOLECULE (H₂O) OUT!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated diol + dicarboxylic acid joining & dropping H2O!
  const diolG = G(condPanel), diacidG = G(condPanel);
  E('rect', { x: -120, y: -28, width: 150, height: 56, rx: 12, fill: '#0E7490', stroke: '#38BDF8', 'stroke-width': 3 }, diolG);
  T(diolG, -45, 7, 'HO – ▭ – OH', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(diolG, -45, -42, 'DIOL (2 groups)', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  E('rect', { x: -30, y: -28, width: 196, height: 56, rx: 12, fill: '#9A3412', stroke: '#FB923C', 'stroke-width': 3 }, diacidG);
  T(diacidG, 68, 7, 'HOOC – ▭ – COOH', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(diacidG, 68, -42, 'DICARBOXYLIC ACID', { size: 15, weight: 800, anchor: 'middle', fill: '#FDBA74' });

  const h2oDrop = G(condPanel);
  E('path', { d: 'M0,-22 Q18,2 0,16 Q-18,2 0,-22 Z', fill: ball('#38BDF8', '#0284C7'), stroke: '#BAE6FD', 'stroke-width': 2 }, h2oDrop);
  T(h2oDrop, 0, 5, 'H₂O', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Two condensation examples
  E('rect', { x: -328, y: 12, width: 312, height: 124, rx: 14, fill: 'rgba(14,116,144,0.28)', stroke: '#38BDF8', 'stroke-width': 2.5 }, condPanel);
  T(condPanel, -172, 44, 'PET / TERYLENE (Polyester)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(condPanel, -172, 76, 'Diol + dicarboxylic acid', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(condPanel, -172, 108, 'Ester link (–COO–) + H₂O out!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 16, y: 12, width: 312, height: 124, rx: 14, fill: 'rgba(109,40,217,0.32)', stroke: '#C084FC', 'stroke-width': 2.5 }, condPanel);
  T(condPanel, 172, 44, 'NYLON (Polyamide)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C084FC' });
  T(condPanel, 172, 76, 'Diamine + dicarboxylic acid', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(condPanel, 172, 108, 'Amide link (–CO–NH–) + H₂O out!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Bottom contrast bar
  E('rect', { x: -328, y: 154, width: 656, height: 60, rx: 12, fill: 'rgba(20,83,45,0.52)', stroke: '#56D69B', 'stroke-width': 2.5 }, condPanel);
  T(condPanel, 0, 191, 'Addition: C=C, 1 product ONLY  |  Condensation: 2 functional groups each, H₂O lost!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Plastics properties & non-biodegradability ('disposal')
  const dispCard = sci11Card(d.fg,
    '**WHY PLASTICS ARE USEFUL — AND A WASTE CRISIS:**\n• Useful: strong, lightweight, waterproof, **chemically inert**\n• Problem: that exact inertness makes most addition polymers **NON-BIODEGRADABLE** (microorganisms cannot break strong C–C chains!)\n• Persist for **centuries** in landfill and oceans, harming wildlife!',
    { w: 715, size: 22, tab: 'NON-BIODEGRADABLE', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#FFE45C' });

  // 5. Disposal options & PVC hazard ('solutions')
  const solSteps = sci11Steps(d.fg, 'PLASTICS DISPOSAL — COMPARE TRADE-OFFS', [
    ['LANDFILL', 'Takes up land, **does not rot**, leaches chemicals'],
    ['BURN / PVC', 'Energy out, emits **CO₂**; **PVC** → **toxic HCl**!'],
    ['RECYCLE', 'Saves **crude oil** & landfill (not biodegradable!)'],
  ], { w: 726, stroke: '#FF8A3D' });

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('repeatrule') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('revmono') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('condpoly') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('disposal') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('solutions') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.shake(at('repeatrule') + 0.12, 9);

  d.pop(polyMachine, at('addpoly') + 0.05, end('repeatrule') + 0.15, 782, 382);
  d.pop(noDoubleStamp, at('repeatrule') + 0.12, end('repeatrule') + 0.15, 972, 344, 0.48);
  d.pop(revPanel, at('revmono') + 0.06, end('revmono') + 0.12, 780, 378);
  d.pop(condPanel, at('condpoly') + 0.05, end('condpoly') + 0.15, 780, 382);
  d.pop(dispCard, at('disposal') + 0.06, end('disposal') + 0.12, 785, 365);
  d.pop(solSteps, at('solutions') + 0.06, end('solutions') + 0.2, 782, 370);

  return t => {
    d.upd(t);
    if (t >= at('addpoly') - 0.05 && t <= end('repeatrule') + 0.2) {
      const join = P(t, mid('addpoly', 0.22), 1.0, ease);
      mons.forEach(({ mg, cx }) => tr(mg, cx * (1 - 0.28 * join), -124));
      const onRule = t >= at('repeatrule') - 0.05;
      op(openLbl, onRule ? 0 : 1);
      op(ruleBox, onRule ? 1 : 0.45);
      if (t >= at('repeatrule') + 0.1) noDoubleStamp.set(P(t, at('repeatrule') + 0.12, 0.35, linear));
      setText(polyTitle, onRule
        ? 'REPEAT UNIT: SQUARE BRACKETS · CROSSING BONDS · SUBSCRIPT n'
        : 'ADDITION POLYMERISATION · C=C OPENS TO SINGLE C–C!');
      op(polyFoot2, onRule ? 1 : 0.45);
    }
    if (t >= at('condpoly') - 0.05 && t <= end('condpoly') + 0.2) {
      const cyc = ((t - at('condpoly')) * 0.48) % 1;
      const meet = clamp(cyc / 0.45);
      tr(diolG, lerp(-165, -72, meet), -88);
      tr(diacidG, lerp(115, 28, meet), -88);
      const dropP = clamp((cyc - 0.42) / 0.5);
      tr(h2oDrop, 0, lerp(-88, -12, dropP));
      op(h2oDrop, cyc >= 0.42 ? Math.sin(dropP * Math.PI) : 0);
    }
    if (t >= at('solutions') - 0.05 && t <= end('solutions') + 0.25) {
      solSteps.step(1 + 2.2 * P(t, at('solutions') + 0.15, Math.max(2, end('solutions') - at('solutions') - 0.8), linear));
    }
  };
});
