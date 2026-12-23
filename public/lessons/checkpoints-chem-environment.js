/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold Syringes & Hot Air',
      words: [
        ['Clean dry air', 'air with water vapour removed: 78% N₂, 21% O₂, 1% Ar, 0.04% CO₂'],
        ['Water purity', 'proved by sharp 0 °C melting point and 100 °C boiling point'],
        ['Oxides of nitrogen (NOₓ)', 'formed when air N₂ and O₂ react at high engine temperatures'],
        ['Greenhouse effect', 'greenhouse gases absorb and re-radiate outgoing long-wave infrared radiation']
      ],
      qs: [
        { q: 'Which two gases make up about 99% of clean dry air?', o: ['Oxygen and carbon dioxide', 'Nitrogen and oxygen', 'Nitrogen and argon', 'Oxygen and hydrogen'], a: 1, e: 'Clean dry air is about 78% nitrogen and 21% oxygen.' },
        { q: 'Rohan claims CO₂ causes global warming by melting a hole in the ozone layer. What is wrong?', o: ['CO₂ absorbs outgoing infrared radiation; ozone depletion is separate', 'CO₂ only damages the ozone layer in summer', 'Global warming is caused by nitrogen impurities in petrol', 'Ozone depletion is caused by water vapour'], a: 0, e: 'Greenhouse gases trap outgoing long-wave infrared; ozone depletion is a separate UV issue.' }
      ]
    },
    water: {
      title: 'Water tests, purity & domestic treatment',
      words: [
        ['Anhydrous CuSO₄', 'white powder without water that turns blue when water is added'],
        ['Cobalt(II) chloride paper', 'dry blue indicator paper that turns pink in the presence of water (beyond 4CH1)'],
        ['Purity test', 'pure water melts at exactly 0 °C and boils at exactly 100 °C'],
        ['Filtration', 'passing water through sand and gravel removes suspended solids, not bacteria'],
        ['Chlorination', 'adding a controlled chlorine dose kills harmful bacteria to make potable water (beyond 4CH1)']
      ],
      qs: [
        { q: 'What colour change occurs when water is added to dry cobalt(II) chloride paper?', o: ['White to blue', 'Pink to blue', 'Blue to pink', 'Blue to white'], a: 2, e: 'Dry cobalt(II) chloride paper is blue and turns pink with water. (Extra: 4CH1 uses anhydrous CuSO₄.)' },
        { q: 'A clear liquid turns anhydrous CuSO₄ blue and boils at 102 °C at 1 atm. What can you conclude?', o: ['It is chemically pure water', 'It contains water but has dissolved impurities', 'It contains no water at all', 'Filtering it will lower the boiling point to 100 °C'], a: 1, e: 'Blue CuSO₄ confirms water is present; boiling above 100 °C proves dissolved solutes are present.' }
      ]
    },
    air: {
      title: 'Clean dry air & the 21% oxygen practical',
      words: [
        ['Clean dry air recipe', 'about 78% N₂, 21% O₂, 1% argon and 0.04% CO₂ by volume'],
        ['Nitrogen triple bond', 'strong N≡N bond makes N₂ unreactive at room temperature'],
        ['Copper-syringe practical', 'heated excess copper removes only oxygen: 2Cu + O₂ → 2CuO'],
        ['Cool before reading', 'hot gas expands, so reading early gives a smaller apparent % O₂'],
        ['CO₂ fire extinguishers', 'CO₂ is denser than air and non-flammable, smothering oxygen (beyond 4CH1)']
      ],
      qs: [
        { q: 'Approximately what percentage of clean dry air is carbon dioxide?', o: ['4%', '0.4%', '0.04%', '1%'], a: 2, e: 'Carbon dioxide makes up about 0.04% of clean dry air.' },
        { q: '250 cm³ of clean dry air is passed over excess heated copper and cooled. What volume remains?', o: ['52.5 cm³', '197.5 cm³', '210 cm³', '79 cm³'], a: 1, e: '21% of 250 cm³ is 52.5 cm³ O₂ removed, leaving 250 − 52.5 = 197.5 cm³.' }
      ]
    },
    pollutants: {
      title: 'Combustion, air pollutants & acid rain',
      words: [
        ['Incomplete combustion', 'burning with limited oxygen makes toxic CO, soot, and less energy'],
        ['Carbon monoxide (CO)', 'binds strongly to haemoglobin forming carboxyhaemoglobin, reducing blood oxygen transport'],
        ['Sulfur dioxide (SO₂)', 'from sulfur impurities in fossil fuels; causes acid rain and lung damage'],
        ['Oxides of nitrogen (NOₓ)', 'air N₂ and O₂ react in hot engines; causes acid rain and smog'],
        ['Catalytic converter', 'Pt/Rh catalyst converts toxic exhaust gases: 2CO + 2NO → 2CO₂ + N₂ (beyond 4CH1)'],
        ['Acid rain', 'rain below pH 5.6; forms H₂SO₄ or HNO₃, killing fish and dissolving limestone']
      ],
      qs: [
        { q: 'Which balanced equation occurs inside a car catalytic converter?', o: ['N₂ + O₂ → 2NO', '2CO + 2NO → 2CO₂ + N₂', 'S + O₂ → SO₂', 'CaO + SO₂ → CaSO₃'], a: 1, e: 'Catalytic converters convert toxic CO and NO into less harmful CO₂ and N₂. (Beyond 4CH1.)' },
        { q: 'A city bans petrol and diesel cars but keeps coal-fired power stations. Which acid-rain gas stays high?', o: ['Carbon monoxide', 'Oxides of nitrogen', 'Sulfur dioxide', 'Argon'], a: 2, e: 'Coal contains sulfur impurities, which still burn to form SO₂ and sulfuric acid rain.' }
      ]
    },
    greenhouse: {
      title: 'Greenhouse effect, carbon cycle & climate',
      words: [
        ['Greenhouse gases', 'CO₂ and CH₄ absorb and re-radiate outgoing long-wavelength infrared radiation'],
        ['Natural greenhouse effect', 'keeps Earth habitable at +15 °C instead of −18 °C'],
        ['Deforestation', 'adds CO₂ when trees burn and removes photosynthesis carbon sinks'],
        ['Carbon cycle', 'photosynthesis and oceans remove CO₂; respiration, combustion and decomposition add it (4BI1, not 4CH1)'],
        ['Carbon capture and storage', 'trapping CO₂ from power stations and storing it underground']
      ],
      qs: [
        { q: 'Which type of radiation emitted by Earth is absorbed by CO₂ and CH₄?', o: ['Short-wavelength ultraviolet', 'Long-wavelength infrared', 'Visible sunlight', 'Radio waves'], a: 1, e: 'Warm Earth emits long-wavelength infrared radiation, which greenhouse gases absorb and re-radiate.' },
        { q: 'Why are N₂ and O₂ NOT greenhouse gases even though they make up 99% of air?', o: ['They are noble gases', 'They escape into space too quickly', 'Their molecules lack infrared-absorbing bond vibrations', 'They only exist near the ocean surface'], a: 2, e: 'Symmetrical N₂ and O₂ molecules do not absorb infrared radiation; CO₂ and CH₄ do.' }
      ]
    },
    eutrophrust: {
      title: 'Eutrophication & rusting prevention',
      words: [
        ['Leaching', 'rainwater dissolving and washing excess nitrates and phosphates into waterways'],
        ['Eutrophication', 'algal blooms block light, plants die, and decomposing bacteria deplete dissolved oxygen (4BI1, not 4CH1)'],
        ['Rusting', 'oxidation of iron needing both water and oxygen to form hydrated iron(III) oxide'],
        ['Barrier methods', 'paint, oil, plastic or tin block water and oxygen but fail if scratched'],
        ['Sacrificial protection', 'a more reactive metal like zinc or magnesium corrodes instead of iron'],
        ['Galvanising', 'coating steel with zinc gives both barrier and sacrificial protection']
      ],
      qs: [
        { q: 'In eutrophication, what is the immediate cause of fish dying?', o: ['Direct poisoning by nitrate ions', 'Depletion of dissolved oxygen by aerobic decomposing bacteria', 'Acidification from chlorine gas', 'Excess sunlight heating the pond'], a: 1, e: 'Aerobic bacteria decomposing dead plants consume dissolved oxygen, so fish suffocate. (4BI1, not 4CH1.)' },
        { q: 'Why does galvanised steel stay rust-free even when scratched, unlike tin-plated steel?', o: ['Zinc is more reactive than iron, so it sacrifices itself', 'Zinc is less reactive than iron', 'Tin dissolves in oil', 'Zinc turns into stainless steel when wet'], a: 0, e: 'Zinc is more reactive than iron and oxidises in preference to it; tin is less reactive.' }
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
