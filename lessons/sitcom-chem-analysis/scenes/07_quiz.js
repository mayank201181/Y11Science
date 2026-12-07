/* Scene 7: Quick-fire quiz + stinger (Chemistry Finale standing ovation: Dr Patel awards Mole's
   Golden Mole Trophy & Rohan's Pencil-Only Lab Badge; Rohan celebrates locking his blue ballpoint
   pen in evidence — pencil baseline, HNO3 with AgNO3, damp litmus, and Rf = 0.60, zero units!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, 'CHEMISTRY FINALE  ·  GOLDEN MOLE TROPHY & PENCIL BADGE', { size: 18.5, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 1 });

  // Left: Golden Mole Trophy emblem
  const trophy = G(panel); tr(trophy, -134, -26);
  E('circle', { r: 66, fill: ball('#F5B731', '#B45309'), stroke: '#FEF08A', 'stroke-width': 4 }, trophy);
  T(trophy, 0, -16, 'GOLDEN', { size: 17, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(trophy, 0, 8, 'MOLE', { size: 22, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(trophy, 0, 34, '5 / 5', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right: Rohan's Pencil-Only Lab Badge (blue ballpoint locked in evidence)
  const badgeG = G(panel); tr(badgeG, 126, -26);
  E('rect', { x: -108, y: -60, width: 216, height: 120, rx: 14, fill: '#1E293B', stroke: '#56D69B', 'stroke-width': 3.5 }, badgeG);
  T(badgeG, 0, -24, 'PENCIL-ONLY BADGE', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(badgeG, 0, 6, 'GRAPHITE ✓  PEN ✗', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(badgeG, 0, 36, 'Rf = 0.60 (no units!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const score = chip(panel, 'PENCIL LINE  ·  HNO₃ + AgNO₃  ·  DAMP LITMUS!', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 86);
  const sub = T(panel, 0, 148, '"Blue ballpoint locked in evidence — Rf = 0.60, zero units!" — Rohan', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci11Pop(panel, t, at('sting1'), 760, 395);
      tr(trophy, -134, -26, 0.96 + 0.06 * wave(t, 1.4));
      op(score, P(t, mid('sting1', 0.35), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.2), 0.35, linear));
    },
  });
  return base;
});
