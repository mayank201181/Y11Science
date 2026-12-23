/* Scene 6: Save yourself some marks (4 high-yield IGCSE memory hooks + 6 rapid confessional Edexcel 4CH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six common traps (5 & most of 6: beyond 4CH1)',
    { w: 720, size: 29, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**PANIC & OIL RIG!** Positive Anode (Loss) · Negative Cathode (Gain)', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**Brine Trio:** H₂ at cathode + Cl₂ at anode + **NaOH left in tub**!', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk3 = sci11Card(d.fg, '**Non-Halide Anode:** **4OH⁻ → O₂ + 2H₂O + 4e⁻** (relights glowing splint)', { w: 720, size: 19, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**Electroplating:** Object to coat ALWAYS goes on **Negative Cathode (−)**!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  "Electrons swim through the molten or aqueous electrolyte"\n✓  Electrons move **ONLY in external wires & electrodes** · Mobile **IONS** carry charge in the liquid!'],
    ['t2', 'TRAP 2', '✗  "Solid ionic compounds have no ions"\n✓  Solid ionic compounds **DO have ions** — they are simply **fixed in the lattice** until molten or dissolved!'],
    ['t3', 'TRAP 3', '✗  "Aqueous KBr or NaCl deposits potassium or sodium metal at the cathode"\n✓  K and Na are above H in reactivity — **H₂ gas** forms instead (**2H⁺ + 2e⁻ → H₂**)!'],
    ['t4', 'TRAP 4', '✗  "Br⁻ → Br + e⁻" or saying dilute KBr "runs out" of bromide\n✓  Halogens are **diatomic** (**2Br⁻ → Br₂ + 2e⁻**) · Only very dilute halide gives O₂ via **preferential discharge of OH⁻**!'],
    ['t5', 'TRAP 5', '✗  Forgetting **cryolite** or **anode replacement** in aluminium extraction\n✓  Cryolite lowers temperature (**~2050 °C → ~950 °C**) to save energy · Hot O₂ burns carbon anodes (**C + O₂ → CO₂**)!'],
    ['t6', 'TRAP 6', '✗  "Put the spoon on one electrode" or muddling **CuSO₄(aq)** colour change\n✓  Specify **spoon = cathode (−)** · Blue CuSO₄ **fades** with carbon electrodes, stays **constant** with copper!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 23, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.64), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
