/* Scene 7: Quick-fire quiz + stinger (Dr Patel hands back Rohan's metal toaster fitted with a fresh
   13 A live-wire fuse + green/yellow earth wire; Rohan's hair stands up from hugging a polythene rod — electrons only!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -348, y: -198, width: 696, height: 396, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -144, "JOULE'S ELECTRICITY SPECIAL  ·  5 / 5 MASTERED!", { size: 20, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 0.6 });

  // Left: Golden Electricity Shield Badge
  const badge = G(panel); tr(badge, -138, -28);
  E('path', { d: 'M0,-66 L58,-36 L50,36 L0,70 L-50,36 L-58,-36 Z', fill: ball('#F5B731', '#B45309'), stroke: '#FFF7C2', 'stroke-width': 4 }, badge);
  T(badge, 0, -6, '1 V = 1 J/C', { size: 15.5, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(badge, 0, 26, '5 / 5', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right: Safely wired metal toaster + UK 3-pin plug with 13 A live fuse & striped earth wire!
  const toastG = G(panel); tr(toastG, 92, -26);
  E('rect', { x: -78, y: -42, width: 156, height: 84, rx: 14, fill: linGrad('#CBD5E1', '#64748B', true), stroke: '#56D69B', 'stroke-width': 3.5 }, toastG);
  E('rect', { x: -54, y: -50, width: 42, height: 10, rx: 4, fill: '#0F172A' }, toastG);
  E('rect', { x: 12, y: -50, width: 42, height: 10, rx: 4, fill: '#0F172A' }, toastG);
  T(toastG, 0, -4, '13 A LIVE FUSE', { size: 13.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(toastG, 0, 18, '+ EARTH BOLTED!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#14532D' });
  // Striped earth wire leaving bottom
  E('path', { d: 'M-24,42 L-24,62 L40,62', fill: 'none', stroke: '#22C55E', 'stroke-width': 6, 'stroke-linecap': 'round' }, toastG);
  E('path', { d: 'M-24,42 L-24,62 L40,62', fill: 'none', stroke: '#FACC15', 'stroke-width': 6, 'stroke-dasharray': '8 8' }, toastG);
  // Floating static polythene rod spark cleanly right of toaster
  const rodSp = spark(toastG, 11, { color: '#38BDF8', seed: 5 }); tr(rodSp, 118, -32);
  T(toastG, 120, -4, 'e⁻ ONLY!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const score = chip(panel, 'CURRENT NEVER USED UP  ·  LIVE BROWN · NEUTRAL BLUE · EARTH STRIPED', { size: 16, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(score, 0, 82);
  const sub = T(panel, 0, 148, '"Why is my hair standing up?! Relax, electrons only — zero rogue protons!"', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci11Pop(panel, t, at('sting1'), 760, 395);
      tr(badge, -138, -28, 0.96 + 0.06 * wave(t, 1.4));
      rodSp.upd(t);
      op(score, P(t, mid('sting1', 0.35), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.2), 0.35, linear));
    },
  });
  return base;
});
