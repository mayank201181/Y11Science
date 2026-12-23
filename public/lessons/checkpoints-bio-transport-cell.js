/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Shrivelled Fries & The ATP Escalator',
      words: [
        ['Diffusion', 'net movement of particles from higher to lower concentration, by random motion'],
        ['Osmosis', 'net movement of water molecules from higher to lower water potential through a partially permeable membrane'],
        ['Water potential', 'highest at 0 kPa in pure water; solutes make it lower'],
        ['Active transport', 'uphill transport using ATP released by respiration, never making energy']
      ],
      qs: [
        { q: 'Which substance moves across a partially permeable membrane during osmosis?', o: ['Glucose molecules only', 'Mineral ions only', 'Salt and water together', 'Water molecules only'], a: 3, e: 'Osmosis applies exclusively to the net movement of water molecules.' },
        { q: 'Why does sprinkling salt onto fresh potato fries cause water to leave the cells?', o: ['Dissolved salt lowers the external water potential below the cell sap', 'Salt pulls water molecules out by magnetic attraction', 'Salt forces active transport to pump water downhill', 'Salt raises the external water potential above 0 kPa'], a: 0, e: 'Solutes lower water potential; water then leaves by osmosis from higher to lower water potential.' }
      ]
    },
    diffusion: {
      title: 'Diffusion & its four factors',
      words: [
        ['Concentration gradient', 'difference in concentration between two regions driving passive net diffusion'],
        ['Equilibrium', 'concentrations match so net movement stops while random motion continues'],
        ['Kinetic energy', 'particle motion energy increased by temperature, speeding random diffusion'],
        ['Four diffusion factors', 'steeper gradient, higher temperature, larger surface area, shorter diffusion distance']
      ],
      qs: [
        { q: 'What happens to particles once diffusion reaches equilibrium?', o: ['All particles stop moving completely', 'Particles move only from low to high concentration', 'Net movement stops, but random motion continues equally both ways', 'ATP is required to keep particles moving'], a: 2, e: 'At equilibrium, equal numbers cross in each direction so net flow is zero while random motion continues.' },
        { q: 'A drop of blue dye spreads faster in water at 60 °C than at 20 °C. Why?', o: ['Particles have more kinetic energy and move faster randomly', 'Water potential rises above 0 kPa at 60 °C', 'Carrier proteins open wider in hot water', 'The diffusion distance shrinks as water heats up'], a: 0, e: 'Higher temperature gives particles greater kinetic energy, accelerating random spread down the gradient.' }
      ]
    },
    osmosis: {
      title: 'Osmosis & water potential',
      words: [
        ['Partially permeable membrane', 'membrane with tiny pores letting water pass while blocking large solutes'],
        ['Water potential (Ψ)', 'tendency of water to move; highest in pure water (kPa values are beyond 4BI1)'],
        ['Visking tubing', 'dialysis tubing modelling a partially permeable membrane in osmosis experiments'],
        ['Root hair osmosis', 'soil water has higher water potential than cell sap, so water enters']
      ],
      qs: [
        { q: 'Which value represents the HIGHER water potential?', o: ['−800 kPa', '−400 kPa', '−1,200 kPa', '−950 kPa'], a: 1, e: 'Water potential is at most 0 kPa; −400 kPa is less negative, so it is higher than −800 kPa.' },
        { q: 'A sealed Visking tubing bag holding starch and glucose sits in pure water. After 30 minutes, what do tests on the outside water show?', o: ['Blue-black with iodine and blue with Benedict’s', 'Blue-black with iodine and brick-red with Benedict’s', 'Orange-brown with iodine and blue with Benedict’s', 'Orange-brown with iodine and brick-red with Benedict’s'], a: 3, e: 'Small glucose diffuses out (Benedict’s brick-red), while large starch stays trapped inside (iodine stays orange-brown).' }
      ]
    },
    cells: {
      title: 'Osmosis in plant & animal cells',
      words: [
        ['Hypotonic / hypertonic', 'more dilute with higher water potential versus more concentrated with lower'],
        ['Turgid', 'plant cell swollen with water pressing firmly against its cellulose wall'],
        ['Plasmolysis', 'water leaves a plant cell and its membrane pulls away from the wall'],
        ['Haemolysis', 'red blood cell swells and bursts in a hypotonic solution'],
        ['Crenation', 'animal cell loses water and wrinkles in a hypertonic solution'],
        ['Isotonic saline (0.9% sodium chloride)', 'matches blood plasma water potential so intravenous drips cause no net osmosis']
      ],
      qs: [
        { q: 'What happens to a red blood cell placed in pure distilled water?', o: ['It becomes turgid and firm', 'It undergoes plasmolysis', 'It swells and bursts by haemolysis', 'It shrinks and wrinkles by crenation'], a: 2, e: 'Animal cells lack a rigid cell wall, so water entering by osmosis causes red blood cells to burst (haemolysis).' },
        { q: 'Why does a limp celery stick become crisp again after soaking in pure water?', o: ['Water enters cells by osmosis, restoring turgor pressure against cell walls', 'Salt diffuses into the vacuole to stiffen the cell membrane', 'Active transport pumps cellulose into the stem', 'Water leaves the cells, causing reversible crenation'], a: 0, e: 'Pure water has a higher water potential, so water enters by osmosis and cells become turgid.' }
      ]
    },
    active: {
      title: 'Active transport & the 3-lane clash',
      words: [
        ['Active transport', 'moves substances against a concentration gradient using ATP and carrier proteins'],
        ['Carrier protein', 'membrane pump that binds cargo and changes shape using ATP'],
        ['Respiratory inhibitor', 'blocks respiration, so less ATP: active transport slows or stops while diffusion continues'],
        ['Root hair active uptake', 'pumps nitrate and potassium ions uphill from dilute soil water'],
        ['Gut and kidney glucose', 'actively absorbed against the gradient so healthy urine contains zero glucose']
      ],
      qs: [
        { q: 'Which two features are required for active transport across a cell membrane?', o: ['Water potential gradient and cell wall', 'High temperature and partially permeable pores', 'Chloroplasts and kinetic energy only', 'Carrier proteins and ATP from respiration'], a: 3, e: 'Active transport pumps solutes against their gradient using membrane carrier proteins powered by ATP from respiration.' },
        { q: 'When cyanide is added to root hair cells, nitrate uptake from dilute soil stops completely. What does this prove?', o: ['Nitrate enters only by osmosis through Visking pores', 'Nitrate uptake relies on active transport powered by respiration', 'Cyanide destroys the cellulose cell wall', 'Nitrate concentration is higher in soil than inside root cells'], a: 1, e: 'Cyanide inhibits respiration and cuts off ATP, stopping active transport while passive diffusion would continue.' }
      ]
    },
    practicals: {
      title: 'Potato core graph & SA:V ratio',
      words: [
        ['Percentage change in mass', 'final minus initial, divided by initial, times 100, keeping the sign'],
        ['Isotonic point', 'sucrose concentration giving 0% mass change, matching potato water potential'],
        ['Cube SA:V ratio', '6 times side squared divided by side cubed, giving 6 divided by side'],
        ['Agar cube diffusion', 'smaller cube clears faster due to higher SA:V and shorter distance'],
        ['Exchange surfaces', 'alveoli, villi, gill lamellae and root hairs overcome low SA:V']
      ],
      qs: [
        { q: 'On a potato osmosis graph, what does the sucrose concentration where percentage mass change equals 0% indicate?', o: ['The cells have burst by haemolysis', 'The temperature has reached 60 °C', 'No net osmosis because solution and potato water potentials are equal', 'Active transport has stopped working'], a: 2, e: 'Zero percentage change marks the isotonic point where external and internal water potentials match.' },
        { q: 'A 4.0 g potato cylinder loses mass and weighs 3.4 g after soaking in concentrated sucrose. What is the percentage change in mass?', o: ['−17.6%', '−15.0%', '+15.0%', '−0.6%'], a: 1, e: '(3.4 − 4.0) ÷ 4.0 × 100 = −0.6 ÷ 4.0 × 100 = −15.0%; always divide by initial mass.' }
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
