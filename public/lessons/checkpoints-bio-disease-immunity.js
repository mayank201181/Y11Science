/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'No Antibiotics for Your Flu',
      words: [
        ['Antigen', 'unique foreign marker molecule on a pathogen surface'],
        ['Antibody', 'Y-shaped protein secreted by lymphocytes matching one specific antigen'],
        ['Antibiotic', 'drug killing or stopping bacteria inside the body, never viruses'],
        ['Why penicillin fails on flu', 'influenza is a virus lacking cell walls and ribosomes']
      ],
      qs: [
        { q: 'Which statement correctly separates antigen, antibody and antibiotic?', o: ['Antibodies are drugs; antigens are lymphocyte proteins; antibiotics are markers', 'Antigens kill viruses; antibodies are cell walls; antibiotics are memory cells', 'Antigens are pathogen markers; antibodies are lymphocyte proteins; antibiotics kill bacteria', 'All three are identical proteins released by phagocytes'], a: 2, e: 'Antigens sit on pathogens, antibodies are proteins made by lymphocytes, and antibiotics are bacterial drugs.' },
        { q: 'Why can leftover penicillin never cure a patient’s influenza infection?', o: ['Influenza is a non-cellular virus with no bacterial cell wall or ribosomes to target', 'Penicillin only works on fungal skin infections like ringworm', 'Influenza viruses quickly digest penicillin with lysozyme', 'Penicillin destroys human red blood cells instead of viruses'], a: 0, e: 'Penicillin disrupts bacterial cell walls; non-cellular viruses lack walls and replicate inside host cells.' }
      ]
    },
    pathogens: {
      title: 'Pathogens, transmission & control',
      words: [
        ['Pathogen', 'disease-causing organism or agent: bacterium, virus, fungus or protoctist'],
        ['Transmissible disease', 'communicable illness that spreads directly or indirectly from host to host'],
        ['Vector vs pathogen', 'Anopheles mosquito is the vector carrying malaria pathogen Plasmodium (a protoctist)'],
        ['Direct vs indirect spread', 'contact, droplets and sex are direct; food, water, fomites and vectors indirect'],
        ['Breaking transmission', 'handwashing, sewage treatment, chlorination, thorough cooking, pasteurisation and bed nets']
      ],
      qs: [
        { q: 'In malaria transmission, which organism is the pathogen and which group does it belong to?', o: ['Anopheles mosquito, a bacterium', 'Anopheles mosquito, a protoctist', 'Plasmodium, a non-cellular virus', 'Plasmodium, a single-celled protoctist'], a: 3, e: 'Plasmodium (a protoctist) is the malaria pathogen; the Anopheles mosquito is the vector.' },
        { q: 'Which public-health measure specifically interrupts indirect faecal–oral transmission of cholera?', o: ['Taking antibiotics before drinking contaminated water', 'Sewage treatment, water filtration and chlorination of drinking water', 'Spraying indoor walls against Anopheles mosquitoes', 'Wearing a plaster over broken skin'], a: 1, e: 'Cholera spreads via sewage-contaminated water; sewage treatment, filtration and chlorination break that chain.' }
      ]
    },
    barriers: {
      title: 'Body’s non-specific defences',
      words: [
        ['Non-specific defences', 'physical and chemical barriers that work the same way whichever pathogen arrives'],
        ['Skin and sebum', 'tough keratinised physical barrier plus slightly acidic sebum inhibiting microbes'],
        ['Lysozyme', 'antibacterial enzyme in tears, saliva and nasal secretions digesting bacterial walls'],
        ['Mucociliary escalator', 'goblet-cell mucus traps pathogens; beating cilia sweep mucus upward to be swallowed'],
        ['Stomach hydrochloric acid', 'pH 1 to 2 denatures pathogen proteins, killing swallowed microbes'],
        ['Blood clotting cascade', 'platelets trigger soluble fibrinogen to insoluble fibrin mesh forming a protective scab']
      ],
      qs: [
        { q: 'In the human trachea, what are the distinct roles of goblet cells and ciliated epithelial cells?', o: ['Goblet cells secrete sticky mucus that traps pathogens; cilia beat upward to sweep mucus out', 'Cilia secrete sticky mucus; goblet cells engulf bacteria by phagocytosis', 'Goblet cells make hydrochloric acid; cilia produce antibodies', 'Both cell types pump fibrinogen across the airway wall'], a: 0, e: 'Mucus traps particles and pathogens, while beating cilia sweep the mucus up to the throat to be swallowed.' },
        { q: 'Why does the blood clotting cascade normally convert soluble fibrinogen into insoluble fibrin only at a cut?', o: ['Fibrinogen only dissolves in tears and stomach acid', 'Red blood cells block fibrinogen everywhere except skin', 'Clotting factors are released locally by platelets and damaged tissue at the wound site', 'Fibrin only forms when exposed to lysozyme'], a: 2, e: 'Localised release of clotting factors from damaged tissue and platelets seals wounds without clotting intact vessels.' }
      ]
    },
    immune: {
      title: 'Phagocytes, lymphocytes & antibodies',
      words: [
        ['Phagocytosis', 'phagocytes non-specifically engulf pathogens into a phagosome and digest them with lysosomes'],
        ['Complementary binding', 'antibody binding site matches one specific antigen shape like lock and key'],
        ['Clonal expansion', 'matching B-lymphocyte divides rapidly into antibody-secreting plasma cells and memory cells'],
        ['Antibody actions', 'agglutinate (clump) pathogens, neutralise toxins and flag targets for phagocytosis'],
        ['Helper T-cells and HIV', 'HIV destroys helper T-lymphocytes, crippling immunity so other infections can turn fatal (AIDS); T-cells are beyond 4BI1']
      ],
      qs: [
        { q: 'How do phagocytes destroy invading bacteria during phagocytosis?', o: ['By secreting Y-shaped antibodies that turn bacteria into fibrin', 'By engulfing them into a phagosome where lysosomes digest them with enzymes', 'By pumping hydrochloric acid across the capillary wall', 'By releasing penicillin from their nucleus'], a: 1, e: 'Phagocytes act non-specifically: they engulf pathogens into a phagosome and lysosomes digest them with enzymes.' },
        { q: 'Why must influenza vaccines often be updated every year?', o: ['Antibodies only survive for two hours in human plasma', 'Influenza bacteria rapidly develop thicker murein cell walls', 'Phagocytes forget how to engulf viruses after six months', 'Influenza viruses mutate so surface antigens change shape and old antibodies no longer fit'], a: 3, e: 'Changed antigen shapes no longer fit existing complementary antibodies or memory cell receptors.' }
      ]
    },
    vaccines: {
      title: 'Immunity, vaccination & graphs',
      words: [
        ['Active immunity', 'own lymphocytes make antibodies and memory cells; slower start, long-lasting protection'],
        ['Passive immunity', 'ready-made donor antibodies give immediate short-lived protection with no memory cells (beyond 4BI1)'],
        ['Vaccination', 'weakened, killed or fragmented antigens stimulate artificial active immunity without disease'],
        ['Secondary immune response', 'memory cells trigger shorter lag, steeper rise, higher peak and longer persistence'],
        ['Herd immunity', 'high immune fraction breaks transmission chains, protecting newborns and immunocompromised people (beyond 4BI1)']
      ],
      qs: [
        { q: 'Which type of immunity is provided by a vaccine containing killed (inactivated) pathogens?', o: ['Natural passive immunity', 'Artificial passive immunity', 'Artificial active immunity', 'Natural active immunity'], a: 2, e: 'Even inactivated vaccines display antigens so YOUR lymphocytes make antibodies and memory cells — artificial active immunity.' },
        { q: 'On an antibody-concentration graph, how does the secondary response compare with the primary response, and why?', o: ['Shorter lag, steeper rise and much higher peak because long-lived memory cells divide rapidly', 'Longer lag and lower peak because leftover antibodies block B-cells', 'Identical lag and height because antibodies are donated passively', 'Immediate zero lag with no memory cells formed'], a: 0, e: 'Persistent memory cells recognise the antigen immediately and rapidly produce huge antibody concentrations before symptoms develop.' }
      ]
    },
    antibiotics: {
      title: 'Antibiotics, resistance & aseptic lab',
      words: [
        ['Penicillin', 'discovered by Fleming from Penicillium mould; disrupts bacterial cell walls'],
        ['Antibiotic resistance', 'natural selection: random mutation, antibiotic selection pressure, resistant survivors reproduce'],
        ['MRSA', 'methicillin-resistant Staphylococcus aureus superbug spread in hospitals; resistance spreads via plasmids'],
        ['Finishing the full course', 'kills hardier partly-resistant bacteria so they cannot multiply into resistant strains'],
        ['Aseptic technique', 'sterilise agar, flame loops, tape lids loosely and incubate at 25 °C or below']
      ],
      qs: [
        { q: 'In school microbiology practicals, why are Petri dishes taped loosely (not sealed airtight) and incubated at 25 °C or lower?', o: ['To freeze agar solid and kill all harmless bacteria', 'To stop harmful anaerobic pathogens and human body-temperature pathogens from growing', 'To allow penicillin mould to blow into the dish', 'Because bacterial enzymes denature above 25 °C'], a: 1, e: 'Loose taping keeps oxygen present (blocking harmful anaerobes), and ≤25 °C avoids favouring 37 °C human pathogens.' },
        { q: 'A patient feels better on Day 3 of a 10-day antibiotic course and stops taking the pills. Why does this increase the risk of antibiotic resistance?', o: ['The patient’s own lymphocytes become immune to the pills', 'Stopping early causes remaining bacteria to choose helpful mutations', 'Viruses immediately convert into MRSA bacteria on Day 4', 'Hardier partly-resistant bacteria survive and multiply without being killed off'], a: 3, e: 'Weakest bacteria die first; stopping early lets hardier partly-resistant survivors reproduce and dominate.' }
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
