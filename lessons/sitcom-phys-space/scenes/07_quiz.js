/* Scene 7: Quick-fire quiz + Season Finale stinger (Joule unlocks the Season Finale trophy & returns
   Rohan's Lab S1 Season Pass for mastering all 37 IGCSE Triple Science topics; Rohan catches himself
   on the Bathroom-Tap Colour Trap: "Physics is NOT plumbing!"). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -132, 'LAB NOTES LIVE · SEASON FINALE COMPLETE!', { size: 22, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 1 });
  const pass = T(panel, 0, -34, 'SEASON PASS UNLOCKED', { size: 46, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '37 / 37 TOPICS  ·  ZERO SUN-SUPERNOVA MYTHS', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 42);
  const sub = T(panel, 0, 128, '"Hot red tap shower — physics is NOT plumbing!" — Rohan', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.gold,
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
