/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Orange to Clear',
      words: [
        ['Bromine water test', 'unsaturated alkenes turn orange bromine water colourless, never write clear'],
        ['Dispersion forces', 'weak intermolecular attractions overcome when hydrocarbons boil, leaving covalent bonds intact'],
        ['Cracking', 'thermal decomposition at 600–700 °C breaking strong C–C bonds in long alkanes'],
        ['Zymase', 'yeast enzyme that ferments glucose into ethanol at about 30 °C']
      ],
      qs: [
        { q: 'What exact colour change must you write when ethene is shaken with bromine water?', o: ['Orange to clear', 'Orange to colourless', 'Colourless to orange', 'Orange to green'], a: 1, e: 'Always write orange to colourless; clear only means transparent, which orange bromine water already is.' },
        { q: 'How does the energy needed for fractional distillation differ from the energy needed for cracking?', o: ['Boiling breaks strong C–C covalent bonds while cracking breaks weak forces', 'Both processes break strong covalent bonds inside molecules', 'Boiling overcomes weak intermolecular forces while cracking breaks strong C–C covalent bonds', 'Cracking is a physical change needing temperatures below 25 °C'], a: 2, e: 'Boiling physically overcomes weak forces between molecules, whereas cracking chemically breaks strong C–C covalent bonds at 600–700 °C.' }
      ]
    },
    crude: {
      title: 'Crude oil & fractional distillation',
      words: [
        ['Hydrocarbon', 'compound containing carbon and hydrogen atoms only'],
        ['Crude oil', 'finite non-renewable mixture of hydrocarbons separated physically by fractional distillation'],
        ['Fractional distillation', 'separating liquids by boiling point in a column hot below, cool above'],
        ['Viscosity', 'how thick and slow-flowing a liquid is; increases down the column'],
        ['Bitumen', 'longest-chain residue, boiling above 400 °C, used for surfacing roads and roofing']
      ],
      qs: [
        { q: 'Which property DECREASES as you go down a fractionating column towards longer chains?', o: ['Boiling point', 'Viscosity', 'Chain length', 'Flammability'], a: 3, e: 'Going down the column, chain length, boiling point and viscosity increase, while flammability decreases.' },
        { q: 'Why does diesel (C14–C20) condense lower down the fractionating column than petrol (C5–C10)?', o: ['Diesel has longer chains with stronger dispersion forces and a higher boiling point', 'Diesel has stronger C–H covalent bonds that melt at the bottom', 'Diesel is chemically reacted into a compound near the furnace', 'Petrol is denser and rises faster through the trays'], a: 0, e: 'Longer chains have more electrons and larger surface area, giving stronger dispersion forces and higher boiling points.' }
      ]
    },
    alkanes: {
      title: 'Homologous series, alkanes & isomers',
      words: [
        ['Homologous series', 'family with same general formula, functional group, chemical properties, and –CH₂– step'],
        ['Saturated hydrocarbon', 'hydrocarbon with single C–C bonds only and maximum hydrogen atoms, CₙH₂ₙ₊₂'],
        ['Displayed formula', 'diagram showing every atom and every covalent bond drawn as a line'],
        ['Structural isomers', 'compounds with the same molecular formula but different displayed structures'],
        ['Incomplete combustion', 'burning in limited oxygen, producing toxic carbon monoxide or soot plus water'],
        ['UV substitution', 'ultraviolet light swaps one alkane H for a halogen, giving two products']
      ],
      qs: [
        { q: 'What is the general formula of the saturated alkane homologous series?', o: ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₋₂', 'CₙH₂ₙ₊₁OH'], a: 1, e: 'Alkanes are saturated hydrocarbons with general formula CₙH₂ₙ₊₂, such as CH₄, C₂H₆, C₃H₈ and C₄H₁₀.' },
        { q: 'Both butane and 2-methylpropane have formula C₄H₁₀, yet 2-methylpropane boils lower (−12 °C vs −0.5 °C). Why?', o: ['2-methylpropane contains a C=C double bond that lowers its boiling point', '2-methylpropane has fewer carbon atoms than butane', 'Its compact branched shape packs less closely, giving weaker dispersion forces', 'Its covalent bonds are weaker and break more easily on warming'], a: 2, e: 'Branched isomers are more compact and cannot pack closely, weakening intermolecular dispersion forces and lowering boiling point.' }
      ]
    },
    alkenes: {
      title: 'Alkenes, cracking & bromine water',
      words: [
        ['Alkene', 'unsaturated hydrocarbon with at least one C=C double bond, general formula CₙH₂ₙ'],
        ['Catalytic cracking', 'breaking long alkanes at 600–700 °C with silica or alumina catalyst'],
        ['Bromine water', 'orange reagent decolourised to colourless by alkenes in the dark'],
        ['Addition reaction', 'atoms add across an opening C=C bond, forming one single product'],
        ['Hydrogenation', 'adding H₂ across a C=C bond using nickel catalyst at ~150 °C']
      ],
      qs: [
        { q: 'Decane (C₁₀H₂₂) is cracked to form octane (C₈H₁₈) and one other product. What is the other product?', o: ['Ethane (C₂H₆)', 'Ethene (C₂H₄)', 'Propene (C₃H₆)', 'Methane (CH₄)'], a: 1, e: 'Atom ledger: carbons 10 − 8 = 2 and hydrogens 22 − 18 = 4, giving ethene (C₂H₄).' },
        { q: 'Why must the bromine water test distinguishing ethane from ethene be carried out in the dark?', o: ['Bromine water freezes when exposed to classroom lighting', 'Ethene only reacts with bromine when no light is present', 'In bright UV light, ethane would slowly undergo substitution and confuse the test', 'Darkness turns bromine water green before adding any gas'], a: 2, e: 'In UV light, alkanes like ethane undergo slow substitution with bromine; testing in the dark isolates alkene addition.' }
      ]
    },
    alcohols: {
      title: 'Alcohols, carboxylic acids & esters',
      words: [
        ['Hydroxyl group (–OH)', 'functional group of alcohols such as ethanol, C₂H₅OH'],
        ['Fermentation', 'anaerobic breakdown of glucose by yeast zymase at about 30 °C into ethanol and carbon dioxide'],
        ['Catalytic hydration', 'ethene plus steam with H₃PO₄ catalyst at ~300 °C and ~60 atm'],
        ['Carboxylic acid (–COOH)', 'weak acid that partially ionises in water, such as ethanoic acid'],
        ['Oxidation of ethanol', 'converts ethanol to ethanoic acid using dichromate(VI) orange to green, or air'],
        ['Esterification', 'reversible reaction of acid and alcohol with conc. H₂SO₄ forming ester and water']
      ],
      qs: [
        { q: 'Which row correctly states the conditions for making ethanol by fermentation?', o: ['Ethene + steam, H₃PO₄ catalyst, 300 °C, 60 atm', 'Glucose + yeast, ~30 °C, anaerobic (no air)', 'Glucose + nickel catalyst, 150 °C, excess oxygen', 'Ethanoic acid + yeast, conc. H₂SO₄, 35 °C'], a: 1, e: 'Fermentation uses aqueous glucose and yeast (zymase) at ~30 °C under anaerobic conditions.' },
        { q: 'Methanol is gently warmed with propanoic acid and a concentrated sulfuric acid catalyst. What ester forms?', o: ['Propyl methanoate', 'Ethyl propanoate', 'Propanoic methanol', 'Methyl propanoate'], a: 3, e: 'Name the alcohol part first (-yl → methyl) and the carboxylic acid part second (-anoate → propanoate).' }
      ]
    },
    polymers: {
      title: 'Addition vs condensation polymers',
      words: [
        ['Addition polymerisation', 'unsaturated C=C monomers join into a polymer chain with no other product'],
        ['Repeat unit', 'smallest repeating group, drawn with a bond at each end (brackets and n show the whole polymer)'],
        ['Condensation polymerisation', 'monomers with two functional groups join, eliminating a small molecule like water'],
        ['PET and nylon', 'condensation polymers formed with ester (–COO–) or amide (–CO–NH–) links losing H₂O'],
        ['Non-biodegradable', 'chemically inert plastics that microorganisms cannot break down naturally'],
        ['PVC incineration hazard', 'burning chlorine-containing poly(chloroethene) releases toxic, corrosive HCl gas']
      ],
      qs: [
        { q: 'How does condensation polymerisation differ from addition polymerisation?', o: ['Condensation uses monomers with two functional groups and eliminates a small molecule like water', 'Condensation requires C=C double bonds and produces zero by-products', 'Addition always eliminates water when ethene monomers link together', 'Addition produces only short chains while condensation cannot form long chains'], a: 0, e: 'Condensation joins monomers with two functional groups each and eliminates water; addition opens C=C with no by-product.' },
        { q: 'An addition polymer has repeat unit –[CH₂–CHCl]ₙ–. What is its monomer, and how many monomers make a poly(ethene) chain of Mr 56,000 (repeat unit Mr 28)?', o: ['CH₃–CH₂Cl; 1,000 monomers', 'CH₂=CHCl (chloroethene); 2,000 monomers', 'CH₂=CH₂ (ethene); 2,000 monomers', 'CH₂=CHCl (chloroethene); 4,000 monomers'], a: 1, e: 'Restore the C=C to get CH₂=CHCl (chloroethene), and divide 56,000 ÷ 28 = 2,000 monomers.' }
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
