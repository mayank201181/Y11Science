/* Scene 6: Save yourself some marks (4 high-yield IGCSE memory hooks +
   6 rapid confessional Edexcel 4BI1 examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six Edexcel 4BI1 examiner traps',
    { w: 720, size: 30, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Expand = Drop Pressure:** Diaphragm flat + ribs up/out → V ↑, P ↓ → air IN!', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk2 = sci11Card(d.fg, '**16% O₂ + 4% CO₂ + Water vapour:** Less O₂, 100× more CO₂, N₂ stays 78%!', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk3 = sci11Card(d.fg, "**Fick's 3 Levers:** Bigger Area × Steeper Gradient ÷ Shorter Distance (1–2 µm)", { w: 720, size: 17, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**P-O-Y Indicator:** Purple = low CO₂ · Orange-red = normal air · Yellow = high CO₂', { w: 720, size: 17, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Confusing respiration with breathing, or writing respiration "creates" energy\n✓  Respiration is an exothermic cell reaction **RELEASING** energy (for ATP + heat)!'],
    ['t2', 'TRAP 2', '✗  Claiming "the lungs expand themselves", or muscles contract to exhale at rest\n✓  Lungs have **NO muscle** · Rest expiration is **passive** (diaphragm & ext. intercostals relax)!'],
    ['t3', 'TRAP 3', '✗  Saying human muscle anaerobic respiration produces CO₂ & water or ethanol\n✓  Humans make **lactic acid ONLY** · **Yeast** fermentation makes **ethanol + CO₂**!'],
    ['t4', 'TRAP 4', '✗  Crediting low O₂ as main breathing trigger, or swapping bronchi & bronchioles\n✓  Chemoreceptors sense **rising CO₂ / pH ↓** · Order: trachea → **bronchi** → **bronchioles** → alveoli!'],
    ['t5', 'TRAP 5', '✗  Claiming "plants photosynthesise in the day and only respire at night"\n✓  Plants respire **24/7** · Bright light gives **net CO₂ uptake** (photosynthesis > respiration)!'],
    ['t6', 'TRAP 6', '✗  Swapping tar & carbon monoxide, or skipping disinfectant on boiled control peas\n✓  **Tar** = cancer & cilia · **CO** = carboxyhaemoglobin · **Disinfectant** kills heat-making microbes!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 720, size: 22.5, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 235, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'mole', cast: { mole: { x: 235, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'cell', cast: { cell: { x: 235, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'cell', cast: { cell: { x: 235, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 780, 168);
  d.pop(hk2, mid('hooks', 0.18), end('hooks') + 0.25, 780, 290);
  d.pop(hk3, mid('hooks', 0.36), end('hooks') + 0.25, 780, 412);
  d.pop(hk4, mid('hooks', 0.54), end('hooks') + 0.25, 780, 534);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
