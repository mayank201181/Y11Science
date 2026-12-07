/* Scene 2: Group I — The Alkali Metals.
   SHOWPIECE 1: Animated Group I Water Trough (Li steady fizzing -> Na molten zipping ball ->
   K violent reaction + glowing LILAC FLAME + Universal Indicator sweeping green -> PURPLE OH-).
   SHOWPIECE 2: Down-the-Group Shell & Shielding Reactivity Ladder (Li 2 shells -> Na 3 shells -> K 4 shells,
   pulsing inner shielding rings + stretching weaker electrostatic pull + outer electron popping off!). */
scene('alkali', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Physical properties & Oil storage ('phys')
  const cPhys = sci11Card(d.fg,
    '**GROUP I ALKALI METALS (Li, Na, K)**\n• All have **1 outer electron** — react similarly\n• **Soft** (cut with knife), freshly cut shine tarnishes fast: **4Na + O₂ → 2Na₂O**\n• **Low density** (Li, Na, K float on water) · **Stored under OIL** to block air & moisture!',
    { w: 710, size: 23.5, tab: 'PROPERTIES & OIL STORAGE', tabCol: '#0369A1', stroke: SCI11.sky, boldFill: '#FFE45C' });

  // 2. Group I Melting Point Drop ('mp')
  const mpPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, mpPanel);
  T(mpPanel, 0, -170, 'GROUP I MELTING POINTS — DECREASE DOWN THE GROUP!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bars = [
    { sym: 'Li', mp: '181 °C', h: 170, x: -195, col: '#38BDF8' },
    { sym: 'Na', mp: '98 °C',  h: 96,  x: 0,    col: '#F5B731' },
    { sym: 'K',  mp: '63 °C',  h: 64,  x: 195,  col: '#C084FC' },
  ];
  const barRects = bars.map(b => {
    const r = E('rect', { x: b.x - 54, y: 70 - b.h, width: 108, height: b.h, rx: 10, fill: b.col, opacity: 0.85, stroke: '#FFFFFF', 'stroke-width': 2.5 }, mpPanel);
    T(mpPanel, b.x, 70 - b.h - 14, b.mp, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(mpPanel, b.x, 108, b.sym, { size: 26, weight: 800, anchor: 'middle', fill: b.col });
    return { r, b };
  });
  E('line', { x1: -285, y1: 72, x2: 285, y2: 72, stroke: '#64748B', 'stroke-width': 3 }, mpPanel);
  T(mpPanel, 0, 154, 'Larger positive ions → **weaker metallic bond** → less heat to melt!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mpPanel, 0, 188, '(Opposite direction to reactivity — both caused by larger atoms!)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 3. Water Reaction Equation & 2:1 Mole Ratio ('eq')
  const eqCard = sci11Steps(d.fg, 'GROUP I + WATER → HYDROXIDE + HYDROGEN', [
    ['GENERAL', '**2M(s) + 2H₂O(l)  →  2MOH(aq) + H₂(g)**'],
    ['SODIUM',  '**2Na(s) + 2H₂O(l)  →  2NaOH(aq) + H₂(g)**'],
    ['RATIO',   '**2 mol Na : 1 mol H₂**  (NOT 1 : 1!)'],
    ['WORKED',  '0.69g Na ÷ 23 = **0.030 mol** → **0.015 mol H₂** (**360 cm³**)'],
  ], { w: 715, stroke: SCI11.accent });

  // 4. SHOWPIECE 1: Animated Group I Water Trough ('obs', 'oh')
  const trG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, trG);
  const trHead = T(trG, 0, -190, 'WATER TROUGH SHOWDOWN — REACTIVITY INCREASES DOWN GROUP I', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bays = [
    { sym: 'Li', x: -218, title: 'Lithium (Li)', sub: 'Floats · Steady fizz\nStays solid', col: '#38BDF8' },
    { sym: 'Na', x: 0,    title: 'Sodium (Na)',  sub: 'Melts to shiny ball\nZips & fizzes fast', col: '#F5B731' },
    { sym: 'K',  x: 218,  title: 'Potassium (K)',sub: 'Violent fizzing\nLILAC FLAME!', col: '#C084FC' },
  ];
  const waters = [], beads = [], bubPools = [];
  let kFlame = null;
  const rr = rng(1702);
  bays.forEach((b, bi) => {
    // Glass trough
    E('rect', { x: b.x - 94, y: -115, width: 188, height: 175, rx: 12, fill: 'rgba(200,230,250,0.08)', stroke: '#CFE7F5', 'stroke-width': 3.5 }, trG);
    const wRect = E('rect', { x: b.x - 90, y: -26, width: 180, height: 82, rx: 8, fill: '#22C55E', opacity: 0.45 }, trG);
    waters.push(wRect);
    E('line', { x1: b.x - 90, y1: -26, x2: b.x + 90, y2: -26, stroke: '#E0F2FE', 'stroke-width': 2.5 }, trG);
    // Metal piece floating on surface
    const bead = G(trG); tr(bead, b.x, -30);
    if (bi === 0) E('rect', { x: -12, y: -8, width: 24, height: 14, rx: 3, fill: '#CBD5E1', stroke: '#0F172A', 'stroke-width': 2 }, bead);
    else E('circle', { r: bi === 1 ? 11 : 10, fill: '#E2E8F0', stroke: '#0F172A', 'stroke-width': 2 }, bead);
    if (bi === 2) {
      kFlame = G(bead);
      E('circle', { cx: 0, cy: -34, r: 46, fill: glow('#C084FC') }, kFlame);
      E('path', { d: 'M0,-4 C-22,-20 -18,-56 0,-84 C18,-56 22,-20 0,-4 Z', fill: '#C084FC', stroke: '#F5D0FE', 'stroke-width': 2 }, kFlame);
      E('path', { d: 'M0,-6 C-10,-16 -9,-36 0,-52 C9,-36 10,-16 0,-6 Z', fill: '#FAF5FF' }, kFlame);
    }
    beads.push(bead);
    // H2 bubbles
    const pool = [];
    for (let k = 0; k < 6 + bi * 3; k++) {
      pool.push({ el: E('circle', { r: 3.5 + rr() * 3, fill: '#FFFFFF', opacity: 0.75 }, trG), dx: (rr() - 0.5) * 70, ph: rr(), spd: 0.6 + bi * 0.45 + rr() * 0.4 });
    }
    bubPools.push({ x: b.x, pool });
    T(trG, b.x, -134, b.title, { size: 20, weight: 800, anchor: 'middle', fill: b.col });
    T(trG, b.x, 90, b.sub, { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', lh: 23, font: FB });
  });

  // Bottom OH- alkalinity banner revealed on 'oh'
  const ohBox = G(trG);
  E('rect', { x: -332, y: 136, width: 664, height: 76, rx: 14, fill: 'rgba(126,34,206,0.45)', stroke: '#C084FC', 'stroke-width': 3 }, ohBox);
  T(ohBox, 0, 168, 'H₂ escapes ("squeaky pop") · **OH⁻(aq)** turns indicator **PURPLE (pH 13–14)**!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(ohBox, 0, 196, 'NaOH(aq) → Na⁺(aq) + OH⁻(aq)   ·   NEVER say H₂ makes water alkaline!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  // 5. SHOWPIECE 2: Group I Shell & Shielding Reactivity Ladder ('why', 'cs')
  const ladG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, ladG);
  const ladHead = T(ladG, 0, -190, 'WHY REACTIVITY INCREASES DOWN GROUP I (4-MARK CHAIN)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const atoms = [
    { sym: 'Li', cfg: '2, 1',       shells: 2, x: -222, radii: [24, 44],         col: '#38BDF8', pull: 'Strong pull' },
    { sym: 'Na', cfg: '2, 8, 1',    shells: 3, x: -16,  radii: [20, 38, 56],     col: '#F5B731', pull: 'Weaker pull' },
    { sym: 'K',  cfg: '2, 8, 8, 1', shells: 4, x: 212,  radii: [16, 32, 50, 68], col: '#C084FC', pull: 'Weakest → LOST!' },
  ];
  const outerDots = [], pullLines = [];
  atoms.forEach((a, ai) => {
    const cy = -42;
    a.radii.forEach((r, si) => {
      const isOuter = si === a.radii.length - 1;
      E('circle', {
        cx: a.x, cy, r, fill: 'none',
        stroke: isOuter ? a.col : 'rgba(148,163,184,0.55)',
        'stroke-width': isOuter ? 3 : 2.5,
        'stroke-dasharray': isOuter ? undefined : '5 4',
      }, ladG);
    });
    // Nucleus
    E('circle', { cx: a.x, cy, r: 12, fill: '#EF4444', stroke: '#FECACA', 'stroke-width': 2 }, ladG);
    T(ladG, a.x, cy + 5, '+', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    // Dashed attraction line from nucleus to outer e-
    const or = a.radii[a.radii.length - 1];
    const pl = E('line', { x1: a.x, y1: cy - 12, x2: a.x, y2: cy - or, stroke: '#FFE45C', 'stroke-width': 3.5 - ai * 0.9, 'stroke-dasharray': '5 4' }, ladG);
    pullLines.push(pl);
    const od = E('circle', { cx: a.x, cy: cy - or, r: 7.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, ladG);
    outerDots.push({ od, a, cy, or, ai });

    T(ladG, a.x, 48, `${a.sym} (${a.cfg})`, { size: 20, weight: 800, anchor: 'middle', fill: a.col });
    T(ladG, a.x, 74, `${a.shells} shells · ${a.pull}`, { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });

  // 4-mark chain bar at bottom
  const chainBox = G(ladG);
  E('rect', { x: -328, y: 100, width: 656, height: 106, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, chainBox);
  T(chainBox, 0, 134, '1. More shells → outer e⁻ **further**  ·  2. More inner-shell **SHIELDING**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(chainBox, 0, 166, '3. **Weaker electrostatic attraction**  →  4. Outer e⁻ **LOST MORE EASILY**!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(chainBox, 0, 194, 'Always name SHIELDING explicitly for full exam marks!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Caesium & Francium extension overlay for 'cs'
  const csBox = G(ladG);
  E('rect', { x: -328, y: 100, width: 656, height: 106, rx: 14, fill: 'rgba(185,28,28,0.32)', stroke: '#F87171', 'stroke-width': 3 }, csBox);
  T(csBox, 0, 134, 'EXTEND DOWN: **Caesium (Cs, 6 shells)** & **Francium (Fr)**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(csBox, 0, 166, 'Explosive with water → **CsOH(aq) + H₂(g)** (alkaline!)', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFFFFF', font: FB });
  T(csBox, 0, 194, 'Also react vigorously with chlorine: **2Na + Cl₂ → 2NaCl**', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('mp') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('eq') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('obs') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('oh') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('why') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('cs') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.shake(mid('obs', 0.68), 8);
  d.pop(cPhys, at('phys') + 0.05, end('phys') + 0.2, 780, 365);
  d.pop(mpPanel, at('mp') + 0.05, end('mp') + 0.2, 780, 385);
  d.pop(eqCard, at('eq') + 0.05, end('eq') + 0.2, 785, 385);
  d.pop(trG, at('obs') + 0.05, end('oh') + 0.2, 780, 385);
  d.pop(ladG, at('why') + 0.05, end('cs') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('mp') && t <= end('mp') + 0.3) {
      barRects.forEach(({ r, b }, i) => {
        const p = P(t, at('mp') + 0.1 + i * 0.22, 0.55, easeOut);
        attr(r, 'y', 70 - b.h * p); attr(r, 'height', b.h * p);
      });
    }
    if (t >= at('eq') && t <= end('eq') + 0.3) {
      const f = clamp((t - at('eq')) / Math.max(1, end('eq') - at('eq')));
      eqCard.step(1 + f * 4.6);
    }
    if (t >= at('obs') && t <= end('oh') + 0.3) {
      const isOh = t >= at('oh') - 0.05;
      const purple = isOh ? P(t, at('oh') + 0.1, 0.7) : P(t, mid('obs', 0.7), 0.9) * 0.6;
      const col = purple > 0.35 ? '#A855F7' : '#22C55E';
      waters.forEach(w => { attr(w, 'fill', col); attr(w, 'opacity', lerp(0.42, 0.58, purple)); });
      // Animate floating beads & flame
      const mv = S.reduce ? 0 : 1;
      tr(beads[0], bays[0].x + Math.sin(t * 2.2) * 14 * mv, -30);
      tr(beads[1], bays[1].x + Math.sin(t * 6.5) * 46 * mv, -30);
      tr(beads[2], bays[2].x + Math.sin(t * 9.5) * 34 * mv, -30);
      const flOn = P(t, mid('obs', 0.58), 0.25);
      op(kFlame, flOn);
      if (flOn > 0) tr(kFlame, 0, 0, 0.92 + 0.12 * Math.sin(t * 18) * mv);
      bubPools.forEach(({ x, pool }, bi) => {
        const show = bi === 0 ? P(t, at('obs') + 0.1, 0.3) : (bi === 1 ? P(t, mid('obs', 0.32), 0.3) : P(t, mid('obs', 0.6), 0.3));
        pool.forEach(p => {
          const f = (t * p.spd + p.ph) % 1;
          op(p.el, show * (1 - f) * 0.85);
          attr(p.el, 'cx', x + p.dx * 0.7);
          attr(p.el, 'cy', -28 - f * 72);
        });
      });
      op(ohBox, isOh ? P(t, at('oh') + 0.05, 0.35) : 0);
      setText(trHead, isOh ? 'ALKALINITY TRAP — HYDROXIDE IONS (OH⁻) MAKE pH 13–14!' : 'WATER TROUGH SHOWDOWN — REACTIVITY INCREASES DOWN GROUP I');
    }
    if (t >= at('why')) {
      const isCs = t >= at('cs') - 0.05;
      op(chainBox, isCs ? 0 : 1);
      op(csBox, isCs ? P(t, at('cs') + 0.05, 0.35) : 0);
      setText(ladHead, isCs ? 'EXTENDING GROUP I — CAESIUM & FRANCIUM EXPLODE!' : 'WHY REACTIVITY INCREASES DOWN GROUP I (4-MARK CHAIN)');
      // Pop potassium outer electron outward cleanly
      const popK = S.reduce ? 0.5 : wave(t, 2.4);
      outerDots.forEach(({ od, a, cy, or, ai }) => {
        const lift = ai === 2 ? popK * 24 : (ai === 1 ? popK * 6 : 0);
        attr(od, 'cx', a.x); attr(od, 'cy', cy - or - lift);
        attr(pullLines[ai], 'y2', cy - or - lift);
      });
    }
  };
});
