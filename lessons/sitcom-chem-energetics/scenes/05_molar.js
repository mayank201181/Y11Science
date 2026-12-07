/* Scene 5: 4-step molar enthalpy pipeline.
   SHOWPIECE: Animated 4-Step Molar Enthalpy Pipeline (1. q = mcΔT (J) -> 2. ÷ 1,000 (kJ) -> 3. ÷ n (mol) -> 4. SIGN (-/+))
   stepping live through Worked Example 1 (Ethanol spirit burner -> -348 kJ mol⁻¹),
   Worked Example 2 (Polystyrene cup neutralisation -> -57.1 kJ mol⁻¹),
   and Endothermic Sign Check (+ΔH) -> Fuel Comparison Fair Test. */
scene('molar', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('mole');

  // SHOWPIECE: 4-Step Molar Enthalpy Pipeline ('pipe'..'endosign')
  const pipePanel = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, pipePanel);
  const pTitle = T(pipePanel, 0, -198, '4-STEP MOLAR ENTHALPY PIPELINE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pSub = T(pipePanel, 0, -162, 'Follow all four stages in order — NEVER skip ÷ 1,000 or the sign!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 4 horizontal pipeline nodes at y = -66
  const nodeXs = [-252, -84, 84, 252];
  const nodeDefs = [
    ['STEP 1', 'q = mcΔT', '(in J)', '#38BDF8'],
    ['STEP 2', '÷ 1,000', '(to kJ)', '#F5B731'],
    ['STEP 3', '÷ moles n', '(kJ mol⁻¹)', '#A78BFA'],
    ['STEP 4', 'SIGN (−/+)', 'Exo − · Endo +', '#56D69B'],
  ];
  const pArrows = [0, 1, 2].map(i => arrow(pipePanel, nodeXs[i] + 68, -66, nodeXs[i + 1] - 68, -66, { color: '#FFE45C', width: 4, head: 11 }));
  const nodes = nodeDefs.map(([st, big, sub, col], i) => {
    const cx = nodeXs[i];
    const g = G(pipePanel);
    const box = E('rect', { x: cx - 68, y: -124, width: 136, height: 116, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    T(g, cx, -96, st, { size: 15, weight: 800, anchor: 'middle', fill: col, ls: 1 });
    T(g, cx, -64, big, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    const val = T(g, cx, -32, sub, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    return { g, box, val };
  });

  // Live Worked-Example Whiteboard Box (y = 14..218)
  const wbBox = E('rect', { x: -332, y: 14, width: 664, height: 204, rx: 18, fill: 'rgba(15,23,42,0.88)', stroke: SCI11.accent, 'stroke-width': 3 }, pipePanel);
  const wbHead = T(pipePanel, 0, 50, 'EVERY CALORIMETRY CALCULATION USES THIS EXACT PIPELINE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wbL1 = T(pipePanel, 0, 92, '1. q = m × c × ΔT   (m = water or total solution mass, c = 4.2)', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  const wbL2 = T(pipePanel, 0, 128, '2. Divide J by 1,000 → kJ    ·    3. Divide kJ by moles n', { size: 18.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const wbL3 = T(pipePanel, 0, 174, '4. Temp RISE → −ΔH (exo)   ·   Temp FALL → +ΔH (endo)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 2. Fuel Comparison Fair-Test Panel ('fairtest')
  const fairPanel = G(d.fg);
  E('rect', { x: -358, y: -220, width: 716, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, fairPanel);
  T(fairPanel, 0, -174, 'COMPARING TWO FUELS — FAIR TEST CHECKLIST', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two fuel comparison cards
  E('rect', { x: -326, y: -136, width: 308, height: 152, rx: 16, fill: 'rgba(20,83,45,0.58)', stroke: '#56D69B', 'stroke-width': 3 }, fairPanel);
  T(fairPanel, -172, -96, 'FUEL A  (WINNER ✓)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fairPanel, -172, -52, 'ΔT = +25 °C', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(fairPanel, -172, -10, 'Larger ΔT → MORE energy / g', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('rect', { x: 18, y: -136, width: 308, height: 152, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 3 }, fairPanel);
  T(fairPanel, 172, -96, 'FUEL B', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(fairPanel, 172, -52, 'ΔT = +18 °C', { size: 34, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(fairPanel, 172, -10, 'Smaller ΔT → less energy / g', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Control variables box
  E('rect', { x: -326, y: 38, width: 652, height: 150, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#FFE45C', 'stroke-width': 3 }, fairPanel);
  T(fairPanel, 0, 74, 'CONTROL VARIABLES TO KEEP IDENTICAL:', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fairPanel, 0, 114, '✓ Same mass of water   ·   ✓ Same starting temperature', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fairPanel, 0, 150, '✓ Same mass of fuel   ·   ✓ Same flame distance & draught shield', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.98, mood: 'smug' } } })
    .shot(at('eth1') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('eth2') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('neut1') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('neut2') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('neut3') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('endosign') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('fairtest') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(pipePanel, at('pipe') + 0.05, end('endosign') + 0.25, 780, 384);
  d.pop(fairPanel, at('fairtest') + 0.05, end('fairtest') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('pipe') - 0.05 && t <= end('endosign') + 0.3) {
      pArrows.forEach((a, i) => a.set(P(t, at('pipe') + 0.35 + i * 0.3, 0.45, easeOut)));
      const setVals = (v0, v1, v2, v3, hiMask) => {
        [v0, v1, v2, v3].forEach((s, i) => {
          setText(nodes[i].val, s);
          op(nodes[i].g, hiMask[i] ? 1 : 0.36);
        });
      };
      if (t >= at('endosign') - 0.05) {
        setText(pTitle, 'ENDOTHERMIC CHECK — TEMPERATURE FALLS!');
        setText(pSub, 'Same Steps 1–3, then Step 4 flips to POSITIVE (+)!');
        setVals('q = mcΔT', '÷ 1,000', '÷ moles n', 'POSITIVE (+)', [0, 0, 0, 1]);
        setText(wbHead, 'DISSOLVING AMMONIUM NITRATE IN WATER');
        setText(wbL1, 'Temperature of solution FALLS  →  energy absorbed FROM water');
        setText(wbL2, 'Run Steps 1 → 2 → 3 cleanly to get magnitude in kJ mol⁻¹');
        setText(wbL3, 'Step 4:  Temp FELL  →  attach  +  (POSITIVE ΔH!)');
      } else if (t >= at('neut3') - 0.05) {
        setText(pTitle, 'WORKED EXAMPLE 2: NEUTRALISATION  (STEPS 3 & 4)');
        setText(pSub, '50 cm³ of 1.0 mol/dm³ HCl + 50 cm³ of 1.0 mol/dm³ NaOH');
        setVals('2,856 J', '2.856 kJ', '0.050 mol', '−57.1 kJ/mol', [0, 0, 1, 1]);
        setText(wbHead, 'STEP 3 (÷ MOLES)  &  STEP 4 (SIGN)');
        setText(wbL1, 'n(HCl) = 1.0 × 0.050 dm³ = 0.050 mol  (makes 0.050 mol H₂O)');
        setText(wbL2, 'Magnitude = 2.856 ÷ 0.050 = 57.1 kJ mol⁻¹');
        setText(wbL3, 'Temp ROSE (exothermic)  →  ΔH = −57.1 kJ mol⁻¹ (≈ −57) ✓');
      } else if (t >= at('neut2') - 0.05) {
        setText(pTitle, 'WORKED EXAMPLE 2: NEUTRALISATION  (STEPS 1 & 2)');
        setText(pSub, 'Combined m = 100 g · c = 4.2 J/g/°C · ΔT = +6.8 °C');
        setVals('2,856 J', '2.856 kJ', 'Next: ÷ n', 'Next: sign', [1, 1, 0, 0]);
        setText(wbHead, 'STEP 1 (q = mcΔT)  &  STEP 2 (÷ 1,000)');
        setText(wbL1, 'q = 100 × 4.2 × 6.8 = 2,856 J');
        setText(wbL2, 'Convert J → kJ:  2,856 ÷ 1,000 = 2.856 kJ');
        setText(wbL3, 'NEVER skip ÷ 1,000 or your answer is 1,000× too big!');
      } else if (t >= at('neut1') - 0.05) {
        setText(pTitle, 'WORKED EXAMPLE 2: POLYSTYRENE CUP NEUTRALISATION');
        setText(pSub, '50 cm³ of 1.0 mol/dm³ HCl + 50 cm³ of 1.0 mol/dm³ NaOH');
        setVals('m = 100 g!', '(to kJ)', '(kJ mol⁻¹)', 'Exo −', [1, 0, 0, 0]);
        setText(wbHead, 'COMBINE BOTH VOLUMES FIRST!');
        setText(wbL1, 'Total volume = 50 cm³ + 50 cm³ = 100 cm³  →  m = 100 g');
        setText(wbL2, 'Assume 1 cm³ = 1 g and c = 4.2 J/g/°C  ·  ΔT = +6.8 °C');
        setText(wbL3, 'Ready for Step 1:  q = 100 × 4.2 × 6.8');
      } else if (t >= at('eth2') - 0.05) {
        setText(pTitle, 'WORKED EXAMPLE 1: ETHANOL BURNER  (STEPS 3 & 4)');
        setText(pSub, '1.0 g ethanol (Mr = 46) heated 100 g water by 18 °C');
        setVals('7,560 J', '7.56 kJ', '0.0217 mol', '−348 kJ/mol', [0, 0, 1, 1]);
        setText(wbHead, 'STEP 3 (÷ MOLES OF FUEL)  &  STEP 4 (SIGN)');
        setText(wbL1, 'n(ethanol) = mass ÷ Mr = 1.0 ÷ 46 = 0.0217 mol');
        setText(wbL2, 'Magnitude = 7.56 ÷ 0.0217 = 348 kJ mol⁻¹');
        setText(wbL3, 'Temp ROSE (exothermic)  →  ΔH ≈ −348 kJ mol⁻¹ ✓');
      } else if (t >= at('eth1') - 0.05) {
        setText(pTitle, 'WORKED EXAMPLE 1: ETHANOL SPIRIT BURNER  (STEPS 1 & 2)');
        setText(pSub, '1.0 g ethanol (Mr = 46) heats 100 g water by ΔT = 18 °C');
        setVals('7,560 J', '7.56 kJ', 'Next: ÷ n', 'Next: sign', [1, 1, 0, 0]);
        setText(wbHead, 'USE WATER MASS (100 g), NOT FUEL MASS (1.0 g)!');
        setText(wbL1, 'Step 1:  q = 100 × 4.2 × 18 = 7,560 J');
        setText(wbL2, 'Step 2:  7,560 ÷ 1,000 = 7.56 kJ');
        setText(wbL3, 'Now divide by moles of ethanol burned!');
      } else {
        setText(pTitle, '4-STEP MOLAR ENTHALPY PIPELINE');
        setText(pSub, 'Follow all four stages in order — NEVER skip ÷ 1,000 or the sign!');
        setVals('(in J)', '(to kJ)', '(kJ mol⁻¹)', 'Exo − · Endo +', [1, 1, 1, 1]);
        setText(wbHead, 'EVERY CALORIMETRY CALCULATION USES THIS EXACT PIPELINE');
        setText(wbL1, '1. q = m × c × ΔT   (m = water or total solution mass, c = 4.2)');
        setText(wbL2, '2. Divide J by 1,000 → kJ    ·    3. Divide kJ by moles n');
        setText(wbL3, '4. Temp RISE → −ΔH (exo)   ·   Temp FALL → +ΔH (endo)');
      }
    }
  };
});
