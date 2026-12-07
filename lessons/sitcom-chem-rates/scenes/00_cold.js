/* Scene 0: Cold open (no card). Lab S1: Rohan's 4 rates & equilibrium blunders -> Dr Patel's red stamp +
   disappearing-cross flask confiscation -> Joule's Wall vs Tunnel Ea preview -> Mole's Equilibrium Guard ->
   Cell's enzyme bio-chem bridge -> LAB NOTES LIVE Ep 22 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.gold, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 22: The Disappearing Cross'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4CH1 · RATES & EQUILIBRIUM', { stroke: SCI11.gold, size: 23 });

  const cRohan = sci11Card(d.fg,
    '1. "Marble powder makes MORE CO₂ gas than lumps!"\n2. "Heating works just because particles have more collisions!"\n3. "Equilibrium STOPS and concentrations are EQUAL!"\n4. "Iron catalyst boosts the Haber ammonia YIELD!"',
    { w: 710, size: 23, tab: "ROHAN'S MOCK SHEET", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  CHECK WORDING!', '#EF4444');

  // Disappearing-cross flask + stopwatch prop (pops beside Dr Patel on patel1)
  const crossProp = G(d.fg);
  E('rect', { x: -165, y: -115, width: 330, height: 230, rx: 18, fill: 'rgba(12,24,38,0.95)', stroke: SCI11.accent, 'stroke-width': 3.5 }, crossProp);
  // White paper tile with black X
  E('rect', { x: -135, y: 24, width: 150, height: 42, rx: 8, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2.5 }, crossProp);
  const propX = E('path', { d: 'M-82,34 L-38,56 M-38,34 L-82,56', stroke: '#0F172A', 'stroke-width': 6, 'stroke-linecap': 'round' }, crossProp);
  // Conical flask over the X
  const propFl = flask(crossProp, 0.72, { level: 0.45, liquid: '#FEF08A', opacity: 0.72 });
  tr(propFl, -60, -14);
  // Stopwatch on right
  const swG = G(crossProp); tr(swG, 85, -8);
  E('rect', { x: -10, y: -62, width: 20, height: 14, rx: 4, fill: '#94A3B8', stroke: '#0F172A', 'stroke-width': 2 }, swG);
  E('circle', { r: 46, fill: '#1E293B', stroke: SCI11.gold, 'stroke-width': 4 }, swG);
  E('circle', { r: 38, fill: '#0F172A' }, swG);
  const swHand = E('line', { x1: 0, y1: 0, x2: 0, y2: -30, stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-linecap': 'round' }, swG);
  E('circle', { r: 4.5, fill: '#FFE45C' }, swG);
  T(crossProp, 0, 94, 'DISAPPEARING CROSS · CONFISCATED!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bespoke animated Wall vs Tunnel Ea Preview (joule1)
  const wallPanel = G(d.fg);
  E('rect', { x: -348, y: -195, width: 696, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, wallPanel);
  T(wallPanel, 0, -150, 'TEMP JUMPS THE WALL · CATALYST TUNNELS LOWER!', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.5 });
  // Mountain (high Ea wall)
  E('path', { d: 'M-275,92 L-170,92 C-105,92 -65,-100 0,-100 C65,-100 105,112 170,112 L275,112', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, wallPanel);
  // Lower green dashed catalyst tunnel
  E('path', { d: 'M-275,92 L-170,92 C-105,92 -65,-12 0,-12 C65,-12 105,112 170,112 L275,112', fill: 'none', stroke: '#56D69B', 'stroke-width': 5.5, 'stroke-dasharray': '11 7', 'stroke-linecap': 'round' }, wallPanel);
  T(wallPanel, 0, -112, 'High Temp → particles leap OVER Ea!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(wallPanel, 0, 42, 'Catalyst → lower Ea tunnel!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Animated leaping particle (hot) & tunnelling particle (catalysed)
  const pHot = E('circle', { r: 10, fill: ball('#FF8A3D', '#C25516') }, wallPanel);
  const pCat = E('circle', { r: 10, fill: ball('#56D69B', '#15803D') }, wallPanel);
  E('rect', { x: -318, y: 132, width: 636, height: 46, rx: 12, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 2.5 }, wallPanel);
  T(wallPanel, 0, 162, 'Both raise the PROPORTION of collisions with E ≥ Ea!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const cMole1 = sci11Card(d.fg,
    '**EQUILIBRIUM GUARD — ZERO MYTHS ALLOWED:**\n• **Closed system:** forward rate = reverse rate (ongoing!)\n• Concentrations stay **CONSTANT** — NEVER say equal!\n• **Catalyst:** reaches equilibrium faster · **ZERO** shift!',
    { w: 700, size: 23.5, tab: 'DYNAMIC EQUILIBRIUM', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cCell1 = sci11Card(d.fg,
    '**BIOLOGY BRIDGE — ENZYMES AS CATALYSTS:**\n• Large **protein** molecules that **lower Ea** without being used up\n• Above **40–45 °C**: **DENATURED** (permanent shape change)\n• NEVER write "the enzyme died" or "was killed"!',
    { w: 700, size: 23.5, tab: 'BIO-CHEM BRIDGE', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 425, s: 1.02, mood: 'smug' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 425, s: 1.02, mood: 'annoyed' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 425, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.48, mood: 'smug' },
      joule: { x: 1000, y: 635, s: 0.48, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.6);
  d.lower('joule', at('joule1') + 0.1, 2.8);
  d.lower('mole', at('mole1') + 0.1, 2.7);
  d.lower('cell', at('cell1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);
  d.shake(at('joule1') + 0.15, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.15, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.12, 775, 350);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.15, 615, 212, 0.85);
  d.pop(crossProp, at('patel1') + 0.9, end('patel1') + 0.15, 615, 430);
  d.pop(wallPanel, at('joule1') + 0.06, end('joule1') + 0.12, 785, 360);
  d.pop(cMole1, at('mole1') + 0.08, end('mole1') + 0.12, 785, 360);
  d.pop(cCell1, at('cell1') + 0.08, end('cell1') + 0.15, 785, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('joule1')) {
      stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
      const pCloud = clamp((t - at('patel1') - 0.8) / 3.0);
      op(propX, 1 - 0.85 * pCloud);
      swHand.setAttribute('transform', `rotate(${((t - at('patel1')) * 90) % 360})`);
    }
    if (t >= at('joule1') && t < at('mole1')) {
      const f = ((t - at('joule1')) * 0.42) % 1;
      const hx = lerp(-240, 240, f);
      const hy = 92 - 192 * Math.sin(f * Math.PI);
      attr(pHot, 'cx', hx); attr(pHot, 'cy', hy);
      const f2 = ((t - at('joule1')) * 0.42 + 0.5) % 1;
      const cx = lerp(-240, 240, f2);
      const cy = 92 - 104 * Math.sin(f2 * Math.PI);
      attr(pCat, 'cx', cx); attr(pCat, 'cy', cy);
    }
  };
});
