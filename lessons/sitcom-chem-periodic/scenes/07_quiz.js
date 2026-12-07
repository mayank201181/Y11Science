/* Scene 7: Quick-fire quiz + stinger (Mole awards Rohan the Group 0 Full-Shell Unbothered Pass;
   Rohan claims he's as calm as argon — until a tiny lilac flame pops up!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'GROUP 0 NOBLE SHIELD  ·  FULL OUTER SHELL ACHIEVED', { size: 21, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 1 });
  const pass = T(panel, 0, -24, 'UNBOTHERED LIKE ARGON', { size: 38, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  ZERO RED-PEN SLIPS', { size: 24, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 128, '"...until potassium hits water and lights up LILAC!" — Rohan', { size: 22.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  // Mini lilac flame popping cleanly to the right of the banner on sting2
  const miniFlame = G(panel); tr(miniFlame, 290, -24);
  E('circle', { cx: 0, cy: -16, r: 28, fill: glow('#C084FC') }, miniFlame);
  E('path', { d: 'M0,10 C-14,-2 -11,-28 0,-46 C11,-28 14,-2 0,10 Z', fill: '#C084FC', stroke: '#F5D0FE', 'stroke-width': 2 }, miniFlame);
  E('path', { d: 'M0,8 C-6,0 -5,-14 0,-26 C5,-14 6,0 0,8 Z', fill: '#FAF5FF' }, miniFlame);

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
      const fOn = P(t, mid('sting2', 0.55), 0.3, pop);
      op(miniFlame, fOn);
      if (fOn > 0) tr(miniFlame, 290, -24, fOn * (1 + (S.reduce ? 0 : 0.08 * Math.sin(t * 16))));
    },
  });
  return base;
});
