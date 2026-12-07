/* Scene 7: Quick-fire quiz + stinger (Dr Patel awards Mole's Clean-Air Inspector Badge & returns Rohan's
   corrected IR ≠ OZONE poster; Rohan celebrates 0°C ice water, 78% N2 / 21% O2 air, and cooling his copper syringe!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, 'CHEMISTRY OF THE ENVIRONMENT  ·  CLEAN-AIR BADGE', { size: 19.5, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 1 });

  // Left: Clean-Air Inspector Badge emblem
  const badge = G(panel); tr(badge, -120, -28);
  E('circle', { r: 64, fill: ball('#2DD4BF', '#0F766E'), stroke: '#FFE45C', 'stroke-width': 4 }, badge);
  T(badge, 0, -12, 'CLEAN AIR', { size: 17, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(badge, 0, 22, '5 / 5', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right: Returned & corrected poster ("IR ≠ OZONE")
  const postG = G(panel); tr(postG, 120, -28);
  E('rect', { x: -94, y: -58, width: 188, height: 116, rx: 12, fill: '#1E293B', stroke: '#56D69B', 'stroke-width': 3.5 }, postG);
  T(postG, 0, -20, 'GREENHOUSE:', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(postG, 0, 8, 'CO₂/CH₄ → IR', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(postG, 0, 36, 'IR ≠ OZONE!', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const score = chip(panel, 'COOL SYRINGE  ·  0 °C / 100 °C  ·  NOₓ FROM AIR!', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 84);
  const sub = T(panel, 0, 148, '"0 °C ice water, 78% N₂ / 21% O₂, and I let the syringe cool!" — Rohan', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci11Pop(panel, t, at('sting1'), 760, 395);
      tr(badge, -120, -28, 0.96 + 0.06 * wave(t, 1.4));
      op(score, P(t, mid('sting1', 0.35), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.2), 0.35, linear));
    },
  });
  return base;
});
