/* Scene 1: Crude oil & fractional distillation.
   Hydrocarbon & mixture definition -> SHOWPIECE: Bespoke Animated Fractional Distillation Tower
   (Cool ~25 °C Top to Hot ~350 °C Bottom, all 7 fractions, rising crude vapours, live downward trend gauges) ->
   Intermolecular Dispersion (van der Waals) Forces comparison panel. */
scene('crude', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Hydrocarbon & crude oil mixture card ('hydro')
  const cHydro = sci11Card(d.fg,
    '**HYDROCARBON:** compound of **carbon and hydrogen ONLY**!\n• **Crude oil:** finite, non-renewable **MIXTURE** (NOT a compound!)\n• Formed over millions of years from ancient marine organisms\n• Separated by **fractional distillation** — a **PHYSICAL** process!',
    { w: 715, size: 22.5, tab: 'CRUDE OIL BASICS', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Bespoke Animated Fractional Distillation Tower ('tower' .. 'trends')
  const towerPanel = G(d.fg);
  E('rect', { x: -362, y: -246, width: 724, height: 492, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, towerPanel);
  const towTitle = T(towerPanel, 0, -206, 'FRACTIONATING COLUMN · COOL TOP TO HOT BOTTOM', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Temperature bar (left)
  E('rect', { x: -332, y: -170, width: 22, height: 332, rx: 11, fill: linGrad('#38BDF8', '#EF4444', true), stroke: '#CBD5E1', 'stroke-width': 2 }, towerPanel);
  T(towerPanel, -296, -154, '~25 °C', { size: 17, weight: 800, fill: '#38BDF8' });
  T(towerPanel, -296, -134, 'COOL TOP', { size: 14, weight: 800, fill: '#BAE6FD', font: FB });
  T(towerPanel, -296, 134, '~350 °C', { size: 17, weight: 800, fill: '#FF6B6B' });
  T(towerPanel, -296, 154, 'HOT BOTTOM', { size: 14, weight: 800, fill: '#FCA5A5', font: FB });

  // Crude oil heated inlet pipe
  E('path', { d: 'M-296,92 L-220,92 L-220,126 L-198,126', fill: 'none', stroke: '#A78BFA', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, towerPanel);
  T(towerPanel, -296, 58, 'Vaporised', { size: 14.5, weight: 800, fill: '#C4B5FD', font: FB });
  T(towerPanel, -296, 76, 'crude oil', { size: 14.5, weight: 800, fill: '#C4B5FD', font: FB });

  // Tower body (x: -196..-92, y: -174..166)
  E('rect', { x: -196, y: -174, width: 104, height: 340, rx: 14, fill: linGrad('#0C4A6E', '#7C2D12', true), stroke: '#94A3B8', 'stroke-width': 3.5 }, towerPanel);
  // Condensation trays (6 dashed plates separating 7 bands)
  for (let i = 1; i <= 6; i++) {
    const yy = -174 + i * (340 / 7);
    E('line', { x1: -194, y1: yy, x2: -94, y2: yy, stroke: 'rgba(226,232,240,0.65)', 'stroke-width': 2, 'stroke-dasharray': '7 5' }, towerPanel);
  }
  // Animated rising vapour particles clipped inside tower
  const tClip = E('clipPath', { id: 'coTowerClip' }, defs());
  E('rect', { x: -194, y: -172, width: 100, height: 336, rx: 12 }, tClip);
  const vapG = G(towerPanel, { 'clip-path': 'url(#coTowerClip)' });
  const rVap = rng(26);
  const vaps = [];
  for (let i = 0; i < 16; i++) {
    const vx = -182 + rVap() * 76, ph = rVap(), sp = 0.22 + rVap() * 0.2;
    const col = i < 6 ? '#7DD3FC' : (i < 11 ? '#FDE047' : '#FB923C');
    const c = E('circle', { r: 4.5 + rVap() * 2.5, fill: col, opacity: 0.85 }, vapG);
    vaps.push({ c, vx, ph, sp, maxY: -162 + (i % 7) * 48 });
  }

  // 7 fraction outlet rows (y from -150 to +144, spacing 49 px)
  const FRACS = [
    ['Refinery gas', 'C1–C4 · <25 °C · LPG', '#7DD3FC', true],
    ['Gasoline / petrol', 'C5–C10 · cars', '#38BDF8', true],
    ['Naphtha', 'C8–C12 · plastics', '#2DD4BF', true],
    ['Kerosene', 'C10–C16 · jet fuel', '#56D69B', true],
    ['Diesel / gas oil', 'C14–C20 · lorries', '#FDE047', false],
    ['Fuel oil', 'C20–C70 · ships', '#FB923C', false],
    ['Bitumen residue', 'C70+ · roads/roofs', '#F87171', false],
  ];
  const fracRows = FRACS.map(([name, info, col, isTop], i) => {
    const y = -150 + i * 48.5;
    const rg = G(towerPanel);
    E('line', { x1: -92, y1: y, x2: -62, y2: y, stroke: col, 'stroke-width': 3 }, rg);
    E('polygon', { points: `-64,${y - 4.5} -55,${y} -64,${y + 4.5}`, fill: col }, rg);
    const bg = E('rect', { x: -50, y: y - 20, width: 256, height: 40, rx: 9, fill: 'rgba(15,23,42,0.85)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, -38, y - 2, name, { size: 15.5, weight: 800, fill: col });
    T(rg, -38, y + 14, info, { size: 13.5, weight: 700, fill: '#E2E8F0', font: FB });
    return { rg, bg, isTop, col };
  });

  // Right-side GOING DOWN trend panel (x: 218..346)
  const trendBox = G(towerPanel);
  E('rect', { x: 216, y: -174, width: 132, height: 340, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: SCI11.gold, 'stroke-width': 2.5 }, trendBox);
  T(trendBox, 282, -148, 'GOING DOWN', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  arrow(trendBox, 282, -134, 282, -92, { color: '#FFE45C', width: 4.5, head: 12 });
  const tBadges = [
    ['Chain Length', 'INCREASES ↑', '#38BDF8', -56],
    ['Boiling Point', 'INCREASES ↑', '#FDE047', 4],
    ['Viscosity', 'THICKER ↑', '#FB923C', 64],
    ['Flammability', 'DECREASES ↓', '#F87171', 124],
  ].map(([k, v, col, yy]) => {
    const bg = G(trendBox);
    E('rect', { x: 224, y: yy - 22, width: 116, height: 50, rx: 9, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, bg);
    T(bg, 282, yy - 3, k, { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(bg, 282, yy + 17, v, { size: 13.5, weight: 800, anchor: 'middle', fill: col, font: FB });
    return bg;
  });

  // Dynamic footer strip
  E('rect', { x: -338, y: 180, width: 676, height: 52, rx: 12, fill: 'rgba(20,83,45,0.58)', stroke: '#56D69B', 'stroke-width': 2.5 }, towerPanel);
  const towFoot = T(towerPanel, 0, 213, 'Vapours rise and CONDENSE (gas → liquid) at their boiling point!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Intermolecular Dispersion Forces Panel ('forces')
  const forcesPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#FF8A3D', 'stroke-width': 4 }, forcesPanel);
  T(forcesPanel, 0, -178, 'WHY LONGER CHAINS HAVE HIGHER BOILING POINTS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Short chain (C3)
  E('rect', { x: -326, y: -146, width: 298, height: 248, rx: 16, fill: 'rgba(14,116,144,0.22)', stroke: '#38BDF8', 'stroke-width': 3 }, forcesPanel);
  T(forcesPanel, -177, -112, 'SHORT CHAIN (e.g. C₃)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const shTop = G(forcesPanel), shBot = G(forcesPanel);
  [-40, 0, 40].forEach((dx, k) => {
    if (k < 2) E('line', { x1: dx, y1: 0, x2: dx + 40, y2: 0, stroke: '#F8FAFC', 'stroke-width': 4.5 }, shTop);
    E('circle', { cx: dx, cy: 0, r: 12, fill: ball('#38BDF8', '#0284C7') }, shTop);
    if (k < 2) E('line', { x1: dx, y1: 0, x2: dx + 40, y2: 0, stroke: '#F8FAFC', 'stroke-width': 4.5 }, shBot);
    E('circle', { cx: dx, cy: 0, r: 12, fill: ball('#38BDF8', '#0284C7') }, shBot);
  });
  [-20, 20].forEach(dx => E('line', { x1: -177 + dx, y1: -44, x2: -177 + dx, y2: 8, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 5', opacity: 0.6 }, forcesPanel));
  T(forcesPanel, -177, 62, 'Smaller surface area → WEAKER\ndispersion forces → LOW bp!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 23 });

  // Right: Long chain (C8)
  E('rect', { x: 28, y: -146, width: 298, height: 248, rx: 16, fill: 'rgba(180,83,9,0.25)', stroke: '#FB923C', 'stroke-width': 3 }, forcesPanel);
  T(forcesPanel, 177, -112, 'LONG CHAIN (e.g. C₈)', { size: 19, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const lgTop = G(forcesPanel), lgBot = G(forcesPanel);
  for (let k = 0; k < 7; k++) {
    const dx = -108 + k * 36;
    if (k < 6) E('line', { x1: dx, y1: 0, x2: dx + 36, y2: 0, stroke: '#F8FAFC', 'stroke-width': 4.5 }, lgTop);
    E('circle', { cx: dx, cy: 0, r: 11, fill: ball('#FB923C', '#C2410C') }, lgTop);
    if (k < 6) E('line', { x1: dx, y1: 0, x2: dx + 36, y2: 0, stroke: '#F8FAFC', 'stroke-width': 4.5 }, lgBot);
    E('circle', { cx: dx, cy: 0, r: 11, fill: ball('#FB923C', '#C2410C') }, lgBot);
    E('line', { x1: 177 + dx, y1: -42, x2: 177 + dx, y2: 6, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '4 4' }, forcesPanel);
  }
  T(forcesPanel, 177, 62, 'More electrons & surface area →\nSTRONGER dispersion forces → HIGH bp!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });

  // Bottom warning bar
  E('rect', { x: -326, y: 120, width: 652, height: 82, rx: 14, fill: 'rgba(127,29,29,0.45)', stroke: '#FF6B6B', 'stroke-width': 3 }, forcesPanel);
  T(forcesPanel, 0, 152, 'MARK-SCHEME RULE: Boiling overcomes INTERMOLECULAR forces', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(forcesPanel, 0, 182, '(dispersion / van der Waals) — NEVER breaks covalent bonds inside!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('tower') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('topfrac') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('botfrac') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('trends') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('forces') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(cHydro, at('hydro') + 0.06, end('hydro') + 0.12, 780, 365);
  d.pop(towerPanel, at('tower') + 0.05, end('trends') + 0.15, 782, 386);
  d.pop(forcesPanel, at('forces') + 0.06, end('forces') + 0.2, 785, 378);

  return t => {
    d.upd(t);
    if (t >= at('tower') - 0.05 && t <= end('trends') + 0.25) {
      // Animate rising crude-oil vapour bubbles
      vaps.forEach(v => {
        const p = ((t - at('tower')) * v.sp + v.ph) % 1;
        attr(v.c, 'cx', v.vx + Math.sin(t * 3.5 + v.ph * 12) * 4);
        attr(v.c, 'cy', lerp(155, v.maxY, p));
        v.c.style.opacity = (0.85 * Math.sin(p * Math.PI)).toFixed(3);
      });
      const inTop = t >= at('topfrac') - 0.05 && t < at('botfrac') - 0.05;
      const inBot = t >= at('botfrac') - 0.05 && t < at('trends') - 0.05;
      const inTr = t >= at('trends') - 0.05;
      fracRows.forEach(({ rg, bg, isTop, col }) => {
        const hi = (inTop && isTop) || (inBot && !isTop);
        op(rg, inTop ? (isTop ? 1 : 0.42) : (inBot ? (!isTop ? 1 : 0.42) : 1));
        attr(bg, 'stroke-width', hi ? 3.5 : 2);
        attr(bg, 'fill', hi ? 'rgba(30,41,59,0.98)' : 'rgba(15,23,42,0.82)');
      });
      op(trendBox, inTr ? 1 : 0.42);
      tBadges.forEach((b, k) => {
        const p = inTr ? P(t, mid('trends', k * 0.2), 0.3, pop) : 1;
        if (inTr) op(b, 0.35 + 0.65 * p);
        else op(b, 1);
      });
      if (inTop) {
        setText(towTitle, 'TOP FRACTIONS · SHORT CHAINS · LOW BOILING POINTS');
        setText(towFoot, 'Refinery gas (LPG) · Gasoline (cars) · Naphtha (plastics) · Kerosene (jets)');
      } else if (inBot) {
        setText(towTitle, 'BOTTOM FRACTIONS · LONG CHAINS · HIGH BOILING POINTS');
        setText(towFoot, 'Diesel (lorries) · Fuel oil (ships) · Bitumen (roads & roofing — NOT car fuel!)');
      } else if (inTr) {
        setText(towTitle, 'DOWN THE COLUMN: CHAIN ↑ · BP ↑ · VISCOSITY ↑ · FLAMMABILITY ↓');
        setText(towFoot, 'Viscosity = thickness / resistance to flow · Flammability = ease of ignition!');
      } else {
        setText(towTitle, 'FRACTIONATING COLUMN · COOL TOP TO HOT BOTTOM');
        setText(towFoot, 'Vapours rise and CONDENSE (gas → liquid) at their boiling point!');
      }
    }
    if (t >= at('forces') - 0.05 && t <= end('forces') + 0.25) {
      const sep = 0.5 - 0.5 * Math.cos((t - at('forces')) * 2.2);
      tr(shTop, -177, -56 - sep * 12);
      tr(shBot, -177, 16 + sep * 12);
      tr(lgTop, 177, -52 - sep * 4);
      tr(lgBot, 177, 14 + sep * 4);
    }
  };
});
