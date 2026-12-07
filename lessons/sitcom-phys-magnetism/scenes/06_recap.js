/* Scene 6: Save yourself some marks (4 high-yield Magnetism hooks + 6 rapid confessional Edexcel 4PH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour magnetism memory hooks + six Edexcel 4PH1 examiner traps',
    { w: 720, size: 28, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**N → S & Hard vs Soft:** Fe, Steel, Ni, Co only · Soft iron = core · Steel = permanent', { w: 720, size: 19, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**FLHR (FBI) & Split-Ring 180°:** Left = Motor · Speaker = Motor · Mic = Induction', { w: 720, size: 19, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk3 = sci11Card(d.fg, '**Cut Flux or 0 V:** Right = Generator + slip rings · Lenz opposes change', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });
  const hk4 = sci11Card(d.fg, '**AC Transformer & Grid:** Vp÷Vs = Np÷Ns · VpIp = VsIs · **↑V → ↓I → ↓↓I²R**', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Calling copper or aluminium magnetic, or saying soft iron "cannot be magnetised"\n✓  Only **iron, steel, nickel, cobalt** are magnetic · **Soft iron** magnetises & demagnetises easily!'],
    ['t2', 'TRAP 2', '✗  Swapping Left/Right Hand, ignoring parallel wire, or using electron flow\n✓  **Left = Motor**, **Right = Generator** · **Parallel = 0 N** · Conventional current = **+ → −**!'],
    ['t3', 'TRAP 3', '✗  Saying split-ring commutator "keeps current the same" or fits an AC generator\n✓  **Split-ring** reverses coil current every **180°** (DC motor) · **Slip rings** = AC generator!'],
    ['t4', 'TRAP 4', '✗  Claiming a stationary magnet inside a 10,000-turn coil induces continuous voltage\n✓  **NO RELATIVE MOTION / NO FLUX CHANGE = ZERO VOLTS!**'],
    ['t5', 'TRAP 5', '✗  Wiring steady DC to a transformer, or inverting Vp ÷ Vs = Np ÷ Ns\n✓  Transformers REQUIRE **AC** for changing flux · **Ns < Np** ALWAYS lowers voltage!'],
    ['t6', 'TRAP 6', '✗  Saying high-voltage grid lines "give more power" or using P = VI for cable heat\n✓  Power is fixed (**P = VI**): high **V** lowers **I**, slashing **P_loss = I²R**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 715, size: 23, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t2') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.64), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
