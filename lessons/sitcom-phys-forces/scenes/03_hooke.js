/* Scene 3: Hooke's law & spring graphs. Bespoke animated Hooke's Law Spring Practical & Ruler
   (eye-level pointer avoiding parallax error, 12 cm -> 18 cm -> x = 6 cm = 0.06 m -> k = 50 N/m),
   Live-drawing Force-Extension Graph (straight line gradient = k -> Limit of Proportionality dot ->
   curved beyond -> Elastic Limit -> Permanent Deformation), and shaded Area = ½kx² Elastic Potential Energy. */
scene('hooke', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // Helper: build zigzag coil path from y0 to y1 at x0
  function springPath(x0, y0, y1, coils, amp) {
    let p = `M${x0},${y0} L${x0},${(y0 + 12).toFixed(1)}`;
    const sy = y0 + 12, ey = y1 - 12, step = (ey - sy) / coils;
    for (let i = 0; i < coils; i++) {
      const ya = sy + (i + 0.25) * step, yb = sy + (i + 0.75) * step;
      p += ` L${(x0 - amp).toFixed(1)},${ya.toFixed(1)} L${(x0 + amp).toFixed(1)},${yb.toFixed(1)}`;
    }
    p += ` L${x0},${ey.toFixed(1)} L${x0},${y1.toFixed(1)}`;
    return p;
  }

  // 1. Hooke's Law equation card
  const cLaw = sci11Card(d.fg,
    "**HOOKE'S LAW:  F = k x**\n• **Extension x** (m) is directly proportional to **Force F** (N), up to the **limit of proportionality**.\n• **k** = **spring constant** (**N/m**, beyond 4PH1) — stiffer spring = larger **k**!",
    { w: 720, size: 26, tab: "HOOKE'S LAW", tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 1: Animated Spring + Ruler + Eye-level Pointer (shared by prac & trap)
  const gPrac = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gPrac);
  T(gPrac, 0, -184, "HOOKE'S LAW PRACTICAL: EXTENSION = NEW − ORIGINAL", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Clamp bar + ruler on left
  E('rect', { x: -315, y: -144, width: 155, height: 14, rx: 4, fill: '#94A3B8' }, gPrac);
  E('rect', { x: -165, y: -144, width: 32, height: 320, rx: 4, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 2.5 }, gPrac);
  for (let cm = 0; cm <= 20; cm += 2) {
    const ry = -130 + cm * 14.5;
    E('line', { x1: -165, y1: ry, x2: cm % 6 === 0 ? -144 : -154, y2: ry, stroke: '#1E293B', 'stroke-width': 2 }, gPrac);
    if (cm === 0 || cm === 12 || cm === 18) {
      T(gPrac, -124, ry + 5, `${cm} cm`, { size: 15, weight: 800, fill: cm === 12 ? '#38BDF8' : (cm === 18 ? '#56D69B' : '#CBD5E1') });
    }
  }
  const sprLine = E('path', { d: springPath(-236, -130, 44, 11, 20), fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, gPrac);
  const massBox = G(gPrac);
  E('rect', { x: -24, y: 0, width: 48, height: 44, rx: 6, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2.5 }, massBox);
  T(massBox, 0, 29, '3 N', { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Horizontal eye-level pointer line
  const ptrLine = E('line', { x1: -236, y1: 44, x2: -135, y2: 44, stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, gPrac);
  const eyeLbl = chip(gPrac, 'EYE LEVEL · NO PARALLAX', { size: 15, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#FFFFFF' });
  tr(eyeLbl, -236, 194);
  // Highlight bracket from 12 cm (y = 44) to 18 cm (y = 131)
  const extBracket = G(gPrac);
  E('path', { d: 'M-72,44 L-58,44 L-58,131 L-72,131', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5 }, extBracket);
  T(extBracket, -48, 93, 'x = 6 cm!', { size: 18, weight: 800, fill: '#FFE45C' });

  // Right panels inside gPrac: prac steps vs trap calculation
  const pracCard = sci11Card(gPrac,
    '**REQUIRED PRACTICAL:**\n1. Measure **original length** first\n2. Read pointer at **eye level** (avoids **parallax error**)\n3. Add **1 N** slotted weights\n4. **x = new − original**',
    { w: 350, size: 21, stroke: SCI11.accent, boldFill: '#FFE45C' });
  tr(pracCard, 165, 6);

  const trapCard = sci11Card(gPrac,
    '**TOTAL-LENGTH TRAP!**\n• Original = 12 cm · New = 18 cm\n• ✗ NEVER divide 3 ÷ 18!\n• **x = 18 − 12 = 6 cm = 0.06 m**\n• **k = 3 ÷ 0.06 = 50 N/m** (0.5 N/cm)',
    { w: 350, size: 20, stroke: SCI11.gold, boldFill: '#56D69B' });
  tr(trapCard, 165, 6);

  // 3. SHOWPIECE 2: Live-drawing Force-Extension Graph
  const gGraph = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gGraph);
  T(gGraph, 0, -184, 'FORCE–EXTENSION GRAPH (GRADIENT = k)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes (origin at -280, 125)
  E('line', { x1: -280, y1: 125, x2: 50, y2: 125, stroke: '#CBD5E1', 'stroke-width': 3.5 }, gGraph);
  E('line', { x1: -280, y1: 125, x2: -280, y2: -135, stroke: '#CBD5E1', 'stroke-width': 3.5 }, gGraph);
  T(gGraph, -115, 162, 'Extension x (m)', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const yLblG = T(gGraph, -274, -144, 'Force F (N)', { size: 18, weight: 800, anchor: 'start', fill: '#CBD5E1' });
  // Linear straight section: (-280,125) to (-105,-50)
  const linSeg = E('path', { d: 'M-280,125 L-105,-50', fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, gGraph);
  // Gradient rise/run triangle
  const gradTri = E('path', { d: 'M-220,65 L-145,65 L-145,-10', fill: 'none', stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, gGraph);
  const gradTxt = T(gGraph, -142, 92, 'gradient = k', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Curved beyond limit: (-105,-50) -> (35,-108)
  const curSeg = E('path', { d: 'M-105,-50 Q-40,-100 35,-104', fill: 'none', stroke: '#F59E0B', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, gGraph);
  // Limit of proportionality dot
  const limDot = G(gGraph);
  E('circle', { cx: -105, cy: -50, r: 9, fill: '#FB7185', stroke: '#FFFFFF', 'stroke-width': 2.5 }, limDot);
  E('line', { x1: -105, y1: -50, x2: -105, y2: 125, stroke: '#FB7185', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, limDot);
  T(limDot, -105, -72, 'Limit of proportionality', { size: 17, weight: 800, anchor: 'middle', fill: '#FB7185' });
  // Worked calculation card on right
  const calcBox = sci11Card(gGraph,
    '**CONVERT cm → m!**\n• x = 4 cm = **0.04 m**\n• Force F = **6 N**\n• **k = F ÷ x**\n  = 6 ÷ 0.04\n  = **150 N/m**',
    { w: 266, size: 21, stroke: SCI11.gold, boldFill: '#FFE45C' });
  tr(calcBox, 202, 2);
  T(gGraph, 0, 200, 'Straight line through **origin** confirms Hooke\'s law (**F ∝ x**)!', { size: 20, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });

  // 4. Limit of Proportionality vs Elastic Limit
  const gLim = G(d.fg);
  const cmpLim = sci11Compare(gLim,
    { title: 'LIMIT OF PROPORTIONALITY', col: SCI11.gold, body: '• Straight line **ends** and graph **curves**\n• Hooke\'s law (**F = kx**) no longer holds' },
    { title: 'ELASTIC LIMIT', col: SCI11.bad, body: '• Slightly **further** along curve\n• Below: **elastic** (returns)\n• Past it: **permanent deformation**!' },
    { w: 720 });
  tr(cmpLim, 0, -10);
  T(gLim, 0, 178, 'Exam tip: do NOT merge these two points — elastic limit is slightly beyond!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Shaded Area = Elastic Potential Energy = ½kx²
  const gEpe = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gEpe);
  T(gEpe, 0, -174, 'F–x AREA = ELASTIC POTENTIAL ENERGY (beyond 4PH1)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -275, y1: 108, x2: 18, y2: 108, stroke: '#CBD5E1', 'stroke-width': 3.5 }, gEpe);
  E('line', { x1: -275, y1: 108, x2: -275, y2: -118, stroke: '#CBD5E1', 'stroke-width': 3.5 }, gEpe);
  const areaTri = E('polygon', { points: '-275,108 -30,108 -30,-88', fill: 'rgba(245,183,49,0.34)', stroke: '#FFE45C', 'stroke-width': 3 }, gEpe);
  E('line', { x1: -275, y1: 108, x2: -30, y2: -88, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, gEpe);
  T(gEpe, -110, 56, 'AREA =\n½ × x × F', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 26 });
  T(gEpe, -152, 138, 'Extension x', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(gEpe, -310, -10, 'F', { size: 22, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const epeChip = sci11Card(gEpe, '**E = ½ k x²**\n• Area of triangle = ½ × base × height\n• Substitute **F = kx** → **½ k x²** (joules, **J**)', { w: 295, size: 22, stroke: SCI11.emerald, boldFill: '#56D69B' });
  tr(epeChip, 190, 4);

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('prac') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('trap') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('graph') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('limits') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'deadpan' } } })
    .shot(at('epe') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(cLaw, at('law') + 0.05, end('law') + 0.2, 780, 380);
  d.pop(gPrac, at('prac') + 0.05, end('trap') + 0.2, 780, 385);
  d.pop(gGraph, at('graph') + 0.05, end('graph') + 0.2, 780, 385);
  d.pop(gLim, at('limits') + 0.05, end('limits') + 0.2, 780, 385);
  d.pop(gEpe, at('epe') + 0.05, end('epe') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('prac') && t <= end('trap') + 0.3) {
      const inTrap = t >= at('trap') - 0.05;
      const stretchP = inTrap ? 1 : P(t, mid('prac', 0.35), 1.4, easeOut);
      const yEnd = lerp(44, 131, stretchP); // 12 cm -> 18 cm
      attr(sprLine, 'd', springPath(-236, -130, yEnd, 11, 20));
      tr(massBox, -236, yEnd);
      attr(ptrLine, 'y1', yEnd); attr(ptrLine, 'y2', yEnd);
      op(pracCard, inTrap ? 0 : 1);
      op(trapCard, inTrap ? 1 : 0);
      op(extBracket, inTrap ? 1 : stretchP * 0.4);
    }
    if (t >= at('graph') && t <= end('graph') + 0.3) {
      const pLin = P(t, at('graph') + 0.15, 1.0, easeOut);
      const pCur = P(t, mid('graph', 0.55), 0.9, easeOut);
      attr(linSeg, 'stroke-dashoffset', (1 - pLin).toFixed(4));
      attr(curSeg, 'stroke-dashoffset', (1 - pCur).toFixed(4));
      op(limDot, P(t, mid('graph', 0.38), 0.3, pop));
      op(gradTri, pLin > 0.75 ? 1 : 0);
      op(gradTxt, pLin > 0.75 ? 1 : 0);
    }
    if (t >= at('epe') && t <= end('epe') + 0.3) {
      op(areaTri, P(t, at('epe') + 0.2, 0.8, easeOut));
    }
  };
});
