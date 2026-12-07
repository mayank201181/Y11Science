/* Scene 3: Reversible reactions & dynamic equilibrium.
   Reversible symbol & NH4Cl -> Reversible water tests (CuSO4·5H2O blue↔white & CoCl2·6H2O pink↔blue) ->
   Open vs Closed system -> SHOWPIECE: Closed-Flask Dynamic Equilibrium Escalator + Rate-vs-Time
   Convergence Graph + giant CONSTANT ≠ EQUAL! stamp -> Position of equilibrium balance bar. */
scene('equilibrium', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Reversible reaction definition & NH4Cl ('revdef')
  const revPanel = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, revPanel);
  T(revPanel, 0, -160, 'REVERSIBLE REACTIONS (⇌) — BOTH DIRECTIONS!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -320, y: -120, width: 640, height: 112, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 3 }, revPanel);
  T(revPanel, 0, -72, 'NH₄Cl(s)    ⇌    NH₃(g)  +  HCl(g)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(revPanel, -120, -32, 'HEAT → Decomposes (endo)', { size: 18, weight: 800, anchor: 'middle', fill: '#FF8A3D', font: FB });
  T(revPanel, 130, -32, '← COOL Recombines (exo)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  E('rect', { x: -320, y: 18, width: 640, height: 158, rx: 16, fill: 'rgba(20,83,45,0.38)', stroke: '#56D69B', 'stroke-width': 3 }, revPanel);
  T(revPanel, 0, 56, 'OPPOSITE ENERGY CHANGES — SAME MAGNITUDE!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(revPanel, 0, 98, '• If the forward direction is ENDOTHERMIC (+ΔH),\n  the reverse direction is EXOTHERMIC (−ΔH) of equal size!\n• Reversing conditions undoes the chemical change.', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });

  // 2. Two reversible chemical tests for water ('watertests')
  const watPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, watPanel);
  T(watPanel, 0, -178, 'TWO REVERSIBLE TESTS FOR WATER!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left test: CuSO4·5H2O (blue) <-> CuSO4 (white)
  E('rect', { x: -328, y: -146, width: 312, height: 292, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 3 }, watPanel);
  T(watPanel, -172, -114, '1. Copper(II) Sulfate', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(watPanel, -172, -84, 'CuSO₄·5H₂O ⇌ CuSO₄ + 5H₂O', { size: 16.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const cuBlue = E('rect', { x: -292, y: -62, width: 100, height: 84, rx: 14, fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 3 }, watPanel);
  T(watPanel, -242, -14, 'BLUE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(watPanel, -242, 10, 'Hydrated', { size: 14.5, weight: 700, anchor: 'middle', fill: '#DBEAFE', font: FB });
  const cuWhite = E('rect', { x: -152, y: -62, width: 100, height: 84, rx: 14, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 3 }, watPanel);
  T(watPanel, -102, -14, 'WHITE', { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(watPanel, -102, 10, 'Anhydrous', { size: 14.5, weight: 700, anchor: 'middle', fill: '#334155', font: FB });
  T(watPanel, -172, -14, '⇌', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(watPanel, -172, 54, 'Heat → white (endo)\n+ Water → BLUE + warm (exo)!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 24 });
  const cuDrop = E('circle', { cx: -102, cy: -74, r: 7, fill: '#38BDF8' }, watPanel);
  // Right test: CoCl2·6H2O (pink) <-> CoCl2 (blue)
  E('rect', { x: 16, y: -146, width: 312, height: 292, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#F06A8A', 'stroke-width': 3 }, watPanel);
  T(watPanel, 172, -114, '2. Cobalt(II) Chloride', { size: 20, weight: 800, anchor: 'middle', fill: '#F472B6' });
  T(watPanel, 172, -84, 'CoCl₂·6H₂O ⇌ CoCl₂ + 6H₂O', { size: 16.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: 52, y: -62, width: 100, height: 84, rx: 14, fill: '#EC4899', stroke: '#FBCFE8', 'stroke-width': 3 }, watPanel);
  T(watPanel, 102, -14, 'PINK', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(watPanel, 102, 10, 'Hydrated', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCE7F3', font: FB });
  E('rect', { x: 192, y: -62, width: 100, height: 84, rx: 14, fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 3 }, watPanel);
  T(watPanel, 242, -14, 'BLUE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(watPanel, 242, 10, 'Anhydrous', { size: 14.5, weight: 700, anchor: 'middle', fill: '#DBEAFE', font: FB });
  T(watPanel, 172, -14, '⇌', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(watPanel, 172, 54, 'Heat → blue\n+ Water → PINK (water test)!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F472B6', font: FB, lh: 24 });
  E('rect', { x: -328, y: 160, width: 656, height: 46, rx: 12, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 2.5 }, watPanel);
  T(watPanel, 0, 190, 'Test for water: white CuSO₄ → BLUE  OR  blue CoCl₂ paper → PINK!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Open vs Closed system compare ('closed')
  const sysComp = sci11Compare(d.fg,
    { title: '✗ OPEN SYSTEM', col: SCI11.bad, body: '• No stopper — **gases escape**!\n• Escaped products cannot drive the reverse reaction\n• **Equilibrium NEVER reached!**' },
    { title: '✓ CLOSED SYSTEM', col: SCI11.good, body: '• **Sealed container** — NO matter enters or leaves\n• All reactants & products stay trapped\n• **Dynamic equilibrium possible!**' },
    { w: 724 });

  // 4. SHOWPIECE: Closed-Flask Dynamic Equilibrium Escalator + Rate Convergence Graph ('dynamic' & 'constant')
  const eqPanel = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, eqPanel);
  const eqTitle = T(eqPanel, 0, -198, 'CLOSED-FLASK ESCALATOR & RATE CONVERGENCE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Sealed closed flask with opposing moving escalators
  E('rect', { x: -332, y: -166, width: 294, height: 314, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 3 }, eqPanel);
  T(eqPanel, -185, -138, 'CLOSED SYSTEM (SEALED)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Rubber stopper
  E('path', { d: 'M-205,-118 L-165,-118 L-170,-92 L-200,-92 Z', fill: '#94A3B8', stroke: '#0F172A', 'stroke-width': 3 }, eqPanel);
  // Conical flask outline (larger custom clean closed vessel)
  E('path', { d: 'M-206,-92 L-206,-46 L-296,92 Q-302,110 -284,110 L-86,110 Q-68,110 -74,92 L-164,-46 L-164,-92 Z', fill: 'rgba(56,189,248,0.1)', stroke: '#CFE7F5', 'stroke-width': 4, 'stroke-linejoin': 'round' }, eqPanel);
  // Two opposing escalator bars inside flask
  E('rect', { x: -270, y: 12, width: 170, height: 22, rx: 11, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 2 }, eqPanel);
  E('rect', { x: -270, y: 54, width: 170, height: 22, rx: 11, fill: 'rgba(86,214,155,0.22)', stroke: '#56D69B', 'stroke-width': 2 }, eqPanel);
  T(eqPanel, -185, 2, 'Forward →', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(eqPanel, -185, 96, '← Reverse', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const fwdBalls = [], revBalls = [];
  for (let i = 0; i < 4; i++) {
    fwdBalls.push(E('circle', { r: 7, fill: '#38BDF8' }, eqPanel));
    revBalls.push(E('circle', { r: 7, fill: '#56D69B' }, eqPanel));
  }
  T(eqPanel, -185, 134, 'Both reactions NEVER stop!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right half: Rate vs Time convergence graph
  E('rect', { x: -20, y: -166, width: 352, height: 314, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: SCI11.violet, 'stroke-width': 3 }, eqPanel);
  T(eqPanel, 156, -138, 'RATE vs TIME GRAPH', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Axes inside right box: origin (28, 96), x: 28..308 (280px), y: 96..-106 (202px)
  E('line', { x1: 28, y1: -108, x2: 28, y2: 96, stroke: '#94A3B8', 'stroke-width': 3 }, eqPanel);
  E('line', { x1: 28, y1: 96, x2: 312, y2: 96, stroke: '#94A3B8', 'stroke-width': 3 }, eqPanel);
  T(eqPanel, 168, 126, 'Time', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const ryLbl = T(eqPanel, 6, -6, 'Rate', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  ryLbl.setAttribute('transform', 'rotate(-90 6 -6)');
  T(eqPanel, 18, 102, '0', { size: 15, weight: 800, anchor: 'end', fill: '#94A3B8', font: FB });
  // Vertical dashed equilibrium line at x=196
  const eqLine = E('line', { x1: 196, y1: -106, x2: 196, y2: 96, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, eqPanel);
  const eqLbl = T(eqPanel, 254, -86, 'Equilibrium\n(rates equal!)', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 18 });
  // Forward rate curve: starts HIGH (28, -86) -> meets at (196, 0) -> flat to (306, 0)
  const fwdCurve = E('path', { d: 'M28,-86 C86,-72 132,-6 196,-2 L306,-2', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, eqPanel);
  // Reverse rate curve: starts ZERO (28, 96) -> meets at (196, 2) -> flat to (306, 2)
  const revCurve = E('path', { d: 'M28,96 C86,84 132,10 196,2 L306,2', fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, eqPanel);
  T(eqPanel, 114, -84, 'Forward\n(starts HIGH)', { size: 14, weight: 800, fill: '#38BDF8', lh: 17 });
  T(eqPanel, 98, 66, 'Reverse\n(starts ZERO!)', { size: 14.5, weight: 800, fill: '#56D69B', lh: 18 });

  // Giant CONSTANT != EQUAL stamp!
  const constStamp = sci11Stamp(eqPanel, 'CONSTANT ≠ EQUAL!', '#EF4444');
  tr(constStamp, 0, -18);

  // Bottom bar inside eqPanel
  E('rect', { x: -332, y: 164, width: 664, height: 62, rx: 13, fill: 'rgba(15,23,42,0.92)', stroke: SCI11.gold, 'stroke-width': 2.5 }, eqPanel);
  const eqFoot1 = T(eqPanel, 0, 191, 'Forward starts HIGH & falls · Reverse starts ZERO & rises until they MEET!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eqFoot2 = T(eqPanel, 0, 215, 'At equilibrium: forward rate = reverse rate; concentrations stay CONSTANT!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Position of equilibrium balance card ('position')
  const posPanel = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, posPanel);
  T(posPanel, 0, -128, 'POSITION OF EQUILIBRIUM — WHICH SIDE DOMINATES?', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -74, width: 295, height: 158, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, posPanel);
  T(posPanel, -168, -32, '← TO THE LEFT', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(posPanel, -168, 12, 'More REACTANTS\nat equilibrium', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });
  E('rect', { x: 20, y: -74, width: 295, height: 158, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 3 }, posPanel);
  T(posPanel, 168, -32, 'TO THE RIGHT →', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(posPanel, 168, 12, 'More PRODUCTS\nat equilibrium', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });
  T(posPanel, 0, 128, 'Changing temperature, pressure, or concentration SHIFTS this position!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('watertests') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('closed') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('dynamic') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('constant') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('position') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(at('constant') + 0.12, 9);

  d.pop(revPanel, at('revdef') + 0.05, end('revdef') + 0.12, 780, 370);
  d.pop(watPanel, at('watertests') + 0.05, end('watertests') + 0.12, 780, 378);
  d.pop(sysComp, at('closed') + 0.06, end('closed') + 0.12, 785, 375);
  d.pop(eqPanel, at('dynamic') + 0.05, end('constant') + 0.15, 780, 384);
  d.pop(posPanel, at('position') + 0.06, end('position') + 0.2, 780, 375);

  return t => {
    d.upd(t);
    // Water test droplet bounce
    if (t >= at('watertests') - 0.05 && t <= end('watertests') + 0.2) {
      const f = ((t - at('watertests')) * 0.9) % 1;
      attr(cuDrop, 'cy', lerp(-76, -54, f));
      op(cuDrop, 1 - f * 0.6);
      const pulse = 0.85 + 0.15 * wave(t, 1.4);
      op(cuBlue, pulse); op(cuWhite, 0.92);
    }
    // Dynamic equilibrium escalator + graph + stamp
    if (t >= at('dynamic') - 0.05 && t <= end('constant') + 0.25) {
      const pDraw = P(t, at('dynamic') + 0.2, 2.2, easeOut);
      fwdCurve.setAttribute('stroke-dashoffset', (1 - pDraw).toFixed(3));
      revCurve.setAttribute('stroke-dashoffset', (1 - pDraw).toFixed(3));
      op(eqLine, P(t, mid('dynamic', 0.6), 0.35));
      op(eqLbl, P(t, mid('dynamic', 0.65), 0.35));
      // Escalator spheres gliding opposite directions at equal speed!
      for (let i = 0; i < 4; i++) {
        const pf = ((t * 0.45 + i * 0.25) % 1);
        const pr = ((t * 0.45 + i * 0.25) % 1);
        attr(fwdBalls[i], 'cx', lerp(-258, -112, pf)); attr(fwdBalls[i], 'cy', 23);
        attr(revBalls[i], 'cx', lerp(-112, -258, pr)); attr(revBalls[i], 'cy', 65);
      }
      const onConst = t >= at('constant') - 0.05;
      constStamp.set(onConst ? P(t, at('constant') + 0.12, 0.35, linear) : 0);
      setText(eqTitle, onConst ? 'DYNAMIC EQUILIBRIUM: EQUAL RATES · CONSTANT CONC!' : 'CLOSED-FLASK ESCALATOR & RATE CONVERGENCE');
      setText(eqFoot1, onConst
        ? 'NEVER say "equal concentrations" and NEVER say "the reaction stops"!'
        : 'Forward starts HIGH & falls · Reverse starts ZERO & rises until they MEET!');
      setText(eqFoot2, onConst
        ? 'Forward rate = Reverse rate · Both keep going · Concentrations stay CONSTANT!'
        : 'At equilibrium: forward rate = reverse rate; concentrations stay CONSTANT!');
    }
  };
});
