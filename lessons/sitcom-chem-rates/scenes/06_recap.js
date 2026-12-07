/* Scene 6: Save yourself some marks (4 high-yield IGCSE memory hooks + 6 rapid confessional Edexcel 4CH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six Edexcel 4CH1 examiner traps',
    { w: 720, size: 29, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Wall vs Tunnel:** Temp jumps higher over **Ea**; Catalyst tunnels lower (**ΔH** fixed)!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**Rate Graph:** **Steep** (t = 0) → **Shallow** (conc falls) → **Flat** (limiting gone)!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk3 = sci11Card(d.fg, '**Dynamic Equilibrium:** **Closed system** · Equal **RATES** · **CONSTANT** (≠ equal) conc!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**Le Chatelier:** Cool → **Exo** · High P → **Fewer GAS moles** · Catalyst = **ZERO shift**!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  "Particles have more collisions" (or omitting energy for temperature)\n✓  Say **more FREQUENT successful collisions** — and for temperature stress a **greater proportion have energy ≥ Ea**!'],
    ['t2', 'TRAP 2', '✗  "Powder, heat, or a catalyst produces MORE gas or MORE sulfur"\n✓  Rate factors only make curves **steeper** — ONLY **moles of limiting reactant** change the final plateau!'],
    ['t3', 'TRAP 3', '✗  Dividing **72 cm³** by recording time **120 s**, or writing "stir" / "add more acid"\n✓  Divide by **finish time (72 ÷ 100 = 0.72 cm³/s)**! Extra volume at the SAME concentration does NOT raise rate!'],
    ['t4', 'TRAP 4', '✗  "At equilibrium, reactions STOP and concentrations are EQUAL"\n✓  **DOUBLE EQUILIBRIUM SIN!** Both continue at **EQUAL RATES**, and concentrations stay **CONSTANT**!'],
    ['t5', 'TRAP 5', '✗  "Iron catalyst (or high temperature in Haber) increases % yield of NH₃"\n✓  Catalysts give **ZERO shift** in position! High temperature **LOWERS** exothermic yield (favours reverse endo)!'],
    ['t6', 'TRAP 6', '✗  Counting non-gases for P, Contact "equal moles", or hot enzymes "dying"\n✓  Count **GAS moles only** · Contact (**3 → 2**) uses 1–2 atm because yield is already **~98%** · Enzymes **DENATURE**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 22.5, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.15, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.15, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.15, 775, 305);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.15, 775, 435);
  d.pop(hk4, mid('hooks', 0.64), end('hooks') + 0.15, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.15, 785, 380));

  return t => { d.upd(t); };
});
