/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Rust, Slag & Cryolite',
      words: [
        ['Reactivity series', 'Ordered list of metals from most to least reactive, anchored by carbon and hydrogen'],
        ['Delocalised electrons', 'Free-moving electrons carrying electric current and heat through a metallic lattice'],
        ['Corrosion', 'Gradual chemical destruction of any metal by its environment'],
        ['Low density', 'Small mass per unit volume, making aluminium suitable for aircraft and overhead cables']
      ],
      qs: [
        {
          q: 'Which two non-metals act as reference boundaries in the reactivity series for extraction and dilute acids?',
          o: ['Oxygen and nitrogen', 'Carbon and hydrogen', 'Sulfur and chlorine', 'Silicon and phosphorus'],
          a: 1,
          e: 'Carbon marks the extraction boundary (electrolysis vs carbon reduction) and hydrogen marks the dilute-acid boundary.'
        },
        {
          q: 'A student writes that overhead cables use aluminium because "it is light". What scientific property must replace "light"?',
          o: ['High melting point', 'Sonority', 'Low density', 'Magnetic attraction'],
          a: 2,
          e: 'Examiners require scientific terms: aluminium has low density and is a good electrical conductor.'
        }
      ]
    },
    reactivity: {
      title: 'Lattices & the reactivity series',
      words: [
        ['Giant metallic lattice', 'Regular layers of positive metal ions surrounded by a sea of delocalised electrons'],
        ['Malleable', 'Able to be hammered into sheets because regular ion layers slide over each other'],
        ['Ductile', 'Able to be drawn into wires as metallic ion layers slide without breaking bonds'],
        ['Passivation', 'Thin, tough, impermeable Al₂O₃ layer sealing reactive aluminium against further chemical attack'],
        ['Sonorous', 'Rings clearly when struck, a typical physical property of most metals']
      ],
      qs: [
        {
          q: 'Which particles move to conduct electricity through a solid copper wire?',
          o: ['Delocalised electrons', 'Positive copper ions', 'Neutral copper atoms', 'Oxide ions'],
          a: 0,
          e: 'Only delocalised electrons flow through the metallic lattice; positive ions stay fixed and vibrate.'
        },
        {
          q: 'Magnesium ribbon is heated strongly in steam. What are the two products formed?',
          o: ['Magnesium hydroxide and hydrogen', 'Magnesium oxide and oxygen', 'Magnesium oxide and hydrogen', 'No reaction occurs'],
          a: 2,
          e: 'Magnesium reacts with steam to form the oxide, not hydroxide: Mg(s) + H₂O(g) → MgO(s) + H₂(g).'
        }
      ]
    },
    displacement: {
      title: 'Displacement & ionic redox',
      words: [
        ['Displacement reaction', 'More reactive element takes the place of a less reactive one in its compound, e.g. Zn in CuSO₄'],
        ['Spectator ion', 'Ion appearing unchanged on both sides of an equation, cancelled in the ionic equation'],
        ['Redox reaction', 'Reaction where oxidation and reduction happen together through electron transfer (OIL RIG)'],
        ['Reducing agent', 'Substance that donates electrons to reduce another species and is itself oxidised'],
        ['Oxidising agent', 'Substance that accepts electrons or supplies oxygen to oxidise another species']
      ],
      qs: [
        {
          q: 'What is the ionic equation when zinc displaces copper from aqueous copper(II) sulfate?',
          o: ['Zn + SO₄²⁻ → ZnSO₄', 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)', 'Cu(s) + Zn²⁺(aq) → Cu²⁺(aq) + Zn(s)', 'Zn²⁺ + Cu²⁺ → Zn + Cu'],
          a: 1,
          e: 'Sulfate ions (SO₄²⁻) are spectator ions and cancel, leaving Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s).'
        },
        {
          q: 'In the thermite reaction 2Al + Fe₂O₃ → Al₂O₃ + 2Fe, which substance is the oxidising agent and why?',
          o: ['Al, because it gains oxygen', 'Al₂O₃, because it forms a solid', 'Fe₂O₃, because it gives oxygen to Al and Fe³⁺ gains electrons', 'Fe, because it melts at high temperature'],
          a: 2,
          e: 'Fe₂O₃ loses oxygen (Fe³⁺ gains electrons and is reduced), so Fe₂O₃ oxidises aluminium.'
        }
      ]
    },
    extraction: {
      title: 'Blast furnace & cryolite aluminium',
      words: [
        ['Ore', 'Rock containing enough metal compound to make extracting the metal economical'],
        ['Haematite', 'Iron ore consisting mainly of iron(III) oxide, Fe₂O₃'],
        ['Thermal decomposition', 'Breaking down a compound using heat, such as CaCO₃ → CaO + CO₂'],
        ['Slag', 'Molten calcium silicate waste, CaSiO₃, formed when CaO removes acidic silica impurities'],
        ['Electrolysis', 'Breaking down a molten or dissolved ionic compound using direct electric current'],
        ['Cryolite', 'Na₃AlF₆, melted to dissolve aluminium oxide, so the mixture is liquid at ~970 °C, not ~2072 °C']
      ],
      qs: [
        {
          q: 'What is the role of limestone (CaCO₃) inside the blast furnace?',
          o: ['It directly reduces Fe₂O₃ into molten iron', 'It decomposes to CaO, which removes acidic silica impurities as molten slag', 'It lowers the melting point of coke', 'It supplies oxygen gas to burn haematite'],
          a: 1,
          e: 'Limestone does not reduce ore: CaCO₃ → CaO + CO₂, then CaO + SiO₂ → CaSiO₃ (floating slag).'
        },
        {
          q: 'Why must the hanging carbon anodes in an aluminium electrolysis cell be replaced regularly?',
          o: ['Molten cryolite dissolves solid graphite', 'Aluminium reacts with carbon to form steel', 'Hot oxygen formed at the anode burns carbon away into CO₂', 'The anodes melt below 970 °C'],
          a: 2,
          e: 'At ~970 °C, oxygen from 2O²⁻ → O₂ + 4e⁻ reacts with the hot carbon anodes: C + O₂ → CO₂.'
        }
      ]
    },
    rusting: {
      title: 'Rusting & sacrificial protection',
      words: [
        ['Rusting', 'Specific corrosion of iron or steel with water and oxygen forming flaky Fe₂O₃·xH₂O'],
        ['Electrolyte', 'Dissolved ionic substance like salt that raises water conductivity and speeds rusting'],
        ['Barrier method', 'Physical coating such as paint, oil, plastic, or tin that excludes water and oxygen'],
        ['Sacrificial protection', 'Attaching a more reactive metal like zinc or magnesium that oxidises instead of iron'],
        ['Galvanising', 'Coating steel with zinc to give both physical barrier and sacrificial protection']
      ],
      qs: [
        {
          q: 'In the three-tube rusting experiment, why is the water in Tube 2 boiled and sealed under oil?',
          o: ['To remove dissolved oxygen and prevent air from re-dissolving', 'To remove dissolved salt so conductivity drops', 'To absorb water vapour from air above the nail', 'To coat the iron nail in zinc'],
          a: 0,
          e: 'Boiling drives out dissolved O₂ and the oil seal blocks air, proving water alone causes no rust.'
        },
        {
          q: 'A galvanised steel bucket is deeply scratched, exposing bare iron to rain and air. Why does the iron still not rust?',
          o: ['Zinc melts and seals the scratch shut', 'Zinc rusts faster than iron to plug the gap', 'Zinc is more reactive than iron, so zinc loses electrons and oxidises preferentially', 'Iron becomes unreactive once coated in zinc'],
          a: 2,
          e: 'Never say zinc rusts: zinc sits above iron so it oxidises or corrodes preferentially (sacrificial protection).'
        }
      ]
    },
    alloys: {
      title: 'Alloys, metal uses & recycling',
      words: [
        ['Alloy', 'Mixture (not a compound) of a metal with other elements, with variable composition'],
        ['Mild steel', 'Low-carbon iron alloy (~0.25% C) that is easily shaped for car bodies and wire'],
        ['Stainless steel', 'Iron alloyed with chromium and nickel for high corrosion resistance in cutlery'],
        ['Brass', 'Alloy of copper and zinc, harder than pure copper, used for taps and instruments'],
        ['Bronze', 'Very hard alloy of copper and tin used for statues and ship propellers']
      ],
      qs: [
        {
          q: 'Why is steel much harder and stronger than pure iron?',
          o: ['Steel forms giant covalent bonds between iron atoms', 'Different-sized carbon atoms distort the lattice and prevent layers from sliding', 'Steel contains more delocalised electrons than pure iron', 'Pure iron has no metallic bonding between layers'],
          a: 1,
          e: 'Different-sized solute atoms disrupt regular ion layers, jamming layer sliding so more force is needed.'
        },
        {
          q: 'About how much energy does recycling aluminium use compared with extracting it from bauxite ore by electrolysis?',
          o: ['About 5% of extraction energy (~95% saved)', 'About 50% of extraction energy (~50% saved)', 'About 80% of extraction energy (~20% saved)', 'Slightly more energy due to sorting'],
          a: 0,
          e: 'Recycling aluminium uses only ~5% of electrolysis energy, conserving finite ores and cutting CO₂ emissions.'
        }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
