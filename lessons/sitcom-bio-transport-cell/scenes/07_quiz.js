/* Scene 7: Quick-fire quiz + stinger (Cell awards Rohan the Golden VIP Pass to the ATP Escalator;
   Rohan catches himself before claiming salt "sucked" water from his fries!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'GOLDEN VIP BOARDING PASS', { size: 24, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 1 });
  const pass = T(panel, 0, -24, 'THE ATP ESCALATOR', { size: 46, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const spL = spark(panel, 15, { color: '#FFE45C', seed: 1 }); tr(spL, -296, -38);
  const spR = spark(panel, 15, { color: '#FFE45C', seed: 5 }); tr(spR, 296, -38);
  const score = chip(panel, '5 / 5  ·  ZERO OSMOSIS FELONIES', { size: 24, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 46);
  const sub = T(panel, 0, 128, '"Lowered the external water potential!" — Rohan', { size: 24, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci11Pop(panel, t, at('sting1'), 760, 395);
      spL.upd(t); spR.upd(t);
      op(pass, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.3), 0.35, linear));
    },
  });
  return base;
});
