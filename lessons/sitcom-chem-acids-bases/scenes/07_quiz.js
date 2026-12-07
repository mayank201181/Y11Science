/* Scene 7: Quick-fire quiz + stinger (Dr Patel returns Rohan's burette with Mole's Golden Burette Badge;
   Rohan snaps hot-pink phenolphthalein colourless on one drop and remembers to repeat WITHOUT indicator first!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, 'ACIDS, BASES & SALTS  ·  GOLDEN BURETTE BADGE', { size: 20, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 1 });

  // Left: Golden Burette Badge emblem
  const badge = G(panel); tr(badge, -118, -32);
  E('circle', { r: 64, fill: ball('#F5B731', '#B45309'), stroke: '#FFF7C2', 'stroke-width': 4 }, badge);
  T(badge, 0, -8, '±0.05 cm³', { size: 19, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(badge, 0, 22, '5 / 5', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right: Returned Burette + Hot-Pink -> Colourless Phenolphthalein Flask
  const rigG = G(panel); tr(rigG, 118, -22);
  E('rect', { x: -8, y: -92, width: 16, height: 54, rx: 3, fill: 'rgba(207,231,245,0.12)', stroke: '#CFE7F5', 'stroke-width': 2.5 }, rigG);
  E('rect', { x: -6, y: -74, width: 12, height: 34, fill: '#38BDF8', opacity: 0.7 }, rigG);
  E('rect', { x: -16, y: -40, width: 32, height: 6, rx: 2, fill: '#F5B731' }, rigG);
  const flSting = flask(rigG, 0.5, { level: 0.52, liquid: '#EC4899', opacity: 0.85 }); tr(flSting, 0, 18);
  const flTag = T(rigG, 0, 88, 'Hot-Pink → Colourless!', { size: 15, weight: 800, anchor: 'middle', fill: '#F472B6' });

  const score = chip(panel, 'H⁺ + OH⁻ → H₂O  ·  3 SALT ROUTES LOCKED!', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 102);
  const sub = T(panel, 0, 156, '"Wait — repeat WITHOUT indicator before crystallising!" — Rohan', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci11Pop(panel, t, at('sting1'), 760, 395);
      tr(badge, -118, -32, 0.96 + 0.06 * wave(t, 1.4));
      const snap = t >= mid('sting2', 0.22);
      flSting.set(0.52, snap ? '#94A3B8' : '#EC4899');
      flSting.liquid.setAttribute('opacity', snap ? '0.24' : '0.85');
      setText(flTag, snap ? 'Colourless — Repeat Dye-Free!' : 'Hot-Pink Endpoint!');
      op(score, P(t, mid('sting1', 0.35), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
