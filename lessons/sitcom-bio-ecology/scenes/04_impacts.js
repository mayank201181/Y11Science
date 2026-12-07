/* Scene 4: Eutrophication, climate & deforestation.
   Bespoke animated visuals:
   1. SHOWPIECE: 6-Stage Animated Eutrophication Pond Sequence (Fertiliser runoff -> Algal Bloom
      blocking sunlight -> Submerged plants die -> Aerobic decomposing bacteria multiply & deplete
      live Dissolved O2 meter -> Fish suffocate + examiner trap stamp)
   2. Deforestation 4-Consequence Board
   3. Enhanced Greenhouse Effect Infrared Radiation Trap
   4. Acid Rain (SO2 + NOx) vs Micro-plastics compare card */
scene('impacts', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. SHOWPIECE: 6-Stage Animated Eutrophication Pond Cross-Section (eut1..eut4)
  const pondPanel = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, pondPanel);
  T(pondPanel, 0, -196, 'EUTROPHICATION — 6-STEP MARK-SCHEME SEQUENCE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Sky + Sun
  E('rect', { x: -322, y: -162, width: 472, height: 82, rx: 8, fill: '#1E3A5F' }, pondPanel);
  const pSun = sun(pondPanel, 24); tr(pSun, 92, -124);
  // Farmland slope on far left
  E('path', { d: 'M-322,-112 L-220,-112 L-184,-80 L-184,124 L-322,124 Z', fill: '#3F6212', stroke: '#84CC16', 'stroke-width': 2.5 }, pondPanel);
  T(pondPanel, -264, -76, 'FARM\nNO₃⁻/PO₄³⁻', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FEF08A', lh: 18 });
  // Pond water body
  const waterBox = E('rect', { x: -184, y: -80, width: 334, height: 204, rx: 6, fill: '#0369A1', stroke: '#38BDF8', 'stroke-width': 2.5 }, pondPanel);
  // Muddy pond floor
  E('rect', { x: -184, y: 102, width: 334, height: 22, fill: '#452C1E' }, pondPanel);

  // Fertiliser run-off particles (animated on eut1)
  const fertG = G(pondPanel);
  const fertDots = [0, 1, 2, 3, 4].map(i => ({
    el: E('circle', { r: 5, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 1.5 }, fertG),
    ph: i * 0.2
  }));

  // Sunlight beams entering water (blocked when algal bloom grows!)
  const sunRays = G(pondPanel);
  [-110, -25, 60].forEach(rx => {
    E('line', { x1: rx + 26, y1: -115, x2: rx, y2: 72, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '8 6', opacity: 0.7 }, sunRays);
  });
  const blockedRays = G(pondPanel);
  [-110, -25, 60].forEach(rx => {
    E('line', { x1: rx + 18, y1: -115, x2: rx + 6, y2: -82, stroke: '#FFE45C', 'stroke-width': 4 }, blockedRays);
    const bx = cross(blockedRays, 8, '#FF6B6B'); tr(bx, rx + 6, -78);
  });

  // Submerged aquatic plants (green -> brown wilted on eut3)
  const plantsHealthy = G(pondPanel);
  const plantsDead = G(pondPanel);
  [-132, -55, 22, 94].forEach(px => {
    E('path', { d: `M${px},102 Q${px - 10},68 ${px + 4},34 Q${px + 14},64 ${px + 6},102`, fill: '#22C55E', stroke: '#15803D', 'stroke-width': 2 }, plantsHealthy);
    E('path', { d: `M${px},102 Q${px - 16},84 ${px - 22},94 Q${px + 12},98 ${px + 20},102`, fill: '#78350F', stroke: '#451A03', 'stroke-width': 2 }, plantsDead);
  });

  // Expanding surface algal bloom blanket
  const algaeBlanket = E('rect', { x: -184, y: -86, width: 0, height: 22, rx: 8, fill: '#4ADE80', stroke: '#15803D', 'stroke-width': 2.5 }, pondPanel);
  const algaeLbl = T(pondPanel, -18, -70, 'ALGAL BLOOM (blocks light!)', { size: 14, weight: 800, anchor: 'middle', fill: '#052E16' });

  // Aerobic decomposing bacteria swarming dead plants (eut3..eut4)
  const bactG = G(pondPanel);
  const rB = rng(99);
  const bactDots = [];
  for (let i = 0; i < 22; i++) {
    const bx = -168 + rB() * 300, by = 52 + rB() * 48;
    const dot = E('ellipse', { cx: bx, cy: by, rx: 7, ry: 4.5, fill: '#C084FC', stroke: '#581C87', 'stroke-width': 1.5 }, bactG);
    bactDots.push({ el: dot, bx, by, ph: rB() * TAU });
  }
  const bactChip = chip(bactG, 'Aerobic Bacteria (respiring O₂!)', { size: 14.5, fill: '#581C87', stroke: '#D8B4FE', sw: 2, color: '#FFFFFF' });
  tr(bactChip, -18, 44);

  // 3 Fish (swim upright, then flip upside-down on eut4!)
  const makeFish = () => {
    const fg = G(pondPanel);
    E('ellipse', { cx: 0, cy: 0, rx: 20, ry: 11, fill: '#FB923C', stroke: '#9A3412', 'stroke-width': 2 }, fg);
    E('polygon', { points: '-18,0 -30,-10 -30,10', fill: '#FB923C', stroke: '#9A3412', 'stroke-width': 2 }, fg);
    E('circle', { cx: 10, cy: -3, r: 2.5, fill: '#0F172A' }, fg);
    return fg;
  };
  const fishes = [
    { g: makeFish(), x: -102, y: -12 },
    { g: makeFish(), x: 18, y: 12 },
    { g: makeFish(), x: 86, y: -22 },
  ];

  // Right-side Live Dissolved O2 Meter + 6-Step Checklist
  E('rect', { x: 162, y: -162, width: 164, height: 286, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pondPanel);
  T(pondPanel, 244, -134, 'DISSOLVED O₂', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const o2Meter = meter(pondPanel, { w: 42, h: 176, vertical: true, color: '#38BDF8', track: '#0F172A' });
  tr(o2Meter, 223, -114);
  const o2Pct = T(pondPanel, 244, 96, '95%', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom step progress banner & trap alert
  const eutStep = T(pondPanel, 0, 162, '', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const eutTrap = chip(pondPanel, 'DECOMPOSING BACTERIA USE UP O₂ — NOT ALGAE!', { size: 17, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(eutTrap, 0, 204);

  // 2. Deforestation 4-Consequence Board (defo)
  const defoPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, defoPanel);
  T(defoPanel, 0, -178, 'DEFORESTATION — FOUR EXAM CONSEQUENCES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dCards = [
    ['1. CO₂ RISES', 'Burning & decaying trees release CO₂ AND fewer trees remain to photosynthesise!', '#EF4444', -168, -68],
    ['2. SOIL EROSION', 'No canopy or roots → heavy rain washes away topsoil and leached minerals!', '#F5B731', 168, -68],
    ['3. RAIN DISRUPTED', 'Fewer trees → less transpiration → fewer clouds, less rain + flash floods!', '#38BDF8', -168, 92],
    ['4. BIODIVERSITY LOSS', 'Destroys habitats & niches → species decline and extinction risk rises!', '#A78BFA', 168, 92],
  ];
  const dCardGs = dCards.map(([hd, desc, col, cx, cy]) => {
    const cg = G(defoPanel);
    E('rect', { x: cx - 156, y: cy - 66, width: 312, height: 136, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, cx, cy - 32, hd, { size: 20, weight: 800, anchor: 'middle', fill: col });
    const ls = sci11Wrap(desc, 17.5, 282, FB, 700);
    ls.forEach((ln, k) => T(cg, cx, cy + 2 + k * 23, ln, { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return cg;
  });

  // 3. Animated Enhanced Greenhouse Effect (ghg + ghgtrap)
  const ghgPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, ghgPanel);
  T(ghgPanel, 0, -184, 'THE ENHANCED GREENHOUSE EFFECT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Greenhouse gas atmospheric layer
  E('rect', { x: -315, y: -122, width: 630, height: 58, rx: 28, fill: 'rgba(240,106,138,0.22)', stroke: '#FB7185', 'stroke-width': 3, 'stroke-dasharray': '10 6' }, ghgPanel);
  T(ghgPanel, 0, -86, 'GREENHOUSE GASES: CO₂  ·  Methane (CH₄)  ·  H₂O vapour', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Earth's surface
  E('path', { d: 'M-315,96 Q0,48 315,96 L315,134 L-315,134 Z', fill: '#15803D', stroke: '#56D69B', 'stroke-width': 3 }, ghgPanel);
  T(ghgPanel, 0, 114, "EARTH'S SURFACE (warms up)", { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Short-wave sunlight coming IN
  arrow(ghgPanel, -210, -162, -165, 62, { color: '#FFE45C', width: 5, head: 13 });
  T(ghgPanel, -242, -16, 'Incoming\nsunlight', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 20 });
  // Outgoing infrared UP -> absorbed -> re-radiated BACK DOWN
  const irUp = arrow(ghgPanel, -20, 62, 18, -62, { color: '#FF6B6B', width: 5.5, head: 14 });
  const irDown = arrow(ghgPanel, 45, -62, 118, 62, { color: '#FF8A3D', width: 5.5, head: 14 });
  T(ghgPanel, 128, -22, 'Absorb outgoing **IR**\n& re-radiate back!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', lh: 22 });
  const ghgTrapChip = chip(ghgPanel, '✗ NOT O₂/N₂  ·  ✗ NOT Ozone Hole  ·  Warming, sea rise & extreme weather', { size: 15, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(ghgTrapChip, 0, 182);

  // 4. Acid Rain vs Micro-Plastics Compare (acid + plastic)
  const cPoll = sci11Compare(d.fg,
    { title: 'ACID RAIN (SO₂ & NOₓ)', col: SCI11.gold, body: '• **Sulfur dioxide (SO₂)** & **nitrogen oxides (NOₓ)** dissolve in rain\n• **NOT mainly CO₂!**\n• Damages soils, lakes & buildings' },
    { title: 'PLASTIC POLLUTION', col: SCI11.violet, body: '• **Non-biodegradable** — persists for centuries\n• **Micro-plastics** ingested by fish & marine mammals\n• **Accumulate** up food chains!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('eut2') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('eut3') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('eut4') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('defo') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('ghg') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('ghgtrap') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('acid') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('plastic') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'sad' } } });

  d.pop(pondPanel, at('eut1') + 0.05, end('eut4') + 0.2, 780, 385);
  d.pop(defoPanel, at('defo') + 0.06, end('defo') + 0.2, 780, 385);
  d.pop(ghgPanel, at('ghg') + 0.05, end('ghgtrap') + 0.2, 780, 385);
  d.pop(cPoll, at('acid') + 0.06, end('plastic') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    // 6-Stage Eutrophication pond animation across eut1..eut4
    if (t >= at('eut1') && t <= end('eut4') + 0.3) {
      pSun.upd(t);
      const s2 = P(t, at('eut2'), 1.2, easeOut);
      const s3 = P(t, at('eut3'), 1.6, easeOut);
      const s4 = P(t, at('eut4'), 0.6, easeOut);
      // Fertiliser runoff dots flowing from farm into pond
      fertDots.forEach(fd => {
        const p = (t * 0.8 + fd.ph) % 1;
        attr(fd.el, 'cx', lerp(-235, -155, p));
        attr(fd.el, 'cy', lerp(-102, -48, p));
        fd.el.style.opacity = ((1 - s3 * 0.5) * Math.sin(p * Math.PI)).toFixed(3);
      });
      // Algal blanket grows across surface during eut2
      attr(algaeBlanket, 'width', (334 * s2).toFixed(1));
      op(algaeLbl, clamp((s2 - 0.45) * 2));
      op(sunRays, 1 - s2);
      op(blockedRays, s2);
      // Submerged plants wilt & die on eut3
      op(plantsHealthy, 1 - s3);
      op(plantsDead, s3);
      // Water darkens as bloom blocks light
      attr(waterBox, 'fill', s2 > 0.5 ? '#0C4A6E' : '#0369A1');
      // Aerobic decomposing bacteria multiply on eut3..eut4
      op(bactG, s3);
      if (s3 > 0.02) {
        bactDots.forEach(b => {
          attr(b.el, 'cx', b.bx + Math.sin(t * 4 + b.ph) * 4);
          attr(b.el, 'cy', b.by + Math.cos(t * 3.5 + b.ph) * 3);
        });
      }
      // Dissolved O2 plunges as bacteria respire aerobically!
      const o2Val = lerp(0.95, 0.1, clamp(s3 * 0.85 + s4 * 0.15));
      o2Meter.set(o2Val);
      setText(o2Pct, Math.round(o2Val * 100) + '%');
      attr(o2Pct, 'fill', o2Val < 0.35 ? '#FF6B6B' : '#56D69B');
      // Fish swim normally, then flip belly-up on eut4!
      fishes.forEach((f, idx) => {
        const dx = s4 > 0.5 ? 0 : Math.sin(t * 1.8 + idx * 2) * 16;
        const dy = s4 > 0.5 ? -36 * s4 : Math.cos(t * 2.2 + idx) * 5;
        const sy = s4 > 0.5 ? -1 : 1;
        f.g.setAttribute('transform', `translate(${(f.x + dx).toFixed(1)} ${(f.y + dy).toFixed(1)}) scale(1 ${sy})`);
      });
      op(eutTrap, P(t, mid('eut4', 0.25), 0.35, pop));
      if (t >= at('eut4') - 0.05) setText(eutStep, 'Step 6: Deoxygenation → Fish & invertebrates suffocate and die!');
      else if (t >= at('eut3') - 0.05) setText(eutStep, 'Steps 4–5: Submerged plants die → Aerobic bacteria multiply & use up O₂!');
      else if (t >= at('eut2') - 0.05) setText(eutStep, 'Steps 2–3: Algal bloom covers surface → Sunlight blocked from plants!');
      else setText(eutStep, 'Step 1: Excess nitrate & phosphate fertiliser leaches into the lake');
    }
    if (t >= at('defo') && t <= end('defo') + 0.3) {
      dCardGs.forEach((cg, i) => op(cg, P(t, at('defo') + i * 0.8, 0.4, pop)));
    }
    if (t >= at('ghg') && t <= end('ghgtrap') + 0.3) {
      irUp.set(P(t, at('ghg') + 0.3, 0.6));
      irDown.set(P(t, mid('ghg', 0.5), 0.6));
      op(ghgTrapChip, P(t, at('ghgtrap') + 0.1, 0.4, pop));
    }
  };
});
