/* Scene 6: Save yourself some marks (4 high-yield Nuclear Physics memory hooks + 6 rapid confessional Edexcel 4PH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Nuclear Physics memory hooks + six Edexcel 4PH1 traps',
    { w: 720, size: 27, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**P-A-L:** Paper stops **α (A−4, Z−2)** · Al stops **β (A, Z+1 from NUCLEUS!)** · Lead reduces **γ**', { w: 724, size: 17.5, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**Half-Life:** **Subtract background FIRST** → halve **n** times → add BG back ONLY for measured!', { w: 724, size: 17.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });
  const hk3 = sci11Card(d.fg, '**Torch vs Dust:** **Irradiation ≠ radioactive** · **Contamination** = radioactive atoms ON/IN object!', { w: 724, size: 17.5, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**Reactor Core:** **Moderator** = Speed Bump (**SLOWS**) · **Boron Control Rods** = Sponge (**ABSORB**)!', { w: 724, size: 17.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying electrons repel alphas in gold foil or sit inside the nucleus\n✓  **Tiny, dense, positive nucleus** repels positive alphas; electrons orbit OUTSIDE!'],
    ['t2', 'TRAP 2', '✗  Claiming beta comes from outer shells, or writing ¹⁴₆C → ¹⁴₅B\n✓  **Nuclear neutron → proton + electron**, so **Z rises by +1** (**¹⁴₆C → ¹⁴₇N + ⁰₋₁e**)!'],
    ['t3', 'TRAP 3', '✗  Saying lead completely stops gamma, or alpha and beta bend equally\n✓  Lead only **reduces** gamma; lightweight **beta** bends **far more** than heavy alpha!'],
    ['t4', 'TRAP 4', '✗  Halving without subtracting background, or dividing count rate by n\n✓  Subtract **40** first (**1,640 → 1,600**), halve **3×** (**200**), then **+ 40 = 240**!'],
    ['t5', 'TRAP 5', '✗  Thinking irradiated food/syringes turn radioactive, or injecting an alpha tracer\n✓  Irradiation leaves **zero radioactive atoms**; tracers need **gamma + short half-life**!'],
    ['t6', 'TRAP 6', '✗  Swapping moderator & control rods, or reversing fission and fusion\n✓  Graphite **moderator slows**; boron **rods absorb**; **fission splits heavy**, **fusion joins light**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 722, size: 21, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'mole', cast: { mole: { x: 235, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 235, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'cell', cast: { cell: { x: 235, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 780, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 780, 172);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 780, 294);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.25, 780, 416);
  d.pop(hk4, mid('hooks', 0.66), end('hooks') + 0.25, 780, 538);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 782, 380));

  return t => { d.upd(t); };
});
