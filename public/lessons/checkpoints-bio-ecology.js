// Scene Checkpoints for Ecology & Biotechnology (Ep 14 — Y11 IGCSE Science).
(function () {
  'use strict';
  var CP = {
      "cold": {
          "title": "The 10% Energy Tax",
          "words": [
              [
                  "Food chain arrow",
                  "Shows the direction of energy transfer from eaten organism to consumer"
              ],
              [
                  "Random quadrat sampling",
                  "Placing quadrats using random coordinates along tape axes to avoid bias"
              ],
              [
                  "10% energy rule",
                  "About 10% of energy passes to the next trophic level; ~90% is lost"
              ],
              [
                  "Decomposer bacteria",
                  "Aerobic bacteria that break down dead plants and consume dissolved oxygen"
              ]
          ],
          "qs": [
              {
                  "q": "In the food chain grass → rabbit → fox, what do the arrows represent?",
                  "o": [
                      "Which animal hunts which",
                      "The direction of energy transfer",
                      "The direction of water flow",
                      "The size order from largest to smallest"
                  ],
                  "a": 1,
                  "e": "Arrows in food chains and webs always show the direction of energy transfer."
              },
              {
                  "q": "Why must ecologists use random coordinates instead of throwing quadrats by hand?",
                  "o": [
                      "To avoid human bias and get a representative sample of the habitat",
                      "Because thrown quadrats frighten plant roots underground",
                      "Because random coordinates guarantee every species is counted",
                      "To make sure quadrats always land on the densest patch of flowers"
                  ],
                  "a": 0,
                  "e": "Throwing introduces bias toward easy or conspicuous spots; random coordinates give an unbiased estimate."
              }
          ]
      },
      "ecosystems": {
          "title": "Ecosystems, populations & sampling",
          "words": [
              [
                  "Population",
                  "All individuals of one species living in an area at one time"
              ],
              [
                  "Community",
                  "All populations of different species living and interacting in one habitat"
              ],
              [
                  "Ecosystem",
                  "Living community plus the non-living abiotic factors they interact with"
              ],
              [
                  "Carrying capacity",
                  "Maximum population an environment supports: birth rate equals death rate (beyond 4BI1)"
              ],
              [
                  "Belt transect",
                  "Quadrats placed systematically along a line across an environmental gradient"
              ]
          ],
          "qs": [
              {
                  "q": "During which phase of a sigmoid population curve does birth rate equal death rate?",
                  "o": [
                      "Lag phase",
                      "Log (exponential) phase",
                      "Stationary phase",
                      "Extinction phase"
                  ],
                  "a": 2,
                  "e": "At the stationary phase plateau, the population reaches carrying capacity and birth rate equals death rate. (Growth curves are beyond 4BI1.)"
              },
              {
                  "q": "A 100 m² meadow is sampled with 0.25 m² quadrats, giving a mean of 5 daisies per quadrat. What is the estimated daisy population?",
                  "o": [
                      "125 daisies",
                      "500 daisies",
                      "1,000 daisies",
                      "2,000 daisies"
                  ],
                  "a": 3,
                  "e": "Total = mean × (total area ÷ quadrat area) = 5 × (100 ÷ 0.25) = 5 × 400 = 2,000 daisies."
              }
          ]
      },
      "energy": {
          "title": "Food webs, pyramids & the 10% tax",
          "words": [
              [
                  "Trophic level 1",
                  "Producers (plants and algae) that capture sunlight as the food chain base"
              ],
              [
                  "Energy loss routes",
                  "Heat from respiration, undigested faeces (egestion), urea (excretion), uneaten parts"
              ],
              [
                  "Biomass",
                  "Dry mass of living material at a trophic level, excluding variable water"
              ],
              [
                  "Pyramid of energy",
                  "Energy flow (kJ per m² per year) at each level; always upright"
              ]
          ],
          "qs": [
              {
                  "q": "Which ecological pyramid is ALWAYS upright in every ecosystem?",
                  "o": [
                      "Pyramid of numbers",
                      "Pyramid of biomass",
                      "Pyramid of energy",
                      "All three pyramids are always upright"
                  ],
                  "a": 2,
                  "e": "Energy is lost at every transfer, so energy flow per unit area per year always decreases up the chain."
              },
              {
                  "q": "Producers in a field store 50,000 kJ of energy. With 10% transfer per step, how much reaches secondary consumers?",
                  "o": [
                      "50 kJ",
                      "500 kJ",
                      "5,000 kJ",
                      "45,000 kJ"
                  ],
                  "a": 1,
                  "e": "Primary consumers get 10% of 50,000 = 5,000 kJ; secondary consumers get 10% of 5,000 = 500 kJ."
              }
          ]
      },
      "cycles": {
          "title": "Carbon, nitrogen & water cycles",
          "words": [
              [
                  "Photosynthesis",
                  "The only carbon-cycle process that removes CO₂ from the atmosphere"
              ],
              [
                  "Nitrogen-fixing bacteria",
                  "In legume root nodules; convert N₂ gas into ammonium ions (Latin names not needed for 4BI1)"
              ],
              [
                  "Nitrifying bacteria",
                  "Aerobic soil bacteria oxidising ammonium ions into nitrites then nitrates"
              ],
              [
                  "Denitrifying bacteria",
                  "Anaerobic bacteria in waterlogged soil converting nitrates back to N₂ gas"
              ],
              [
                  "Transpiration",
                  "Loss of water vapour from plant leaves into the air during the water cycle"
              ]
          ],
          "qs": [
              {
                  "q": "Which group of bacteria converts ammonium ions into nitrates in well-aerated soil?",
                  "o": [
                      "Nitrogen-fixing bacteria",
                      "Nitrifying bacteria",
                      "Denitrifying bacteria",
                      "Putrefying fungi"
                  ],
                  "a": 1,
                  "e": "Nitrifying bacteria oxidise ammonium ions (NH₄⁺) via nitrites to nitrates (NO₃⁻) for plant uptake."
              },
              {
                  "q": "Why does waterlogged soil lose fertility for crops?",
                  "o": [
                      "Lack of oxygen favours denitrifying bacteria that convert nitrates into N₂ gas",
                      "Waterlogged soil stops photosynthesis from adding CO₂ to the air",
                      "Extra water turns Rhizobium into algae that block sunlight",
                      "Excess oxygen breaks nitrate ions into pure ammonia gas"
                  ],
                  "a": 0,
                  "e": "Anaerobic conditions promote denitrifying bacteria, stripping usable nitrate ions from the soil."
              }
          ]
      },
      "impacts": {
          "title": "Eutrophication, climate & deforestation",
          "words": [
              [
                  "Eutrophication",
                  "Mineral leaching causes algal bloom, dead plants, bacterial respiration, and low O₂"
              ],
              [
                  "Greenhouse gases",
                  "CO₂, methane, water vapour, nitrous oxide and CFCs: absorb and re-radiate outgoing infrared"
              ],
              [
                  "Acid rain",
                  "Formed when sulfur dioxide (SO₂) and nitrogen oxides dissolve in rainwater"
              ],
              [
                  "Deforestation",
                  "Clearing forests reduces photosynthesis, increases soil erosion, and lowers biodiversity"
              ]
          ],
          "qs": [
              {
                  "q": "Which gases are the main causes of acid rain?",
                  "o": [
                      "Nitrogen gas and oxygen gas",
                      "Methane and water vapour",
                      "Sulfur dioxide (SO₂) and nitrogen oxides (NOₓ)",
                      "Carbon dioxide and argon"
                  ],
                  "a": 2,
                  "e": "Sulfur dioxide and nitrogen oxides dissolve in rain to form acidic rain; CO₂ is a greenhouse gas."
              },
              {
                  "q": "During eutrophication, what is the immediate cause of fish dying in a polluted lake?",
                  "o": [
                      "Algae physically plug fish mouths so they cannot eat",
                      "Aerobic decomposing bacteria multiply and use up dissolved oxygen",
                      "Nitrate fertiliser directly boils the surface water",
                      "Submerged plants release toxic carbon monoxide during photosynthesis"
                  ],
                  "a": 1,
                  "e": "After algae block light and underwater plants die, aerobic decomposing bacteria consume dissolved O₂ so fish suffocate."
              }
          ]
      },
      "biotech": {
          "title": "Sustainability, farming & GM biotech",
          "words": [
              [
                  "Sustainable resource use",
                  "Meeting today's needs without preventing future generations meeting theirs (beyond 4BI1)"
              ],
              [
                  "Biological control",
                  "Using a natural predator or parasite; species-specific with no bioaccumulation"
              ],
              [
                  "Intraspecific predation",
                  "Fish of the same species eating smaller ones; stopped by sorting sizes"
              ],
              [
                  "Interspecific predation",
                  "Different species like birds or seals eating farmed fish; stopped by nets"
              ],
              [
                  "Fermenter cooling jacket",
                  "Removes heat from microbial respiration so enzymes do not denature"
              ]
          ],
          "qs": [
              {
                  "q": "In yoghurt making, what does Lactobacillus bacteria do to pasteurised, cooled milk?",
                  "o": [
                      "Converts glucose into ethanol and carbon dioxide",
                      "Converts lactose into lactic acid, lowering pH to thicken milk proteins",
                      "Breaks milk fat into glycerol using restriction enzymes",
                      "Adds nitrate ions to turn milk alkaline"
                  ],
                  "a": 1,
                  "e": "Lactobacillus ferments lactose into lactic acid; the lower pH coagulates milk proteins into thick yoghurt."
              },
              {
                  "q": "Why does burning paraffin heaters inside a glasshouse score a double win for tomato yield?",
                  "o": [
                      "It raises temperature toward enzyme optimum and adds extra CO₂ above 0.04%",
                      "It cools the leaves and removes excess oxygen from the soil",
                      "It kills all insects while supplying magnesium ions for chlorophyll",
                      "It prevents transpiration and doubles the dark period each night"
                  ],
                  "a": 0,
                  "e": "Paraffin combustion releases both heat and CO₂, lifting two major limiting factors of photosynthesis."
              }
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
