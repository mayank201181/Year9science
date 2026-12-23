/* Scene checkpoints: after each teaching scene, pause, recap key words, and ask 2 quick MCQs.
   Year 9 Science (Beaker Breakers) Ep 2 — DNA, Variation & Evolution. */
(function () {
  'use strict';
  var TOPIC_ID = 'dna-and-evolution';
  var TTS_LANG = 'en-GB';
  var CP = {
    cold: {
      title: 'Cold open: The Moth That Chose To Turn Black',
      words: [
        ['DNA', 'coiled chemical code inside cell nuclei carrying genetic instructions'],
        ['Gametes', 'sex cells (sperm and egg) with half the chromosomes of a body cell (23, not 46, in humans; other species differ)'],
        ['Independent probability', 'each fertilisation is a fresh chance, not affected by earlier children'],
        ['Natural selection', 'pre-existing genetic variants survive and breed; individuals never choose to adapt']
      ],
      qs: [
        {
          q: 'What would go wrong if human sperm and egg each carried 46 chromosomes?',
          o: [
            'Cells would lose all DNA',
            'Chromosome counts would double every generation (46 → 92 → 184 → 368)',
            'Every baby would have identical traits',
            'Fertilisation could only happen in plants'
          ],
          a: 1,
          e: 'If gametes did not halve the count to 23 each, fertilisation would double chromosome numbers every generation.'
        },
        {
          q: 'Can an individual pale peppered moth decide to turn black when tree bark gets sooty?',
          o: [
            'Yes, if it needs camouflage fast',
            'Yes, after eating dark lichen',
            'No — an individual cannot choose to rewrite its own DNA',
            'Only during winter'
          ],
          a: 2,
          e: 'An individual organism cannot rewrite its DNA on command; dark variants must already exist from random mutation.'
        }
      ]
    },
    dna: {
      title: 'Chromosomes, genes & the DNA double helix',
      words: [
        ['Size hierarchy', 'Cell → Nucleus → Chromosomes → DNA → Genes → Bases'],
        ['Diploid vs Haploid', 'human body cells have 46 (23 pairs); gametes have 23 single chromosomes'],
        ['Gene', 'short section of DNA on a chromosome coding for a specific protein'],
        ['Complementary base pairing', 'Adenine pairs with Thymine (A–T); Cytosine pairs with Guanine (C–G)'],
        ['Chargaff’s Rule', '%A equals %T and %C equals %G, totalling 100%'],
        ['Photo 51 (1952)', 'Rosalind Franklin’s X-ray image proving DNA is a helix; helped Watson and Crick']
      ],
      qs: [
        {
          q: 'A chimpanzee body cell contains 48 chromosomes. How many chromosomes are inside a chimpanzee sperm cell?',
          o: ['96', '48', '24', '12'],
          a: 2,
          e: 'Sperm cells are haploid gametes carrying half the body-cell number: 48 ÷ 2 = 24 chromosomes.'
        },
        {
          q: 'A sample of double-stranded DNA contains 22% Adenine (A). What percentage is Cytosine (C)?',
          o: ['22%', '28%', '56%', '78%'],
          a: 1,
          e: '%T = %A = 22%, so %A + %T = 44%. The remaining 56% splits equally between C and G: 56% ÷ 2 = 28%.'
        }
      ]
    },
    variation: {
      title: 'Inherited, environmental & variation graphs',
      words: [
        ['Interspecific vs Intraspecific', 'variation between different species versus variation within the same species'],
        ['Inherited variation', 'traits passed strictly via DNA in gametes, such as ABO blood group'],
        ['Environmental variation', 'traits acquired from surroundings or injury, like scars and language; not inherited'],
        ['Continuous variation', 'any value in a range (height, hand span); plotted as a histogram'],
        ['Discontinuous variation', 'distinct categories with no intermediates (blood group); plotted as a bar chart']
      ],
      qs: [
        {
          q: 'Identical twins Maya and Sara share 100% identical DNA, yet Maya is 3 cm taller. What controls human height?',
          o: [
            'Inherited genes only',
            'Environmental factors only',
            'Both inherited genes and environmental factors',
            'Neither genes nor environment'
          ],
          a: 2,
          e: 'Height is controlled by both genes and environment (such as nutrition, sleep, and health).'
        },
        {
          q: 'A class measures hand span in millimetres across 120 students. Which variation type and graph match this data?',
          o: [
            'Continuous variation; histogram with touching bars',
            'Discontinuous variation; histogram with touching bars',
            'Continuous variation; bar chart with gaps',
            'Discontinuous variation; bar chart with gaps'
          ],
          a: 0,
          e: 'Hand span can take any numerical value in a range, so it is continuous variation plotted as a histogram.'
        }
      ]
    },
    punnett: {
      title: 'Alleles, dominance & Punnett squares',
      words: [
        ['Alleles', 'different versions of the same gene, such as B and b'],
        ['Dominant allele', 'capital letter (B); expressed in phenotype with just one copy'],
        ['Recessive allele', 'lower-case letter (b); expressed only when two copies (bb) are present'],
        ['Genotype', 'the pair of alleles an organism carries, such as BB, Bb, or bb'],
        ['Phenotype', 'the observable physical characteristic expressed, such as brown or blue eyes'],
        ['Homozygous vs Heterozygous', 'two identical alleles (BB or bb) versus two different alleles (Bb)']
      ],
      qs: [
        {
          q: 'In pea plants, tall (T) is dominant over short (t). Crossing Tt × tt gives what percentage probability of a short plant?',
          o: ['0%', '25%', '50%', '75%'],
          a: 2,
          e: 'Tt × tt produces Tt, Tt, tt, tt — 2 out of 4 squares are tt (short), which is 50% (1 : 1 ratio).'
        },
        {
          q: 'Two heterozygous brown-eyed parents (Bb × Bb) have three brown-eyed children. What is the probability their fourth child has blue eyes (bb)?',
          o: [
            '100% — guaranteed by the 3 : 1 ratio',
            '75%',
            '50%',
            '25% — each fertilisation is independent'
          ],
          a: 3,
          e: 'Every fertilisation is an independent genetic coin toss, so the probability of bb remains 25% (1 in 4).'
        }
      ]
    },
    selection: {
      title: "Darwin's theory of natural selection",
      words: [
        ['Evolution', 'gradual change in inherited characteristics of a population over many generations'],
        ['Mutation', 'a random change in DNA base sequence creating brand-new alleles'],
        ['V-C-S-R-G', 'Variation, Competition, Survival, Reproduction (alleles), Generations — five natural selection steps'],
        ['Antibiotic resistance', 'resistant bacteria mutants survive antibiotics and multiply; never write immune'],
        ['Darwin vs Lamarck', 'pre-existing inherited variation is selected; acquired lifetime traits are not inherited']
      ],
      qs: [
        {
          q: 'On dark tree trunks, 120 light moths (75% eaten) and 80 dark moths (25% eaten) face birds. What percentage of surviving moths are dark?',
          o: ['40%', '50%', '66.7%', '75%'],
          a: 2,
          e: '30 light and 60 dark moths survive (90 total). Dark survivors = (60 ÷ 90) × 100% = 66.7%.'
        },
        {
          q: 'Which statement correctly explains how bacteria evolve resistance to an antibiotic?',
          o: [
            'Bacteria choose to mutate when they sense the antibiotic',
            'Bacteria become immune after learning to block the drug',
            'A random mutation creates resistant bacteria that survive, reproduce, and pass on the allele',
            'Antibiotics change bacterial DNA on purpose'
          ],
          a: 2,
          e: 'Random mutation creates resistant bacteria first; antibiotics kill non-resistant cells while resistant mutants survive and pass on resistance alleles.'
        }
      ]
    },
    fossils: {
      title: 'Fossils, extinction & protecting biodiversity',
      words: [
        ['Fossil formation', 'mineral replacement, trace impressions, or no-decay preservation (amber, ice, peat bogs)'],
        ['Sedimentary rock strata', 'layers where fossils form; deeper undisturbed layers hold older fossils'],
        ['Incomplete fossil record', 'early life was soft-bodied and decayed; geological activity destroyed rocks'],
        ['Extinction (H-C-P-D-C)', 'permanent loss of every individual: Habitat, Climate, Predators, Diseases, Competitors'],
        ['Biodiversity', 'variety of living species and genes keeping ecosystems stable and supplying medicines'],
        ['Seed & gene banks', 'store seeds (−18 °C) or frozen gametes in liquid nitrogen to protect rare alleles']
      ],
      qs: [
        {
          q: 'A wetland originally supported 80 native bird species, but after drainage only 52 remained. What was the percentage decrease?',
          o: ['28%', '35%', '52%', '65%'],
          a: 1,
          e: 'Species lost = 80 − 52 = 28. Percentage decrease = (28 ÷ 80) × 100% = 35%.'
        },
        {
          q: 'How did the Chicxulub asteroid impact 66 million years ago wipe out non-avian dinosaurs far from the crater?',
          o: [
            'Lava flooded every continent instantly',
            'Dust clouds blocked sunlight, stopping photosynthesis and collapsing global food chains',
            'Oxygen levels doubled across the atmosphere',
            'It only killed marine trilobites'
          ],
          a: 1,
          e: 'Atmospheric dust blocked sunlight globally, stopping photosynthesis so plants died and food chains collapsed.'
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
