/* Scene 6: Save yourself some marks (4 high-yield memory hooks + 6 rapid confessional IGCSE examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six Edexcel 4BI1 examiner traps',
    { w: 720, size: 29, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Xylem vs Phloem:** Dead Lignin Straw **UP** vs Living Sucrose Lift **UP & DOWN**', { w: 720, size: 20, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**Root Hair Cells:** **Osmosis** for water + **ATP Active Transport** for ions (0 chloroplasts!)', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk3 = sci11Card(d.fg, '**Factors & Cacti:** **HWLT** (Humidity ↓ ↑ rate) + **Spines, Wax & Sunken Pits**!', { w: 720, size: 20, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**Potometer Lab:** **Cut Underwater** + **Airtight Seal** + **π r² d ÷ time** (water uptake!)', { w: 720, size: 20, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying phloem carries glucose or only moves downward\n✓  Phloem carries **sucrose & amino acids** **BOTH WAYS** (source → sink) by **translocation**!'],
    ['t2', 'TRAP 2', '✗  Putting chloroplasts in root hair cells, or calling water uptake "diffusion"\n✓  **NO chloroplasts**, **many mitochondria** · Water = **osmosis**, ions = **active transport**!'],
    ['t3', 'TRAP 3', '✗  Saying transpiration happens in roots or is water flowing in xylem\n✓  **Evaporation** from mesophyll + **diffusion** out **stomata** (xylem = **transpiration stream**)!'],
    ['t4', 'TRAP 4', '✗  Claiming wind slows transpiration, or guard cells "pump water out" to close\n✓  Wind removes humid **boundary layer** (**↑ rate**) · Guard cells lose H₂O passively by **osmosis**!'],
    ['t5', 'TRAP 5', '✗  Calling potometer readings direct transpiration, or cutting the shoot in air\n✓  Measures **water uptake** (~1% photosynthesis/turgor) · **Cut underwater** + **airtight seal**!'],
    ['t6', 'TRAP 6', '✗  Stopping at total volume (mm³), or saying "less evaporation" for humidity\n✓  Always **divide by time (mm³/min)** · High humidity = **smaller concentration gradient**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 23, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t2') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
