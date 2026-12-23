/* Scene 2: Temperature, kinetic energy & denaturation. 3-phase overview, SHOWPIECE live asymmetric
   Temperature Rate Curve (10-60 C) with thermometer, moving rate tracker, kinetic collisions & warping
   active-site inset + DENATURED stamp, Reversible Cold vs Irreversible Heat compare, Q10 rule & worked calc. */
scene('temperature', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. 3-Phase exam strategy banner
  const cPhases = sci11Card(d.fg,
    '**RATE vs TEMPERATURE — DESCRIBE ALL 3 PHASES!**\n1. **Rising (below optimum):** more kinetic energy → more frequent collisions.\n2. **Peak (optimum):** maximum rate of reaction.\n3. **Falling (above optimum):** **denaturation** — quote axis values for full marks!',
    { w: 720, size: 25, tab: '3-PHASE RULE', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Unified Live Temperature Curve Dashboard (active across rise, opt, denat)
  const gTemp = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 482, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gTemp);
  const tHead = T(gTemp, 0, -190, 'RATE OF REACTION vs TEMPERATURE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Thermometer on far left of panel
  const therm = thermometer(gTemp, 210, '#FF6B6B'); tr(therm, -295, 115);
  const tempLbl = T(gTemp, -295, 168, '25 °C', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Graph area: x from -210 (0 C) to +210 (60 C) -> 7 px per C; y from +130 (rate 0) to -125 (rate max)
  const gx = deg => -210 + deg * 7;
  const gy = rate => 130 - rate * 250;
  // Asymmetric enzyme curve rate(deg) peaking at 40 C, plunging steeply by 60 C
  const rateFn = deg => {
    if (deg <= 40) return Math.pow(clamp(deg / 40), 1.55) * 0.95 + 0.03;
    return Math.max(0, 0.98 * (1 - Math.pow(clamp((deg - 40) / 20), 1.75)));
  };

  // Phase shading bands
  const bandRise = E('rect', { x: gx(10), y: -135, width: gx(37) - gx(10), height: 265, fill: 'rgba(56,189,248,0.12)' }, gTemp);
  const bandDenat = E('rect', { x: gx(43), y: -135, width: gx(60) - gx(43), height: 265, fill: 'rgba(239,68,68,0.14)' }, gTemp);

  // Axes & ticks
  E('line', { x1: -210, y1: 130, x2: 230, y2: 130, stroke: '#94A3B8', 'stroke-width': 3 }, gTemp);
  E('line', { x1: -210, y1: 130, x2: -210, y2: -140, stroke: '#94A3B8', 'stroke-width': 3 }, gTemp);
  [10, 20, 30, 40, 50, 60].forEach(deg => {
    const x = gx(deg);
    E('line', { x1: x, y1: 130, x2: x, y2: 138, stroke: '#94A3B8', 'stroke-width': 2 }, gTemp);
    T(gTemp, x, 158, String(deg), { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  T(gTemp, 10, 188, 'Temperature (°C)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(gTemp, -238, -5, 'Rate', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Build smooth curve path
  const pts = [];
  for (let deg = 5; deg <= 60; deg += 2.5) pts.push([gx(deg), gy(rateFn(deg))]);
  E('path', { d: openPath(pts), fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, gTemp);

  // Optimum dashed line at 40 C
  const optLine = G(gTemp);
  E('line', { x1: gx(40), y1: gy(rateFn(40)), x2: gx(40), y2: 130, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, optLine);
  T(optLine, gx(40), -142, 'Optimum (~37–40 °C)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Live tracker dot on curve
  const dotHalo = E('circle', { r: 22, fill: glow('#FFE45C') }, gTemp);
  const dot = E('circle', { r: 9, fill: '#FFE45C', stroke: '#0C1826', 'stroke-width': 3 }, gTemp);

  // Right-side live Active-Site Status inset (x: 242..340, y: -125..125)
  const inset = G(gTemp); tr(inset, 286, -10);
  E('rect', { x: -56, y: -115, width: 112, height: 230, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#475569', 'stroke-width': 2.5 }, inset);
  T(inset, 0, -86, 'ACTIVE SITE', { size: 15, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const siteIntact = G(inset);
  E('path', { d: 'M-36,-42 L36,-42 L36,-16 L12,0 L36,16 L36,42 L-36,42 Z', fill: '#0F766E', stroke: '#2DD4BF', 'stroke-width': 3 }, siteIntact);
  E('path', { d: 'M14,0 L38,-14 L38,14 Z', fill: '#F5B731', stroke: '#FFE45C', 'stroke-width': 2 }, siteIntact);
  T(siteIntact, 0, 74, 'INTACT\nFIT ✓', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 20 });

  const siteWarp = G(inset);
  E('path', { d: 'M-34,-38 Q4,-52 36,-32 L26,-6 L40,18 Q24,48 -30,38 Z', fill: '#7F1D1D', stroke: '#FF6B6B', 'stroke-width': 3 }, siteWarp);
  E('path', { d: 'M24,-22 L46,-34 L46,-10 Z', fill: '#F5B731', opacity: 0.75, transform: 'rotate(26 35 -22)' }, siteWarp);
  T(siteWarp, 0, 74, 'WARPED!\nNO FIT ✗', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B', lh: 20 });

  // Phase callout pills overlaid cleanly below graph
  const pRise = chip(gTemp, 'KE ↑ → More frequent successful collisions!', { size: 18, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' }); tr(pRise, 25, 218);
  const pOpt = chip(gTemp, 'Human ~37 °C  ·  Some hot-spring bacteria > 70 °C!', { size: 18, fill: '#451A03', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' }); tr(pOpt, 25, 218);
  const pDen = chip(gTemp, 'Bonds break → Active site changes → DENATURED!', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' }); tr(pDen, 25, 218);

  const stmpKill = sci11Stamp(d.fg, 'DENATURED · NEVER KILLED!', '#EF4444');

  // 3. Reversible Cold vs Irreversible Heat compare
  const cCool = sci11Compare(d.fg,
    { title: 'LOW TEMP — REVERSIBLE', col: '#38BDF8', body: '4 °C fridge / −10 °C / −80 °C:\n• Only slows molecular collisions.\n• Active site stays **INTACT**.\n• Warming **restores activity**!' },
    { title: 'HIGH TEMP — IRREVERSIBLE', col: '#FF6B6B', body: '60 °C – 80 °C overheating:\n• Bonds break **permanently**.\n• Active site changes shape.\n• Cooling to 37 °C **NEVER recovers**!' },
    { w: 730 });

  // 4. Q10 definition card
  const cQ10 = sci11Card(d.fg,
    '**Q₁₀ = Rate at (T + 10 °C)  ÷  Rate at T**\n• Measures how fast rate increases per **10 °C** temperature rise.\n• For many enzymes below optimum: **Q₁₀ ≈ 2** (rate roughly **doubles** every 10 °C!).',
    { w: 720, size: 26, tab: 'Q₁₀ · BEYOND 4BI1', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 5. Q10 worked calculation (6 units at 20 C -> 12 at 30 C -> 24 at 40 C)
  const sQ10 = sci11Steps(d.fg, 'WORKED EXAMPLE: Q₁₀ = 2 (TWO 10 °C STEPS)', [
    ['GIVEN', 'Rate at **20 °C = 6 units**  ·  **Q₁₀ = 2**'],
    ['INTERVALS', '20 °C → 40 °C is **two** 10 °C steps'],
    ['20 → 30 °C', '6 × 2 = **12 units**'],
    ['30 → 40 °C', '12 × 2 = **24 units**  (ignoring denaturation)'],
  ], { w: 730, stroke: SCI11.gold });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rise') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('opt') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('denat') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('cool') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('q10') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('q10calc') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } });

  d.pop(cPhases, at('phases') + 0.06, end('phases') + 0.2, 780, 365);
  d.pop(gTemp, at('rise') + 0.05, end('denat') + 0.2, 780, 385);
  d.pop(stmpKill, mid('denat', 0.56), end('denat') + 0.2, 725, 315, 0.78);
  d.pop(cCool, at('cool') + 0.06, end('cool') + 0.2, 785, 380);
  d.pop(cQ10, at('q10') + 0.06, end('q10') + 0.2, 780, 365);
  d.pop(sQ10, at('q10calc') + 0.05, end('q10calc') + 0.3, 780, 385);
  d.shake(mid('denat', 0.56), 7);

  return t => {
    d.upd(t);
    if (t >= at('rise') - 0.05 && t <= end('denat') + 0.3) {
      let deg = 10;
      if (t < at('opt')) {
        const f = clamp((t - at('rise')) / Math.max(0.1, end('rise') - at('rise')));
        deg = lerp(10, 37, ease(f));
        setText(tHead, 'PHASE 1: RISING KINETIC ENERGY (10–37 °C)');
        op(bandRise, 1); op(bandDenat, 0.2); op(optLine, 0.35);
        op(pRise, 1); op(pOpt, 0); op(pDen, 0);
        op(siteIntact, 1); op(siteWarp, 0);
      } else if (t < at('denat')) {
        const f = clamp((t - at('opt')) / Math.max(0.1, end('opt') - at('opt')));
        deg = lerp(37, 40, ease(f));
        setText(tHead, 'PHASE 2: OPTIMUM TEMPERATURE (MAX RATE)');
        op(bandRise, 0.25); op(bandDenat, 0.2); op(optLine, 1);
        op(pRise, 0); op(pOpt, 1); op(pDen, 0);
        op(siteIntact, 1); op(siteWarp, 0);
      } else {
        const f = clamp((t - at('denat')) / Math.max(0.1, end('denat') - at('denat')));
        deg = lerp(41, 60, ease(f));
        setText(tHead, 'PHASE 3: DENATURATION CLIFF (ABOVE OPTIMUM)');
        op(bandRise, 0.15); op(bandDenat, 1); op(optLine, 0.5);
        op(pRise, 0); op(pOpt, 0); op(pDen, 1);
        op(siteIntact, f < 0.25 ? 1 : 0); op(siteWarp, f >= 0.25 ? 1 : 0);
        if (t >= mid('denat', 0.56)) stmpKill.set(P(t, mid('denat', 0.56), 0.32, linear));
      }
      therm.set(clamp((deg - 5) / 60));
      setText(tempLbl, `${Math.round(deg)} °C`);
      const dx = gx(deg), dy = gy(rateFn(deg));
      tr(dot, dx, dy); tr(dotHalo, dx, dy, 0.9 + 0.18 * wave(t, 1.1));
    }
    if (t >= at('q10calc') && t <= end('q10calc') + 0.3) {
      const f = clamp((t - at('q10calc')) / Math.max(0.1, end('q10calc') - at('q10calc')));
      sQ10.step(1 + f * 3.6);
    }
  };
});
