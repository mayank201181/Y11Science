/* Scene 6: Save yourself some marks (4 high-yield IGCSE memory hooks + 6 rapid confessional Edexcel 4CH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six Edexcel 4CH1 examiner traps',
    { w: 720, size: 29, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**2+ / 2− = Super-Glue Lattice!** MgO > NaCl · Molten/aq = **free ions**', { w: 720, size: 20, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**Bigger Mr = Stronger IMFs = Higher BP!** Covalent bonds stay **intact**', { w: 720, size: 20, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk3 = sci11Card(d.fg, '**4-Bond Diamond · 3-Bond + e⁻ Graphite · Simple-Molecular C₆₀**', { w: 720, size: 20, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**Pure Layers Slide (Malleable) · Distorted Alloy Layers Jam (Harder)**', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  "Methane boils low because C–H covalent bonds are weak"\n✓  Covalent bonds are **STRONG** — only **weak intermolecular forces** between molecules break!'],
    ['t2', 'TRAP 2', '✗  "Solid NaCl conducts" or "Molten NaCl conducts via free electrons"\n✓  Solid ions are **fixed** · Molten & aqueous ionic compounds conduct via **FREE-MOVING IONS**!'],
    ['t3', 'TRAP 3', '✗  "C₆₀ fullerene is giant covalent" or "has weak covalent bonds"\n✓  C₆₀ is **SIMPLE MOLECULAR** (weak IMFs between cages) · e⁻ **cannot jump between cages**!'],
    ['t4', 'TRAP 4', '✗  "Graphite is soft because its covalent bonds are weak"\n✓  C–C bonds inside layers are **STRONG** (high MP) · **Weak forces BETWEEN layers** let layers slide!'],
    ['t5', 'TRAP 5', '✗  "SiO₂ has stronger bonds than H₂O" or calling NaCl "ionic molecules"\n✓  Compare **giant covalent vs simple molecular** · Ionic compounds are **giant lattices**, never molecules!'],
    ['t6', 'TRAP 6', '✗  "Alloys are harder than pure metals because of stronger bonds"\n✓  Different-sized atoms **distort the regular metallic layers** so layers **cannot slide easily**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 23.5, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
