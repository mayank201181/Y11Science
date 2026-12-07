/* Scene 2: Stopping distance & circular motion. Bespoke animated Stopping Distance v vs v²
   Quadrupling Bar Chart (10 m/s -> 6 + 6 = 12 m vs 20 m/s -> 12 + 24 = 36 m via F × d = ½mv²),
   Thinking-only vs Braking-only factor split, and animated Circular Motion Orbit & Tangent Escape Arena. */
scene('stopping', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('joule');

  // 1. Stopping = Thinking + Braking road visual
  const gSplit = G(d.fg);
  E('rect', { x: -360, y: -215, width: 720, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gSplit);
  T(gSplit, 0, -168, 'STOPPING DISTANCE = THINKING + BRAKING', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Road strip
  E('rect', { x: -320, y: -62, width: 220, height: 86, rx: 10, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3 }, gSplit);
  E('rect', { x: -94, y: -62, width: 414, height: 86, rx: 10, fill: 'rgba(245,158,11,0.22)', stroke: '#F59E0B', 'stroke-width': 3 }, gSplit);
  T(gSplit, -210, -24, 'THINKING', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gSplit, -210, 6, 'v × reaction time', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(gSplit, 113, -24, 'BRAKING DISTANCE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gSplit, 113, 6, 'braking force decelerates car to 0 m/s', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Animated car moving across road
  const sCar = G(gSplit);
  E('rect', { x: -34, y: -22, width: 68, height: 28, rx: 8, fill: '#2DD4BF', stroke: '#FFFFFF', 'stroke-width': 2.5 }, sCar);
  E('circle', { cx: -18, cy: 10, r: 8, fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 2.5 }, sCar);
  E('circle', { cx: 18, cy: 10, r: 8, fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 2.5 }, sCar);
  T(gSplit, -310, -82, 'Hazard seen', { size: 17, weight: 800, fill: '#FCA5A5' });
  T(gSplit, -96, -82, 'Brakes hit', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gSplit, 314, -82, 'Stop!', { size: 17, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(gSplit, 0, 92, 'During **thinking distance**, the car moves at **constant speed**.', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(gSplit, 0, 134, 'During **braking distance**, brakes do work **F × d = ½mv²** (heat).', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Thinking-only vs Braking-only factors
  const gFac = G(d.fg);
  const bBoth = chip(gFac, 'HIGHER SPEED INCREASES BOTH THINKING & BRAKING!', { size: 21, fill: '#7F1D1D', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(bBoth, 0, -172);
  const cmpFac = sci11Compare(gFac,
    { title: 'ONLY THINKING', col: SCI11.sky, body: 'Longer reaction time:\n• **Tiredness**\n• **Alcohol & drugs**\n• **Distractions** (phone)' },
    { title: 'ONLY BRAKING', col: SCI11.gold, body: 'Less grip or more KE:\n• **Worn tyres / brakes**\n• **Wet, icy, oily roads**\n• **Greater vehicle mass**' },
    { w: 720 });
  tr(cmpFac, 0, 26);

  // 3. SHOWPIECE: Stopping Distance v vs v² Quadrupling Bar Chart
  const gQuad = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gQuad);
  T(gQuad, 0, -184, 'SPEED-SQUARED LAW: THINKING (∝ v) vs BRAKING (∝ v²)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eqK = chip(gQuad, 'F × d = ½ m v²   →   DOUBLE SPEED = 4× BRAKING!', { size: 20, fill: '#451A03', stroke: '#F5B731', sw: 3, color: '#FFE45C' });
  tr(eqK, 0, -132);
  // Scale: 1 m = 13.5 px starting at x = -230 (36 m = 486 px -> ends at x = 256)
  const bx0 = -225, sc = 13.2;
  // Row 1: 10 m/s (6 m + 6 m = 12 m)
  T(gQuad, -334, -44, '10 m/s', { size: 24, weight: 800, fill: '#E2E8F0' });
  const r1T = E('rect', { x: bx0, y: -74, width: 6 * sc, height: 46, rx: 8, fill: '#0284C7', stroke: '#38BDF8', 'stroke-width': 2.5 }, gQuad);
  const r1B = E('rect', { x: bx0 + 6 * sc + 4, y: -74, width: 6 * sc, height: 46, rx: 8, fill: '#D97706', stroke: '#FFE45C', 'stroke-width': 2.5 }, gQuad);
  T(gQuad, bx0 + 3 * sc, -44, '6 m', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gQuad, bx0 + 9 * sc + 4, -44, '6 m', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gQuad, bx0 + 12 * sc + 20, -44, '= 12 m', { size: 22, weight: 800, fill: '#94A3B8' });

  // Row 2: 20 m/s (12 m + 24 m = 36 m) — animated growth
  T(gQuad, -334, 58, '20 m/s\n(2× v)', { size: 22, weight: 800, fill: '#FFE45C', lh: 24 });
  const r2T = E('rect', { x: bx0, y: 34, width: 1, height: 52, rx: 8, fill: '#0284C7', stroke: '#38BDF8', 'stroke-width': 3 }, gQuad);
  const r2B = E('rect', { x: bx0 + 12 * sc + 4, y: 34, width: 1, height: 52, rx: 8, fill: '#DC2626', stroke: '#FCA5A5', 'stroke-width': 3 }, gQuad);
  const lbl2T = T(gQuad, bx0 + 6 * sc, 67, '12 m (×2)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const lbl2B = T(gQuad, bx0 + 24 * sc + 4, 67, '24 m (×4!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const lbl2Tot = T(gQuad, bx0 + 36 * sc + 16, 67, '= 36 m!', { size: 22, weight: 800, fill: '#FCA5A5' });

  // Legend & summary
  E('rect', { x: -240, y: 122, width: 22, height: 22, rx: 5, fill: '#0284C7' }, gQuad);
  T(gQuad, -208, 140, 'Thinking (×2)', { size: 20, weight: 700, fill: '#38BDF8', font: FB });
  E('rect', { x: 10, y: 122, width: 22, height: 22, rx: 5, fill: '#DC2626' }, gQuad);
  T(gQuad, 42, 140, 'Braking (×4 = 2²!)', { size: 20, weight: 700, fill: '#FCA5A5', font: FB });
  T(gQuad, 0, 192, 'Doubling speed **doubles** thinking & **quadruples** braking!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 4. SHOWPIECE: Circular Motion Orbit Arena (shared by circ & centri)
  const gCirc = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gCirc);
  T(gCirc, 0, -184, 'CIRCULAR MOTION AT CONSTANT SPEED', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ox = -152, oy = 18, rad = 94;
  E('circle', { cx: ox, cy: oy, r: rad, fill: 'none', stroke: '#64748B', 'stroke-width': 4, 'stroke-dasharray': '10 8' }, gCirc);
  E('circle', { cx: ox, cy: oy, r: 8, fill: '#A78BFA' }, gCirc);
  T(gCirc, ox, oy + 26, 'CENTRE', { size: 15, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const orbCar = E('circle', { cx: ox, cy: oy - rad, r: 14, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 3 }, gCirc);
  const vLine = E('line', { x1: ox, y1: oy - rad, x2: ox + 70, y2: oy - rad, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, gCirc);
  const vLbl = T(gCirc, ox + 74, oy - rad, 'v', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const fLine = E('line', { x1: ox, y1: oy - rad, x2: ox, y2: oy - 24, stroke: '#FB7185', 'stroke-width': 6, 'stroke-linecap': 'round' }, gCirc);
  const fLbl = T(gCirc, ox + 14, oy - 56, 'F', { size: 20, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(gCirc, ox, 184, '**v** (green) = tangent  ·  **F** (rose) = inward', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  // Right callout cards inside gCirc
  const mythCard = sci11Card(gCirc, 'Rohan asks:\n"Steady 10 m/s = **zero** resultant force?"', { w: 300, size: 22, stroke: '#F59E0B', boldFill: '#FFE45C' });
  tr(mythCard, 188, -16);
  const truthCard = sci11Card(gCirc, '**NO!** Direction changes → **velocity changes** → **accelerating** toward centre!\nResultant = **CENTRIPETAL FORCE**', { w: 300, size: 21, stroke: '#56D69B', boldFill: '#56D69B' });
  tr(truthCard, 188, -10);

  // 5. Centripetal providers & factors
  const sSupply = sci11Steps(d.fg, 'WHAT PROVIDES CENTRIPETAL FORCE?', [
    ['CORNERING', '**Friction** between tyres and road'],
    ['WHIRLING', '**Tension** in the string'],
    ['ORBITS', '**Gravity** pulling planets & satellites'],
    ['BIGGER F', 'Greater **speed**, greater **mass**, or **smaller radius**'],
  ], { w: 720, stroke: SCI11.emerald });

  // 6. Tangent escape when friction is lost
  const gTan = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.bad, 'stroke-width': 4 }, gTan);
  T(gTan, 0, -174, 'LOSE CENTRIPETAL FORCE → STRAIGHT TANGENT!', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('circle', { cx: -110, cy: 26, r: 108, fill: 'none', stroke: '#64748B', 'stroke-width': 4, 'stroke-dasharray': '10 8' }, gTan);
  E('circle', { cx: -110, cy: 26, r: 7, fill: '#A78BFA' }, gTan);
  // Ice patch at top of curve (-110, -82)
  E('ellipse', { cx: -110, cy: -82, rx: 32, ry: 12, fill: 'rgba(186,230,253,0.45)', stroke: '#38BDF8', 'stroke-width': 2 }, gTan);
  T(gTan, -110, -104, 'ICY BEND (NO GRIP!)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Straight tangent path to right
  E('line', { x1: -110, y1: -82, x2: 265, y2: -82, stroke: '#56D69B', 'stroke-width': 5, 'stroke-dasharray': '12 8' }, gTan);
  T(gTan, 110, -104, 'STRAIGHT TANGENT PATH', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const escCar = E('circle', { cx: -110, cy: -82, r: 15, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 3 }, gTan);
  const noOut = chip(gTan, '✗ NO REAL OUTWARD FORCE  ·  NEWTON\'S 1ST LAW!', { size: 21, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3, color: '#FFFFFF' });
  tr(noOut, 0, 168);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('factors') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('quad') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('circ') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('centri') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('supply') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tangent') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(gSplit, at('split') + 0.05, end('split') + 0.2, 780, 385);
  d.pop(gFac, at('factors') + 0.05, end('factors') + 0.2, 780, 385);
  d.pop(gQuad, at('quad') + 0.05, end('quad') + 0.2, 780, 385);
  d.pop(gCirc, at('circ') + 0.05, end('centri') + 0.2, 780, 385);
  d.pop(sSupply, at('supply') + 0.05, end('supply') + 0.2, 780, 385);
  d.pop(gTan, at('tangent') + 0.05, end('tangent') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('split') && t <= end('split') + 0.3) {
      const f = P(t, at('split') + 0.2, Math.max(2.0, end('split') - at('split') - 0.6), easeOut);
      tr(sCar, lerp(-285, 275, f), -16);
    }
    if (t >= at('quad') && t <= end('quad') + 0.3) {
      const pT = P(t, mid('quad', 0.42), 0.75, easeOut);
      const pB = P(t, mid('quad', 0.60), 0.95, easeOut);
      attr(r2T, 'width', Math.max(4, 12 * sc * pT));
      attr(r2B, 'width', Math.max(4, 24 * sc * pB));
      op(lbl2T, pT > 0.5 ? 1 : 0);
      op(lbl2B, pB > 0.45 ? 1 : 0);
      op(lbl2Tot, pB > 0.85 ? 1 : 0);
    }
    if (t >= at('circ') && t <= end('centri') + 0.3) {
      const ang = -Math.PI / 2 + (t - at('circ')) * 1.15;
      const cx = ox + Math.cos(ang) * rad, cy = oy + Math.sin(ang) * rad;
      attr(orbCar, 'cx', cx); attr(orbCar, 'cy', cy);
      // Tangent unit vector (-sin, cos)
      const tx = -Math.sin(ang), ty = Math.cos(ang);
      attr(vLine, 'x1', cx); attr(vLine, 'y1', cy);
      attr(vLine, 'x2', cx + tx * 62); attr(vLine, 'y2', cy + ty * 62);
      attr(vLbl, 'x', cx + tx * 76); attr(vLbl, 'y', cy + ty * 76 + 6);
      // Inward unit vector (-cos, -sin)
      const ix = -Math.cos(ang), iy = -Math.sin(ang);
      attr(fLine, 'x1', cx); attr(fLine, 'y1', cy);
      attr(fLine, 'x2', cx + ix * 56); attr(fLine, 'y2', cy + iy * 56);
      attr(fLbl, 'x', cx + ix * 42 + ty * 14); attr(fLbl, 'y', cy + iy * 42 - tx * 14 + 6);
      const inCentri = t >= at('centri') - 0.05;
      op(mythCard, inCentri ? 0 : 1);
      op(truthCard, inCentri ? 1 : 0);
      op(fLine, inCentri ? 1 : 0.28);
      op(fLbl, inCentri ? 1 : 0.28);
    }
    if (t >= at('supply') && t <= end('supply') + 0.3) {
      const f = clamp((t - at('supply')) / Math.max(0.1, end('supply') - at('supply')));
      sSupply.step(1 + f * 3.5);
    }
    if (t >= at('tangent') && t <= end('tangent') + 0.3) {
      const f = P(t, at('tangent') + 0.25, Math.max(1.8, end('tangent') - at('tangent') - 0.6), linear);
      if (f < 0.38) {
        const ang = -Math.PI + (f / 0.38) * (Math.PI / 2);
        attr(escCar, 'cx', -110 + Math.cos(ang) * 108);
        attr(escCar, 'cy', 26 + Math.sin(ang) * 108);
      } else {
        const u = (f - 0.38) / 0.62;
        attr(escCar, 'cx', lerp(-110, 255, u));
        attr(escCar, 'cy', -82);
      }
    }
  };
});
