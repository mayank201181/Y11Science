/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Dead Straws & Sugar Couriers',
      words: [
        ['Xylem', 'dead lignified tubes carrying water and mineral ions upward only'],
        ['Phloem', 'living tissue carrying sucrose and amino acids both ways'],
        ['Root hair chloroplasts', 'absent underground; root hairs use mitochondrial ATP instead'],
        ['Wind effect', 'speeds up transpiration by sweeping moist air away from leaves'],
        ['Potometer volume rate', 'pi times radius squared times bubble distance divided by time']
      ],
      qs: [
        { q: 'Which substances are transported through living phloem tissue?', o: ['Glucose and oxygen downward only', 'Sucrose and amino acids in both directions', 'Water and mineral ions upward only', 'Starch grains and chlorophyll'], a: 1, e: 'Phloem carries sucrose and amino acids (never glucose) both up and down the plant.' },
        { q: 'Why must a leafy shoot be cut and connected to a potometer underwater rather than in mid-air?', o: ['To wash away waxy cuticle from the stem', 'To dissolve sucrose into the xylem vessels', 'To cool stomata shut before measuring', 'To prevent air bubbles entering xylem and causing airlocks'], a: 3, e: 'Cutting in air draws air bubbles into the xylem, breaking the continuous water column.' }
      ]
    },
    vessels: {
      title: 'Xylem, phloem & vascular layout',
      words: [
        ['Lignin', 'waterproof polymer strengthening dead xylem walls against suction collapse'],
        ['Translocation', 'movement of sucrose and amino acids in phloem, source to sink, using ATP (word is beyond 4BI1)'],
        ['Sieve tubes and companion cells', 'living phloem tubes with sieve plates; companion cells supply ATP'],
        ['Root and stem layout', 'root has central xylem star; stem ring has xylem inner, phloem outer'],
        ['Leaf vein layout', 'in each vein, xylem is on the upper side and phloem on the lower side'],
        ['Ring-barking', 'removes outer phloem, leaving inner xylem intact so roots starve of sugar']
      ],
      qs: [
        { q: 'In a dicotyledonous stem cross-section, how are xylem and phloem arranged inside each vascular bundle?', o: ['Xylem on the inner side and phloem on the outer side', 'Phloem in a central star with xylem between its arms', 'Phloem on the inner side and xylem on the outer side', 'Xylem on top and phloem on the left'], a: 0, e: 'Dicot stems have bundles in an outer ring with xylem inside (near pith) and phloem outside.' },
        { q: 'When a ring of bark and phloem is stripped around a tree trunk, why do the leaves stay green for weeks while tissue above the cut swells?', o: ['Phloem still pumps water up while xylem is blocked', 'Xylem turns into living sieve tubes above the cut', 'Intact inner xylem still supplies water to leaves, while downward sucrose builds up above the cut', 'Leaves begin absorbing water directly from rain through the bark'], a: 2, e: 'Ring-barking cuts outer phloem but leaves inner xylem working, so water reaches leaves while sucrose accumulates above the cut.' }
      ]
    },
    roots: {
      title: 'Root hair uptake: osmosis & ATP',
      words: [
        ['Root hair adaptations', 'long extension increases surface area; thin walls and no cuticle speed absorption'],
        ['Root water uptake', 'water enters by osmosis from higher soil water potential to lower sap potential'],
        ['Casparian strip', 'waterproof suberin band in endodermis forcing water through living cells (beyond 4BI1)'],
        ['Root active transport', 'membrane carrier proteins pump mineral ions uphill using mitochondrial ATP'],
        ['Waterlogged soil', 'lacks oxygen, reducing aerobic respiration and ATP so active ion uptake slows greatly']
      ],
      qs: [
        { q: 'Why do root hair cells contain many mitochondria but zero chloroplasts?', o: ['Mitochondria perform photosynthesis in dark soil', 'Chloroplasts block water moving by osmosis', 'Mitochondria produce lignin for the root hair wall', 'Underground roots get no light, and mitochondria release ATP for active transport of ions'], a: 3, e: 'No light reaches underground soil, while mitochondria supply ATP for active mineral ion uptake.' },
        { q: 'After adding too much fertiliser to dry soil, a potted plant suddenly wilts. What happened at its roots?', o: ['Fertiliser coated the stomata with a thick waxy layer', 'Soil water potential fell below root cell sap, so water left roots by osmosis', 'Active transport pumped water molecules out of the xylem', 'The Casparian strip dissolved into the soil'], a: 1, e: 'Concentrated solutes lower soil water potential below cell sap, drawing water out of roots by osmosis (plasmolysis).' }
      ]
    },
    transpiration: {
      title: 'Transpiration stream & stomata',
      words: [
        ['Transpiration', 'loss of water vapour from aerial parts, mainly stomata, by evaporation and diffusion'],
        ['Transpiration stream', 'continuous upward water flow from soil through roots and xylem to leaves'],
        ['Cohesion and adhesion', 'water molecules stick together by hydrogen bonds and grip xylem walls'],
        ['Stomatal opening', 'in light, guard cells absorb ions (K⁺, beyond 4BI1), gain water by osmosis and turn turgid'],
        ['Wilting', 'drooping when transpiration exceeds water uptake, making cells flaccid and closing stomata']
      ],
      qs: [
        { q: 'Which property of water enables evaporation from leaves to pull an unbroken column up a 30-metre tree?', o: ['Active pumping by dead xylem walls', 'High solubility of sucrose in xylem', 'Cohesion between water molecules due to hydrogen bonds', 'Peristalsis in the stem cortex'], a: 2, e: 'Cohesion (hydrogen bonds between water molecules) transmits tension continuously down the xylem column.' },
        { q: 'In bright light, how do guard cells cause a stomatal pore to open?', o: ['They actively absorb potassium ions, water enters by osmosis, and turgid cells bow outward', 'They pump water molecules directly out of the pore using ATP', 'They lose potassium ions and shrink flat to pull the pore wide', 'Water evaporates from the waxy cuticle, stretching the epidermis'], a: 0, e: 'Active uptake of K⁺ lowers water potential inside guard cells, so water enters by osmosis and turgid cells bow apart. (Naming K⁺ is beyond 4BI1.)' }
      ]
    },
    factors: {
      title: 'Four factors & desert xerophytes',
      words: [
        ['HWLT factors', 'lower humidity, faster wind, brighter light and higher temperature all raise transpiration'],
        ['Temperature effect', 'higher kinetic energy speeds evaporation, steepening the water vapour concentration gradient'],
        ['Humidity effect', 'sole inverse factor: humid air shrinks the concentration gradient, slowing diffusion'],
        ['Wind effect', 'sweeps away the humid boundary layer outside stomata, restoring a steep gradient'],
        ['Xerophyte adaptations', 'thick cuticle, sunken stomata, leaf hairs and spines reduce water loss (beyond 4BI1)']
      ],
      qs: [
        { q: 'Which single environmental change DECREASES the rate of transpiration?', o: ['Increasing temperature', 'Increasing air humidity', 'Increasing wind speed', 'Increasing light intensity'], a: 1, e: 'High humidity reduces the water vapour concentration gradient between the leaf air spaces and outside air.' },
        { q: 'How do sunken stomata in pits and leaf hairs help desert xerophytes conserve water?', o: ['They stop xylem cohesion from pulling water upward', 'They prevent sunlight from reaching the palisade layer', 'They pump water vapour back into the spongy mesophyll', 'They trap a humid microclimate around stomata, shrinking the concentration gradient'], a: 3, e: 'Trapped humid air right outside sunken stomata reduces the water vapour concentration gradient and slows diffusion. (Xerophytes are beyond 4BI1.)' }
      ]
    },
    potometer: {
      title: 'Potometer setup & uptake maths',
      words: [
        ['Potometer', 'measures rate of water uptake by a shoot as an estimate of transpiration'],
        ['Why only an estimate', 'about 1% of absorbed water is used in photosynthesis and cell turgor'],
        ['Airtight setup', 'cut shoot underwater and seal joints with petroleum jelly to prevent air leaks'],
        ['Bubble speed', 'distance moved by the air bubble divided by time taken'],
        ['Volume uptake rate', 'pi times radius squared times distance, then divided by time']
      ],
      qs: [
        { q: 'Why does a potometer only provide an estimate of transpiration rate rather than measuring water loss directly?', o: ['It measures water uptake, and a small fraction is used for photosynthesis and turgor', 'It measures sucrose translocation in the phloem instead of xylem', 'Air bubbles dissolve all water vapour before it reaches leaves', 'Petroleum jelly blocks all stomata on the shoot'], a: 0, e: 'A potometer measures water uptake, roughly 1% of which stays in the plant for photosynthesis and maintaining turgor.' },
        { q: 'In a capillary tube of radius 0.5 mm, a potometer bubble moves 20 mm in 5 min (still air) and 50 mm in 5 min (fan breeze). What is the breeze speed and factor increase?', o: ['4 mm per min; 2.0 times faster', '25 mm per min; 5.0 times faster', '10 mm per min; 2.5 times faster', '0.1 mm per min; 0.4 times faster'], a: 2, e: 'Still air = 20 ÷ 5 = 4 mm per min; breeze = 50 ÷ 5 = 10 mm per min; 10 ÷ 4 = 2.5 times faster.' }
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
