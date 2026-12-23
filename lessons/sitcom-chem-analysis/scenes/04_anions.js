/* Scene 4: Anion tests & the acid-guard rule.
   Carbonate fizz -> milky limewater rig -> Why acidify first compare -> SHOWPIECE: Halide HNO3 + AgNO3
   vs Sulfate HCl + BaCl2 Acid-Guard Bench with slamming NEVER HCl WITH AgNO3! stamp -> Milk/Cream/Butter
   Silver-Halide Trio -> Nitrate (Al + warm NaOH) & CASH IN mnemonic panel. */
scene('anions', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole');

  // 1. Carbonate Test Rig ('carb')
  const carbPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, carbPanel);
  T(carbPanel, 0, -172, 'CARBONATE TEST (CO₃²⁻): DILUTE ACID → MILKY LIMEWATER', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Tube 1: Carbonate + dilute acid fizzing
  const cT1 = testTube(carbPanel, 64, 196, { level: 0.55, liquid: '#38BDF8' }); tr(cT1, -176, 8);
  const cBub1 = bubbles(carbPanel, -196, -54, 40, 120, { n: 10, r: 5, color: '#FFFFFF', speed: 0.75 });
  T(carbPanel, -176, 134, 'CO₃²⁻ + dilute acid', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(carbPanel, -176, 158, 'Effervescence (CO₂)!', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Delivery tube bridging Tube 1 -> Tube 2
  E('path', { d: 'M-176,-92 L-176,-126 L18,-126 L18,64', fill: 'none', stroke: '#CFE7F5', 'stroke-width': 6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, carbPanel);
  T(carbPanel, -79, -138, 'CO₂ gas', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Tube 2: Limewater turning milky white
  const cT2 = testTube(carbPanel, 64, 196, { level: 0.62, liquid: 'rgba(186,230,253,0.35)' }); tr(cT2, 18, 8);
  const milkyFill = E('rect', { x: -12, y: -12, width: 60, height: 112, rx: 24, fill: '#F8FAFC', opacity: 0 }, carbPanel);
  const cBub2 = bubbles(carbPanel, -4, -18, 44, 96, { n: 8, r: 4.5, color: '#E2E8F0', speed: 0.55 });
  T(carbPanel, 18, 134, 'Limewater Ca(OH)₂', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(carbPanel, 18, 158, 'Turns MILKY (CaCO₃)!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Ionic equation box on right
  E('rect', { x: 84, y: -96, width: 246, height: 196, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#56D69B', 'stroke-width': 2.5 }, carbPanel);
  T(carbPanel, 207, -60, 'IONIC EQUATION', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(carbPanel, 207, -22, 'CO₃²⁻ + 2H⁺', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(carbPanel, 207, 8, '→ H₂O(l) + CO₂(g)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(carbPanel, 207, 52, 'Fizzing alone ≠ proof!', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(carbPanel, 207, 78, 'MUST test with limewater', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Why Acidify First ('whyacid')
  const whyComp = sci11Compare(d.fg,
    { title: 'IF YOU SKIP ACID', col: '#EF4444', body: '**Carbonate (CO₃²⁻)** or **sulfite** ions also form white precipitates with Ba²⁺ or Ag⁺.\n\n**FALSE POSITIVE!**' },
    { title: 'ACIDIFY FIRST!', col: '#56D69B', body: 'Dilute acid destroys interfering **CO₃²⁻** as CO₂ gas before adding BaCl₂ or AgNO₃.\n\nRule: **NEVER add the ion you test for!**' },
    { w: 716 });

  // 3. SHOWPIECE: Halide HNO3 + AgNO3 vs Sulfate HCl + BaCl2 Acid-Guard Bench ('sulfate', 'halguard')
  const guardBench = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, guardBench);
  T(guardBench, 0, -198, 'THE ACID-GUARD BENCH: PICK THE EXACT RIGHT ACID!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Sulfate (HCl + BaCl2)
  const gLeft = G(guardBench);
  E('rect', { x: -336, y: -168, width: 324, height: 378, rx: 16, fill: 'rgba(14,116,144,0.22)', stroke: '#38BDF8', 'stroke-width': 3 }, gLeft);
  T(gLeft, -174, -132, 'SULFATE TEST (SO₄²⁻)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -314, y: -108, width: 280, height: 74, rx: 12, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 2.5 }, gLeft);
  T(gLeft, -174, -76, '1. Acidify: DILUTE HCl', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gLeft, -174, -48, '2. Add: BaCl₂(aq) / Ba(NO₃)₂', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const sulTube = testTube(gLeft, 48, 124, { level: 0.56, liquid: 'rgba(203,213,225,0.2)' }); tr(sulTube, -256, 56);
  E('path', { d: 'M-278,76 Q-256,66 -234,76 L-234,94 A22,22 0 0 1 -278,94 Z', fill: '#F8FAFC' }, gLeft);
  T(gLeft, -124, 24, 'WHITE ppt', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gLeft, -124, 52, 'BaSO₄(s)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gLeft, -124, 80, 'Ba²⁺ + SO₄²⁻ → BaSO₄', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Red ban bar for sulfate
  E('rect', { x: -314, y: 132, width: 280, height: 58, rx: 10, fill: 'rgba(127,29,29,0.55)', stroke: '#EF4444', 'stroke-width': 2.5 }, gLeft);
  T(gLeft, -174, 158, '✗ NEVER USE H₂SO₄!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(gLeft, -174, 180, 'Adds SO₄²⁻ → false white ppt!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Right half: Halides (HNO3 + AgNO3)
  const gRight = G(guardBench);
  E('rect', { x: 12, y: -168, width: 324, height: 378, rx: 16, fill: 'rgba(109,40,217,0.22)', stroke: '#C084FC', 'stroke-width': 3 }, gRight);
  T(gRight, 174, -132, 'HALIDE TEST (Cl⁻, Br⁻, I⁻)', { size: 19, weight: 800, anchor: 'middle', fill: '#C084FC' });
  E('rect', { x: 34, y: -108, width: 280, height: 74, rx: 12, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 2.5 }, gRight);
  T(gRight, 174, -76, '1. Acidify: DILUTE HNO₃', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gRight, 174, -48, '2. Add: AgNO₃(aq)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const halTube = testTube(gRight, 48, 124, { level: 0.56, liquid: 'rgba(203,213,225,0.2)' }); tr(halTube, 92, 56);
  E('path', { d: 'M70,76 Q92,66 114,76 L114,94 A22,22 0 0 1 70,94 Z', fill: '#FEF3C7' }, gRight);
  T(gRight, 224, 24, 'Cl⁻ · Br⁻ · I⁻', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gRight, 224, 52, 'White / Cream / Yellow', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gRight, 224, 80, 'HNO₃ adds ZERO halide!', { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  // Red ban bar for halides
  E('rect', { x: 34, y: 132, width: 280, height: 58, rx: 10, fill: 'rgba(127,29,29,0.55)', stroke: '#EF4444', 'stroke-width': 2.5 }, gRight);
  T(gRight, 174, 158, '✗ NEVER USE HCl!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(gRight, 174, 180, 'Adds Cl⁻ → fake white AgCl!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Giant slamming stamp over guardBench during halguard!
  const neverHcl = sci11Stamp(guardBench, 'NEVER HCl WITH AgNO₃!', '#EF4444');
  tr(neverHcl, 0, -4, 0.72);

  // 4. Milk -> Cream -> Butter Silver-Halide Trio ('halcol')
  const trioPanel = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, trioPanel);
  T(trioPanel, 0, -194, 'HALIDES WITH HNO₃ + AgNO₃: MILK → CREAM → BUTTER!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const HALS = [
    { x: -222, ion: 'Cl⁻ (Chloride)', pptCol: '#FFFFFF', label: 'WHITE', hook: 'MILK', form: 'AgCl(s)', nh3: 'Soluble in dilute NH₃', txtCol: '#FFFFFF' },
    { x: 0,    ion: 'Br⁻ (Bromide)',  pptCol: '#FDE68A', label: 'CREAM', hook: 'CREAM', form: 'AgBr(s)', nh3: 'Soluble in conc. NH₃', txtCol: '#FDE68A' },
    { x: 222,  ion: 'I⁻ (Iodide)',    pptCol: '#FACC15', label: 'YELLOW', hook: 'BUTTER', form: 'AgI(s)', nh3: 'Insoluble in NH₃', txtCol: '#FACC15' },
  ];
  const halObjs = HALS.map(h => {
    const hg = G(trioPanel); tr(hg, h.x, -26);
    testTube(hg, 66, 184, { level: 0.56, liquid: 'rgba(203,213,225,0.18)' });
    const ppt = E('path', { d: 'M-29,34 Q0,20 29,34 L29,60 A31,31 0 0 1 -29,60 Z', fill: h.pptCol, stroke: '#94A3B8', 'stroke-width': 1.5 }, hg);
    E('rect', { x: -96, y: 112, width: 192, height: 126, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: h.pptCol, 'stroke-width': 2.5 }, hg);
    T(hg, 0, 140, h.ion, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(hg, 0, 168, `${h.label} · "${h.hook}"`, { size: 16.5, weight: 800, anchor: 'middle', fill: h.txtCol });
    T(hg, 0, 194, h.form, { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(hg, 0, 220, h.nh3, { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    return { hg, ppt };
  });

  // 5. Nitrate Test + CASH IN Mnemonic ('nitrate')
  const nitPanel = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, nitPanel);
  T(nitPanel, 0, -194, 'NITRATE (BEYOND 4CH1) & THE "CASH IN" MASTER KEY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Nitrate tube with Al + NaOH + warm -> damp red litmus blue
  E('rect', { x: -332, y: -158, width: 254, height: 368, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 2.5 }, nitPanel);
  T(nitPanel, -205, -124, 'NITRATE (NO₃⁻)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const nitTube = testTube(nitPanel, 58, 162, { level: 0.48, liquid: 'rgba(186,230,253,0.28)' }); tr(nitTube, -205, -6);
  // Aluminium powder flecks at bottom
  [-12, -4, 5, 13, 0].forEach((dx, k) => E('circle', { cx: -205 + dx, cy: 56 + (k % 2) * 5, r: 3.5, fill: '#E2E8F0' }, nitPanel));
  const nitHeat = heatWaves(nitPanel, { n: 2, h: 24, spacing: 16, color: '#FB923C', width: 3 }); tr(nitHeat, -205, 112);
  E('rect', { x: -220, y: -112, width: 30, height: 34, rx: 4, fill: '#EF4444' }, nitPanel);
  const nitBlue = E('rect', { x: -220, y: -96, width: 30, height: 18, rx: 3, fill: '#2563EB' }, nitPanel);
  T(nitPanel, -205, 146, 'NaOH(aq) + Al powder', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nitPanel, -205, 170, '+ WARM → NH₃ gas', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(nitPanel, -205, 194, 'Damp red litmus → BLUE', { size: 14.5, weight: 800, anchor: 'middle', fill: '#60A5FA', font: FB });

  // Right: CASH IN 5-row cheat sheet
  E('rect', { x: -58, y: -158, width: 390, height: 368, rx: 16, fill: 'rgba(20,83,45,0.25)', stroke: '#56D69B', 'stroke-width': 2.5 }, nitPanel);
  T(nitPanel, 137, -122, 'MEMORY HOOK: "CASH IN"', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  [
    ['C', 'Carbonate → dilute Acid → CO₂ milky'],
    ['S', 'Sulfate → HCl + BaCl₂ → white BaSO₄'],
    ['H', 'Halides → HNO₃ + AgNO₃ (Cl⁻/Br⁻/I⁻)'],
    ['I', 'Iodide → YELLOW AgI (Milk·Cream·Butter)'],
    ['N', 'Nitrate → Al + warm NaOH → NH₃ blue!'],
  ].forEach(([ltr, txt], i) => {
    const ry = -78 + i * 62;
    E('rect', { x: -40, y: ry - 20, width: 40, height: 40, rx: 10, fill: '#FFE45C' }, nitPanel);
    T(nitPanel, -20, ry + 8, ltr, { size: 22, weight: 800, anchor: 'middle', fill: '#0C1826' });
    T(nitPanel, 14, ry + 7, txt, { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  });

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('whyacid') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('sulfate') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('halguard') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('halcol') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('nitrate') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'smug' } } });

  d.shake(at('halguard') + 0.35, 8);

  d.pop(carbPanel, at('carb') + 0.05, end('carb') + 0.2, 780, 380);
  d.pop(whyComp, at('whyacid') + 0.06, end('whyacid') + 0.2, 780, 380);
  d.pop(guardBench, at('sulfate') + 0.05, end('halguard') + 0.25, 780, 382);
  d.pop(trioPanel, at('halcol') + 0.05, end('halcol') + 0.25, 780, 382);
  d.pop(nitPanel, at('nitrate') + 0.05, end('nitrate') + 0.3, 780, 382);

  return t => {
    d.upd(t);
    if (t >= at('carb') - 0.05 && t <= end('carb') + 0.3) {
      cBub1.upd(t);
      cBub2.upd(t);
      op(milkyFill, P(t, mid('carb', 0.42), 1.4, easeOut) * 0.85);
    }

    if (t >= at('sulfate') - 0.05 && t <= end('halguard') + 0.35) {
      const inHal = t >= at('halguard') - 0.05;
      op(gLeft, inHal ? 0.45 : 1);
      op(gRight, inHal ? 1 : 0.32);
      if (inHal) neverHcl.set(P(t, at('halguard') + 0.35, 0.35, linear) * (1 - P(t, mid('halguard', 0.8), 0.3, linear)));
      else op(neverHcl, 0);
    }

    if (t >= at('halcol') - 0.05 && t <= end('halcol') + 0.35) {
      halObjs.forEach(({ hg, ppt }, i) => {
        op(hg, P(t, mid('halcol', 0.1 + i * 0.2), 0.4, easeOut));
        op(ppt, P(t, mid('halcol', 0.16 + i * 0.2), 0.5, pop));
      });
    }

    if (t >= at('nitrate') - 0.05 && t <= end('nitrate') + 0.35) {
      nitHeat.upd(t);
      op(nitBlue, P(t, mid('nitrate', 0.35), 0.8, easeOut));
    }
  };
});
