/* Scene checkpoints: after each teaching scene, pause, recap key words, and ask 2 quick MCQs.
   Self-contained add-on for Beaker Breakers Ep 4 (The Periodic Table & Atomic Structure). */
(function () {
  'use strict';
  var TOPIC_ID = 'periodic-table';
  var TTS_LANG = 'en-GB';
  var CP = {
    cold: {
      title: "The Potassium Panic",
      words: [
        ["Atomic number", "Number of protons in the nucleus; uniquely identifies each chemical element."],
        ["Electron shells", "Layered energy levels around the nucleus filling 2, 8, 8, 2 up to calcium."],
        ["Helium exception", "Helium's 2 electrons completely fill shell 1, placing it in Group 0."],
        ["Inert", "Unreactive because the atom already has a full outer electron shell."]
      ],
      qs: [
        {
          q: "Why does helium (2 electrons) belong in Group 0 rather than Group 2?",
          o: [
            "It is a metal with a high melting point",
            "Its 2 electrons completely fill its first shell, making it inert",
            "It has 2 neutrons and 8 outer electrons",
            "It reacts violently with water like potassium"
          ],
          a: 1,
          e: "Helium's 2 electrons completely fill its first shell, giving it a stable, unreactive full outer shell like neon and argon in Group 0."
        },
        {
          q: "What is the correct electronic configuration of potassium (atomic number 19)?",
          o: ["2, 8, 9", "2, 9, 8", "2, 8, 8, 1", "2, 8, 7, 2"],
          a: 2,
          e: "Up to calcium (Z = 20), shells fill in the 2, 8, 8, 2 pattern: 2 + 8 + 8 + 1 = 19, putting potassium in Group 1, Period 4."
        }
      ]
    },
    atoms: {
      title: "Atoms, isotopes & electron shells",
      words: [
        ["Proton", "Positively charged (+1) particle in the nucleus with relative mass 1."],
        ["Neutron", "Neutral (0 charge) particle in the nucleus with relative mass 1."],
        ["Electron", "Negatively charged (−1) particle in shells with negligible mass (≈ 1/1836)."],
        ["Mass number", "Total number of protons plus neutrons in an atom's nucleus."],
        ["Isotopes", "Atoms of the same element with equal protons but different neutrons."]
      ],
      qs: [
        {
          q: "A neutral atom of potassium has atomic number 19 and mass number 39. How many neutrons does it have?",
          o: ["19 neutrons", "20 neutrons", "39 neutrons", "58 neutrons"],
          a: 1,
          e: "Neutrons = mass number − atomic number = 39 − 19 = 20 neutrons (MAN rule)."
        },
        {
          q: "Element X is in Period 3 and Group 6. What are its electronic configuration and atomic number?",
          o: [
            "2, 8, 6 (atomic number 16)",
            "2, 6 (atomic number 8)",
            "2, 8, 8, 6 (atomic number 24)",
            "2, 8, 3 (atomic number 13)"
          ],
          a: 0,
          e: "Period 3 means 3 occupied shells (2, 8, ...) and Group 6 means 6 outer electrons → 2, 8, 6, totalling 2 + 8 + 6 = 16 (sulfur)."
        }
      ]
    },
    mendeleev: {
      title: "Mendeleev & metals vs non-metals",
      words: [
        ["Mendeleev's gaps", "Empty spaces left for undiscovered elements like gallium and germanium."],
        ["Malleable", "Can be hammered or rolled into thin sheets without shattering."],
        ["Ductile", "Can be pulled or drawn out into long thin wires."],
        ["Brittle", "Hard solid that shatters easily when hit, typical of non-metals."],
        ["Oxide pH", "Metals form basic oxides (pH > 7); non-metals form acidic oxides (pH < 7)."]
      ],
      qs: [
        {
          q: "Why did Mendeleev swap tellurium (mass 128) and iodine (mass 127) in his 1869 table?",
          o: [
            "He misread their atomic masses by mistake",
            "To keep elements with similar chemical properties in the same vertical group",
            "Because tellurium was a noble gas discovered in 1875",
            "Because iodine had fewer protons than tellurium"
          ],
          a: 1,
          e: "Mendeleev trusted chemical properties over strict mass order, placing iodine in Group 7 with the halogens — later proven right by proton numbers (Te = 52, I = 53)."
        },
        {
          q: "Element Y is a yellow solid that shatters when hammered, does not conduct electricity, and forms a pH 3 oxide. What is it?",
          o: [
            "A Group 1 alkali metal",
            "A transition metal",
            "A noble gas",
            "A non-metal (such as sulfur)"
          ],
          a: 3,
          e: "Being brittle, an electrical insulator, and forming an acidic oxide (pH 3 < 7) are classic properties of a non-metal like sulfur."
        }
      ]
    },
    alkali: {
      title: "Group 1: The alkali metals",
      words: [
        ["Alkali metals", "Reactive Group 1 metals (Li, Na, K) with 1 outer-shell electron."],
        ["Tarnish", "Shiny cut metal surface quickly turns dull grey by reacting with air."],
        ["Shielding", "Inner electron shells weaken nuclear attraction on the outer electron."],
        ["Metal hydroxide", "Alkaline product (pH 13–14) formed when an alkali metal reacts with water."],
        ["Group 1 trend", "Reactivity increases down Group 1, while melting points decrease down."]
      ],
      qs: [
        {
          q: "What are the two products when potassium reacts with cold water, and what flame colour appears?",
          o: [
            "Potassium oxide and oxygen; yellow flame",
            "Potassium hydroxide and hydrogen; lilac flame",
            "Potassium chloride and hydrogen; green flame",
            "Potassium hydroxide and oxygen; blue flame"
          ],
          a: 1,
          e: "Alkali metal + water → metal hydroxide + hydrogen (2K + 2H₂O → 2KOH + H₂), and potassium ignites with a characteristic lilac flame."
        },
        {
          q: "Why does reactivity increase going down Group 1 from lithium to potassium?",
          o: [
            "More shells weaken electrostatic attraction, so the outer electron is lost more easily",
            "Potassium has more outer electrons than lithium",
            "Melting points increase down Group 1, releasing extra heat",
            "Inner shells pull the outer electron closer to the nucleus"
          ],
          a: 0,
          e: "More occupied shells place the single outer electron further from the positive nucleus with more shielding, weakening electrostatic attraction so it is lost more easily."
        }
      ]
    },
    halogens: {
      title: "Group 7: Halogens & displacement",
      words: [
        ["Halogens", "Toxic Group 7 non-metals with 7 outer electrons forming −1 halide ions."],
        ["Diatomic", "Molecules made of two covalently bonded atoms in pairs (F₂, Cl₂, Br₂, I₂)."],
        ["Intermolecular forces", "Attractions between molecules that strengthen down Group 7, raising boiling points."],
        ["Displacement", "A more reactive halogen takes the place of a less reactive halogen in its halide solution."],
        ["Group 7 trend", "Boiling points increase down Group 7, while reactivity decreases down."]
      ],
      qs: [
        {
          q: "Bromine melts at −7 °C and boils at 59 °C. What is its physical state at 25 °C?",
          o: ["Solid", "Gas", "Liquid", "Plasma"],
          a: 2,
          e: "25 °C lies between bromine's melting point (−7 °C) and boiling point (59 °C), so bromine is a red-brown liquid at room temperature."
        },
        {
          q: "What happens when pale green chlorine water (Cl₂) is added to colourless potassium iodide (KI) solution?",
          o: [
            "No reaction occurs because iodine is more reactive than chlorine",
            "The solution turns brown as chlorine displaces iodine (Cl₂ + 2KI → 2KCl + I₂)",
            "The solution turns lilac as potassium metal forms",
            "A white precipitate of solid chlorine settles out"
          ],
          a: 1,
          e: "Chlorine is higher and more reactive than iodine in Group 7, so it displaces iodine from KI solution, turning the colourless liquid brown."
        }
      ]
    },
    nobles: {
      title: "Group 0 & the master trend map",
      words: [
        ["Noble gases", "Colourless, odourless, unreactive Group 0 gases (He, Ne, Ar, Kr, Xe)."],
        ["Monatomic", "Exists as single, unbonded atoms rather than paired molecules."],
        ["Full outer shell", "Stable electron arrangement (He: 2; Ne: 2,8; Ar: 2,8,8) preventing reactions."],
        ["Group 0 trend", "Boiling points and densities increase going down Group 0."]
      ],
      qs: [
        {
          q: "Why is helium used to fill airships and party balloons instead of hydrogen?",
          o: [
            "Helium is denser than air and burns slowly",
            "Helium has low density and is non-flammable due to its full outer shell",
            "Helium forms diatomic molecules that never leak",
            "Helium turns universal indicator purple when heated"
          ],
          a: 1,
          e: "Helium has low density and a full outer shell, making it completely non-flammable — unlike explosively flammable hydrogen."
        },
        {
          q: "Why is it more accurate to say Group 0 elements have a 'full outer shell' than '8 outer electrons'?",
          o: [
            "Neon has 10 outer electrons instead of 8",
            "Argon has only 6 outer electrons",
            "Helium's full first shell holds 2 electrons, not 8",
            "Noble gases have no electron shells at all"
          ],
          a: 2,
          e: "Helium has only 2 electrons, which completely fill its first shell — saying 'a full outer shell' covers helium as well as neon, argon, and heavier noble gases."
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
