/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Pollination Is Not Fertilisation',
      words: [
        ['Pollination vs fertilisation', 'pollination lands pollen on stigma; fertilisation fuses gamete nuclei in ovule'],
        ['Human fertilisation site', 'occurs in the oviduct (Fallopian tube), never the uterus'],
        ['Placental barrier', 'maternal and fetal blood never mix; exchange uses diffusion and active transport'],
        ['W-O-W germination', 'seeds need Water, Oxygen and Warmth; light is not required']
      ],
      qs: [
        { q: 'Which three conditions (W-O-W) are required for a buried seed to germinate?', o: ['Light, carbon dioxide and warmth', 'Water, light and nitrate ions', 'Water, oxygen and a suitable warm temperature', 'Oxygen, light and chlorophyll'], a: 2, e: 'Buried seeds do not need light; they rely on stored food reserves plus Water, Oxygen and Warmth.' },
        { q: 'Why is stating "the mother’s blood flows into the fetus through the placenta" marked incorrect?', o: ['Maternal and fetal blood supplies stay separate; dissolved substances cross thin membranes by diffusion and active transport', 'Only red blood cells cross while plasma stays behind', 'The fetus breathes air directly through the umbilical cord', 'Exchange happens in the oviduct before implantation'], a: 0, e: 'Maternal and fetal circulations never mix; nutrients, gases and wastes cross placental villi membranes.' }
      ]
    },
    asexual: {
      title: 'Asexual vs sexual reproduction',
      words: [
        ['Asexual reproduction', 'one parent, mitosis, zero gametes; makes genetically identical clones rapidly'],
        ['Sexual reproduction', 'fusion of two haploid gametes into a diploid zygote with genetic variation'],
        ['Meiosis', 'cell division producing genetically varied haploid gametes via allele shuffling'],
        ['Clone vulnerability', 'zero genetic variation leaves whole clone populations vulnerable to one new disease'],
        ['Sexual advantage', 'variation allows some offspring to survive changing environments via natural selection']
      ],
      qs: [
        { q: 'Which process produces haploid gametes with over 8 million allele combinations in humans?', o: ['Mitosis', 'Binary fission', 'Budding', 'Meiosis'], a: 3, e: 'Meiosis halves the chromosome number to haploid and shuffles alleles by crossing over and independent assortment (both beyond 4BI1).' },
        { q: 'A blight disease wipes out an entire field of identical potato plants grown from tubers. Why did none survive?', o: ['Tubers reproduce sexually so every plant had different weak alleles', 'Asexual clones are genetically identical, so all shared the same disease susceptibility', 'Potato plants cannot absorb water by osmosis once infected', 'Mitosis destroys all resistance genes in every generation'], a: 1, e: 'Clones lack genetic variation; if one plant is susceptible to a new pathogen, every clone is vulnerable.' }
      ]
    },
    plants: {
      title: 'Flowers, pollination & germination',
      words: [
        ['Stamen vs carpel', 'male stamen has anther and filament; female carpel has stigma, style, ovary, ovule'],
        ['Insect vs wind flowers', 'insect: bright, scented, sticky pollen; wind: dull, dangling anthers, smooth pollen, feathery stigma'],
        ['Pollen tube and fertilisation', 'tube grows down style to micropyle; male nucleus fuses with egg nucleus'],
        ['Post-fertilisation fate', 'ovule becomes the seed; ovary wall becomes the fruit'],
        ['Seed dispersal', 'wind, animals, water or exploding pods reduce competition with the parent (beyond 4BI1)']
      ],
      qs: [
        { q: 'After fertilisation inside a flower, what do the ovule and the ovary wall each develop into?', o: ['Ovule becomes the seed; ovary wall becomes the fruit', 'Ovule becomes the fruit; ovary wall becomes the seed', 'Ovule becomes the pollen tube; ovary wall becomes petals', 'Both become the stigma and style'], a: 0, e: 'The fertilised ovule develops into the seed containing the embryo, while the ovary wall forms the fruit.' },
        { q: 'In a germination trial at 20 °C, 42 out of 50 damp, aerated seeds sprout in a dark cupboard. What is the percentage germination, and why did they sprout in darkness?', o: ['42%, because light inhibits water uptake', '84%, because photosynthesis runs without light at 20 °C', '84%, because cotyledon food reserves fuel growth using W-O-W until green leaves emerge', '92%, because high warmth replaces oxygen'], a: 2, e: '(42 ÷ 50) × 100 = 84%; stored food in cotyledons supports embryo growth without light.' }
      ]
    },
    humans: {
      title: 'Human reproductive systems & gametes',
      words: [
        ['Testes and ovaries', 'testes make sperm and testosterone; ovaries make eggs, oestrogen and progesterone'],
        ['Sperm adaptations', 'acrosome enzymes digest jelly coat; midpiece mitochondria supply ATP for flagellum'],
        ['Egg adaptations', 'large yolk reserves, haploid nucleus (23), jelly coat hardening against polyspermy'],
        ['Fertilisation to implantation', 'fusion in oviduct gives 46-chromosome zygote dividing by mitosis, implanting in endometrium'],
        ['Puberty sex hormones', 'testosterone drives male secondary traits; oestrogen drives female secondary traits']
      ],
      qs: [
        { q: 'Where does fertilisation happen in humans, and by which type of cell division does the zygote form an embryo?', o: ['In the uterus, dividing by meiosis', 'In the oviduct, dividing by mitosis', 'In the ovary, dividing by mitosis', 'In the vagina, dividing by meiosis'], a: 1, e: 'Fertilisation occurs in the oviduct (23 + 23 = 46), and the diploid zygote divides by mitosis before implanting in the uterus.' },
        { q: 'Why does the egg cell’s jelly coat harden immediately after the first sperm nucleus enters?', o: ['To release testosterone into the oviduct', 'To prevent the zygote from dividing by mitosis', 'To block oxygen from reaching the embryo', 'To prevent polyspermy so no extra sperm can enter and disrupt the diploid 46 chromosomes'], a: 3, e: 'Hardening blocks additional sperm (polyspermy), keeping the zygote strictly diploid at 46 chromosomes.' }
      ]
    },
    menstrual: {
      title: 'Menstrual cycle, placenta & birth',
      words: [
        ['Pituitary FSH and LH', 'FSH matures follicles and triggers oestrogen; LH surge triggers ovulation around Day 14'],
        ['Ovarian oestrogen and progesterone', 'oestrogen thickens uterine lining; corpus luteum progesterone maintains it and inhibits FSH, LH'],
        ['Ovulation timing rule', 'occurs about 14 days before the next period (Day 16 in 30-day cycle)'],
        ['Placental exchange', 'O₂, glucose, amino acids, antibodies to fetus; CO₂ and urea to mother'],
        ['Amniotic fluid and birth', 'fluid cushions the fetus; falling progesterone and rising oxytocin start birth (birth: beyond 4BI1)']
      ],
      qs: [
        { q: 'Which gland secretes LH, and what key event does the LH surge trigger in the menstrual cycle?', o: ['Ovary; triggers menstruation', 'Corpus luteum; thickens the endometrium', 'Pituitary gland; triggers ovulation and corpus luteum formation', 'Placenta; breaks down the uterine lining'], a: 2, e: 'Acronyms (FSH, LH) come from the pituitary gland; the Day 13–14 LH surge triggers ovulation.' },
        { q: 'A woman has a regular 30-day menstrual cycle. On approximately which day of her cycle is ovulation expected?', o: ['Day 16', 'Day 14', 'Day 5', 'Day 28'], a: 0, e: 'Ovulation occurs about 14 days before the next menstruation begins: 30 − 14 = Day 16.' }
      ]
    },
    fertility: {
      title: 'Fertility, contraception & HIV/AIDS',
      words: [
        ['Fertility drugs and IVF', 'FSH and LH mature eggs and trigger ovulation; IVF fertilises eggs outside the body (beyond 4BI1)'],
        ['Contraceptive pill', 'oestrogen and progesterone inhibit FSH and the LH surge, stopping ovulation (beyond 4BI1)'],
        ['Condom dual role', 'barrier method that blocks sperm and reduces the spread of STIs (beyond 4BI1)'],
        ['HIV transmission', 'body fluids only: unprotected sex, shared needles, infected blood, mother to child (beyond 4BI1)'],
        ['HIV and AIDS', 'HIV destroys T-helper lymphocytes, causing AIDS where opportunistic infections turn fatal']
      ],
      qs: [
        { q: 'Beyond 4BI1: which contraceptive method prevents pregnancy AND also reduces the spread of sexually transmitted infections like HIV?', o: ['Contraceptive hormone pill', 'Surgical vasectomy', 'Rhythm method', 'Condom'], a: 3, e: 'Condoms act as a physical barrier stopping both sperm and exchange of infectious body fluids.' },
        { q: 'Beyond 4BI1: how can hormones be used in fertility drugs to help a woman conceive, yet also in the contraceptive pill to prevent pregnancy?', o: ['Both give progesterone to dissolve the egg’s jelly coat', 'Fertility drugs give FSH and LH to trigger ovulation; the pill gives oestrogen and progesterone to inhibit FSH and stop ovulation', 'The pill supplies FSH while fertility drugs block the pituitary', 'Fertility drugs only thicken the uterus while the pill destroys sperm chemically'], a: 1, e: 'Raising pituitary FSH and LH switches ovulation on, whereas raising ovarian oestrogen and progesterone inhibits FSH and LH to switch ovulation off.' }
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
