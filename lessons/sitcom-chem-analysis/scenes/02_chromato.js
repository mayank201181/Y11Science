/* Scene 2: Paper chromatography & Rf values.
   SHOWPIECE: Animated Paper Chromatography Strip with Pencil Baseline, Solvent Level BELOW Line,
   Rising Solvent Front & Live Rf Ruler (Spot A = 3.6/9.0 = 0.40, Spot B = 7.2/9.0 = 0.80) + Ruined
   Blue-Pen Contrast -> Known Reference & Second Solvent Compare -> Locating Agents (Ninhydrin & UV Lamp). */
scene('chromato', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. SHOWPIECE: Animated Paper Chromatography Strip + Live Rf Ruler ('phases', 'pencil', 'spots', 'rfmath')
  const chrom = G(d.fg);
  E('rect', { x: -358, y: -244, width: 716, height: 488, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, chrom);
  T(chrom, 0, -204, 'PAPER CHROMATOGRAPHY & LIVE Rf RULER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Chromatography Glass Tank & Paper Strip (baseline y = 130, solvent surface y = 164, solvent front y = -110 -> 240px = 9.0 cm!)
  const tank = G(chrom);
  // Glass tank outline
  E('rect', { x: -332, y: -158, width: 298, height: 364, rx: 14, fill: 'rgba(56,189,248,0.06)', stroke: '#94A3B8', 'stroke-width': 3.5 }, tank);
  // Lid on tank
  E('rect', { x: -340, y: -168, width: 314, height: 14, rx: 6, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2 }, tank);
  // Solvent pool at bottom (y=164..203 -> clearly BELOW pencil baseline at y=130!)
  E('rect', { x: -329, y: 164, width: 292, height: 39, rx: 6, fill: '#38BDF8', opacity: 0.42 }, tank);
  E('line', { x1: -329, y1: 164, x2: -37, y2: 164, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, tank);
  T(tank, -183, 194, 'SOLVENT BELOW LINE', { size: 13, weight: 800, anchor: 'middle', fill: '#E0F2FE' });

  // Chromatography paper strip (x=-258..-94, y=-146..172 -> dips cleanly into solvent pool without touching bottom label!)
  E('rect', { x: -258, y: -146, width: 164, height: 318, rx: 4, fill: '#F8FAFC', stroke: '#CBD5E1', 'stroke-width': 2.5 }, tank);
  // Wet rising solvent zone on paper
  const wetRect = E('rect', { x: -256, y: 164, width: 160, height: 8, fill: '#BAE6FD', opacity: 0.48 }, tank);
  // Dashed solvent front line (rises from y=130 to y=-110)
  const frontLine = E('line', { x1: -258, y1: 130, x2: -94, y2: 130, stroke: '#F59E0B', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, tank);
  const frontLbl = T(tank, -176, -120, 'SOLVENT FRONT (9.0 cm)', { size: 13, weight: 800, anchor: 'middle', fill: '#B45309' });

  // Graphite PENCIL baseline at y=130
  E('line', { x1: -258, y1: 130, x2: -94, y2: 130, stroke: '#334155', 'stroke-width': 3 }, tank);
  T(tank, -176, 148, 'PENCIL BASELINE', { size: 13, weight: 800, anchor: 'middle', fill: '#334155' });

  // Lane labels on paper: Left lane = Mixture (Spot A + Spot B), Right lane = Pure (1 spot)
  E('circle', { cx: -210, cy: 130, r: 5, fill: '#475569' }, tank);
  E('circle', { cx: -136, cy: 130, r: 5, fill: '#475569' }, tank);
  // Animated rising spots:
  // Baseline y = 130; 9.0 cm = 240 px -> 26.67 px/cm
  // Spot A: 3.6 cm = 96 px -> y = 130 - 96 = 34
  // Spot B: 7.2 cm = 192 px -> y = 130 - 192 = -62
  // Pure reference spot: 5.4 cm -> y = -14
  const spotA = E('ellipse', { cx: -210, cy: 130, rx: 14, ry: 9, fill: '#10B981', stroke: '#047857', 'stroke-width': 2 }, tank);
  const spotB = E('ellipse', { cx: -210, cy: 130, rx: 14, ry: 9, fill: '#F43F5E', stroke: '#BE123C', 'stroke-width': 2 }, tank);
  const spotP = E('ellipse', { cx: -136, cy: 130, rx: 13, ry: 9, fill: '#8B5CF6', stroke: '#5B21B6', 'stroke-width': 2 }, tank);
  const lblA = T(tank, -238, 38, 'A', { size: 17, weight: 800, anchor: 'middle', fill: '#047857' });
  const lblB = T(tank, -238, -58, 'B', { size: 17, weight: 800, anchor: 'middle', fill: '#BE123C' });
  const lblP = T(tank, -136, -32, 'PURE', { size: 13, weight: 800, anchor: 'middle', fill: '#6D28D9' });

  // Live vertical Rf Ruler along left edge of strip (shown on rfmath, cleanly inside tank!)
  const ruler = G(tank);
  E('line', { x1: -278, y1: 130, x2: -278, y2: -110, stroke: '#F59E0B', 'stroke-width': 3 }, ruler);
  E('line', { x1: -286, y1: 130, x2: -270, y2: 130, stroke: '#F59E0B', 'stroke-width': 3 }, ruler);
  E('line', { x1: -286, y1: -110, x2: -270, y2: -110, stroke: '#F59E0B', 'stroke-width': 3 }, ruler);
  E('line', { x1: -272, y1: 34, x2: -226, y2: 34, stroke: '#10B981', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, ruler);
  E('line', { x1: -272, y1: -62, x2: -226, y2: -62, stroke: '#F43F5E', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, ruler);
  T(ruler, -290, -104, '9.0', { size: 13, weight: 800, anchor: 'end', fill: '#FBBF24' });
  T(ruler, -290, -56, '7.2', { size: 13, weight: 800, anchor: 'end', fill: '#FB7185' });
  T(ruler, -290, 38, '3.6', { size: 13, weight: 800, anchor: 'end', fill: '#34D399' });
  T(ruler, -290, 134, '0.0', { size: 13, weight: 800, anchor: 'end', fill: '#CBD5E1' });

  // Right-side info cards inside chrom panel (swap cleanly per line!)
  // Beat A: phases
  const rPhases = G(chrom);
  E('rect', { x: -16, y: -158, width: 352, height: 358, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 3 }, rPhases);
  T(rPhases, 160, -118, 'HOW SEPARATION WORKS', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: 8, y: -92, width: 304, height: 112, rx: 12, fill: 'rgba(148,163,184,0.14)', stroke: '#CBD5E1', 'stroke-width': 2 }, rPhases);
  T(rPhases, 160, -60, 'STATIONARY PHASE = PAPER', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rPhases, 160, -30, 'Cellulose holds substances back.', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rPhases, 160, -4, 'Stronger attraction → moves SLOWER', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 8, y: 40, width: 304, height: 128, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, rPhases);
  T(rPhases, 160, 74, 'MOBILE PHASE = SOLVENT', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rPhases, 160, 104, 'Carries dissolved dyes upward.', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rPhases, 160, 132, 'More soluble → travels FURTHER!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Beat B: pencil rules + blue pen fail
  const rPencil = G(chrom);
  E('rect', { x: -16, y: -158, width: 352, height: 358, rx: 16, fill: 'rgba(127,29,29,0.28)', stroke: '#EF4444', 'stroke-width': 3 }, rPencil);
  T(rPencil, 160, -118, 'TWO STRICT SETUP RULES', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 8, y: -92, width: 304, height: 118, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: '#56D69B', 'stroke-width': 2.5 }, rPencil);
  T(rPencil, 160, -60, '1. PENCIL BASELINE ONLY!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rPencil, 160, -30, 'Graphite is INSOLUBLE in solvent.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rPencil, 160, -2, '✗ Pen ink dissolves & runs up!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  E('rect', { x: 8, y: 44, width: 304, height: 124, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 2.5 }, rPencil);
  T(rPencil, 160, 76, '2. SOLVENT BELOW LINE!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(rPencil, 160, 106, 'Baseline stays ABOVE solvent pool', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rPencil, 160, 134, 'so spots are NOT washed off!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Beat C: spots (pure vs mixture)
  const rSpots = G(chrom);
  E('rect', { x: -16, y: -158, width: 352, height: 358, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#A78BFA', 'stroke-width': 3 }, rSpots);
  T(rSpots, 160, -118, 'READING THE CHROMATOGRAM', { size: 18.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('rect', { x: 8, y: -88, width: 304, height: 76, rx: 12, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 2.5 }, rSpots);
  T(rSpots, 160, -56, 'PURE SUBSTANCE → 1 SPOT', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rSpots, 160, -28, 'Only one component present', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 8, y: 6, width: 304, height: 76, rx: 12, fill: 'rgba(136,19,55,0.34)', stroke: '#FB7185', 'stroke-width': 2.5 }, rSpots);
  T(rSpots, 160, 38, 'MIXTURE → 2+ SPOTS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(rSpots, 160, 66, 'Each separate spot = different dye', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 8, y: 100, width: 304, height: 74, rx: 12, fill: 'rgba(180,83,9,0.28)', stroke: '#F5B731', 'stroke-width': 2.5 }, rSpots);
  T(rSpots, 160, 130, 'MARK SOLVENT FRONT!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rSpots, 160, 156, 'Draw in pencil before it dries!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Beat D: rfmath (exact worked example from chem-analysis.ts!)
  const rMath = G(chrom);
  E('rect', { x: -16, y: -158, width: 352, height: 358, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: SCI11.gold, 'stroke-width': 3 }, rMath);
  T(rMath, 160, -120, 'Rf FORMULA (NO UNITS!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 6, y: -98, width: 308, height: 68, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: SCI11.gold, 'stroke-width': 2.5 }, rMath);
  T(rMath, 160, -68, 'Rf = distance moved by spot', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rMath, 160, -42, '÷ distance moved by solvent front', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rMath, 160, -4, 'Both from PENCIL BASELINE · 0 ≤ Rf ≤ 1', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Worked Spot A & Spot B (front = 9.0 cm)
  E('rect', { x: 6, y: 14, width: 308, height: 68, rx: 12, fill: 'rgba(16,185,129,0.2)', stroke: '#34D399', 'stroke-width': 2.5 }, rMath);
  T(rMath, 160, 44, 'Spot A:  3.6 cm ÷ 9.0 cm', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rMath, 160, 70, 'Rf(A) = 0.40', { size: 20, weight: 800, anchor: 'middle', fill: '#34D399' });
  E('rect', { x: 6, y: 98, width: 308, height: 68, rx: 12, fill: 'rgba(244,63,94,0.2)', stroke: '#FB7185', 'stroke-width': 2.5 }, rMath);
  T(rMath, 160, 128, 'Spot B:  7.2 cm ÷ 9.0 cm', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rMath, 160, 154, 'Rf(B) = 0.80', { size: 20, weight: 800, anchor: 'middle', fill: '#FB7185' });

  // 2. Known Reference & Second Solvent ('refsolv')
  const refComp = sci11Compare(d.fg,
    { title: 'WHY USE Rf NOT RAW cm?', col: '#38BDF8', body: 'Raw height changes with **paper length**.\n\n**Rf** cancels front distance, staying **constant** for one substance in one solvent!' },
    { title: 'CONFIRM IDENTITY', col: '#56D69B', body: 'Run a **known reference** alongside.\n\nSame Rf suggests a match — confirm in a **SECOND solvent** to rule out coincidence!' },
    { w: 716 });

  // 3. Locating Agents ('locate')
  const locPanel = G(d.fg);
  E('rect', { x: -355, y: -206, width: 710, height: 412, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, locPanel);
  T(locPanel, 0, -162, 'LOCATING AGENTS FOR COLOURLESS SPOTS (e.g. AMINO ACIDS)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Ninhydrin spray + purple-brown spots
  E('rect', { x: -330, y: -130, width: 314, height: 294, rx: 16, fill: 'rgba(109,40,217,0.25)', stroke: '#C084FC', 'stroke-width': 3 }, locPanel);
  T(locPanel, -173, -94, '1. NINHYDRIN SPRAY', { size: 19, weight: 800, anchor: 'middle', fill: '#C084FC' });
  E('rect', { x: -230, y: -70, width: 114, height: 112, rx: 6, fill: '#F8FAFC', stroke: '#CBD5E1', 'stroke-width': 2 }, locPanel);
  const ninSpot1 = E('ellipse', { cx: -173, cy: -38, rx: 16, ry: 10, fill: '#7E22CE' }, locPanel);
  const ninSpot2 = E('ellipse', { cx: -173, cy: 6, rx: 16, ry: 10, fill: '#92400E' }, locPanel);
  T(locPanel, -173, 72, 'Spray ninhydrin & WARM', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(locPanel, -173, 102, 'Reveals PURPLE / BROWN spots', { size: 16, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });
  T(locPanel, -173, 132, 'Classic test for amino acids!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: UV Lamp + dark spots on fluorescent paper
  E('rect', { x: 16, y: -130, width: 314, height: 294, rx: 16, fill: 'rgba(30,58,138,0.32)', stroke: '#38BDF8', 'stroke-width': 3 }, locPanel);
  T(locPanel, 173, -94, '2. ULTRAVIOLET (UV) LAMP', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: 116, y: -70, width: 114, height: 112, rx: 6, fill: '#4ADE80', stroke: '#86EFAC', 'stroke-width': 2.5 }, locPanel);
  const uvSpot1 = E('ellipse', { cx: 173, cy: -36, rx: 16, ry: 10, fill: '#1E1B4B' }, locPanel);
  const uvSpot2 = E('ellipse', { cx: 173, cy: 8, rx: 16, ry: 10, fill: '#1E1B4B' }, locPanel);
  T(locPanel, 173, 72, 'Fluorescent paper glows bright', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(locPanel, 173, 102, 'Spots absorb UV → DARK!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(locPanel, 173, 132, 'Non-destructive (no chemical)!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('pencil') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('spots') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('rfmath') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('refsolv') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('locate') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(chrom, at('phases') + 0.05, end('rfmath') + 0.25, 780, 382);
  d.pop(refComp, at('refsolv') + 0.06, end('refsolv') + 0.2, 780, 380);
  d.pop(locPanel, at('locate') + 0.06, end('locate') + 0.3, 780, 382);

  return t => {
    d.upd(t);
    if (t >= at('phases') - 0.05 && t <= end('rfmath') + 0.35) {
      // Smooth capillary rise from phases -> spots, full height during rfmath
      const rise = t < at('spots')
        ? lerp(0.15, 0.45, P(t, at('phases') + 0.3, Math.max(1, at('spots') - at('phases')), ease))
        : lerp(0.45, 1.0, P(t, at('spots') + 0.1, 2.2, easeOut));

      const fy = lerp(130, -110, rise);
      attr(wetRect, 'y', fy);
      attr(wetRect, 'height', 172 - fy);
      attr(frontLine, 'y1', fy); attr(frontLine, 'y2', fy);
      op(frontLbl, rise > 0.85 ? 1 : 0);

      attr(spotA, 'cy', lerp(130, 34, rise));
      attr(spotB, 'cy', lerp(130, -62, rise));
      attr(spotP, 'cy', lerp(130, -14, rise));
      op(lblA, rise > 0.7 ? 1 : 0);
      op(lblB, rise > 0.7 ? 1 : 0);
      op(lblP, rise > 0.7 ? 1 : 0);

      const inPh = t < at('pencil');
      const inPe = t >= at('pencil') && t < at('spots');
      const inSp = t >= at('spots') && t < at('rfmath');
      const inRf = t >= at('rfmath');
      op(rPhases, inPh ? 1 : 0);
      op(rPencil, inPe ? 1 : 0);
      op(rSpots, inSp ? 1 : 0);
      op(rMath, inRf ? 1 : 0);
      op(ruler, inRf ? P(t, at('rfmath') + 0.15, 0.5, easeOut) : 0);
    }

    if (t >= at('locate') - 0.05 && t <= end('locate') + 0.35) {
      const pNin = P(t, mid('locate', 0.22), 0.9, easeOut);
      const pUv = P(t, mid('locate', 0.58), 0.8, easeOut);
      op(ninSpot1, pNin); op(ninSpot2, pNin);
      op(uvSpot1, pUv); op(uvSpot2, pUv);
    }
  };
});
