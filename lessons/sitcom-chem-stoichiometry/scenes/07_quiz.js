/* Scene 7: Quick-fire quiz + stinger (Mole awards Rohan the Golden Avogadro Badge;
   Rohan celebrates with 25 cm³ of boba tea — instantly converting it to 0.025 dm³ so Joule's alarm stays off!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -190, width: 690, height: 380, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -132, "MOLE'S SIGNATURE EPISODE  ·  GOLDEN AVOGADRO BADGE", { size: 20, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 1 });
  // Golden badge emblem
  const badge = G(panel); tr(badge, 0, -34);
  E('circle', { r: 62, fill: ball('#F5B731', '#B45309'), stroke: '#FFF7C2', 'stroke-width': 4 }, badge);
  T(badge, 0, -6, '6.02×10²³', { size: 21, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(badge, 0, 22, '5 / 5', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const score = chip(panel, 'COEFFICIENTS OUT OF Mr  ·  ÷ 1,000 MASTERED!', { size: 21, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 68);
  const sub = T(panel, 0, 144, '"25 cm³ boba — wait, 0.025 dm³! Zero alarms!" — Rohan', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.violet,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci11Pop(panel, t, at('sting1'), 760, 395);
      tr(badge, 0, -34, 0.96 + 0.06 * wave(t, 1.4));
      op(score, P(t, mid('sting1', 0.35), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
