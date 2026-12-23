/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Solar Leaves & Foil Tan-Lines',
      words: [
        ['Plant respiration', 'occurs day and night continuously, never stopping in bright sunlight'],
        ['Chlorophyll', 'green pigment that absorbs light energy, never making energy'],
        ['Photosynthesis equation', '6CO₂ plus 6H₂O forms glucose and 6O₂, conserving all atoms'],
        ['Ethanol safety', 'heat ethanol in a hot water bath with all naked flames off'],
        ['Inverse-square law', 'doubling lamp distance reduces light intensity to one quarter']
      ],
      qs: [
        { q: 'When do green plant cells carry out respiration?', o: ['Only at night in complete darkness', 'Only during bright midday sunlight', 'Only when stomata are closed', 'Continuously day and night'], a: 3, e: 'Living plant cells respire day and night to release ATP; in bright light photosynthesis simply exceeds respiration.' },
        { q: 'Why must a Bunsen burner be switched OFF before placing a leaf in ethanol?', o: ['Ethanol freezes above 50 °C', 'Ethanol is highly flammable and its vapour can ignite over a flame', 'Flame light causes the leaf to make new starch', 'Bunsen heat breaks iodine into orange-brown vapour'], a: 1, e: 'Ethanol is flammable, so always heat it safely in a hot water bath with no naked flames.' }
      ]
    },
    equation: {
      title: 'Photosynthesis & fate of glucose',
      words: [
        ['Photosynthesis', 'endothermic reaction converting carbon dioxide and water into glucose and oxygen'],
        ['Balanced symbol equation', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, with light and chlorophyll conditions'],
        ['Chlorophyll wavelengths', 'absorbs red and blue light while reflecting green light'],
        ['Compensation point', 'dawn or dusk intensity where photosynthesis equals respiration with zero net gas exchange'],
        ['Starch storage', 'compact and insoluble, so storing it never alters cell water potential'],
        ['Glucose uses', 'respiration, starch, cellulose walls, phloem sucrose, seed oils, plus amino acids with nitrate']
      ],
      qs: [
        { q: 'Which statement correctly describes light energy and chlorophyll in the photosynthesis equation?', o: ['They are conditions written on the arrow, not reactants', 'They are the two chemical reactants on the left', 'They are waste products released through stomata', 'Chlorophyll absorbs green light and reflects red and blue'], a: 0, e: 'Light energy and chlorophyll are conditions for the reaction, written above and below the arrow.' },
        { q: 'Why do plants convert excess glucose into insoluble starch for storage in leaves?', o: ['Starch diffuses faster through phloem than sucrose', 'Starch contains nitrogen atoms needed for growth', 'Insoluble starch does not affect cell water potential or draw water in by osmosis', 'Glucose reflects red and blue wavelengths of light'], a: 2, e: 'Dissolved glucose would lower water potential and draw water in by osmosis; insoluble starch prevents this.' }
      ]
    },
    leaf: {
      title: 'Leaf structure & adaptations',
      words: [
        ['Waxy cuticle', 'transparent waterproof upper layer reducing evaporation while letting light enter'],
        ['Palisade mesophyll', 'tightly packed upper column cells stuffed with chloroplasts for maximum light capture'],
        ['Spongy mesophyll', 'irregular cells with large air spaces for rapid gas diffusion'],
        ['Guard cells and stomata', 'turgid guard cells bow apart to open pores; flaccid cells close them'],
        ['Vascular bundles', 'xylem brings water and minerals in; phloem carries sucrose away']
      ],
      qs: [
        { q: 'Which leaf layer contains the most chloroplasts and carries out most photosynthesis?', o: ['Upper epidermis', 'Palisade mesophyll', 'Spongy mesophyll', 'Waxy cuticle'], a: 1, e: 'Tightly packed vertical palisade mesophyll cells sit near the upper surface to absorb maximum light.' },
        { q: 'On a hot, dry afternoon, guard cells lose water by osmosis and become flaccid. What happens next?', o: ['Stomata open wider to let in extra carbon dioxide', 'The waxy cuticle dissolves into the spongy air spaces', 'Xylem starts carrying sucrose away from the leaf', 'Stomata close, reducing water loss as well as carbon dioxide entry'], a: 3, e: 'Flaccid guard cells collapse together to close the stoma, conserving water at the cost of less CO₂ uptake.' }
      ]
    },
    limiting: {
      title: 'Limiting factors & rate graphs',
      words: [
        ['Limiting factor', 'factor in shortest supply capping rate: light, carbon dioxide or temperature'],
        ['Light graph plateau', 'flat line showing carbon dioxide or temperature is now limiting rate'],
        ['Temperature graph shape', 'rises to 35 to 40 °C optimum, then falls sharply as enzymes denature'],
        ['Inverse-square law', 'light intensity is proportional to 1 divided by distance squared (beyond 4BI1)'],
        ['Gas syringe improvement', 'measures oxygen volume accurately because pondweed bubbles vary in size']
      ],
      qs: [
        { q: 'How does a photosynthesis rate-versus-temperature graph differ from a light-intensity graph?', o: ['The rate stays flat at zero until 40 °C', 'The rate plateaus indefinitely at high temperatures', 'The rate peaks at an optimum temperature then falls sharply as enzymes denature', 'The rate drops linearly as kinetic energy rises'], a: 2, e: 'Unlike light and CO₂ graphs that plateau, excessive heat denatures photosynthetic enzymes so rate drops sharply.' },
        { q: 'Pondweed produces 40 bubbles per minute at 10 cm from a lamp, with light limiting. What rate is predicted at 20 cm?', o: ['10 bubbles per minute', '20 bubbles per minute', '80 bubbles per minute', '5 bubbles per minute'], a: 0, e: 'Doubling distance quarters light intensity (1 ÷ 2² = one quarter), so 40 ÷ 4 = 10 bubbles per minute.' }
      ]
    },
    starch: {
      title: 'Starch test & controlled experiments',
      words: [
        ['Destarch', 'keep plant in darkness for 24 to 48 hours to use existing starch'],
        ['Boiling water step', 'kills the leaf and stops enzyme reactions before alcohol extraction'],
        ['Hot ethanol step', 'removes green chlorophyll in a water bath so iodine colour shows clearly'],
        ['Variegated leaf test', 'only green chlorophyll regions turn blue-black with iodine, proving chlorophyll is needed'],
        ['Sodium hydroxide test', 'absorbs carbon dioxide in a sealed flask so the leaf stays orange-brown']
      ],
      qs: [
        { q: 'Why must a potted plant be kept in darkness for 24 to 48 hours before starting a photosynthesis starch investigation?', o: ['To open all stomata wide permanently', 'To remove green chlorophyll before ethanol', 'To allow sodium hydroxide to evaporate', 'To destarch the leaves so any starch found was made during the test'], a: 3, e: 'Destarching uses up stored starch so a blue-black result proves photosynthesis occurred during the experiment.' },
        { q: 'A destarched variegated leaf (green and white patches) is placed in bright sunlight for 6 hours, then tested with iodine. What colours appear?', o: ['Whole leaf turns blue-black', 'Green regions turn blue-black; white regions stay orange-brown', 'White regions turn blue-black; green regions stay orange-brown', 'Whole leaf stays orange-brown'], a: 1, e: 'Only the green regions contain chlorophyll to photosynthesise and store starch, turning iodine blue-black.' }
      ]
    },
    minerals: {
      title: 'Mineral ions: nitrate & magnesium',
      words: [
        ['Mineral ion uptake', 'root hair cells absorb ions against the gradient by active transport using ATP'],
        ['Nitrate ions (NO₃⁻)', 'supply nitrogen to combine with glucose into amino acids and proteins'],
        ['Nitrate deficiency', 'causes stunted growth and yellowing of older leaves'],
        ['Magnesium ions (Mg²⁺)', 'central atom of chlorophyll molecules needed for green pigment synthesis'],
        ['Magnesium deficiency', 'causes yellow leaves (chlorosis) with less severely stunted height than nitrate lack']
      ],
      qs: [
        { q: 'How do plant root hair cells absorb nitrate and magnesium ions from dilute soil water?', o: ['By active transport using ATP from respiration', 'By osmosis through a partially permeable wall', 'By passive diffusion down a steep concentration gradient', 'Through open stomata on the root surface'], a: 0, e: 'Mineral ions are more concentrated inside root cells than in soil, requiring active transport powered by ATP.' },
        { q: 'A seedling grown in mineral culture has yellow leaves AND severely stunted growth. Which ion is missing and why?', o: ['Magnesium, because it builds cellulose cell walls', 'Calcium, because it absorbs red and blue light', 'Nitrate, because nitrogen is needed for amino acids and proteins for growth', 'Magnesium, because without it roots stop osmosis'], a: 2, e: 'Yellowing plus severely stunted growth indicates nitrate deficiency: without amino acids and proteins, new cells cannot grow.' }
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
