/* Scene 6: Save yourself some marks (4 high-yield IGCSE memory hooks + 6 rapid confessional Edexcel 4CH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Organic Chemistry hooks + six Edexcel 4CH1 examiner traps',
    { w: 720, size: 28, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Down the Tower:** Chain **↑**, Boiling Point **↑**, Viscosity **↑**, Flammability **↓**!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**Cracking Ledger:** Count C & H — e.g. **C₁₀H₂₂ → C₈H₁₈ + C₂H₄** (600–700 °C + catalyst)!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk3 = sci11Card(d.fg, '**Bromine & Esters:** Orange → **COLOURLESS** · Alcohol **-yl** first + Acid **-anoate** second!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**Polymers:** Addition opens **C=C** (1 product) · Condensation eliminates **H₂O** (2 groups)!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  "Crude oil is a compound" or "boiling breaks covalent bonds"\n✓  Hydrocarbon = C & H **ONLY** · Crude oil = **MIXTURE** · Boiling overcomes **intermolecular dispersion forces**!'],
    ['t2', 'TRAP 2', '✗  "Alkenes turn orange bromine water CLEAR" (or omitting "in the dark")\n✓  Always write **decolourises from orange to COLOURLESS** (alkenes) and **no change** (alkanes) **in the dark**!'],
    ['t3', 'TRAP 3', '✗  Confusing cracking with polymerisation, or miscounting H atoms\n✓  Cracking breaks long alkanes (**600–700 °C, silica/alumina**) into shorter alkane + alkene (**C₁₀H₂₂ → C₈H₁₈ + C₂H₄**)!'],
    ['t4', 'TRAP 4', '✗  Mixing fermentation & hydration conditions, or omitting ANAEROBIC\n✓  **Fermentation:** glucose + yeast, **~35 °C, anaerobic**, renewable · **Hydration:** ethene + steam, **H₃PO₄, 300 °C, 60 atm**!'],
    ['t5', 'TRAP 5', '✗  "Methanol + propanoic acid → propyl methanoate" or calling weak acid "dilute"\n✓  Alcohol **-yl** FIRST → **METHYL PROPANOATE**! Weak acid means **partially ionised** (**CH₃COOH ⇌ CH₃COO⁻ + H⁺**)!'],
    ['t6', 'TRAP 6', '✗  Keeping **C=C** inside a polymer repeat unit or dropping crossing bonds\n✓  Single **C–C ONLY** in repeat unit with crossing bonds + **n** · Burning **PVC** releases **toxic, corrosive HCl gas**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 22, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.15, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.15, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.15, 775, 305);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.15, 775, 435);
  d.pop(hk4, mid('hooks', 0.64), end('hooks') + 0.15, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.15, 785, 380));

  return t => { d.upd(t); };
});
