/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'making-and-purifying';
  var TTS_LANG = 'en-GB';
  var CP = {
    cold: {
      title: "Cold open",
      words: [
        ["Soluble salt", "Ionic compound that dissolves in water, made by neutralising an acid."],
        ["Chemically pure", "Contains only a single element or a single compound, nothing else."],
        ["Retention factor (Rf)", "Ratio between 0 and 1 with no units showing dye travel."],
        ["Lit vs glowing splint", "Lit splint tests hydrogen (pop); glowing splint tests oxygen (relights)."]
      ],
      qs: [
        { q: "Why will Neel's copper wire NOT produce copper(II) sulfate crystals in dilute sulfuric acid?", o: ["Because sulfuric acid only forms chloride salts", "Because unreactive copper metal does not react with dilute sulfuric acid", "Because copper dissolves too rapidly and boils over", "Because copper must be tested with a glowing splint first"], a: 1, e: "Copper sits below hydrogen in the reactivity series, so copper metal does not react with dilute sulfuric acid — use insoluble copper(II) oxide or carbonate instead." },
        { q: "Neel records an Rf value of 1.54 cm from his pen-line chromatogram. Which statement explains why this result is impossible?", o: ["Rf must be measured in millimetres instead of centimetres", "Rf values are always between 0 and 1 with no units", "Rf values are always greater than 10 for coloured inks", "Pen ink always gives an exact Rf of 1.00"], a: 1, e: "A spot can never overtake the solvent carrying it, so Rf is always between 0 and 1 — and centimetre units cancel out completely." }
      ]
    },
    salts: {
      title: "Making soluble salts from acids",
      words: [
        ["Salt", "Ionic compound formed when acid H⁺ ions are replaced by metal ions."],
        ["Acid-to-salt endings", "Hydrochloric forms chlorides, sulfuric forms sulfates, and nitric forms nitrates."],
        ["Excess insoluble base", "Extra solid added so 100% of the acid reacts completely."],
        ["Residue vs filtrate", "Residue is trapped insoluble solid; filtrate is clear liquid passing through."],
        ["Crystallisation point", "Stage where gentle evaporation saturates solution so crystals form on cooling."],
        ["Titration", "Indicator method mixing exact acid and soluble alkali volumes without excess."]
      ],
      qs: [
        { q: "Which acid and insoluble solid react to make pure copper(II) nitrate crystals?", o: ["Sulfuric acid and copper metal", "Hydrochloric acid and copper(II) oxide", "Nitric acid and excess copper(II) oxide or copper(II) carbonate", "Nitric acid and excess zinc oxide"], a: 2, e: "Nitrate salts come from nitric acid, and copper metal would give off toxic nitrogen dioxide — so react nitric acid with excess insoluble copper(II) oxide or copper(II) carbonate." },
        { q: "Why should you evaporate a copper(II) sulfate filtrate gently over a water bath instead of boiling it fiercely to dryness?", o: ["Boiling dry causes spitting and drives off water of crystallisation into anhydrous powder", "Water baths keep unreacted black copper(II) oxide dissolved in the crystals", "Boiling dry turns blue copper(II) sulfate into insoluble copper metal", "Water baths make the crystals melt at a lower temperature"], a: 0, e: "Heating fiercely to dryness causes hot concentrated salt to spit and drives off water of crystallisation (turning crystals into dull anhydrous powder or decomposing them)." }
      ]
    },
    purity: {
      title: "Purity, heating curves & formulations",
      words: [
        ["Pure substance", "Single element or single compound with sharp, fixed melting and boiling points."],
        ["Mixture", "Two or more substances not chemically bonded, separable by physical methods."],
        ["Effect of impurities", "Lower melting point and raise boiling point, both over a range."],
        ["Formulation", "Mixture designed as a useful product with carefully measured component quantities."],
        ["Paint formulation", "Measured blend of solvent, binder/resin, pigment, and protective additives."]
      ],
      qs: [
        { q: "Pure paracetamol melts sharply at 169 °C. Sample A melts from 162 °C to 167 °C, and Sample C melts sharply at 136 °C. How should they be classified?", o: ["Both Sample A and Sample C are pure paracetamol", "Sample A is a different pure substance; Sample C is impure paracetamol", "Sample A is impure paracetamol; Sample C is a different pure substance", "Both samples are mixtures because neither melts at 100 °C"], a: 2, e: "Sample A melts below 169 °C over a 5 °C range (impure paracetamol), while Sample C melts sharply at one fixed temperature (136 °C), making it a different pure substance (aspirin)." },
        { q: "A 400 mg cold-relief tablet contains 300 mg of active paracetamol, 80 mg of starch binder, and 20 mg of lubricant. What percentage by mass is active paracetamol?", o: ["25%", "60%", "75%", "80%"], a: 2, e: "Total mass = 300 + 80 + 20 = 400 mg. Active percentage = (300 ÷ 400) × 100% = 75%." }
      ]
    },
    distill: {
      title: "Simple & fractional distillation",
      words: [
        ["Miscible liquids", "Liquids such as ethanol and water that mix completely into one layer."],
        ["Simple distillation", "Recovers a pure liquid solvent from a solution by boiling and condensing."],
        ["Distillate", "Pure condensed liquid collected in the receiving flask after distillation."],
        ["Liebig condenser rule", "Cold water enters at the bottom and leaves at the top."],
        ["Fractional distillation", "Separates miscible liquids using a glass-bead column; lowest boiling point first."]
      ],
      qs: [
        { q: "A flask holds a miscible liquid mixture of propanone (b.p. 56 °C) and water (b.p. 100 °C). Which separation method should be used, and which liquid is collected first?", o: ["Filtration; water is collected first", "Simple distillation; water (100 °C) is collected first", "Fractional distillation; propanone (56 °C) is collected first", "Fractional distillation; water (100 °C) is collected first"], a: 2, e: "Miscible liquids with different boiling points require fractional distillation, and the lower boiling point liquid (propanone, 56 °C < 100 °C) distils over first." },
        { q: "Why must cold water enter at the BOTTOM and leave at the TOP of a Liebig condenser?", o: ["So the cooling jacket fills completely and gives efficient counter-current cooling", "So hot vapour flows downwards into the tap water supply", "To raise the boiling point of the liquid inside the flask", "To stop the glass beads falling out of the condenser"], a: 0, e: "Entering at the bottom forces the cooling jacket to fill completely from bottom to top, keeping it full for maximum counter-current cooling." }
      ]
    },
    chroma: {
      title: "Paper chromatography & Rf values",
      words: [
        ["Stationary phase", "Chromatography paper (water trapped in cellulose fibres) that does not move."],
        ["Mobile phase", "Moving liquid solvent such as water or ethanol carrying dissolved dyes."],
        ["Pencil baseline", "Insoluble graphite start line drawn above the solvent level."],
        ["Solvent front", "Furthest point reached by the moving solvent, marked immediately in pencil."],
        ["Rf formula", "Distance moved by spot divided by distance moved by solvent front."]
      ],
      qs: [
        { q: "On a paper chromatogram, a blue dye spot moves 3.6 cm from the pencil baseline while the solvent front moves 8.0 cm. What is its Rf value?", o: ["2.22", "0.45 cm", "0.45", "0.28"], a: 2, e: "Rf = distance moved by spot ÷ distance moved by solvent = 3.6 ÷ 8.0 = 0.45, with no units (centimetres cancel)." },
        { q: "A black food dye produces only one spot at Rf = 0.40 in water. How can a chemist double-check whether it is truly pure or a hidden mixture?", o: ["Draw the baseline in pen ink instead of pencil", "Submerge the baseline completely below the water level", "Repeat the chromatogram using a different solvent such as ethanol", "Measure from the bottom edge of the paper instead of the baseline"], a: 2, e: "Two different dyes might share the same solubility in water; repeating the chromatogram in a different solvent such as ethanol can split a hidden mixture." }
      ]
    },
    gases: {
      title: "Chemical tests for common gases",
      words: [
        ["Hydrogen test (H₂)", "Lit burning splint at tube mouth burns with a squeaky pop."],
        ["Oxygen test (O₂)", "Glowing ember splint inserted into the tube relights into flame."],
        ["Carbon dioxide test (CO₂)", "Bubbled through limewater turns milky white as insoluble calcium carbonate forms."],
        ["Chlorine test (Cl₂)", "Damp blue litmus paper turns red then bleaches white in fume cupboard."],
        ["Two-part gas answer", "Always state both the exact test method and the positive observation."]
      ],
      qs: [
        { q: "Dilute hydrochloric acid is added to two unknown solids. Tube 1's gas turns limewater milky; Tube 2's gas gives a squeaky pop with a lit splint. What were the two solids?", o: ["Tube 1: reactive metal; Tube 2: metal carbonate", "Tube 1: metal carbonate (CO₂); Tube 2: reactive metal (H₂)", "Tube 1: copper metal (O₂); Tube 2: salt crystals (Cl₂)", "Both tubes contained insoluble copper(II) oxide"], a: 1, e: "Milky limewater confirms CO₂ (from acid + metal carbonate), and a squeaky pop with a lit splint confirms H₂ (from acid + reactive metal)." },
        { q: "Why must blue litmus paper be DAMP when testing for chlorine gas, and what colour sequence is seen?", o: ["Moisture lets chlorine form acidic HCl and bleaching HClO; turns red then bleaches white", "Water cools the glowing splint so it relights safely inside the tube", "Damp paper precipitates white calcium carbonate and turns permanently blue", "Dry paper explodes on contact with chlorine gas"], a: 0, e: "Chlorine dissolves in the moisture on damp litmus to form acidic HCl (turning it red) and bleaching HClO (which destroys the dye, bleaching it white)." }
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
