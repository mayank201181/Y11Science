/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Pen-Line Forensics',
      words: [
        ['Pure substance', 'one element or one compound with nothing else mixed in; melts and boils at fixed temperatures'],
        ['Pencil baseline', 'insoluble graphite line that will not dissolve and run in chromatography solvent'],
        ['Acid-guarded halide test', 'acidify with dilute nitric acid before silver nitrate, never hydrochloric acid'],
        ['Damp litmus paper', 'moistened indicator paper needed so chlorine or ammonia gas dissolves and reacts']
      ],
      qs: [
        { q: 'Why did Rohan ruin his paper chromatogram in the cold open?', o: ['He drew the baseline in pencil graphite', 'He drew the baseline in blue ballpoint pen and submerged it under the solvent', 'He used too little water in the condenser', 'He measured Rf without units'], a: 1, e: 'Ballpoint ink dissolves in the solvent and runs, and submerging the baseline washes spots into the solvent.' },
        { q: 'Rohan acidified every unknown jar with HCl before adding silver nitrate and got white precipitates in all of them. Why?', o: ['HCl neutralises all metal ions to white solids', 'HCl introduces chloride ions that react with AgNO₃ to give false-positive white AgCl', 'Silver nitrate only reacts with hot hydrochloric acid', 'HCl bleaches yellow precipitates white'], a: 1, e: 'Hydrochloric acid adds Cl⁻ ions, producing a false-positive white precipitate of silver chloride.' }
      ]
    },
    purity: {
      title: 'Purity & separation techniques',
      words: [
        ['Sharp melting point', 'a pure solid melts at one fixed temperature; impurities lower and broaden it'],
        ['Boiling point elevation', 'dissolved impurities raise the boiling point of a pure liquid'],
        ['Residue and filtrate', 'insoluble solid trapped on filter paper is residue; liquid passing through is filtrate'],
        ['Crystallisation', 'partly evaporate solvent then cool slowly to grow large pure crystals'],
        ['Simple distillation', 'separates solvent from dissolved solid or liquids with boiling points over 25 °C apart'],
        ['Fractional distillation', 'separates miscible liquids with close boiling points using a glass-bead fractionating column']
      ],
      qs: [
        { q: 'What are the solid trapped on filter paper and the liquid passing through called?', o: ['Distillate and solute', 'Residue and filtrate', 'Filtrate and residue', 'Precipitate and solvent front'], a: 1, e: 'The insoluble solid trapped on the filter paper is the residue; the liquid passing through is the filtrate.' },
        { q: 'Pure aspirin melts at 135 °C. Sample B melts over 128–134 °C. What does this show, and how should ethanol (78 °C) be separated from water (100 °C)?', o: ['Sample B is pure; use simple distillation', 'Sample B is impure; use fractional distillation', 'Sample B is impure; use filtration', 'Sample B is pure; use crystallisation'], a: 1, e: 'Impurities depress and broaden the melting range, and close-boiling miscible liquids require fractional distillation.' }
      ]
    },
    chromato: {
      title: 'Paper chromatography & Rf values',
      words: [
        ['Stationary phase', 'chromatography cellulose paper that holds substances back by attraction'],
        ['Mobile phase', 'solvent rising by capillary action that carries dissolved substances upward'],
        ['Solvent level rule', 'start solvent below the pencil baseline so sample spots do not wash off'],
        ['Rf value', 'distance moved by spot divided by distance moved by solvent front, no units'],
        ['Locating agent', 'ninhydrin spray or ultraviolet lamp used to reveal colourless spots like amino acids (beyond 4CH1)']
      ],
      qs: [
        { q: 'On a paper chromatogram, how many spots does a single pure substance produce?', o: ['Zero spots', 'One single spot', 'Always two spots', 'A continuous smear to the top'], a: 1, e: 'A pure substance contains only one component and produces one single spot; mixtures give multiple spots.' },
        { q: 'The solvent front moves 9.0 cm from the pencil baseline and Spot A moves 3.6 cm. What is the Rf value of Spot A?', o: ['0.40', '0.80', '2.50', '0.40 cm'], a: 0, e: 'Rf = 3.6 ÷ 9.0 = 0.40, and Rf is a dimensionless ratio with no units.' }
      ]
    },
    cations: {
      title: 'Flame tests & NaOH cation precipitates',
      words: [
        ['Wire cleaning', 'dip platinum or nichrome wire in concentrated HCl to remove trace yellow sodium'],
        ['Flame test colours', 'Li⁺ red, Na⁺ yellow, K⁺ lilac, Ca²⁺ orange-red, and Cu²⁺ blue-green'],
        ['Precipitate', 'an insoluble solid formed when two aqueous solutions are mixed together'],
        ['NaOH coloured precipitates', 'Cu²⁺ gives blue, Fe²⁺ gives green, and Fe³⁺ gives red-brown hydroxide precipitates'],
        ['Ammonium test', 'warm with aqueous sodium hydroxide to release ammonia turning damp red litmus blue'],
        ['Amphoteric hydroxide', 'Al(OH)₃ and Zn(OH)₂ dissolve in excess NaOH; only Zn²⁺ dissolves in excess ammonia (beyond 4CH1)']
      ],
      qs: [
        { q: 'Which flame test colour confirms potassium ions (K⁺), and which precipitate colour confirms Fe³⁺ with NaOH(aq)?', o: ['Yellow flame and green precipitate', 'Lilac flame and red-brown precipitate', 'Blue-green flame and blue precipitate', 'Orange-red flame and white precipitate'], a: 1, e: 'K⁺ produces a lilac flame, and Fe³⁺ forms a red-brown precipitate of Fe(OH)₃ with NaOH(aq).' },
        { q: 'An unknown solution gives a white precipitate with NaOH(aq) that dissolves in excess NaOH, and also dissolves in excess NH₃(aq). Which cation is present?', o: ['Ca²⁺', 'Al³⁺', 'Zn²⁺', 'Cu²⁺'], a: 2, e: 'Both Al³⁺ and Zn²⁺ dissolve in excess NaOH, but only Zn²⁺ also dissolves in excess aqueous ammonia. (Beyond 4CH1.)' }
      ]
    },
    anions: {
      title: 'Anion tests & the acid-guard rule',
      words: [
        ['Carbonate test', 'dilute acid causes effervescence of carbon dioxide gas that turns limewater milky'],
        ['Acidifying first', 'dilute acid destroys interfering carbonate or sulfite ions to prevent false-positive white precipitates'],
        ['Sulfate test', 'acidify with dilute HCl then add barium chloride for white barium sulfate precipitate'],
        ['Halide tests', 'acidify with dilute HNO₃ then add AgNO₃: Cl⁻ white, Br⁻ cream, I⁻ yellow'],
        ['Nitrate test', 'warm with aqueous sodium hydroxide and aluminium powder to release alkaline ammonia gas (beyond 4CH1)']
      ],
      qs: [
        { q: 'Which reagents confirm sulfate ions (SO₄²⁻) in solution?', o: ['Dilute sulfuric acid followed by barium chloride', 'Dilute hydrochloric acid followed by barium chloride solution', 'Dilute nitric acid followed by silver nitrate solution', 'Warm sodium hydroxide with aluminium powder'], a: 1, e: 'Acidify with dilute HCl (never H₂SO₄) to remove interferents, then add BaCl₂(aq) for white BaSO₄ precipitate.' },
        { q: 'A solution is acidified with dilute nitric acid and silver nitrate is added, forming a cream precipitate. Which anion is present?', o: ['Chloride (Cl⁻)', 'Bromide (Br⁻)', 'Iodide (I⁻)', 'Carbonate (CO₃²⁻)'], a: 1, e: 'Silver halides follow Milk-Cream-Butter: white AgCl (Cl⁻), cream AgBr (Br⁻), and yellow AgI (I⁻).' }
      ]
    },
    gases: {
      title: 'Gas tests & instrumental analysis',
      words: [
        ['Hydrogen test', 'a lit burning splint held at the tube mouth gives a squeaky pop'],
        ['Oxygen test', 'a glowing splint held in the gas relights'],
        ['Carbon dioxide test', 'bubbling the gas through limewater turns it milky with white calcium carbonate'],
        ['Chlorine test', 'turns damp blue litmus paper red and then bleaches it white'],
        ['Ammonia test', 'turns damp red litmus paper blue because ammonia is an alkaline gas'],
        ['Instrumental analysis', 'electronic methods like mass spectrometry: more sensitive, more accurate, faster, tiny sample (beyond 4CH1)']
      ],
      qs: [
        { q: 'Which pair of test and positive observation correctly identifies oxygen gas (O₂)?', o: ['Lit splint gives a squeaky pop', 'Glowing splint relights', 'Damp blue litmus paper bleaches white', 'Limewater turns milky'], a: 1, e: 'Oxygen sustains combustion and relights a glowing splint; hydrogen pops with a lit splint.' },
        { q: 'Why do forensic laboratories often prefer mass spectrometry or atomic emission spectroscopy over test-tube tests?', o: ['The machines are cheap and need no trained operators', 'They are more sensitive, more accurate, faster, and need only a tiny sample', 'They work without electricity or calibration', 'They turn damp litmus paper blue automatically'], a: 1, e: 'Instrumental methods detect trace amounts electronically with higher accuracy and speed from tiny samples. (Beyond 4CH1.)' }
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
