/* Scene 7: Quick-fire quiz + stinger (Dr Patel awards Rohan his Lab S1 Cardiac Clearance badge with live beating
   heart & ECG pulse; Rohan catches himself right before calling the pulmonary artery oxygenated!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, 'LAB S1 CARDIAC CLEARANCE', { size: 25, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 1 });

  // Animated beating heart + ECG pulse trace trophy badge
  const bBadge = G(panel); tr(bBadge, 0, -48);
  E('rect', { x: -210, y: -38, width: 420, height: 76, rx: 16, fill: '#082F49', stroke: '#7DD3FC', 'stroke-width': 3 }, bBadge);
  E('path', { d: 'M-188,6 L-120,6 L-104,-6 L-90,14 L-76,-26 L-60,24 L-44,6 L42,6 L58,-6 L72,14 L86,-26 L102,24 L118,6 L188,6', fill: 'none', stroke: '#56D69B', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, bBadge);
  const ecgDot = E('circle', { cx: -188, cy: 6, r: 7, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, bBadge);
  const bHeart = G(bBadge); tr(bHeart, -152, -2);
  E('path', { d: 'M0,18 C-26,0 -28,-22 -12,-22 C-4,-22 0,-14 0,-10 C0,-14 4,-22 12,-22 C28,-22 26,0 0,18 Z', fill: '#EF4444', stroke: '#FFE4E6', 'stroke-width': 2.5 }, bHeart);

  const score = chip(panel, '5 / 5  ·  ZERO PULMONARY BLUNDERS  ·  PASSIVE VALVES INTACT', { size: 17.5, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 56);
  const sub = T(panel, 0, 130, '"Right ventricle → semilunar valve → DEOXYGENATED pulmonary artery!"', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.rose,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci11Pop(panel, t, at('sting1'), 760, 395);
      op(bBadge, 0.35 + 0.65 * P(t, at('sting1') + 0.2, 0.35, pop));
      const beat = 1 + 0.14 * Math.pow(wave(t, 0.8), 4);
      tr(bHeart, -152, -2, beat);
      attr(ecgDot, 'cx', lerp(-184, 184, (t * 0.45) % 1));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
