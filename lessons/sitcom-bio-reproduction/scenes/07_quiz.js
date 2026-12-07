/* Scene 7: Quick-fire quiz + stinger (Joule opens the pitch-black cupboard revealing Rohan's buried
   pea seeds sprouting vigorously with zero light — Rohan unplugs his desk lamp shouting W-O-W!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, 'PITCH-BLACK CUPBOARD CHECK: LAMP UNPLUGGED!', { size: 22, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 1 });
  // Mini sprouting pot inside dark cupboard
  const potG = G(panel); tr(potG, -190, 12);
  E('rect', { x: -72, y: -108, width: 144, height: 186, rx: 12, fill: '#090D16', stroke: '#475569', 'stroke-width': 3 }, potG);
  E('path', { d: 'M-44,12 L44,12 L34,68 L-34,68 Z', fill: '#9A3412', stroke: '#EA580C', 'stroke-width': 3 }, potG);
  const shoot = G(potG); tr(shoot, 0, 12);
  E('path', { d: 'M-14,0 Q-18,-42 -4,-78 M14,0 Q18,-38 6,-72', fill: 'none', stroke: '#4ADE80', 'stroke-width': 5, 'stroke-linecap': 'round' }, shoot);
  E('ellipse', { cx: -8, cy: -80, rx: 14, ry: 7, fill: '#22C55E', transform: 'rotate(-24 -8 -80)' }, shoot);
  E('ellipse', { cx: 10, cy: -74, rx: 14, ry: 7, fill: '#22C55E', transform: 'rotate(24 10 -74)' }, shoot);
  // Right celebration badges
  const pass = T(panel, 92, -52, 'W-O-W CERTIFIED!', { size: 40, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  NO LIGHT NEEDED', { size: 22, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 92, 16);
  const sub = T(panel, 0, 146, '"Water, Oxygen, and Warmth — W-O-W!" — Rohan', { size: 23, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci11Pop(panel, t, at('sting1'), 760, 395);
      tr(shoot, 0, 12, Math.max(0.05, P(t, at('sting1') + 0.15, 0.7, pop)));
      op(pass, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
