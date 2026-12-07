/* Scene 4: Diffusion, NH3 + HCl glass tube & Brownian motion.
   Showpieces:
   1. Concentration-gradient particle diffusion simulator + Bromine gas jar & KMnO4 liquid beaker split.
   2. Animated NH3 (Mr = 17) vs HCl (Mr = 36.5) Glass Diffusion Tube with air-particle collisions,
      fast emerald NH3 sprinting ~36 cm vs slow rose HCl ~24 cm in a 60 cm tube, and glowing white
      NH4Cl(s) smoke ring forming CLOSER TO HCl!
   3. Bespoke Microscope Eyepiece View of Brownian Motion (large visible smoke speck buffeted by tiny invisible molecules). */
scene('diffusion', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Diffusion Definition + Animated Concentration Gradient ('def')
  const defG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, defG);
  T(defG, 0, -170, 'DIFFUSION — NET MOVEMENT DOWN A GRADIENT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -295, y: -125, width: 590, height: 175, rx: 14, fill: '#081522', stroke: '#475569', 'stroke-width': 3 }, defG);
  T(defG, -220, -138, 'HIGH conc.', { size: 18, weight: 800, anchor: 'middle', fill: '#34D399' });
  T(defG, 220, -138, 'LOW conc.', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  arrow(defG, -120, -144, 120, -144, { color: '#FFE45C', width: 4, head: 13 });
  const rD = rng(31), dDots = [];
  for (let i = 0; i < 24; i++) {
    dDots.push({
      el: E('circle', { r: 8, fill: ball('#34D399', '#059669') }, defG),
      sx: -275 + rD() * 135, ex: -275 + rD() * 550,
      sy: -108 + rD() * 140, ey: -108 + rD() * 140, ph: rD() * TAU,
    });
  }
  T(defG, 0, 96, 'Net movement from **higher** to **lower** concentration', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(defG, 0, 134, 'Driven by **constant random motion** — continues until **uniform**!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 2. Classic Demos: Bromine Gas Jars & Purple KMnO4 Beaker ('demos')
  const demoG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, demoG);
  T(demoG, 0, -180, 'LAB EVIDENCE: GAS DIFFUSION vs LIQUID DIFFUSION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Two stacked gas jars (Bromine + Air)
  E('rect', { x: -315, y: -145, width: 298, height: 328, rx: 14, fill: 'rgba(255,255,255,0.03)', stroke: '#FB923C', 'stroke-width': 2.5 }, demoG);
  T(demoG, -166, -114, 'BROMINE GAS IN AIR', { size: 19, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const topJarFill = E('rect', { x: -214, y: -92, width: 96, height: 102, rx: 6, fill: '#9A3412', opacity: 0.08 }, demoG);
  const botJarFill = E('rect', { x: -214, y: 12, width: 96, height: 102, rx: 6, fill: '#9A3412', opacity: 0.85 }, demoG);
  E('rect', { x: -214, y: -92, width: 96, height: 102, rx: 6, fill: 'none', stroke: GLASS.stroke, 'stroke-width': 3 }, demoG);
  E('rect', { x: -214, y: 12, width: 96, height: 102, rx: 6, fill: 'none', stroke: GLASS.stroke, 'stroke-width': 3 }, demoG);
  T(demoG, -166, -34, 'Air', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(demoG, -166, 68, 'Br₂(g)', { size: 18, weight: 800, anchor: 'middle', fill: '#FED7AA' });
  T(demoG, -166, 146, 'Both diffuse → uniform\npale brown (FAST)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
  // Right: Beaker of water + purple KMnO4 crystals
  E('rect', { x: 17, y: -145, width: 298, height: 328, rx: 14, fill: 'rgba(255,255,255,0.03)', stroke: '#C084FC', 'stroke-width': 2.5 }, demoG);
  T(demoG, 166, -114, 'KMnO₄ IN STILL WATER', { size: 19, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  const kBeak = beaker(demoG, 128, 152, { level: 0.72, liquid: '#0284C7', opacity: 0.48 }); tr(kBeak, 166, 22);
  const kPlume = E('ellipse', { cx: 166, cy: 84, rx: 20, ry: 12, fill: glow('#A855F7') }, demoG);
  E('polygon', { points: '154,94 166,76 178,94', fill: '#7E22CE', stroke: '#E9D5FF', 'stroke-width': 2 }, demoG);
  T(demoG, 166, 146, 'Closer liquid particles →\nmore collisions (SLOWER)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });

  // 3. Factors Affecting Rate of Diffusion ('factors')
  const facG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, facG);
  T(facG, 0, -170, 'TWO FACTORS CONTROLLING DIFFUSION RATE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -130, width: 630, height: 112, rx: 14, fill: 'rgba(251,146,60,0.12)', stroke: '#FB923C', 'stroke-width': 3 }, facG);
  T(facG, -290, -92, '1. TEMPERATURE ↑  →  FASTER DIFFUSION', { size: 21, weight: 800, fill: '#FDBA74' });
  T(facG, -290, -52, 'Higher T → higher **kinetic energy** → particles move & spread faster.', { size: 18.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  E('rect', { x: -315, y: 2, width: 630, height: 168, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 3 }, facG);
  T(facG, -290, 40, '2. LOWER RELATIVE MOLECULAR MASS (Mr)  →  FASTER', { size: 20, weight: 800, fill: '#DDD6FE' });
  T(facG, -290, 78, 'Same T = same average KE (**½mv²**) → lighter mass means **higher speed**!', { size: 18, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  const noGap = chip(facG, '✗ NEVER say "smaller molecules fit through gaps"!', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FECACA' });
  tr(noGap, 0, 130);

  // 4. SHOWPIECE: Animated NH3 + HCl Glass Diffusion Tube ('tube_setup', 'tube_mr', 'tube_traps')
  const tubeG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, tubeG);
  T(tubeG, 0, -192, 'NH₃ + HCl GLASS DIFFUSION TUBE (60 cm)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Equation pill
  const eqChip = chip(tubeG, 'NH₃(g) + HCl(g) → NH₄Cl(s)  (white solid ring)', { size: 20, fill: '#0F2E28', stroke: '#34D399', sw: 2.5, color: '#FFFFFF' });
  tr(eqChip, 0, -138);

  // Glass tube outline: x = -285..+285 (570 px), y = -62..+26 (h = 88)
  E('rect', { x: -285, y: -62, width: 570, height: 88, rx: 14, fill: 'rgba(200,230,250,0.08)', stroke: GLASS.stroke, 'stroke-width': 4 }, tubeG);
  // 50% midpoint dashed line
  E('line', { x1: 0, y1: -72, x2: 0, y2: 36, stroke: '#64748B', 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }, tubeG);
  T(tubeG, 0, 56, 'Halfway (30 cm)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Left cotton wool (NH3) & Right cotton wool (HCl)
  E('rect', { x: -283, y: -60, width: 42, height: 84, rx: 10, fill: '#34D399', opacity: 0.78 }, tubeG);
  T(tubeG, -262, -76, 'NH₃', { size: 21, weight: 800, anchor: 'middle', fill: '#34D399' });
  T(tubeG, -262, 54, 'Mr = 17', { size: 18, weight: 800, anchor: 'middle', fill: '#6EE7B7' });
  E('rect', { x: 241, y: -60, width: 42, height: 84, rx: 10, fill: '#FB7185', opacity: 0.78 }, tubeG);
  T(tubeG, 262, -76, 'HCl', { size: 21, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(tubeG, 262, 54, 'Mr = 36.5', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  // Air molecules inside tube (subtle grey dots for collision delay)
  const rAir = rng(105);
  for (let i = 0; i < 16; i++) {
    E('circle', { cx: -220 + rAir() * 440, cy: -48 + rAir() * 60, r: 4, fill: '#94A3B8', opacity: 0.45 }, tubeG);
  }
  // Animated NH3 particles moving right (-235 -> +54) & HCl particles moving left (+235 -> +66)
  const nh3Dots = [], hclDots = [];
  for (let i = 0; i < 7; i++) {
    nh3Dots.push({ el: E('circle', { r: 7, fill: '#34D399' }, tubeG), y0: -44 + i * 11, ph: i * 0.14 });
    hclDots.push({ el: E('circle', { r: 9, fill: '#FB7185' }, tubeG), y0: -44 + i * 11, ph: i * 0.14 });
  }
  // White ring of NH4Cl(s) at x = +58 (closer to HCl end: ~60% from NH3, ~36 cm vs 24 cm!)
  const ringHalo = E('ellipse', { cx: 58, cy: -18, rx: 28, ry: 46, fill: glow('#FFFFFF') }, tubeG);
  const whiteRing = E('rect', { x: 48, y: -58, width: 20, height: 80, rx: 8, fill: '#F8FAFC', stroke: '#FFE45C', 'stroke-width': 3 }, tubeG);
  const ringLbl = T(tubeG, 58, -86, 'White NH₄Cl ring (CLOSER TO HCl!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Distance comparison arrows underneath
  const distG = G(tubeG);
  arrow(distG, -238, 86, 46, 86, { color: '#34D399', width: 4.5, head: 13 });
  T(distG, -112, 114, 'NH₃ (14+3=17) ~36 cm', { size: 16.5, weight: 800, anchor: 'middle', fill: '#6EE7B7' });
  arrow(distG, 238, 86, 70, 86, { color: '#FB7185', width: 4.5, head: 13 });
  T(distG, 166, 114, 'HCl (1+35.5=36.5) ~24 cm', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  const tubeFoot = chip(tubeG, 'Lighter NH₃ diffuses faster & travels FURTHER → ring forms closer to HCl!', { size: 16.5, fill: '#1E293B', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(tubeFoot, 0, 178);
  const trapFoot = chip(tubeG, 'Delay = collisions with AIR particles · Higher T → SOONER, SAME spot!', { size: 16.5, fill: '#3B0764', stroke: '#C084FC', sw: 2.5, color: '#F3E8FF' });
  tr(trapFoot, 0, 178);

  // 5. Microscope View of Brownian Motion ('brownian' + 'brown_why')
  const brG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, brG);
  T(brG, 0, -180, 'BROWNIAN MOTION — MICROSCOPE VIEW', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Circular microscope eyepiece on left (cx = -168, cy = 8, r = 132)
  E('circle', { cx: -168, cy: 8, r: 136, fill: '#06111B', stroke: '#94A3B8', 'stroke-width': 7 }, brG);
  const bTrail = E('polyline', { points: '-218,32 -184,-22 -142,16 -170,58 -124,-10 -158,-54', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '5 5', opacity: 0.7 }, brG);
  const speck = E('circle', { cx: -168, cy: 8, r: 17, fill: ball('#FBBF24', '#B45309'), stroke: '#FEF3C7', 'stroke-width': 2.5 }, brG);
  const rBr = rng(55), airHits = [];
  for (let i = 0; i < 14; i++) {
    airHits.push({
      el: E('circle', { r: 4.5, fill: '#38BDF8', opacity: 0.85 }, brG),
      ang: (i / 14) * TAU, rad: 38 + rBr() * 78, sp: 1.6 + rBr() * 2.0, ph: rBr() * TAU,
    });
  }
  T(brG, -168, 176, 'Random, jerky zig-zag path', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Right explanation panel
  E('rect', { x: -6, y: -124, width: 328, height: 112, rx: 14, fill: 'rgba(251,191,36,0.12)', stroke: '#FBBF24', 'stroke-width': 2.5 }, brG);
  T(brG, 12, -90, 'VISIBLE SPECK (Smoke / Pollen)', { size: 18.5, weight: 800, fill: '#FDE68A' });
  T(brG, 12, -56, 'Too huge to be a molecule!\nSeen jiggling under microscope.', { size: 17.5, weight: 700, fill: '#F8FAFC', font: FB, lh: 24 });
  E('rect', { x: -6, y: 12, width: 328, height: 136, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, brG);
  T(brG, 12, 46, 'INVISIBLE FLUID MOLECULES', { size: 18.5, weight: 800, fill: '#7DD3FC' });
  T(brG, 12, 80, 'Much smaller, fast, random.\n**Uneven bombardment** knocks\nthe speck first one way, then another!', { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 24 });

  d.shot(0, { set: 'stage', cast: { cell: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('demos') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('factors') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('tube_setup') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('tube_mr') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('tube_traps') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('brownian') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('brown_why') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(defG, at('def') + 0.06, end('def') + 0.2, 780, 385);
  d.pop(demoG, at('demos') + 0.06, end('demos') + 0.2, 780, 385);
  d.pop(facG, at('factors') + 0.06, end('factors') + 0.2, 780, 385);
  d.pop(tubeG, at('tube_setup') + 0.05, end('tube_traps') + 0.2, 780, 385);
  d.pop(brG, at('brownian') + 0.06, end('brown_why') + 0.3, 780, 385);

  const brPts = [[-218, 32], [-184, -22], [-142, 16], [-170, 58], [-124, -10], [-158, -54]];

  return t => {
    d.upd(t);
    if (t >= at('def') - 0.05 && t <= end('def') + 0.3) {
      const p = P(t, at('def') + 0.2, Math.max(2, end('def') - at('def') - 0.5), ease);
      dDots.forEach(q => {
        attr(q.el, 'cx', lerp(q.sx, q.ex, p) + Math.sin(t * 4 + q.ph) * 6);
        attr(q.el, 'cy', lerp(q.sy, q.ey, p) + Math.cos(t * 4.5 + q.ph) * 6);
      });
    }
    if (t >= at('demos') - 0.05 && t <= end('demos') + 0.3) {
      const p = P(t, at('demos') + 0.2, Math.max(2, end('demos') - at('demos') - 0.4), ease);
      attr(topJarFill, 'opacity', lerp(0.06, 0.46, p));
      attr(botJarFill, 'opacity', lerp(0.86, 0.46, p));
      attr(kPlume, 'rx', lerp(18, 56, p));
      attr(kPlume, 'ry', lerp(10, 58, p));
      attr(kPlume, 'cy', lerp(84, 52, p));
    }
    if (t >= at('tube_setup') - 0.05 && t <= end('tube_traps') + 0.3) {
      const race = P(t, at('tube_setup') + 0.3, Math.max(2.5, end('tube_setup') - at('tube_setup') + 1.2), easeOut);
      nh3Dots.forEach((p, i) => {
        const f = clamp((race * 1.15) - i * 0.04);
        attr(p.el, 'cx', lerp(-235, 44, f) + Math.sin(t * 8 + i) * 4);
        attr(p.el, 'cy', p.y0 + Math.cos(t * 9 + i) * 7);
      });
      hclDots.forEach((p, i) => {
        const f = clamp((race * 1.15) - i * 0.04);
        attr(p.el, 'cx', lerp(235, 72, f) + Math.sin(t * 6 + i) * 3);
        attr(p.el, 'cy', p.y0 + Math.sin(t * 7 + i) * 6);
      });
      const ringOn = clamp((race - 0.65) / 0.35);
      op(whiteRing, ringOn);
      op(ringHalo, ringOn * (0.45 + 0.35 * wave(t, 1.3)));
      op(ringLbl, ringOn);
      op(distG, t >= at('tube_mr') - 0.05 ? 1 : 0.2);
      const onTrap = t >= at('tube_traps') - 0.05;
      op(tubeFoot, onTrap ? 0 : 1);
      op(trapFoot, onTrap ? 1 : 0);
    }
    if (t >= at('brownian') - 0.05 && t <= end('brown_why') + 0.3) {
      const u = ((t - at('brownian')) * 0.85) % (brPts.length - 1);
      const idx = Math.floor(u), frac = u - idx;
      const sx = lerp(brPts[idx][0], brPts[idx + 1][0], ease(frac));
      const sy = lerp(brPts[idx][1], brPts[idx + 1][1], ease(frac));
      attr(speck, 'cx', sx); attr(speck, 'cy', sy);
      op(bTrail, 0.75);
      airHits.forEach(a => {
        const r = 24 + ((t * 55 * a.sp + a.rad) % 92);
        const ang = a.ang + Math.sin(t * 2.2 + a.ph) * 0.5;
        attr(a.el, 'cx', clamp(-168 + Math.cos(ang) * r, -288, -48));
        attr(a.el, 'cy', clamp(8 + Math.sin(ang) * r, -112, 128));
      });
    }
  };
});
