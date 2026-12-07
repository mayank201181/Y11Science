/* Scene 7: Quick-fire quiz + stinger (Dr Patel awards Rohan his Airtight Potometer Clearance badge;
   Rohan catches himself right before saying "pumping glucose down its xylem"!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, 'LAB S1 PLANT TRANSPORT CLEARANCE', { size: 24, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 1 });

  // Mini animated capillary potometer trophy badge
  const bCap = G(panel); tr(bCap, 0, -48);
  E('rect', { x: -200, y: -18, width: 400, height: 36, rx: 18, fill: '#082F49', stroke: '#CFE7F5', 'stroke-width': 4 }, bCap);
  E('rect', { x: -192, y: -10, width: 384, height: 20, rx: 10, fill: '#0284C7' }, bCap);
  const bBub = E('ellipse', { cx: -120, cy: 0, rx: 16, ry: 7, fill: '#FFFFFF', stroke: '#FFE45C', 'stroke-width': 3 }, bCap);
  const bLeaf = leaf(bCap, 0.34); tr(bLeaf, 186, -4, 0.34, -22);

  const score = chip(panel, '5 / 5  ·  ZERO AIRLOCKS  ·  ZERO ROOT CHLOROPLASTS', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 52);
  const sub = T(panel, 0, 132, '"Cohesive water UP xylem; living phloem translocates sucrose BOTH ways!"', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci11Pop(panel, t, at('sting1'), 760, 395);
      op(bCap, 0.35 + 0.65 * P(t, at('sting1') + 0.2, 0.35, pop));
      attr(bBub, 'cx', lerp(-145, 135, (t * 0.35) % 1));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
