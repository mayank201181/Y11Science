/* Scene 6: Save yourself some marks (4 high-yield Chemistry hooks + 6 rapid confessional Edexcel 4CH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Chemistry memory hooks + six Edexcel 4CH1 examiner traps',
    { w: 720, size: 29, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Water heating plateaus:** overcome **intermolecular forces** (NEVER covalent bonds!)', { w: 720, size: 19, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk2 = sci11Card(d.fg, '**Flat cooling plateau:** freezing forms attractions → **exothermic** heat release!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk3 = sci11Card(d.fg, '**NH₃ vs HCl race:** light **NH₃ (Mr 17)** beats **HCl (Mr 36.5)** → ring nearer HCl!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**40 °C solubility:** Saturated → Filter → Evaporate to constant mass → **× 100**!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying boiling water breaks covalent O–H bonds\n✓  Boiling only overcomes weak **intermolecular forces** between intact **H₂O**!'],
    ['t2', 'TRAP 2', '✗  Drawing liquid particles with big gaps or saying "no fixed volume"\n✓  Liquid particles are **close and touching** (irregular) with a **fixed volume**!'],
    ['t3', 'TRAP 3', '✗  Saying gas particles swell bigger when heated or shrink when compressed\n✓  Particle size NEVER changes — only **speed** (T) or **empty space** (P) changes!'],
    ['t4', 'TRAP 4', '✗  Putting the NH₄Cl ring nearer NH₃, or blaming "smaller size fitting gaps"\n✓  Lower **Mr (17 vs 36.5)** gives faster speed → ring forms **closer to HCl**!'],
    ['t5', 'TRAP 5', '✗  Calling visible Brownian specks molecules, or calling solid particles "heavier"\n✓  **Invisible** molecules hit visible specks · A gas is less dense because its particles are **further apart**, not lighter!'],
    ['t6', 'TRAP 6', '✗  Forgetting flat state-change plateaus, or claiming dissolving loses salt mass\n✓  Pure state changes stay **flat** · Dissolving conserves mass (**10 + 100 = 110 g**)!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 24, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mole', cast: { mole: { x: 235, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'mole', cast: { mole: { x: 235, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'cell', cast: { cell: { x: 235, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
