/* Scene 6: Save yourself some marks (4 high-yield memory hooks + 6 rapid confessional IGCSE examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six Edexcel 4BI1 examiner traps',
    { w: 720, size: 29, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Heart & Direction:** Arteries **Away**, Veins **Visit** + **L = Long journey, Large force**!', { w: 720, size: 20, icon: 'tick', stroke: SCI11.rose, boldFill: '#FDA4AF' });
  const hk2 = sci11Card(d.fg, '**3 Blood Vessels:** **Elastic Hose** → **1-Cell Exchange Mesh** → **Valved Return Pipe**!', { w: 720, size: 20, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk3 = sci11Card(d.fg, '**4 Blood Parts:** **Donuts** (red) + **Pac-Men & Snipers** (white) + **Net** (platelets) + **Plasma**!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**Exercise & Maths:** **CO₂ → Brain → SAN + Adrenaline** · **CO = HR × SV** (÷ 1,000 for dm³)!', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Claiming all arteries carry oxygenated blood and all veins carry deoxygenated blood\n✓  Define by **direction**: **pulmonary artery** = **deoxygenated**, **pulmonary vein** = **oxygenated**!'],
    ['t2', 'TRAP 2', '✗  Swapping left & right on heart diagrams, or saying left ventricle holds more blood\n✓  **Viewer left = heart RIGHT** · **Same stroke volume**; left wall thicker for **higher pressure**!'],
    ['t3', 'TRAP 3', '✗  Saying heart valves are controlled by muscles\n✓  Valves are **100% passive** — **pressure differences** only (**Lub = AV**, **Dub = semilunar**)!'],
    ['t4', 'TRAP 4', '✗  Mixing phagocytes vs lymphocytes, or flipping fibrinogen & fibrin\n✓  Phagocytes **engulf** · Lymphocytes make **antibodies** · **Soluble fibrinogen → insoluble fibrin**!'],
    ['t5', 'TRAP 5', '✗  Confusing coronary with pulmonary arteries, or CHD prevention with treatment\n✓  Coronary feeds **heart muscle** · Diet & statins = **prevention** · **Stents & bypass** = **treatment** (extra)!'],
    ['t6', 'TRAP 6', '✗  Forgetting dm³ conversion, or flipping 60 ÷ HR (stroke volume is beyond 4BI1)\n✓  Higher **stroke volume** lowers resting HR · **cm³ ÷ 1,000 = dm³** · Cycle time = **60 ÷ HR**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 22.5, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.25), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.5), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.75), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
