/* Scene 2: Changes of state & heating/cooling curves.
   Showpieces:
   1. Changes-of-state triangle including Sublimation (iodine / dry ice) & Deposition (frost).
   2. Animated Evaporation Cooling Beaker (fastest surface particles escape, thermometer drops).
   3. Animated Pure-Water Heating Curve with glowing Flat Melting (0 C) & Longer Boiling (100 C) Plateaus,
      intact H2O molecules pulling apart, and slamming "NO COVALENT BONDS BROKEN!" stamp!
   4. Mirror Cooling Curve for liquid stearic acid freezing flat at 69 C + Pure vs Impure purity test. */
scene('heating', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Changes of State Map ('changes' + 'subdep')
  const mapG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -186, 'CHANGES OF STATE — ALL SEVEN PATHWAYS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sBox = (x, y, txt, col) => {
    E('rect', { x: x - 86, y: y - 34, width: 172, height: 68, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3.5 }, mapG);
    T(mapG, x, y + 9, txt, { size: 25, weight: 800, anchor: 'middle', fill: col });
  };
  sBox(-210, 96, 'SOLID', '#38BDF8');
  sBox(210, 96, 'LIQUID', '#34D399');
  sBox(0, -108, 'GAS', '#FBBF24');
  // Bottom arrows: Melting / Freezing
  arrow(mapG, -118, 82, 118, 82, { color: '#FB923C', width: 4.5, head: 14 });
  T(mapG, 0, 68, 'Melting (+E)', { size: 18, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  arrow(mapG, 118, 112, -118, 112, { color: '#38BDF8', width: 4.5, head: 14 });
  T(mapG, 0, 140, 'Freezing (−E)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Right arrows: Boiling/Evaporation / Condensation
  arrow(mapG, 185, 58, 72, -74, { color: '#FB923C', width: 4.5, head: 14 });
  T(mapG, 218, -18, 'Boiling &\nEvaporation', { size: 17, weight: 800, anchor: 'middle', fill: '#FDBA74', lh: 21 });
  arrow(mapG, 32, -68, 145, 62, { color: '#38BDF8', width: 4.5, head: 14 });
  T(mapG, 40, 22, 'Condensation', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Left direct arcs: Sublimation & Deposition (highlighted on 'subdep')
  const subG = G(mapG);
  arrow(subG, -206, 56, -86, -82, { color: '#C084FC', width: 5, head: 15, bend: -32 });
  T(subG, -264, -46, 'SUBLIMATION\n(solid → gas)', { size: 16, weight: 800, anchor: 'middle', fill: '#E9D5FF', lh: 21 });
  arrow(subG, -58, -72, -166, 58, { color: '#67E8F9', width: 5, head: 15 });
  T(subG, -10, -24, 'DEPOSITION\n(gas → solid)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#A5F3FC', lh: 19 });
  const subNote = chip(mapG, 'Iodine · Dry ice (CO₂): white mist = condensed water droplets!', { size: 16.5, fill: '#3B0764', stroke: '#C084FC', sw: 2.5, color: '#F3E8FF' });
  tr(subNote, 0, 190);

  // 2. Endothermic vs Exothermic comparison ('endoexo')
  const cmpEndo = sci11Compare(d.fg,
    { title: 'ENDOTHERMIC (+ Energy IN)', col: '#FB923C', body: 'Breaks / weakens forces:\n• **Melting**\n• **Boiling & Evaporation**\n• **Sublimation**' },
    { title: 'EXOTHERMIC (− Energy OUT)', col: '#38BDF8', body: 'Intermolecular forces reform:\n• **Freezing**\n• **Condensation**\n• **Deposition**' },
    { w: 720 });

  // 3. Evaporation vs Boiling Cooling Beaker ('evap')
  const evapG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, evapG);
  T(evapG, 0, -180, 'BOILING vs EVAPORATION (SURFACE COOLING)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const evBeak = beaker(evapG, 185, 195, { level: 0.58, liquid: '#0EA5E9', opacity: 0.78 }); tr(evBeak, -175, 42);
  const evTherm = thermometer(evapG, 175, '#38BDF8'); tr(evTherm, -295, 125);
  const escDots = [];
  for (let i = 0; i < 6; i++) {
    escDots.push({ el: E('circle', { r: 7.5, fill: '#FFE45C', stroke: '#F59E0B', 'stroke-width': 2 }, evapG), x0: -235 + i * 24, ph: i / 6 });
  }
  T(evapG, -175, -112, 'Fastest escape ↑', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(evapG, -175, 174, 'Remaining avg KE falls → cools!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  // Right comparison cards
  E('rect', { x: -38, y: -135, width: 360, height: 112, rx: 14, fill: 'rgba(251,146,60,0.12)', stroke: '#FB923C', 'stroke-width': 2.5 }, evapG);
  T(evapG, -20, -100, 'BOILING', { size: 21, weight: 800, fill: '#FDBA74' });
  T(evapG, -20, -68, 'Throughout **bulk liquid**\nFixed **boiling point** (e.g. 100 °C)', { size: 18, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });
  E('rect', { x: -38, y: -2, width: 360, height: 145, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.5 }, evapG);
  T(evapG, -20, 32, 'EVAPORATION', { size: 21, weight: 800, fill: '#6EE7B7' });
  T(evapG, -20, 64, '**Surface only**, at **any T < BP**\nFastest particles leave → **cools liquid**\nBlowing removes vapour → faster!', { size: 17.5, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 25 });

  // 4. SHOWPIECE: Animated Pure-Water Heating Curve ('curve', 'plateau', 'nocov', 'longer')
  const hcG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, hcG);
  T(hcG, 0, -192, 'HEATING CURVE — PURE WATER (CONSTANT HEATING)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes: origin at (-240, 128), top (-240, -142), right (300, 128)
  E('line', { x1: -240, y1: 128, x2: 300, y2: 128, stroke: '#94A3B8', 'stroke-width': 3 }, hcG);
  E('line', { x1: -240, y1: -142, x2: -240, y2: 128, stroke: '#94A3B8', 'stroke-width': 3 }, hcG);
  T(hcG, 30, 162, 'Time (constant heating rate) →', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(hcG, -240, -152, 'Temp (°C)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Dashed T reference lines: 0 °C at y=58, 100 °C at y=-68
  E('line', { x1: -240, y1: 58, x2: -168, y2: 58, stroke: '#A78BFA', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, hcG);
  T(hcG, -250, 64, '0 °C', { size: 17, weight: 800, anchor: 'end', fill: '#C4B5FD' });
  E('line', { x1: -240, y1: -68, x2: 24, y2: -68, stroke: '#FB7185', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, hcG);
  T(hcG, -250, -62, '100 °C', { size: 17, weight: 800, anchor: 'end', fill: '#FDA4AF' });

  // Plateau highlight halos
  const pMeltGlow = E('rect', { x: -172, y: 44, width: 102, height: 28, rx: 14, fill: '#A78BFA', opacity: 0 }, hcG);
  const pBoilGlow = E('rect', { x: 20, y: -82, width: 196, height: 28, rx: 14, fill: '#FB7185', opacity: 0 }, hcG);

  // 5 curve segments
  const segs = [
    [-240, 112, -168, 58, '#38BDF8'],   // Solid
    [-168, 58, -74, 58, '#A78BFA'],     // Melting plateau (94 px)
    [-74, 58, 24, -68, '#34D399'],      // Liquid
    [24, -68, 212, -68, '#FB7185'],     // Boiling plateau (188 px — 2x longer!)
    [212, -68, 288, -126, '#FBBF24'],   // Gas
  ];
  segs.forEach(([x1, y1, x2, y2, col]) => E('line', { x1, y1, x2, y2, stroke: col, 'stroke-width': 6, 'stroke-linecap': 'round' }, hcG));
  T(hcG, -206, 118, 'Solid', { size: 17, weight: 800, fill: '#38BDF8' });
  T(hcG, -121, 38, 'Melting (S+L)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(hcG, -64, -20, 'Liquid', { size: 17, weight: 800, anchor: 'middle', fill: '#34D399' });
  T(hcG, 118, -88, 'Boiling (L+G) — LONGER!', { size: 17, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(hcG, 244, -134, 'Gas', { size: 17, weight: 800, anchor: 'middle', fill: '#FBBF24' });

  // Live tracing bead + thermometer
  const bead = E('circle', { r: 9, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 3 }, hcG);
  const hcTherm = thermometer(hcG, 150, '#FB7185'); tr(hcTherm, -318, 118);

  // Dynamic overlays on heating curve for plateau / nocov / longer
  const platBanner = chip(hcG, 'FLAT = LATENT HEAT OVERCOMES INTERMOLECULAR FORCES (NOT KE!)', { size: 16, fill: '#1E1B4B', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(platBanner, 12, 200);
  const nocovStmp = sci11Stamp(hcG, 'NO COVALENT BONDS BROKEN!', '#EF4444');
  tr(nocovStmp, 20, 12, 0.72);
  const longG = G(hcG);
  E('path', { d: 'M-168,76 L-168,88 L-74,88 L-74,76', fill: 'none', stroke: '#A78BFA', 'stroke-width': 3 }, longG);
  T(longG, -121, 108, 'Fusion', { size: 16, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('path', { d: 'M24,-48 L24,-34 L212,-34 L212,-48', fill: 'none', stroke: '#FB7185', 'stroke-width': 3 }, longG);
  T(longG, 128, -14, 'Vaporisation (ALL forces!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  // 5. Cooling Curve (Stearic Acid 69 °C) ('cooling')
  const coolG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, coolG);
  T(coolG, 0, -180, 'COOLING CURVE — STEARIC ACID FREEZING AT 69 °C', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -230, y1: 112, x2: 295, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, coolG);
  E('line', { x1: -230, y1: -130, x2: -230, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, coolG);
  E('line', { x1: -230, y1: -10, x2: -88, y2: -10, stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, coolG);
  T(coolG, -242, -4, '69 °C', { size: 19, weight: 800, anchor: 'end', fill: '#38BDF8' });
  E('polyline', { points: '-230,-108 -88,-10 112,-10 278,94', fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, coolG);
  E('line', { x1: -88, y1: -10, x2: 112, y2: -10, stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round' }, coolG);
  T(coolG, -155, -84, 'Liquid cools', { size: 18, weight: 700, fill: '#34D399' });
  T(coolG, 26, -32, 'FREEZING PLATEAU (L + S)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coolG, 216, 32, 'Solid cools', { size: 18, weight: 700, fill: '#7DD3FC' });
  const exoBox = chip(coolG, 'Forming attractions = EXOTHERMIC (matches heat lost → flat T!)', { size: 17, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#E0F2FE' });
  tr(exoBox, 0, 176);

  // 6. Pure vs Impure Melting Point Test ('purity')
  const purG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, purG);
  T(purG, 0, -170, 'PURITY TEST — SHARP PLATEAU vs SLOPED RANGE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left pure box
  E('rect', { x: -320, y: -135, width: 302, height: 295, rx: 14, fill: 'rgba(86,214,155,0.08)', stroke: '#56D69B', 'stroke-width': 3 }, purG);
  T(purG, -169, -100, 'PURE SUBSTANCE', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('polyline', { points: '-285,78 -225,22 -115,22 -55,-38', fill: 'none', stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, purG);
  T(purG, -170, 4, 'Sharp, flat plateau', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(purG, -169, 128, 'One fixed melting point', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  // Right impure box
  E('rect', { x: 18, y: -135, width: 302, height: 295, rx: 14, fill: 'rgba(255,107,107,0.08)', stroke: '#FF6B6B', 'stroke-width': 3 }, purG);
  T(purG, 169, -100, 'IMPURE / MIXTURE', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('line', { x1: 52, y1: 22, x2: 282, y2: 22, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, purG);
  E('path', { d: 'M52,92 L112,56 Q168,42 224,18 L282,-30', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 6, 'stroke-linecap': 'round' }, purG);
  T(purG, 175, 80, 'Lower & sloped!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(purG, 169, 128, 'Melts lower & over a range', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('subdep') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('endoexo') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('evap') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('curve') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('plateau') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('nocov') - 0.05, { conf: 'mole', cast: { mole: { x: 235, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('longer') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cooling') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('purity') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(at('nocov') + 0.14, 9);
  d.pop(mapG, at('changes') + 0.05, end('subdep') + 0.2, 780, 385);
  d.pop(cmpEndo, at('endoexo') + 0.06, end('endoexo') + 0.2, 780, 385);
  d.pop(evapG, at('evap') + 0.06, end('evap') + 0.2, 780, 385);
  d.pop(hcG, at('curve') + 0.05, end('longer') + 0.2, 780, 385);
  d.pop(coolG, at('cooling') + 0.06, end('cooling') + 0.2, 780, 385);
  d.pop(purG, at('purity') + 0.06, end('purity') + 0.3, 780, 385);

  const curvePoint = u => {
    u = clamp(u);
    const cuts = [0, 0.14, 0.34, 0.54, 0.86, 1];
    for (let i = 0; i < 5; i++) {
      if (u <= cuts[i + 1]) {
        const f = (u - cuts[i]) / (cuts[i + 1] - cuts[i]);
        const s = segs[i];
        return [lerp(s[0], s[2], f), lerp(s[1], s[3], f)];
      }
    }
    return [288, -126];
  };

  return t => {
    d.upd(t);
    if (t >= at('changes') - 0.05 && t <= end('subdep') + 0.3) {
      const onSub = t >= at('subdep') - 0.05;
      op(subG, onSub ? 1 : 0.2);
      op(subNote, onSub ? 1 : 0);
    }
    if (t >= at('evap') - 0.05 && t <= end('evap') + 0.3) {
      const coolP = P(t, at('evap'), Math.max(1, end('evap') - at('evap')), ease);
      evTherm.set(lerp(0.82, 0.34, coolP));
      escDots.forEach(p => {
        const f = ((t * 0.55) + p.ph) % 1;
        attr(p.el, 'cx', p.x0 + Math.sin(t * 4 + p.ph * 8) * 6);
        attr(p.el, 'cy', lerp(22, -96, f));
        op(p.el, Math.sin(f * Math.PI));
      });
    }
    if (t >= at('curve') - 0.05 && t <= end('longer') + 0.3) {
      const u = P(t, at('curve'), Math.max(1, end('curve') - at('curve')), linear);
      const [bx, by] = curvePoint(t < at('plateau') ? u : 0.72);
      attr(bead, 'cx', bx); attr(bead, 'cy', by);
      hcTherm.set(clamp((128 - by) / 260));
      const glowOn = t >= at('plateau') - 0.05 && t < at('nocov') - 0.05;
      op(pMeltGlow, glowOn ? 0.25 + 0.35 * wave(t, 1.2) : 0);
      op(pBoilGlow, (glowOn || t >= at('longer') - 0.05) ? 0.25 + 0.35 * wave(t, 1.2, 0.3) : 0);
      op(platBanner, (t >= at('plateau') - 0.05 && t < at('nocov') - 0.05) ? 1 : 0);
      nocovStmp.set(t >= at('nocov') - 0.05 && t < at('longer') - 0.05 ? P(t, at('nocov') + 0.14, 0.32, linear) : 0);
      op(longG, t >= at('longer') - 0.05 ? 1 : 0);
    }
  };
});
