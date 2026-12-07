/* Scene 5: Mains Electricity, UK 3-Pin Plug & Safety.
   Animated d.c. vs a.c. Oscilloscope (230 V, 50 Hz) ->
   SHOWPIECE UK 3-Pin Plug Cutaway (Live Brown + Fuse, Neutral Blue, Earth Green/Yellow Striped) ->
   Why Fuse & Switch Go in LIVE Wire -> Fuse Rating Selector (1,200 W ÷ 230 V = 5.2 A -> 13 A!) ->
   SHOWPIECE Animated Earth + Live-Wire Fuse Surge Protection Cutaway ->
   Double Insulation (Class II Plastic Hair Dryer + Double-Square Symbol) -> Circuit Breaker vs RCD (30 mA). */
scene('safety', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('mole'); d.who('cell');

  // 1. Animated d.c. vs a.c. Oscilloscope ('acdc')
  const scopePanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, scopePanel);
  T(scopePanel, 0, -176, 'DIRECT CURRENT (d.c.)  vs  ALTERNATING CURRENT (a.c.)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Top trace: d.c. steady line
  E('rect', { x: -326, y: -144, width: 652, height: 122, rx: 14, fill: '#081726', stroke: '#38BDF8', 'stroke-width': 2.5 }, scopePanel);
  E('line', { x1: -296, y1: -62, x2: 296, y2: -62, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, scopePanel);
  E('line', { x1: -296, y1: -104, x2: 296, y2: -104, stroke: '#38BDF8', 'stroke-width': 5 }, scopePanel);
  T(scopePanel, -296, -118, 'd.c. (Cells & Batteries): Steady, ONE direction only', { size: 16.5, weight: 800, fill: '#38BDF8' });
  T(scopePanel, 286, -42, '0 V', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8' });

  // Bottom trace: a.c. animated sine wave
  E('rect', { x: -326, y: -4, width: 652, height: 148, rx: 14, fill: '#081726', stroke: '#F5B731', 'stroke-width': 2.5 }, scopePanel);
  E('line', { x1: -296, y1: 72, x2: 296, y2: 72, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, scopePanel);
  const acWave = sineWave(scopePanel, { w: 592, amp: 44, wl: 148, color: '#F5B731', width: 5 });
  tr(acWave, -296, 72);
  T(scopePanel, -296, 20, 'a.c. (Generators & Mains): Repeatedly REVERSES direction', { size: 16.5, weight: 800, fill: '#FFE45C' });
  const mainsChip = chip(scopePanel, 'UK / SINGAPORE MAINS:  230 V a.c.  ·  50 Hz  (easy for transformers!)', { size: 17.5, fill: '#0F2433', stroke: SCI11.gold, sw: 2.5, color: '#FFFFFF' });
  tr(mainsChip, 0, 178);

  // 2. SHOWPIECE UK 3-Pin Plug Safety Cutaway ('plug')
  const plugPanel = G(d.fg);
  E('rect', { x: -358, y: -226, width: 716, height: 452, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, plugPanel);
  T(plugPanel, 0, -184, 'UK 3-PIN PLUG WIRING CUTAWAY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Plug casing shell centered around x = -30
  E('path', { d: 'M-190,-112 Q-190,-148 -150,-148 L90,-148 Q130,-148 130,-112 L130,118 Q130,154 90,154 L-150,154 Q-190,154 -190,118 Z', fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 4 }, plugPanel);
  // Top Earth Pin (green/yellow striped!)
  E('rect', { x: -46, y: -136, width: 32, height: 42, rx: 5, fill: '#E2E8F0', stroke: '#475569', 'stroke-width': 2.5 }, plugPanel);
  E('line', { x1: -30, y1: -94, x2: -30, y2: 68, stroke: '#22C55E', 'stroke-width': 11, 'stroke-linecap': 'round' }, plugPanel);
  E('line', { x1: -30, y1: -94, x2: -30, y2: 68, stroke: '#FACC15', 'stroke-width': 11, 'stroke-dasharray': '12 12' }, plugPanel);
  // Bottom-Left Neutral Pin (BLUE)
  E('rect', { x: -162, y: 20, width: 36, height: 32, rx: 5, fill: '#E2E8F0', stroke: '#475569', 'stroke-width': 2.5 }, plugPanel);
  E('path', { d: 'M-126,36 Q-80,36 -48,76 L-48,118', fill: 'none', stroke: '#38BDF8', 'stroke-width': 10, 'stroke-linecap': 'round' }, plugPanel);
  // Bottom-Right Live Pin (BROWN) with FUSE in series!
  E('rect', { x: 66, y: 20, width: 36, height: 32, rx: 5, fill: '#E2E8F0', stroke: '#475569', 'stroke-width': 2.5 }, plugPanel);
  E('rect', { x: 68, y: -62, width: 32, height: 74, rx: 6, fill: '#FEF3C7', stroke: '#F59E0B', 'stroke-width': 3 }, plugPanel);
  E('line', { x1: 84, y1: -54, x2: 84, y2: 4, stroke: '#B45309', 'stroke-width': 3 }, plugPanel);
  T(plugPanel, 84, -22, 'FUSE', { size: 11, weight: 800, anchor: 'middle', fill: '#78350F' });
  E('path', { d: 'M84,12 L84,20 M84,-62 Q84,-86 44,-86 Q10,-86 -12,76 L-12,118', fill: 'none', stroke: '#B45309', 'stroke-width': 10, 'stroke-linecap': 'round' }, plugPanel);
  // Cable grip
  E('rect', { x: -72, y: 108, width: 84, height: 26, rx: 6, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2.5 }, plugPanel);
  T(plugPanel, -30, 126, 'CABLE GRIP', { size: 11, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Outer flex cable exiting bottom
  E('rect', { x: -46, y: 134, width: 32, height: 44, rx: 4, fill: '#334155' }, plugPanel);

  // Crisp callout labels on right & left
  T(plugPanel, 152, -110, 'EARTH (top)', { size: 17.5, weight: 800, fill: '#56D69B' });
  T(plugPanel, 152, -88, 'Green & Yellow\nMetal case → 0 V', { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
  T(plugPanel, 152, -2, 'LIVE (right)', { size: 17.5, weight: 800, fill: '#F59E0B' });
  T(plugPanel, 152, 20, 'Brown · 230 V a.c.\nFUSE sits HERE!', { size: 14.5, weight: 700, fill: '#FFE45C', font: FB });
  T(plugPanel, -334, 8, 'NEUTRAL (left)', { size: 17.5, weight: 800, fill: '#38BDF8' });
  T(plugPanel, -334, 30, 'Blue · ~0 V\nCompletes loop', { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });

  // 3. Why Fuse & Switch Go in LIVE Wire ('livefuse')
  const liveComp = sci11Compare(d.fg,
    { title: '✗ FUSE IN NEUTRAL WIRE', col: '#EF4444', body: '• Fuse melts and current stops...\n• **BUT** the appliance is STILL wired directly to the **230 V LIVE** wire!\n• Touching it can give a **LETHAL SHOCK**!' },
    { title: '✓ FUSE & SWITCH IN LIVE', col: '#56D69B', body: '• Thin fuse wire melts on excess current\n• Appliance is **COMPLETELY ISOLATED** from dangerous **230 V**!\n• Both fuse AND switch go in **LIVE**!' },
    { w: 724 }
  );

  // 4. Fuse Rating Selector ('fuserate')
  const fusePanel = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, fusePanel);
  T(fusePanel, 0, -168, 'CHOOSING A FUSE RATING  (JUST ABOVE NORMAL I)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const kCalc = chip(fusePanel, '1,200 W Kettle at 230 V:   I = P ÷ V = 1,200 ÷ 230 ≈ 5.2 A', { size: 19, fill: '#0F2433', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' });
  tr(kCalc, 0, -104);

  // Three fuse cartridges: 3 A, 5 A, 13 A
  const mkFuse = (cx, lbl, sub, col) => {
    const g = G(fusePanel); tr(g, cx, 18);
    E('rect', { x: -86, y: -62, width: 172, height: 124, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    // Cartridge graphic
    E('rect', { x: -56, y: -38, width: 112, height: 34, rx: 6, fill: '#FEF3C7', stroke: col, 'stroke-width': 2.5 }, g);
    E('rect', { x: -56, y: -38, width: 22, height: 34, rx: 4, fill: '#94A3B8' }, g);
    E('rect', { x: 34, y: -38, width: 22, height: 34, rx: 4, fill: '#94A3B8' }, g);
    T(g, 0, -15, lbl, { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, 0, 28, sub, { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
    return g;
  };
  mkFuse(-224, '3 A', '3 < 5.2 → BLOWS!', '#EF4444');
  mkFuse(0, '5 A', '5 < 5.2 → BLOWS!', '#EF4444');
  const f13 = mkFuse(224, '13 A', '✓ JUST ABOVE 5.2 A!', '#56D69B');
  const x3 = cross(fusePanel, 22, '#EF4444'); tr(x3, -224, -4);
  const x5 = cross(fusePanel, 22, '#EF4444'); tr(x5, 0, -4);
  const t13 = tick(fusePanel, 20, '#56D69B'); tr(t13, 290, -28);
  T(fusePanel, 0, 146, 'Pick the standard rating (3 A, 5 A, 13 A) JUST ABOVE normal current!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. SHOWPIECE Animated Earth + Fuse Fault Surge Chain ('earthchain')
  const surgePanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, surgePanel);
  T(surgePanel, 0, -176, '4-MARK FAULT CHAIN: EARTH WIRE + LIVE FUSE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Metal toaster box on right
  E('rect', { x: 46, y: -102, width: 254, height: 156, rx: 16, fill: 'rgba(148,163,184,0.18)', stroke: '#CBD5E1', 'stroke-width': 4 }, surgePanel);
  T(surgePanel, 173, -68, 'METAL TOASTER CASE', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Brown LIVE wire coming from left through FUSE to touching metal case
  const liveInWire = wire(surgePanel, [[-316, -64], [-186, -64]], { color: '#B45309', width: 6, dot: 6, dotColor: '#FF6B5C', spacing: 36 });
  const liveToCase = wire(surgePanel, [[-114, -64], [46, -64]], { color: '#B45309', width: 6, dot: 6, dotColor: '#FF6B5C', spacing: 36 });
  // Fuse box inline on LIVE wire
  E('rect', { x: -186, y: -82, width: 72, height: 36, rx: 6, fill: '#FEF3C7', stroke: '#F59E0B', 'stroke-width': 3 }, surgePanel);
  const fuseIntact = E('line', { x1: -178, y1: -64, x2: -122, y2: -64, stroke: '#B45309', 'stroke-width': 4 }, surgePanel);
  const fuseBlown = E('path', { d: 'M-178,-64 L-160,-64 M-140,-64 L-122,-64', stroke: '#EF4444', 'stroke-width': 4 }, surgePanel);
  T(surgePanel, -150, -94, 'LIVE FUSE', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const faultSpark = spark(surgePanel, 16, { color: '#FFE45C', seed: 4 }); tr(faultSpark, 46, -64);

  // Green/Yellow EARTH wire running from metal case down to ground symbol!
  const earthSurge = wire(surgePanel, [[173, 54], [173, 108], [-150, 108]], { color: '#22C55E', width: 6, dot: 6, dotColor: '#FFE45C', spacing: 38 });
  // Ground bars at (-176, 108)
  E('line', { x1: -186, y1: 108, x2: -150, y2: 108, stroke: '#22C55E', 'stroke-width': 4 }, surgePanel);
  E('line', { x1: -186, y1: 90, x2: -186, y2: 126, stroke: '#22C55E', 'stroke-width': 4 }, surgePanel);
  E('line', { x1: -194, y1: 96, x2: -194, y2: 120, stroke: '#22C55E', 'stroke-width': 3.5 }, surgePanel);
  E('line', { x1: -202, y1: 102, x2: -202, y2: 114, stroke: '#22C55E', 'stroke-width': 3 }, surgePanel);
  T(surgePanel, -252, 114, 'GROUND (0 V)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 4-step chain banner at bottom
  const chainBanner = chip(surgePanel, '1. Live touches case → 2. Low-R Earth SURGE → 3. Live Fuse MELTS → 4. SAFE!', { size: 16, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(chainBanner, 0, 166);
  const safeStmp = sci11Stamp(surgePanel, 'FUSE MELTED — SAFE!', '#22C55E');
  tr(safeStmp, 173, -10, 0.52);

  // 6. Double Insulation ('doubleins')
  const dblPanel = G(d.fg);
  E('rect', { x: -358, y: -210, width: 716, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, dblPanel);
  T(dblPanel, 0, -162, 'DOUBLE INSULATION  (CLASS II APPLIANCES)', { size: 21, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Left: Double-square official symbol
  E('rect', { x: -292, y: -96, width: 170, height: 170, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 3 }, dblPanel);
  E('rect', { x: -252, y: -56, width: 90, height: 90, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 5 }, dblPanel);
  E('rect', { x: -232, y: -36, width: 50, height: 50, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4.5 }, dblPanel);
  T(dblPanel, -207, 102, 'Double-Square Symbol', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right: Key facts left-aligned cleanly
  T(dblPanel, -88, -68, '• **TWO layers** of electrical insulation\n  surround all live internal wires.\n\n• Outer **plastic casing** is an insulator\n  and **CANNOT become live**!\n\n• Examples: hair dryers, plastic drills\n• **NO EARTH WIRE NEEDED!**', { size: 18, weight: 700, anchor: 'start', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 7. Circuit Breaker vs RCD ('breakers')
  const brkComp = sci11Compare(d.fg,
    { title: 'CIRCUIT BREAKER', col: '#38BDF8', body: '• **Electromagnetic switch** trips on excess current\n• **CAN BE RESET** (reusable — unlike a blown fuse!)\n• Protects wiring & circuits fast' },
    { title: 'RCD (RESIDUAL CURRENT)', col: '#56D69B', body: '• Spots tiny **~30 mA imbalance** between live & neutral wires\n• Cuts power in **MILLISECONDS**\n• Protects **PEOPLE** from lethal shock — far faster than a fuse!' },
    { w: 724 }
  );

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.98, mood: 'happy' } } })
    .shot(at('plug') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('livefuse') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.98, mood: 'annoyed' } } })
    .shot(at('fuserate') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('earthchain') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('doubleins') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('breakers') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(scopePanel, at('acdc') + 0.05, end('acdc') + 0.2, 780, 380);
  d.pop(plugPanel, at('plug') + 0.05, end('plug') + 0.2, 780, 380);
  d.pop(liveComp, at('livefuse') + 0.05, end('livefuse') + 0.2, 780, 375);
  d.pop(fusePanel, at('fuserate') + 0.05, end('fuserate') + 0.2, 785, 378);
  d.pop(surgePanel, at('earthchain') + 0.05, end('earthchain') + 0.2, 780, 380);
  d.pop(dblPanel, at('doubleins') + 0.05, end('doubleins') + 0.2, 785, 375);
  d.pop(brkComp, at('breakers') + 0.05, end('breakers') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('acdc') && t <= end('acdc') + 0.3) {
      acWave.set({ phase: t * 0.9 });
    }
    if (t >= at('fuserate') && t <= end('fuserate') + 0.3) {
      op(x3, P(t, mid('fuserate', 0.48), 0.25, pop));
      op(x5, P(t, mid('fuserate', 0.58), 0.25, pop));
      op(t13, P(t, mid('fuserate', 0.72), 0.3, pop));
    }
    if (t >= at('earthchain') && t <= end('earthchain') + 0.3) {
      const melted = t >= mid('earthchain', 0.62);
      op(fuseIntact, melted ? 0 : 1);
      op(fuseBlown, melted ? 1 : 0);
      liveInWire.set(melted ? 0 : 1);
      liveToCase.set(melted ? 0 : 1);
      earthSurge.set(melted ? 0 : 1);
      if (!melted) {
        liveInWire.upd(t, 150);
        liveToCase.upd(t, 150);
        earthSurge.upd(t, 175);
        faultSpark.upd(t);
      }
      op(faultSpark, melted ? 0 : 1);
      safeStmp.set(melted ? P(t, mid('earthchain', 0.64), 0.35, linear) : 0);
    }
  };
});
