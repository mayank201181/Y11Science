/* Scene 5: Diffraction, prism dispersion & lenses.
   1 & 2. Bespoke Animated Ripple-Tank Diffraction Gap (wide gap slight edge curl vs narrow gap ≈ λ
          strong semicircular curved wavefronts, same λ!).
   3. Sound vs Light diffraction compare card (1 m doorway & radio over hills vs light & TV).
   4. Bespoke Animated Triangular Glass Prism Dispersion (white beam -> ROYGBIV spectrum; Violet
      refracts MOST, Red LEAST).
   5. Bespoke Animated Converging (Convex) Lens 3-Ray Diagram (parallel -> F, centre straight,
      F -> parallel; P = 1 / f in dioptres).
   6. Real vs Virtual Converging Lens Images compare card (camera/eye, projector vs magnifying glass).
   7. Magnification ratio steps (M = 15 / 30 = 0.5, image height = 1.0 cm, NO unit). */
scene('spread', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1 & 2. Bespoke Ripple-Tank Diffraction Gap (diff + gap)
  const gDiff = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gDiff);
  T(gDiff, 0, -182, 'RIPPLE-TANK DIFFRACTION · GAP WIDTH vs WAVELENGTH λ', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Tank viewport (clipped)
  const dfClipId = 'dfclip32';
  const dfCp = E('clipPath', { id: dfClipId }, defs());
  E('rect', { x: -325, y: -152, width: 650, height: 248, rx: 14 }, dfCp);
  E('rect', { x: -325, y: -152, width: 650, height: 248, rx: 14, fill: '#0A192F', stroke: '#38BDF8', 'stroke-width': 2.5 }, gDiff);
  const dfInner = G(gDiff, { 'clip-path': `url(#${dfClipId})` });

  // Incoming plane wavefronts (x = -320 to -30, spacing 44 px = λ)
  const inFronts = [];
  for (let i = 0; i < 8; i++) {
    inFronts.push(E('line', { x1: -300, y1: -140, x2: -300, y2: 86, stroke: '#38BDF8', 'stroke-width': 4 }, dfInner));
  }
  // Adjustable barrier walls at x = -28
  const barTop = E('rect', { x: -34, y: -152, width: 12, height: 98, fill: '#94A3B8' }, dfInner);
  const barBot = E('rect', { x: -34, y: 2, width: 12, height: 98, fill: '#94A3B8' }, dfInner);
  // Diffracted outgoing curved wavefronts (semicircles or wide-gap arcs centred at (-22, -28))
  const outFronts = [];
  for (let i = 0; i < 8; i++) {
    outFronts.push(E('path', { d: '', fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, dfInner));
  }
  T(dfInner, -185, -124, 'Plane wavefronts (λ)', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const gapBadge = chip(dfInner, 'GAP ≈ λ → MAX SPREADING!', { size: 17, w: 264, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFE45C' });
  tr(gapBadge, 165, -122);

  T(gDiff, 0, 134, '**Wavelength λ stays UNCHANGED!**   ·   Gap ≈ λ = maximum semicircular curve', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(gDiff, 0, 174, 'More diffraction: **narrower gap** and/or **longer wavelength** (lower f)!', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Sound vs Light Diffraction Compare Card (door)
  const cDoor = sci11Compare(d.fg,
    { title: 'SOUND & RADIO (Long λ)', col: SCI11.emerald,
      body: '• Speech sound **λ ≈ 1 m** ≈ doorway width!\n• Strongly diffracts round open doors\n• Long **radio waves** bend over hills' },
    { title: 'LIGHT & TV (Tiny λ)', col: SCI11.sky,
      body: '• Visible light **λ ≈ 5 × 10⁻⁷ m** (tiny!)\n• Doorway is millions of × wider → **straight lines**\n• Short **TV waves** diffract poorly over hills' },
    { w: 730 });

  // 4. Bespoke Triangular Glass Prism Dispersion (disp)
  const gDisp = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gDisp);
  T(gDisp, 0, -182, 'PRISM DISPERSION (EDEXCEL 3.17) · VIOLET BENDS MOST!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Equilateral glass prism shifted slightly left (centre x = -65) so right labels have generous margin
  E('polygon', { points: '-65,-128 -190,92 60,92', fill: 'rgba(148,163,184,0.20)', stroke: '#CBD5E1', 'stroke-width': 4 }, gDisp);
  T(gDisp, -65, 120, 'Glass Prism', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });

  // Incoming white beam (-325, 44) -> left face (-133, -8)
  const wBeam = E('line', { x1: -325, y1: 44, x2: -133, y2: -8, stroke: '#FFFFFF', 'stroke-width': 7, 'stroke-linecap': 'round' }, gDisp);
  T(gDisp, -252, 4, 'White Light', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 7 ROYGBIV rays refracting inside prism and fanning out right face to screen at x = 192
  const ROY = [
    ['Red', '#EF4444', -14, -46],
    ['Orange', '#F97316', -6, -18],
    ['Yellow', '#EAB308', 2, 10],
    ['Green', '#22C55E', 10, 38],
    ['Blue', '#3B82F6', 18, 66],
    ['Indigo', '#6366F1', 26, 94],
    ['Violet', '#A855F7', 34, 122],
  ];
  const royLines = ROY.map(([name, col, yFace, yOut]) => {
    const xFace = -65 + (yFace - (-128)) / 1.76;
    const inSeg = E('line', { x1: -133, y1: -8, x2: xFace, y2: yFace, stroke: col, 'stroke-width': 3.2, opacity: 0.9 }, gDisp);
    const outSeg = E('line', { x1: xFace, y1: yFace, x2: 192, y2: yOut, stroke: col, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, gDisp);
    return { inSeg, outSeg, name, col, yOut };
  });
  // Right screen bar + Red/Violet callouts cleanly inside 355 border
  E('rect', { x: 192, y: -62, width: 10, height: 202, rx: 4, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2 }, gDisp);
  T(gDisp, 212, -40, 'RED (least)', { size: 16, weight: 800, fill: '#FCA5A5' });
  T(gDisp, 212, 42, 'ROYGBIV', { size: 16, weight: 800, fill: '#CBD5E1' });
  T(gDisp, 212, 126, 'VIOLET (most!)', { size: 16, weight: 800, fill: '#D8B4FE' });

  T(gDisp, 0, 178, 'Shorter λ (**violet**) travels slower in glass (higher **n**) → refracts **MOST**!', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 5. Bespoke Converging Lens 3-Ray Diagram (lens)
  const gLens = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gLens);
  T(gLens, 0, -182, 'EXTENSION: CONVERGING LENS · 3 STANDARD RAYS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Principal axis at y = 0
  E('line', { x1: -325, y1: 0, x2: 325, y2: 0, stroke: '#64748B', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, gLens);
  // Convex lens at x = 0 (vertical double-arrow + subtle lens shape)
  E('path', { d: 'M0,-128 Q26,0 0,128 Q-26,0 0,-128 Z', fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3.5 }, gLens);
  E('line', { x1: 0, y1: -132, x2: 0, y2: 132, stroke: '#38BDF8', 'stroke-width': 3 }, gLens);
  // F at ±110, 2F at ±220 (labels placed above axis so zero collision with rays below)
  [[-220, '2F', -14], [-110, 'F', -14], [110, 'F', 26], [220, '2F', -14]].forEach(([fx, lbl, ly]) => {
    E('circle', { cx: fx, cy: 0, r: 5, fill: '#FFE45C' }, gLens);
    T(gLens, fx, ly, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });
  // Object at u = 275 (beyond 2F! x = -275, height = 75 -> top at (-275, -75))
  // Exact thin-lens image position: 1/v = 1/f - 1/u = 1/110 - 1/275 = (5 - 2)/550 = 3/550 -> v = 183.33!
  // Magnification = -v/u = -183.33/275 = -2/3 -> image height = 75 * (2/3) = 50 -> image tip at (+183.3, +50)!
  // Let's verify ALL THREE RAYS meet at (+183.33, +50):
  // Ray 1 (parallel): (-275,-75) -> (0,-75) -> through (110,0): slope = 75/110; at x=183.33, y = -75 + 75*(183.33/110) = -75 + 125 = +50! EXACT!
  // Ray 2 (centre): (-275,-75) -> (0,0) -> at x=183.33, y = 75*(183.33/275) = +50! EXACT!
  // Ray 3 (through F left at -110,0): (-275,-75) through (-110,0): slope = 75/165 = 5/11; at x=0, y = 0 + 110*(5/11) = +50 -> parallel to (+183.33, +50)! EXACT!
  E('line', { x1: -275, y1: 0, x2: -275, y2: -75, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, gLens);
  E('polygon', { points: '-275,-86 -285,-66 -265,-66', fill: '#56D69B' }, gLens);
  T(gLens, -275, -96, 'Object', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const lRay1a = arrow(gLens, -275, -75, 0, -75, { color: '#F06A8A', width: 3.5, head: 11 });
  const lRay1b = arrow(gLens, 0, -75, 220, 75, { color: '#F06A8A', width: 3.5, head: 11 });
  const lRay2 = arrow(gLens, -275, -75, 220, 60, { color: '#A78BFA', width: 3.5, head: 11 });
  const lRay3a = arrow(gLens, -275, -75, 0, 50, { color: '#38BDF8', width: 3.5, head: 11 });
  const lRay3b = arrow(gLens, 0, 50, 230, 50, { color: '#38BDF8', width: 3.5, head: 11 });

  const realImg = G(gLens);
  E('line', { x1: 183.3, y1: 0, x2: 183.3, y2: 50, stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round' }, realImg);
  E('polygon', { points: '183.3,62 173.3,42 193.3,42', fill: '#FFE45C' }, realImg);
  T(realImg, 183.3, 86, 'Real, inverted\nimage', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 20 });

  T(gLens, 0, 146, '1. Parallel → **F**   ·   2. **Optical centre** → straight   ·   3. **F** → parallel', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gLens, 0, 180, 'Shorter focal length **f** = stronger lens power **P = 1 ÷ f** (**dioptres, D**)!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // 6. Real vs Virtual Lens Images Compare Card (img)
  const cImg = sci11Compare(d.fg,
    { title: 'OBJECT BEYOND F (Real)', col: SCI11.emerald,
      body: '• Forms **real, inverted** image on opposite side (hits a screen!)\n• **Beyond 2F:** diminished (**camera / eye**)\n• **F to 2F:** magnified (**projector**)' },
    { title: 'OBJECT INSIDE F (Virtual)', col: SCI11.rose,
      body: '• Forms **virtual, upright, magnified** image on SAME side\n• Cannot hit a screen: **magnifying glass**\n• Also corrects **long sight (hyperopia)**' },
    { w: 730 });

  // 7. Magnification Steps (mag)
  const sMag = sci11Steps(d.fg, 'MAGNIFICATION FORMULA & WORKED EXAMPLE', [
    ['FORMULA', 'M = image height ÷ object height (NO unit!)'],
    ['OR RATIO', 'M = image distance ÷ object distance'],
    ['WORKED', 'Object **2.0 cm** at **30 cm**, image at **15 cm**'],
    ['ANSWER', 'M = 15 ÷ 30 = **0.5** → height = **1.0 cm**'],
  ], { w: 730, stroke: SCI11.gold });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('gap') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('door') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('disp') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('lens') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('img') - 0.05, { conf: 'cell', cast: { cell: { x: 235, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('mag') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(gDiff, at('diff') + 0.05, end('gap') + 0.2, 780, 385);
  d.pop(cDoor, at('door') + 0.06, end('door') + 0.2, 780, 385);
  d.pop(gDisp, at('disp') + 0.05, end('disp') + 0.2, 780, 385);
  d.pop(gLens, at('lens') + 0.05, end('lens') + 0.2, 780, 385);
  d.pop(cImg, at('img') + 0.06, end('img') + 0.2, 785, 385);
  d.pop(sMag, at('mag') + 0.05, end('mag') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('diff') && t <= end('gap') + 0.3) {
      const lam = 44;
      const shift = ((t - at('diff')) * 48) % lam;
      inFronts.forEach((ln, i) => {
        const x = -335 + i * lam + shift;
        attr(ln, 'x1', x); attr(ln, 'x2', x);
        op(ln, x < -34 ? 1 : 0);
      });
      // Wide gap during first half of gap line, narrow gap ≈ λ during diff & second half of gap
      const inGap = t >= at('gap');
      const wide = inGap && t < mid('gap', 0.45);
      const halfGap = wide ? 56 : 22;
      attr(barTop, 'height', 124 - halfGap);
      attr(barBot, 'y', -28 + halfGap);
      attr(barBot, 'height', 124 - halfGap);
      setText(gapBadge.label, wide ? 'WIDE GAP → Slight edge curl' : 'GAP ≈ λ → MAX SPREADING!');
      outFronts.forEach((pEl, i) => {
        const r = i * lam + shift;
        if (r < 8) { op(pEl, 0); return; }
        op(pEl, clamp((340 - r) / 80));
        if (wide) {
          // Flat middle of height 2*halfGap with small curved edges
          const cr = Math.min(r, 32);
          attr(pEl, 'd', `M${(-22 + r - cr).toFixed(1)},${(-28 - halfGap - cr * 0.45).toFixed(1)} Q${(-22 + r).toFixed(1)},${(-28 - halfGap).toFixed(1)} ${(-22 + r).toFixed(1)},${(-28 - halfGap + 18).toFixed(1)} L${(-22 + r).toFixed(1)},${(-28 + halfGap - 18).toFixed(1)} Q${(-22 + r).toFixed(1)},${(-28 + halfGap).toFixed(1)} ${(-22 + r - cr).toFixed(1)},${(-28 + halfGap + cr * 0.45).toFixed(1)}`);
        } else {
          // Full semicircular spreading centred at (-22, -28)
          attr(pEl, 'd', `M-22,${(-28 - r).toFixed(1)} A${r.toFixed(1)},${r.toFixed(1)} 0 0,1 -22,${(-28 + r).toFixed(1)}`);
        }
      });
    }
    if (t >= at('disp') && t <= end('disp') + 0.3) {
      const pBeam = P(t, at('disp') + 0.08, 0.45, easeOut);
      op(wBeam, pBeam);
      royLines.forEach(({ inSeg, outSeg }, i) => {
        const p = P(t, at('disp') + 0.35 + i * 0.1, 0.4, easeOut);
        op(inSeg, p); op(outSeg, p);
      });
    }
    if (t >= at('lens') && t <= end('lens') + 0.3) {
      lRay1a.set(P(t, at('lens') + 0.15, 0.45, easeOut));
      lRay1b.set(P(t, mid('lens', 0.18), 0.45, easeOut));
      lRay2.set(P(t, mid('lens', 0.30), 0.50, easeOut));
      lRay3a.set(P(t, mid('lens', 0.44), 0.45, easeOut));
      lRay3b.set(P(t, mid('lens', 0.54), 0.45, easeOut));
      op(realImg, P(t, mid('lens', 0.60), 0.35, pop));
    }
    if (t >= at('mag') && t <= end('mag') + 0.3) {
      const f = clamp((t - at('mag')) / Math.max(0.1, end('mag') - at('mag')));
      sMag.step(1 + f * 3.6);
    }
  };
});
