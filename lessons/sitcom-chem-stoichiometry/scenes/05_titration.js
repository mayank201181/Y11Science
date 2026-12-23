/* Scene 5: Concentration & titration burette maths.
   Concentration mol/dm³ <-> g/dm³ -> NaOH 0.250 mol/dm³ worked example -> Rohan's ÷ 1,000 Pipette Alarm ->
   SHOWPIECE: Animated Titration Burette + Conical Flask (kit.js flask() + dripping HCl + indicator colour shift +
   live ÷ 1,000 converter) -> Concordant titres within 0.10 cm³ -> 1:1 HCl/NaOH (0.0744 mol/dm³) ->
   Diprotic H2SO4 + 2NaOH 1:2 Trap (0.160 mol/dm³ = 6.40 g/dm³) -> Back-titration card. */
scene('titration', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Concentration Formulas ('concdef')
  const concPanel = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, concPanel);
  T(concPanel, 0, -162, 'SOLUTION CONCENTRATION — TWO UNITS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -120, width: 310, height: 170, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 3 }, concPanel);
  T(concPanel, -169, -82, 'MOLAR (mol/dm³)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(concPanel, -169, -34, 'c = n ÷ V', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(concPanel, -169, 10, 'n = c × V  (V in dm³!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('rect', { x: 14, y: -120, width: 310, height: 170, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#56D69B', 'stroke-width': 3 }, concPanel);
  T(concPanel, 169, -82, 'MASS (g/dm³)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(concPanel, 169, -34, 'c(g/dm³) = c × M', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(concPanel, 169, 10, 'mol/dm³  × M  →  g/dm³', { size: 18, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });
  const convBar = chip(concPanel, 'CONVERT:   mol/dm³  × M  →  g/dm³   ·   g/dm³  ÷ M  →  mol/dm³', { size: 17.5, fill: '#1E3A8A', stroke: '#38BDF8', sw: 2.5, color: '#FFE45C' });
  tr(convBar, 0, 120);

  // 2. Concentration Worked Example ('concex')
  const concSteps = sci11Steps(d.fg, 'NaOH SOLUTION EXAMPLE (M = 40 g/mol)', [
    ['TO g/dm³', '0.250 mol/dm³ × 40  =  **10.0 g/dm³**'],
    ['VOL → dm³', '500 cm³ ÷ 1,000  =  **0.500 dm³**'],
    ['MOLES', 'n = 0.250 × 0.500  =  **0.125 mol**'],
    ['MASS', 'm = 0.125 × 40  =  **5.0 g NaOH** to dissolve ✓'],
  ], { w: 720, stroke: SCI11.violet });

  // 3. Pipette ÷ 1,000 Alarm Panel ('alarm')
  const alarmPanel = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, alarmPanel);
  T(alarmPanel, 0, -162, 'PIPETTE ALARM — ALWAYS DIVIDE cm³ BY 1,000!', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('rect', { x: -324, y: -120, width: 648, height: 84, rx: 14, fill: 'rgba(127,29,29,0.55)', stroke: '#EF4444', 'stroke-width': 3 }, alarmPanel);
  T(alarmPanel, 0, -82, '✗ ROHAN:  n = 0.2 × 25 cm³  =  5.0 moles?!', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(alarmPanel, 0, -50, 'Five whole moles in one tiny 25 cm³ pipette?!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  const divStamp = chip(alarmPanel, '25 cm³   ÷ 1,000   =   0.025 dm³', { size: 26, fill: '#B45309', stroke: '#FFE45C', sw: 3.5, color: '#FFFFFF' });
  tr(divStamp, 0, 14);
  E('rect', { x: -324, y: 66, width: 648, height: 96, rx: 14, fill: 'rgba(20,83,45,0.65)', stroke: '#56D69B', 'stroke-width': 3 }, alarmPanel);
  T(alarmPanel, 0, 104, '✓ CORRECT:  n = c × V(dm³)', { size: 21, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(alarmPanel, 0, 140, 'n = 0.2 × 0.025  =  0.005 mol  ✓', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4. SHOWPIECE: Animated Titration Burette + Conical Flask + Live ÷1000 Converter ('titdef' + 'concord' + 'hcl1' + 'hcl2')
  const titPanel = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, titPanel);
  const titHead = T(titPanel, 0, -198, 'TITRATION BURETTE & LIVE ÷ 1,000 CONVERTER', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left apparatus column (x = -215)
  const appT = G(titPanel); tr(appT, -218, 12);
  // Retort stand
  E('rect', { x: -64, y: -176, width: 10, height: 344, rx: 3, fill: '#64748B' }, appT);
  E('rect', { x: -82, y: 162, width: 148, height: 12, rx: 4, fill: '#475569' }, appT);
  E('rect', { x: -54, y: -112, width: 54, height: 10, rx: 3, fill: '#94A3B8' }, appT);
  // Burette glass tube
  E('rect', { x: -16, y: -166, width: 32, height: 158, rx: 5, fill: 'rgba(200,230,250,0.12)', stroke: '#CFE7F5', 'stroke-width': 3 }, appT);
  const burFill = E('rect', { x: -13, y: -158, width: 26, height: 142, rx: 3, fill: '#38BDF8', opacity: 0.72 }, appT);
  // Burette scale ticks (0, 10, 20, 30)
  for (let k = 0; k <= 3; k++) {
    const yy = -152 + k * 42;
    E('line', { x1: -16, y1: yy, x2: -6, y2: yy, stroke: '#E2E8F0', 'stroke-width': 2 }, appT);
    T(appT, -22, yy + 5, String(k * 10), { size: 13, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  }
  // Burette tap & nozzle
  E('rect', { x: -24, y: -14, width: 48, height: 8, rx: 3, fill: '#F5B731' }, appT);
  E('line', { x1: 0, y1: -8, x2: 0, y2: 24, stroke: '#CFE7F5', 'stroke-width': 4 }, appT);
  // Falling acid drop
  const drop = E('path', { d: 'M0,-8 Q6,2 0,8 Q-6,2 0,-8 Z', fill: '#38BDF8' }, appT);
  // Conical flask from kit.js!
  const cFlask = flask(appT, 0.74, { level: 0.42, liquid: '#FDE047' });
  tr(cFlask, 0, 96);
  T(appT, 44, -126, 'Burette', { size: 16, weight: 800, fill: '#7DD3FC' });
  T(appT, 44, -106, '(HCl)', { size: 15, weight: 700, fill: '#CBD5E1', font: FB });
  T(appT, 0, 198, 'NaOH + methyl orange', { size: 16, weight: 800, anchor: 'middle', fill: '#FDE047' });

  // Right dynamic display area (x = -76..332, width = 408)
  const titStageBox = G(titPanel);
  E('rect', { x: -72, y: -162, width: 404, height: 372, rx: 16, fill: 'rgba(15,23,42,0.86)', stroke: '#334155', 'stroke-width': 2.5 }, titStageBox);

  // Mode A: Equivalence point explanation ('titdef')
  const modeA = G(titStageBox);
  T(modeA, 130, -118, 'HOW TITRATION WORKS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(modeA, -52, -74, '1. Known standard acid in burette', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });
  T(modeA, -52, -32, '2. Measured alkali in conical flask', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });
  T(modeA, -52, 10, '3. Stop when yellow just turns orange', { size: 18, weight: 700, fill: '#FDBA74', font: FB });
  E('rect', { x: -52, y: 42, width: 364, height: 96, rx: 12, fill: 'rgba(240,106,138,0.2)', stroke: '#F06A8A', 'stroke-width': 2.5 }, modeA);
  T(modeA, 130, 80, 'EQUIVALENCE POINT:', { size: 18, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(modeA, 130, 114, 'Exact complete neutralisation!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Mode B: Concordant Results Table ('concord')
  const modeB = G(titStageBox);
  T(modeB, 130, -118, 'CONCORDANT TITRES (≤ 0.20 cm³)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    ['Rough', '19.40 cm³', '✗ DISCARD', '#FF6B6B', -66],
    ['Run 1', '18.60 cm³', '✓ CONCORDANT', '#56D69B', -10],
    ['Run 2', '18.60 cm³', '✓ CONCORDANT', '#56D69B', 46],
  ].forEach(([run, val, st, col, y]) => {
    E('rect', { x: -52, y: y - 22, width: 364, height: 46, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, modeB);
    T(modeB, -36, y + 7, run, { size: 17, weight: 800, fill: '#CBD5E1' });
    T(modeB, 84, y + 7, val, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(modeB, 298, y + 7, st, { size: 14.5, weight: 800, anchor: 'end', fill: col });
  });
  T(modeB, 130, 116, 'Mean concordant titre = 18.60 cm³', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(modeB, 130, 152, 'Averaging concordant runs cuts random error!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Mode C: Live 3-Step HCl + NaOH Titration Calculation + ÷1000 Converter ('hcl1' + 'hcl2')
  const modeC = G(titStageBox);
  T(modeC, 130, -124, 'HCl(aq) + NaOH(aq) → NaCl + H₂O', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Live ÷ 1,000 converter strip
  E('rect', { x: -52, y: -102, width: 364, height: 54, rx: 10, fill: '#78350F', stroke: '#F5B731', 'stroke-width': 2.5 }, modeC);
  const convRead = T(modeC, 130, -68, '18.60 cm³  ÷ 1,000  =  0.01860 dm³', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cRow1 = G(modeC);
  E('rect', { x: -52, y: -32, width: 364, height: 64, rx: 10, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, cRow1);
  T(cRow1, -36, -6, '1. n(HCl) = 0.100 × 0.01860', { size: 17.5, weight: 800, fill: '#FFFFFF', font: FB });
  T(cRow1, -36, 20, '= 0.00186 mol', { size: 19, weight: 800, fill: '#38BDF8' });
  const cRow2 = G(modeC);
  E('rect', { x: -52, y: 44, width: 364, height: 64, rx: 10, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, cRow2);
  T(cRow2, -36, 70, '2. 1 : 1 ratio → n(NaOH) = 0.00186 mol', { size: 17, weight: 800, fill: '#FFFFFF', font: FB });
  T(cRow2, -36, 96, 'V(NaOH) = 25.0 ÷ 1,000 = 0.0250 dm³', { size: 16.5, weight: 700, fill: '#A7F3D0', font: FB });
  const cRow3 = G(modeC);
  E('rect', { x: -52, y: 120, width: 364, height: 68, rx: 10, fill: 'rgba(20,83,45,0.75)', stroke: '#56D69B', 'stroke-width': 3 }, cRow3);
  T(cRow3, -36, 146, '3. c(NaOH) = 0.00186 ÷ 0.0250', { size: 17.5, weight: 800, fill: '#FFFFFF', font: FB });
  T(cRow3, -36, 176, '= 0.0744 mol/dm³  ✓', { size: 22, weight: 800, fill: '#FFE45C' });

  // 5. Diprotic H2SO4 1:2 Trap Panel ('h2so4')
  const dipSteps = sci11Steps(d.fg, 'DIPROTIC H₂SO₄ + 2NaOH — 1 : 2 RATIO TRAP!', [
    ['1. n(ACID)', '0.100 × 0.0200 dm³  =  **0.00200 mol**'],
    ['2. 1:2 RATIO', '2 × 0.00200  =  **0.00400 mol NaOH**'],
    ['3. mol/dm³', '0.00400 ÷ 0.0250 dm³  =  **0.160 mol/dm³**'],
    ['4. g/dm³', '0.160 × 40  =  **6.40 g/dm³**  ✓'],
  ], { w: 720, stroke: SCI11.rose });

  // 6. Back-Titration Card ('backtit')
  const cBack = sci11Card(d.fg,
    '**BACK-TITRATION (INSOLUBLE / SLOW SAMPLES):**\n1. Add a known **excess** of acid to the sample (e.g. antacid tablet).\n2. Titrate the **leftover** unreacted acid with alkali.\n3. **Reacted acid = total added − leftover**!',
    { w: 710, size: 23.5, tab: 'BONUS TECHNIQUE', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('concex') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('alarm') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('titdef') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('concord') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('hcl1') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('hcl2') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('h2so4') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('backtit') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.shake(at('alarm') + 0.15, 8);

  d.pop(concPanel, at('concdef') + 0.05, end('concdef') + 0.2, 780, 375);
  d.pop(concSteps, at('concex') + 0.05, end('concex') + 0.2, 780, 380);
  d.pop(alarmPanel, at('alarm') + 0.05, end('alarm') + 0.2, 785, 375);
  d.pop(titPanel, at('titdef') + 0.05, end('hcl2') + 0.2, 780, 385);
  d.pop(dipSteps, at('h2so4') + 0.05, end('h2so4') + 0.2, 780, 380);
  d.pop(cBack, at('backtit') + 0.06, end('backtit') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('concex') && t <= end('concex') + 0.3) {
      const f = clamp((t - at('concex')) / Math.max(1, end('concex') - at('concex')));
      concSteps.step(1 + f * 4.5);
    }
    // Live Burette dripping + conical flask colour shift + panel mode switcher
    if (t >= at('titdef') && t <= end('hcl2') + 0.3) {
      const span = Math.max(1, end('hcl2') - at('titdef'));
      const prog = clamp((t - at('titdef')) / span);
      // Acid level in burette drains smoothly from top (-158) down by 72 px
      const dy = prog * 74;
      attr(burFill, 'y', -158 + dy);
      attr(burFill, 'height', 142 - dy);
      // Dripping drop cycle
      const dp = (t * 1.6) % 1;
      tr(drop, 0, lerp(24, 96, dp));
      op(drop, Math.sin(dp * Math.PI));
      // Flask fills slightly & shifts to pink once past equivalence point (mid titdef)
      const isPink = t >= mid('titdef', 0.6);
      cFlask.set(0.42 + prog * 0.16, isPink ? '#FB923C' : '#FDE047');

      const onConc = t >= at('concord') - 0.05 && t < at('hcl1') - 0.05;
      const onH1 = t >= at('hcl1') - 0.05;
      const onH2 = t >= at('hcl2') - 0.05;
      op(modeA, !onConc && !onH1 ? 1 : 0);
      op(modeB, onConc ? 1 : 0);
      op(modeC, onH1 ? 1 : 0);
      if (onH1) {
        op(cRow1, P(t, at('hcl1') + 0.15, 0.3));
        op(cRow2, onH2 ? P(t, at('hcl2') + 0.05, 0.3) : 0);
        op(cRow3, onH2 ? P(t, mid('hcl2', 0.4), 0.3) : 0);
        setText(convRead, onH2 ? '25.0 cm³  ÷ 1,000  =  0.0250 dm³' : '18.60 cm³  ÷ 1,000  =  0.01860 dm³');
      }
      setText(titHead, onH1 ? '1 : 1 TITRATION — LIVE ÷ 1,000 CONVERTER'
        : onConc ? 'CONCORDANT RESULTS — DISCARD ROUGH TITRE!'
        : 'TITRATION APPARATUS & EQUIVALENCE POINT');
    }
    if (t >= at('h2so4') && t <= end('h2so4') + 0.3) {
      const f = clamp((t - at('h2so4')) / Math.max(1, end('h2so4') - at('h2so4')));
      dipSteps.step(1 + f * 4.5);
    }
  };
});
