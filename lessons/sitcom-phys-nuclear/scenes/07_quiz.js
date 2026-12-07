/* Scene 7: Quick-fire quiz + stinger (Dr Patel offers Rohan a gamma-sterilised strawberry from her
   lunchbox; Rohan drops the oven mitts, eats one, and checks his Geiger counter — still 40 counts/min
   background radon: IRRADIATED, NOT CONTAMINATED — zero meltdown!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -348, y: -200, width: 696, height: 400, rx: 24, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -146, 'EPISODE 36  ·  ZERO MELTDOWN ACHIEVED!', { size: 20, weight: 800, anchor: 'middle', fill: SCI11.gold, ls: 0.8 });

  // Left: Gamma-Sterilised Strawberry Lunchbox with green SAFE sticker
  const lunchG = G(panel); tr(lunchG, -130, -24);
  E('rect', { x: -110, y: -62, width: 220, height: 114, rx: 16, fill: '#1E293B', stroke: '#56D69B', 'stroke-width': 3.5 }, lunchG);
  [-52, 0, 52].forEach(bx => {
    const sb = G(lunchG); tr(sb, bx, -6);
    E('path', { d: 'M0,-22 C16,-22 20,-4 10,12 C4,21 -4,21 -10,12 C-20,-4 -16,-22 0,-22 Z', fill: '#EF4444', stroke: '#7F1D1D', 'stroke-width': 2 }, sb);
    E('path', { d: 'M-12,-20 L0,-12 L12,-20 L5,-27 L0,-22 L-5,-27 Z', fill: '#22C55E', stroke: '#14532D', 'stroke-width': 1.5 }, sb);
  });
  T(lunchG, 0, 38, 'IRRADIATED · SAFE!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right: Geiger-Müller Counter showing steady 40 counts/min background!
  const gmG = G(panel); tr(gmG, 140, -24);
  E('rect', { x: -110, y: -62, width: 220, height: 114, rx: 16, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3.5 }, gmG);
  E('rect', { x: -88, y: -42, width: 176, height: 48, rx: 8, fill: '#064E3B', stroke: '#34D399', 'stroke-width': 2 }, gmG);
  T(gmG, 0, -10, '40 counts/min', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gmG, 0, 32, 'PURE BACKGROUND RADON!', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const score = chip(panel, '5 / 5  ·  IRRADIATED, NOT CONTAMINATED!', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 86);
  const sub = T(panel, 0, 148, '"Still 40 counts/min — zero meltdown!" — Rohan (no oven mitts)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = sci11QuizScene(S, {
    accent: SCI11.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      sci11Pop(panel, t, at('sting1'), 760, 395);
      tr(lunchG, -130, -24, 0.96 + 0.05 * wave(t, 1.3));
      op(score, P(t, mid('sting1', 0.35), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.2), 0.35, linear));
    },
  });
  return base;
});
