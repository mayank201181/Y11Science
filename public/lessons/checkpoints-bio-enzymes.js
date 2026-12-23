/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'The Dead Enzyme Crime',
      words: [
        ['Biological catalyst', 'protein enzyme that speeds up reactions without being used up'],
        ['Denatured', 'heat permanently changes an enzyme’s active-site shape; enzymes are never killed'],
        ['Complementary shape', 'substrate fits the active site like a key, never the same shape'],
        ['Reversible cold effect', 'freezing slows collisions reversibly and never denatures enzymes'],
        ['Rate and time', 'rate is proportional to 1 divided by time; shorter time means faster']
      ],
      qs: [
        { q: 'Why is it scientifically wrong to say boiling water "kills" an enzyme?', o: ['Enzymes work fastest at 100 °C', 'Enzymes are used up before reaching 60 °C', 'Enzymes are non-living protein molecules that denature instead of dying', 'Boiling only freezes the active site reversibly'], a: 2, e: 'Enzymes are proteins, not living organisms; high heat denatures them by permanently changing active-site shape.' },
        { q: 'An enzyme solution is frozen at −10 °C overnight and then warmed back to 37 °C. What happens to its activity?', o: ['Activity recovers because cold slows collisions reversibly without denaturing the enzyme', 'Activity stays zero because freezing permanently breaks active-site bonds', 'Activity doubles permanently because the active site becomes larger', 'The enzyme becomes a substrate for amylase'], a: 0, e: 'Low temperatures do not break bonds in the active site; warming restores kinetic energy and activity.' }
      ]
    },
    lockkey: {
      title: 'Catalysts & the lock-and-key model',
      words: [
        ['Activation energy', 'minimum energy barrier to react; enzymes lower it without supplying energy (4CH1, not 4BI1)'],
        ['Active site', 'precise 3-D pocket on an enzyme complementary to its specific substrate'],
        ['Enzyme–substrate complex', 'temporary binding of substrate to active site before products are released'],
        ['Specificity', 'each enzyme catalyses one reaction because only a complementary substrate fits'],
        ['Catalase reaction', 'breaks hydrogen peroxide into water and oxygen while staying unchanged']
      ],
      qs: [
        { q: 'How do enzymes speed up metabolic reactions inside living cells?', o: ['By supplying heat energy to substrate molecules', 'By lowering the activation energy needed for the reaction', 'By becoming permanently bonded to the product', 'By raising the pH of the cytoplasm'], a: 1, e: 'Enzymes lower activation energy by orienting or straining bonds and are released unchanged.' },
        { q: 'Using the lock-and-key model, why can amylase digest starch into maltose but cannot digest protein?', o: ['Amylase chooses starch because protein has nitrogen', 'Protein is too small to enter the cytoplasm', 'Amylase is used up after digesting starch', 'Protein does not have a complementary shape to amylase’s active site'], a: 3, e: 'Only starch has a complementary shape to amylase’s 3-D active site, so protein cannot form an enzyme–substrate complex.' }
      ]
    },
    temperature: {
      title: 'Temperature, kinetic energy & denaturation',
      words: [
        ['Below optimum', 'higher temperature increases kinetic energy, giving more frequent successful collisions'],
        ['Optimum temperature', 'temperature giving maximum rate, around 37 °C for most human enzymes'],
        ['Thermal denaturation', 'heat breaks hydrogen and ionic bonds, permanently changing active-site shape'],
        ['Thermophilic bacteria', 'heat-loving bacteria whose enzymes have optimum temperatures of about 50 to 80 °C'],
        ['Q₁₀ value', 'rate at T plus 10 °C divided by rate at T, usually about 2 (beyond 4BI1)']
      ],
      qs: [
        { q: 'What causes the sharp fall in enzyme activity above the optimum temperature?', o: ['Hydrogen and ionic bonds break, permanently changing the active-site shape', 'Substrate molecules lose all kinetic energy and freeze', 'The enzyme is consumed by excess collisions', 'Water evaporates and lowers substrate concentration'], a: 0, e: 'Excessive heat breaks bonds maintaining the 3-D shape, so the active site denatures irreversibly.' },
        { q: 'An enzyme below its optimum has Q₁₀ = 2 and a rate of 6 units at 20 °C. What is its predicted rate at 40 °C?', o: ['12 units', '18 units', '24 units', '36 units'], a: 2, e: 'Two 10 °C rises double the rate twice: 6 × 2 = 12 at 30 °C, then 12 × 2 = 24 units at 40 °C.' }
      ]
    },
    phsat: {
      title: 'pH curves & substrate saturation',
      words: [
        ['Optimum pH', 'pH giving maximum activity; pepsin peaks at 2, amylase 7, trypsin 8'],
        ['pH denaturation', 'acid H⁺ or alkali OH⁻ ions alter side-chain charges and warp active sites'],
        ['Substrate plateau', 'rate rises, then levels off once all active sites are full; it does not fall (beyond 4BI1)'],
        ['Saturation', 'every active site is occupied so enzyme concentration becomes the limiting factor']
      ],
      qs: [
        { q: 'Which option correctly matches human digestive enzymes to their optimum pH values?', o: ['Pepsin pH 8, amylase pH 2, trypsin pH 7', 'Pepsin pH 2, amylase pH 7, trypsin pH 8', 'Pepsin pH 7, amylase pH 8, trypsin pH 2', 'All three enzymes peak at pH 7'], a: 1, e: 'Stomach pepsin works best in gastric acid (pH 2), salivary amylase at pH 7, and intestinal trypsin at pH 8.' },
        { q: 'Adding more hydrogen peroxide to a fixed amount of catalase eventually stops increasing the reaction rate. Why?', o: ['Excess substrate denatures catalase permanently', 'The pH drops to 2 and warps the active site', 'All catalase molecules have been used up', 'All active sites are saturated, so enzyme concentration is now limiting'], a: 3, e: 'Substrate concentration never denatures an enzyme; on the plateau all active sites are busy (saturated).' }
      ]
    },
    practical: {
      title: 'Practicals: iodine tile & catalase rate',
      words: [
        ['Spotting tile endpoint', 'iodine stays orange-brown once amylase has digested all starch to maltose'],
        ['Buffer and water bath', 'buffer fixes constant pH while water bath controls exact temperature'],
        ['Inverse time rate', 'rate is proportional to 1 divided by time; shortest time means optimum'],
        ['Catalase mean rate', 'oxygen volume collected divided by time taken, in cubic centimetres per second'],
        ['Substrate depletion', 'oxygen-volume graph flattens when hydrogen peroxide runs out, not from denaturation']
      ],
      qs: [
        { q: 'In the amylase practical, what does it mean when a drop of mixture leaves iodine solution orange-brown?', o: ['All starch has been digested into maltose', 'Amylase has been denatured by iodine', 'Starch concentration has reached its maximum', 'The pH buffer has turned acidic'], a: 0, e: 'Iodine detects starch, not amylase; staying orange-brown shows no starch remains.' },
        { q: 'Catalase releases 36 cm³ of oxygen in 30 s. What is the mean rate of reaction?', o: ['0.83 cm³ per s', '6.0 cm³ per s', '1.2 cm³ per s', '1,080 cm³ per s'], a: 2, e: 'Mean rate = volume ÷ time = 36 ÷ 30 = 1.2 cm³ per s.' }
      ]
    },
    uses: {
      title: 'Enzymes at home & in industry',
      words: [
        ['Biological washing powder', 'proteases and lipases remove stains at 30 to 40 °C, saving energy'],
        ['Pectinase', 'digests fruit cell-wall pectin for higher yield and clearer fruit juice'],
        ['Lactase', 'splits lactose into glucose and galactose to produce lactose-free milk'],
        ['Isomerase', 'converts glucose into sweeter fructose so less sugar is needed'],
        ['Immobilised enzymes', 'fixed onto alginate beads so enzymes are reused and product stays pure']
      ],
      qs: [
        { q: 'Which enzyme converts glucose into sweeter fructose for diet foods?', o: ['Pectinase', 'Lactase', 'Catalase', 'Isomerase'], a: 3, e: 'Isomerase turns glucose into much sweeter fructose so smaller quantities sweeten diet foods.' },
        { q: 'Why does a biological washing powder fail to remove a dried egg stain in a 90 °C boil wash?', o: ['Egg stains only dissolve in lipases, not proteases', 'High heat denatures the protease enzymes so their active sites change shape', 'Water freezes the detergent enzymes at 90 °C', 'Biological powders require strongly acidic pH 2 to work'], a: 1, e: 'Very hot washes denature the proteases and lipases; biological powders work best at cool 30–40 °C washes.' }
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
