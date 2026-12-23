// Scene Checkpoints for Acids, Bases & Salts (Ep 23 — Y11 IGCSE Science).
(function () {
  'use strict';
  var CP = {
      "cold": {
          "title": "Hot-Pink Titrations",
          "words": [
              [
                  "Acids & bases",
                  "Acids donate H⁺ protons; bases accept H⁺ protons"
              ],
              [
                  "pH tenfold rule",
                  "Each 1-unit pH drop multiplies H⁺ ion concentration by 10"
              ],
              [
                  "Copper & dilute acid",
                  "Copper sits below hydrogen, so it does not react with dilute acid"
              ],
              [
                  "Three salt routes",
                  "Excess insoluble base, titration for soluble alkalis, or precipitation for insoluble salts"
              ]
          ],
          "qs": [
              {
                  "q": "What happens when a strip of copper metal is added to dilute sulfuric acid?",
                  "o": [
                      "Rapid fizzing producing hydrogen and blue copper sulfate",
                      "Copper dissolves slowly to form copper oxide",
                      "Carbon dioxide bubbles off turning limewater milky",
                      "No reaction, because copper lies below hydrogen in the reactivity series"
                  ],
                  "a": 3,
                  "e": "Only metals above hydrogen displace H₂ from dilute acids; make CuSO₄ from CuO or CuCO₃ instead."
              },
              {
                  "q": "Why does dropping pH from 7 to 5 multiply [H⁺] by 100 instead of 2?",
                  "o": [
                      "Because universal indicator doubles colour intensity each step",
                      "Because pH is logarithmic, so every 1-unit drop multiplies [H⁺] by 10 (10² = 100×)",
                      "Because weak acids always release 100 H⁺ ions per molecule",
                      "Because temperature rises by 10 °C per pH unit"
                  ],
                  "a": 1,
                  "e": "Each pH unit is a factor of 10 in [H⁺]; a 2-unit decrease means 10 × 10 = 100 times more H⁺."
              }
          ]
      },
      "ph": {
          "title": "Ions, the pH ladder & indicators",
          "words": [
              [
                  "Acid vs alkali ions",
                  "Acids produce H⁺(aq) in water; soluble alkalis produce OH⁻(aq)"
              ],
              [
                  "Base vs alkali",
                  "All alkalis are soluble bases; insoluble CuO is a base only"
              ],
              [
                  "Brønsted–Lowry definition",
                  "Acids are proton (H⁺) donors; bases are proton (H⁺) acceptors"
              ],
              [
                  "Titration indicators",
                  "Phenolphthalein (colourless/pink) and methyl orange (red/yellow) give sharp endpoints"
              ],
              [
                  "Universal indicator",
                  "Rainbow spectrum estimates pH; never used in titrations (no sharp endpoint)"
              ]
          ],
          "qs": [
              {
                  "q": "What colours does phenolphthalein show in acidic/neutral solution and in alkaline solution?",
                  "o": [
                      "Colourless in acid/neutral; pink in alkali",
                      "Red in acid; blue in alkali",
                      "Red in acid; yellow in alkali",
                      "Green in acid; purple in alkali"
                  ],
                  "a": 0,
                  "e": "Phenolphthalein switches sharply between colourless (acid/neutral) and pink (alkali), ideal for titrations."
              },
              {
                  "q": "Acid rain has pH 4 and pure water has pH 7. How many times greater is [H⁺] in the acid rain?",
                  "o": [
                      "3 times greater",
                      "30 times greater",
                      "1,000 times greater",
                      "10,000 times greater"
                  ],
                  "a": 2,
                  "e": "A drop of 3 pH units (7 → 4) means 10³ = 1,000 times higher H⁺ concentration."
              }
          ]
      },
      "strength": {
          "title": "Strong vs weak & concentration",
          "words": [
              [
                  "Acid strength",
                  "Degree of dissociation (ionisation) into ions in water, never concentration"
              ],
              [
                  "Strong acid (→)",
                  "Completely dissociated in water: HCl, H₂SO₄, HNO₃ (one-way arrow)"
              ],
              [
                  "Weak acid (⇌)",
                  "Partially dissociated in equilibrium: CH₃COOH, H₂CO₃ (reversible arrow)"
              ],
              [
                  "Concentration",
                  "Amount of acid dissolved per unit volume in mol/dm³"
              ],
              [
                  "Conductivity & Mg test",
                  "Strong acid conducts brighter and fizzes faster; equal moles use equal Mg"
              ]
          ],
          "qs": [
              {
                  "q": "Which equation correctly represents the dissociation of ethanoic acid (a weak acid) in water?",
                  "o": [
                      "CH₃COOH(aq) → CH₃COO⁻(aq) + H⁺(aq)",
                      "CH₃COOH(aq) → C₂H₄O₂(s) + H₂(g)",
                      "CH₃COOH(aq) ⇌ CH₃COO⁻(aq) + H⁺(aq)",
                      "CH₃COOH(aq) + OH⁻(aq) → CH₃COO⁻(aq)"
                  ],
                  "a": 2,
                  "e": "Weak acids are only partially dissociated, so they require the reversible arrow (⇌)."
              },
              {
                  "q": "Equal volumes of 1.0 mol/dm³ HCl and 1.0 mol/dm³ CH₃COOH react with excess magnesium. How do pH and total Mg reacted compare?",
                  "o": [
                      "HCl has lower pH and reacts with much more magnesium",
                      "HCl has lower pH and fizzes faster initially, yet both react with the same total mass of Mg",
                      "Both have the exact same pH and fizz at the exact same speed",
                      "CH₃COOH has lower pH because it has more hydrogen atoms in its formula"
                  ],
                  "a": 1,
                  "e": "Full dissociation gives HCl lower pH and faster initial fizzing, but equal acid moles react with equal Mg as CH₃COOH shifts right."
              }
          ]
      },
      "reactions": {
          "title": "4 acid reactions & neutralisation",
          "words": [
              [
                  "Salt",
                  "Formed when an acid’s H⁺ is replaced by a metal or NH₄⁺ ion"
              ],
              [
                  "Acid + metal",
                  "Reactive metal above H + acid → salt + H₂ (squeaky pop)"
              ],
              [
                  "Neutralisation ionic equation",
                  "H⁺(aq) + OH⁻(aq) → H₂O(l) for every strong acid + alkali"
              ],
              [
                  "Acid + carbonate",
                  "Forms salt + water + CO₂ (turns limewater milky)"
              ],
              [
                  "Acid + ammonia",
                  "Forms ammonium salt only (no water), used for nitrogen fertilisers"
              ]
          ],
          "qs": [
              {
                  "q": "What is the universal net ionic equation for neutralisation between a strong acid and an alkali?",
                  "o": [
                      "Na⁺(aq) + Cl⁻(aq) → NaCl(aq)",
                      "H⁺(aq) + CO₃²⁻(aq) → H₂O(l) + CO₂(g)",
                      "2H⁺(aq) + 2e⁻ → H₂(g)",
                      "H⁺(aq) + OH⁻(aq) → H₂O(l)"
                  ],
                  "a": 3,
                  "e": "Cancelling unchanged spectator ions leaves H⁺(aq) + OH⁻(aq) → H₂O(l) for every strong acid + strong alkali."
              },
              {
                  "q": "What is formed when dilute sulfuric acid reacts with aqueous ammonia?",
                  "o": [
                      "Ammonium sulfate, (NH₄)₂SO₄, only (no water)",
                      "Ammonium sulfate and hydrogen gas",
                      "Ammonium sulfate, water, and carbon dioxide",
                      "Nitrogen gas and sulfuric oxide"
                  ],
                  "a": 0,
                  "e": "2NH₃(aq) + H₂SO₄(aq) → (NH₄)₂SO₄(aq): acid + ammonia gives an ammonium salt only, with no water."
              }
          ]
      },
      "oxides": {
          "title": "Oxides & gas tests",
          "words": [
              [
                  "Acidic & basic oxides",
                  "Non-metal oxides (CO₂, SO₂) are acidic; metal oxides (CuO, MgO) are basic"
              ],
              [
                  "Amphoteric oxides",
                  "ZnO and Al₂O₃ react with both acids and alkalis to form salts"
              ],
              [
                  "Neutral oxides",
                  "CO, H₂O, and NO react with neither acids nor alkalis"
              ],
              [
                  "Splint & limewater tests",
                  "H₂ pops lit splint; O₂ relights glowing splint; CO₂ turns limewater milky"
              ],
              [
                  "Damp litmus tests",
                  "NH₃ turns damp red litmus blue; Cl₂ turns blue red then bleaches"
              ]
          ],
          "qs": [
              {
                  "q": "Which pair of oxides are BOTH amphoteric?",
                  "o": [
                      "CO and NO",
                      "ZnO and Al₂O₃",
                      "CO₂ and SO₂",
                      "CuO and MgO"
                  ],
                  "a": 1,
                  "e": "ZnO and Al₂O₃ react with both acids and alkalis, so they are amphoteric (beyond 4CH1)."
              },
              {
                  "q": "Both CO₂ and Cl₂ are acidic gases that turn damp blue litmus paper red. How does damp litmus distinguish chlorine?",
                  "o": [
                      "Chlorine immediately turns damp blue litmus bright purple",
                      "Chlorine makes a squeaky pop on damp litmus",
                      "Only chlorine subsequently bleaches the damp litmus paper white",
                      "Only carbon dioxide bleaches damp litmus paper white"
                  ],
                  "a": 2,
                  "e": "Chlorine turns damp blue litmus red and then bleaches it white; CO₂ only turns it weakly red."
              }
          ]
      },
      "salts": {
          "title": "Salt prep, solubility & hydrates",
          "words": [
              [
                  "Solubility rules",
                  "All nitrates and SNAP (Na⁺, K⁺, NH₄⁺) soluble; carbonates/hydroxides insoluble except SNAP (Ca(OH)₂ slightly soluble)"
              ],
              [
                  "Route 1: excess base",
                  "Warm acid, add excess insoluble CuO, filter, heat to crystallisation point, cool, filter, pat dry"
              ],
              [
                  "Route 2: titration",
                  "For Na⁺, K⁺, NH₄⁺ salts: titrate with indicator, repeat without it, then crystallise"
              ],
              [
                  "Route 3: precipitation",
                  "Mix two soluble solutions for insoluble salt, filter, wash with distilled water, dry in a warm oven"
              ],
              [
                  "Water of crystallisation",
                  "Fixed lattice water in hydrated salts (CuSO₄·5H₂O blue ⇌ CuSO₄ white)"
              ]
          ],
          "qs": [
              {
                  "q": "When preparing pure NaCl crystals by titration of NaOH with HCl, why is the titration repeated WITHOUT indicator?",
                  "o": [
                      "To prevent coloured indicator dye from contaminating the pure salt crystals",
                      "Because indicator reacts explosively when heated",
                      "Because the first titration does not produce any NaCl",
                      "Because phenolphthalein dissolves the evaporating dish"
                  ],
                  "a": 0,
                  "e": "Repeating with the exact recorded volumes without indicator keeps the crystallised salt pure and colourless."
              },
              {
                  "q": "Heating 2.50 g blue CuSO₄·xH₂O leaves 1.60 g white CuSO₄ (Mr = 160; H₂O Mr = 18). What is x?",
                  "o": [
                      "1",
                      "3",
                      "7",
                      "5"
                  ],
                  "a": 3,
                  "e": "Water lost = 0.90 g (0.90 ÷ 18 = 0.050 mol); CuSO₄ = 1.60 ÷ 160 = 0.010 mol; 0.050 ÷ 0.010 = 5."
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
