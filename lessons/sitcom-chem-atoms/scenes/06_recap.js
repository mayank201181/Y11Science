/* Scene 6: Save yourself some marks (4 high-yield IGCSE memory hooks + 6 rapid confessional Edexcel 4CH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six Edexcel 4CH1 examiner traps',
    { w: 720, size: 29, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Triangle A / Z / (A−Z):** Z = protons · Neutrons = **A − Z**', { w: 720, size: 21, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk2 = sci11Card(d.fg, '**Reverse Ar Hack:** Let isotopes = **x%** and **(100 − x)%**!', { w: 720, size: 21, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk3 = sci11Card(d.fg, '**Shells = Period · Last digit = Group (1–7)** (caps **2, 8, 8, 2**)', { w: 720, size: 20.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**3+ Cation = LOST 3 electrons** · **PROTONS NEVER MOVE!**', { w: 720, size: 20.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying isotopes have same neutrons and different protons\n✓  Change protons = **different element**! Isotopes: **same p⁺, different n⁰**.'],
    ['t2', 'TRAP 2', '✗  Claiming isotopes have different chemical properties\n✓  **Identical chemical properties** (same electron config); only mass-based physical properties differ!'],
    ['t3', 'TRAP 3', '✗  Giving an electron a relative MASS of −1\n✓  **−1 is its CHARGE** · Relative mass is **1/1836 (negligible ≈ 0)**!'],
    ['t4', 'TRAP 4', '✗  Skipping ÷ 100 in Ar, or dividing by 3 for three isotopes\n✓  Always use **Ar = Σ(isotopic mass × % abundance) ÷ 100**!'],
    ['t5', 'TRAP 5', '✗  Writing Potassium (Z = 19) as 2,8,9\n✓  Shell 3 caps at **8** for first 20 elements → **2,8,8,1** (Group 1, Period 4)!'],
    ['t6', 'TRAP 6', '✗  Changing protons to make an ion, or calling O₂ a compound\n✓  Ions change **ONLY electrons** · **O₂** has one type of atom → **ELEMENT**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 24, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
