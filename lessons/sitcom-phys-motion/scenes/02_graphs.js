/* Scene 2: Distance-time & velocity-time graphs. Bespoke Distance-Time curve with tangent,
   Side-by-Side Twin Graphs (d-t vs v-t) stamping FLAT ON v-t = CONSTANT SPEED, NOT STOPPED!,
   Animated Velocity-Time Area Slicer (Triangle 72 m + Rectangle 96 m = 168 m), and
   Velocity-Time Trapezium Area Slicer (24 -> 8 m/s in 4 s = 64 m). */
scene('graphs', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule');

  // 1. Bespoke Distance-Time Graph + Tangent (lines dt + tangent)
  const gDT = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gDT);
  T(gDT, 0, -182, 'DISTANCE–TIME GRAPH: GRADIENT = SPEED', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes
  E('line', { x1: -280, y1: 125, x2: 310, y2: 125, stroke: '#CBD5E1', 'stroke-width': 3.5 }, gDT);
  E('line', { x1: -280, y1: 125, x2: -280, y2: -140, stroke: '#CBD5E1', 'stroke-width': 3.5 }, gDT);
  T(gDT, 15, 160, 'Time (s)', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  const dtY = T(gDT, -315, -8, 'Distance (m)', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  dtY.setAttribute('transform', 'rotate(-90 -315 -8)');
  // 4 segments: flat stationary -> straight slope -> accelerating curve -> decelerating curve
  E('line', { x1: -280, y1: 90, x2: -170, y2: 90, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, gDT);
  T(gDT, -225, 72, 'Stationary', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -170, y1: 90, x2: -45, y2: 8, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, gDT);
  T(gDT, -118, 16, 'Constant\nspeed', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 20 });
  E('path', { d: 'M-45,8 Q45,-12 125,-105', fill: 'none', stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round' }, gDT);
  T(gDT, 24, -74, 'Accelerating\n(steeper)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 20 });
  E('path', { d: 'M125,-105 Q205,-124 285,-130', fill: 'none', stroke: '#F06A8A', 'stroke-width': 6, 'stroke-linecap': 'round' }, gDT);
  T(gDT, 222, -96, 'Decelerating\n(shallower)', { size: 17, weight: 800, anchor: 'middle', fill: '#F06A8A', lh: 20 });
  // Tangent + large rise/run triangle overlay (revealed on 'tangent')
  const tanG = G(gDT);
  E('line', { x1: -22, y1: 68, x2: 145, y2: -140, stroke: '#FFFFFF', 'stroke-width': 3.5, 'stroke-dasharray': '10 6' }, tanG);
  E('polygon', { points: '5,34 115,34 115,-103', fill: 'rgba(255,228,92,0.16)', stroke: '#FFE45C', 'stroke-width': 2.5 }, tanG);
  E('circle', { cx: 60, cy: -34, r: 8, fill: '#FFFFFF', stroke: '#FFE45C', 'stroke-width': 3 }, tanG);
  T(tanG, 128, -32, 'rise\nΔd', { size: 17, weight: 800, anchor: 'start', fill: '#FFE45C', lh: 19 });
  T(tanG, 60, 58, 'run Δt', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tanChip = chip(tanG, 'Tangent gradient = instantaneous speed!', { size: 19, fill: '#1E293B', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(tanChip, 10, 194);
  const dtFoot = T(gDT, 0, 198, 'Speed = **gradient = Δdistance ÷ Δtime**', { size: 21, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 2. Bespoke Side-by-Side Twin Graphs (d-t vs v-t) with custom slam stamp
  const gTwin = G(d.fg);
  E('rect', { x: -365, y: -230, width: 730, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, gTwin);
  T(gTwin, 0, -186, 'TWIN GRAPH SHOWDOWN: d–t  vs  v–t', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: d-t graph
  E('rect', { x: -342, y: -156, width: 326, height: 242, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gTwin);
  T(gTwin, -179, -124, 'Distance–Time (d–t)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -292, y1: 42, x2: -54, y2: 42, stroke: '#94A3B8', 'stroke-width': 3 }, gTwin);
  E('line', { x1: -292, y1: 42, x2: -292, y2: -94, stroke: '#94A3B8', 'stroke-width': 3 }, gTwin);
  E('line', { x1: -292, y1: -30, x2: -68, y2: -30, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, gTwin);
  T(gTwin, -175, -48, 'Flat line here =', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(gTwin, -175, 4, 'STATIONARY (v = 0)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gTwin, -179, 72, 'Gradient = speed', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  // Right box: v-t graph
  E('rect', { x: 16, y: -156, width: 326, height: 242, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 2.5 }, gTwin);
  T(gTwin, 179, -124, 'Velocity–Time (v–t)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 66, y1: 42, x2: 304, y2: 42, stroke: '#94A3B8', 'stroke-width': 3 }, gTwin);
  E('line', { x1: 66, y1: 42, x2: 66, y2: -94, stroke: '#94A3B8', 'stroke-width': 3 }, gTwin);
  E('line', { x1: 66, y1: -36, x2: 290, y2: -36, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, gTwin);
  T(gTwin, 56, -30, '15', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(gTwin, 182, -54, 'CONSTANT 15 m/s!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gTwin, 182, 4, 'a = 0  (NOT stopped!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 66, y1: 42, x2: 290, y2: 42, stroke: '#EF4444', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, gTwin);
  T(gTwin, 182, 72, 'Stopped = v = 0 on x-axis!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Animated warning stamp at bottom (guaranteed inside 730px width!)
  const vtStampG = G(gTwin);
  E('rect', { x: -332, y: -34, width: 664, height: 68, rx: 12, fill: '#7F1D1D', stroke: '#FF6B6B', 'stroke-width': 5 }, vtStampG);
  T(vtStampG, 0, 10, 'FLAT ON v–t = CONSTANT SPEED, NOT STOPPED!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.6 });
  tr(vtStampG, 0, 152, 1, -2);

  // 3. Area rule card
  const cAreaRule = sci11Card(d.fg,
    '**AREA UNDER A v–t GRAPH = DISTANCE TRAVELLED**\n• Unit proof: **velocity (m/s) × time (s) = metres (m)**\n• **Rectangle:** area = speed × time (**v × t**)\n• **Triangle:** area = **½ × base × height**\n• **Trapezium:** area = **½ × (u + v) × t**',
    { w: 720, size: 25, tab: 'AREA = DISTANCE', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 4. Bespoke Animated Velocity-Time Area Slicer (0-6 s triangle 72 m + 6-10 s rectangle 96 m = 168 m)
  const gArea1 = G(d.fg);
  E('rect', { x: -365, y: -230, width: 730, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gArea1);
  T(gArea1, 0, -188, 'v–t AREA SLICER: TRIANGLE + RECTANGLE = 168 m', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Plot coords: origin (-280, 75), t=6 at x=20 (50 px/s), t=10 at x=220; v=24 at y=-115 (190px tall)
  const triPoly = E('polygon', { points: '-280,75 20,75 20,-115', fill: 'rgba(56,189,248,0.32)', stroke: '#38BDF8', 'stroke-width': 2 }, gArea1);
  const recPoly = E('polygon', { points: '20,75 220,75 220,-115 20,-115', fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 2 }, gArea1);
  // Axes
  E('line', { x1: -280, y1: 75, x2: 270, y2: 75, stroke: '#E2E8F0', 'stroke-width': 3.5 }, gArea1);
  E('line', { x1: -280, y1: 75, x2: -280, y2: -145, stroke: '#E2E8F0', 'stroke-width': 3.5 }, gArea1);
  // Graph polyline
  E('polyline', { points: '-280,75 20,-115 220,-115', fill: 'none', stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, gArea1);
  E('line', { x1: 20, y1: -115, x2: 20, y2: 75, stroke: '#FFFFFF', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, gArea1);
  // Axis ticks & labels
  T(gArea1, -294, -108, '24', { size: 19, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(gArea1, -294, 80, '0', { size: 18, weight: 700, anchor: 'end', fill: '#CBD5E1' });
  T(gArea1, -280, 102, '0 s', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(gArea1, 20, 102, '6 s', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gArea1, 220, 102, '10 s', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const a1Y = T(gArea1, -330, -35, 'v (m/s)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  a1Y.setAttribute('transform', 'rotate(-90 -330 -35)');
  // In-shape annotations
  const triTxt = G(gArea1);
  T(triTxt, -75, 10, 'Triangle', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(triTxt, -75, 36, '½ × 6 × 24 = 72 m', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(triTxt, -182, -74, 'a = 24 ÷ 6\n= 4 m/s²', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 21 });
  const recTxt = G(gArea1);
  T(recTxt, 120, -24, 'Rectangle', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(recTxt, 120, 4, '4 × 24 = 96 m', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(recTxt, 120, 34, '(10 − 6 = 4 s)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Bottom badges: keep ½ warning + total sum
  const halfWarn = chip(gArea1, '✗ 6×24 = 144 m (keep ½!)', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' });
  tr(halfWarn, -172, 168);
  const totChip = chip(gArea1, 'Total = 72 + 96 = 168 m', { size: 22, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(totChip, 162, 168);

  // 5. Bespoke Trapezium Area Slicer (24 m/s -> 8 m/s in 4 s = 64 m)
  const gTrap = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gTrap);
  T(gTrap, 0, -176, 'NON-ZERO ENDS? USE A TRAPEZIUM!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Trapezium plot: origin (-255, 85), width 260 (x=-255..5), v=24 at y=-115, v=8 at y=18
  const trapFill = E('polygon', { points: '-255,85 5,85 5,18 -255,-115', fill: 'rgba(167,139,250,0.32)', stroke: '#A78BFA', 'stroke-width': 2.5 }, gTrap);
  E('line', { x1: -255, y1: 85, x2: 55, y2: 85, stroke: '#E2E8F0', 'stroke-width': 3.5 }, gTrap);
  E('line', { x1: -255, y1: 85, x2: -255, y2: -140, stroke: '#E2E8F0', 'stroke-width': 3.5 }, gTrap);
  E('line', { x1: -255, y1: -115, x2: 5, y2: 18, stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round' }, gTrap);
  E('line', { x1: 5, y1: 18, x2: 5, y2: 85, stroke: '#A78BFA', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, gTrap);
  T(gTrap, -270, -108, '24', { size: 19, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(gTrap, -270, 24, '8', { size: 19, weight: 800, anchor: 'end', fill: '#A78BFA' });
  T(gTrap, -270, 90, '0', { size: 18, weight: 700, anchor: 'end', fill: '#CBD5E1' });
  T(gTrap, -255, 114, '0 s', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(gTrap, 5, 114, '4 s', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gTrap, -125, 36, 'Trapezium\nArea = 64 m', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 25 });
  // Right calculation box
  E('rect', { x: 48, y: -120, width: 280, height: 224, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#A78BFA', 'stroke-width': 2.5 }, gTrap);
  T(gTrap, 188, -82, 'TRAPEZIUM FORMULA', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(gTrap, 188, -36, 'Area = ½ × (u + v) × t', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gTrap, 188, 8, '= ½ × (24 + 8) × 4', { size: 21, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(gTrap, 188, 48, '= 16 × 4', { size: 22, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(gTrap, 188, 86, '= **64 m**', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });
  T(gTrap, 0, 174, 'Average speed = (24 + 8) ÷ 2 = **16 m/s**  →  16 × 4 = **64 m**', { size: 21, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tangent') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('vt') - 0.05, { conf: 'joule', cast: { joule: { x: 225, y: 435, s: 0.96, mood: 'annoyed' } } })
    .shot(at('arearule') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('area1') - 0.05, { set: 'stage', cast: { joule: { x: 200, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('trap') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(gDT, at('dt') + 0.05, end('tangent') + 0.2, 780, 385);
  d.pop(gTwin, at('vt') + 0.05, end('vt') + 0.2, 785, 385);
  d.pop(cAreaRule, at('arearule') + 0.06, end('arearule') + 0.2, 780, 380);
  d.pop(gArea1, at('area1') + 0.05, end('area1') + 0.2, 785, 385);
  d.pop(gTrap, at('trap') + 0.05, end('trap') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('dt') && t <= end('tangent') + 0.3) {
      const showTan = P(t, at('tangent') + 0.08, 0.45, easeOut);
      op(tanG, showTan);
      op(dtFoot, 1 - showTan);
    }
    if (t >= at('vt') && t <= end('vt') + 0.3) {
      const p = P(t, mid('vt', 0.38), 0.35, pop);
      op(vtStampG, clamp(p * 2));
      tr(vtStampG, 0, 152, Math.max(0.01, lerp(1.35, 1, p)), -1.5);
    }
    if (t >= at('area1') && t <= end('area1') + 0.3) {
      const pTri = P(t, mid('area1', 0.22), 0.45, easeOut);
      const pRec = P(t, mid('area1', 0.48), 0.45, easeOut);
      const pTot = P(t, mid('area1', 0.66), 0.35, pop);
      op(triPoly, pTri); op(triTxt, pTri);
      op(halfWarn, P(t, mid('area1', 0.38), 0.35, pop));
      op(recPoly, pRec); op(recTxt, pRec);
      op(totChip, pTot);
    }
    if (t >= at('trap') && t <= end('trap') + 0.3) {
      op(trapFill, P(t, mid('trap', 0.25), 0.5, easeOut));
    }
  };
});
