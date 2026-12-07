/* Scene 7: Quick-fire quiz + stinger (Dr Patel returns Rohan's stopwatch + awards Mole's Master of Equilibrium Badge;
   Rohan nearly says "equal concentrations" before snapping to "CONSTANT levels, at EQUAL effort!"). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'LAB S1 CHEMISTRY · THE DISAPPEARING CROSS', { size: 22, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 1 });
  const pass = T(panel, 0, -24, 'MASTER OF EQUILIBRIUM BADGE', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  CONSTANT ≠ EQUAL  ·  ZERO SHIFT', { size: 21, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 46);
  const sub = T(panel, 0, 126, '"CONSTANT levels, at EQUAL forward and reverse effort!"', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci11Pop(panel, t, at('sting1'), 760, 395);
      op(pass, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.3), 0.35, linear));
    },
  });
  return base;
});
