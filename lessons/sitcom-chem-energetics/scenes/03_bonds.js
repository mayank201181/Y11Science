/* Scene 3: BENDO, MEXO & bond energy maths.
   BENDO/MEXO split + BOND BREAKING NEVER RELEASES ENERGY stamp -> Bond Energy Definition ->
   SHOWPIECE: Animated BENDO / MEXO Energy Balance Scale ->
   Worked Example 1 (H2 + Cl2 -> 2HCl = -185) -> Worked Example 2 (CH4 + 2O2 -> CO2 + 2H2O = -818) ->
   Worked Example 3 (N2 + 3H2 -> 2NH3 = -93, 6 N-H coefficient trap!) -> Average Bond Energies approximation. */
scene('bonds', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. BENDO / MEXO Split + Stamp ('bendo')
  const bmComp = sci11Compare(d.fg,
    { title: 'BENDO — BREAKING', col: '#FF6B6B', body: '**B**reaking = **ENDO**thermic\n\nEnergy MUST be put **IN** to snap attractions.\n\n**ALWAYS absorbs energy (+)**' },
    { title: 'MEXO — MAKING', col: '#56D69B', body: '**M**aking = **EXO**thermic\n\nEnergy comes **OUT** when new bonds form.\n\n**ALWAYS releases energy (−)**' },
    { w: 724 });
  const neverStamp = sci11Stamp(d.fg, 'NEVER RELEASES HEAT!', '#EF4444');

  // 2. Bond Energy Definition ('bonddef')
  const cBondDef = sci11Card(d.fg,
    '**BOND ENERGY (BOND ENTHALPY):**\n• Energy required to **BREAK 1 mole** of a specific covalent bond in the **gaseous state**\n• Units: **kJ mol⁻¹**  ·  Values are **ALWAYS POSITIVE**\n• Given in your exam — no need to memorise values!',
    { w: 715, size: 24, tab: 'BOND ENERGY', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 3. SHOWPIECE: Animated BENDO / MEXO Energy Balance Scale ('formula' + 'hcl1' + 'hcl2')
  const scalePanel = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, scalePanel);
  const scTitle = T(scalePanel, 0, -198, 'ΔH = Σ(BONDS BROKEN) − Σ(BONDS MADE)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const scSub = T(scalePanel, 0, -162, 'NEVER made minus broken! Compare Energy IN vs Energy OUT', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Fulcrum triangle at (0, 62)
  E('polygon', { points: '0,-4 -32,62 32,62', fill: '#475569', stroke: '#FFE45C', 'stroke-width': 3 }, scalePanel);
  E('rect', { x: -70, y: 60, width: 140, height: 14, rx: 6, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2 }, scalePanel);

  // Tilting beam group centred at pivot (0, -4)
  const beam = G(scalePanel); tr(beam, 0, -4);
  E('line', { x1: -210, y1: 0, x2: 210, y2: 0, stroke: '#FFE45C', 'stroke-width': 8, 'stroke-linecap': 'round' }, beam);
  E('circle', { cx: 0, cy: 0, r: 10, fill: '#FFE45C', stroke: '#0C1826', 'stroke-width': 3 }, beam);

  // Left pan (BROKEN - BENDO) resting on upright pivot stem
  const panL = G(beam); tr(panL, -190, 0);
  E('line', { x1: 0, y1: 0, x2: 0, y2: -14, stroke: '#FF6B6B', 'stroke-width': 5 }, panL);
  E('rect', { x: -116, y: -116, width: 232, height: 104, rx: 14, fill: 'rgba(127,29,29,0.78)', stroke: '#FF6B6B', 'stroke-width': 3 }, panL);
  T(panL, 0, -86, 'BROKEN (BENDO · IN)', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const panL1 = T(panL, 0, -56, 'Cost of breaking', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const panL2 = T(panL, 0, -26, 'Σ(broken) kJ', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right pan (MADE - MEXO) resting on upright pivot stem
  const panR = G(beam); tr(panR, 190, 0);
  E('line', { x1: 0, y1: 0, x2: 0, y2: -14, stroke: '#56D69B', 'stroke-width': 5 }, panR);
  E('rect', { x: -116, y: -116, width: 232, height: 104, rx: 14, fill: 'rgba(20,83,45,0.78)', stroke: '#56D69B', 'stroke-width': 3 }, panR);
  T(panR, 0, -86, 'MADE (MEXO · OUT)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const panR1 = T(panR, 0, -56, 'Payout of making', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const panR2 = T(panR, 0, -26, 'Σ(made) kJ', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Result strip at bottom of scalePanel
  E('rect', { x: -332, y: 112, width: 664, height: 106, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: SCI11.gold, 'stroke-width': 3 }, scalePanel);
  const scRes1 = T(scalePanel, 0, 152, 'Made > Broken  →  ΔH NEGATIVE (−)  →  EXOTHERMIC', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const scRes2 = T(scalePanel, 0, 192, 'Broken > Made  →  ΔH POSITIVE (+)  →  ENDOTHERMIC', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // 4. Worked Example 2: Methane Combustion ('ch4break' + 'ch4make')
  const ch4Panel = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#FF8A3D', 'stroke-width': 4 }, ch4Panel);
  T(ch4Panel, 0, -194, 'METHANE COMBUSTION:  CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left column: BROKEN
  const ch4L = G(ch4Panel);
  E('rect', { x: -332, y: -156, width: 318, height: 248, rx: 16, fill: 'rgba(127,29,29,0.42)', stroke: '#FF6B6B', 'stroke-width': 3 }, ch4L);
  T(ch4L, -173, -120, 'BONDS BROKEN (IN)', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(ch4L, -173, -82, 'CH₄:  4 × C–H  =  4 × 413', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ch4L, -173, -52, '=  1,652 kJ', { size: 20, weight: 800, anchor: 'middle', fill: '#FECACA' });
  T(ch4L, -173, -12, '2O₂:  2 × O=O  =  2 × 498', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ch4L, -173, 18, '=  996 kJ', { size: 20, weight: 800, anchor: 'middle', fill: '#FECACA' });
  E('line', { x1: -295, y1: 42, x2: -50, y2: 42, stroke: '#FF6B6B', 'stroke-width': 2.5 }, ch4L);
  T(ch4L, -173, 76, 'TOTAL IN = 2,648 kJ', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right column: MADE
  const ch4R = G(ch4Panel);
  E('rect', { x: 14, y: -156, width: 318, height: 248, rx: 16, fill: 'rgba(20,83,45,0.48)', stroke: '#56D69B', 'stroke-width': 3 }, ch4R);
  T(ch4R, 173, -120, 'BONDS MADE (OUT)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ch4R, 173, -82, 'CO₂:  2 × C=O  =  2 × 805', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ch4R, 173, -52, '=  1,610 kJ', { size: 20, weight: 800, anchor: 'middle', fill: '#BBF7D0' });
  T(ch4R, 173, -12, '2H₂O: 4 × O–H  =  4 × 464', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ch4R, 173, 18, '=  1,856 kJ', { size: 20, weight: 800, anchor: 'middle', fill: '#BBF7D0' });
  E('line', { x1: 50, y1: 42, x2: 295, y2: 42, stroke: '#56D69B', 'stroke-width': 2.5 }, ch4R);
  T(ch4R, 173, 76, 'TOTAL OUT = 3,466 kJ', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Bottom result box
  const ch4Res = G(ch4Panel);
  E('rect', { x: -332, y: 114, width: 664, height: 100, rx: 16, fill: 'rgba(20,83,45,0.72)', stroke: '#FFE45C', 'stroke-width': 3.5 }, ch4Res);
  T(ch4Res, 0, 154, 'ΔH  =  2,648 − 3,466  =  −818 kJ mol⁻¹', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ch4Res, 0, 192, 'More energy released making CO₂ & H₂O than absorbed breaking CH₄ & O₂!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Worked Example 3: Ammonia Coefficient Trap ('nh3ex')
  const nh3Panel = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, nh3Panel);
  T(nh3Panel, 0, -188, 'COEFFICIENT TRAP:  N₂(g) + 3H₂(g) → 2NH₃(g)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left broken
  E('rect', { x: -330, y: -152, width: 312, height: 228, rx: 16, fill: 'rgba(127,29,29,0.42)', stroke: '#FF6B6B', 'stroke-width': 3 }, nh3Panel);
  T(nh3Panel, -174, -116, 'BROKEN (REACTANTS)', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(nh3Panel, -174, -74, '1 × N≡N  =  945 kJ', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nh3Panel, -174, -34, '3 × H–H  =  3 × 436', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nh3Panel, -174, -4, '=  1,308 kJ', { size: 20, weight: 800, anchor: 'middle', fill: '#FECACA' });
  T(nh3Panel, -174, 48, 'TOTAL IN = 2,253 kJ', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right made — highlight 2 x 3 = 6 N-H!
  E('rect', { x: 18, y: -152, width: 312, height: 228, rx: 16, fill: 'rgba(20,83,45,0.48)', stroke: '#56D69B', 'stroke-width': 3 }, nh3Panel);
  T(nh3Panel, 174, -116, 'MADE (2 × NH₃)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const nhBadge = chip(nh3Panel, '2 × 3 = 6 × N–H (NOT 3!)', { size: 18, fill: '#713F12', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(nhBadge, 174, -64);
  T(nh3Panel, 174, -12, '6 × 391  =  2,346 kJ', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(nh3Panel, 174, 48, 'TOTAL OUT = 2,346 kJ', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Bottom answer
  E('rect', { x: -330, y: 100, width: 660, height: 102, rx: 16, fill: 'rgba(20,83,45,0.7)', stroke: '#56D69B', 'stroke-width': 3 }, nh3Panel);
  T(nh3Panel, 0, 142, 'ΔH  =  2,253 − 2,346  =  −93 kJ mol⁻¹', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nh3Panel, 0, 180, 'EXOTHERMIC — always multiply bonds per molecule by the coefficient!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 6. Average Bond Energies ('approx')
  const cApprox = sci11Card(d.fg,
    '**WHY IS BOND-ENERGY ΔH APPROXIMATE?**\n• Data-book values are **AVERAGE bond energies** measured across many gaseous molecules\n• Example: a **C–H** bond in methane differs slightly from **C–H** in ethanol\n• So calculated **ΔH** differs slightly from experiment!',
    { w: 715, size: 24, tab: 'AVERAGE VALUES', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.98, mood: 'annoyed' } } })
    .shot(at('bonddef') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('formula') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('hcl1') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('hcl2') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ch4break') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('ch4make') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('nh3ex') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('approx') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } });

  d.shake(mid('bendo', 0.62), 8);

  d.pop(bmComp, at('bendo') + 0.05, end('bendo') + 0.2, 780, 340);
  d.pop(neverStamp, mid('bendo', 0.62), end('bendo') + 0.2, 780, 540, 0.86);
  d.pop(cBondDef, at('bonddef') + 0.06, end('bonddef') + 0.2, 780, 365);
  d.pop(scalePanel, at('formula') + 0.05, end('hcl2') + 0.25, 780, 384);
  d.pop(ch4Panel, at('ch4break') + 0.05, end('ch4make') + 0.25, 780, 384);
  d.pop(nh3Panel, at('nh3ex') + 0.05, end('nh3ex') + 0.2, 785, 382);
  d.pop(cApprox, at('approx') + 0.06, end('approx') + 0.3, 780, 365);

  return t => {
    d.upd(t);
    if (t >= mid('bendo', 0.62) && t <= end('bendo') + 0.25) {
      neverStamp.set(P(t, mid('bendo', 0.62), 0.32, linear));
    }
    // Showpiece BENDO/MEXO Balance Scale animation
    if (t >= at('formula') - 0.05 && t <= end('hcl2') + 0.3) {
      const onH1 = t >= at('hcl1') - 0.05;
      const onH2 = t >= at('hcl2') - 0.05;
      let ang = Math.sin((t - at('formula')) * 1.8) * 7;
      if (onH2) {
        ang = lerp(-8, 9, P(t, at('hcl2') + 0.1, 0.8, easeOut));
        setText(scTitle, 'H₂(g) + Cl₂(g)  →  2HCl(g)');
        setText(scSub, 'Making 2 × H–Cl beats breaking H–H and Cl–Cl!');
        setText(panL1, 'H–H (436) + Cl–Cl (243)');
        setText(panL2, '679 kJ IN');
        setText(panR1, '2 × H–Cl  (2 × 432)');
        setText(panR2, '864 kJ OUT');
        setText(scRes1, 'ΔH  =  679 − 864  =  −185 kJ mol⁻¹');
        setText(scRes2, 'EXOTHERMIC — payout from making > cost of breaking!');
      } else if (onH1) {
        ang = lerp(0, -8, P(t, at('hcl1') + 0.2, 0.7, easeOut));
        setText(scTitle, 'H₂(g) + Cl₂(g)  →  2HCl(g)  — STEP 1: BROKEN');
        setText(scSub, 'Sum every reactant bond broken (always positive IN)');
        setText(panL1, '1×H–H (436) + 1×Cl–Cl (243)');
        setText(panL2, '679 kJ IN');
        setText(panR1, 'Next: count products...');
        setText(panR2, '2 × H–Cl = ?');
        setText(scRes1, 'Σ(bonds broken)  =  436 + 243  =  679 kJ');
        setText(scRes2, 'Waiting for bonds made (2 × H–Cl)...');
      } else {
        setText(scTitle, 'ΔH = Σ(BONDS BROKEN) − Σ(BONDS MADE)');
        setText(scSub, 'NEVER made minus broken! Compare Energy IN vs Energy OUT');
        setText(panL1, 'Cost of breaking');
        setText(panL2, 'Σ(broken) kJ');
        setText(panR1, 'Payout of making');
        setText(panR2, 'Σ(made) kJ');
        setText(scRes1, 'Made > Broken  →  ΔH NEGATIVE (−)  →  EXOTHERMIC');
        setText(scRes2, 'Broken > Made  →  ΔH POSITIVE (+)  →  ENDOTHERMIC');
      }
      tr(beam, 0, -4, 1, ang);
      // Counter-rotate pans so text stays level!
      tr(panL, -190, 0, 1, -ang);
      tr(panR, 190, 0, 1, -ang);
    }
    // Methane breakdown progression
    if (t >= at('ch4break') - 0.05 && t <= end('ch4make') + 0.3) {
      const onMk = t >= at('ch4make') - 0.05;
      op(ch4R, onMk ? P(t, at('ch4make') + 0.05, 0.35) : 0.25);
      op(ch4Res, onMk ? P(t, mid('ch4make', 0.45), 0.35, pop) : 0);
    }
  };
});
