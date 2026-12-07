/* Scene 6: Save yourself some marks (4 high-yield Physics memory hooks + 6 rapid confessional
   Edexcel 4PH1 Motion examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Motion memory hooks + six Edexcel 4PH1 examiner traps',
    { w: 720, size: 29, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**d–t vs v–t:** d–t flat = stopped · v–t flat = steady speed · **AREA = distance**', { w: 720, size: 18, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**SUVAT Pick:** Omit unused variable · **Constant acceleration ONLY**', { w: 720, size: 19, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk3 = sci11Card(d.fg, '**Light Gates & g:** Speed = **L ÷ t** · Free fall **g = 2h ÷ t²** (2 × slope of h vs t²)', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**Skydiver Chain:** Speed ↑ → Drag ↑ → Resultant ↓ → **Drag = Weight (a = 0)**', { w: 720, size: 18, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Calling a flat v–t line at 15 m/s "stationary"\n✓  Flat on v–t = **CONSTANT VELOCITY (a = 0)** · Stopped = **v = 0** on x-axis!'],
    ['t2', 'TRAP 2', '✗  Saying a skydiver flies upwards when her parachute opens\n✓  Upward resultant force = **DECELERATION** while still falling downward!'],
    ['t3', 'TRAP 3', '✗  Using base × height for a v–t triangle, or end time as duration\n✓  Triangle = **½ × b × h** · Use phase duration · Non-zero ends = **trapezium**!'],
    ['t4', 'TRAP 4', '✗  Calling velocity a scalar, or claiming circular motion has a = 0\n✓  Direction changes continuously → **velocity changes → accelerating**!'],
    ['t5', 'TRAP 5', '✗  Forgetting −u in a = (v − u)/t, or dropping squares/minus signs\n✓  Subtract **u**, square **v² & u²** in **v² = u² + 2as**, & keep **−a** for braking!'],
    ['t6', 'TRAP 6', '✗  Writing "forces balance so the falling ball stops"\n✓  Stops **ACCELERATING** (not moving!) at terminal velocity · **Drag = Weight**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 715, size: 24, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.04, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.60), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
