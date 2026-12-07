/* Scene 6: Save yourself some marks (4 high-yield Sound & EM Spectrum memory hooks + 6 rapid confessional
   Edexcel 4PH1 examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Sound & EM hooks + six Edexcel 4PH1 examiner traps',
    { w: 720, size: 28, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Sound & Echo:** Longitudinal C & R · Needs medium · **v = 2d ÷ t** · Two mics!', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**CRO & Ultra:** Height = loudness · Spacing = pitch · **ms → s** · **20 Hz–20 kHz**', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk3 = sci11Card(d.fg, '**Doppler & EM:** Constant **v** · **R-M-I-V-U-X-G** · ALL **3.0 × 10⁸ m/s** in vacuum!', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**EM Dangers:** Short λ = high f = high ionising punch (**UV, X-rays, Gamma**)!', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Claiming sound crosses a vacuum, or air particles travel along with the wave\n✓  **Needs a medium** (no vacuum!) · Particles oscillate about **fixed rest** positions!'],
    ['t2', 'TRAP 2', '✗  Forgetting ×2 / ÷2 in echoes & sonar — OR dividing by 2 on one-way thunder\n✓  Echoes go **THERE AND BACK** (**v = 2d ÷ t**, **d = v t ÷ 2**) · Thunder is **one-way**!'],
    ['t3', 'TRAP 3', '✗  Swapping pitch & loudness on a CRO, or skipping ms → s before f = 1 ÷ T\n✓  **Height = loudness** · **Spacing = pitch** · Always convert **ms → s (÷ 1,000)** first!'],
    ['t4', 'TRAP 4', '✗  Saying sound waves speed up ahead of a moving ambulance in the Doppler effect\n✓  **Wave speed v in air stays CONSTANT** (~340 m/s) — only **λ** and **f** change!'],
    ['t5', 'TRAP 5', '✗  Claiming gamma is faster than radio in a vacuum, or swapping IR & UV order\n✓  **ALL EM waves = 3.0 × 10⁸ m/s** in vacuum · Order: **R → M → I → V → U → X → G**!'],
    ['t6', 'TRAP 6', '✗  Calling microwave ovens radioactive/nuclear, or claiming infrared is ionising\n✓  Microwaves = **internal heating** · IR = **skin burns** · ONLY **UV, X, γ = IONISING**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 720, size: 22.5, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
