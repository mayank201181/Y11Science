/* Scene 6: Save yourself some marks (4 IGCSE Metals memory hooks + 6 rapid confessional Edexcel 4CH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six Edexcel 4CH1 examiner traps',
    { w: 720, size: 29, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Two Anchor Lines:** **Carbon (C)** = Extraction · **Hydrogen (H)** = Dilute Acid!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });
  const hk2 = sci11Card(d.fg, '**Blast Furnace:** Coke heats + makes **CO**; Limestone mops up **SiO₂** as **slag**!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk3 = sci11Card(d.fg, '**Rusting:** **Iron + H₂O + O₂ ONLY** · Scratched **Zn** = Sacrificial Shield!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**Alloys & Uses:** Different-sized atoms **jam layers** · Say **LOW DENSITY**!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  "Positive ions move to carry electric current in a solid metal"\n✓  **Delocalised electrons** carry electric charge — positive ions stay **fixed** in the lattice!'],
    ['t2', 'TRAP 2', '✗  "Mg + steam → hydroxide", "Cu fizzes in acid", or "acid bubbles are CO₂"\n✓  Mg + steam makes **MgO + H₂** (oxide) · Above H gives **H₂** (squeaky pop) · Cu sits below H (**no reaction**)!'],
    ['t3', 'TRAP 3', '✗  Reversing **extraction** or saying **limestone reduces iron ore**\n✓  Above C (**Al**) → **electrolysis** (cryolite, ~970 °C) · Below C (**Fe**) → **CO** · Limestone only removes **SiO₂** as **slag**!'],
    ['t4', 'TRAP 4', '✗  "Zinc rusts instead of iron" or listing salt/CO₂ as required for rusting\n✓  **ONLY iron & steel rust!** Zinc **oxidises / corrodes preferentially** · Only **water AND oxygen** are essential!'],
    ['t5', 'TRAP 5', '✗  "Alloys are harder just because they are mixtures / have stronger bonds"\n✓  Marks go strictly to **different-sized atoms distorting the lattice and preventing layers from sliding**!'],
    ['t6', 'TRAP 6', '✗  "Aluminium is light" for cables, or listing only one recycling benefit\n✓  Say **low density + good conductor** · Recycling: **energy (~95% saved for Al), finite ores, CO₂ / landfill**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 712, size: 22.5, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.64), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
