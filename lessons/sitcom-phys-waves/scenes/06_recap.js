/* Scene 6: Save yourself some marks (4 high-yield Waves & Light memory hooks + 6 rapid confessional
   Edexcel 4PH1 examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Waves & Light hooks + six Edexcel 4PH1 examiner traps',
    { w: 720, size: 28, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Wave Core:** Energy NOT matter · **v = f λ** & **f = 1 ÷ T** · Doppler **v** constant', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**Normal Rule:** Measure **i & r** from **90° normal** · Mirror = **V-U-S-L + equal d**', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk3 = sci11Card(d.fg, '**Refraction:** Denser = slower & towards normal · **f CONSTANT** · **n = sin i ÷ sin r**', { w: 720, size: 17, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**TIR & Spread:** Denser → less dense + **i > c** (**sin c = 1 ÷ n**) · Gap ≈ λ · **Violet MOST**', { w: 720, size: 16.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying waves carry matter, or measuring λ crest-to-trough / A peak-to-trough\n✓  Waves transfer **ENERGY & INFO** · **λ = crest-to-crest** · **A = rest-to-crest**!'],
    ['t2', 'TRAP 2', '✗  Measuring angle of incidence i or reflection r from the mirror/glass surface\n✓  ALWAYS measure from the **90° NORMAL** · **35° surface = 55° from normal**!'],
    ['t3', 'TRAP 3', '✗  Claiming light frequency decreases when entering glass from air\n✓  **FREQUENCY NEVER CHANGES** during refraction — only speed **v** & **λ** shrink!'],
    ['t4', 'TRAP 4', '✗  Inverting Snell\'s law (sin r ÷ sin i), using radians, or swapping T and f\n✓  **n = sin i ÷ sin r** (no unit, **DEGREES** mode) · **T = 1 ÷ f** and **f = 1 ÷ T**!'],
    ['t5', 'TRAP 5', '✗  Omitting one TIR condition, or saying optical fibres contain tiny mirrors\n✓  Need **(1) denser → less dense** AND **(2) i > c** · Fibres use **TIR + cladding**!'],
    ['t6', 'TRAP 6', '✗  Saying red bends most in a prism, or omitting constant speed v in Doppler\n✓  **VIOLET** bends most (highest **n**) · Doppler: **wave speed v stays CONSTANT**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 715, size: 23, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
