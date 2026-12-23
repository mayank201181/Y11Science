/* Scene 5: Salt prep, solubility & hydrates.
   IGCSE Solubility Rules Board -> SHOWPIECE: 3-Route Salt-Prep Decision Flowchart:
     Route 1 Excess Insoluble Base + Filtration (CuO + H2SO4) + Why Excess/Not Dryness ->
     Route 2 Titration Burette Rig (Hot-Pink Phenolphthalein -> Colourless, Repeat Dye-Free) + Rinsing Rules ->
     Route 3 Precipitation Matchmaking (BaSO4, AgCl, yellow PbI2 -> Filter, Wash, Dry) ->
   Hydrated vs Anhydrous CuSO4·5H2O Reversibility Panel -> Worked Hydrate Mole Calculation (2.50 g -> 1.60 g -> 5:1). */
scene('salts', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. IGCSE Solubility Rules Board ('solrules')
  const solSteps = sci11Steps(d.fg, 'IGCSE SOLUBILITY RULES (DECIDE THE METHOD!)', [
    ['ALWAYS ✓', '**ALL nitrates**  +  **SNAP** (**Na⁺, K⁺, NH₄⁺** salts)'],
    ['Chlorides', 'Soluble **EXCEPT**  **AgCl** & **PbCl₂**'],
    ['Sulfates', 'Soluble **EXCEPT**  **BaSO₄**, **PbSO₄**, **CaSO₄**'],
    ['CO₃²⁻ / OH⁻', 'INSOLUBLE except **SNAP**  (Ca(OH)₂ slightly sol.)'],
  ], { w: 726, stroke: SCI11.gold });

  // 2. SHOWPIECE Route 1: Excess Insoluble Base + Filtration ('route1')
  const r1Panel = G(d.fg);
  E('rect', { x: -358, y: -228, width: 716, height: 456, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#2DD4BF', 'stroke-width': 4 }, r1Panel);
  T(r1Panel, 0, -184, 'ROUTE 1: EXCESS INSOLUBLE BASE + ACID', { size: 22, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(r1Panel, 0, -150, 'Soluble salt from insoluble base  ·  CuO(s) + H₂SO₄(aq) → CuSO₄(aq) + H₂O(l)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Stage 1: Warm acid + excess black CuO
  E('rect', { x: -332, y: -120, width: 150, height: 244, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, r1Panel);
  T(r1Panel, -257, -92, '1. EXCESS CuO', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bkR1 = beaker(r1Panel, 82, 86, { level: 0.65, liquid: '#0EA5E9', opacity: 0.6, marks: false }); tr(bkR1, -257, -14);
  [[-274, 18], [-257, 22], [-240, 17]].forEach(([px, py]) => E('circle', { cx: px, cy: py, r: 5.5, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 1.5 }, r1Panel));
  T(r1Panel, -257, 62, 'Warm H₂SO₄\n+ excess black\nCuO solid', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 19 });

  arrow(r1Panel, -176, 0, -148, 0, { color: '#FFE45C', width: 3.5 });

  // Stage 2: Filter Funnel (residue vs filtrate)
  E('rect', { x: -144, y: -120, width: 150, height: 244, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, r1Panel);
  T(r1Panel, -69, -92, '2. FILTER', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('polygon', { points: '-102,-64 -36,-64 -58,-12 -80,-12', fill: 'rgba(207,231,245,0.16)', stroke: '#CFE7F5', 'stroke-width': 3 }, r1Panel);
  E('rect', { x: -80, y: -32, width: 22, height: 14, rx: 3, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 1.5 }, r1Panel);
  const fDrop = E('circle', { cx: -69, cy: 0, r: 4.5, fill: '#38BDF8' }, r1Panel);
  const bkFilt = beaker(r1Panel, 66, 58, { level: 0.65, liquid: '#0284C7', opacity: 0.78, marks: false }); tr(bkFilt, -69, 26);
  T(r1Panel, -69, 76, 'Residue = CuO\nFiltrate = blue\nCuSO₄(aq)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB, lh: 17 });

  arrow(r1Panel, 12, 0, 40, 0, { color: '#FFE45C', width: 3.5 });

  // Stage 3: Evaporate partially to crystallisation point
  E('rect', { x: 44, y: -120, width: 140, height: 244, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#F59E0B', 'stroke-width': 2.5 }, r1Panel);
  T(r1Panel, 114, -92, '3. CRYSTALLISE', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('path', { d: 'M74,-22 Q114,14 154,-22 Z', fill: 'rgba(14,165,233,0.6)', stroke: '#CFE7F5', 'stroke-width': 3 }, r1Panel);
  const hwR1 = heatWaves(r1Panel, { n: 3, h: 36, spacing: 16, color: '#FF8A3D', width: 3.5 }); tr(hwR1, 114, -26);
  E('ellipse', { cx: 114, cy: 20, rx: 14, ry: 10, fill: '#F97316', opacity: 0.8 }, r1Panel);
  T(r1Panel, 114, 62, 'Heat gently to\ncrystallisation\npoint, then cool', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB, lh: 18 });

  arrow(r1Panel, 190, 0, 214, 0, { color: '#FFE45C', width: 3.5 });

  // Stage 4: Pat Dry
  E('rect', { x: 218, y: -120, width: 114, height: 244, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 2.5 }, r1Panel);
  T(r1Panel, 275, -92, '4. PAT DRY', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Blue crystals diamond cluster
  [[-12, -16], [10, -22], [0, 4]].forEach(([dx, dy]) => {
    E('polygon', { points: `${275 + dx},${dy - 14} ${275 + dx + 12},${dy} ${275 + dx},${dy + 14} ${275 + dx - 12},${dy}`, fill: '#0284C7', stroke: '#7DD3FC', 'stroke-width': 2 }, r1Panel);
  });
  T(r1Panel, 275, 62, 'Filter crystals\n& pat dry\n(< 40 °C)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 18 });

  const r1Foot = chip(r1Panel, 'NEVER EVAPORATE HYDRATED CRYSTALS TO DRYNESS!', { size: 17.5, fill: '#991B1B', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(r1Foot, 0, 174);

  // 3. Why Excess Solid & Why Not Dryness ('excess')
  const exComp = sci11Compare(d.fg,
    { title: 'WHY EXCESS SOLID?', col: '#56D69B', body: 'Ensures **ALL the acid reacts**!\n\nUnreacted excess solid is easily **filtered off** — zero acid contaminates your salt!' },
    { title: 'WHY NOT DRYNESS?', col: '#FF6B6B', body: 'Boiling to complete dryness drives off **water of crystallisation**!\n\nStop at **crystallisation point**, cool & **pat dry** (< 40 °C)!' },
    { w: 726 });

  // 4. SHOWPIECE Route 2: Titration Burette Rig ('route2')
  const r2Panel = G(d.fg);
  E('rect', { x: -358, y: -228, width: 716, height: 456, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EC4899', 'stroke-width': 4 }, r2Panel);
  T(r2Panel, 0, -184, 'ROUTE 2: TITRATION (Na⁺, K⁺, NH₄⁺ SALTS)', { size: 22, weight: 800, anchor: 'middle', fill: '#F472B6' });
  T(r2Panel, 0, -150, 'Soluble alkali + acid  ·  NaOH + HCl → NaCl + H₂O   or   KOH + HNO₃ → KNO₃ + H₂O', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Left: Animated Burette + Conical Flask snapping pink -> colourless!
  E('rect', { x: -242, y: -120, width: 22, height: 146, rx: 4, fill: 'rgba(207,231,245,0.1)', stroke: '#CFE7F5', 'stroke-width': 3 }, r2Panel);
  const burLiq = E('rect', { x: -239, y: -90, width: 16, height: 112, fill: '#38BDF8', opacity: 0.65 }, r2Panel);
  E('rect', { x: -252, y: 22, width: 42, height: 8, rx: 3, fill: '#F5B731' }, r2Panel);
  T(r2Panel, -296, -54, 'Burette\n(acid)', { size: 15, weight: 800, anchor: 'middle', fill: '#BAE6FD', lh: 20 });
  const tDrop = E('ellipse', { cx: -231, cy: 48, rx: 4, ry: 6, fill: '#38BDF8' }, r2Panel);
  const fTit = flask(r2Panel, 0.72, { level: 0.45, liquid: '#EC4899', opacity: 0.85 }); tr(fTit, -231, 124);
  const fLbl = T(r2Panel, -222, 208, 'HOT PINK → COLOURLESS!', { size: 14, weight: 800, anchor: 'middle', fill: '#F472B6' });

  // Right: 4 crisp Titration Steps
  const tSteps = [
    ['1', 'Pipette alkali + 3 drops phenolphthalein', '#F472B6'],
    ['2', 'Add acid drop-by-drop to sharp endpoint', '#38BDF8'],
    ['3', 'REPEAT EXACT VOLUMES — NO INDICATOR!', '#FFE45C'],
    ['4', 'Evaporate dye-free salt & crystallise', '#56D69B'],
  ];
  tSteps.forEach(([num, txt, col], i) => {
    const ry = -96 + i * 74;
    E('rect', { x: -108, y: ry - 26, width: 440, height: 58, rx: 12, fill: i === 2 ? 'rgba(180,83,9,0.42)' : 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': i === 2 ? 3.5 : 2 }, r2Panel);
    E('circle', { cx: -80, cy: ry + 3, r: 17, fill: col }, r2Panel);
    T(r2Panel, -80, ry + 9, num, { size: 18, weight: 800, anchor: 'middle', fill: '#0C1826' });
    T(r2Panel, -52, ry + 8, txt, { size: 15.5, weight: i === 2 ? 800 : 700, fill: i === 2 ? '#FFE45C' : '#FFFFFF', font: FB });
  });

  // 5. Titration Precision & Rinsing Rules ('rinse')
  const rinseSteps = sci11Steps(d.fg, 'TITRATION PRECISION & RINSING RULES', [
    ['Burette', 'Reads to **±0.05 cm³** + tap for **drop-by-drop** endpoint'],
    ['Pipette', 'Rinse with **solution it measures** (water dilutes it!)'],
    ['Conical Flask', 'Rinse with **distilled water** (**moles pipetted unchanged!**)'],
  ], { w: 726, stroke: SCI11.gold });

  // 6. SHOWPIECE Route 3: Precipitation Matchmaking ('route3')
  const r3Panel = G(d.fg);
  E('rect', { x: -358, y: -228, width: 716, height: 456, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#F5B731', 'stroke-width': 4 }, r3Panel);
  T(r3Panel, 0, -184, 'ROUTE 3: PRECIPITATION (INSOLUBLE SALTS)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two soluble beakers -> central precipitate beaker
  const bkP1 = beaker(r3Panel, 94, 96, { level: 0.65, liquid: '#38BDF8', opacity: 0.5, marks: false }); tr(bkP1, -246, -80);
  T(r3Panel, -246, -142, 'Soluble Aq 1', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(r3Panel, -246, -12, 'BaCl₂(aq)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const bkP2 = beaker(r3Panel, 94, 96, { level: 0.65, liquid: '#2DD4BF', opacity: 0.5, marks: false }); tr(bkP2, 246, -80);
  T(r3Panel, 246, -142, 'Soluble Aq 2', { size: 16, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(r3Panel, 246, -12, 'Na₂SO₄(aq)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  arrow(r3Panel, -184, -80, -84, -66, { color: '#FFE45C', width: 4 });
  arrow(r3Panel, 184, -80, 84, -66, { color: '#FFE45C', width: 4 });

  const bkPpt = beaker(r3Panel, 126, 112, { level: 0.72, liquid: '#38BDF8', opacity: 0.35, marks: false }); tr(bkPpt, 0, -72);
  const pptLayer = E('rect', { x: -56, y: -38, width: 112, height: 18, rx: 6, fill: '#F8FAFC', stroke: '#CBD5E1', 'stroke-width': 2 }, r3Panel);
  T(r3Panel, 0, -142, 'INSOLUBLE SOLID (s)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Classic 3 precipitation equations
  E('rect', { x: -330, y: 12, width: 660, height: 124, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, r3Panel);
  T(r3Panel, 0, 44, 'BaCl₂(aq) + Na₂SO₄(aq) → **BaSO₄(s)** + 2NaCl(aq)   (white)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(r3Panel, 0, 80, 'AgNO₃(aq) + NaCl(aq) → **AgCl(s)** + NaNO₃(aq)   (white)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(r3Panel, 0, 116, 'Pb(NO₃)₂(aq) + 2KI(aq) → **PbI₂(s)** + 2KNO₃(aq)   (bright yellow!)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FACC15', font: FB });

  const r3Foot = chip(r3Panel, 'FILTER → WASH (DISTILLED WATER) → DRY (WARM OVEN)!', { size: 18.5, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(r3Foot, 0, 180);

  // 7. Hydrated vs Anhydrous CuSO4·5H2O Panel ('hydrate')
  const hydPanel = G(d.fg);
  E('rect', { x: -358, y: -215, width: 716, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#38BDF8', 'stroke-width': 4 }, hydPanel);
  T(hydPanel, 0, -170, 'WATER OF CRYSTALLISATION — HYDRATED vs ANHYDROUS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Blue Hydrated
  E('rect', { x: -326, y: -124, width: 256, height: 196, rx: 18, fill: 'rgba(2,132,199,0.36)', stroke: '#38BDF8', 'stroke-width': 3.5 }, hydPanel);
  T(hydPanel, -198, -82, 'HYDRATED', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(hydPanel, -198, -42, 'CuSO₄·5H₂O(s)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hydPanel, -198, 2, 'BLUE crystals', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(hydPanel, -198, 42, 'Also MgSO₄·7H₂O\nNa₂CO₃·10H₂O', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 20 });

  // Right: White Anhydrous
  E('rect', { x: 70, y: -124, width: 256, height: 196, rx: 18, fill: 'rgba(248,250,252,0.14)', stroke: '#E2E8F0', 'stroke-width': 3.5 }, hydPanel);
  T(hydPanel, 198, -82, 'ANHYDROUS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hydPanel, 198, -42, 'CuSO₄(s) + 5H₂O', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hydPanel, 198, 2, 'WHITE powder', { size: 20, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  T(hydPanel, 198, 42, 'No water in lattice', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Reversible arrows between them
  arrow(hydPanel, -56, -54, 56, -54, { color: '#FF8A3D', width: 4.5 });
  T(hydPanel, 0, -70, '+ HEAT (endo)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FF8A3D' });
  arrow(hydPanel, 56, 4, -56, 4, { color: '#38BDF8', width: 4.5 });
  T(hydPanel, 0, 32, '+ H₂O (exo!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const wTest = chip(hydPanel, 'TEST FOR WATER: White CuSO₄ → BLUE  ·  Blue CoCl₂ → PINK!', { size: 18, fill: '#0C4A6E', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' });
  tr(wTest, 0, 146);

  // 8. Worked Hydrate Mole Calculation ('calc')
  const calcSteps = sci11Steps(d.fg, 'FINDING x IN CuSO₄·xH₂O (2.50 g → 1.60 g)', [
    ['Water lost', '**2.50 g − 1.60 g = 0.90 g H₂O** driven off on heating'],
    ['Moles H₂O', '**0.90 ÷ 18 = 0.050 mol H₂O**'],
    ['Moles CuSO₄', '**1.60 ÷ 160 = 0.010 mol CuSO₄**'],
    ['Ratio x', '**0.050 ÷ 0.010 = 5 : 1**  →  **CuSO₄·5H₂O**!'],
  ], { w: 726, stroke: '#56D69B' });

  d.shot(0, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('route1') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('excess') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('route2') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rinse') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('route3') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('hydrate') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('calc') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(solSteps, at('solrules') + 0.05, end('solrules') + 0.2, 780, 378);
  d.pop(r1Panel, at('route1') + 0.05, end('route1') + 0.2, 780, 382);
  d.pop(exComp, at('excess') + 0.06, end('excess') + 0.2, 785, 375);
  d.pop(r2Panel, at('route2') + 0.05, end('route2') + 0.2, 780, 382);
  d.pop(rinseSteps, at('rinse') + 0.05, end('rinse') + 0.2, 780, 375);
  d.pop(r3Panel, at('route3') + 0.05, end('route3') + 0.2, 780, 382);
  d.pop(hydPanel, at('hydrate') + 0.05, end('hydrate') + 0.2, 780, 378);
  d.pop(calcSteps, at('calc') + 0.05, end('calc') + 0.3, 785, 378);

  return t => {
    d.upd(t);
    if (t >= at('solrules') && t <= end('solrules') + 0.3) {
      const f = clamp((t - at('solrules')) / Math.max(1, end('solrules') - at('solrules')));
      solSteps.step(1 + f * 4.2);
    }
    if (t >= at('route1') && t <= end('route1') + 0.3) {
      hwR1.upd(t);
      const dp = ((t - at('route1')) * 1.1) % 1;
      attr(fDrop, 'cy', -8 + dp * 26);
      op(fDrop, Math.sin(dp * Math.PI));
    }
    if (t >= at('route2') && t <= end('route2') + 0.3) {
      const pTit = P(t, at('route2') + 0.4, 3.2, linear);
      attr(burLiq, 'y', -90 + pTit * 52);
      attr(burLiq, 'height', 112 - pTit * 52);
      const dp = ((t - at('route2')) * 1.4) % 1;
      attr(tDrop, 'cy', 34 + dp * 52);
      op(tDrop, pTit < 0.95 ? Math.sin(dp * Math.PI) : 0);
      const snapped = t >= mid('route2', 0.55);
      fTit.set(0.45 + pTit * 0.14, snapped ? '#94A3B8' : '#EC4899');
      fTit.liquid.setAttribute('opacity', snapped ? '0.22' : '0.85');
      setText(fLbl, snapped ? 'EXACT ENDPOINT: COLOURLESS!' : 'HOT PINK IN ALKALI');
    }
    if (t >= at('rinse') && t <= end('rinse') + 0.3) {
      const f = clamp((t - at('rinse')) / Math.max(1, end('rinse') - at('rinse')));
      rinseSteps.step(1 + f * 3.2);
    }
    if (t >= at('route3') && t <= end('route3') + 0.3) {
      op(pptLayer, P(t, mid('route3', 0.2), 0.7, easeOut));
    }
    if (t >= at('calc') && t <= end('calc') + 0.35) {
      const f = clamp((t - at('calc')) / Math.max(1, end('calc') - at('calc')));
      calcSteps.step(1 + f * 4.2);
    }
  };
});
