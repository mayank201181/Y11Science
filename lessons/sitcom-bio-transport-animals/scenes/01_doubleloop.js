/* Scene 1: Double circulation & the 4-chamber heart.
   Showpieces: (A) Single (Fish) vs Double (Mammal) Figure-8 Circulatory Loop with animated red O2 & blue deoxygenated
   blood pulses highlighting Pulmonary Artery/Vein exceptions and Left Ventricle re-pressurisation,
   (B) Bespoke Viewer-Mirrored 4-Chamber Heart Cross-Section with 3x thick Left Ventricle wall, golden Septum,
   AV & Semilunar valves, animated 10-step blood route tracer, and pulsing Coronary Arteries,
   (C) Double Circulation & Heart Rules Summary Card. */
scene('doubleloop', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. SHOWPIECE 1A: Single (Fish) vs Double (Mammal) Figure-8 Circulatory Loop ('single'..'loops')
  const loopPanel = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, loopPanel);
  T(loopPanel, 0, -206, 'SINGLE (FISH)  vs  DOUBLE CIRCULATION (MAMMALS)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Fish Single Loop
  const gFish = G(loopPanel);
  E('rect', { x: -330, y: -176, width: 256, height: 362, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 2.8 }, gFish);
  T(gFish, -202, -144, 'FISH · SINGLE LOOP', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(gFish, -202, -120, 'Heart once per circuit', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Circular path: Heart bottom -> Gills top -> Body right -> Heart bottom
  E('ellipse', { cx: -202, cy: 14, rx: 84, ry: 92, fill: 'none', stroke: '#64748B', 'stroke-width': 8 }, gFish);
  E('path', { d: 'M-202,-78 A84,92 0 0 1 -118,14', fill: 'none', stroke: '#FB7185', 'stroke-width': 7 }, gFish);
  E('path', { d: 'M-118,14 A84,92 0 0 1 -202,106 A84,92 0 0 1 -286,14 A84,92 0 0 1 -202,-78', fill: 'none', stroke: '#60A5FA', 'stroke-width': 7 }, gFish);
  E('rect', { x: -246, y: -96, width: 88, height: 32, rx: 8, fill: '#0369A1', stroke: '#7DD3FC', 'stroke-width': 2 }, gFish);
  T(gFish, -202, -75, 'GILLS', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -248, y: 88, width: 92, height: 34, rx: 8, fill: '#7F1D1D', stroke: '#FB7185', 'stroke-width': 2 }, gFish);
  T(gFish, -202, 110, 'HEART', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -162, y: -4, width: 76, height: 34, rx: 8, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 2 }, gFish);
  T(gFish, -124, 18, 'BODY', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const fishDot = E('circle', { r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, gFish);
  T(gFish, -202, 148, 'Gill capillaries **drop pressure**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FECDD3', boldFill: '#FFE45C', font: FB });
  T(gFish, -202, 170, '→ sluggish flow to body!', { size: 14.5, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Mammal Figure-8 Double Loop
  const gMam = G(loopPanel);
  E('rect', { x: -58, y: -176, width: 388, height: 362, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#FB7185', 'stroke-width': 3 }, gMam);
  T(gMam, 136, -144, 'MAMMALS · DOUBLE LOOP (FIGURE-8)', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  // Lungs box (top), Heart box (centre), Body box (bottom)
  E('rect', { x: 64, y: -120, width: 144, height: 34, rx: 8, fill: '#0369A1', stroke: '#7DD3FC', 'stroke-width': 2.5 }, gMam);
  T(gMam, 136, -98, 'LUNGS (O₂ IN)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: 60, y: -22, width: 152, height: 58, rx: 12, fill: '#7F1D1D', stroke: '#FBBF24', 'stroke-width': 3 }, gMam);
  E('line', { x1: 136, y1: -22, x2: 136, y2: 36, stroke: '#FBBF24', 'stroke-width': 3 }, gMam);
  T(gMam, 98, 2, 'RIGHT', { size: 14, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(gMam, 98, 22, 'Deoxy', { size: 12.5, weight: 700, anchor: 'middle', fill: '#DBEAFE', font: FB });
  T(gMam, 174, 2, 'LEFT', { size: 14, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(gMam, 174, 22, 'Oxy!', { size: 12.5, weight: 700, anchor: 'middle', fill: '#FFE4E6', font: FB });
  const boostGlow = E('rect', { x: 138, y: -20, width: 72, height: 54, rx: 10, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5 }, gMam);

  E('rect', { x: 58, y: 100, width: 156, height: 34, rx: 8, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 2.5 }, gMam);
  T(gMam, 136, 122, 'BODY ORGANS', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Four main vessels forming Figure-8
  // Pulmonary artery: Right heart -> Lungs (BLUE, left side top)
  E('path', { d: 'M98,-22 C44,-34 44,-92 64,-103', fill: 'none', stroke: '#60A5FA', 'stroke-width': 6 }, gMam);
  // Pulmonary vein: Lungs -> Left heart (RED, right side top)
  E('path', { d: 'M208,-103 C228,-92 228,-34 174,-22', fill: 'none', stroke: '#FB7185', 'stroke-width': 6 }, gMam);
  // Aorta: Left heart -> Body (RED, right side bottom)
  E('path', { d: 'M174,36 C234,48 234,104 214,117', fill: 'none', stroke: '#FB7185', 'stroke-width': 7 }, gMam);
  // Vena cava: Body -> Right heart (BLUE, left side bottom)
  E('path', { d: 'M58,117 C38,104 38,48 98,36', fill: 'none', stroke: '#60A5FA', 'stroke-width': 6 }, gMam);

  // Vessel labels cleanly outside curves
  T(gMam, 2, -74, 'Pulmonary\nartery\n(Deoxy!)', { size: 12.5, weight: 800, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(gMam, 272, -74, 'Pulmonary\nvein\n(Oxy!)', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FDA4AF', font: FB });
  T(gMam, 274, 72, 'Aorta\n(High P!)', { size: 13, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(gMam, 2, 72, 'Vena\ncava', { size: 13, weight: 800, anchor: 'middle', fill: '#93C5FD', font: FB });

  // Animated blood beads racing Figure-8
  const mPulmA = E('circle', { r: 6.5, fill: '#93C5FD', stroke: '#FFFFFF', 'stroke-width': 1.5 }, gMam);
  const mPulmV = E('circle', { r: 6.5, fill: '#FB7185', stroke: '#FFFFFF', 'stroke-width': 1.5 }, gMam);
  const mAorta = E('circle', { r: 7, fill: '#FB7185', stroke: '#FFE45C', 'stroke-width': 2 }, gMam);
  const mVena = E('circle', { r: 6.5, fill: '#93C5FA', stroke: '#FFFFFF', 'stroke-width': 1.5 }, gMam);

  T(gMam, 136, 162, 'Left ventricle **re-pressurises** blood → **high systemic pressure**!', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  const loopFoot = T(loopPanel, 0, 218, '', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 2. SHOWPIECE 1B: Bespoke Viewer-Mirrored 4-Chamber Heart Cross-Section ('mirror'..'coronary')
  const heartPanel = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, heartPanel);
  T(heartPanel, 0, -208, 'THE 4-CHAMBER HEART  (VIEWER LEFT = HEART RIGHT!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Heart body centred at (-106, 18) so right side (x: 138..342) holds clean info callouts with generous clearance!
  const hx = -106, hy = 18;
  const gHeart = G(heartPanel); tr(gHeart, hx, hy);

  // Outer myocardium shell (asymmetrical: thicker on right side of diagram = LEFT ventricle!)
  E('path', { d: 'M-112,-84 C-136,12 -110,124 0,148 C118,128 148,14 116,-84 C88,-132 -88,-132 -112,-84 Z', fill: '#7F1D1D', stroke: '#FB7185', 'stroke-width': 4 }, gHeart);
  // Extra 3x THICK Left Ventricle muscle arc (diagram right = heart LEFT!)
  const lvThickWall = E('path', { d: 'M6,138 C98,120 132,36 112,-34 L82,-24 C96,26 74,92 6,110 Z', fill: '#BE123C', stroke: '#FFE45C', 'stroke-width': 3.5 }, gHeart);

  // Vena cava entering Right Atrium (top-left of diagram)
  E('path', { d: 'M-156,-66 L-82,-66 L-82,-42 L-156,-42 Z', fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 2.5 }, gHeart);
  T(gHeart, -158, -74, 'Vena cava', { size: 13.5, weight: 800, anchor: 'middle', fill: '#93C5FD', font: FB });

  // Pulmonary artery exiting Right Ventricle upward (blue!)
  E('path', { d: 'M-32,-96 L-32,-156 L-12,-156 L-12,-96 Z', fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 2.5 }, gHeart);
  T(gHeart, -108, -142, 'Pulmonary\nartery (Deoxy)', { size: 13, weight: 800, anchor: 'middle', fill: '#93C5FD', font: FB });

  // Pulmonary vein entering Left Atrium (top-right of diagram, red!)
  E('path', { d: 'M82,-66 L146,-66 L146,-42 L82,-42 Z', fill: '#DC2626', stroke: '#FDA4AF', 'stroke-width': 2.5 }, gHeart);
  T(gHeart, 154, -84, 'Pulmonary\nvein (Oxy)', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FDA4AF', font: FB });

  // Aorta arching out from Left Ventricle (red!)
  E('path', { d: 'M12,-96 L12,-156 L32,-156 L32,-96 Z', fill: '#DC2626', stroke: '#FDA4AF', 'stroke-width': 2.5 }, gHeart);
  T(gHeart, 96, -142, 'Aorta\n(to body)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FDA4AF', font: FB });

  // Four chambers
  // Right Atrium (viewer's left, top)
  E('ellipse', { cx: -56, cy: -52, rx: 42, ry: 34, fill: '#1E3A8A', stroke: '#93C5FD', 'stroke-width': 2.5 }, gHeart);
  T(gHeart, -56, -56, 'Right', { size: 14, weight: 800, anchor: 'middle', fill: '#DBEAFE' });
  T(gHeart, -56, -39, 'Atrium', { size: 13.5, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });

  // Right Ventricle (viewer's left, bottom, thin wall)
  E('ellipse', { cx: -54, cy: 48, rx: 42, ry: 50, fill: '#1E3A8A', stroke: '#93C5FD', 'stroke-width': 2.5 }, gHeart);
  T(gHeart, -54, 42, 'Right', { size: 14, weight: 800, anchor: 'middle', fill: '#DBEAFE' });
  T(gHeart, -54, 60, 'Ventricle', { size: 13.5, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });

  // Left Atrium (viewer's right, top)
  E('ellipse', { cx: 56, cy: -52, rx: 42, ry: 34, fill: '#991B1B', stroke: '#FDA4AF', 'stroke-width': 2.5 }, gHeart);
  T(gHeart, 56, -56, 'Left', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE4E6' });
  T(gHeart, 56, -39, 'Atrium', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  // Left Ventricle (viewer's right, bottom, THICK wall)
  E('ellipse', { cx: 48, cy: 48, rx: 36, ry: 48, fill: '#991B1B', stroke: '#FFE45C', 'stroke-width': 4 }, gHeart);
  T(gHeart, 48, 42, 'Left', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE4E6' });
  T(gHeart, 48, 60, 'Ventricle', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  // Muscular Septum divider
  const septumEl = E('rect', { x: -7, y: -96, width: 14, height: 222, rx: 6, fill: '#F59E0B', stroke: '#FEF08A', 'stroke-width': 2 }, gHeart);
  T(gHeart, 0, 174, 'SEPTUM (prevents mixing)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // AV Valves (Tricuspid right / Bicuspid left) + Semilunar indicators
  E('path', { d: 'M-78,-12 L-56,0 L-34,-12', fill: 'none', stroke: '#C4B5FD', 'stroke-width': 4, 'stroke-linecap': 'round' }, gHeart);
  E('path', { d: 'M32,-12 L52,0 L72,-12', fill: 'none', stroke: '#C4B5FD', 'stroke-width': 4, 'stroke-linecap': 'round' }, gHeart);
  T(gHeart, -156, 4, 'Tricuspid\n(R AV)', { size: 12, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });
  T(gHeart, 162, 6, 'Bicuspid\n(L AV)', { size: 12, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });
  // Semilunar valve markers at bases of pulmonary artery & aorta
  E('path', { d: 'M-32,22 L-32,-156 L-12,-156 L-12,40 Z', fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 2.5 }, gHeart);
  E('line', { x1: -31, y1: 16, x2: -13, y2: 16, stroke: '#56D69B', 'stroke-width': 4.5 }, gHeart);
  E('path', { d: 'M12,40 L12,-156 L32,-156 L32,22 Z', fill: '#DC2626', stroke: '#FDA4AF', 'stroke-width': 2.5 }, gHeart);
  E('line', { x1: 13, y1: 16, x2: 31, y2: 16, stroke: '#56D69B', 'stroke-width': 4.5 }, gHeart);

  // Branching Coronary Arteries wrapping heart surface (lit during 'coronary')
  const gCoron = G(gHeart);
  E('path', { d: 'M32,-100 C20,-42 12,18 -24,62 M20,-40 C48,-6 62,36 44,90 M16,6 L-12,24', fill: 'none', stroke: '#FACC15', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, gCoron);
  E('path', { d: 'M32,-100 C20,-42 12,18 -24,62 M20,-40 C48,-6 62,36 44,90', fill: 'none', stroke: '#EF4444', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, gCoron);

  // Route tracer bead
  const routeBead = E('circle', { r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, gHeart);
  const routeWaypoints = [
    [-142, -54], [-56, -52], [-56, -4], [-54, 48], [-22, 16], [-22, -148],
    [138, -54], [56, -52], [52, -4], [48, 48], [22, 16], [22, -148],
  ];

  // Right-side dynamic callout stack (x: 138..340)
  const sideCard = (y, h, title, body, col) => {
    const cg = G(heartPanel);
    E('rect', { x: 138, y, width: 202, height: h, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.8 }, cg);
    T(cg, 239, y + 24, title, { size: 15, weight: 800, anchor: 'middle', fill: col });
    const lines = sci11Wrap(body, 14, 180, FB, 700);
    lines.forEach((ln, k) => T(cg, 150, y + 48 + k * 20, ln, { size: 13.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return cg;
  };
  const scMirror = sideCard(-166, 114, 'MIRROR RULE', 'Viewer LEFT = **Heart RIGHT** (deoxy).\nUpper = **atria**; lower = **ventricles**.', '#93C5FD');
  const scWall = sideCard(-40, 126, '3× THICK LEFT WALL', '**Same stroke volume!**\nLeft ~**120 mmHg** (body) vs Right ~**25 mmHg** (lungs).', '#FFE45C');
  const scCor = sideCard(98, 96, 'CORONARY ARTERIES', 'Branch off **aorta** → feed heart muscle **O₂ & glucose**!', '#56D69B');

  const heartFoot = T(heartPanel, 0, 224, '', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 3. Summary Compare Card ('summary')
  const sumCard = sci11Compare(d.fg,
    { title: 'PULMONARY LOOP', col: SCI11.sky, body: '• **Right** ventricle → **pulmonary artery** (deoxy!)\n• **Lungs** pick up O₂, lose CO₂\n• **Pulmonary vein** (oxy!) → **Left** atrium\n• Short distance, **~25 mmHg**' },
    { title: 'SYSTEMIC LOOP', col: SCI11.rose, body: '• **Left** ventricle (**3× thick wall**) → **aorta**\n• High pressure **~120 mmHg** to whole body\n• **Vena cava** → **Right** atrium\n• **Septum** stops blood mixing!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('loops') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('mirror') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('route') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('leftwall') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('coronary') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('summary') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(loopPanel, at('single') + 0.05, end('loops') + 0.2, 780, 385);
  d.pop(heartPanel, at('mirror') + 0.05, end('coronary') + 0.2, 780, 385);
  d.pop(sumCard, at('summary') + 0.06, end('summary') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('single') && t <= end('loops') + 0.3) {
      const sDouble = t >= at('loops') - 0.05;
      op(gFish, sDouble ? 0.45 : 1);
      op(gMam, sDouble ? 1 : 0.4);
      // Fish slow circular orbit
      const fa = (t * 0.85) % TAU;
      attr(fishDot, 'cx', -202 + Math.cos(fa) * 84);
      attr(fishDot, 'cy', 14 + Math.sin(fa) * 92);
      // Mammal Figure-8 pulses
      const p1 = (t * 0.6) % 1, p2 = (t * 0.6 + 0.5) % 1;
      attr(mPulmA, 'cx', lerp(98, 64, p1) - Math.sin(p1 * Math.PI) * 32);
      attr(mPulmA, 'cy', lerp(-22, -103, p1));
      attr(mPulmV, 'cx', lerp(208, 174, p2) + Math.sin(p2 * Math.PI) * 32);
      attr(mPulmV, 'cy', lerp(-103, -22, p2));
      attr(mAorta, 'cx', lerp(174, 214, p1) + Math.sin(p1 * Math.PI) * 36);
      attr(mAorta, 'cy', lerp(36, 117, p1));
      attr(mVena, 'cx', lerp(58, 98, p2) - Math.sin(p2 * Math.PI) * 36);
      attr(mVena, 'cy', lerp(117, 36, p2));
      op(boostGlow, sDouble ? (0.35 + 0.65 * wave(t, 0.9)) : 0);
      setText(loopFoot, sDouble
        ? 'Double loop: Heart TWICE per circuit · High systemic pressure + zero blood mixing!'
        : 'Single loop (fish): pressure drops in gill capillaries before reaching the body');
    }
    if (t >= at('mirror') && t <= end('coronary') + 0.3) {
      const sMir = t < at('route') - 0.05;
      const sRte = t >= at('route') - 0.05 && t < at('leftwall') - 0.05;
      const sWal = t >= at('leftwall') - 0.05 && t < at('coronary') - 0.05;
      const sCor = t >= at('coronary') - 0.05;
      op(scMirror, sMir ? 1 : 0.45);
      op(scWall, sWal ? 1 : 0.45);
      op(scCor, sCor ? 1 : 0.45);
      op(lvThickWall, sWal ? (0.7 + 0.3 * wave(t, 0.8)) : 0.95);
      op(septumEl, sMir ? (0.65 + 0.35 * wave(t, 0.9)) : 0.9);
      op(gCoron, sCor ? (0.6 + 0.4 * wave(t, 0.7)) : 0.22);
      op(routeBead, sRte ? 1 : 0);
      if (sRte) {
        const u = clamp((t - at('route')) / Math.max(1, end('route') - at('route')));
        const seg = u * (routeWaypoints.length - 1);
        const idx = Math.min(routeWaypoints.length - 2, Math.floor(seg));
        const frac = seg - idx;
        attr(routeBead, 'cx', lerp(routeWaypoints[idx][0], routeWaypoints[idx + 1][0], frac));
        attr(routeBead, 'cy', lerp(routeWaypoints[idx][1], routeWaypoints[idx + 1][1], frac));
        attr(routeBead, 'fill', idx < 6 ? '#93C5FD' : '#FB7185');
      }
      if (sMir) setText(heartFoot, 'Atria = upper receiving · Ventricles = lower pumping · Septum prevents mixing');
      else if (sRte) setText(heartFoot, 'Vena cava → RA → Tricuspid → RV → PA → Lungs → PV → LA → Bicuspid → LV → Aorta');
      else if (sWal) setText(heartFoot, 'L = Long journey, Large force: thicker muscle for higher pressure, NOT larger volume!');
      else setText(heartFoot, 'Coronary arteries branch off the aorta to feed myocardium with O₂ & glucose');
    }
  };
});
