/* Scene 6: Save yourself some marks (4 high-yield IGCSE memory hooks + 6 rapid confessional Edexcel 4CH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Chemistry Finale hooks + six forensic exam traps',
    { w: 720, size: 27, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Separation/Rf:** Close BPs → **column** · **Rf = spot ÷ front** (pencil, 0..1)', { w: 720, size: 18, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**Cations:** **Li red · Na yellow · K lilac · Ca orange-red · Cu blue-green**', { w: 720, size: 18, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk3 = sci11Card(d.fg, '**Anions:** **CASH IN** · **HCl+BaCl₂** (SO₄²⁻) · **HNO₃+AgNO₃** (**Milk·Cream·Butter**)', { w: 720, size: 18, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**Gases & Machines:** pop · relights · milky · bleaches · blue · 4 instrument pros (extension)', { w: 720, size: 18, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Pen baseline, solvent above baseline, or measuring from the solvent surface\n✓  **PENCIL baseline** (insoluble graphite), **solvent BELOW line**, and **0 ≤ Rf ≤ 1**!'],
    ['t2', 'TRAP 2', '✗  Swapping residue/filtrate, evaporating to dryness, or simple distillation for ethanol/water\n✓  **Residue** on paper · **filtrate** through · **cool slowly** · **fractional column** for close BPs!'],
    ['t3', 'TRAP 3', '✗  Acidifying AgNO₃ with HCl, BaCl₂ with H₂SO₄, or skipping acidification\n✓  **Dilute HNO₃ + AgNO₃** for halides · **Dilute HCl + BaCl₂** for sulfates!'],
    ['t4', 'TRAP 4 · Al³⁺/Zn²⁺: EXTENSION', '✗  Swapping Fe²⁺/Fe³⁺, saying Al³⁺ dissolves in excess NH₃, or cold/dry NH₄⁺ test\n✓  **Fe²⁺ green · Fe³⁺ red-brown** · only **Zn²⁺** dissolves in excess NH₃ · **WARM NaOH + DAMP litmus**!'],
    ['t5', 'TRAP 5', '✗  Using dry litmus for Cl₂/NH₃, or swapping lit vs glowing splints\n✓  **H₂ = LIT splint pop** · **O₂ = GLOWING relights** · **DAMP** litmus for **Cl₂** (white) & **NH₃** (blue)!'],
    ['t6', 'TRAP 6', '✗  Saying CuSO₄ proves pure water, or claiming impurities raise melting points\n✓  Impurities **depress & broaden** melting points and **raise** boiling points (**0 °C / 100 °C** = pure)!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 718, size: 21.5, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t4') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 180);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.25, 775, 430);
  d.pop(hk4, mid('hooks', 0.64), end('hooks') + 0.25, 775, 555);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
