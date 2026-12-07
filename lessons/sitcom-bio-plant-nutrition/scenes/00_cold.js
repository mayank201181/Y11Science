/* Scene 0: Cold open (no card). Lab S1: Rohan's 4-blunder Plant Nutrition notes -> Dr Patel safety shutdown ->
   Cell's bespoke 24/7 Respiration vs Light-Absorption gauge -> Mole's 6-6-1-6 atomic ledger ->
   Joule's Ethanol Water-Bath & 1/d^2 warning -> LAB NOTES LIVE Episode 5 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 5: Solar Leaves & Foil Tan-Lines'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4BI1 Biology', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "Plants only respire at night"\n2. "Chlorophyll makes energy"\n3. "Flat light graph = tired plant"\n4. "Boil ethanol right on a Bunsen flame!"',
    { w: 690, size: 25, tab: "ROHAN'S LAB NOTES", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, 'BUNSEN OFF!  0 / 3', '#EF4444');

  // Bespoke Cell panel: 24/7 Respiration Clock + Chlorophyll Light Absorber
  const cellPanel = G(d.fg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, cellPanel);
  T(cellPanel, 0, -138, 'TWO GOLDEN RULES OF PLANT CELLS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  // Left box: 24/7 Respiration
  E('rect', { x: -315, y: -102, width: 295, height: 210, rx: 16, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, cellPanel);
  T(cellPanel, -168, -68, 'RESPIRATION: 24 / 7', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const clockHand = E('line', { x1: -168, y1: 12, x2: -168, y2: -24, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, cellPanel);
  E('circle', { cx: -168, cy: 12, r: 44, fill: 'none', stroke: '#38BDF8', 'stroke-width': 4 }, cellPanel);
  E('circle', { cx: -168, cy: 12, r: 5, fill: '#FFE45C' }, cellPanel);
  T(cellPanel, -168, 86, 'DAY + NIGHT · NEVER STOPS!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Right box: Chlorophyll absorbs light
  E('rect', { x: 20, y: -102, width: 295, height: 210, rx: 16, fill: 'rgba(15,23,42,0.85)', stroke: SCI11.gold, 'stroke-width': 3 }, cellPanel);
  T(cellPanel, 168, -68, 'CHLOROPHYLL ROLE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const chDemo = chloroplast(cellPanel, 118, 52); tr(chDemo, 168, 12);
  const rayIn = arrow(cellPanel, 64, -36, 128, -4, { color: '#FFE45C', width: 4, head: 11 });
  const badChip = chip(cellPanel, '✗  "MAKES ENERGY"', { size: 17, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' });
  tr(badChip, 168, 76);
  T(cellPanel, 0, 146, 'Chlorophyll **ABSORBS** light energy — it NEVER "makes" energy!', { size: 21, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  const cMole = sci11Card(d.fg,
    '**BALANCED ATOMIC LEDGER (6–6–1–6):**\n**6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂**\n• Left: **6 C · 12 H · 18 O**  =  Right: **6 C · 12 H · 18 O**',
    { w: 690, size: 26, tab: 'ATOM CONSERVATION', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cJoule = sci11Card(d.fg,
    '**SAFETY & PHYSICS CHECK:**\n• Ethanol is **flammable** → heat in a **HOT WATER BATH** (Bunsen OFF!)\n• Inverse-square law: **2× distance → 1/4 light intensity**!',
    { w: 690, size: 25, tab: 'NO NAKED FLAME', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 425, s: 1.02, mood: 'annoyed' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 425, s: 1.0, mood: 'happy' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 425, s: 1.0, mood: 'annoyed' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.7);
  d.lower('cell', at('cell1') + 0.1, 2.8);
  d.lower('mole', at('mole1') + 0.1, 2.7);
  d.lower('joule', at('joule1') + 0.1, 2.7);
  d.shake(at('patel1') + 0.1, 10);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 355);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(cellPanel, at('cell1') + 0.06, end('cell1') + 0.2, 785, 355);
  d.pop(cMole, at('mole1') + 0.08, end('mole1') + 0.2, 785, 355);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.25, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('cell1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('cell1') && t < at('mole1')) {
      const ang = (t * 2.4) % TAU;
      attr(clockHand, 'x2', -168 + Math.sin(ang) * 32);
      attr(clockHand, 'y2', 12 - Math.cos(ang) * 32);
      rayIn.set(0.5 + 0.5 * wave(t, 1.2));
      tr(badChip, 168, 76 + Math.sin(t * 5) * 4);
    }
  };
});
