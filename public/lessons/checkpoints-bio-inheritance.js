// Scene Checkpoints for Inheritance, Variation & Evolution (Ep 13 — Y11 IGCSE Science).
(function () {
  'use strict';
  var CP = {
      "cold": {
          "title": "No Intentional Mutations",
          "words": [
              [
                  "Nucleotide",
                  "Building block of DNA made of sugar, phosphate, and a base"
              ],
              [
                  "mRNA",
                  "Single-stranded copy of a gene carrying code from nucleus to ribosome"
              ],
              [
                  "Mutation",
                  "Rare, random change in genetic material that can be inherited; never chosen by the organism"
              ],
              [
                  "Sex determination",
                  "Each pregnancy is an independent 50% chance of XX female or XY male"
              ]
          ],
          "qs": [
              {
                  "q": "What are the repeating building blocks that make up a DNA molecule?",
                  "o": [
                      "Amino acids",
                      "Nucleotides",
                      "Fatty acids",
                      "Glucose molecules"
                  ],
                  "a": 1,
                  "e": "DNA is a polymer of nucleotides; amino acids build proteins instead."
              },
              {
                  "q": "A couple already has three sons. What is the probability their fourth child is a daughter?",
                  "o": [
                      "12.5%",
                      "25%",
                      "50%",
                      "87.5%"
                  ],
                  "a": 2,
                  "e": "Each fertilisation is independent, with a 50% chance of an X-carrying sperm."
              }
          ]
      },
      "dnaprotein": {
          "title": "DNA, genes & protein synthesis",
          "words": [
              [
                  "Base pairing",
                  "DNA complementary pairs: A with T and C with G across strands"
              ],
              [
                  "Gene",
                  "Section of DNA coding for the amino acid sequence of one protein"
              ],
              [
                  "Transcription",
                  "Copying a DNA gene into complementary mRNA inside the nucleus (A pairs U)"
              ],
              [
                  "Translation",
                  "Ribosome links amino acids as tRNA anticodons pair with mRNA codons"
              ],
              [
                  "Diploid and haploid",
                  "Human diploid body cells have 46 chromosomes; haploid gametes have 23"
              ]
          ],
          "qs": [
              {
                  "q": "Which molecules pair directly with mRNA codons at the ribosome during translation?",
                  "o": [
                      "Free DNA nucleotides",
                      "Amino acids themselves",
                      "tRNA anticodons carrying amino acids",
                      "Nuclear pores"
                  ],
                  "a": 2,
                  "e": "Complementary tRNA anticodons match each 3-base mRNA codon and deliver specific amino acids."
              },
              {
                  "q": "A DNA template strand reads TAC GGA CTT. What is the complementary mRNA sequence transcribed?",
                  "o": [
                      "ATG CCT GAA",
                      "AUG CCU GAA",
                      "UAC GGA CUU",
                      "AUG CCA GUA"
                  ],
                  "a": 1,
                  "e": "In RNA, A pairs with U (not T), T pairs with A, and C pairs with G: AUG CCU GAA."
              }
          ]
      },
      "division": {
          "title": "Mitosis vs meiosis",
          "words": [
              [
                  "Mitosis",
                  "One nuclear division producing two genetically identical diploid body cells"
              ],
              [
                  "Meiosis",
                  "Two divisions that halve the chromosome number, giving four genetically different haploid gametes"
              ],
              [
                  "Gamete",
                  "Haploid sex cell (sperm, egg, or the male nucleus in pollen); 23 chromosomes in humans"
              ],
              [
                  "Fertilisation",
                  "Fusion of two haploid gametes (23 + 23) restoring the diploid number (46)"
              ]
          ],
          "qs": [
              {
                  "q": "What are the products of meiosis in a human reproductive organ?",
                  "o": [
                      "Two genetically identical diploid cells (46 chromosomes)",
                      "Two genetically different haploid cells (23 chromosomes)",
                      "Four genetically identical diploid cells (46 chromosomes)",
                      "Four genetically different haploid cells (23 chromosomes)"
                  ],
                  "a": 3,
                  "e": "Meiosis uses two divisions to halve chromosome number and create four genetically varied haploid gametes."
              },
              {
                  "q": "Why must gametes be produced by meiosis rather than mitosis?",
                  "o": [
                      "So chromosome number does not double to 92 at fertilisation",
                      "So offspring are genetically identical clones of one parent",
                      "Because body cells need 23 chromosomes for growth and repair",
                      "Because mitosis cannot replicate DNA before dividing"
                  ],
                  "a": 0,
                  "e": "Halving to 23 chromosomes ensures fertilisation (23 + 23) keeps the diploid number fixed at 46."
              }
          ]
      },
      "punnett": {
          "title": "Punnett squares & sex determination",
          "words": [
              [
                  "Allele",
                  "Alternative form of the same gene, such as dominant B or recessive b"
              ],
              [
                  "Genotype",
                  "Genetic combination of alleles an organism carries, such as BB, Bb, or bb"
              ],
              [
                  "Phenotype",
                  "Observable physical characteristics produced by genotype and environment"
              ],
              [
                  "Homozygous",
                  "Having two identical alleles for a gene (BB or bb)"
              ],
              [
                  "Heterozygous",
                  "Having two different alleles for a gene (Bb); dominant allele is expressed"
              ]
          ],
          "qs": [
              {
                  "q": "Which parent determines the biological sex of a human baby, and why?",
                  "o": [
                      "Mother, because eggs carry either X or Y chromosomes",
                      "Father, because sperm carry either an X or a Y chromosome",
                      "Both equally, because eggs and sperm both carry Y chromosomes",
                      "Neither, because sex chromosomes form randomly after birth"
                  ],
                  "a": 1,
                  "e": "All eggs carry X, whereas half of sperm carry X and half carry Y."
              },
              {
                  "q": "Two heterozygous black mice (Bb × Bb) are crossed. What is the probability an offspring is white (bb)?",
                  "o": [
                      "0%",
                      "25%",
                      "50%",
                      "75%"
                  ],
                  "a": 1,
                  "e": "Bb × Bb gives 1 BB : 2 Bb : 1 bb, so 1 in 4 (25%) are homozygous recessive bb."
              }
          ]
      },
      "codom": {
          "title": "Codominance, X-linkage & pedigrees",
          "words": [
              [
                  "Codominance",
                  "Both alleles are expressed together in the heterozygote phenotype"
              ],
              [
                  "ABO blood alleles",
                  "Iᴬ and Iᴮ are codominant; both are dominant over recessive Iᴼ"
              ],
              [
                  "X-linked recessive",
                  "Gene carried on the X chromosome; males (XY) cannot be carriers (beyond 4BI1)"
              ],
              [
                  "Carrier",
                  "Heterozygous individual carrying a recessive allele without showing the condition"
              ],
              [
                  "Pedigree diagram",
                  "Family tree using circles for females, squares for males, shaded if affected"
              ]
          ],
          "qs": [
              {
                  "q": "In a pedigree chart, two unaffected parents have an affected child. What does this prove about the allele?",
                  "o": [
                      "It is dominant and one parent is homozygous dominant",
                      "It is recessive and both parents are heterozygous carriers",
                      "It is codominant with three alleles",
                      "It must be carried only on the Y chromosome"
                  ],
                  "a": 1,
                  "e": "Unaffected parents can only hide and pass on the allele if it is recessive. Both are then carriers (except in X-linked traits, where the father is not)."
              },
              {
                  "q": "Beyond 4BI1: a carrier female for X-linked haemophilia (XᴴXʰ) and an unaffected male (XᴴY) have a son. What is the chance the son has haemophilia?",
                  "o": [
                      "0%",
                      "25%",
                      "50%",
                      "100%"
                  ],
                  "a": 2,
                  "e": "Sons receive Y from dad and either Xᴴ or Xʰ from mum, giving a 50% chance of XʰY."
              }
          ]
      },
      "evolution": {
          "title": "Variation, natural selection & GM",
          "words": [
              [
                  "Continuous variation",
                  "Smooth range, like height: many genes and environment (name beyond 4BI1)"
              ],
              [
                  "Discontinuous variation",
                  "Distinct categories, like ABO blood group: few genes (name beyond 4BI1)"
              ],
              [
                  "Natural selection",
                  "Better-adapted individuals survive and breed, increasing favourable allele frequency"
              ],
              [
                  "Restriction enzyme",
                  "Enzyme that cuts DNA at specific sites to isolate a gene and open a plasmid"
              ],
              [
                  "DNA ligase",
                  "Enzyme that joins a cut gene into a plasmid vector to make recombinant DNA"
              ]
          ],
          "qs": [
              {
                  "q": "Which enzymes cut out the human insulin gene and join it into a bacterial plasmid?",
                  "o": [
                      "Amylase cuts DNA; lipase joins the plasmid",
                      "Restriction enzyme cuts DNA; DNA ligase joins the recombinant plasmid",
                      "DNA ligase cuts DNA; restriction enzyme joins the plasmid",
                      "Protease cuts DNA; catalase seals the bacterial cell wall"
                  ],
                  "a": 1,
                  "e": "Restriction enzymes act as molecular scissors and DNA ligase acts as molecular glue."
              },
              {
                  "q": "How do bacteria evolve antibiotic resistance by natural selection?",
                  "o": [
                      "Antibiotics intentionally trigger bacteria to design a resistance gene",
                      "Bacteria choose to mutate after meeting the antibiotic so they survive",
                      "A random pre-existing mutation lets resistant bacteria survive, reproduce, and pass on the allele",
                      "Body cells in patients mutate and transfer resistance genes to bacteria"
                  ],
                  "a": 2,
                  "e": "Mutations are random and pre-existing; antibiotics act as a selection pressure raising the resistant allele frequency."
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
