/* Scene 2: The eye, iris reflex & accommodation.
   Showpiece 1: Labelled Human Eye Cross-Section + Retina rods/cones/fovea/blind spot.
   Showpiece 2: Animated Bright vs Dim Antagonistic Iris Reflex twin-ring panel.
   Showpiece 3: Animated Eye Accommodation Near-vs-Far Lens Flex (C-C-S-L) + "LIGAMENTS NEVER CONTRACT!". */
scene('eye', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('joule');

  // 1. Bespoke Human Eye Cross-Section (covers 'parts' and 'retina')
  const eyePanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, eyePanel);
  const eyeTitle = T(eyePanel, 0, -190, 'HUMAN EYE — KEY STRUCTURES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Eyeball layers: Sclera (white), Choroid (dark purple-red), Retina (emerald)
  E('circle', { cx: -10, cy: -6, r: 126, fill: '#1E293B', stroke: '#E2E8F0', 'stroke-width': 7 }, eyePanel);
  E('circle', { cx: -10, cy: -6, r: 118, fill: 'none', stroke: '#7C2D12', 'stroke-width': 6 }, eyePanel);
  E('path', { d: 'M-52,-120 A112,112 0 1 1 -52,108', fill: 'none', stroke: '#56D69B', 'stroke-width': 5 }, eyePanel);
  // Cornea bulge at front (left) + thin conjunctiva
  E('path', { d: 'M-126,-62 Q-170,-6 -126,50', fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 6 }, eyePanel);
  E('path', { d: 'M-130,-68 Q-178,-6 -130,56', fill: 'none', stroke: '#BAE6FD', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, eyePanel);
  // Iris flaps & pupil gap
  E('rect', { x: -120, y: -64, width: 14, height: 42, rx: 6, fill: '#A78BFA' }, eyePanel);
  E('rect', { x: -120, y: 10, width: 14, height: 42, rx: 6, fill: '#A78BFA' }, eyePanel);
  // Lens + ciliary/suspensory hints
  E('ellipse', { cx: -86, cy: -6, rx: 16, ry: 44, fill: 'rgba(255,228,92,0.34)', stroke: '#FFE45C', 'stroke-width': 3.5 }, eyePanel);
  E('line', { x1: -86, y1: -50, x2: -86, y2: -94, stroke: '#CBD5E1', 'stroke-width': 2.5 }, eyePanel);
  E('line', { x1: -86, y1: 38, x2: -86, y2: 82, stroke: '#CBD5E1', 'stroke-width': 2.5 }, eyePanel);
  // Fovea yellow pit & optic nerve exit (blind spot)
  E('circle', { cx: 102, cy: -6, r: 9, fill: '#FFE45C' }, eyePanel);
  E('path', { d: 'M98,28 L166,42 L162,62 L90,46 Z', fill: 'rgba(251,113,133,0.35)', stroke: '#FB7185', 'stroke-width': 3.5 }, eyePanel);
  E('circle', { cx: 95, cy: 38, r: 7, fill: '#0F172A', stroke: '#FF6B6B', 'stroke-width': 2.5 }, eyePanel);
  // Labels for 'parts'
  const lParts = G(eyePanel);
  labelLine(lParts, -182, -124, -148, -32, 'Cornea (~70%)', { size: 16.5, fill: '#38BDF8', line: '#38BDF8', anchor: 'end' });
  labelLine(lParts, -182, -68, -152, -52, 'Conjunctiva', { size: 16.5, fill: '#BAE6FD', line: '#BAE6FD', anchor: 'end' });
  labelLine(lParts, -182, 20, -114, 24, 'Iris & Pupil', { size: 16.5, fill: '#C4B5FD', line: '#A78BFA', anchor: 'end' });
  labelLine(lParts, -182, 86, -86, 30, 'Lens (focuses)', { size: 16.5, fill: '#FFE45C', line: '#FFE45C', anchor: 'end' });
  labelLine(lParts, 148, -112, 34, -122, 'Sclera (tough white)', { size: 16.5, fill: '#E2E8F0', line: '#E2E8F0', anchor: 'start' });
  labelLine(lParts, 148, -62, 68, -94, 'Choroid (dark, blood)', { size: 16.5, fill: '#FDA4AF', line: '#FB7185', anchor: 'start' });
  // Labels for 'retina'
  const lRet = G(eyePanel);
  labelLine(lRet, 144, -98, 74, -76, 'Retina (rods & cones)', { size: 16.5, fill: '#56D69B', line: '#56D69B', anchor: 'start' });
  labelLine(lRet, 144, -22, 104, -6, 'Fovea (packed cones)', { size: 16.5, fill: '#FFE45C', line: '#FFE45C', anchor: 'start' });
  labelLine(lRet, 144, 44, 158, 52, 'Optic nerve → brain', { size: 16.5, fill: '#FB7185', line: '#FB7185', anchor: 'start' });
  labelLine(lRet, 144, 102, 95, 38, 'Blind spot (0 receptors)', { size: 16.5, fill: '#FF6B6B', line: '#FF6B6B', anchor: 'start' });
  const eyeFoot = T(eyePanel, 0, 188, '', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. SHOWPIECE 2: Animated Bright vs Dim Antagonistic Iris Reflex
  const irisPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, irisPanel);
  T(irisPanel, 0, -190, 'PUPIL REFLEX — ANTAGONISTIC IRIS MUSCLES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const drawIrisBox = (cx, title, col, isBright) => {
    const g = G(irisPanel); tr(g, cx, -12);
    E('rect', { x: -158, y: -150, width: 316, height: 300, rx: 18, fill: 'rgba(255,255,255,0.04)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -118, title, { size: 21, weight: 800, anchor: 'middle', fill: col });
    // Outer iris disc
    E('circle', { cx: 0, cy: -16, r: 74, fill: ball('#8B5CF6', '#4C1D95'), stroke: '#E2E8F0', 'stroke-width': 4 }, g);
    // Radial spoke lines
    for (let i = 0; i < 12; i++) {
      const a = i * TAU / 12;
      E('line', { x1: Math.cos(a) * 20, y1: -16 + Math.sin(a) * 20, x2: Math.cos(a) * 70, y2: -16 + Math.sin(a) * 70,
        stroke: isBright ? 'rgba(255,255,255,0.22)' : '#FFE45C', 'stroke-width': isBright ? 2 : 3.5 }, g);
    }
    // Circular ring highlight
    E('circle', { cx: 0, cy: -16, r: 46, fill: 'none', stroke: isBright ? '#FFE45C' : 'rgba(255,255,255,0.22)', 'stroke-width': isBright ? 4.5 : 2, 'stroke-dasharray': '10 6' }, g);
    const pup = E('circle', { cx: 0, cy: -16, r: isBright ? 18 : 48, fill: '#020617', stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    T(g, 0, 86, isBright ? 'Circular: CONTRACT' : 'Circular: RELAX', { size: 18, weight: 800, anchor: 'middle', fill: isBright ? '#56D69B' : '#CBD5E1' });
    T(g, 0, 112, isBright ? 'Radial: RELAX' : 'Radial: CONTRACT', { size: 18, weight: 800, anchor: 'middle', fill: isBright ? '#CBD5E1' : '#56D69B' });
    T(g, 0, 138, isBright ? 'Pupil CONSTRICTS' : 'Pupil DILATES', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return pup;
  };
  const pupBright = drawIrisBox(-168, 'BRIGHT LIGHT', '#FFE45C', true);
  const pupDim = drawIrisBox(168, 'DIM LIGHT', '#38BDF8', false);
  T(irisPanel, 0, 186, 'Muscles can ONLY pull (never push) → circular & radial work antagonistically!', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. SHOWPIECE 3: Animated Eye Accommodation Near vs Far Lens Flex (covers 'accom' and 'far')
  const accPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, accPanel);
  const accTitle = T(accPanel, 0, -190, 'ACCOMMODATION — NEAR OBJECT (C-C-S-L)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Object dot on far left & retina arc on right
  const objDot = E('circle', { cx: -270, cy: -18, r: 12, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, accPanel);
  const objLbl = T(accPanel, -245, -88, 'Near (diverging)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Eyeball back wall (retina)
  E('path', { d: 'M210,-122 Q265,-18 210,86', fill: 'none', stroke: '#56D69B', 'stroke-width': 7, 'stroke-linecap': 'round' }, accPanel);
  T(accPanel, 282, -14, 'Retina', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Ciliary muscles (top and bottom blocks moving inward when contracted)
  const cilTop = E('rect', { x: -30, y: -130, width: 60, height: 26, rx: 10, fill: '#FB7185', stroke: '#FFFFFF', 'stroke-width': 2.5 }, accPanel);
  const cilBot = E('rect', { x: -30, y: 68, width: 60, height: 26, rx: 10, fill: '#FB7185', stroke: '#FFFFFF', 'stroke-width': 2.5 }, accPanel);
  T(accPanel, 44, -112, 'Ciliary muscle', { size: 16, weight: 800, anchor: 'start', fill: '#FB7185' });
  // Suspensory ligaments (wavy when slack, taut straight when far)
  const ligTop = E('path', { d: '', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3.5 }, accPanel);
  const ligBot = E('path', { d: '', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3.5 }, accPanel);
  T(accPanel, 44, 86, 'Suspensory\nligaments', { size: 15.5, weight: 800, anchor: 'start', fill: '#E2E8F0', lh: 18 });
  // Elastic Lens (morphs between fat rx=34 and thin rx=14)
  const lensEl = E('ellipse', { cx: 0, cy: -18, rx: 34, ry: 56, fill: 'rgba(56,189,248,0.34)', stroke: '#38BDF8', 'stroke-width': 4.5 }, accPanel);
  // Light rays (from object -> lens -> focus point on retina at x=236, y=-18)
  const rayTop = E('path', { d: '', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5 }, accPanel);
  const rayBot = E('path', { d: '', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5 }, accPanel);
  E('circle', { cx: 236, cy: -18, r: 7, fill: '#FFE45C' }, accPanel);
  // Bottom summary bar
  const accBar = E('rect', { x: -326, y: 118, width: 652, height: 84, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, accPanel);
  const accLine1 = T(accPanel, 0, 152, '', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const accLine2 = T(accPanel, 0, 184, '', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  const ligStamp = sci11Stamp(accPanel, 'LIGAMENTS NEVER CONTRACT!', '#EF4444');
  tr(ligStamp, -10, -18, 0.62);

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('retina') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('iris') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('accom') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('far') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(eyePanel, at('parts') + 0.05, end('retina') + 0.2, 780, 385);
  d.pop(irisPanel, at('iris') + 0.05, end('iris') + 0.2, 780, 385);
  d.pop(accPanel, at('accom') + 0.05, end('far') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('parts') && t <= end('retina') + 0.3) {
      const onRet = t >= at('retina') - 0.05;
      op(lParts, onRet ? 0.12 : 1);
      op(lRet, onRet ? 1 : 0);
      setText(eyeTitle, onRet ? 'RETINA — RODS, CONES, FOVEA & BLIND SPOT' : 'HUMAN EYE — KEY STRUCTURES');
      setText(eyeFoot, onRet
        ? 'Rods = dim light (B&W) · Cones = bright colour (packed at fovea) · Blind spot = 0 receptors'
        : 'Cornea does ~70% refraction · Lens fine-tunes · Choroid absorbs stray light');
    }
    if (t >= at('iris') && t <= end('iris') + 0.3) {
      const w = wave(t, 2.4);
      attr(pupBright, 'r', lerp(16, 23, w));
      attr(pupDim, 'r', lerp(44, 51, 1 - w));
    }
    if (t >= at('accom') && t <= end('far') + 0.3) {
      const isFar = P(t, at('far'), 0.7, ease);
      setText(accTitle, isFar > 0.5 ? 'ACCOMMODATION — DISTANT OBJECT (FLIP C-C-S-L)' : 'ACCOMMODATION — NEAR OBJECT (C-C-S-L)');
      setText(objLbl, isFar > 0.5 ? 'Distant (parallel rays)' : 'Near (diverging)');
      attr(objDot, 'cx', lerp(-245, -315, isFar));
      op(objDot, 1 - isFar);
      // Ciliary muscles move closer (near) vs wider apart (far)
      const cOff = lerp(14, -14, isFar);
      attr(cilTop, 'y', -132 + cOff);
      attr(cilBot, 'y', 70 - cOff);
      // Lens rx: fat (34) for near -> thin (14) for far; ry: 52 -> 64
      const rx = lerp(34, 14, isFar), ry = lerp(50, 64, isFar);
      attr(lensEl, 'rx', rx); attr(lensEl, 'ry', ry);
      // Suspensory ligaments: wavy slack (near) vs taut straight (far)
      const amp = lerp(12, 0, isFar);
      const ty0 = -106 + cOff, ty1 = -18 - ry;
      const by0 = 70 - cOff, by1 = -18 + ry;
      attr(ligTop, 'd', `M0,${ty0.toFixed(1)} Q${amp.toFixed(1)},${((ty0 + ty1) / 2).toFixed(1)} 0,${ty1.toFixed(1)}`);
      attr(ligBot, 'd', `M0,${by0.toFixed(1)} Q${(-amp).toFixed(1)},${((by0 + by1) / 2).toFixed(1)} 0,${by1.toFixed(1)}`);
      // Rays: diverging from (-245,-18) for near -> nearly parallel from (-315,-64/+28) for far
      const sx = lerp(-245, -315, isFar);
      const syT = lerp(-18, -58, isFar), syB = lerp(-18, 22, isFar);
      attr(rayTop, 'd', `M${sx.toFixed(1)},${syT.toFixed(1)} L0,-56 L236,-18`);
      attr(rayBot, 'd', `M${sx.toFixed(1)},${syB.toFixed(1)} L0,20 L236,-18`);
      setText(accLine1, isFar > 0.5
        ? 'FAR: Ciliary RELAX → Ligaments TAUT → Lens THIN / FLAT'
        : 'CLOSE: Ciliary CONTRACT → Ligaments SLACKEN → Lens FAT / CONVEX');
      setText(accLine2, isFar > 0.5
        ? 'Parallel rays need LESS refraction → sharp image on retina'
        : 'Diverging rays need MORE refraction → sharp image on retina');
      const showSt = t >= mid('far', 0.62);
      op(ligStamp, showSt ? 1 : 0);
      if (showSt) ligStamp.set(P(t, mid('far', 0.62), 0.35, linear));
    }
  };
});
