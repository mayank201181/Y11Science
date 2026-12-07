/* Scene 5: Dissolving, saturation & measuring solubility at 40 C (Edexcel 4CH1 · 1.5C-1.7C).
   Showpieces:
   1. Vocabulary Grid (Solute, Solvent, Solution, Soluble/Insoluble, Aqueous (aq)).
   2. Conservation-of-Mass Digital Lab Scale (10 g salt + 100 g water -> 110.0 g!).
   3. Saturated Solution Beaker with excess undissolved crystals.
   4. Animated 4-Step Solubility Practical at 40 C + Worked Calculation (10 / 25 x 100 = 40 g/100 g) & cooling crystallisation curve. */
scene('solutions', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole');

  // 1. Vocabulary Grid ('vocab')
  const vocG = sci11Steps(d.fg, 'DISSOLVING & SOLUTIONS — EXAM VOCABULARY', [
    ['SOLUTE', 'Substance that dissolves (salt, sugar)'],
    ['SOLVENT', 'Liquid it dissolves in (e.g. water)'],
    ['SOLUTION', 'Uniform mixture (**solute + solvent**)'],
    ['AQUEOUS', 'Water is the solvent — symbol **(aq)**'],
  ], { w: 720, stroke: SCI11.accent });

  // 2. Conservation of Mass Digital Balance ('mass')
  const massG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, massG);
  T(massG, 0, -180, 'CONSERVATION OF MASS — DISSOLVING IS PHYSICAL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Digital balance + beaker on left (cx = -155)
  E('rect', { x: -275, y: 84, width: 240, height: 68, rx: 12, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 3.5 }, massG);
  E('rect', { x: -245, y: 98, width: 180, height: 40, rx: 8, fill: '#022C22', stroke: '#34D399', 'stroke-width': 2.5 }, massG);
  const scaleRead = T(massG, -155, 126, '100.0 g', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const mBeak = beaker(massG, 165, 175, { level: 0.65, liquid: '#0EA5E9', opacity: 0.65 }); tr(mBeak, -155, -14);
  // Salt particles falling and spreading evenly in water
  const rS = rng(44), sDots = [];
  for (let i = 0; i < 14; i++) {
    sDots.push({
      el: E('circle', { r: 6.5, fill: '#F8FAFC', stroke: '#CBD5E1', 'stroke-width': 1.5 }, massG),
      sx: -175 + rS() * 40, sy: -138 + rS() * 22,
      ex: -220 + rS() * 130, ey: -36 + rS() * 96, ph: rS() * TAU,
    });
  }
  T(massG, -155, -138, '+ 10 g salt', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right equation & explanation
  E('rect', { x: 4, y: -120, width: 320, height: 118, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 3 }, massG);
  T(massG, 164, -82, '10 g + 100 g = 110 g', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(massG, 164, -40, 'Salt is **NOT destroyed**!\nParticles mix evenly by random motion.', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
  E('rect', { x: 4, y: 18, width: 320, height: 122, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, massG);
  T(massG, 164, 52, 'PHYSICAL CHANGE (REVERSIBLE)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(massG, 164, 86, 'No new substance made.\nEvaporate water → recover **10 g salt**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });

  // 3. Saturated Solution Beaker ('sat')
  const satG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, satG);
  T(satG, 0, -170, 'SATURATED SOLUTION — MAXIMUM DISSOLVED SOLUTE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const satBeak = beaker(satG, 185, 200, { level: 0.68, liquid: '#0EA5E9', opacity: 0.55 }); tr(satBeak, -175, 16);
  const rSat = rng(82);
  for (let i = 0; i < 16; i++) E('circle', { cx: -248 + rSat() * 146, cy: -34 + rSat() * 124, r: 5.5, fill: '#F8FAFC', opacity: 0.85 }, satG);
  // Undissolved solid pile sitting at bottom
  E('path', { d: 'M-235,112 Q-175,78 -115,112 Z', fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2.5 }, satG);
  T(satG, -175, 152, 'Excess undissolved solid!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -24, y: -116, width: 348, height: 242, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#F5B731', 'stroke-width': 3 }, satG);
  T(satG, -4, -74, '• Holds the **maximum** solute possible\n   at that fixed temperature', { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 27 });
  T(satG, -4, -4, '• Extra solid sits **undissolved** at bottom\n   (visual proof of saturation!)', { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 27 });
  T(satG, -4, 68, '• **Higher temperature** usually lets\n   solvent dissolve **more** solute!', { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#FDBA74', font: FB, lh: 27 });

  // 4. SHOWPIECE: 4-Step Solubility Practical at 40 °C ('prac1' + 'prac2')
  const pracG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, pracG);
  T(pracG, 0, -190, 'MEASURING SOLUBILITY AT 40 °C (g PER 100 g WATER)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pTiles = [
    ['STEP 1', '40 °C Water Bath', 'Stir excess solid\nuntil undissolved\n(SATURATED)', '#38BDF8'],
    ['STEP 2', 'Filter Excess', 'Filter off\nundissolved\nNH₄Cl solid', '#34D399'],
    ['STEP 3', 'Evaporate Dry', 'Weigh basin + sol.\nHeat to CONSTANT\nMASS (all H₂O off)', '#FB923C'],
    ['STEP 4', 'Scale to 100 g', 'Dry solid ÷\nwater lost\n× 100', '#C084FC'],
  ].map(([num, title, desc, col], i) => {
    const cx = -246 + i * 164;
    const tg = G(pracG); tr(tg, cx, -32);
    E('rect', { x: -75, y: -122, width: 150, height: 222, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -90, num, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, -60, title, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(tg, 0, -24, desc, { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 22 });
    return tg;
  });
  const formChip = chip(pracG, 'Solubility = (mass of dry solid ÷ mass of water lost) × 100', { size: 18.5, fill: '#2E1065', stroke: '#C084FC', sw: 3, color: '#FFE45C' });
  tr(formChip, 0, 128);
  const hookFoot = T(pracG, 0, 186, 'Saturated → Filter → Evaporate to constant mass → Scale to 100 g!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // 5. Worked Calculation & Cooling Crystallisation ('calc')
  const calcG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, calcG);
  T(calcG, 0, -180, 'WORKED NUMBERS CHECK & COOLING CRYSTALLISATION', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left worked arithmetic box
  E('rect', { x: -322, y: -135, width: 322, height: 315, rx: 16, fill: 'rgba(245,183,49,0.1)', stroke: '#F5B731', 'stroke-width': 3 }, calcG);
  T(calcG, -161, -96, 'SCALING TO 100 g WATER', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(calcG, -300, -52, 'Dry solid remaining = **10 g**\nWater evaporated = **25 g**', { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB, lh: 28 });
  E('line', { x1: -300, y1: 6, x2: -22, y2: 6, stroke: '#475569', 'stroke-width': 2 }, calcG);
  T(calcG, -161, 44, '(10 ÷ 25) × 100', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(calcG, -161, 86, '= 0.4 × 100', { size: 23, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const ansC = chip(calcG, '= 40 g per 100 g water', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(ansC, -161, 138);
  // Right mini solubility curve showing cooling -> crystallisation
  E('rect', { x: 18, y: -135, width: 304, height: 315, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 3 }, calcG);
  T(calcG, 170, -96, 'COOLING A SATURATED SOL.', { size: 18.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: 58, y1: 72, x2: 286, y2: 72, stroke: '#94A3B8', 'stroke-width': 2.5 }, calcG);
  E('line', { x1: 58, y1: -68, x2: 58, y2: 72, stroke: '#94A3B8', 'stroke-width': 2.5 }, calcG);
  T(calcG, 172, 98, 'Temperature →', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  E('path', { d: 'M64,52 Q168,26 272,-58', fill: 'none', stroke: '#34D399', 'stroke-width': 5, 'stroke-linecap': 'round' }, calcG);
  const coolDot = E('circle', { r: 8.5, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, calcG);
  const crysDrop = arrow(calcG, 245, -28, 245, 44, { color: '#FB7185', width: 4, head: 12 });
  T(calcG, 170, 134, 'Cool down → solubility drops →\n**excess solid crystallises out!**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('mass') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('sat') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('prac1') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('prac2') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('calc') - 0.05, { conf: 'mole', cast: { mole: { x: 235, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(vocG, at('vocab') + 0.06, end('vocab') + 0.2, 780, 385);
  d.pop(massG, at('mass') + 0.06, end('mass') + 0.2, 780, 385);
  d.pop(satG, at('sat') + 0.06, end('sat') + 0.2, 780, 385);
  d.pop(pracG, at('prac1') + 0.05, end('prac2') + 0.2, 780, 385);
  d.pop(calcG, at('calc') + 0.06, end('calc') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('mass') - 0.05 && t <= end('mass') + 0.3) {
      const p = P(t, at('mass') + 0.2, 2.4, ease);
      sDots.forEach(q => {
        attr(q.el, 'cx', lerp(q.sx, q.ex, p) + Math.sin(t * 3 + q.ph) * 4 * p);
        attr(q.el, 'cy', lerp(q.sy, q.ey, p) + Math.cos(t * 3.2 + q.ph) * 4 * p);
      });
      setText(scaleRead, (100 + 10 * p).toFixed(1) + ' g');
    }
    if (t >= at('prac1') - 0.05 && t <= end('prac2') + 0.3) {
      const onP2 = t >= at('prac2') - 0.05;
      pTiles.forEach((tg, i) => op(tg, (onP2 ? i >= 2 : i < 2) ? 1 : 0.42));
      op(formChip, onP2 ? 1 : 0.25);
      op(hookFoot, onP2 ? 1 : 0.35);
    }
    if (t >= at('calc') - 0.05 && t <= end('calc') + 0.3) {
      const cp = P(t, at('calc') + 1.5, Math.max(1.5, end('calc') - at('calc') - 2.0), ease);
      const u = 1 - cp;
      // Quadratic curve from (64,52) ctrl (168,26) to (272,-58)
      const cx = (1 - u) * (1 - u) * 64 + 2 * (1 - u) * u * 168 + u * u * 272;
      const cy = (1 - u) * (1 - u) * 52 + 2 * (1 - u) * u * 26 + u * u * (-58);
      attr(coolDot, 'cx', cx); attr(coolDot, 'cy', cy);
      crysDrop.set(cp);
    }
  };
});
