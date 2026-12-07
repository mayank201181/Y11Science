/* Scene 6: Save yourself some marks (4 Season Finale Space Physics memory hooks + 6 rapid
   confessional Edexcel 4PH1 examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS · SEASON FINALE**\nFour Space Physics hooks + six Edexcel 4PH1 examiner traps',
    { w: 720, size: 26, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Orbits:** **v = 2πr ÷ T** (r from CENTRE, T in s) · Comet **GPE → KE** = max speed, tail **AWAY**', { w: 720, size: 17, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**Stars:** Sun → Red Giant → **White Dwarf** · Massive → **Supernova** → **Neutron / Black Hole**', { w: 720, size: 17, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk3 = sci11Card(d.fg, '**HR Trap:** **Blue = HOT**, **Red = COOL** · X-axis **HOT-left → COOL-right** (Giants top-right!)', { w: 720, size: 17, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**Big Bang:** **Redshift** proves **Expansion** (Δλ ÷ λ₀ = v ÷ c) · **CMBR** proves **Hot Origin**', { w: 720, size: 17, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Leaving T in hours/days or using altitude instead of radius from Earth\'s centre\n✓  Convert **km → m** & **T → seconds** · **r = radius from planet\'s CENTRE**!'],
    ['t2', 'TRAP 2', '✗  Claiming our Sun will explode as a supernova or turn into a black hole\n✓  Sun-mass stars ONLY go **Red Giant → Planetary Nebula → White Dwarf**!'],
    ['t3', 'TRAP 3', '✗  Bathroom-Tap Colour Trap: claiming red stars are hotter than blue stars\n✓  **Blue-white** is HOTTEST (~25,000–30,000 K) · **Red** is COOLEST (~3,000 K)!'],
    ['t4', 'TRAP 4', '✗  Reading the HR diagram x-axis left-to-right as cool-to-hot\n✓  X-axis runs **BACKWARDS (HOT left → COOL right)**: Giants top-right, Dwarfs bottom-left!'],
    ['t5', 'TRAP 5', '✗  Saying redshift turns light red, or dividing Δλ by observed λ instead of λ₀\n✓  Redshift = **longer wavelength** · ALWAYS divide by **reference λ₀** in **Δλ ÷ λ₀ = v ÷ c**!'],
    ['t6', 'TRAP 6', '✗  Saying Steady State explains CMBR, or calling a light-year a unit of time\n✓  **ONLY Big Bang** predicts **CMBR** · **1 light-year** = **DISTANCE** (~**9.46 × 10¹⁵ m**)!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 718, size: 22, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
