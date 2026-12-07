/* Scene 7: Quick-fire quiz + stinger (Dr Patel returns Rohan's matte-black boba mug wrapped in
   Joule's Shiny Silver Foil Sleeve; Rohan celebrates low emissivity & high reflectivity — REDUCED dissipated heat!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -348, y: -198, width: 696, height: 396, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, "JOULE'S SIGNATURE EPISODE  ·  GOLDEN ENERGY SHIELD", { size: 20, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 0.8 });

  // Left: Golden Energy Shield Badge
  const badge = G(panel); tr(badge, -118, -30);
  E('path', { d: 'M0,-66 L58,-36 L50,36 L0,70 L-50,36 L-58,-36 Z', fill: ball('#F5B731', '#B45309'), stroke: '#FFF7C2', 'stroke-width': 4 }, badge);
  T(badge, 0, -6, '1 J = 1 Nm', { size: 17, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(badge, 0, 26, '5 / 5', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right: Matte-Black Boba Mug wrapped in Shiny Silver Foil Sleeve bouncing IR!
  const mugG = G(panel); tr(mugG, 118, -28);
  // Matte-black top peeking above silver sleeve
  E('path', { d: 'M-40,-50 L40,-50 L36,-22 L-36,-22 Z', fill: '#18181B', stroke: '#52525B', 'stroke-width': 3 }, mugG);
  // Shiny silver foil sleeve wrapped around mug body
  E('path', { d: 'M-37,-24 L37,-24 L30,52 L-30,52 Z', fill: linGrad('#F8FAFC', '#94A3B8', false), stroke: '#FFFFFF', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, mugG);
  // Lid & teal boba straw
  E('rect', { x: -45, y: -58, width: 90, height: 11, rx: 5, fill: '#27272A', stroke: '#94A3B8', 'stroke-width': 2.5 }, mugG);
  E('rect', { x: -5, y: -86, width: 10, height: 30, rx: 3, fill: '#2DD4BF', stroke: '#0F172A', 'stroke-width': 2 }, mugG);
  T(mugG, 0, 12, 'SHINY', { size: 14, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(mugG, 0, 30, 'FOIL!', { size: 14, weight: 800, anchor: 'middle', fill: '#0C1826' });
  // Bouncing IR reflection arrows on left & right of silver sleeve
  E('path', { d: 'M-78,-4 L-44,12 L-78,28', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, mugG);
  E('path', { d: 'M78,-4 L44,12 L78,28', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, mugG);
  T(mugG, 0, 74, 'IR REFLECTED!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const score = chip(panel, 'DISSIPATED NEVER DESTROYED  ·  SI UNITS LOCKED!', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 82);
  const sub = T(panel, 0, 148, '"Low emissivity, high reflectivity — REDUCED dissipated heat!" — Rohan', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci11Pop(panel, t, at('sting1'), 760, 395);
      tr(badge, -118, -30, 0.96 + 0.06 * wave(t, 1.4));
      op(score, P(t, mid('sting1', 0.35), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.2), 0.35, linear));
    },
  });
  return base;
});
