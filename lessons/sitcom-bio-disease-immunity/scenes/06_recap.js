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

  const hk1 = sci11Card(d.fg, '**3-A Shield:** Antigen (pathogen tag) · Antibody (Y-protein) · Antibiotic (bacteria only)', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk2 = sci11Card(d.fg, '**Mucus Escalator:** Goblet mucus traps → cilia sweep up → stomach HCl (pH 1–2)', { w: 720, size: 18, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk3 = sci11Card(d.fg, '**Memory-Cell Turbo:** Vaccine (antigen) → Active immunity → fast secondary spike', { w: 720, size: 18, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**Selection 4-Step:** Random mutation → antibiotic filter → survive & divide → MRSA', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Calling a pathogen "a disease", or calling the mosquito the malaria pathogen\n✓  Pathogen = **disease-causing organism** · Mosquito = **vector** for **Plasmodium**!'],
    ['t2', 'TRAP 2', '✗  Crediting WBCs for non-specific airway barriers, or swapping mucus & cilia\n✓  **Mucus traps** · **Cilia sweep** upward to throat → **stomach HCl (pH 1–2)** kills!'],
    ['t3', 'TRAP 3', '✗  Swapping phagocytes & lymphocytes, or saying antibodies "eat" pathogens\n✓  Phagocytes **engulf & digest** · Lymphocytes make **complementary antibodies**!'],
    ['t4', 'TRAP 4', '✗  Calling dead vaccines passive, or crediting leftover antibodies for 2nd spike\n✓  Vaccines give **artificial ACTIVE** immunity via long-lived **memory CELLS**!'],
    ['t5', 'TRAP 5', '✗  Taking antibiotics for viral flu, or writing "people become immune to antibiotics"\n✓  Viruses lack cell walls & ribosomes · **BACTERIA** become **resistant**!'],
    ['t6', 'TRAP 6', '✗  Saying bacteria mutate "because they want to survive" or drugs cause mutation\n✓  Mutations are **RANDOM** · Antibiotic only acts as a **selection pressure**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 720, size: 24, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 235, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'cell', cast: { cell: { x: 235, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'cell', cast: { cell: { x: 235, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'mole', cast: { mole: { x: 235, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 780, 162);
  d.pop(hk2, mid('hooks', 0.24), end('hooks') + 0.25, 780, 286);
  d.pop(hk3, mid('hooks', 0.48), end('hooks') + 0.25, 780, 410);
  d.pop(hk4, mid('hooks', 0.72), end('hooks') + 0.25, 780, 534);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
