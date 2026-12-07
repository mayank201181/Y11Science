/* Scene 1: The Solar System & comet orbits.
   1. Animated Nebula Collapse & Accretion Disc (~4.6 billion years ago).
   2. Animated 8-Planet Lineup (Rocky Inner | Asteroid Belt | Gas/Ice Outer + Moon satellite).
   3. Outward Trends Dashboard (Period ↑ 88 d -> 165 yr, Speed ↓, Temp ↓ + Venus atmosphere exception).
   4. Showpiece: Animated Circular Planet Orbit vs Highly Elliptical Comet Orbit (Sun at ONE focus,
      live perihelion speedup + GPE/KE bars + comet tail ALWAYS pointing radially AWAY from Sun!). */
scene('solar', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Nebula Collapse & Accretion Disc
  const gNeb = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gNeb);
  T(gNeb, 0, -172, 'SOLAR SYSTEM FORMATION · ~4.6 BILLION YEARS AGO', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -328, y: -144, width: 656, height: 224, rx: 14, fill: '#071120', stroke: '#A78BFA', 'stroke-width': 2.5 }, gNeb);
  const swirlG = G(gNeb); tr(swirlG, 0, -32);
  E('ellipse', { rx: 210, ry: 78, fill: glow('#A78BFA'), opacity: 0.45 }, swirlG);
  E('ellipse', { rx: 180, ry: 60, fill: 'none', stroke: '#C4B5FD', 'stroke-width': 3, 'stroke-dasharray': '14 10', opacity: 0.7 }, swirlG);
  E('ellipse', { rx: 118, ry: 40, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '10 8', opacity: 0.75 }, swirlG);
  const nebSun = E('circle', { r: 30, fill: ball('#FFE066', '#F59E0B') }, swirlG);
  const dustDots = [];
  const rr = rng(37);
  for (let i = 0; i < 16; i++) {
    const rad = 58 + rr() * 135, ang = rr() * TAU;
    const dot = E('circle', { r: 4 + rr() * 4.5, fill: i % 2 ? '#38BDF8' : '#FDE68A' }, swirlG);
    dustDots.push({ dot, rad, ang, sp: 0.6 + (160 / rad) * 0.35 });
  }
  T(gNeb, 0, 122, '**Nebula:** rotating cloud of gas & dust pulled inward by gravity', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#C4B5FD', font: FB });
  T(gNeb, 0, 158, 'Most mass → **Sun**  ·  Disc clumps by **ACCRETION** → planets & moons!', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 2. Eight Planets in Order + Asteroid Belt + Moon
  const gOrd = G(d.fg);
  E('rect', { x: -355, y: -218, width: 710, height: 436, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gOrd);
  T(gOrd, 0, -174, 'THE EIGHT PLANETS IN ORDER FROM THE SUN', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -332, y: -144, width: 664, height: 226, rx: 14, fill: '#071222', stroke: '#334155', 'stroke-width': 2.5 }, gOrd);
  // Left Sun cleanly inside inner space box (-332..+332)
  E('circle', { cx: -296, cy: -32, r: 32, fill: ball('#FFE066', '#F59E0B') }, gOrd);
  T(gOrd, -296, -26, 'Sun', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Planets array: [name, x, r, col, dk]
  const planets = [
    ['Mer', -246, 8, '#CBD5E1', '#64748B'],
    ['Ven', -196, 12, '#FDE68A', '#D97706'],
    ['Ear', -142, 13, '#38BDF8', '#0284C7'],
    ['Mar', -90, 10, '#FB7185', '#BE123C'],
    ['Jup', 48, 28, '#FDBA74', '#C2410C'],
    ['Sat', 132, 22, '#FDE68A', '#B45309'],
    ['Ura', 214, 17, '#5EEAD4', '#0F766E'],
    ['Nep', 284, 17, '#60A5FA', '#1D4ED8'],
  ];
  // Asteroid belt band between Mars (-90) and Jupiter (48)
  E('rect', { x: -58, y: -124, width: 58, height: 184, rx: 8, fill: 'rgba(148,163,184,0.12)', stroke: '#64748B', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, gOrd);
  const rBelt = rng(91);
  for (let i = 0; i < 14; i++) E('circle', { cx: -50 + rBelt() * 42, cy: -110 + rBelt() * 155, r: 2.5 + rBelt() * 2, fill: '#94A3B8' }, gOrd);
  T(gOrd, -29, 46, 'Asteroid\nBelt', { size: 13, weight: 800, anchor: 'middle', fill: '#CBD5E1', lh: 15 });

  // Saturn ring
  E('ellipse', { cx: 132, cy: -32, rx: 38, ry: 10, fill: 'none', stroke: '#FDE68A', 'stroke-width': 4, opacity: 0.78, transform: 'rotate(-14 132 -32)' }, gOrd);
  planets.forEach(([nm, px, pr, col, dk]) => {
    E('circle', { cx: px, cy: -32, r: pr, fill: ball(col, dk) }, gOrd);
    T(gOrd, px, 22, nm, { size: 17, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  });
  // Animated orbiting Moon around Earth (-142, -32)
  const ordMoon = E('circle', { cx: -142, cy: -54, r: 4.5, fill: '#F8FAFC' }, gOrd);
  T(gOrd, -168, -110, 'INNER: Small, rocky, dense', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gOrd, 168, -110, 'OUTER: Large, gas/ice, less dense', { size: 16, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(gOrd, 0, 122, '**Moons:** natural satellites held in orbit around planets by gravity', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(gOrd, 0, 158, 'Order: **M · V · E · M**  |  Asteroid Belt  |  **J · S · U · N**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  // 3. Outward Trends Dashboard
  const gTr = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gTr);
  T(gTr, 0, -172, 'OUTWARD PLANETARY TRENDS (MOVING AWAY FROM SUN)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const trRows = [
    ['ORBITAL PERIOD ↑', 'Mercury **88 days** → Neptune **165 years**', '#38BDF8', -100],
    ['ORBITAL SPEED ↓', 'Slower outward — weaker Sun gravity', '#56D69B', -12],
    ['SURFACE TEMP ↓', 'Colder outward — weaker Sun radiation', '#F06A8A', 76],
  ];
  trRows.forEach(([tag, desc, col, cy]) => {
    E('rect', { x: -326, y: cy - 34, width: 652, height: 68, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, gTr);
    E('rect', { x: -312, y: cy - 20, width: 196, height: 40, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2 }, gTr);
    T(gTr, -214, cy + 7, tag, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(gTr, -98, cy + 7, desc, { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  });
  const venChip = chip(gTr, 'EXCEPTION: VENUS IS HOTTEST — THICK ATMOSPHERE TRAPS HEAT!', { size: 17.5, w: 646, fill: '#7F1D1D', stroke: '#F5B731', sw: 3, color: '#FFE45C' });
  tr(venChip, 0, 162);

  // 4. SHOWPIECE: Circular Planet Orbit vs Highly Elliptical Comet Orbit + Dynamic Tail + GPE/KE Bars
  const gCom = G(d.fg);
  E('rect', { x: -358, y: -228, width: 716, height: 456, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gCom);
  T(gCom, 0, -186, 'CIRCULAR PLANET  vs  HIGHLY ELLIPTICAL COMET ORBIT', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Space canvas inside card
  E('rect', { x: -334, y: -158, width: 668, height: 274, rx: 14, fill: '#06101E', stroke: '#334155', 'stroke-width': 2.5 }, gCom);
  // Sun at left focus (-145, -24)
  const SUNX = -145, SUNY = -24;
  // Circular planet orbit around Sun (r = 74)
  E('circle', { cx: SUNX, cy: SUNY, r: 74, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '6 5', opacity: 0.7 }, gCom);
  // Elliptical comet orbit: centre at (35, -24), rx = 240, ry = 104 -> focus distance c = sqrt(240^2 - 104^2) = 216 -> left focus near -181 (Sun at -145 is clearly off-centre focus!)
  const ECX = 35, ECY = -24, ERX = 240, ERY = 104;
  E('ellipse', { cx: ECX, cy: ECY, rx: ERX, ry: ERY, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '9 6' }, gCom);

  // Perihelion & Aphelion labels cleanly above dashed ellipse
  T(gCom, -256, -134, 'PERIHELION\n(Closest · FASTEST!)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 17 });
  T(gCom, 250, -134, 'APHELION\n(Farthest · SLOWEST)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 17 });
  T(gCom, SUNX, 72, 'Near-circular\nplanet orbit', { size: 14, weight: 700, anchor: 'middle', fill: '#38BDF8', lh: 16, font: FB });

  // Solar wind outward rays (visible strongly during `tail`)
  const windG = G(gCom);
  for (let i = 0; i < 12; i++) {
    const ang = i * TAU / 12;
    E('line', {
      x1: SUNX + Math.cos(ang) * 32, y1: SUNY + Math.sin(ang) * 32,
      x2: SUNX + Math.cos(ang) * 90, y2: SUNY + Math.sin(ang) * 90,
      stroke: '#FDE68A', 'stroke-width': 2, 'stroke-dasharray': '5 5', opacity: 0.55,
    }, windG);
  }

  // Glowing Sun at focus
  const sunOrb = sun(gCom, 24);
  tr(sunOrb, SUNX, SUNY);
  T(gCom, SUNX, SUNY + 6, 'SUN', { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Orbiting circular planet
  const circPlanet = E('circle', { cx: SUNX + 74, cy: SUNY, r: 8.5, fill: ball('#38BDF8', '#0369A1'), stroke: '#FFFFFF', 'stroke-width': 1.5 }, gCom);

  // Comet tail wedge + glowing icy nucleus (drawn dynamically each frame!)
  const cometTailPath = E('path', { d: 'M0,0', fill: '#BAE6FD', opacity: 0.55 }, gCom);
  const cometIonLine = E('line', { x1: 0, y1: 0, x2: 0, y2: 0, stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.85 }, gCom);
  const cometBody = E('circle', { cx: 0, cy: 0, r: 9, fill: ball('#F0F9FF', '#38BDF8'), stroke: '#FFFFFF', 'stroke-width': 2 }, gCom);

  // Bottom bar inside gCom: live GPE / KE meters during `comet`, plus Tail rule banner during `tail`
  const gpeBar = meter(gCom, { w: 220, h: 20, color: '#A78BFA', label: 'GPE (high far out)', labelSize: 16, labelFill: '#C4B5FD' });
  tr(gpeBar, -310, 156);
  const keBar = meter(gCom, { w: 220, h: 20, color: '#56D69B', label: 'KE & Speed (MAX near Sun!)', labelSize: 16, labelFill: '#56D69B' });
  tr(keBar, -40, 156);
  const tailNote = chip(gCom, 'TAIL ALWAYS POINTS AWAY FROM SUN (SOLAR WIND)!', { size: 17.5, w: 636, fill: '#0C4A6E', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(tailNote, 0, 196);

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('order') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('trends') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('comet') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('tail') - 0.05, { conf: 'mole', cast: { mole: { x: 235, y: 435, s: 1.0, mood: 'happy' } } });

  d.pop(gNeb, at('nebula') + 0.05, end('nebula') + 0.2, 780, 385);
  d.pop(gOrd, at('order') + 0.05, end('order') + 0.2, 780, 385);
  d.pop(gTr, at('trends') + 0.05, end('trends') + 0.2, 780, 385);
  d.pop(gCom, at('comet') + 0.05, end('tail') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('nebula') && t <= end('nebula') + 0.3) {
      const f = clamp((t - at('nebula')) / Math.max(0.1, end('nebula') - at('nebula')));
      attr(nebSun, 'r', 18 + 18 * f + 2 * Math.sin(t * 5));
      dustDots.forEach(({ dot, rad, ang, sp }) => {
        const curR = rad * (1 - 0.22 * f);
        const a = ang + t * sp;
        attr(dot, 'cx', Math.cos(a) * curR);
        attr(dot, 'cy', Math.sin(a) * curR * 0.34);
      });
    }
    if (t >= at('order') && t <= end('order') + 0.3) {
      const ma = t * 2.4;
      attr(ordMoon, 'cx', -142 + Math.cos(ma) * 23);
      attr(ordMoon, 'cy', -32 + Math.sin(ma) * 23);
    }
    if (t >= at('comet') && t <= end('tail') + 0.3) {
      sunOrb.upd(t);
      // Circular planet steady angular speed
      const pa = t * 1.1;
      attr(circPlanet, 'cx', SUNX + Math.cos(pa) * 74);
      attr(circPlanet, 'cy', SUNY + Math.sin(pa) * 74);

      // Kepler-like speed-up near perihelion (theta = PI -> x = ECX - ERX = -205, closest to Sun!)
      // Use mean anomaly M increasing linearly and solve E - e*sin(E) = M with e = 0.68
      const M = ((t - at('comet')) * 0.95 + 1.8) % TAU;
      const e = 0.68;
      let Eang = M;
      for (let k = 0; k < 4; k++) Eang = M + e * Math.sin(Eang);
      // Shift by PI so Eang = 0 is perihelion on the LEFT (-x)
      const cx = ECX - ERX * Math.cos(Eang);
      const cy = ECY + ERY * Math.sin(Eang);
      attr(cometBody, 'cx', cx); attr(cometBody, 'cy', cy);

      // Distance from Sun determines tail length and KE vs GPE
      const dx = cx - SUNX, dy = cy - SUNY;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist, uy = dy / dist;
      const nearF = clamp(1 - (dist - 55) / 380); // 1 near perihelion, 0 near aphelion
      const tailLen = 38 + nearF * 58;
      const px = -uy * (7 + nearF * 10), py = ux * (7 + nearF * 10);
      const tx = cx + ux * tailLen, ty = cy + uy * tailLen;
      attr(cometTailPath, 'd', `M${cx.toFixed(1)},${cy.toFixed(1)} L${(tx + px).toFixed(1)},${(ty + py).toFixed(1)} L${(tx - px).toFixed(1)},${(ty - py).toFixed(1)} Z`);
      attr(cometIonLine, 'x1', cx); attr(cometIonLine, 'y1', cy);
      attr(cometIonLine, 'x2', (cx + ux * tailLen * 1.12).toFixed(1));
      attr(cometIonLine, 'y2', (cy + uy * tailLen * 1.12).toFixed(1));

      keBar.set(0.15 + 0.85 * nearF);
      gpeBar.set(0.15 + 0.85 * (1 - nearF));
      op(windG, 0.25 + 0.75 * P(t, at('tail'), 0.4, linear));
      op(tailNote, P(t, at('tail') - 0.05, 0.35, pop));
    }
  };
});
