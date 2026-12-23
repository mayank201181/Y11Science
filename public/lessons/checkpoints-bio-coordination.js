/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Electricity Never Jumps the Gap',
      words: [
        ['Synapse', 'tiny gap between neurones crossed by diffusing chemical neurotransmitters, never electricity'],
        ['Myelinated axon speed', 'up to 120 metres per second versus 1 metre per second unmyelinated'],
        ['Suspensory ligaments', 'non-muscular cables that slacken or tighten, never contracting'],
        ['Insulin vs glucagon', 'insulin stores glucose as glycogen; glucagon raises blood glucose'],
        ['ADH and auxin', 'pituitary ADH targets kidney collecting ducts; auxin elongates shaded shoot cells']
      ],
      qs: [
        { q: 'How is a nerve signal transmitted across the tiny gap (synapse) between two neurones?', o: ['An electrical spark jumps directly across the gap', 'Chemical neurotransmitters diffuse across the gap', 'Blood carries hormones across the gap', 'Myelin sheath stretches across the gap'], a: 1, e: 'Impulses travel electrically along neurones, but chemical neurotransmitters diffuse across synapses.' },
        { q: 'Which statement about eye focusing and body temperature control is scientifically CORRECT?', o: ['Suspensory ligaments contract to flatten the lens', 'Capillaries physically move closer to the skin surface when hot', 'Sunlight destroys auxin on the lit side of a shoot', 'Suspensory ligaments never contract, and arterioles widen during vasodilation'], a: 3, e: 'Ligaments are non-muscular cables (they slacken or tighten), and arterioles widen without moving.' }
      ]
    },
    nerves: {
      title: 'Nervous system, reflex arc & synapses',
      words: [
        ['Central nervous system (CNS)', 'brain and spinal cord coordinating responses via peripheral nerves'],
        ['Three neurone types', 'sensory (receptor to CNS), relay (inside CNS) and motor (CNS to effector)'],
        ['Myelin sheath', 'insulating layer enabling saltatory conduction up to 120 metres per second'],
        ['Reflex arc (S-R-S-R-M-E-R)', 'stimulus, receptor, sensory, relay (spinal cord), motor, effector, response'],
        ['One-way synapse', 'vesicles release neurotransmitters pre-synaptically to bind post-synaptic receptors only']
      ],
      qs: [
        { q: 'What is the exact sequence of neurones in a spinal reflex arc from receptor to effector?', o: ['Sensory neurone → relay neurone → motor neurone', 'Motor neurone → relay neurone → sensory neurone', 'Relay neurone → sensory neurone → motor neurone', 'Sensory neurone → motor neurone → relay neurone'], a: 0, e: 'S-R-S-R-M-E-R: stimulus → receptor → sensory → relay (spinal cord) → motor → effector → response.' },
        { q: 'A painkiller prevents neurotransmitter vesicles fusing with the pre-synaptic membrane. What is the direct result?', o: ['Electrical impulses jump faster across the synaptic cleft', 'Impulses reverse direction and travel back to skin receptors', 'No neurotransmitter diffuses across, so no impulse is triggered in the next neurone', 'The myelin sheath dissolves along the sensory axon'], a: 2, e: 'Without neurotransmitter release and diffusion to post-synaptic receptors, no new impulse fires to the brain.' }
      ]
    },
    eye: {
      title: 'The eye, iris reflex & accommodation',
      words: [
        ['Cornea and lens', 'cornea does most refraction (~70%); flexible lens fine-tunes focus onto retina'],
        ['Rods, cones and fovea', 'rods sense dim light; cones sense colour, packed at sharpest fovea'],
        ['Blind spot', 'where optic nerve leaves the retina, containing zero receptor cells'],
        ['Pupil reflex', 'bright light: circular contract, radial relax, pupil constricts; dim light reverses'],
        ['Accommodation (near, C-C-S-L)', 'ciliary muscles contract, suspensory ligaments slacken, lens becomes fatter and more convex']
      ],
      qs: [
        { q: 'In bright light, how do the antagonistic muscles of the iris respond to protect the retina?', o: ['Radial muscles contract and circular muscles relax, dilating the pupil', 'Both circular and radial muscles contract together, constricting the pupil', 'Ciliary muscles relax and suspensory ligaments pull the pupil shut', 'Circular muscles contract and radial muscles relax, constricting the pupil'], a: 3, e: 'Antagonistic pairs pull in opposition: circular contraction with radial relaxation narrows the pupil in bright light.' },
        { q: 'You look up from reading a book to focus on a distant airplane. What happens to your ciliary muscles, suspensory ligaments and lens?', o: ['Ciliary contract, ligaments slacken, lens becomes fatter', 'Ciliary relax, ligaments pulled taut, lens becomes thinner and flatter', 'Ciliary relax, ligaments contract, lens becomes fatter', 'Ciliary contract, ligaments pulled taut, lens stays unchanged'], a: 1, e: 'Distant objects need less refraction: ciliary muscles relax, pulling suspensory ligaments taut to flatten the lens.' }
      ]
    },
    hormones: {
      title: 'Hormones, adrenaline & blood glucose',
      words: [
        ['Nervous vs hormonal', 'nervous is fast electrical and targeted; hormonal is slower chemical in blood, longer-lasting'],
        ['Adrenaline', 'from adrenal glands for fight or flight: faster heart, breathing and raised glucose'],
        ['Negative feedback', 'corrective response opposes the initial change to restore the normal set point'],
        ['Insulin', 'pancreatic hormone lowering blood glucose by storing glucose as glycogen in liver'],
        ['Glucagon', 'pancreatic hormone that raises blood glucose by breaking down liver glycogen (beyond 4BI1)'],
        ['Type 1 vs Type 2 diabetes', 'Type 1 lacks insulin (needs injections); Type 2 cells resist insulin (beyond 4BI1)']
      ],
      qs: [
        { q: 'Which statement accurately distinguishes glycogen from glucagon (beyond 4BI1)?', o: ['Both are hormones made by the liver to destroy excess glucose', 'Glycogen is a hormone raising glucose; glucagon is a storage carbohydrate', 'Glycogen is a storage carbohydrate in liver and muscles; glucagon is a pancreatic hormone', 'Glycogen is injected for Type 1 diabetes; glucagon digests protein'], a: 2, e: 'Glucagon (hormone released when glucose is gone) makes the liver convert stored glycogen back into glucose.' },
        { q: 'Beyond 4BI1: why must a patient with Type 1 diabetes inject insulin rather than swallow insulin tablets?', o: ['Insulin is a protein hormone that digestive proteases in the gut would break down', 'Insulin cannot cross capillary walls from the small intestine', 'Stomach acid converts insulin directly into glucagon', 'Tablets only work on insulin-resistant Type 2 muscle cells'], a: 0, e: 'Proteases like pepsin and trypsin would digest swallowed protein hormones before they could enter blood intact.' }
      ]
    },
    homeostasis: {
      title: 'Thermoregulation, nephron & ADH',
      words: [
        ['Thermoregulation (37 °C)', 'hypothalamus keeps core near enzyme optimum via vasodilation, sweating, vasoconstriction and shivering'],
        ['Vasodilation', 'skin arterioles widen so more blood flows near surface to radiate heat'],
        ['Ultrafiltration', 'high pressure in the glomerulus forces small molecules into Bowman’s capsule; proteins stay in the blood'],
        ['Selective reabsorption (PCT)', 'proximal convoluted tubule actively reabsorbs 100% of glucose back into blood'],
        ['ADH osmoregulation', 'pituitary releases more ADH when dehydrated, raising collecting duct permeability for osmosis']
      ],
      qs: [
        { q: 'In a healthy kidney nephron, where is 100% of filtered glucose reabsorbed into the blood, and by what process?', o: ['Collecting duct by passive osmosis', 'Proximal convoluted tubule (PCT) by active transport', 'Bowman’s capsule by ultrafiltration', 'Ureter by simple diffusion'], a: 1, e: 'All glucose filtered into Bowman’s capsule is reclaimed by active transport in the PCT.' },
        { q: 'After running in hot weather without drinking water, how does negative feedback adjust urine production?', o: ['Kidneys secrete less ADH, making collecting ducts less permeable for dilute urine', 'Pituitary releases less ADH, blocking glucose reabsorption in the PCT', 'Hypothalamus widens skin capillaries to remove urea through sweat only', 'Pituitary releases more ADH, making collecting ducts more permeable so more water is reabsorbed by osmosis'], a: 3, e: 'More pituitary ADH increases collecting duct permeability, reabsorbing more water by osmosis to produce a small volume of concentrated urine.' }
      ]
    },
    tropisms: {
      title: 'Plant tropisms, auxin & commercial uses',
      words: [
        ['Phototropism and gravitropism', 'shoots grow towards light and upward; roots grow downward with gravity'],
        ['Auxin in shoots', 'made at shoot tip; migrates to shaded side, promoting cell elongation'],
        ['Auxin in horizontal roots', 'collects on lower side and inhibits elongation, bending the root downward'],
        ['Mica and agar proofs', 'impermeable mica stops bending; off-centre auxin agar bends tipless shoots in dark'],
        ['Commercial synthetic auxins', 'rooting powder clones cuttings; 2,4-D kills broad-leaved weeds only (beyond 4BI1)']
      ],
      qs: [
        { q: 'When light shines on one side of a plant shoot, why does the shoot bend towards the light?', o: ['Auxin migrates to the shaded side and promotes faster cell elongation there', 'Light destroys auxin on the lit side so cells shrink', 'Auxin causes rapid mitosis only on the lit side', 'Gravity pulls water out of cells on the shaded side'], a: 0, e: 'Auxin accumulates on the shaded side (never destroyed by light) and promotes cell elongation, bending the shoot towards light.' },
        { q: 'A germinating seedling is laid horizontally in complete darkness. Why does its root curve downward while its shoot curves upward?', o: ['Auxin collects on the upper side of shoots and lower side of roots', 'Auxin stimulates cell elongation equally in both roots and shoots', 'Gravity pulls auxin to the lower side of both, promoting elongation in shoots but inhibiting it in roots', 'Roots are positively phototropic in the dark'], a: 2, e: 'High lower-side auxin promotes shoot elongation (bends up) but inhibits root elongation so upper cells lengthen more (bends down).' }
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
