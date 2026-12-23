/* Scene 3: Combustion, air pollutants & acid rain.
   SHOWPIECE 1: Complete (blue Bunsen) vs Incomplete (yellow sooty Bunsen) Combustion Compare ->
   CO Haemoglobin Hijack Card -> SO2 & PM2.5 Dashboard -> NOx Engine Chamber + PETROL HAS ZERO NITROGEN Stamp ->
   SHOWPIECE 2: Animated Pt/Rh Catalytic Converter Chamber (2CO + 2NO -> 2CO2 + N2, 48 -> 24 dm³) ->
   Acid Rain Formation Pathways (H2SO4 & HNO3) -> Acid Rain Effects & FGD Remedies Grid. */
scene('pollutants', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. SHOWPIECE 1: Complete vs Incomplete Combustion Bunsen Rig ('combust')
  const combPanel = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, combPanel);
  T(combPanel, 0, -186, 'COMPLETE vs INCOMPLETE COMBUSTION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Complete (Blue flame)
  const cLeft = G(combPanel);
  E('rect', { x: -332, y: -156, width: 318, height: 364, rx: 16, fill: 'rgba(14,116,144,0.28)', stroke: '#38BDF8', 'stroke-width': 3 }, cLeft);
  T(cLeft, -173, -122, 'COMPLETE (Plenty O₂)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const bnBlue = bunsen(cLeft, 0.72); bnBlue.set('blue'); tr(bnBlue, -173, 56);
  T(cLeft, -173, 98, 'CH₄ + 2O₂ → CO₂ + 2H₂O', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cLeft, -173, 130, '✓ Clean blue flame', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(cLeft, -173, 158, '✓ Releases MOST energy!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Incomplete (Yellow sooty flame)
  const cRight = G(combPanel);
  E('rect', { x: 14, y: -156, width: 318, height: 364, rx: 16, fill: 'rgba(127,29,29,0.34)', stroke: '#F59E0B', 'stroke-width': 3 }, cRight);
  T(cRight, 173, -122, 'INCOMPLETE (Limited O₂)', { size: 19, weight: 800, anchor: 'middle', fill: '#F5B731' });
  const bnYel = bunsen(cRight, 0.72); bnYel.set('yellow'); tr(bnYel, 173, 56);
  // Floating soot specks above yellow flame
  const sootDots = [];
  for (let i = 0; i < 6; i++) {
    sootDots.push(E('circle', { cx: 145 + i * 11, cy: -84 - (i % 2) * 14, r: 4.5, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 1.2 }, cRight));
  }
  T(cRight, 173, 98, '2CH₄ + 3O₂ → 2CO + 4H₂O', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(cRight, 173, 130, '✗ Toxic CO + black soot (C)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(cRight, 173, 158, '✗ Releases LESS energy!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDBA74', font: FB });

  // 2. CO Haemoglobin Hijack Card ('co')
  const cCO = sci11Card(d.fg,
    '**CARBON MONOXIDE (CO) — SILENT KILLER:**\n• **Source:** Incomplete combustion (limited O₂) in car engines & faulty boilers\n• **Properties:** Colourless & odourless — impossible to detect without an alarm\n• **Effect:** Binds very strongly to **haemoglobin** → **carboxyhaemoglobin**, stopping **oxygen transport** in blood!',
    { w: 714, size: 22.5, tab: 'CO HAEMOGLOBIN HIJACK', tabCol: '#B91C1C', stroke: '#EF4444', boldFill: '#FFE45C' });

  // 3. SO2 & Particulates Dashboard ('so2')
  const so2Comp = sci11Compare(d.fg,
    { title: 'SULFUR DIOXIDE (SO₂)', col: '#F59E0B', body: '**Source:** Sulfur impurities inside fossil fuels (coal, oil).\n\n**S + O₂ → SO₂**\n\n**Effect:** Causes **acid rain** & irritates lungs!' },
    { title: 'PARTICULATES (BEYOND 4CH1)', col: '#94A3B8', body: '**Source:** Incomplete combustion (diesel soot, wood, dust).\n\n**Effect:** Tiny particles (<2.5 µm) lodge deep in lungs → **respiratory & heart disease**!' },
    { w: 720 });

  // 4. NOx Engine Chamber + Stamp ('nox')
  const noxPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#F97316', 'stroke-width': 4 }, noxPanel);
  T(noxPanel, 0, -176, 'OXIDES OF NITROGEN (NOₓ) — ENGINE HEAT!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Engine piston chamber box
  E('rect', { x: -318, y: -140, width: 636, height: 152, rx: 16, fill: 'rgba(154,52,18,0.34)', stroke: '#FB923C', 'stroke-width': 3 }, noxPanel);
  T(noxPanel, 0, -104, 'CAR ENGINE (> 2000 °C)  OR  LIGHTNING STRIKE', { size: 18, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(noxPanel, 0, -56, 'N₂ + O₂ (from air) → 2NO · 2NO + O₂ → 2NO₂', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(noxPanel, 0, -14, 'High temperature overcomes the huge N≡N activation energy!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Effects row
  E('rect', { x: -318, y: 24, width: 304, height: 100, rx: 14, fill: 'rgba(127,29,29,0.45)', stroke: '#EF4444', 'stroke-width': 2.5 }, noxPanel);
  T(noxPanel, -166, 60, 'EFFECT 1: ACID RAIN', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(noxPanel, -166, 94, 'Forms nitric acid (HNO₃)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 14, y: 24, width: 304, height: 100, rx: 14, fill: 'rgba(120,53,15,0.45)', stroke: '#F5B731', 'stroke-width': 2.5 }, noxPanel);
  T(noxPanel, 166, 60, 'EFFECT 2: SMOG', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(noxPanel, 166, 94, 'NOₓ + HC + sunlight → O₃ haze', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const noxStamp = sci11Stamp(noxPanel, 'NOT IN PETROL — FROM AIR!', '#EF4444');
  tr(noxStamp, 0, 170, 0.49);

  // 5. SHOWPIECE 2: Animated Pt/Rh Catalytic Converter Chamber ('catconv')
  const catPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, catPanel);
  T(catPanel, 0, -176, 'CATALYTIC CONVERTER: Pt & Rh (BEYOND 4CH1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Exhaust pipe left -> Honeycomb catalyst -> Clean tailpipe right
  E('rect', { x: -326, y: -90, width: 174, height: 68, rx: 8, fill: 'rgba(127,29,29,0.45)', stroke: '#EF4444', 'stroke-width': 3 }, catPanel);
  T(catPanel, -239, -104, 'TOXIC EXHAUST IN', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -146, y: -112, width: 292, height: 112, rx: 18, fill: '#334155', stroke: '#F5B731', 'stroke-width': 4 }, catPanel);
  for (let i = -3; i <= 3; i++) E('line', { x1: i * 36, y1: -108, x2: i * 36, y2: -4, stroke: '#64748B', 'stroke-width': 3 }, catPanel);
  T(catPanel, 0, -64, 'Pt / Rh CATALYST', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(catPanel, 0, -34, 'Honeycomb surface', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 152, y: -90, width: 174, height: 68, rx: 8, fill: 'rgba(20,83,45,0.52)', stroke: '#56D69B', 'stroke-width': 3 }, catPanel);
  T(catPanel, 239, -104, 'LESS HARMFUL GASES OUT', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Flowing gas chips
  const inGas = chip(catPanel, '2CO + 2NO', { size: 18, fill: '#991B1B', stroke: '#FF6B6B', sw: 2, color: '#FFFFFF' });
  const outGas = chip(catPanel, '2CO₂ + N₂', { size: 18, fill: '#15803D', stroke: '#56D69B', sw: 2, color: '#FFFFFF' });

  // Equation & worked 48 -> 24 dm³ readout
  E('rect', { x: -326, y: 24, width: 652, height: 168, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#2DD4BF', 'stroke-width': 3 }, catPanel);
  T(catPanel, 0, 62, '2CO  +  2NO   →   2CO₂  +  N₂', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(catPanel, 0, 106, 'Volume Ratio (CO : N₂ = 2 : 1):   48 dm³ CO  →  48 ÷ 2 = 24 dm³ N₂!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(catPanel, 0, 146, 'TRAP: Converters cut CO & NOₓ — they do NOT cut CO₂!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(catPanel, 0, 176, '(Catalyst must reach ~300 °C to work)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // 6. Acid Rain Formation ('acidform')
  const acidSteps = sci11Steps(d.fg, 'ACID RAIN (pH < 5.6) — TWO PATHWAYS', [
    ['Sulfur 1', '**S + O₂ → SO₂**  (sulfur in coal/oil)'],
    ['Sulfur 2', '**2SO₂ + O₂ → 2SO₃** · **SO₃ + H₂O → H₂SO₄**'],
    ['Direct Slip', 'SO₂ + H₂O directly → weaker **H₂SO₃**'],
    ['Nitrogen', '**N₂ + O₂ → 2NO** · **2NO + O₂ → 2NO₂** · then **HNO₃**'],
  ], { w: 726, stroke: '#FF6B6B' });

  // 7. Acid Rain Effects & Remedies ('acideff')
  const effComp = sci11Compare(d.fg,
    { title: 'ACID RAIN DAMAGE', col: '#EF4444', body: '• **Lakes:** low pH & leached **Al³⁺** kill fish\n• **Forests:** leaches **Mg²⁺ / Ca²⁺** from soil\n• **Limestone:** **CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂**' },
    { title: 'REMEDIES (BEYOND 4CH1)', col: '#56D69B', body: '• **Low-sulfur fuel** & **FGD**: **CaO + SO₂ → CaSO₃**\n• **Catalytic converters** & **liming** lakes\n• Banning cars alone leaves coal **SO₂**!' },
    { w: 724 });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('co') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'shock' } } })
    .shot(at('so2') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'neutral' } } })
    .shot(at('nox') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('catconv') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('acidform') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('acideff') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.shake(at('nox') + 0.12, 8);

  d.pop(combPanel, at('combust') + 0.05, end('combust') + 0.25, 780, 382);
  d.pop(cCO, at('co') + 0.06, end('co') + 0.2, 785, 375);
  d.pop(so2Comp, at('so2') + 0.06, end('so2') + 0.2, 780, 375);
  d.pop(noxPanel, at('nox') + 0.05, end('nox') + 0.25, 780, 382);
  d.pop(catPanel, at('catconv') + 0.05, end('catconv') + 0.25, 780, 382);
  d.pop(acidSteps, at('acidform') + 0.05, end('acidform') + 0.2, 780, 380);
  d.pop(effComp, at('acideff') + 0.06, end('acideff') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('combust') - 0.05 && t <= end('combust') + 0.35) {
      bnBlue.upd(t); bnYel.upd(t);
      const onInc = t >= mid('combust', 0.45);
      op(cLeft, onInc ? 0.55 : 1);
      op(cRight, onInc ? 1 : 0.38);
      sootDots.forEach((dot, i) => {
        const ph = (t * 0.7 + i * 0.17) % 1;
        attr(dot, 'cy', -52 - ph * 54);
        dot.style.opacity = (onInc ? Math.sin(ph * Math.PI) * 0.9 : 0.15).toFixed(3);
      });
    }
    if (t >= at('nox') && t <= end('nox') + 0.3) {
      noxStamp.set(P(t, at('nox') + 0.12, 0.38, linear));
    }
    if (t >= at('catconv') - 0.05 && t <= end('catconv') + 0.35) {
      const cyc = ((t - at('catconv')) * 0.42) % 1;
      tr(inGas, lerp(-275, -195, cyc), -56);
      tr(outGas, lerp(195, 275, cyc), -56);
    }
    if (t >= at('acidform') && t <= end('acidform') + 0.3) {
      const f = clamp((t - at('acidform')) / Math.max(1, end('acidform') - at('acidform')));
      acidSteps.step(1 + f * 4.1);
    }
  };
});
