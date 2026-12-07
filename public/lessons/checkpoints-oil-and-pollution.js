/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'oil-and-pollution';
  var TTS_LANG = 'en-GB';
  var CP = {
    cold: {
      title: "Cold open",
      words: [
        ["Hydrocarbon", "Compound containing hydrogen and carbon atoms ONLY, never oxygen."],
        ["Intermolecular forces", "Weak attractions between neighbouring molecules overcome during boiling."],
        ["Column temperature gradient", "Hot at the bottom and progressively cooler towards the top."],
        ["Bromine water result", "Alkenes turn orange bromine water colourless, never write clear."]
      ],
      qs: [
        { q: "Why did Beaker reject Neel's claim that ethanol (C₂H₅OH) is a hydrocarbon?", o: ["Because ethanol is a liquid at room temperature", "Because hydrocarbons contain hydrogen and carbon atoms ONLY, and ethanol contains oxygen", "Because ethanol has too few carbon atoms to burn", "Because hydrocarbons must contain a C=C double bond"], a: 1, e: "A hydrocarbon contains hydrogen and carbon atoms ONLY — ethanol contains an oxygen atom as well, so it is not a hydrocarbon." },
        { q: "Which correction did Spark make to Neel's upside-down fractionating column and bromine water label?", o: ["Columns are cool at the bottom and bromine water turns clear", "Columns are hot at the bottom, cool at the top, and alkenes turn bromine water colourless", "Columns stay at 25 °C throughout and alkanes turn bromine water colourless", "Columns crack covalent bonds and catalytic converters stop CO₂ emissions"], a: 1, e: "Fractionating columns are hot at the bottom (~350 °C) and cool at the top (~25 °C), and alkenes turn orange bromine water colourless (never say 'clear')." }
      ]
    },
    alkanes: {
      title: "Crude oil, hydrocarbons & alkanes",
      words: [
        ["Crude oil", "Finite mixture of hydrocarbons formed from ancient marine plankton without oxygen."],
        ["Alkanes", "Saturated hydrocarbons with single C–C covalent bonds only, formula CₙH₂ₙ₊₂."],
        ["First four alkanes", "Methane, ethane, propane, and butane: Monkeys Eat Peeled Bananas."],
        ["Viscosity", "Measure of how thick and resistant to pouring a liquid is."],
        ["Chain-length trend", "Longer chains raise boiling point and viscosity while lowering flammability."],
        ["Boiling vs cracking", "Boiling overcomes intermolecular forces; cracking snaps covalent bonds above 500 °C."]
      ],
      qs: [
        { q: "Octane is an alkane with 8 carbon atoms per molecule. What is its molecular formula, and how does it compare with butane (C₄H₁₀)?", o: ["C₈H₁₆; lower boiling point and lower viscosity", "C₈H₁₈; lower boiling point and higher flammability", "C₈H₁₈; higher boiling point and higher viscosity", "C₈H₂₀; identical boiling point to butane"], a: 2, e: "Using CₙH₂ₙ₊₂ with n = 8 gives 2(8) + 2 = 18 hydrogens (C₈H₁₈). Its longer chain gives stronger intermolecular forces, raising boiling point and viscosity." },
        { q: "When liquid pentane (C₅H₁₂) boils into a gas at 36 °C, what actually breaks?", o: ["The strong covalent C–C bonds inside each pentane molecule", "The weak intermolecular forces between neighbouring pentane molecules", "The carbon atoms split into hydrogen atoms", "Only the covalent C–H bonds on the end carbons"], a: 1, e: "Boiling is a physical change that only overcomes weak intermolecular forces between intact molecules — breaking covalent bonds requires cracking above 500 °C." }
      ]
    },
    distill: {
      title: "Fractional distillation of crude oil",
      words: [
        ["Fractional distillation", "Physical separation of crude oil hydrocarbons using their different boiling points."],
        ["Fraction", "Mixture of hydrocarbons with similar chain lengths and boiling points."],
        ["Six crude oil fractions", "Top to bottom: refinery gases, petrol, kerosene, diesel, fuel oil, bitumen."],
        ["Kerosene and bitumen", "Kerosene fuels jet aircraft; sticky bottom bitumen surfaces roads and roofs."],
        ["Column downward trend", "Moving downwards increases chain length, boiling point, viscosity, and dark colour."]
      ],
      qs: [
        { q: "In a fractionating column with trays at 340 °C, 260 °C, 180 °C, 80 °C, and 20 °C, where does octane (b.p. 126 °C) condense?", o: ["At the 260 °C tray (diesel zone)", "At the 180 °C tray (kerosene zone)", "At the 80 °C tray (petrol zone)", "It exits the very top as refinery gas"], a: 2, e: "Octane vapour rises past 340 °C, 260 °C, and 180 °C until it reaches a tray cooler than 126 °C — condensing at the 80 °C petrol tray." },
        { q: "Which statement accurately describes a fraction such as petrol leaving the fractionating column?", o: ["It is a single pure compound formed by breaking covalent C–C bonds", "It is still a mixture of hydrocarbons with similar boiling points separated physically", "It is collected from the hottest bottom tray because it has the highest viscosity", "It contains only alkanes with more than 35 carbon atoms"], a: 1, e: "Fractional distillation is a purely physical separation, and each collected fraction is still a mixture of similar-length hydrocarbons (petrol contains over 100 from C₅ to C₁₀)." }
      ]
    },
    cracking: {
      title: "Cracking & testing for alkenes",
      words: [
        ["Cracking", "Thermal decomposition breaking long low-demand alkanes into shorter alkanes plus alkenes."],
        ["Catalytic vs steam cracking", "Catalytic uses hot alumina/zeolite at 500–600 °C; steam uses 800–900 °C."],
        ["Alkenes", "Unsaturated hydrocarbons containing a reactive C=C double bond, general formula CₙH₂ₙ."],
        ["Monomers and polymers", "Small alkene molecules like ethene join together to make plastics."],
        ["Bromine water test", "Turns orange to colourless with alkenes; stays orange with saturated alkanes."]
      ],
      qs: [
        { q: "Tetradecane (C₁₄H₃₀) is cracked into octane (C₈H₁₈) and one molecule of an alkene X. What is the molecular formula of X?", o: ["C₆H₁₄", "C₆H₁₂", "C₅H₁₀", "C₂H₄"], a: 1, e: "Conserving atoms: 14 − 8 = 6 carbons and 30 − 18 = 12 hydrogens → C₆H₁₂ (hexene), matching the alkene general formula CₙH₂ₙ." },
        { q: "Unlabelled bottles hold colourless hexane (C₆H₁₄) and hexene (C₆H₁₂). What happens when each is shaken with orange bromine water?", o: ["Hexene turns orange bromine water colourless; hexane leaves it orange", "Hexane turns orange bromine water colourless; hexene leaves it orange", "Both liquids turn orange bromine water clear immediately", "Neither liquid reacts because both contain only C and H"], a: 0, e: "Unsaturated hexene contains a reactive C=C double bond that adds bromine, turning orange bromine water colourless; saturated hexane stays orange." }
      ]
    },
    combust: {
      title: "Complete & incomplete combustion",
      words: [
        ["Complete combustion", "Burning fuel in excess oxygen, producing carbon dioxide, water, maximum energy."],
        ["C → H → O order", "Balance combustion carbon first, hydrogen second, and oxygen molecules last."],
        ["Incomplete combustion", "Burning fuel in limited oxygen, producing toxic carbon monoxide, soot, water."],
        ["Carbon monoxide (CO)", "Colourless, odourless toxic gas binding haemoglobin ~200× tighter than oxygen."],
        ["Soot particulates (C)", "Tiny carbon particles causing global dimming, blackened stone, and asthma."]
      ],
      qs: [
        { q: "Using the C → H → O method to balance the complete combustion of propane (C₃H₈ + ?O₂ → 3CO₂ + 4H₂O), how many O₂ molecules are needed?", o: ["3", "4", "5", "10"], a: 2, e: "The right-hand side contains 3(2) + 4(1) = 6 + 4 = 10 oxygen atoms, which equals 5 molecules of O₂ (C₃H₈ + 5O₂ → 3CO₂ + 4H₂O)." },
        { q: "Why is carbon monoxide (CO) from incomplete combustion uniquely dangerous inside homes?", o: ["It smells strongly of rotten eggs and causes acid rain in bedrooms", "It is colourless and odourless, binding haemoglobin ~200× tighter than oxygen and blocking O₂ transport", "It lowers the boiling point of water inside gas boilers", "It reflects sunlight indoors causing global dimming"], a: 1, e: "Carbon monoxide gives no warning because it is colourless and odourless, and it binds tightly to haemoglobin in red blood cells so oxygen cannot reach body cells." }
      ]
    },
    pollute: {
      title: "Acid rain, greenhouse gases & solutions",
      words: [
        ["Sulfur dioxide (SO₂)", "Acid rain gas from sulfur impurities inside coal and diesel fuel."],
        ["Nitrogen oxides (NOₓ)", "Acid rain gases from air N₂ and O₂ reacting in hot engines."],
        ["Enhanced greenhouse effect", "CO₂ and CH₄ trap outgoing long-wavelength infrared heat, driving global warming."],
        ["Desulfurisation", "Removing sulfur from fuels before burning; IMO 2020 cut ship sulfur 3.5%→0.5%."],
        ["Catalytic converter", "Converts toxic CO and NO into CO₂ and N₂; still emits CO₂."]
      ],
      qs: [
        { q: "A student claims removing all sulfur from petrol will completely prevent car exhausts from causing acid rain. Why is this incorrect?", o: ["Because removing sulfur increases carbon monoxide emissions", "Because hot car engines still force atmospheric N₂ and O₂ to react into acid-rain-causing NOₓ", "Because carbon dioxide from petrol is the main cause of acid rain", "Because petrol naturally contains nitrogen impurities that form acid rain"], a: 1, e: "Low-sulfur fuel prevents SO₂, but high engine temperatures still make nitrogen (78%) and oxygen (21%) from the air react to form NOₓ, which also causes acid rain." },
        { q: "A three-way catalytic converter runs 2CO + 2NO → 2CO₂ + N₂, cutting CO and NOₓ by over 90%. Why does it NOT stop global warming?", o: ["Because nitrogen gas (N₂) destroys the ozone layer", "Because it produces sulfur dioxide in the honeycomb", "Because one of its products is carbon dioxide (CO₂), which is still a greenhouse gas", "Because it increases incomplete combustion inside the engine"], a: 2, e: "Although catalytic converters eliminate toxic CO and acid-rain-causing NO, they still emit CO₂ — a greenhouse gas that traps outgoing infrared heat." }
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
