/* Scene 6: Save yourself some marks (4 high-yield memory hooks + 6 rapid confessional IGCSE examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six Edexcel 4BI1 examiner traps',
    { w: 720, size: 30, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**C-C-V:** Cellulose wall · Chloroplasts · Sap vacuole', { w: 720, size: 22, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk2 = sci11Card(d.fg, '**O-C-T-O-OS-O:** Organelle → Cell → Tissue → Organ → System → Organism', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk3 = sci11Card(d.fg, '**MRS C GREN:** Keep **C = Control** (homeostasis) · Excretion ≠ faeces', { w: 720, size: 19, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**I = A × M:** Match units first (**1 mm = 1,000 µm**) · M unitless', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying mitochondria "make" or "store" energy\n✓  Mitochondria **RELEASE energy as ATP** by **aerobic respiration**!'],
    ['t2', 'TRAP 2', '✗  Giving bacteria a nucleus or a cellulose cell wall\n✓  Prokaryotes have **free circular DNA + plasmids** and a **murein** wall!'],
    ['t3', 'TRAP 3', '✗  Saying Mucor stores starch or "eats" decaying bread\n✓  Fungi have **chitin** walls, store **glycogen**, & secrete **extracellular enzymes**!'],
    ['t4', 'TRAP 4', '✗  Swapping the cell wall and cell membrane\n✓  **Cellulose wall** supports & stops bursting · **Membrane** controls transport!'],
    ['t5', 'TRAP 5', '✗  Calling similar cells an organ, or saying RBCs lose nuclei to divide\n✓  **Tissue** = similar cells · **Organ** = 2+ tissues · RBC = **haemoglobin space**!'],
    ['t6', 'TRAP 6', '✗  Dividing mm by µm directly, or blaming magnification for blurry ribosomes\n✓  **× 1,000 first** to match units · Blurry ribosomes = **resolution** (beyond 4BI1)'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 26, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
