/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Bile Is Not an Enzyme',
      words: [
        ['Bile', 'made in liver, stored in gall bladder; emulsifies fats and neutralises acid'],
        ['Dietary fibre', 'plant cellulose undigested by humans; adds bulk rather than supplying glucose'],
        ['Ileum villi', 'tiny finger-like projections giving about 30 square metres for rapid nutrient absorption'],
        ['Egestion vs excretion', 'egestion expels undigested faeces; excretion removes metabolic wastes like urea']
      ],
      qs: [
        { q: 'Where is bile produced, and where is it stored before entering the duodenum?', o: ['Produced in the gall bladder, stored in the pancreas', 'Produced in the stomach, stored in the liver', 'Produced in the liver, stored in the gall bladder', 'Produced in the ileum, stored in the colon'], a: 2, e: 'The liver produces bile continuously, and the gall bladder stores and concentrates it.' },
        { q: 'Why is calling bile a "fat-digesting enzyme" marked wrong in Edexcel Biology?', o: ['Bile chemically digests proteins into amino acids instead', 'Bile contains no enzymes; it physically emulsifies fat droplets and neutralises acid', 'Bile breaks ester bonds only inside the stomach', 'Bile turns starch directly into glucose'], a: 1, e: 'Bile is not an enzyme — its salts physically emulsify large fat globules into tiny droplets for lipase.' }
      ]
    },
    diet: {
      title: 'Balanced diet, deficiencies & energy',
      words: [
        ['Seven nutrient classes', 'carbohydrates, fats, proteins, vitamins, minerals, dietary fibre and water in right proportions'],
        ['Vitamin C and scurvy', 'needed for collagen; lack causes bleeding gums and slow wound healing'],
        ['Vitamin D and rickets', 'aids calcium absorption for bones; lack causes soft, deformed bones'],
        ['Iron and anaemia', 'builds haemoglobin for oxygen transport; lack causes tiredness and breathlessness'],
        ['Basal metabolic rate (BMR)', 'energy used at rest; total energy need rises with growth, muscle mass, activity, cold and pregnancy'],
        ['Malnutrition', 'any unbalanced diet: undernutrition (kwashiorkor, marasmus: names beyond 4BI1) or overnutrition (obesity, heart disease)']
      ],
      qs: [
        { q: 'Which deficiency disease is caused by a lack of vitamin D and poor calcium absorption?', o: ['Scurvy', 'Anaemia', 'Kwashiorkor', 'Rickets'], a: 3, e: 'Vitamin D enables calcium absorption for bone mineralisation; deficiency causes soft, deformed bones (rickets).' },
        { q: 'Why does a patient with severe iron deficiency feel constantly tired and breathless?', o: ['Less haemoglobin is made, so less oxygen reaches cells for aerobic respiration', 'They cannot make collagen to hold muscle cells together', 'Their gut loses peristalsis without cellulose bulk', 'They cannot absorb calcium into their bones'], a: 0, e: 'Iron forms part of haemoglobin in red blood cells; iron deficiency causes anaemia and reduces oxygen delivery for respiration.' }
      ]
    },
    canal: {
      title: 'Alimentary canal, peristalsis & pH',
      words: [
        ['Alimentary canal order', 'mouth, oesophagus, stomach, duodenum, ileum, colon, rectum and anus'],
        ['Accessory organs', 'liver, gall bladder and pancreas send secretions in; food never enters them'],
        ['Peristalsis', 'waves of circular and longitudinal gut muscle contractions pushing food along'],
        ['Stomach acid (HCl)', 'pH 2 kills bacteria and gives pepsin’s optimum; mucus protects lining'],
        ['Colon role', 'absorbs remaining water and mineral salts from undigested material'],
        ['Egestion vs excretion', 'egestion removes undigested faeces; excretion removes metabolic waste like urea and CO₂']
      ],
      qs: [
        { q: 'What is the correct order of organs food passes through after leaving the stomach?', o: ['Ileum → duodenum → colon → rectum → anus', 'Duodenum → ileum → colon → rectum → anus', 'Liver → pancreas → ileum → colon → rectum', 'Colon → duodenum → ileum → rectum → anus'], a: 1, e: 'Food moves from stomach to duodenum, then ileum (small intestine), colon, rectum and anus.' },
        { q: 'How does swallowed food still reach your stomach even if you hang upside down?', o: ['Gravity pulls hydrochloric acid upward into the mouth', 'Bile draws the bolus upward by osmosis', 'Villi beat like cilia to push food downward', 'Peristalsis pushes the bolus using coordinated circular and longitudinal muscle contractions'], a: 3, e: 'Circular muscle contracts behind the bolus while longitudinal muscle widens the gut ahead, propelling food regardless of gravity.' }
      ]
    },
    enzymes: {
      title: 'Digestive enzymes & bile emulsification',
      words: [
        ['Starch relay', 'amylase breaks starch to maltose; maltase on gut wall splits maltose to glucose'],
        ['Proteases', 'stomach pepsin (pH 2) and intestinal trypsin (pH 7 to 8) produce amino acids'],
        ['Lipase', 'pancreatic enzyme acting in small intestine splitting fats into fatty acids and glycerol'],
        ['Emulsification', 'bile physically breaks fat globules into droplets, boosting surface area for lipase'],
        ['Bile neutralisation', 'alkaline bile and sodium hydrogencarbonate raise chyme to pH 7 to 8']
      ],
      qs: [
        { q: 'Which products are formed when pancreatic lipase digests triglycerides in the small intestine?', o: ['Fatty acids and glycerol', 'Glucose and maltose', 'Amino acids only', 'Bile salts and ethanol'], a: 0, e: 'Lipase hydrolyses fats into both fatty acids and glycerol — never leave out glycerol.' },
        { q: 'In the milk-and-lipase test with pink phenolphthalein, why does the tube with added bile turn colourless faster than the water control?', o: ['Bile directly breaks ester bonds into alkaline sugars', 'Bile lowers the temperature to 20 °C to speed collisions', 'Bile emulsifies milk fat into smaller droplets, giving lipase a larger surface area to produce acidic fatty acids faster', 'Bile neutralises the indicator dye itself without any enzyme'], a: 2, e: 'Larger surface area from emulsification lets lipase hydrolyse fat faster, releasing acidic fatty acids that decolourise phenolphthalein sooner.' }
      ]
    },
    villi: {
      title: 'Ileum villi, absorption & the liver',
      words: [
        ['Villus adaptations', 'microvilli boost surface area; single-cell wall shortens diffusion; capillaries keep steep gradient'],
        ['Blood capillaries vs lacteal', 'capillaries absorb glucose and amino acids; central lacteal absorbs fatty acids and glycerol'],
        ['Hepatic portal vein', 'carries absorbed glucose and amino acids from ileum straight to the liver'],
        ['Assimilation', 'body cells take up absorbed nutrients and use them for respiration or growth'],
        ['Liver glycogen storage', 'stores excess glucose as insoluble branched glycogen aided by insulin'],
        ['Deamination', 'liver removes amino groups from surplus amino acids to make urea for kidneys']
      ],
      qs: [
        { q: 'Which vessel carries freshly absorbed glucose and amino acids directly from the small intestine to the liver?', o: ['Central lacteal', 'Hepatic portal vein', 'Bile duct', 'Pulmonary artery'], a: 1, e: 'The hepatic portal vein delivers absorbed glucose and amino acids straight from gut capillaries to the liver.' },
        { q: 'What happens in the liver to surplus amino acids that the body cannot store?', o: ['They are converted directly into insoluble starch granules', 'They are pumped unchanged into the lacteal as chylomicrons', 'They are egested immediately as dietary fibre', 'They undergo deamination, converting amino groups into urea excreted by the kidneys'], a: 3, e: 'Amino acids cannot be stored; the liver deaminates excess amino acids into urea for kidney excretion.' }
      ]
    },
    calorimetry: {
      title: 'Core Practical: energy in food (2.33B)',
      words: [
        ['Water energy formula', 'energy in joules equals water mass times 4.2 times temperature rise'],
        ['Energy per gram', 'divide joules transferred by dry food mass burnt for fair comparisons'],
        ['Two calorimetry errors', 'heat lost to air and glass, plus incomplete combustion leaving black soot'],
        ['Improving accuracy', 'use an insulated foil draught shield, lid and stirring; repeated trials improve reliability'],
        ['Bomb calorimeter', 'sealed insulated apparatus with pure oxygen inside, the source of the energy factors used for packet labels']
      ],
      qs: [
        { q: 'Why must you divide the thermal energy gained by water by the mass of food burnt?', o: ['Because water has a density of 4.2 grams per cm³', 'To subtract the heat absorbed by the mounted needle', 'To calculate joules per gram so foods of different sizes can be compared fairly', 'To convert temperature from Celsius into kilojoules'], a: 2, e: 'Dividing by food mass gives energy per gram (J per g), making comparisons between samples of different masses fair.' },
        { q: 'Burning a 0.50 g biscuit warms 25 g of water from 20 °C to 40 °C (c = 4.2 J per g °C). What is the energy content per gram?', o: ['4,200 J per g', '2,100 J per g', '1,050 J per g', '8,400 J per g'], a: 0, e: 'Energy = 25 × 4.2 × (40 − 20) = 2,100 J; divide by 0.50 g to get 4,200 J per g (4.2 kJ per g).' }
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
