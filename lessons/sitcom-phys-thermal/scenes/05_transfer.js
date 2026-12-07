/* Scene 5: Thermal conduction (metal rod vibrating ions + zipping free delocalised electrons),
   trapped-air insulation, animated convection beaker ("less dense", never "lighter"), coastal
   sea/land breezes, dull black vs shiny silver IR radiation, and Vacuum (Thermos) Flask cutaway. */
scene('transfer', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. SHOWPIECE: Metal Rod Conduction (Lattice Ions + Free Delocalised Electrons)
  const gCond = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: '#FB923C', 'stroke-width': 4 }, gCond);
  T(gCond, 0, -174, 'THERMAL CONDUCTION — FREE ELECTRONS RACE AHEAD!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Copper rod bar
  E('rect', { x: -305, y: -64, width: 610, height: 118, rx: 14, fill: linGrad('#991B1B', '#1E3A5F', false), stroke: '#CBD5E1', 'stroke-width': 3.5 }, gCond);
  T(gCond, -270, -80, 'HOT END', { size: 19, weight: 800, fill: '#FB7185' });
  T(gCond, 270, -80, 'COOL END', { size: 19, weight: 800, anchor: 'end', fill: '#38BDF8' });
  // Positive lattice ions (2 rows x 7 cols)
  const ions = [];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 7; c++) {
      const bx = -245 + c * 82, by = -28 + r * 48;
      const ion = E('circle', { cx: bx, cy: by, r: 16, fill: ball('#94A3B8', '#475569'), stroke: '#E2E8F0', 'stroke-width': 2 }, gCond);
      ions.push({ el: ion, bx, by, hot: 1 - c / 6, ph: c * 1.1 + r * 2.3 });
    }
  }
  // Zipping golden free delocalised electrons
  const elecs = [];
  const rrE = rng(91);
  for (let i = 0; i < 10; i++) {
    elecs.push({
      el: E('circle', { r: 6.5, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 1.5 }, gCond),
      ph: rrE(), y: -46 + rrE() * 84, sp: 0.35 + rrE() * 0.25
    });
  }
  T(gCond, 0, 96, '**Non-metals (wood):** slow lattice vibration ONLY', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FCA5A5', font: FB });
  T(gCond, 0, 134, '**Metals (copper):** **FREE (delocalised) electrons** carry KE rapidly!', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gCond, 0, 174, 'Needs particles — ZERO conduction in a vacuum!', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // 2. Trapped Air Insulation Card
  const cTrapAir = sci11Card(d.fg,
    '**WHY TRAPPED AIR IS A SUPER INSULATOR:**\n• Wool, loft glass-fibre, cavity foam, & double glazing all **trap tiny pockets of air**.\n• Air molecules sit far apart → **poor conductor**.\n• Trapped pockets stop bulk movement → **prevents convection currents**!',
    { w: 720, size: 23, tab: 'TRAPPED AIR', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#56D69B' });

  // 3. SHOWPIECE: Animated Convection Current Beaker
  const gConv = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI11.sky, 'stroke-width': 4 }, gConv);
  T(gConv, 0, -180, 'THERMAL CONVECTION — FLUIDS ONLY (LESS DENSE RISES!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Beaker on left
  E('rect', { x: -305, y: -120, width: 280, height: 220, rx: 10, fill: '#0C2D48', stroke: '#CFE7F5', 'stroke-width': 4 }, gConv);
  E('rect', { x: -305, y: 106, width: 280, height: 24, rx: 6, fill: '#EF4444' }, gConv);
  T(gConv, -165, 123, 'HEAT SOURCE', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Animated rising hot & sinking cool flow arrows
  arrow(gConv, -245, 76, -245, -82, { color: '#FB7185', width: 6, head: 14 });
  arrow(gConv, -230, -90, -95, -90, { color: '#FFE45C', width: 5, head: 12 });
  arrow(gConv, -85, -82, -85, 76, { color: '#38BDF8', width: 6, head: 14 });
  arrow(gConv, -95, 84, -230, 84, { color: '#38BDF8', width: 5, head: 12 });
  const convDots = [];
  for (let i = 0; i < 8; i++) convDots.push(E('circle', { r: 7, fill: '#FFE45C' }, gConv));
  T(gConv, -262, -4, 'RISES', { size: 14, weight: 800, anchor: 'end', fill: '#FB7185' });
  T(gConv, -66, -4, 'SINKS', { size: 14, weight: 800, anchor: 'start', fill: '#38BDF8' });
  // Right mechanism checklist
  T(gConv, 165, -84, '**3-Step Mark Scheme:**', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });
  T(gConv, 10, -40, '1. Heated fluid **expands** →\n   **DENSITY DECREASES**\n2. Less dense warm fluid **rises**\n3. Cooler, **denser** fluid **sinks**\n   → circulating **convection**\n   **current**!', { size: 18.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });
  const cNoLight = chip(gConv, '✗ NEVER write "becomes lighter" — write LESS DENSE!', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' });
  tr(cNoLight, 0, 174);

  // 4. Sea Breeze vs Land Breeze + Floor Heater
  const cBreeze = sci11Compare(d.fg,
    { title: 'DAY: SEA BREEZE', col: '#38BDF8',
      body: 'Land warms **faster** than sea (lower c).\n\nWarm air **rises** over land → cool sea air flows **sea → land**!' },
    { title: 'NIGHT: LAND BREEZE', col: '#A78BFA',
      body: 'Land cools **faster**; sea stays warmer.\n\nWarm air **rises** over sea → breeze blows **land → sea**!\n(Heaters go low so warm air rises!)' },
    { w: 730 });

  // 5. Thermal Radiation — Dull Black vs Shiny Silver
  const gRad = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gRad);
  T(gRad, 0, -174, 'THERMAL RADIATION — INFRARED EM WAVES (VACUUM OK!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Dull black left
  E('rect', { x: -325, y: -118, width: 305, height: 245, rx: 16, fill: '#111827', stroke: '#FB7185', 'stroke-width': 3.5 }, gRad);
  T(gRad, -172, -82, 'DULL (MATT) BLACK', { size: 20, weight: 800, anchor: 'middle', fill: '#FB7185' });
  const irBlk = sineWave(gRad, { w: 220, amp: 14, wl: 44, color: '#FB7185', width: 4 });
  tr(irBlk, -282, -24);
  T(gRad, -172, 26, '**BEST EMITTER**\n& **BEST ABSORBER**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', lh: 28 });
  T(gRad, -172, 96, 'Used on solar water panels!', { size: 17, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });
  // Shiny silver right
  E('rect', { x: 20, y: -118, width: 305, height: 245, rx: 16, fill: linGrad('#475569', '#1E293B', true), stroke: '#E2E8F0', 'stroke-width': 3.5 }, gRad);
  T(gRad, 172, -82, 'SHINY SILVER / WHITE', { size: 20, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  arrow(gRad, 75, -40, 162, -16, { color: '#38BDF8', width: 4, head: 11 });
  arrow(gRad, 162, -16, 268, -46, { color: '#56D69B', width: 4, head: 11 });
  T(gRad, 172, 26, '**POOREST EMITTER**\n& **BEST REFLECTOR**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', lh: 28 });
  T(gRad, 172, 96, 'Reflects IR back inside!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(gRad, 0, 174, 'Travels through **VACUUM** (Sun → Earth) · Hotter objects emit more IR!', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 6. SHOWPIECE: Vacuum (Thermos) Flask Cutaway
  const gFlask = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI11.gold, 'stroke-width': 4 }, gFlask);
  T(gFlask, 0, -186, 'VACUUM (THERMOS) FLASK — ALL 3 MODES BLOCKED!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Flask cross-section on left
  E('rect', { x: -292, y: -96, width: 172, height: 244, rx: 22, fill: '#07131E', stroke: '#94A3B8', 'stroke-width': 5 }, gFlask);
  // Inner silvered vessel with hot drink
  E('rect', { x: -268, y: -74, width: 124, height: 196, rx: 14, fill: '#1E293B', stroke: '#E2E8F0', 'stroke-width': 4 }, gFlask);
  E('rect', { x: -262, y: -20, width: 112, height: 136, rx: 10, fill: '#DC2626', opacity: 0.78 }, gFlask);
  T(gFlask, -206, 56, 'HOT\nDRINK', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 22 });
  // Plastic stopper on top
  E('rect', { x: -242, y: -130, width: 72, height: 38, rx: 8, fill: '#F59E0B', stroke: '#FFE45C', 'stroke-width': 3 }, gFlask);
  // Callouts on right
  const f1 = labelLine(gFlask, -65, -106, -170, -112, '**Plastic stopper:** cuts top loss', { size: 19, fill: '#FDE68A', line: '#F59E0B', anchor: 'start' });
  const f2 = labelLine(gFlask, -65, -22, -130, -22, '**Vacuum gap:** stops CONDUCTION', { size: 19, fill: '#38BDF8', line: '#38BDF8', anchor: 'start' });
  T(gFlask, -46, 6, '& CONVECTION (no particles!)', { size: 18, weight: 800, fill: '#7DD3FC', font: FB });
  const f3 = labelLine(gFlask, -65, 76, -144, 76, '**Silvered walls:** cut RADIATION', { size: 19, fill: '#56D69B', line: '#56D69B', anchor: 'start' });
  T(gFlask, -46, 104, '(poor emitter + good reflector)', { size: 18, weight: 800, fill: '#86EFAC', font: FB });
  const cNoVacRad = chip(gFlask, '✗ Vacuum NEVER stops radiation — SILVERED WALLS do!', { size: 18.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' });
  tr(cNoVacRad, 0, 186);

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('trapair') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('conv') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('breeze') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rad') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('flask') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(gCond, at('cond') + 0.05, end('cond') + 0.2, 780, 385);
  d.pop(cTrapAir, at('trapair') + 0.06, end('trapair') + 0.2, 780, 380);
  d.pop(gConv, at('conv') + 0.05, end('conv') + 0.2, 780, 385);
  d.pop(cBreeze, at('breeze') + 0.06, end('breeze') + 0.2, 780, 385);
  d.pop(gRad, at('rad') + 0.05, end('rad') + 0.2, 780, 385);
  d.pop(gFlask, at('flask') + 0.05, end('flask') + 0.35, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('cond') && t <= end('cond') + 0.3) {
      ions.forEach(ion => {
        const amp = 1.5 + ion.hot * 6.5;
        attr(ion.el, 'cx', ion.bx + Math.sin(t * 20 + ion.ph) * amp);
        attr(ion.el, 'cy', ion.by + Math.cos(t * 22 + ion.ph) * amp);
      });
      elecs.forEach(e => {
        const p = (t * e.sp + e.ph) % 1;
        attr(e.el, 'cx', lerp(-295, 295, p));
        attr(e.el, 'cy', e.y + Math.sin(t * 8 + e.ph * 10) * 6);
      });
    }
    if (t >= at('conv') && t <= end('conv') + 0.3) {
      // Loop dots clockwise: up left (-245, 84 -> -90), right top (-245 -> -85, -90), down right (-85, -90 -> 84), left bottom
      convDots.forEach((dot, i) => {
        const p = ((t * 0.22 + i / 8) % 1) * 4;
        let x, y, col;
        if (p < 1) { x = -245; y = lerp(84, -90, p); col = '#FB7185'; }
        else if (p < 2) { x = lerp(-245, -85, p - 1); y = -90; col = '#FFE45C'; }
        else if (p < 3) { x = -85; y = lerp(-90, 84, p - 2); col = '#38BDF8'; }
        else { x = lerp(-85, -245, p - 3); y = 84; col = '#7DD3FC'; }
        attr(dot, 'cx', x); attr(dot, 'cy', y); attr(dot, 'fill', col);
      });
    }
    if (t >= at('rad') && t <= end('rad') + 0.3) {
      irBlk.set({ phase: t * 1.4 });
    }
    if (t >= at('flask')) {
      f1.set(P(t, at('flask') + 0.1, 0.35, linear));
      f2.set(P(t, mid('flask', 0.22), 0.35, linear));
      f3.set(P(t, mid('flask', 0.52), 0.35, linear));
    }
  };
});
