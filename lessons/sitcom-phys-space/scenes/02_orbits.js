/* Scene 2: Orbits, gravity & v = 2πr ÷ T.
   1. Showpiece: Animated Centripetal Orbit & Radius-from-Centre Diagram (tangential velocity v,
      inward gravity F, straight-line tangent, plus Earth radius + altitude = true orbital radius r
      from CENTRE + v = 2πr ÷ T banner!).
   2. Larger radius r -> weaker gravity (F ∝ 1/r²) -> slower v & longer T (Earth vs Mars).
   3. Moon worked example steps (r = 3.84×10⁸ m, T = 27.3 d = 2.36×10⁶ s -> v = 1020 m/s).
   4. Animated Low Earth Orbit (~90 min) vs Geostationary Orbit (42,300 km from centre, 24 h, fixed dish).
   5. Geostationary & Earth orbital speed worked calculation steps. */
scene('orbits', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule');

  // 1. SHOWPIECE: Centripetal Orbit & Radius-from-Centre Diagram (centripetal + formula)
  const gOrb = G(d.fg);
  E('rect', { x: -358, y: -228, width: 716, height: 456, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gOrb);
  T(gOrb, 0, -186, 'GRAVITY = CENTRIPETAL FORCE  &  v = 2πr ÷ T', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left orbit stage
  E('rect', { x: -334, y: -158, width: 390, height: 298, rx: 14, fill: '#061121', stroke: '#38BDF8', 'stroke-width': 2.5 }, gOrb);
  const CX = -139, CY = -10, ORB_R = 110;
  // Orbit path
  E('circle', { cx: CX, cy: CY, r: ORB_R, fill: 'none', stroke: '#475569', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, gOrb);
  // Central planet (Earth) with glowing core marker
  E('circle', { cx: CX, cy: CY, r: 44, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 2 }, gOrb);
  E('circle', { cx: CX, cy: CY, r: 5, fill: '#FFE45C' }, gOrb);
  T(gOrb, CX, CY + 24, 'CENTRE', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Dynamic orbiting satellite + tangential velocity v + inward gravity F + radius r brace
  const radLine = E('line', { x1: CX, y1: CY, x2: CX, y2: CY - ORB_R, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, gOrb);
  const altSeg = E('line', { x1: CX, y1: CY - 44, x2: CX, y2: CY - ORB_R, stroke: '#FF6B6B', 'stroke-width': 4, opacity: 0 }, gOrb);
  const velArrow = E('line', { x1: CX, y1: CY - ORB_R, x2: CX + 72, y2: CY - ORB_R, stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, gOrb);
  const velHead = E('polygon', { points: '0,0 -13,-7 -13,7', fill: '#56D69B' }, gOrb);
  const gravArrow = E('line', { x1: CX, y1: CY - ORB_R, x2: CX, y2: CY - 54, stroke: '#F06A8A', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, gOrb);
  const gravHead = E('polygon', { points: '0,0 -13,-7 -13,7', fill: '#F06A8A' }, gOrb);
  const satOrb = E('circle', { cx: CX, cy: CY - ORB_R, r: 10, fill: ball('#F8FAFC', '#94A3B8'), stroke: '#FFE45C', 'stroke-width': 2.5 }, gOrb);
  const lblV = T(gOrb, CX + 78, CY - ORB_R + 6, 'v', { size: 20, weight: 800, fill: '#56D69B' });
  const lblF = T(gOrb, CX + 14, CY - 68, 'F (gravity)', { size: 15, weight: 800, fill: '#F06A8A' });

  // Right explanation panel inside gOrb
  E('rect', { x: 72, y: -158, width: 262, height: 298, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#F5B731', 'stroke-width': 2.5 }, gOrb);
  const eqBox = chip(gOrb, 'v = 2 π r ÷ T', { size: 25, w: 230, h: 52, fill: '#0C4A6E', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(eqBox, 203, -114);
  T(gOrb, 203, -54, '• **v** = speed (**m/s**)\n• **r** = radius from **CENTRE** (m)\n• **T** = period (**seconds**)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 26 });
  const trapBox = G(gOrb);
  E('rect', { x: 88, y: 36, width: 230, height: 88, rx: 12, fill: '#7F1D1D', stroke: '#FCA5A5', 'stroke-width': 2.5 }, trapBox);
  T(trapBox, 203, 64, 'RADIUS TRAP!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trapBox, 203, 90, 'r = R_planet + altitude\nNEVER altitude alone!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });

  T(gOrb, 0, 178, 'Always convert **km → m** and **hours / days → seconds** BEFORE substituting!', { size: 19, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. Qualitative Radius vs Speed/Period Compare (Earth vs Mars)
  const cRad = sci11Compare(d.fg,
    { title: 'INNER ORBIT (EARTH)', body: '• Radius: **1.50 × 10¹¹ m**\n• Stronger Sun gravity (**F ∝ 1 ÷ r²**)\n• Faster speed: **~30 km/s**\n• Shorter period: **1.00 Earth year**', col: '#38BDF8' },
    { title: 'OUTER ORBIT (MARS)', body: '• Radius: **~1.5× Earth’s orbit**\n• Weaker gravity → less centripetal pull\n• Slower speed: **~24 km/s**\n• Longer period: **1.88 Earth years**', col: '#FB7185' },
    { w: 720 });

  // 3. Moon Worked Example Steps
  const sMoon = sci11Steps(d.fg, 'WORKED EXAMPLE 1 · MOON AROUND EARTH', [
    ['GIVEN', 'r = **3.84 × 10⁸ m** · T = **27.3 days**'],
    ['CONVERT T', 'T = 27.3 × 24 × 3600 = **2.36 × 10⁶ s**'],
    ['SUBSTITUTE', 'v = (2π × 3.84 × 10⁸) ÷ (2.36 × 10⁶)'],
    ['ANSWER', 'v = **1020 m/s**  (≈ **1.0 km/s**) ✓'],
  ], { w: 725, stroke: SCI11.sky });

  // 4. Bespoke Animated LEO vs Geostationary Satellite Diagram
  const gGeo = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gGeo);
  T(gGeo, 0, -180, 'LOW EARTH ORBIT (LEO)  vs  GEOSTATIONARY ORBIT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -330, y: -152, width: 356, height: 312, rx: 14, fill: '#061121', stroke: '#334155', 'stroke-width': 2.5 }, gGeo);
  const GX = -152, GY = -6;
  // Geostationary outer ring & LEO inner ring
  E('circle', { cx: GX, cy: GY, r: 120, fill: 'none', stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, gGeo);
  E('circle', { cx: GX, cy: GY, r: 62, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, gGeo);
  // Earth rotating slowly with a ground dish marker!
  E('circle', { cx: GX, cy: GY, r: 40, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 2 }, gGeo);
  const dishDot = E('circle', { cx: GX + 40, cy: GY, r: 6, fill: '#FFE45C' }, gGeo);
  const geoBeam = E('line', { x1: GX + 40, y1: GY, x2: GX + 120, y2: GY, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, gGeo);
  const geoSat = E('rect', { x: -10, y: -6, width: 20, height: 12, rx: 3, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, gGeo);
  const leoSat = E('circle', { cx: GX, cy: GY - 62, r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, gGeo);
  T(gGeo, GX, 144, 'Dish stays locked on Geostationary sat!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right spec cards inside gGeo
  E('rect', { x: 44, y: -152, width: 286, height: 142, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gGeo);
  T(gGeo, 187, -120, 'LOW EARTH ORBIT (LEO)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gGeo, 187, -86, '• Altitude: **~300–500 km**\n• Fast speed · Period **~90 min**\n• Imaging & polar scanning', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });

  E('rect', { x: 44, y: 12, width: 286, height: 148, rx: 14, fill: 'rgba(86,214,155,0.1)', stroke: '#56D69B', 'stroke-width': 2.5 }, gGeo);
  T(gGeo, 187, 44, 'GEOSTATIONARY (EQUATOR)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gGeo, 187, 76, '• Altitude ~36,000 km →\n  **r = 42,300 km (4.23 × 10⁷ m)**\n• Period **= 24 h** → fixed dish!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 23 });
  T(gGeo, 0, 194, 'Always add **Earth radius (~6,300 km)** to altitude to get **r from centre**!', { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 5. Geostationary & Earth Speed Check Steps
  const sGeoCalc = sci11Steps(d.fg, 'WORKED EXAMPLE 2 · GEOSTATIONARY & EARTH', [
    ['GEO T', '24 h × 3600 = **8.64 × 10⁴ s** (r = 4.23×10⁷ m)'],
    ['GEO v', '2π(4.23×10⁷) ÷ 8.64×10⁴ = **3.08 × 10³ m/s**'],
    ['EARTH T', '365.25 d × 24 × 3600 = **3.156 × 10⁷ s**'],
    ['EARTH v', '2π(1.50×10¹¹) ÷ 3.156×10⁷ = **3.0 × 10⁴ m/s**'],
  ], { w: 735, stroke: SCI11.gold });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('formula') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('radius') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('moon') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('geo') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('geocalc') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(gOrb, at('centripetal') + 0.05, end('formula') + 0.25, 780, 385);
  d.pop(cRad, at('radius') + 0.06, end('radius') + 0.2, 780, 380);
  d.pop(sMoon, at('moon') + 0.05, end('moon') + 0.2, 780, 385);
  d.pop(gGeo, at('geo') + 0.05, end('geo') + 0.2, 780, 385);
  d.pop(sGeoCalc, at('geocalc') + 0.05, end('geocalc') + 0.2, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('centripetal') && t <= end('formula') + 0.3) {
      const a = -Math.PI / 2 + (t - at('centripetal')) * 0.72;
      const sx = CX + Math.cos(a) * ORB_R, sy = CY + Math.sin(a) * ORB_R;
      attr(satOrb, 'cx', sx); attr(satOrb, 'cy', sy);
      attr(radLine, 'x2', sx); attr(radLine, 'y2', sy);
      // Tangential velocity (perpendicular to radius, clockwise)
      const tx = -Math.sin(a), ty = Math.cos(a);
      const vx = sx + tx * 64, vy = sy + ty * 64;
      attr(velArrow, 'x1', sx); attr(velArrow, 'y1', sy);
      attr(velArrow, 'x2', vx); attr(velArrow, 'y2', vy);
      tr(velHead, vx, vy, 1, Math.atan2(ty, tx) * 180 / Math.PI);
      attr(lblV, 'x', vx + tx * 14); attr(lblV, 'y', vy + ty * 14 + 6);
      // Inward centripetal gravity force
      const ix = -Math.cos(a), iy = -Math.sin(a);
      const fx = sx + ix * 54, fy = sy + iy * 54;
      attr(gravArrow, 'x1', sx); attr(gravArrow, 'y1', sy);
      attr(gravArrow, 'x2', fx); attr(gravArrow, 'y2', fy);
      tr(gravHead, fx, fy, 1, Math.atan2(iy, ix) * 180 / Math.PI);
      attr(lblF, 'x', (sx + fx) / 2 + 10); attr(lblF, 'y', (sy + fy) / 2);
      // Highlight radius trap during formula
      const fForm = P(t, at('formula'), 0.4, pop);
      op(trapBox, 0.25 + 0.75 * fForm);
      op(altSeg, 0);
    }
    if (t >= at('moon') && t <= end('moon') + 0.3) {
      const f = clamp((t - at('moon')) / Math.max(0.1, end('moon') - at('moon')));
      sMoon.step(1 + f * 3.6);
    }
    if (t >= at('geo') && t <= end('geo') + 0.3) {
      // Earth & Geostationary rotate at EXACT same angular speed -> beam stays locked!
      const ga = (t - at('geo')) * 0.48;
      const dx = GX + Math.cos(ga) * 40, dy = GY + Math.sin(ga) * 40;
      const gx = GX + Math.cos(ga) * 120, gy = GY + Math.sin(ga) * 120;
      attr(dishDot, 'cx', dx); attr(dishDot, 'cy', dy);
      attr(geoBeam, 'x1', dx); attr(geoBeam, 'y1', dy);
      attr(geoBeam, 'x2', gx); attr(geoBeam, 'y2', gy);
      tr(geoSat, gx, gy, 1, ga * 180 / Math.PI);
      // LEO satellite whips around much faster!
      const la = (t - at('geo')) * 2.9;
      attr(leoSat, 'cx', GX + Math.cos(la) * 62);
      attr(leoSat, 'cy', GY + Math.sin(la) * 62);
    }
    if (t >= at('geocalc') && t <= end('geocalc') + 0.3) {
      const f = clamp((t - at('geocalc')) / Math.max(0.1, end('geocalc') - at('geocalc')));
      sGeoCalc.step(1 + f * 3.6);
    }
  };
});
