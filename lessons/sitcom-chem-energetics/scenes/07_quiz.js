/* Scene 7: Quick-fire quiz + stinger (Dr Patel returns Rohan's insulated polystyrene boba cup with
   Joule's Golden Calorimeter Badge; Rohan celebrates melting ice absorbing heat — endothermic +ΔH!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, 'CHEMICAL ENERGETICS  ·  GOLDEN CALORIMETER BADGE', { size: 20, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 1 });

  // Left: Golden Calorimeter Badge emblem
  const badge = G(panel); tr(badge, -110, -32);
  E('circle', { r: 64, fill: ball('#F5B731', '#B45309'), stroke: '#FFF7C2', 'stroke-width': 4 }, badge);
  T(badge, 0, -8, 'q = mcΔT', { size: 20, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(badge, 0, 22, '5 / 5', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right: Returned Polystyrene Iced Boba Cup with melting ice (+ΔH!)
  const cupG = G(panel); tr(cupG, 115, -30);
  E('path', { d: 'M-44,-48 L44,-48 L32,54 L-32,54 Z', fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, cupG);
  E('rect', { x: -50, y: -58, width: 100, height: 12, rx: 5, fill: '#E2E8F0', stroke: '#64748B', 'stroke-width': 2.5 }, cupG);
  E('rect', { x: -5, y: -86, width: 10, height: 32, rx: 3, fill: '#2DD4BF', stroke: '#0F172A', 'stroke-width': 2 }, cupG);
  // Ice cubes inside
  [[-16, -24], [8, -28], [-4, -8]].forEach(([ix, iy]) => E('rect', { x: ix, y: iy, width: 15, height: 14, rx: 3, fill: '#BAE6FD', stroke: '#38BDF8', 'stroke-width': 2 }, cupG));
  // Boba pearls at bottom
  [[-16, 40], [0, 44], [16, 40], [-8, 28], [10, 29]].forEach(([bx, by]) => E('circle', { cx: bx, cy: by, r: 5, fill: '#3B2F2F' }, cupG));
  T(cupG, 0, 74, 'Ice melting: +ΔH!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const score = chip(panel, 'BENDO/MEXO  ·  m = WATER  ·  SIGNS LOCKED!', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 82);
  const sub = T(panel, 0, 148, '"Melting ice = endothermic (+ΔH), lid cuts heat loss!" — Rohan', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci11Pop(panel, t, at('sting1'), 760, 395);
      tr(badge, -110, -32, 0.96 + 0.06 * wave(t, 1.4));
      op(score, P(t, mid('sting1', 0.35), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.2), 0.35, linear));
    },
  });
  return base;
});
