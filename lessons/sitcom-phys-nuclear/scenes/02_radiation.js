/* Scene 2: Alpha, beta, gamma & decay equations.
   Ionisation + Random/Spontaneous -> SHOWPIECE #1: P-A-L Penetration Barrier Wall (Paper -> Aluminium -> Lead) ->
   Electric/Magnetic Field Deflection + Absorption Test (500 -> 360 -> 40) ->
   SHOWPIECE #2: Nuclear Decay Ledger (Alpha A-4, Z-2; Beta A same, Z+1 + BETA COMES FROM THE NUCLEUS! stamp) ->
   Gamma Emission + Becquerel (Bq), GM Tube & Photographic Film Badges. */
scene('radiation', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('mole');

  // 1. Ionisation + Random & Spontaneous ('ionise')
  const ionSteps = sci11Steps(d.fg, 'IONISING RADIATION — RANDOM & SPONTANEOUS', [
    ['Ionisation', 'Knocks **electrons off atoms** → **charged ions**'],
    ['Random', '**Cannot predict** which nucleus decays next'],
    ['Spontaneous', '**Unaffected** by heat, pressure, or chemistry'],
  ], { w: 724, stroke: SCI11.accent });

  // 2. SHOWPIECE #1: Animated Alpha / Beta / Gamma Penetration Barrier Wall ('barrier')
  const wallPanel = G(d.fg);
  E('rect', { x: -358, y: -234, width: 716, height: 468, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, wallPanel);
  T(wallPanel, 0, -192, 'P-A-L PENETRATION BARRIER WALL  (IONISATION vs RANGE)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Source block on left
  E('rect', { x: -334, y: -88, width: 82, height: 186, rx: 12, fill: '#4C1D95', stroke: '#C4B5FD', 'stroke-width': 3 }, wallPanel);
  T(wallPanel, -293, -4, 'α β γ', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wallPanel, -293, 24, 'Source', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Three vertical barriers: Paper, Aluminium, Thick Lead
  E('rect', { x: -116, y: -124, width: 14, height: 248, rx: 3, fill: '#FDE68A', stroke: '#F59E0B', 'stroke-width': 2 }, wallPanel);
  T(wallPanel, -109, -138, 'PAPER', { size: 16, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  E('rect', { x: 40, y: -124, width: 24, height: 248, rx: 4, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2 }, wallPanel);
  T(wallPanel, 52, -138, 'ALUMINIUM', { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(wallPanel, 52, -156, '(few mm)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  E('rect', { x: 206, y: -124, width: 46, height: 248, rx: 6, fill: '#475569', stroke: '#FB7185', 'stroke-width': 2.5 }, wallPanel);
  T(wallPanel, 229, -138, 'THICK LEAD', { size: 16, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(wallPanel, 229, -156, '(or concrete)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  // Alpha track (stopped at paper)
  E('line', { x1: -252, y1: -62, x2: -116, y2: -62, stroke: '#F5B731', 'stroke-width': 5 }, wallPanel);
  const aHit = E('circle', { cx: -118, cy: -62, r: 9, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2 }, wallPanel);
  T(wallPanel, -184, -76, 'α  ⁴₂He (+2)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const aDot = E('circle', { cx: -250, cy: -62, r: 7.5, fill: '#FFE45C', stroke: '#0C1826', 'stroke-width': 2 }, wallPanel);

  // Beta track (passes paper, stopped at aluminium)
  E('line', { x1: -252, y1: 6, x2: 40, y2: 6, stroke: '#34D399', 'stroke-width': 4 }, wallPanel);
  const bHit = E('circle', { cx: 38, cy: 6, r: 8, fill: '#34D399', stroke: '#FFFFFF', 'stroke-width': 2 }, wallPanel);
  T(wallPanel, -184, -8, 'β⁻  ⁰₋₁e (−1)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const bDot = E('circle', { cx: -250, cy: 6, r: 6.5, fill: '#56D69B', stroke: '#0C1826', 'stroke-width': 2 }, wallPanel);

  // Gamma wave (passes all, attenuated/reduced after lead!)
  const gFull = E('path', { d: 'M-252,72 Q-234,58 -216,72 Q-198,86 -180,72 Q-162,58 -144,72 Q-126,86 -108,72 Q-90,58 -72,72 Q-54,86 -36,72 Q-18,58 0,72 Q18,86 36,72 Q54,58 72,72 Q90,86 108,72 Q126,58 144,72 Q162,86 180,72 Q198,58 206,72', fill: 'none', stroke: '#A78BFA', 'stroke-width': 3.5 }, wallPanel);
  const gWeak = E('path', { d: 'M252,72 Q266,64 280,72 Q294,80 308,72 Q322,64 334,72', fill: 'none', stroke: '#A78BFA', 'stroke-width': 2, 'stroke-dasharray': '5 4', opacity: 0.75 }, wallPanel);
  T(wallPanel, -184, 52, 'γ  EM wave (0)', { size: 15, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(wallPanel, 294, 52, 'REDUCED!', { size: 14, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  // Bottom comparison strip: 3 neat boxes
  [
    [-228, 'α  ALPHA', 'MOST ionising · LEAST pen.', '#F5B731'],
    [0, 'β⁻  BETA', 'Moderate · stopped by Al', '#34D399'],
    [228, 'γ  GAMMA', 'LEAST ionising · REDUCED only', '#A78BFA'],
  ].forEach(([cx, hd, bd, col]) => {
    E('rect', { x: cx - 106, y: 138, width: 212, height: 74, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, wallPanel);
    T(wallPanel, cx, 166, hd, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(wallPanel, cx, 194, bd, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  });

  // 3. Field Deflection & Unknown Source Absorption Test ('fields')
  const fldPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, fldPanel);
  T(fldPanel, 0, -178, 'FIELD DEFLECTION  &  UNKNOWN-SOURCE ABSORPTION TEST', { size: 19.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Top: Electric plates deflection
  E('rect', { x: -328, y: -144, width: 656, height: 186, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#38BDF8', 'stroke-width': 2 }, fldPanel);
  E('rect', { x: -120, y: -132, width: 280, height: 18, rx: 4, fill: '#EF4444' }, fldPanel);
  T(fldPanel, 20, -118, '+ + +  POSITIVE PLATE  + + +', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -120, y: 14, width: 280, height: 18, rx: 4, fill: '#3B82F6' }, fldPanel);
  T(fldPanel, 20, 28, '− − −  NEGATIVE PLATE  − − −', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Source
  E('rect', { x: -306, y: -72, width: 66, height: 42, rx: 8, fill: '#6D28D9', stroke: '#C4B5FD', 'stroke-width': 2 }, fldPanel);
  T(fldPanel, -273, -46, 'α β γ', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Gamma straight
  E('line', { x1: -240, y1: -51, x2: 242, y2: -51, stroke: '#A78BFA', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, fldPanel);
  T(fldPanel, 282, -46, 'γ (0)', { size: 16, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Alpha slight curve down to negative plate
  E('path', { d: 'M-240,-51 L-120,-51 Q40,-48 210,-12', fill: 'none', stroke: '#F5B731', 'stroke-width': 4 }, fldPanel);
  T(fldPanel, 266, -8, 'α (+2) slight', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Beta sharp curve up to positive plate (much lighter!)
  E('path', { d: 'M-240,-51 L-120,-51 Q10,-54 118,-108', fill: 'none', stroke: '#34D399', 'stroke-width': 3.5 }, fldPanel);
  T(fldPanel, 224, -96, 'β⁻ (−1) BENDS MORE!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom: Absorption test strip (500 -> 360 -> 40)
  const absStrip = G(fldPanel);
  E('rect', { x: -328, y: 60, width: 656, height: 136, rx: 14, fill: 'rgba(245,183,49,0.1)', stroke: '#F5B731', 'stroke-width': 2.5 }, absStrip);
  T(absStrip, 0, 88, 'UNKNOWN SOURCE ABSORPTION TEST (BG ≈ 40 counts/s)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    [-212, 'No barrier: 500/s', 'Baseline total', '#E2E8F0'],
    [0, '+ Paper: 360/s', 'Drop → α PRESENT!', '#F5B731'],
    [212, '+ 5 mm Al: 40/s', 'At BG → β YES, γ NO!', '#56D69B'],
  ].forEach(([cx, hd, bd, col]) => {
    E('rect', { x: cx - 100, y: 104, width: 200, height: 76, rx: 10, fill: 'rgba(12,24,38,0.85)', stroke: col, 'stroke-width': 2 }, absStrip);
    T(absStrip, cx, 134, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(absStrip, cx, 162, bd, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  // 4. SHOWPIECE #2A: Nuclear Decay Ledger — Alpha (A-4, Z-2) ('alphaeq')
  const aEqPanel = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, aEqPanel);
  T(aEqPanel, 0, -170, 'NUCLEAR DECAY LEDGER — ALPHA DECAY (A − 4, Z − 2)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(aEqPanel, 0, -134, 'Conserve BOTH top nucleon number (A) & bottom proton number (Z)!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Main balanced equation 1: Ra-226 -> Rn-222 + He-4
  E('rect', { x: -326, y: -104, width: 652, height: 118, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 3 }, aEqPanel);
  T(aEqPanel, 0, -52, '²²⁶₈₈Ra   →   ²²²₈₆Rn   +   ⁴₂He', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(aEqPanel, -155, -8, 'Top A: 226 = 222 + 4 ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(aEqPanel, 155, -8, 'Bottom Z: 88 = 86 + 2 ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Second balanced equation 2: Bi-214 -> Tl-210 + He-4
  const aEq2 = G(aEqPanel);
  E('rect', { x: -326, y: 34, width: 652, height: 118, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, aEq2);
  T(aEq2, 0, 86, '²¹⁴₈₃Bi   →   ²¹⁰₈₁Tl   +   ⁴₂He', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(aEq2, -155, 130, 'Top A: 214 = 210 + 4 ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(aEq2, 155, 130, 'Bottom Z: 83 = 81 + 2 ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(aEqPanel, 0, 186, 'Z changes → daughter is ALWAYS a DIFFERENT ELEMENT!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 5. SHOWPIECE #2B: Nuclear Decay Ledger — Beta-Minus + Red Stamp ('betaeq')
  const bEqPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, bEqPanel);
  T(bEqPanel, 0, -178, 'BETA-MINUS DECAY  (A UNCHANGED, Z + 1)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bEqPanel, 0, -142, 'Inside nucleus:  1 neutron (n)  →  1 proton (p)  +  fast electron (⁰₋₁e)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Wrong vs Right row for Carbon-14
  E('rect', { x: -328, y: -116, width: 280, height: 112, rx: 14, fill: 'rgba(127,29,29,0.52)', stroke: '#EF4444', 'stroke-width': 3 }, bEqPanel);
  T(bEqPanel, -188, -80, '✗ ROHAN BLUNDER', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(bEqPanel, -188, -36, '¹⁴₆C → ¹⁴₅B + ⁰₋₁e', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const bStrike = strike(bEqPanel, -296, -42, -80, '#EF4444');

  E('rect', { x: -24, y: -116, width: 352, height: 112, rx: 14, fill: 'rgba(20,83,45,0.68)', stroke: '#56D69B', 'stroke-width': 3.5 }, bEqPanel);
  T(bEqPanel, 152, -80, '✓ BALANCED (6 = 7 + (−1))', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bEqPanel, 152, -34, '¹⁴₆C  →  ¹⁴₇N  +  ⁰₋₁e', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Strontium-90 -> Yttrium-90 check
  E('rect', { x: -328, y: 14, width: 656, height: 84, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, bEqPanel);
  T(bEqPanel, 0, 50, '⁹⁰₃₈Sr   →   ⁹⁰₃₉Y   +   ⁰₋₁e', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bEqPanel, 0, 82, 'A: 90 = 90 + 0 ✓    ·    Z: 38 = 39 + (−1) ✓  (Yttrium-90!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Stamp inside bottom of beta ledger!
  const betaStamp = sci11Stamp(bEqPanel, 'BETA COMES FROM THE NUCLEUS!', '#EF4444');
  tr(betaStamp, 0, 156, 0.72);

  // 6. Gamma Emission & Detection ('gammaeq')
  const gamSteps = sci11Steps(d.fg, 'GAMMA EMISSION, BECQUEREL (Bq) & DETECTORS', [
    ['Gamma (γ)', 'EM photon sheds energy — **A & Z UNCHANGED**'],
    ['Activity (Bq)', 'Decays per second: **1 Bq = 1 decay / second**'],
    ['GM Tube', 'Radiation **ionises gas** → electric **count pulse**'],
    ['Film Badge', '**Photographic film darkens** to log worker dose'],
  ], { w: 726, stroke: SCI11.violet });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('barrier') - 0.05, { set: 'stage', cast: { joule: { x: 200, y: 470, s: 0.98, mood: 'happy' } } })
    .shot(at('fields') - 0.05, { set: 'stage', cast: { joule: { x: 200, y: 470, s: 0.98, mood: 'smug' } } })
    .shot(at('alphaeq') - 0.05, { set: 'stage', cast: { mole: { x: 200, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('betaeq') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('gammaeq') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 455, s: 1.0, mood: 'happy' } } });

  d.shake(at('betaeq') + 0.5, 8);

  d.pop(ionSteps, at('ionise') + 0.05, end('ionise') + 0.2, 780, 372);
  d.pop(wallPanel, at('barrier') + 0.05, end('barrier') + 0.2, 780, 378);
  d.pop(fldPanel, at('fields') + 0.05, end('fields') + 0.2, 780, 376);
  d.pop(aEqPanel, at('alphaeq') + 0.05, end('alphaeq') + 0.2, 780, 376);
  d.pop(bEqPanel, at('betaeq') + 0.05, end('betaeq') + 0.2, 780, 376);
  d.pop(gamSteps, at('gammaeq') + 0.05, end('gammaeq') + 0.3, 780, 376);

  return t => {
    d.upd(t);
    if (t >= at('ionise') && t <= end('ionise') + 0.3) {
      const f = clamp((t - at('ionise')) / Math.max(1, end('ionise') - at('ionise')));
      ionSteps.step(1 + f * 3.2);
    }
    if (t >= at('barrier') && t <= end('barrier') + 0.3) {
      const pa = (t * 0.9) % 1;
      attr(aDot, 'cx', lerp(-250, -122, pa));
      tr(aHit, -118, -62, 0.85 + 0.25 * wave(t, 0.5));
      const pb = (t * 1.15 + 0.2) % 1;
      attr(bDot, 'cx', lerp(-250, 34, pb));
      tr(bHit, 38, 6, 0.85 + 0.25 * wave(t, 0.45));
      op(gFull, P(t, mid('barrier', 0.48), 0.4, linear));
      op(gWeak, P(t, mid('barrier', 0.62), 0.4, linear));
    }
    if (t >= at('fields') && t <= end('fields') + 0.3) {
      op(absStrip, P(t, mid('fields', 0.42), 0.4, pop));
    }
    if (t >= at('alphaeq') && t <= end('alphaeq') + 0.3) {
      op(aEq2, P(t, mid('alphaeq', 0.58), 0.4, pop));
    }
    if (t >= at('betaeq') && t <= end('betaeq') + 0.3) {
      bStrike.set(P(t, mid('betaeq', 0.35), 0.4, easeOut));
      betaStamp.set(P(t, mid('betaeq', 0.25), 0.38, linear));
    }
    if (t >= at('gammaeq') && t <= end('gammaeq') + 0.35) {
      const f = clamp((t - at('gammaeq')) / Math.max(1, end('gammaeq') - at('gammaeq')));
      gamSteps.step(1 + f * 4.2);
    }
  };
});
