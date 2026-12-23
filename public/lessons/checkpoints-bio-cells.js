/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'No Nucleus, No Entry',
      words: [
        ['Selectively permeable', 'membrane controls which substances enter and leave the cell'],
        ['Aerobic respiration', 'mitochondria release energy as ATP, never make energy'],
        ['Prokaryotes', 'bacterial cells with no membrane-bound nucleus'],
        ['Cell wall polymers', 'plants use cellulose, bacteria use murein, fungi use chitin']
      ],
      qs: [
        { q: 'Which statement about mitochondria is scientifically accurate for the Edexcel mark scheme?', o: ['They make energy for the cell', 'They release energy as ATP by aerobic respiration', 'They store cellulose for cell support', 'They carry out photosynthesis in animal cells'], a: 1, e: 'Mitochondria release energy as ATP by aerobic respiration — never say they make energy.' },
        { q: 'A student measures a cell image in millimetres and divides by actual size in micrometres without converting. By what factor is the magnification wrong?', o: ['10', '100', '1,000', '10,000'], a: 2, e: '1 mm equals 1,000 µm, so skipping the conversion makes the answer 1,000 times too small.' }
      ]
    },
    organelles: {
      title: 'Animal, plant & bacterial cells',
      words: [
        ['Eukaryote', 'cell with a true membrane-bound nucleus, like animals and plants'],
        ['Cristae', 'folds of the inner membrane of a mitochondrion: more surface for enzymes (beyond 4BI1)'],
        ['Ribosome', 'non-membrane organelle carrying out protein synthesis by translating mRNA'],
        ['C-C-V plant structures', 'cellulose cell wall, chloroplasts and permanent sap vacuole'],
        ['Plasmid', 'small ring of extra bacterial DNA often carrying antibiotic-resistance genes'],
        ['Murein', 'peptidoglycan polymer forming the bacterial cell wall, not cellulose']
      ],
      qs: [
        { q: 'Which three structures are found in ALL animal, plant and bacterial cells?', o: ['Cell membrane, cytoplasm and ribosomes', 'Nucleus, cytoplasm and cell membrane', 'Cell wall, cytoplasm and mitochondria', 'Nucleus, plasmids and ribosomes'], a: 0, e: 'Bacteria lack a nucleus and mitochondria, while animal cells lack a cell wall; all three share membrane, cytoplasm and ribosomes.' },
        { q: 'Why can certain antibiotics kill bacteria without damaging human cells?', o: ['Human cells have thick cellulose walls that block drugs', 'Bacteria have nuclei that break down antibiotics', 'Human cells lack ribosomes and cell membranes', 'Antibiotics target bacterial murein walls or smaller 70S ribosomes'], a: 3, e: 'Human cells have no cell wall and use 80S ribosomes, whereas bacteria have murein walls and 70S ribosomes. (70S and 80S are beyond 4BI1.)' }
      ]
    },
    specialised: {
      title: 'Specialised cells & stem cells',
      words: [
        ['Red blood cell', 'biconcave disc with no nucleus for extra haemoglobin and oxygen diffusion'],
        ['Xylem vessel', 'dead hollow tube strengthened with waterproof lignin for upward water flow'],
        ['Root hair cell', 'long extension increases surface area for water and mineral absorption'],
        ['Stem cell', 'unspecialised cell that divides by mitosis and differentiates into specialised cells'],
        ['Differentiation', 'switching specific genes on and off to develop specialised features'],
        ['Meristem', 'plant region at root and shoot tips keeping dividing stem cells']
      ],
      qs: [
        { q: 'Which adaptation of a sperm cell releases enzymes to digest the egg jelly coat?', o: ['Flagellum', 'Acrosome', 'Myelin sheath', 'Cellulose wall'], a: 1, e: 'The pointed acrosome at the tip of the sperm head holds enzymes to penetrate the zona pellucida.' },
        { q: 'Why is an underground root hair cell adapted with zero chloroplasts?', o: ['Chloroplasts would block water entering by osmosis', 'Root hair cells are dead hollow tubes like xylem', 'No light reaches underground soil, so photosynthesis cannot occur there', 'Root cells use murein instead of chlorophyll'], a: 2, e: 'Photosynthesis requires light; underground root hair cells receive no light so they do not have chloroplasts.' }
      ]
    },
    organisation: {
      title: 'Organisation & variety of life',
      words: [
        ['Tissue vs organ', 'tissue is similar cells; organ has two or more different tissues'],
        ['MRS C GREN', 'eight life processes including Control (homeostasis) and Excretion of metabolic waste'],
        ['Saprotrophic nutrition', 'fungi secrete extracellular enzymes onto dead matter and absorb soluble products'],
        ['Protoctists', 'mostly single-celled eukaryotes such as Amoeba, Chlorella and malaria-causing Plasmodium'],
        ['Virus', 'non-living particle with protein capsid around DNA or RNA hijacking host cells']
      ],
      qs: [
        { q: 'Which organism is a fungus with chitin walls that feeds saprotrophically and stores glycogen?', o: ['Chlorella', 'Pneumococcus', 'Plasmodium', 'Mucor'], a: 3, e: 'Mucor bread mould is a fungus with chitin walls, hyphae, glycogen storage and saprotrophic nutrition.' },
        { q: 'Why is a green leaf classified as an organ rather than a tissue?', o: ['It contains two or more different tissues working together', 'It is made of only one type of photosynthetic cell', 'It carries out all eight MRS C GREN processes independently', 'It is smaller than an organelle'], a: 0, e: 'A leaf combines epidermis, mesophyll, xylem and phloem tissues working together, which defines an organ.' }
      ]
    },
    magnification: {
      title: 'Magnification, units & resolution',
      words: [
        ['Micrometre and nanometre', '1 mm equals 1,000 µm, and 1 µm equals 1,000 nm'],
        ['Magnification formula', 'M equals I divided by A, with matching units first'],
        ['Total magnification', 'eyepiece lens magnification multiplied by objective lens magnification'],
        ['Resolution', 'smallest distance between two points still seen as separate (beyond 4BI1)'],
        ['Electron microscope', 'uses shorter wavelengths for higher resolution, revealing 25 nm ribosomes']
      ],
      qs: [
        { q: 'A light microscope has a ×10 eyepiece lens and a ×40 objective lens. What is the total magnification?', o: ['×50', '×400', '×4,000', '×4'], a: 1, e: 'Total magnification = eyepiece × objective = 10 × 40 = ×400.' },
        { q: 'A cell drawing is 45 mm wide at a magnification of ×750. What is the actual cell width in µm?', o: ['0.06 µm', '6 µm', '60 µm', '600 µm'], a: 2, e: 'Convert 45 mm to 45,000 µm, then divide 45,000 ÷ 750 = 60 µm.' }
      ]
    },
    microscope: {
      title: 'Using a light microscope safely',
      words: [
        ['Stain', 'iodine or methylene blue added for contrast so organelles appear'],
        ['Coverslip angle', 'lowered gently at an angle to avoid trapping air bubbles'],
        ['Lowest-power objective', '×4 lens used first for the widest field of view'],
        ['Fine focus knob', 'only focusing knob used once switched to high power'],
        ['Biological drawing', 'sharp pencil, unbroken lines, no shading, magnification and ruled labels']
      ],
      qs: [
        { q: 'Why do you lower a coverslip gently at an angle using a mounted needle?', o: ['To avoid trapping air bubbles under the glass', 'To increase total magnification', 'To stain the cell wall blue', 'To crush the specimen into a single layer'], a: 0, e: 'Lowering at an angle pushes air out smoothly so bubbles do not obscure the specimen.' },
        { q: 'A student centres an onion cell under the ×4 objective, switches to ×40, and needs to sharpen the image safely. What should they do?', o: ['Turn the coarse focus knob while looking down the eyepiece', 'Remove the coverslip to let more light through', 'Switch back to ×4 and add methylene blue', 'Use only the fine focus knob'], a: 3, e: 'On high power, working distance is tiny; use only the fine focus knob so you never crack the slide.' }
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
