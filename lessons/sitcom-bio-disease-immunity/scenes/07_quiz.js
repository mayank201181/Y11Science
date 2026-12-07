/* Scene 7: Quick-fire quiz + stinger (Dr Patel confiscates Rohan's leftover penicillin box
   and awards Lab S1's Gold Immune Badge; Rohan catches himself before crediting antibiotics
   for his flu and pivots to B-lymphocytes' complementary antibodies & memory cells!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'LEFTOVER PENICILLIN BOX: CONFISCATED ✓', { size: 23, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 1 });
  const badge = T(panel, 0, -24, 'GOLD IMMUNE BADGE', { size: 50, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  TISSUES + WATER + MEMORY CELLS', { size: 22, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 128, '"Complementary antibodies & long-lived memory cells!" — Rohan', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci11Pop(panel, t, at('sting1'), 760, 395);
      op(badge, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.3), 0.35, linear));
    },
  });
  return base;
});
