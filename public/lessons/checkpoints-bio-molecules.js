/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Only Benedict’s Gets the Hot Tub',
      words: [
        ['Elements in proteins', 'contain carbon, hydrogen, oxygen and nitrogen; carbs and lipids lack nitrogen'],
        ['Benedict’s test', 'only core food test needing heat; turns blue to brick-red'],
        ['Biuret test', 'needs no heat and turns blue to purple or violet for protein'],
        ['Ethanol emulsion test', 'dissolve lipid in ethanol first, then pour into cold water']
      ],
      qs: [
        { q: 'Which class of biological molecule contains nitrogen in addition to carbon, hydrogen and oxygen?', o: ['Carbohydrates only', 'Lipids only', 'Proteins', 'Starch and oils'], a: 2, e: 'Proteins contain C, H, O and N (often sulfur too), whereas carbohydrates and lipids contain C, H and O only.' },
        { q: 'A student shakes crushed crisps in cold water first, then adds ethanol, and sees no clear result. What mistake did they make?', o: ['Lipid must dissolve in ethanol first before pouring into cold water', 'They forgot to boil the mixture over a Bunsen flame', 'They should have used iodine solution for fats', 'Water must be heated to 80 °C before adding ethanol'], a: 0, e: 'Fats do not dissolve in water; dissolve them in ethanol first, then pour into cold water to form a cloudy white emulsion.' }
      ]
    },
    elements: {
      title: 'Elements, monomers & reactions',
      words: [
        ['Carbohydrates vs lipids', 'both have C, H, O; carbohydrates have a 2:1 H-to-O ratio'],
        ['Condensation reaction', 'joins monomers together and releases one water molecule per bond formed'],
        ['Hydrolysis', 'adds water to break polymers back into smaller monomers during digestion'],
        ['Bond counting rule', 'joining n monomers forms n minus 1 bonds and releases n minus 1 waters (beyond 4BI1)'],
        ['Carbohydrate tiers', 'monosaccharides (glucose), disaccharides (maltose, sucrose, lactose) and polysaccharides (starch, glycogen, cellulose)']
      ],
      qs: [
        { q: 'Which type of reaction breaks a polymer back into monomers by adding water?', o: ['Condensation', 'Hydrolysis', 'Respiration', 'Emulsification'], a: 1, e: 'Hydrolysis adds water to split bonds between monomers; condensation is the reverse.' },
        { q: 'How many water molecules are released when 8 glucose monomers join in a single straight chain?', o: ['16', '9', '8', '7'], a: 3, e: 'Joining n monomers forms (n − 1) glycosidic bonds and releases (n − 1) waters: 8 − 1 = 7 water molecules.' }
      ]
    },
    polymers: {
      title: 'Carbs, lipids & proteins built',
      words: [
        ['Starch', 'plant glucose store with alpha bonds; compact and insoluble, preventing osmotic disruption'],
        ['Glycogen', 'highly branched animal store in liver and muscle for rapid glucose release'],
        ['Cellulose', 'straight beta-bonded glucose chains in plant cell walls; undigested dietary fibre'],
        ['Triglyceride', '1 glycerol joined to 3 fatty acids by 3 ester bonds'],
        ['Amino acids', 'protein monomers linked by peptide bonds that fold into a 3-D shape']
      ],
      qs: [
        { q: 'Which subunits combine to form one triglyceride molecule?', o: ['1 glycerol and 3 fatty acids', '3 glycerols and 1 fatty acid', '2 glucose molecules and 1 phosphate', '20 amino acids joined by peptide bonds'], a: 0, e: 'One glycerol binds three fatty acids via three ester bonds, releasing three water molecules.' },
        { q: 'Both starch and cellulose are made of glucose, yet humans can digest starch and not cellulose. Why?', o: ['Cellulose contains nitrogen atoms that block human enzymes', 'Starch dissolves easily in cold water while cellulose floats', 'Starch has alpha bonds broken by amylase; cellulose has beta bonds and humans lack cellulase', 'Cellulose is more branched than starch so enzymes cannot reach its ends'], a: 2, e: 'Alpha glycosidic bonds in starch fit amylase; beta bonds in straight cellulose chains require cellulase, which humans lack.' }
      ]
    },
    waterdna: {
      title: 'Water & DNA: solvent and code',
      words: [
        ['Polar solvent', 'water dissolves polar and ionic solutes like glucose and minerals for transport'],
        ['High specific heat capacity', 'water buffers temperature swings to keep enzyme conditions stable'],
        ['High latent heat', 'evaporating water during sweating or transpiration removes large amounts of heat'],
        ['Nucleotide', 'DNA monomer made of deoxyribose sugar, phosphate group and one base'],
        ['Complementary base pairing', 'DNA double helix pairs adenine with thymine and cytosine with guanine']
      ],
      qs: [
        { q: 'Which elements are present in a DNA molecule?', o: ['C, H and O only', 'C, H, O and S only', 'C, H, O and N only', 'C, H, O, N and P'], a: 3, e: 'DNA contains sugar, nitrogenous bases and phosphate groups, giving C, H, O, N and P.' },
        { q: 'A double-stranded DNA sample contains 30% adenine (A). What percentage of the bases are guanine (G)?', o: ['30%', '20%', '40%', '15%'], a: 1, e: 'A equals T (30% each = 60%), leaving 40% split equally between C (20%) and G (20%).' }
      ]
    },
    foodtests: {
      title: 'The four core food tests',
      words: [
        ['Iodine test (starch)', 'no heat; orange-brown iodine turns blue-black if starch is present'],
        ['Benedict’s test (reducing sugar)', '80 °C water bath; blue turns green, yellow, orange or brick-red precipitate'],
        ['Semi-quantitative', 'ranks approximate concentration, such as green for low and brick-red for high sugar'],
        ['Biuret test (protein)', 'no heat; blue reagent turns purple or violet with peptide bonds'],
        ['Ethanol emulsion (lipids)', 'no heat; clear solution turns cloudy white emulsion in cold water']
      ],
      qs: [
        { q: 'What is the positive colour change when iodine solution is added to a food containing starch?', o: ['Blue to purple', 'Clear to cloudy white', 'Orange-brown to blue-black', 'Blue to brick-red precipitate'], a: 2, e: 'Orange-brown iodine slots into starch helices to form a blue-black complex — never say purple.' },
        { q: 'After heating with Benedict’s solution at 80 °C, sample X turns green while sample Y turns brick-red. What does this show?', o: ['Both contain reducing sugar, with a higher concentration in sample Y', 'Sample X has no reducing sugar and sample Y has protein', 'Sample X contains starch and sample Y contains lipid', 'Sample X has more reducing sugar than sample Y'], a: 0, e: 'Benedict’s runs blue → green → yellow → orange → brick-red; green still shows a low positive concentration.' }
      ]
    },
    experiments: {
      title: 'Sucrose, DCPIP & fair testing',
      words: [
        ['Non-reducing sugar (sucrose)', 'stays blue with Benedict’s until boiled with dilute HCl and neutralised (beyond 4BI1)'],
        ['Neutralisation step', 'add sodium hydrogencarbonate after acid hydrolysis because Benedict’s requires alkaline conditions'],
        ['DCPIP test (vitamin C)', 'no heat; vitamin C decolourises blue DCPIP dye to colourless (beyond 4BI1)'],
        ['DCPIP concentration rule', 'fewer drops needed to decolourise DCPIP means more concentrated vitamin C'],
        ['Positive and negative controls', 'known sample proves reagent works; distilled water checks for false positives']
      ],
      qs: [
        { q: 'Why must sodium hydrogencarbonate be added after boiling sucrose with dilute hydrochloric acid?', o: ['To cool the test tube rapidly before adding ethanol', 'To neutralise the acid because Benedict’s reagent needs alkaline conditions', 'To turn the blue DCPIP dye purple', 'To precipitate solid starch out of the mixture'], a: 1, e: 'Benedict’s test fails in acid, so the HCl used to hydrolyse sucrose must be neutralised first.' },
        { q: 'Fresh orange juice takes 8 drops to decolourise 2 cm³ of DCPIP, whereas stored juice takes 20 drops. What should you conclude?', o: ['Stored juice contains no vitamin C at all', 'Stored juice is more concentrated in vitamin C than fresh juice', 'Fresh juice gave a false negative because it was not heated', 'Both contain vitamin C, but fresh juice has a higher concentration'], a: 3, e: 'Both juices decolourised DCPIP, so both contain vitamin C; fewer drops means higher concentration.' }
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
