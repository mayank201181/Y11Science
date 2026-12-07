/* Scene 5: Gas tests & instrumental analysis.
   SHOWPIECE: 5-Gas Test Rapid Deck (H2 squeaky pop, O2 glowing splint relights, CO2 milky limewater,
   Cl2 damp blue litmus bleached white, NH3 damp red litmus blue) -> Cambridge SO2 & Water Vapour
   Bonus Card -> Instrumental Analysis 4-Advantage Dashboard + Trade-Off Banner. */
scene('gases', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. SHOWPIECE: 5-Gas Test Rapid Deck ('h2o2', 'co2gas', 'cl2nh3')
  const deck = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, deck);
  T(deck, 0, -198, 'FIVE CORE GAS TESTS: STATE BOTH TEST & OBSERVATION!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const GASES = [
    { x: -276, gas: 'H₂',  col: '#FB923C', test: 'LIT splint', res: 'SQUEAKY POP!', sub: '2H₂ + O₂ → 2H₂O' },
    { x: -138, gas: 'O₂',  col: '#FACC15', test: 'GLOWING splint', res: 'RELIGHTS!', sub: 'Sustains flame' },
    { x: 0,    gas: 'CO₂', col: '#38BDF8', test: 'Limewater', res: 'TURNS MILKY', sub: 'CaCO₃ (clears ex.)' },
    { x: 138,  gas: 'Cl₂', col: '#A3E635', test: 'Damp blue litmus', res: 'BLEACHES WHITE', sub: 'Red → white (HClO)' },
    { x: 276,  gas: 'NH₃', col: '#60A5FA', test: 'Damp red litmus', res: 'TURNS BLUE', sub: 'Alkaline gas!' },
  ];

  const gasCards = GASES.map((g, i) => {
    const cg = G(deck); tr(cg, g.x, 12);
    E('rect', { x: -65, y: -176, width: 130, height: 376, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: g.col, 'stroke-width': 3 }, cg);
    // Top gas formula pill
    E('rect', { x: -46, y: -162, width: 92, height: 42, rx: 12, fill: g.col }, cg);
    T(cg, 0, -133, g.gas, { size: 24, weight: 800, anchor: 'middle', fill: '#0C1826' });

    // Custom mini lab icon in centre of each card (y = -102 .. +38)
    let anim = null;
    if (i === 0) {
      // H2: Tube + lit splint + POP burst
      testTube(cg, 38, 108, { level: 0.15, liquid: 'rgba(255,255,255,0.08)' });
      E('line', { x1: 24, y1: -86, x2: 0, y2: -56, stroke: '#D97706', 'stroke-width': 5, 'stroke-linecap': 'round' }, cg);
      const popStar = spark(cg, 18, { color: '#FB923C', seed: 1 }); tr(popStar, 0, -60);
      anim = popStar;
    } else if (i === 1) {
      // O2: Tube + glowing splint relighting!
      testTube(cg, 38, 108, { level: 0.15, liquid: 'rgba(255,255,255,0.08)' });
      E('line', { x1: 22, y1: -88, x2: 0, y2: -48, stroke: '#D97706', 'stroke-width': 5, 'stroke-linecap': 'round' }, cg);
      const relightG = G(cg); tr(relightG, 0, -48);
      E('path', { d: 'M0,0 C-14,-14 -12,-38 0,-52 C12,-38 14,-14 0,0 Z', fill: '#FACC15', stroke: '#FEF08A', 'stroke-width': 2 }, relightG);
      anim = relightG;
    } else if (i === 2) {
      // CO2: Limewater tube turning milky white
      testTube(cg, 42, 108, { level: 0.65, liquid: 'rgba(186,230,253,0.3)' });
      const milky = E('rect', { x: -19, y: -14, width: 38, height: 66, rx: 16, fill: '#F8FAFC', opacity: 0.85 }, cg);
      const bb = bubbles(cg, -12, -16, 24, 58, { n: 5, r: 3.5, color: '#CBD5E1', speed: 0.6 });
      anim = { milky, bb };
    } else if (i === 3) {
      // Cl2: Damp blue litmus strip bleaching white!
      E('rect', { x: -20, y: -88, width: 40, height: 112, rx: 5, fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 2 }, cg);
      const bleach = E('rect', { x: -20, y: -34, width: 40, height: 58, rx: 4, fill: '#F8FAFC', stroke: '#E2E8F0', 'stroke-width': 2 }, cg);
      T(cg, 0, 44, 'DAMP!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#A3E635' });
      anim = bleach;
    } else {
      // NH3: Damp red litmus strip turning blue!
      E('rect', { x: -20, y: -88, width: 40, height: 112, rx: 5, fill: '#EF4444', stroke: '#FECACA', 'stroke-width': 2 }, cg);
      const toBlue = E('rect', { x: -20, y: -34, width: 40, height: 58, rx: 4, fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 2 }, cg);
      T(cg, 0, 44, 'DAMP!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#60A5FA' });
      anim = toBlue;
    }

    // Bottom text stack inside each card
    T(cg, 0, 82, g.test, { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(cg, 0, 114, g.res, { size: 12, weight: 800, anchor: 'middle', fill: g.col });
    T(cg, 0, 146, g.sub, { size: 11.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { cg, anim, i };
  });

  // 2. Cambridge SO2 & Water Vapour Bonus Card ('so2h2o')
  const bonusComp = sci11Compare(d.fg,
    { title: 'SO₂ (CAMBRIDGE EXT.)', col: '#C084FC', body: 'Hold damp acidified **potassium manganate(VII)** paper in gas.\n\n**PURPLE → COLOURLESS!**\n(SO₂ is a reducing agent.)' },
    { title: 'WATER VAPOUR TEST', col: '#38BDF8', body: 'Anhydrous **CuSO₄**: **white → blue**.\n\nDry **CoCl₂ paper**: **blue → pink**.\n(Confirms water presence!)' },
    { w: 716 });

  // 3. Instrumental Methods 4-Advantage Dashboard + Trade-Off ('instpro', 'instcon')
  const instPanel = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, instPanel);
  T(instPanel, 0, -200, 'INSTRUMENTAL ANALYSIS (MASS SPEC & SPECTROSCOPY)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const PROS = [
    [-168, -110, '1. MORE SENSITIVE', 'Detects tiny trace amounts', '#56D69B'],
    [168,  -110, '2. MORE ACCURATE',  'Electronic — no eye colour error', '#FFE45C'],
    [-168, 2,    '3. FASTER',         'Analyses many samples rapidly', '#FB7185'],
    [168,  2,    '4. TINY SAMPLE',    'Ideal for forensics & medicine', '#C084FC'],
  ];
  const proEls = PROS.map(([cx, cy, t1, t2, col]) => {
    const pg = G(instPanel);
    E('rect', { x: cx - 156, y: cy - 46, width: 312, height: 92, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, pg);
    T(pg, cx, cy - 8, t1, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(pg, cx, cy + 22, t2, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return pg;
  });

  // Example machines strip
  const exBar = chip(instPanel, 'Mass Spec (isotopes & Mr)  ·  Atomic Emission (electronic flame test)', { size: 16.5, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', sw: 2.5, color: '#E0F2FE' });
  tr(exBar, 0, 88);

  // Bottom Trade-Off box (lights up on instcon)
  const conBox = G(instPanel);
  E('rect', { x: -324, y: 124, width: 648, height: 94, rx: 14, fill: 'rgba(127,29,29,0.34)', stroke: '#EF4444', 'stroke-width': 3 }, conBox);
  T(conBox, 0, 156, 'THE TRADE-OFF (WHY TEST TUBES STAY IN SCHOOL LABS):', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(conBox, 0, 186, 'Instruments are EXPENSIVE, large, and need TRAINED OPERATORS!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(conBox, 0, 208, 'Wet chemical tests remain cheap, portable, and fast for routine checks.', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('co2gas') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('cl2nh3') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('so2h2o') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('instpro') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('instcon') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'neutral' } } });

  d.pop(deck, at('h2o2') + 0.05, end('cl2nh3') + 0.25, 780, 382);
  d.pop(bonusComp, at('so2h2o') + 0.06, end('so2h2o') + 0.2, 780, 380);
  d.pop(instPanel, at('instpro') + 0.05, end('instcon') + 0.3, 780, 382);

  return t => {
    d.upd(t);
    if (t >= at('h2o2') - 0.05 && t <= end('cl2nh3') + 0.35) {
      const in12 = t < at('co2gas');
      const in3 = t >= at('co2gas') && t < at('cl2nh3');
      const in45 = t >= at('cl2nh3');
      op(gasCards[0].cg, in12 ? 1 : 0.48);
      op(gasCards[1].cg, in12 ? P(t, mid('h2o2', 0.42), 0.4, pop) : 0.48);
      op(gasCards[2].cg, in3 ? 1 : (t >= at('co2gas') ? 0.48 : 0.24));
      op(gasCards[3].cg, in45 ? 1 : 0.24);
      op(gasCards[4].cg, in45 ? P(t, mid('cl2nh3', 0.48), 0.4, pop) : 0.24);

      gasCards[0].anim.upd(t);
      const flSc = 0.88 + 0.16 * wave(t, 0.7);
      tr(gasCards[1].anim, 0, -48, flSc);
      gasCards[2].anim.bb.upd(t);
      op(gasCards[2].anim.milky, in3 ? P(t, mid('co2gas', 0.2), 1.0, easeOut) * 0.88 : (t >= at('co2gas') ? 0.88 : 0));
      op(gasCards[3].anim, in45 ? P(t, mid('cl2nh3', 0.18), 0.9, easeOut) : 0);
      op(gasCards[4].anim, in45 ? P(t, mid('cl2nh3', 0.62), 0.9, easeOut) : 0);
    }

    if (t >= at('instpro') - 0.05 && t <= end('instcon') + 0.35) {
      const inCon = t >= at('instcon') - 0.05;
      proEls.forEach((pg, i) => {
        op(pg, inCon ? 0.52 : P(t, mid('instpro', 0.12 + i * 0.17), 0.4, pop));
      });
      op(conBox, inCon ? P(t, at('instcon') + 0.1, 0.45, pop) : 0.22);
    }
  };
});
