/* Scene 6: Save yourself some marks (4 high-yield memory hooks + 6 rapid confessional IGCSE examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six Edexcel 4BI1 examiner traps',
    { w: 720, size: 30, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**S-R-S-R-M-E-R:** Stimulus → Receptor → Sensory → Relay → Motor → Effector → Response', { w: 720, size: 16.5, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk2 = sci11Card(d.fg, '**C-C-S-L (Eye):** Close = Ciliary Contract · Ligaments Slacken · Thick Lens', { w: 720, size: 18, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk3 = sci11Card(d.fg, '**Glucagon = Glucose Gone:** Insulin stores **glycogen** · Glucagon releases glucose', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**ADH 4-Step Chain:** Pituitary → Collecting duct permeability → Osmosis → Urine', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying electricity "jumps" across a synapse\n✓  Electrical along neurones · **Chemical neurotransmitters diffuse** across the cleft!'],
    ['t2', 'TRAP 2', '✗  Claiming suspensory ligaments "contract" or flipping near and far\n✓  Ligaments are cables · Near = **ciliary contract**, ligaments **slacken**, lens **fat**!'],
    ['t3', 'TRAP 3', '✗  Mixing up glycogen & glucagon (extra), or saying insulin "destroys" glucose\n✓  **Insulin** stores glucose as **glycogen** · **Glucagon** breaks glycogen → glucose!'],
    ['t4', 'TRAP 4', '✗  Claiming blood vessels "move closer to skin" when overheating\n✓  Capillaries stay fixed · **Arterioles widen (vasodilation)** for more surface flow!'],
    ['t5', 'TRAP 5', '✗  Saying kidneys make ADH, ADH hits PCT, or faeces = excretion\n✓  **Pituitary** ADH → **collecting duct** · **PCT** 100% glucose · Faeces = **egestion**!'],
    ['t6', 'TRAP 6', '✗  Saying light destroys auxin, bends by mitosis, or promotes root growth\n✓  Auxin moves to **shaded** side → **cell elongation** in shoots (**inhibits** in roots)!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 24, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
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
