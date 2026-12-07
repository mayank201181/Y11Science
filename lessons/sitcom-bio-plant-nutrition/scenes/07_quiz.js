/* Scene 7: Quick-fire quiz + stinger (Dr Patel awards Rohan his crisp blue-black foil tan-line badge;
   Rohan catches himself right before saying "chlorophyll making energy"!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, 'LAB S1 PLANT NUTRITION CLEARANCE', { size: 24, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 1 });
  // Mini foil tan-line leaf trophy badge
  const bLeaf = G(panel); tr(bLeaf, -125, -42);
  E('path', { d: 'M0,0 C50,-56 200,-64 250,0 C200,64 50,56 0,0 Z', fill: '#1E1B4B', stroke: '#818CF8', 'stroke-width': 3.5 }, bLeaf);
  E('rect', { x: 96, y: -44, width: 58, height: 88, rx: 6, fill: '#C27803', stroke: '#FBBF24', 'stroke-width': 2.5 }, bLeaf);
  const score = chip(panel, '5 / 5  ·  ZERO BUNSEN FIRES  ·  CRISP TAN-LINE', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 56);
  const sub = T(panel, 0, 134, '"Absorbing red & blue light while respiring 24/7!" — Rohan', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci11Pop(panel, t, at('sting1'), 760, 395);
      op(bLeaf, 0.35 + 0.65 * P(t, at('sting1') + 0.2, 0.35, pop));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
