/* Scene 5: Free fall & terminal velocity. Bespoke Air vs Vacuum Coin & Feather Tube (g = 10 m/s²),
   SHOWPIECE Animated Skydiver Force-Arrow Diagram + Double-Plateau Terminal-Velocity v-t Curve
   across 5 continuous stages (stamping PARACHUTE = SLOWS DOWN, NEVER GOES UP!), and Heavier
   Skydiver higher-terminal-velocity comparison card. */
scene('terminal', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Bespoke Air vs Vacuum Drop Tube (Coin & Feather)
  const gVac = G(d.fg);
  E('rect', { x: -360, y: -222, width: 720, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gVac);
  T(gVac, 0, -178, 'FREE FALL: GRAVITY ALONE (g = 10 m/s²)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left tube (Air)
  E('rect', { x: -295, y: -140, width: 255, height: 274, rx: 28, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3.5 }, gVac);
  T(gVac, -168, -110, 'WITH AIR', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const coinA = E('circle', { cx: -215, cy: -80, r: 14, fill: '#F59E0B', stroke: '#FFE45C', 'stroke-width': 2.5 }, gVac);
  const feathA = G(gVac);
  E('path', { d: 'M-18,0 Q0,-12 18,0 Q0,10 -18,0 Z', fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2 }, feathA);
  tr(feathA, -120, -80);
  T(gVac, -168, 162, 'Drag slows feather\nCoin lands first', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 21 });
  // Right tube (Vacuum)
  E('rect', { x: 40, y: -140, width: 255, height: 274, rx: 28, fill: 'rgba(86,214,155,0.08)', stroke: '#56D69B', 'stroke-width': 3.5 }, gVac);
  T(gVac, 168, -110, 'VACUUM (NO AIR)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const coinV = E('circle', { cx: 120, cy: -80, r: 14, fill: '#F59E0B', stroke: '#FFE45C', 'stroke-width': 2.5 }, gVac);
  const feathV = G(gVac);
  E('path', { d: 'M-18,0 Q0,-12 18,0 Q0,10 -18,0 Z', fill: '#F8FAFC', stroke: '#56D69B', 'stroke-width': 2 }, feathV);
  tr(feathV, 215, -80);
  T(gVac, 168, 162, 'Same g = 10 m/s²\nLAND TOGETHER!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 21 });

  // 2. SHOWPIECE: Continuous 5-Stage Skydiver Force-Arrow Diagram + Double-Plateau v-t Curve
  //    Active across lines: forces -> curve -> term1 -> chute -> term2
  const gSky = G(d.fg);
  E('rect', { x: -368, y: -232, width: 736, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gSky);
  const skyTitle = T(gSky, 0, -190, 'SKYDIVER FORCES & TERMINAL VELOCITY', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left chamber: Skydiver + Force Arrows
  E('rect', { x: -346, y: -162, width: 250, height: 318, rx: 16, fill: 'rgba(56,189,248,0.07)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gSky);
  T(gSky, -221, -134, 'FORCES ON DIVER', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Canopy (only visible from chute onwards)
  const canopy = G(gSky);
  E('path', { d: 'M-58,-12 Q0,-76 58,-12 Z', fill: '#F59E0B', stroke: '#FFE45C', 'stroke-width': 3 }, canopy);
  E('line', { x1: -50, y1: -12, x2: -8, y2: 26, stroke: '#CBD5E1', 'stroke-width': 2 }, canopy);
  E('line', { x1: 50, y1: -12, x2: 8, y2: 26, stroke: '#CBD5E1', 'stroke-width': 2 }, canopy);
  E('line', { x1: 0, y1: -12, x2: 0, y2: 26, stroke: '#CBD5E1', 'stroke-width': 2 }, canopy);
  tr(canopy, -221, -18);
  // Skydiver orb body
  const diver = G(gSky); tr(diver, -221, 18);
  E('circle', { cx: 0, cy: 0, r: 17, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 3 }, diver);
  E('line', { x1: -22, y1: 6, x2: 22, y2: 6, stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round' }, diver);
  // CONSTANT downward Weight arrow (length 76 px, y = 36 .. 112)
  E('line', { x1: -221, y1: 38, x2: -221, y2: 102, stroke: '#EF4444', 'stroke-width': 8, 'stroke-linecap': 'round' }, gSky);
  E('polygon', { points: '-221,118 -233,96 -209,96', fill: '#EF4444' }, gSky);
  T(gSky, -198, 86, 'Weight\n(const)', { size: 15, weight: 800, anchor: 'start', fill: '#FCA5A5', lh: 18 });
  // DYNAMIC upward Drag arrow (starts at y = -2, grows upward)
  const dragLine = E('line', { x1: -221, y1: -4, x2: -221, y2: -10, stroke: '#56D69B', 'stroke-width': 8, 'stroke-linecap': 'round' }, gSky);
  const dragHead = E('polygon', { points: '-221,-26 -233,-4 -209,-4', fill: '#56D69B' }, gSky);
  const dragLbl = T(gSky, -198, -42, 'Drag', { size: 16, weight: 800, anchor: 'start', fill: '#56D69B' });
  const netLbl = T(gSky, -221, 142, 'F_net DOWN → a = 10 m/s²', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right chamber: Double-Plateau Terminal-Velocity v-t Curve
  E('rect', { x: -78, y: -162, width: 424, height: 318, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 2.5 }, gSky);
  T(gSky, 134, -134, 'VELOCITY–TIME GRAPH (2 PLATEAUS)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Axes inside right chamber: origin (-32, 110), x up to 322, y up to -110
  E('line', { x1: -32, y1: 110, x2: 325, y2: 110, stroke: '#CBD5E1', 'stroke-width': 3 }, gSky);
  E('line', { x1: -32, y1: 110, x2: -32, y2: -112, stroke: '#CBD5E1', 'stroke-width': 3 }, gSky);
  T(gSky, 148, 138, 'Time (s)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  const vtY = T(gSky, -54, 0, 'v (m/s)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  vtY.setAttribute('transform', 'rotate(-90 -54 0)');
  // Full curve path split into 5 exact segments for progressive reveal!
  // Pts: (-32,110) -> (18,-25) steep -> (80,-82) bend -> (162,-82) Term1 -> (210,36) chute drop -> (312,36) Term2
  const seg1 = E('path', { d: 'M-32,110 Q-12,35 18,-25', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, gSky);
  const seg2 = E('path', { d: 'M18,-25 Q45,-78 80,-82', fill: 'none', stroke: '#FFE45C', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, gSky);
  const seg3 = E('line', { x1: 80, y1: -82, x2: 162, y2: -82, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, gSky);
  const seg4 = E('path', { d: 'M162,-82 Q178,10 212,36', fill: 'none', stroke: '#EF4444', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, gSky);
  const seg5 = E('line', { x1: 212, y1: 36, x2: 312, y2: 36, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, gSky);
  // Labels on curve
  const lT1 = T(gSky, 122, -110, 'Terminal v₁\n(Drag = W)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 16 });
  const lCh = T(gSky, 198, -48, 'Chute\nopens!', { size: 14, weight: 800, anchor: 'start', fill: '#FCA5A5', lh: 17 });
  const lT2 = T(gSky, 266, 6, 'Terminal v₂\n(safe!)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 16 });
  const traceOrb = E('circle', { cx: -32, cy: 110, r: 8.5, fill: '#FFFFFF', stroke: '#FFE45C', 'stroke-width': 3 }, gSky);

  // Bottom status bar OR Chute Slam Banner
  const stageChip = chip(gSky, 'Stage 1: Drag = 0 → Steep downward acceleration', { size: 19, w: 690, fill: '#1E293B', stroke: '#38BDF8', sw: 2.5, color: '#FFE45C' });
  tr(stageChip, 0, 192);
  const chuteStamp = G(gSky);
  E('rect', { x: -340, y: -28, width: 680, height: 56, rx: 12, fill: '#7F1D1D', stroke: '#FF6B6B', 'stroke-width': 4.5 }, chuteStamp);
  T(chuteStamp, 0, 9, 'PARACHUTE = SLOWS DOWN, NEVER GOES UP!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.6 });
  tr(chuteStamp, 0, 192);

  // 3. Heavier skydiver higher terminal velocity card
  const cHeavy = sci11Card(d.fg,
    '**WHY DOES A HEAVIER SKYDIVER HAVE HIGHER TERMINAL VELOCITY?**\n• Both experience the **SAME g = 10 m/s²**!\n• Greater mass → greater downward **weight (W = mg)**\n• Balancing greater weight requires **larger upward drag**\n• Drag increases with speed → balance happens at a **HIGHER speed**!',
    { w: 720, size: 24, tab: 'GRADE-9 EXPLAINER', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('forces') - 0.05, { set: 'room', cast: { dr_patel: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('curve') - 0.05, { set: 'stage', cast: { mole: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('term1') - 0.05, { set: 'stage', cast: { joule: { x: 200, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('chute') - 0.05, { conf: 'joule', cast: { joule: { x: 220, y: 435, s: 0.94, mood: 'annoyed' } } })
    .shot(at('term2') - 0.05, { set: 'stage', cast: { rohan: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('heavy') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(gVac, at('vac') + 0.05, end('vac') + 0.2, 780, 385);
  d.pop(gSky, at('forces') + 0.05, end('term2') + 0.2, 788, 385);
  d.pop(cHeavy, at('heavy') + 0.06, end('heavy') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('vac') && t <= end('vac') + 0.3) {
      const cyc = ((t - at('vac')) * 0.42) % 1;
      const fast = clamp(cyc / 0.6);
      const yFast = lerp(-80, 108, fast * fast);
      const ySlow = lerp(-80, 108, cyc * 0.72);
      attr(coinA, 'cy', yFast);
      tr(feathA, -120 + Math.sin(t * 5) * 20, ySlow, 1, Math.sin(t * 5) * 14);
      attr(coinV, 'cy', yFast);
      tr(feathV, 215, yFast);
    }
    if (t >= at('forces') && t <= end('term2') + 0.3) {
      let dragLen = 8, ox = -32, oy = 110, chuteOn = 0, showStamp = 0;
      let netTxt = 'F_net DOWN → a = 10 m/s²';
      let stgTxt = 'Stage 1: Drag = 0 → Steep downward acceleration';

      if (t < at('curve')) {
        const f = clamp((t - at('forces')) / Math.max(0.1, end('forces') - at('forces')));
        dragLen = lerp(4, 24, f);
        ox = lerp(-32, 18, f); oy = lerp(110, -25, easeOut(f));
      } else if (t < at('term1')) {
        const f = clamp((t - at('curve')) / Math.max(0.1, end('curve') - at('curve')));
        dragLen = lerp(28, 56, f);
        ox = lerp(18, 80, f); oy = lerp(-25, -82, easeOut(f));
        netTxt = 'Drag ↑ → F_net ↓ → a ↓';
        stgTxt = 'Stage 2: Still speeding up, curve bends shallower!';
      } else if (t < at('chute')) {
        const f = clamp((t - at('term1')) / Math.max(0.1, end('term1') - at('term1')));
        dragLen = 76; // exact match to Weight (76 px)!
        ox = lerp(80, 162, f); oy = -82;
        netTxt = 'Drag = Weight → F_net = 0!';
        stgTxt = 'Stage 3: Terminal Velocity 1 (a = 0, NOT stopped!)';
      } else if (t < at('term2')) {
        const f = clamp((t - at('chute')) / Math.max(0.1, end('chute') - at('chute')));
        chuteOn = P(t, at('chute') + 0.05, 0.3, pop);
        dragLen = lerp(76, 114, clamp(f * 2.5));
        ox = lerp(162, 212, f); oy = lerp(-82, 36, easeOut(f));
        netTxt = 'Drag >> Weight → F_net UP!';
        showStamp = P(t, mid('chute', 0.25), 0.35, pop);
      } else {
        const f = clamp((t - at('term2')) / Math.max(0.1, end('term2') - at('term2')));
        chuteOn = 1;
        dragLen = lerp(108, 76, clamp(f * 1.4));
        ox = lerp(212, 312, f); oy = 36;
        netTxt = 'Drag = Weight → F_net = 0!';
        stgTxt = 'Stage 5: New LOWER Terminal Velocity — safe landing!';
      }

      // Update dynamic upward drag arrow
      const showDrag = dragLen > 6 ? 1 : 0;
      op(dragLine, showDrag); op(dragHead, showDrag); op(dragLbl, showDrag);
      const yTop = -4 - dragLen;
      attr(dragLine, 'y2', yTop + 14);
      attr(dragHead, 'points', `-221,${yTop.toFixed(1)} -233,${(yTop + 20).toFixed(1)} -209,${(yTop + 20).toFixed(1)}`);
      attr(dragLbl, 'x', chuteOn > 0.5 ? -156 : -198);
      attr(dragLbl, 'y', Math.min(-24, yTop + 34));
      setText(netLbl, netTxt);
      op(canopy, chuteOn);
      tr(canopy, -221, -18, Math.max(0.01, chuteOn));

      // Progressive reveal of 5 curve segments
      op(seg1, 1);
      op(seg2, t >= at('curve') ? 1 : 0);
      op(seg3, t >= at('term1') ? 1 : 0);
      op(lT1, t >= at('term1') ? 1 : 0);
      op(seg4, t >= at('chute') ? 1 : 0);
      op(lCh, t >= at('chute') ? 1 : 0);
      op(seg5, t >= at('term2') ? 1 : 0);
      op(lT2, t >= at('term2') ? 1 : 0);
      attr(traceOrb, 'cx', ox); attr(traceOrb, 'cy', oy);

      // Bottom status chip vs Chute slam stamp
      setText(stageChip.label, stgTxt);
      op(stageChip, showStamp > 0.1 ? 0 : 1);
      op(chuteStamp, showStamp);
      if (showStamp > 0.01) tr(chuteStamp, 0, 192, Math.max(0.01, lerp(1.3, 1, showStamp)), -1.5);
    }
  };
});
