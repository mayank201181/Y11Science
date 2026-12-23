/* Scene 6: Save yourself some marks (4 high-yield memory hooks + 6 rapid confessional IGCSE examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nHooks + traps (DCPIP, sucrose, alpha/beta bonds: beyond 4BI1)',
    { w: 720, size: 30, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**CHON:** Of the foods, only **Proteins** have **Nitrogen (N)** — Carbs & Lipids = C, H, O!', { w: 720, size: 22, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk2 = sci11Card(d.fg, "**ONLY BENEDICT'S GETS THE HOT TUB:** 80 °C bath · all others = NO heat!", { w: 720, size: 22, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk3 = sci11Card(d.fg, '**DNA BASE PAIRS:** **A–T** (2 H-bonds) & **C–G** (3 H-bonds) — NEVER write **U**!', { w: 720, size: 22, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });
  const hk4 = sci11Card(d.fg, '**DCPIP VITAMIN C:** **Fewer drops of juice** (blue → colourless) = **MORE vitamin C**!', { w: 720, size: 22, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });

  const TRAPS = [
    ['t1', 'TRAP 1', "✗  Boiling Biuret or swapping Biuret with Benedict's\n✓  **Biuret** (NO heat) → **purple/violet** (protein) · **Benedict's** (+80 °C) → **brick-red**!"],
    ['t2', 'TRAP 2', '✗  Shaking fat with cold water FIRST, then pouring into ethanol\n✓  Dissolve lipid in **ETHANOL FIRST**, then pour into **cold water** → **cloudy white emulsion**!'],
    ['t3', 'TRAP 3', '✗  Saying iodine turns "purple", adding N to carbs/fats, or 3 glycerols + 1 fatty acid\n✓  Iodine: **orange-brown → blue-black** · Triglyceride = **1 glycerol + 3 fatty acids**!'],
    ['t4', 'TRAP 4', '✗  Forgetting WHY humans digest starch but cannot digest cellulose\n✓  Starch = **alpha bonds** (amylase) · Cellulose = **beta bonds** (humans lack **cellulase**)!'],
    ['t5', 'TRAP 5', '✗  Saying "zero sugar" from blue Benedict’s, or writing **U** in DNA\n✓  **Sucrose** is non-reducing (boil HCl + **neutralise NaHCO₃** first) · DNA uses **T**, not U!'],
    ['t6', 'TRAP 6', '✗  Saying 20 drops of juice means "zero vitamin C", or n waters for n monomers\n✓  20 drops still decolourised = **lower concentration** · Condensation chain releases **(n − 1) H₂O**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 25, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
