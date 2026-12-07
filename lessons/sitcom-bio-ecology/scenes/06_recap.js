/* Scene 6: Save yourself some marks (4 high-yield memory hooks + 6 rapid confessional IGCSE examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour ecology memory hooks + six Edexcel 4BI1 examiner traps',
    { w: 720, size: 30, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**10% Tax:** Arrows = energy flow · ×0.1/step · Energy pyramid ALWAYS upright', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk2 = sci11Card(d.fg, '**Nitrogen 4-Squad:** Fix → Decompose → Nitrify · Denitrify (waterlogged!)', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });
  const hk3 = sci11Card(d.fg, '**Eutrophication:** Run-off → Bloom → Shade → Plants die → **Bacteria eat O₂**', { w: 720, size: 17, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**GM & Biotech:** Restriction cuts, Ligase joins · Yoghurt 90→45 °C · Cooling jacket', { w: 720, size: 16.5, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Throwing a quadrat over your shoulder ("random"?)\n✓  Use **X–Y tapes + random numbers** · Total = **mean × (area ÷ quadrat area)**!'],
    ['t2', 'TRAP 2', '✗  Pointing food-chain arrows predator → prey, or calling producers TL0\n✓  Arrows show **direction of energy transfer** (food → feeder) · Producers = **TL1**!'],
    ['t3', 'TRAP 3', '✗  Applying the 10% rule only ONCE (200,000 × 0.1 = 20,000 kJ)\n✓  Apply 10% at **EACH arrow** — 4 steps from 200,000 kJ gives **20 kJ**!'],
    ['t4', 'TRAP 4', '✗  Saying algae eat all the oxygen or fertiliser poisons fish directly\n✓  **Aerobic decomposing bacteria** breaking down dead plants deplete dissolved **O₂**!'],
    ['t5', 'TRAP 5', '✗  Mixing population vs community, or intraspecific vs interspecific\n✓  **Population** = 1 species · **Community** = many · **Intra** = sort sizes · **Inter** = nets!'],
    ['t6', 'TRAP 6', '✗  Swapping restriction enzyme with ligase, or blaming CO₂ for acid rain\n✓  **Restriction** CUTS · **Ligase** JOINS · Acid rain = **SO₂ & NOₓ** (NOT CO₂)!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 24, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.62), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
