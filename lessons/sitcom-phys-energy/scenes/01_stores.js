/* Scene 1: Stores, pathways, efficiency & Sankey.
   Conservation of Energy -> 8 Energy Stores 4x2 Animated Grid -> 4 Transfer Pathways Rail ->
   Torch & Spring Chains -> Dissipation vs "Destroyed" Strike -> Efficiency Formula (<= 100%) ->
   SHOWPIECE: Animated Proportional Sankey Diagram (5,000 J -> 4,000 J GPE 80% + 1,000 J Heat 20%, plus Lamp 100 J) ->
   Reducing Wasted Energy (Lubrication, Streamlining, Thermal Insulation). */
scene('stores', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('mole');

  // 1. Conservation of Energy ('law')
  const cLaw = sci11Card(d.fg,
    '**PRINCIPLE OF CONSERVATION OF ENERGY:**\nEnergy **cannot be created or destroyed** — only transferred between **stores** via **pathways**.\nTotal energy in a closed system is **ALWAYS CONSTANT**!',
    { w: 710, size: 25, tab: 'GOLDEN LAW', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. 8 Energy Stores Animated 4x2 Grid ('stores8')
  const storesPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, storesPanel);
  T(storesPanel, 0, -176, 'THE 8 ENERGY STORES  (PLACES ENERGY IS HELD)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const STORE_DATA = [
    ['Kinetic', 'Motion of objects', '#34D399'],
    ['GPE', 'Height in gravity', '#FBBF24'],
    ['Chemical', 'Food, fuel, batteries', '#A78BFA'],
    ['Elastic', 'Stretched / compressed', '#38BDF8'],
    ['Nuclear', 'Atomic nuclei', '#F472B6'],
    ['Internal / Thermal', 'Total particle energy', '#FF8A3D'],
    ['Electrostatic', 'Charged objects', '#60A5FA'],
    ['Magnetic', 'Magnets in field', '#FB7185'],
  ];
  const storeTiles = STORE_DATA.map(([title, sub, col], i) => {
    const colIdx = i % 2, rowIdx = Math.floor(i / 2);
    const cx = colIdx === 0 ? -170 : 170;
    const cy = -108 + rowIdx * 84;
    const tile = G(storesPanel); tr(tile, cx, cy);
    E('rect', { x: -158, y: -33, width: 316, height: 66, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, tile);
    E('circle', { cx: -134, cy: 0, r: 10, fill: col }, tile);
    T(tile, -112, -4, title, { size: 19, weight: 800, fill: col });
    T(tile, -112, 20, sub, { size: 15.5, weight: 600, fill: '#E2E8F0', font: FB });
    return tile;
  });

  // 3. 4 Transfer Pathways Rail ('paths4')
  const pathPanel = G(d.fg);
  E('rect', { x: -358, y: -218, width: 716, height: 436, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, pathPanel);
  T(pathPanel, 0, -172, 'THE 4 ENERGY TRANSFER PATHWAYS', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const PATH_DATA = [
    ['1. Mechanical Work', 'Force acting over a distance (W = Fd)', '#34D399'],
    ['2. Electrical Working', 'Charge flowing through a potential difference', '#F5B731'],
    ['3. Heating', 'Thermal energy flowing from hot to cooler', '#FF8A3D'],
    ['4. Waves (Radiation)', 'Electromagnetic (light, IR) & sound waves', '#A78BFA'],
  ];
  const pathRows = PATH_DATA.map(([name, desc, col], i) => {
    const r = G(pathPanel); tr(r, 0, -108 + i * 68);
    E('rect', { x: -330, y: -26, width: 660, height: 54, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -310, 7, name, { size: 19, weight: 800, fill: col });
    T(r, -64, 7, desc, { size: 17, weight: 600, fill: '#F8FAFC', font: FB });
    return r;
  });
  const elecWarn = chip(pathPanel, 'ELECTRICITY IS A PATHWAY — NEVER A STORE!', { size: 19, fill: '#991B1B', stroke: '#FF6B6B', sw: 3, color: '#FFFFFF' });
  tr(elecWarn, 0, 168);

  // 4. Two Store -> Transfer -> Store Chains ('chain')
  const chainPanel = G(d.fg);
  E('rect', { x: -358, y: -210, width: 716, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, chainPanel);
  T(chainPanel, 0, -164, 'STORE  →  TRANSFER  →  STORE  CHAINS', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Chain A: Torch
  T(chainPanel, -328, -110, '1. TORCH SWITCHED ON:', { size: 18, weight: 800, fill: '#FFE45C' });
  const box = (par, x, y, w, h, lbl, sub, col) => {
    const g = G(par); tr(g, x, y);
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, sub ? -5 : 7, lbl, { size: 17, weight: 800, anchor: 'middle', fill: col });
    if (sub) T(g, 0, 17, sub, { size: 14, weight: 600, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  };
  box(chainPanel, -225, -48, 172, 64, 'Chemical', '(battery)', '#A78BFA');
  const chArr1 = arrow(chainPanel, -135, -48, -42, -48, { color: '#F5B731', width: 4 });
  T(chainPanel, -88, -62, 'Electrical', { size: 14, weight: 800, anchor: 'middle', fill: '#F5B731' });
  box(chainPanel, 30, -48, 134, 64, 'Bulb', '(heats up)', '#38BDF8');
  const chArr2 = arrow(chainPanel, 100, -48, 182, -48, { color: '#FFE45C', width: 4 });
  box(chainPanel, 260, -48, 148, 64, 'Light + Heat', '(waves & thermal)', '#FF8A3D');

  // Chain B: Compressed Spring -> Ball -> Height
  const chainB = G(chainPanel);
  T(chainB, -328, 38, '2. COMPRESSED SPRING FIRING BALL UPWARD:', { size: 18, weight: 800, fill: '#FFE45C' });
  box(chainB, -238, 106, 152, 66, 'Elastic', 'compressed spring', '#A78BFA');
  const spArr1 = arrow(chainB, -158, 106, -86, 106, { color: '#38BDF8', width: 4 });
  T(chainB, -122, 92, 'Work', { size: 14, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  box(chainB, -4, 106, 152, 66, 'Kinetic', 'ball rising fast', '#34D399');
  const spArr2 = arrow(chainB, 76, 106, 148, 106, { color: '#38BDF8', width: 4 });
  T(chainB, 112, 92, 'Work', { size: 14, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  box(chainB, 236, 106, 164, 66, 'GPE Store', 'peak (Ek = 0)', '#FBBF24');
  T(chainB, 0, 178, 'First step in every exam question: name the store → transfer → store!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Dissipation vs "Destroyed" ('dissip')
  const dissPanel = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, dissPanel);
  T(dissPanel, 0, -148, 'DISSIPATION — ENERGY IS NEVER DESTROYED!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dissPanel, 0, -108, 'Example: a 25% efficient filament lamp', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -326, y: -76, width: 304, height: 158, rx: 16, fill: 'rgba(127,29,29,0.52)', stroke: '#EF4444', 'stroke-width': 3 }, dissPanel);
  T(dissPanel, -174, -36, '✗ BANNED WORDING', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(dissPanel, -174, 8, '"75% is used up /', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(dissPanel, -174, 38, 'destroyed!"', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const dissStrike = strike(dissPanel, -296, 18, -52, '#EF4444');
  E('rect', { x: 22, y: -76, width: 304, height: 158, rx: 16, fill: 'rgba(20,83,45,0.68)', stroke: '#56D69B', 'stroke-width': 3.5 }, dissPanel);
  T(dissPanel, 174, -36, '✓ MARK-SCHEME TRUTH', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dissPanel, 174, 8, '75% is DISSIPATED', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dissPanel, 174, 38, 'to thermal store of', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(dissPanel, 174, 62, 'the surroundings!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  const dissChip = chip(dissPanel, 'SPREAD OUT & LESS USEFUL — TOTAL STILL CONSERVED!', { size: 18, fill: '#0F2433', stroke: SCI11.gold, sw: 2.5, color: '#FFE45C' });
  tr(dissChip, 0, 134);

  // 6. Efficiency Formula ('eff')
  const effCard = sci11Card(d.fg,
    '**EFFICIENCY FORMULA:**\n**Efficiency = (useful energy output ÷ total energy input) × 100%**\n(or **useful power output ÷ total power input × 100%**)\n\nBecause wasted energy is always ≥ 0, efficiency is **ALWAYS ≤ 100%** — NEVER over 100%!',
    { w: 710, size: 23, tab: 'EFFICIENCY ≤ 100%', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  // 7. SHOWPIECE: Proportional Sankey Diagram ('sankey')
  const sankeyPanel = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, sankeyPanel);
  T(sankeyPanel, 0, -194, 'PROPORTIONAL SANKEY DIAGRAM  (WIDTH ∝ ENERGY)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sankeyPanel, 0, -166, 'Electric motor lifts 50 kg crate by 8 m:  Input = 5,000 J', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Proportional geometry: 5,000 J = 120 px tall (24 px per 1,000 J!)
  // Input bar: y = -130 to -10 (height 120), x = -325 to -105
  const skIn = E('rect', { x: -325, y: -130, width: 220, height: 120, rx: 6, fill: '#38BDF8', opacity: 0.9 }, sankeyPanel);
  T(sankeyPanel, -215, -76, 'TOTAL INPUT', { size: 17, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(sankeyPanel, -215, -50, '5,000 J (100%)', { size: 21, weight: 800, anchor: 'middle', fill: '#0C1826' });

  // Useful straight arrow: 4,000 J = 96 px tall (y = -130 to -34), x = -105 to +260 + arrowhead to +322
  const skUse = G(sankeyPanel);
  E('path', { d: 'M-105,-130 L262,-130 L262,-142 L326,-82 L262,-22 L262,-34 L-105,-34 Z', fill: '#34D399', stroke: '#A7F3D0', 'stroke-width': 2 }, skUse);
  T(skUse, 92, -88, 'USEFUL GPE OUTPUT', { size: 17, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(skUse, 92, -62, '4,000 J  (80% efficient)', { size: 20, weight: 800, anchor: 'middle', fill: '#0C1826' });

  // Wasted curved downward arrow: 1,000 J = 24 px wide (y = -34 to -10, curves down around x = -34!)
  const skWaste = G(sankeyPanel);
  E('path', { d: 'M-105,-34 C-46,-34 -38,-20 -38,56 L-50,56 L-26,90 L-2,56 L-14,56 C-14,-28 -42,-10 -105,-10 Z', fill: '#FB7185', stroke: '#FECDD3', 'stroke-width': 2 }, skWaste);
  T(skWaste, 168, 36, 'WASTED HEAT (DISSIPATED)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(skWaste, 168, 62, '1,000 J (20%) · 4,000 + 1,000 = 5,000 J', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Mini second example strip at bottom: Filament Lamp 100 J -> 10 J light + 90 J heat
  const skLamp = G(sankeyPanel);
  E('rect', { x: -326, y: 112, width: 652, height: 96, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, skLamp);
  T(skLamp, -306, 144, 'FILAMENT LAMP CHECK:', { size: 16.5, weight: 800, fill: '#FFE45C' });
  T(skLamp, -306, 174, '100 J in → 10 J useful light (10%) + 90 J wasted heat (90%)', { size: 16.5, weight: 700, fill: '#F8FAFC', font: FB });
  // Tiny proportional bar inside right of strip
  E('rect', { x: 185, y: 128, width: 120, height: 14, rx: 4, fill: '#34D399' }, skLamp);
  E('rect', { x: 185, y: 146, width: 120, height: 48, rx: 4, fill: '#FB7185' }, skLamp);
  T(skLamp, 245, 139, '10 J', { size: 11, weight: 800, anchor: 'middle', fill: '#0C1826' });
  T(skLamp, 245, 176, '90 J HEAT', { size: 14, weight: 800, anchor: 'middle', fill: '#0C1826' });

  // 8. Reducing Wasted Energy ('reduce')
  const redSteps = sci11Steps(d.fg, '3 WAYS TO REDUCE WASTED ENERGY (HIGHER EFFICIENCY)', [
    ['Lubrication', 'Oil/grease cuts **friction** (oiled axle rolls further!)'],
    ['Streamlining', 'Smooth shape cuts **air resistance / drag**'],
    ['Insulation', 'Lagging, cavity walls & double glazing cut **heat loss**'],
  ], { w: 724, stroke: SCI11.emerald });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('stores8') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.98, mood: 'happy' } } })
    .shot(at('paths4') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('chain') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('dissip') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('eff') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('sankey') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.98, mood: 'smug' } } })
    .shot(at('reduce') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(cLaw, at('law') + 0.06, end('law') + 0.2, 780, 365);
  d.pop(storesPanel, at('stores8') + 0.05, end('stores8') + 0.2, 780, 380);
  d.pop(pathPanel, at('paths4') + 0.05, end('paths4') + 0.2, 780, 378);
  d.pop(chainPanel, at('chain') + 0.05, end('chain') + 0.2, 785, 375);
  d.pop(dissPanel, at('dissip') + 0.05, end('dissip') + 0.2, 785, 375);
  d.pop(effCard, at('eff') + 0.06, end('eff') + 0.2, 780, 365);
  d.pop(sankeyPanel, at('sankey') + 0.05, end('sankey') + 0.25, 780, 382);
  d.pop(redSteps, at('reduce') + 0.05, end('reduce') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('stores8') && t <= end('stores8') + 0.3) {
      const f = clamp((t - at('stores8')) / Math.max(1, end('stores8') - at('stores8')));
      storeTiles.forEach((tile, i) => op(tile, clamp((f * 13.5) - i)));
    }
    if (t >= at('paths4') && t <= end('paths4') + 0.3) {
      const f = clamp((t - at('paths4')) / Math.max(1, end('paths4') - at('paths4')));
      pathRows.forEach((r, i) => op(r, clamp((f * 5.8) - i)));
      op(elecWarn, P(t, mid('paths4', 0.65), 0.35, pop));
    }
    if (t >= at('chain') && t <= end('chain') + 0.3) {
      chArr1.set(P(t, at('chain') + 0.3, 0.6, easeOut));
      chArr2.set(P(t, at('chain') + 1.2, 0.6, easeOut));
      op(chainB, P(t, mid('chain', 0.42), 0.4, easeOut));
      spArr1.set(P(t, mid('chain', 0.52), 0.5, easeOut));
      spArr2.set(P(t, mid('chain', 0.68), 0.5, easeOut));
    }
    if (t >= at('dissip') && t <= end('dissip') + 0.3) {
      dissStrike.set(P(t, mid('dissip', 0.4), 0.45, easeOut));
    }
    if (t >= at('sankey') && t <= end('sankey') + 0.3) {
      op(skIn, P(t, at('sankey') + 0.1, 0.4, linear));
      op(skUse, P(t, mid('sankey', 0.24), 0.45, easeOut));
      op(skWaste, P(t, mid('sankey', 0.45), 0.45, easeOut));
      op(skLamp, P(t, mid('sankey', 0.68), 0.4, pop));
    }
    if (t >= at('reduce') && t <= end('reduce') + 0.35) {
      const f = clamp((t - at('reduce')) / Math.max(1, end('reduce') - at('reduce')));
      redSteps.step(1 + f * 3.1);
    }
  };
});
