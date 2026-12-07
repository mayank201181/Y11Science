/* Scene 6: Save yourself some marks (4 high-yield IGCSE memory hooks + 6 rapid confessional Edexcel 4PH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Energy memory hooks + six Edexcel 4PH1 traps',
    { w: 720, size: 28, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Law:** 8 Stores, 4 Pathways · **Dissipated, NEVER Destroyed** · Eff ≤ 100%', { w: 720, size: 18, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**Thermal:** Trapped air stops Cond/Conv · **Shiny foil reflects IR**', { w: 720, size: 18, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });
  const hk3 = sci11Card(d.fg, '**Free Fall:** **KE = ½mv²** (square ONLY v!) · **v = √(2gh)**!', { w: 720, size: 18, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**Power:** **Useful mgh ÷ Input Pt = % Eff** · Convert **min → s**!', { w: 720, size: 18, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Calling electricity a store, or saying wasted energy is "destroyed / used up"\n✓  Electricity is a **pathway**; wasted energy **dissipates** to the thermal store!'],
    ['t2', 'TRAP 2', '✗  Writing "water particles expand" or "heat rises"\n✓  **Particles NEVER expand** — bulk fluid becomes **less dense**, so **warm fluid rises**!'],
    ['t3', 'TRAP 3', '✗  Saying a vacuum flask vacuum stops radiation\n✓  Vacuum stops **conduction & convection**; **silvered walls** reflect **infrared**!'],
    ['t4', 'TRAP 4', '✗  Squaring (½mv)², forgetting v², or leaving time in minutes\n✓  Square **ONLY v** in **KE = ½mv²**; always convert **minutes × 60 → seconds**!'],
    ['t5', 'TRAP 5', '✗  Multiplying by efficiency instead of dividing for input power (or > 100%)\n✓  **30 kW ÷ 0.60 = 50 kW** (never 18 kW!) — total input MUST exceed useful!'],
    ['t6', 'TRAP 6', '✗  Claiming tidal comes from the Sun, or wind causes "zero pollution anywhere"\n✓  **Tidal** = **Moon gravity & Earth rotation**; wind has zero **CO₂ during operation**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 718, size: 21.5, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 775, 295);
  d.pop(hk3, mid('hooks', 0.40), end('hooks') + 0.25, 775, 415);
  d.pop(hk4, mid('hooks', 0.60), end('hooks') + 0.25, 775, 535);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
