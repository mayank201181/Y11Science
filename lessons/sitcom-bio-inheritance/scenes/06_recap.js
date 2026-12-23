/* Scene 6: Save yourself some marks (4 high-yield memory hooks + 6 rapid confessional IGCSE examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour genetics memory hooks + six Edexcel 4BI1 examiner traps',
    { w: 720, size: 29, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**C before L:** **Transcription** (nucleus) → **Translation** (ribosome)', { w: 720, size: 19, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk2 = sci11Card(d.fg, '**2 vs 4:** Mitosis = 2 identical diploid (46) · Meiosis = 4 varied haploid (23)', { w: 720, size: 18.5, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk3 = sci11Card(d.fg, '**Hidden Iᴼ & 50-50:** IᴬIᴼ × IᴮIᴼ → 25% Group O · XX × XY = ALWAYS 50%', { w: 720, size: 18.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**Blood = Genes Only · Height = Genes + Diet** + 5-step Natural Selection', { w: 720, size: 18.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying a gene is an entire chromosome made of amino acids\n✓  A **gene** is a **section of DNA** (nucleotides) coding for a **specific protein**!'],
    ['t2', 'TRAP 2', '✗  Writing that "amino acids pair with mRNA codons"\n✓  **tRNA anticodons** pair with mRNA codons; tRNA **carries** the amino acid!'],
    ['t3', 'TRAP 3', '✗  Confusing mitosis and meiosis divisions or chromosome numbers\n✓  **Mitosis:** 1 div → 2 diploid (46) · **Meiosis:** 2 divs → 4 varied haploid (23)!'],
    ['t4', 'TRAP 4', '✗  Claiming three sons make baby four 87.5% likely to be a girl\n✓  Each pregnancy is **INDEPENDENT**: probability is **ALWAYS 50%**!'],
    ['t5', 'TRAP 5', '✗  Forgetting BB vs Bb, or dropping X in sex-linked crosses (beyond 4BI1)\n✓  Write **XᴴXʰ / XʰY** · Check **sons only (50%)** vs **all children (25%)**!'],
    ['t6', 'TRAP 6', '✗  Saying bacteria "choose to mutate" or antibiotics cause mutations\n✓  **Random mutation FIRST** → antibiotic = **selection pressure**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 25, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.64), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
