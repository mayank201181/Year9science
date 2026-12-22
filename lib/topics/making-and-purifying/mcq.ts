import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER M1 — Foundations & Core Recall (15 MCQs)
  // =========================================================================
  {
    id: "making-and-purifying-m1",
    title: "MCQ Paper 1: Salts, Purity, Separation & Gas Tests",
    questions: [
      {
        id: "making-and-purifying-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "making-soluble-salts",
        question:
          "Which salt is produced when dilute hydrochloric acid reacts with magnesium oxide?",
        options: [
          "Magnesium chloride",
          "Magnesium sulfate",
          "Magnesium nitrate",
          "Magnesium carbonate",
        ],
        answerIndex: 0,
        explanation:
          "Hydrochloric acid (HCl) always forms **chloride** salts, and the metal from magnesium oxide is magnesium, giving **magnesium chloride** (plus water). Sulfates come from sulfuric acid and nitrates come from nitric acid.",
        hints: [
          "Split salt naming into two halves: metal first, acid ending second.",
          "Salts made from hydrochloric acid always end in '-chloride'.",
        ],
      },
      {
        id: "making-and-purifying-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "making-soluble-salts",
        question:
          "What are the products when dilute sulfuric acid reacts with insoluble copper(II) carbonate?",
        options: [
          "Copper(II) sulfate and hydrogen gas only",
          "Copper(II) sulfate, water and carbon dioxide",
          "Copper(II) chloride, water and carbon dioxide",
          "Copper(II) sulfate and liquid water only",
        ],
        answerIndex: 1,
        explanation:
          "The general equation is **acid + metal carbonate → salt + water + carbon dioxide**. Sulfuric acid forms copper(II) sulfate, along with water and CO₂ gas (seen as fizzing). Metal oxides give salt and water only, while metals give salt and hydrogen.",
        hints: [
          "Recall the general word equation for acid + metal carbonate.",
          "Carbonates always release carbon dioxide gas in addition to salt and water.",
        ],
      },
      {
        id: "making-and-purifying-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "purity-formulations",
        question:
          "In chemistry, which statement accurately defines a **pure substance**?",
        options: [
          "A natural food or drink with zero artificial colours added",
          "A clear, colourless liquid that contains no suspended solids",
          "A single element or single compound not mixed with others",
          "A carefully measured mixture made for a specific practical job",
        ],
        answerIndex: 2,
        explanation:
          "Scientifically, a pure substance consists of **only one element or only one compound**. A carefully measured useful mixture describes a **formulation**, and clear colourless liquids like salt water are still mixtures.",
        hints: [
          "Separate everyday supermarket language ('pure juice') from scientific definitions.",
          "Think about how many different elements or compounds can be present.",
        ],
      },
      {
        id: "making-and-purifying-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "purity-formulations",
        question:
          "Which of the following is the best example of a **formulation**?",
        options: [
          "Pure distilled water boiled at 100 °C",
          "Solid oxygen frozen inside a laboratory",
          "A pure bar of 24-carat elemental gold",
          "House wall paint containing pigment, binder and solvent",
        ],
        answerIndex: 3,
        explanation:
          "A **formulation** is a mixture designed as a useful product with measured proportions of components. Wall paint combines pigment, binder, solvent and additives in precise ratios. Distilled water, oxygen and 24-carat gold are pure substances.",
        hints: [
          "A formulation must be a designed mixture, not a single element or compound.",
          "Look for a product where several ingredients each perform a different role.",
        ],
      },
      {
        id: "making-and-purifying-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "distillation-chromatography",
        question:
          "Why must the starting baseline on a paper chromatogram be drawn in **pencil** rather than pen ink?",
        options: [
          "Pencil graphite speeds up the rising solvent front",
          "Pencil graphite is insoluble and will not dissolve or run",
          "Pen ink absorbs water and stops capillary action completely",
          "Pen ink reacts chemically to destroy the paper fibres",
        ],
        answerIndex: 1,
        explanation:
          "Pencil lead is made of **graphite**, which is insoluble in water and organic solvents, so the baseline stays put. Pen ink contains soluble dyes that would dissolve, travel up the paper and contaminate the chromatogram.",
        hints: [
          "Think about what happens to ink dyes when solvent touches them.",
          "Graphite does not dissolve in the mobile phase.",
        ],
      },
      {
        id: "making-and-purifying-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "chemical-gas-tests",
        question:
          "What is the positive result when a **lit splint** is held at the mouth of a test tube containing **hydrogen** gas?",
        options: [
          "The gas burns rapidly with a squeaky pop",
          "The splint goes out and limewater turns milky",
          "The glowing ember bursts brightly back into flame",
          "Damp blue litmus turns red and bleaches white",
        ],
        answerIndex: 0,
        explanation:
          "Hydrogen mixes with oxygen in the air and ignites explosively when touched by a **lit splint**, producing a characteristic **squeaky pop** ({{2H_2 + O_2 -> 2H_2O}}). Relighting a glowing splint is the test for oxygen.",
        hints: [
          "Remember the mnemonic: H-Pop, O-Glow, C-Lime, Cl-Bleach.",
        ],
      },
      {
        id: "making-and-purifying-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "chemical-gas-tests",
        question:
          "Which reagent and positive observation confirm the presence of **carbon dioxide** gas?",
        options: [
          "Hold a lit wooden splint; it gives a squeaky pop",
          "Insert a glowing splint; the ember bursts into flame",
          "Hold damp blue litmus paper; it bleaches completely white",
          "Bubble through clear limewater; it turns milky white",
        ],
        answerIndex: 3,
        explanation:
          "Bubbling carbon dioxide through **limewater** (aqueous calcium hydroxide) forms an insoluble white precipitate of calcium carbonate, turning the clear solution **milky/cloudy white**.",
        hints: [
          "Think about the liquid solution used in a test tube with a delivery tube.",
        ],
      },
      {
        id: "making-and-purifying-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "When making copper(II) sulfate crystals from dilute sulfuric acid and insoluble copper(II) oxide, why is the copper(II) oxide added **in excess**?",
        options: [
          "To make the final crystals grow much larger during cooling",
          "To lower the boiling point so the water evaporates faster",
          "To ensure every drop of sulfuric acid reacts completely",
          "To make the blue salt solution turn into a solid immediately",
        ],
        answerIndex: 2,
        explanation:
          "Adding insoluble copper(II) oxide **in excess** guarantees that all the sulfuric acid is completely neutralised so no corrosive unreacted acid remains in the solution. The leftover solid oxide is then easily filtered off.",
        hints: [
          "Imagine what would stay dissolved in the water if you did not add enough copper(II) oxide.",
          "Unreacted acid cannot be filtered out, whereas unreacted insoluble solid can.",
        ],
      },
      {
        id: "making-and-purifying-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "A dye spot travels **3.0 cm** from the pencil baseline while the solvent front travels **6.0 cm** from the same baseline. What is the {{R_f}} value of the dye?",
        options: ["0.50", "2.00", "0.50 cm", "3.00"],
        answerIndex: 0,
        explanation:
          "{{R_f = " + '"distance moved by spot" / "distance moved by solvent"' + " = 3.0 / 6.0 = 0.50}}. Because both distances are in cm, the units cancel, so {{R_f}} has **no units** (not '0.50 cm') and is always between 0 and 1 (never 2.00).",
        hints: [
          "Use the formula Rf = distance moved by spot ÷ distance moved by solvent.",
          "Check whether Rf values ever carry units like cm.",
        ],
      },
      {
        id: "making-and-purifying-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "purity-formulations",
        question:
          "Pure water melts at 0 °C and boils at 100 °C. What happens to these temperatures when common salt is dissolved in the water?",
        options: [
          "Melting point rises above 0 °C and boiling point falls",
          "Both melting point and boiling point remain exactly fixed",
          "Both melting point and boiling point drop by 5 °C",
          "Melting point falls below 0 °C and boiling point rises",
        ],
        answerIndex: 3,
        explanation:
          "Dissolved impurities widen the liquid range: they **lower** the melting/freezing point below 0 °C (which is why salt melts icy roads) and **raise** the boiling point above 100 °C, causing state changes over a temperature range.",
        hints: [
          "Think about why rock salt is spread on snowy roads in winter.",
          "Impurities push the melting point DOWN and the boiling point UP.",
        ],
      },
      {
        id: "making-and-purifying-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "In a Liebig condenser used during distillation, how should the cold cooling water flow?",
        options: [
          "In at the top opening and out at the bottom opening",
          "In at the bottom opening and out at the top opening",
          "Poured directly into the boiling flask with the salt",
          "Held motionless inside a sealed glass tube with no flow",
        ],
        answerIndex: 1,
        explanation:
          "Cold water enters at the **bottom** and leaves at the **top**. Filling against gravity ensures the cooling jacket stays completely full of water (no air pockets) and gives efficient counter-current cooling.",
        hints: [
          "Imagine pouring water into the top of an angled open tube: would it fill the whole jacket?",
          "Entering at the lower end forces air out of the top so the jacket stays full.",
        ],
      },
      {
        id: "making-and-purifying-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        question:
          "Which observation correctly identifies **chlorine** gas using damp blue litmus paper?",
        options: [
          "Turns green immediately and catches fire with a pop",
          "Stays bright blue and turns clear limewater milky",
          "Turns red first and then bleaches completely white",
          "Turns dark purple and relights a glowing splint",
        ],
        answerIndex: 2,
        explanation:
          "Chlorine dissolves in the moisture on **damp blue litmus paper** to form an acidic solution (turning blue litmus **red**) that contains bleaching hypochlorous acid (which then **bleaches the paper white**).",
        hints: [
          "Chlorine forms both an acid and a bleach when it dissolves in water.",
          "Look for a two-stage colour change ending in white.",
        ],
      },
      {
        id: "making-and-purifying-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "Which pair of reactants will **NOT** react to produce copper(II) chloride?",
        options: [
          "Dilute hydrochloric acid and copper(II) oxide",
          "Dilute hydrochloric acid and copper(II) carbonate",
          "Dilute hydrochloric acid and copper(II) hydroxide",
          "Dilute hydrochloric acid and pure copper metal",
        ],
        answerIndex: 3,
        explanation:
          "Copper metal sits **below hydrogen** in the reactivity series, so it cannot displace hydrogen from dilute hydrochloric acid. Copper(II) oxide, hydroxide, and carbonate all undergo neutralisation with HCl to form copper(II) chloride.",
        hints: [
          "Check the reactivity series: is copper more or less reactive than hydrogen?",
          "Bases (oxides, hydroxides, carbonates) react with acids even when the pure metal does not.",
        ],
      },
      {
        id: "making-and-purifying-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "Which separation method is best for separating pure liquid **ethanol** (b.p. 78 °C) from **water** (b.p. 100 °C)?",
        options: [
          "Fractional distillation using a glass-bead column",
          "Simple filtration using folded filter paper and funnel",
          "Paper chromatography using water as the mobile phase",
          "Gentle evaporation to crystallisation point in a dish",
        ],
        answerIndex: 0,
        explanation:
          "Ethanol and water are **miscible liquids** with different boiling points (78 °C vs 100 °C). **Fractional distillation** uses a fractionating column to separate miscible liquids cleanly, collecting lower-boiling ethanol first.",
        hints: [
          "Ethanol and water dissolve completely in one another (they are miscible liquids).",
          "Which technique separates miscible liquids with close boiling points?",
        ],
      },
      {
        id: "making-and-purifying-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        question:
          "Hydrogen peroxide decomposes slowly to produce a colourless gas that **relights a glowing splint**. Which gas was produced?",
        options: [
          "Hydrogen gas (H₂)",
          "Carbon dioxide gas (CO₂)",
          "Oxygen gas (O₂)",
          "Chlorine gas (Cl₂)",
        ],
        answerIndex: 2,
        explanation:
          "Relighting a **glowing splint** is the unique positive chemical test for **oxygen** ({{O_2}}). Hydrogen needs a lit splint (squeaky pop), carbon dioxide turns limewater milky, and chlorine bleaches damp litmus.",
        hints: [
          "Notice the word 'glowing' splint rather than 'lit' splint.",
          "Which gas supports burning so strongly that a hot ember bursts back into flame?",
        ],
      },
      {
        id: "making-and-purifying-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "making-soluble-salts",
        question:
          "Which statement best defines a **salt** in chemistry?",
        options: [
          "Any white crystalline powder that tastes salty on food",
          "An ionic compound formed when acid H⁺ ions are replaced by metal ions",
          "A covalent molecule made whenever two dilute acids are mixed together",
          "An insoluble metal oxide left behind on filter paper after neutralisation",
        ],
        answerIndex: 1,
        explanation:
          "In chemistry, a **salt** is an ionic compound formed when the hydrogen ions ({{H^+}}) of an acid are replaced by metal ions (or ammonium ions). A common student trap is thinking only table salt (sodium chloride) counts as a salt, when hundreds of ionic compounds like copper(II) sulfate and zinc nitrate are also salts.",
        hints: [
          "Think beyond table salt on food to the general chemistry definition.",
          "Which ions from an acid are replaced during a neutralisation reaction?",
        ],
      },
      {
        id: "making-and-purifying-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "purity-formulations",
        question:
          "A supermarket carton advertises **'100% pure orange juice — nothing added'**. Why does a chemist classify this orange juice as a **mixture** rather than a pure substance?",
        options: [
          "It contains water, sugars, citric acid and vitamins mixed together",
          "It is a liquid at room temperature instead of a crystalline solid",
          "It has been squeezed naturally from fruit instead of made in a lab",
          "It contains artificial colourings that lower its boiling point below 0 °C",
        ],
        answerIndex: 0,
        explanation:
          "Chemically, a pure substance contains only **one element or one compound**. Orange juice contains water, sugars, citric acid and vitamins not chemically bonded together, making it a **mixture**. A common trap is confusing everyday marketing language ('nothing added') with the strict scientific meaning of purity.",
        hints: [
          "Recall the scientific definition of a pure substance versus everyday speech.",
          "List what chemicals are actually dissolved inside freshly squeezed orange juice.",
        ],
      },
      {
        id: "making-and-purifying-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "distillation-chromatography",
        question:
          "In paper chromatography, what acts as the **stationary phase**?",
        options: [
          "The moving ethanol or water solvent climbing upwards",
          "The coloured food dyes spotted along the pencil line",
          "The glass lid placed over the top of the beaker",
          "The chromatography paper and water trapped in its fibres",
        ],
        answerIndex: 3,
        explanation:
          "The **stationary phase** is the phase that does not move — in paper chromatography, this is the **chromatography paper** (specifically the thin layer of water molecules trapped in its cellulose fibres). A common student trap is confusing the stationary phase with the moving solvent, which is the **mobile phase**.",
        hints: [
          "Think about the word 'stationary' — which part stays still throughout the run?",
          "Separate the moving solvent from the paper strip it climbs up.",
        ],
      },
      {
        id: "making-and-purifying-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        question:
          "Clear **limewater** is used to test for carbon dioxide gas. Which dissolved chemical is clear limewater made from before any gas is added?",
        options: [
          "Aqueous calcium carbonate solution",
          "Aqueous calcium hydroxide solution",
          "Aqueous sodium chloride solution",
          "Aqueous hydrochloric acid solution",
        ],
        answerIndex: 1,
        explanation:
          "Clear limewater is **aqueous calcium hydroxide**, {{Ca(OH)_2}}. A frequent student trap is naming **calcium carbonate** as limewater itself, whereas calcium carbonate is the **insoluble white precipitate** formed only *after* carbon dioxide reacts with the limewater.",
        hints: [
          "Be careful not to confuse the starting clear solution with the white solid formed at the end.",
          "Limewater has the chemical formula Ca(OH)₂ dissolved in water.",
        ],
      },
      {
        id: "making-and-purifying-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "To prepare **iron(II) sulfate** crystals from insoluble iron(II) oxide in the laboratory, which dilute acid formula must a student select?",
        options: [
          "HCl",
          "HNO₃",
          "H₂SO₄",
          "H₂O",
        ],
        answerIndex: 2,
        explanation:
          "**Sulfate** salts always come from **sulfuric acid**, whose chemical formula is **H₂SO₄**. Students commonly mix up acid formulas: **HCl** is hydrochloric acid (makes chlorides), **HNO₃** is nitric acid (makes nitrates), and **H₂O** is neutral water rather than an acid.",
        hints: [
          "Match the salt ending '-sulfate' to the name of the required laboratory acid.",
          "Recall the chemical formula of sulfuric acid containing sulfur (S).",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER M2 — Practical Reasoning & Data Interpretation (15 MCQs)
  // =========================================================================
  {
    id: "making-and-purifying-m2",
    title: "MCQ Paper 2: Practical Methods & Experimental Data",
    questions: [
      {
        id: "making-and-purifying-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "What is the correct order of practical steps to obtain dry zinc sulfate crystals from dilute sulfuric acid and insoluble zinc oxide?",
        options: [
          "Filter → add excess zinc oxide → cool → evaporate",
          "Warm acid + excess zinc oxide → filter → evaporate gently → cool",
          "Evaporate acid → filter solid → add zinc oxide → boil dry",
          "Cool acid → add tiny amount of zinc oxide → boil dry → filter",
        ],
        answerIndex: 1,
        explanation:
          "First react warm dilute sulfuric acid with **excess** zinc oxide, then **filter** to remove unreacted excess solid, then **evaporate gently** to the crystallisation point, and finally **cool** slowly so crystals form before patting dry.",
        hints: [
          "You cannot filter out excess solid until after the reaction has finished.",
          "Evaporation must happen after filtration, followed by cooling to grow crystals.",
        ],
      },
      {
        id: "making-and-purifying-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "purity-formulations",
        question:
          "Pure benzoic acid has a melting point of **122 °C**. Four white solids are heated in melting-point tubes:\n- W melts from 114 °C to 119 °C\n- X melts sharply at 122 °C\n- Y melts sharply at 136 °C\n- Z melts from 124 °C to 130 °C\nWhich sample is **impure benzoic acid**?",
        options: [
          "Sample X because it melts right at 122 °C",
          "Sample Y because it melts sharply at 136 °C",
          "Sample W because it melts below 122 °C over a range",
          "Sample Z because it melts above 122 °C over a range",
        ],
        answerIndex: 2,
        explanation:
          "Impurities always **lower** the melting point below the pure value of 122 °C and broaden it into a range. Sample W, melting from 114 °C to 119 °C, fits this pattern. Sample X is pure benzoic acid, and Sample Y is a different pure compound.",
        hints: [
          "Remember: impurities LOWER the melting point and cause melting over a range.",
          "Compare each sample's start and finish temperatures against 122 °C.",
        ],
      },
      {
        id: "making-and-purifying-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "In paper chromatography, a student places the paper in the beaker so that the water level is **above** the pencil baseline and ink spots. What happens?",
        options: [
          "The ink spots wash straight into the water in the beaker",
          "The ink spots travel twice as fast up the paper strip",
          "The Rf values double because the water starts higher up",
          "Only pure dyes rise while mixtures stay fixed on the line",
        ],
        answerIndex: 0,
        explanation:
          "If the solvent level starts above the pencil baseline, the soluble dyes simply **dissolve straight out into the pool of solvent** in the beaker instead of being carried upwards along the paper.",
        hints: [
          "What happens when you dip a washable marker dot directly under water?",
          "The solvent needs to soak up past the baseline from below.",
        ],
      },
      {
        id: "making-and-purifying-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "Dye Q has an {{R_f}} value of **0.75** in ethanol. If the ethanol solvent front travels **8.0 cm** from the pencil baseline, how far does spot Q travel?",
        options: ["2.0 cm", "4.0 cm", "5.5 cm", "6.0 cm"],
        answerIndex: 3,
        explanation:
          "Rearranging {{R_f = d_{spot} / d_{solvent}}} gives {{d_{spot} = R_f * d_{solvent} = 0.75 * 8.0 = 6.0}} cm. Check: 6.0 cm is less than 8.0 cm, matching {{R_f < 1}}.",
        hints: [
          "Rearrange Rf = distance of spot ÷ distance of solvent.",
          "Multiply 0.75 by 8.0 cm.",
        ],
      },
      {
        id: "making-and-purifying-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        question:
          "A colourless gas is bubbled into clear limewater and a white cloudiness forms. What is the chemical name of the white solid causing the cloudiness?",
        options: [
          "Calcium hydroxide",
          "Calcium chloride",
          "Calcium carbonate",
          "Calcium sulfate",
        ],
        answerIndex: 2,
        explanation:
          "Limewater is aqueous **calcium hydroxide**, {{Ca(OH)_2}}. When carbon dioxide reacts with it, insoluble white **calcium carbonate** ({{CaCO_3}}) precipitates out, making the liquid look milky.",
        hints: [
          "Limewater starts as dissolved calcium hydroxide.",
          "Adding carbon dioxide turns calcium hydroxide into insoluble chalk — what is chalk's chemical name?",
        ],
      },
      {
        id: "making-and-purifying-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "Why does a chemist dip a cool glass rod into the hot salt solution during the evaporation stage of making crystals?",
        options: [
          "To neutralise any leftover traces of dilute acid",
          "To check whether tiny crystals form at crystallisation point",
          "To filter out any remaining excess insoluble metal oxide",
          "To measure the exact boiling point of the pure solvent",
        ],
        answerIndex: 1,
        explanation:
          "Dipping a cool glass rod into the hot filtrate tests for the **crystallisation point**: as soon as tiny crystals form on the cool tip, the solution is saturated enough to remove from the heat and leave to cool slowly.",
        hints: [
          "You want to stop heating BEFORE the solution boils completely dry.",
          "What happens to a drop of saturated hot salt solution when it touches cool glass?",
        ],
      },
      {
        id: "making-and-purifying-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "purity-formulations",
        question:
          "In a water-based wall paint formulation, what is the specific function of the **binder** (resin)?",
        options: [
          "It forms a tough dry film that sticks pigment to the wall",
          "It evaporates quickly into the air to keep the paint runny",
          "It absorbs light to give the paint its bright colour",
          "It prevents bacteria from growing inside the sealed tin",
        ],
        answerIndex: 0,
        explanation:
          "In paint formulations, the **binder** glues the pigment particles together into a continuous protective film stuck to the wall. The **solvent** makes it spreadable and evaporates; the **pigment** gives colour; **additives** prevent mould.",
        hints: [
          "Match each component name to its everyday meaning: pigment, solvent, binder, additive.",
          "Think about what 'binds' the dry paint layer onto the surface.",
        ],
      },
      {
        id: "making-and-purifying-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "On a chromatogram using water as the solvent, **Red Dye 1** travels 6.4 cm while **Blue Dye 2** travels 2.4 cm. Which explanation best accounts for this difference?",
        options: [
          "Blue Dye 2 is more soluble in water and less attracted to paper",
          "Red Dye 1 is completely insoluble in water and stays on paper",
          "Blue Dye 2 evaporated faster because it had a lower boiling point",
          "Red Dye 1 is more soluble in water and less attracted to paper",
        ],
        answerIndex: 3,
        explanation:
          "Substances that are **more soluble in the mobile phase** (water) and **less strongly attracted to the stationary phase** (paper) spend more time moving with the solvent and travel further up the chromatogram.",
        hints: [
          "Which dye travelled further up the paper: Red Dye 1 or Blue Dye 2?",
          "Travelling further means stronger attraction to the moving solvent and weaker attraction to the paper.",
        ],
      },
      {
        id: "making-and-purifying-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "A student reacts dilute nitric acid with solid calcium carbonate. Which row shows ALL the correct products?",
        options: [
          "Calcium chloride + water + carbon dioxide",
          "Calcium nitrate + water + carbon dioxide",
          "Calcium nitrate + hydrogen gas only",
          "Calcium sulfate + water + carbon dioxide",
        ],
        answerIndex: 1,
        explanation:
          "Nitric acid produces **nitrate** salts, and reacting any acid with a metal **carbonate** gives **salt + water + carbon dioxide**, so the products are **calcium nitrate + water + carbon dioxide**.",
        hints: [
          "Match nitric acid to its salt ending.",
          "Carbonates always form three products: salt, water, and a gas.",
        ],
      },
      {
        id: "making-and-purifying-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "purity-formulations",
        question:
          "A student heats a solid smoothly and plots a temperature-time graph. Between 2 minutes and 6 minutes, the line is **completely horizontal** at 80 °C. What does this prove?",
        options: [
          "The substance is pure and is melting at exactly 80 °C",
          "The Bunsen burner ran out of fuel at exactly 2 minutes",
          "The substance is an impure mixture boiling above 80 °C",
          "No thermal energy is entering the solid during melting",
        ],
        answerIndex: 0,
        explanation:
          "A **flat horizontal plateau** on a heating curve shows a change of state taking place at a single fixed temperature (80 °C), proving the substance is **pure**. Thermal energy is still entering, used to overcome forces between particles rather than raising temperature.",
        hints: [
          "Compare the shape of a heating curve for a pure solid vs an impure solid.",
          "A flat section means temperature stays constant at a single sharp melting point.",
        ],
      },
      {
        id: "making-and-purifying-m2-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distillation-chromatography",
        question:
          "In a fractional distillation apparatus, where should the **thermometer bulb** be positioned to record the accurate boiling point of the distilling liquid?",
        options: [
          "Submerged deeply inside the boiling liquid in the round flask",
          "Inside the cold water outlet tube leaving the Liebig condenser",
          "Level with the side-arm opening entering the Liebig condenser",
          "Touching the bottom of the receiving conical flask below",
        ],
        answerIndex: 2,
        explanation:
          "The thermometer bulb must sit **level with the side-arm** leading into the condenser so it measures the exact temperature of the **vapour** that is actually passing over and condensing into the distillate.",
        hints: [
          "You want to measure the temperature of the vapour escaping into the condenser.",
          "The boiling liquid in the flask is a mixture at a higher temperature than the pure vapour at the top of the column.",
        ],
      },
      {
        id: "making-and-purifying-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        question:
          "Why must blue litmus paper be **damp** when testing for chlorine gas?",
        options: [
          "Dry paper would immediately catch fire in chlorine gas",
          "Water turns the paper blue before the test even starts",
          "Damp paper prevents toxic chlorine escaping into the room",
          "Chlorine must dissolve in water to form acids and bleach",
        ],
        answerIndex: 3,
        explanation:
          "Chlorine reacts with water on the damp paper ({{Cl_2 + H_2O -> HCl + HClO}}) to produce acidic HCl (turning blue litmus red) and bleaching HClO (bleaching it white). Dry chlorine gas cannot form these acids on dry paper.",
        hints: [
          "Think about what chemical reaction happens between Cl₂ and H₂O.",
          "Acids only release H⁺ ions and bleach effectively in aqueous solution.",
        ],
      },
      {
        id: "making-and-purifying-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "In the filtration step of salt preparation, what are the correct scientific names for the **solid trapped in the filter paper** and the **clear liquid collected in the flask**?",
        options: [
          "Distillate in the paper; precipitate in the flask",
          "Residue in the paper; filtrate in the flask",
          "Filtrate in the paper; residue in the flask",
          "Solute in the paper; distillate in the flask",
        ],
        answerIndex: 1,
        explanation:
          "During filtration, the insoluble solid left behind in the filter paper is the **residue**, and the clear liquid that passes through the pores into the conical flask is the **filtrate**.",
        hints: [
          "Think of 'residue' as the solid that remains behind on the filter paper.",
          "Think of 'filtrate' as the clear solution that passes through the filter.",
        ],
      },
      {
        id: "making-and-purifying-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distillation-chromatography",
        question:
          "A chromatogram of four food colourings (P, Q, R and unknown X) shows that unknown X separates into **two spots** at {{R_f = 0.25}} and {{R_f = 0.70}}. Pure P has one spot at 0.25, pure Q has one spot at 0.50, and pure R has one spot at 0.70. What can you conclude about X?",
        options: [
          "X is a pure substance with an average Rf of 0.475",
          "X is a mixture of dyes P, Q and R combined together",
          "X is a mixture containing dyes P and R, but not Q",
          "X contains none of P, Q or R because it split apart",
        ],
        answerIndex: 2,
        explanation:
          "Because X produced **two spots**, it is a mixture of at least two substances. Its spots match the exact {{R_f}} heights of **P (0.25)** and **R (0.70)**, with no spot at 0.50, so X contains **P and R, and not Q**.",
        hints: [
          "Count how many spots X produces to tell pure vs mixture.",
          "Match each of X's two Rf values directly against P, Q and R.",
        ],
      },
      {
        id: "making-and-purifying-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "purity-formulations",
        question:
          "A 250 g tin of fertiliser formulation contains 50 g of nitrogen compounds, 75 g of phosphorus compounds, and the rest is potassium compounds and inert filler. What percentage by mass is **nitrogen compounds**?",
        options: ["20%", "25%", "30%", "50%"],
        answerIndex: 0,
        explanation:
          "Percentage by mass = {{(50 / 250) * 100 = 0.20 * 100 = 20}}%. (75 g out of 250 g would be 30% for phosphorus compounds.)",
        hints: [
          "Use: percentage = (mass of component ÷ total mass) × 100.",
          "Divide 50 by 250, then multiply by 100.",
        ],
      },
      {
        id: "making-and-purifying-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "After gently evaporating a filtered salt solution to its crystallisation point, why do solid crystals appear as the hot solution cools down?",
        options: [
          "Cooling causes the remaining water to boil away instantly",
          "Cold water reacts chemically with the basin to form solid salt",
          "The salt becomes more soluble as the temperature decreases",
          "The salt becomes less soluble as the temperature decreases",
        ],
        answerIndex: 3,
        explanation:
          "Most soluble salts are **less soluble in cold water than in hot water**. As the hot saturated solution cools slowly, it can no longer hold all the dissolved ions, so they arrange neatly into crystals. A common misconception is thinking solubility rises as water cools or that cooling boils water away.",
        hints: [
          "Compare how much salt can dissolve in hot water versus cold water.",
          "What happens to excess dissolved salt ions when the solution can no longer hold them?",
        ],
      },
      {
        id: "making-and-purifying-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "purity-formulations",
        question:
          "In a pharmaceutical **tablet formulation**, what is the main purpose of adding an outer **coating**?",
        options: [
          "To lower the melting point so the tablet melts inside the bottle",
          "To replace the active drug completely with pure distilled water",
          "To mask bitter tastes and control how the active drug releases",
          "To separate soluble ingredients from insoluble ones by filtration",
        ],
        answerIndex: 2,
        explanation:
          "Every ingredient in a medicinal formulation has a specific job: the **coating** masks unpleasant bitter tastes and controls the rate or site of drug release. A common student trap is thinking only the active drug matters and assuming coatings or binders are accidental impurities.",
        hints: [
          "Think about what it would feel and taste like to swallow bare powdered medicine.",
          "Recall the three main components of a medicinal tablet: active drug, filler/binder, and coating.",
        ],
      },
      {
        id: "making-and-purifying-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "Why must you lift a chromatography strip out of the beaker **before** the solvent front reaches the very top edge of the paper?",
        options: [
          "So the solvent front can be marked and measured accurately",
          "So the pencil baseline does not dissolve into the rising solvent",
          "So the stationary paper strip does not turn into a liquid",
          "So the dye spots can overtake the solvent front and double Rf",
        ],
        answerIndex: 0,
        explanation:
          "If the solvent reaches the top edge, it stops advancing while dyes may keep moving or bunch together, making it impossible to measure the true **distance moved by the solvent front** for an accurate {{R_f}} calculation. Students sometimes wrongly think dye spots can overtake the solvent front, which is physically impossible.",
        hints: [
          "What two distances do you need to measure on the paper to calculate Rf?",
          "Think about what happens to the solvent front mark if solvent runs all the way off the top edge.",
        ],
      },
      {
        id: "making-and-purifying-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        question:
          "Which visible property separates **chlorine** gas from **hydrogen**, **oxygen**, and **carbon dioxide** before any splint or reagent is even used?",
        options: [
          "Chlorine forms dense white smoke while the others glow orange",
          "Chlorine is a colourless gas while the other three are pale green",
          "Chlorine freezes immediately at room temperature into white chalk",
          "Chlorine is a pale green gas while the other three are colourless",
        ],
        answerIndex: 3,
        explanation:
          "**Hydrogen, oxygen, and carbon dioxide** are all **colourless** gases, whereas **chlorine** is a distinctive **pale green**, toxic gas (and must always be tested in a fume cupboard). A common trap is assuming all four laboratory gases are colourless or reversing which gas has the pale green colour.",
        hints: [
          "Recall the physical appearance of each of the four Year 9 laboratory gases.",
          "Only one of the four gases has a visible colour in a test tube.",
        ],
      },
      {
        id: "making-and-purifying-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "A forensic scientist measures an ink spot at **32 mm** above the pencil line, while the ethanol solvent front reached **8.0 cm** above the pencil line. What is the {{R_f}} value of the ink?",
        options: ["0.40 cm", "0.40", "4.00", "2.50"],
        answerIndex: 1,
        explanation:
          "Convert both distances to the **same unit** first: {{32}} mm = {{3.2}} cm (or {{8.0}} cm = {{80}} mm). Then {{R_f = 3.2 / 8.0 = 0.40}} with **no units**. Watch out for three classic traps: dividing 32 by 8.0 without converting units (**4.00**), adding units (**0.40 cm**), or dividing upside down (**2.50**).",
        hints: [
          "Notice the mixed units: 32 mm is in millimetres while 8.0 cm is in centimetres! Convert both to the same unit first.",
          "Once in matching units, divide spot distance by solvent distance and remember Rf has no units.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER M3 — Synthesis, Diagnostics & Challenge MCQs (15 MCQs)
  // =========================================================================
  {
    id: "making-and-purifying-m3",
    title: "MCQ Paper 3: Diagnostics, Synthesis & Exam Mastery",
    questions: [
      {
        id: "making-and-purifying-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "Why can you **NOT** prepare pure sodium chloride crystals simply by adding excess solid sodium hydroxide to hydrochloric acid and filtering?",
        options: [
          "Sodium hydroxide does not react with hydrochloric acid",
          "Sodium chloride is completely insoluble in warm water",
          "Excess sodium hydroxide dissolves and passes through filter paper",
          "The reaction releases toxic chlorine gas into the classroom",
        ],
        answerIndex: 2,
        explanation:
          "Sodium hydroxide is a **soluble** alkali (not an insoluble base). Any excess sodium hydroxide dissolves into the water and passes straight through the filter paper along with the sodium chloride, contaminating the crystals! A **titration** is required instead.",
        hints: [
          "Filtration only separates an INSOLUBLE solid from a liquid.",
          "Check whether sodium hydroxide dissolves in water.",
        ],
      },
      {
        id: "making-and-purifying-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distillation-chromatography",
        question:
          "A mixture contains three miscible liquids: **pentane** (b.p. 36 °C), **hexane** (b.p. 69 °C), and **heptane** (b.p. 98 °C). During fractional distillation, in what order are the pure liquids collected?",
        options: [
          "Heptane first, then hexane, then pentane last",
          "Hexane first, then pentane, then heptane last",
          "All three distil over together at their mean boiling point",
          "Pentane first, then hexane, then heptane last",
        ],
        answerIndex: 3,
        explanation:
          "In fractional distillation, the liquid with the **lowest boiling point** reaches the top of the fractionating column and condenses first. Ordering from lowest to highest boiling point gives **pentane at 36 °C → hexane at 69 °C → heptane at 98 °C**.",
        hints: [
          "Does the lowest or highest boiling point vaporise and reach the top first?",
          "Sort 36 °C, 69 °C, and 98 °C from lowest to highest.",
        ],
      },
      {
        id: "making-and-purifying-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distillation-chromatography",
        question:
          "A forensic ink spot produces only **one** spot on a water chromatogram. Why can the scientist **NOT** be 100% certain the ink is a single pure dye?",
        options: [
          "Pure dyes always split into at least two spots in water",
          "Two different dyes could have the exact same Rf in water",
          "Water cannot act as a mobile phase for coloured ink dyes",
          "One spot always proves that the baseline was drawn in pen",
        ],
        answerIndex: 1,
        explanation:
          "Two distinct dyes can coincidentally share the same solubility and {{R_f}} value in one solvent, overlapping as a single spot. Testing the ink in a **second solvent** (such as ethanol) checks whether that single spot separates further.",
        hints: [
          "Could two different chemicals move at the exact same speed in water?",
          "Think about how changing the solvent could reveal a hidden second dye.",
        ],
      },
      {
        id: "making-and-purifying-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        question:
          "A student drops a strip of zinc ribbon into dilute hydrochloric acid and collects the fizzing gas in an inverted test tube. Which test and result confirm the identity of the gas?",
        options: [
          "Lit splint at tube mouth → burns with a squeaky pop",
          "Glowing splint inside tube → bursts back into flame",
          "Bubble through limewater → turns cloudy milky white",
          "Damp blue litmus paper → turns red then bleaches white",
        ],
        answerIndex: 0,
        explanation:
          "Zinc (a reactive metal) + hydrochloric acid → zinc chloride + **hydrogen** gas. Hydrogen is tested using a **lit splint**, which ignites the gas with a **squeaky pop**.",
        hints: [
          "First write the word equation: reactive metal + acid → salt + ?",
          "Now recall the exact test and positive observation for that gas.",
        ],
      },
      {
        id: "making-and-purifying-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distillation-chromatography",
        question:
          "A student accidentally measures the spot distance (**5.0 cm**) and the solvent front distance (**10.0 cm**) from the **bottom edge of the paper** instead of the pencil baseline, which sits **1.0 cm** above the bottom edge. What is the **true** {{R_f}} value (to 2 d.p.)?",
        options: ["0.50", "0.56", "0.40", "0.44"],
        answerIndex: 3,
        explanation:
          "Subtract the 1.0 cm margin below the baseline from BOTH readings: true spot distance = {{5.0 - 1.0 = 4.0}} cm; true solvent front distance = {{10.0 - 1.0 = 9.0}} cm. Therefore {{R_f = 4.0 / 9.0 = 0.444...}} ≈ **0.44** (not 5.0 ÷ 10.0 = 0.50!).",
        hints: [
          "All chromatography distances must be measured from the pencil baseline, not the bottom edge.",
          "Subtract 1.0 cm from both 5.0 cm and 10.0 cm before dividing.",
          "Calculate 4.0 ÷ 9.0 and round to 2 decimal places.",
        ],
      },
      {
        id: "making-and-purifying-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "When preparing magnesium sulfate crystals, why should you warm the dilute sulfuric acid **gently** rather than boiling it furiously before adding magnesium oxide?",
        options: [
          "Boiling sulfuric acid turns it straight into pure water",
          "Cold acid reacts much faster than warm acid with oxides",
          "Warming speeds the reaction safely without hazardous acid spray",
          "Magnesium oxide only dissolves once all the water boils off",
        ],
        answerIndex: 2,
        explanation:
          "Gently warming increases the kinetic energy of acid particles so the reaction proceeds briskly, while avoiding boiling prevents dangerous spitting of hot corrosive acid fumes and spray.",
        hints: [
          "Think about both reaction rate and laboratory safety.",
          "Why is warming helpful, yet full boiling dangerous with dilute acid?",
        ],
      },
      {
        id: "making-and-purifying-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "purity-formulations",
        question:
          "Pure ethanol boils at 78.4 °C and pure water boils at 100.0 °C. A sample of liquid boils smoothly from **101.2 °C to 104.5 °C**. What is the most likely identity of the sample?",
        options: [
          "Pure water measured at normal atmospheric pressure",
          "Impure water containing a dissolved non-volatile solute",
          "Pure ethanol containing no dissolved impurities at all",
          "Impure ethanol contaminated with a small amount of air",
        ],
        answerIndex: 1,
        explanation:
          "Dissolved non-volatile impurities (such as salt or sugar) **raise** the boiling point of water above 100.0 °C and cause it to boil over a **range** (101.2–104.5 °C). Pure substances boil at a single sharp temperature.",
        hints: [
          "Notice that the boiling temperature is ABOVE 100.0 °C and spans a range.",
          "Which pure solvent has a boiling point just below 101.2 °C?",
        ],
      },
      {
        id: "making-and-purifying-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        question:
          "A student tests an unknown gas by inserting a **glowing** splint, which immediately goes out. Next, they bubble the gas into clear limewater, which turns milky. What is the gas?",
        options: [
          "Carbon dioxide (CO₂)",
          "Oxygen (O₂)",
          "Hydrogen (H₂)",
          "Chlorine (Cl₂)",
        ],
        answerIndex: 0,
        explanation:
          "**Carbon dioxide** does not support combustion (so it extinguishes a glowing splint) and reacts with limewater to produce insoluble white calcium carbonate (turning limewater **milky**).",
        hints: [
          "Which gas turns clear limewater milky white?",
          "Note that going out alone does not prove CO₂ (nitrogen also extinguishes flames), so limewater gives the positive confirmation.",
        ],
      },
      {
        id: "making-and-purifying-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distillation-chromatography",
        question:
          "In paper chromatography, a dye spot stays stuck right on the pencil baseline with {{R_f = 0.00}}. What should the chemist change to try to separate it?",
        options: [
          "Draw a darker pencil baseline using a softer graphite pencil",
          "Submerge the pencil baseline completely under the same water",
          "Repeat the chromatogram using a different solvent like ethanol",
          "Leave the paper in the same water beaker for ten more minutes",
        ],
        answerIndex: 2,
        explanation:
          "An {{R_f}} of **0.00** means the dye is **insoluble** in the chosen mobile phase (e.g. water). Switching to a **different solvent** (such as ethanol or propanone) can dissolve the dye so it moves up the paper.",
        hints: [
          "Why didn't the spot move at all when the solvent rose past it?",
          "If a dye does not dissolve in water, what can you swap out?",
        ],
      },
      {
        id: "making-and-purifying-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "When making **copper(II) sulfate** crystals, how can a student tell visually that **excess** black copper(II) oxide has been added to the warm dilute sulfuric acid?",
        options: [
          "The solution turns completely colourless and stops smoking",
          "Unreacted black powder stays settled at the bottom of the beaker",
          "Green bubbles of carbon dioxide stop rising from the beaker",
          "Large blue crystals immediately cover the glass stirring rod",
        ],
        answerIndex: 1,
        explanation:
          "While acid remains, each spatula of black copper(II) oxide reacts and disappears to form blue copper(II) sulfate solution. As soon as all acid is used up, additional **unreacted black powder remains visible** at the bottom of the beaker.",
        hints: [
          "Copper(II) oxide is an insoluble black solid; copper(II) sulfate is a blue solution.",
          "What do you see once there is no acid left to react with the next spatula of powder?",
        ],
      },
      {
        id: "making-and-purifying-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "purity-formulations",
        question:
          "Why is pure iron rarely used on its own for structural bridges, whereas **steel** (an alloy formulation of iron with carefully measured amounts of carbon) is used widely?",
        options: [
          "Pure iron melts at room temperature while steel stays solid",
          "Pure iron is a mixture whose composition changes randomly",
          "Steel is a chemically pure element with a fixed boiling point",
          "Steel's measured formulation gives far greater strength and durability",
        ],
        answerIndex: 3,
        explanation:
          "Alloys like steel are **formulations**: adding exact, carefully measured amounts of carbon (and, in some steels, metals such as chromium) disrupts the regular iron layers, producing a much stronger, harder material engineered for a specific purpose.",
        hints: [
          "Is steel a pure element or a designed mixture (formulation)?",
          "Think about why engineers add measured percentages of other elements to iron.",
        ],
      },
      {
        id: "making-and-purifying-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "chemical-gas-tests",
        question:
          "A mystery solid reacts with dilute sulfuric acid to produce a blue solution and vigorous fizzing. The gas turns limewater milky. What was the mystery solid?",
        options: [
          "Copper(II) carbonate",
          "Copper(II) oxide",
          "Pure copper metal",
          "Magnesium carbonate",
        ],
        answerIndex: 0,
        explanation:
          "A **blue** solution indicates **copper(II) ions** (ruling out magnesium carbonate, which makes a colourless solution). Gas turning limewater milky proves **CO₂**, which comes from a **carbonate** (copper(II) oxide produces no gas; copper metal does not react).",
        hints: [
          "Use BOTH clues: the colour of the salt solution AND the gas test result.",
          "Which metal gives blue salt solutions, and which compound type releases CO₂ with acid?",
        ],
      },
      {
        id: "making-and-purifying-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "In simple distillation of salty seawater to obtain pure drinking water, what stays behind inside the round-bottom heating flask?",
        options: [
          "Pure liquid water at 100 °C",
          "Condensed steam droplets only",
          "Solid salt (sodium chloride)",
          "Gaseous hydrogen and oxygen bubbles",
        ],
        answerIndex: 2,
        explanation:
          "Water boils at 100 °C and travels as steam into the Liebig condenser, collecting as pure distillate. Sodium chloride has a very high boiling point (1465 °C), so the **solid salt stays behind** in the heating flask.",
        hints: [
          "Compare the boiling point of water, 100 °C, with that of solid salt, over 1400 °C.",
          "Only the volatile solvent turns to vapour and travels through the condenser.",
        ],
      },
      {
        id: "making-and-purifying-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "making-soluble-salts",
        question:
          "A student places blue hydrated copper(II) sulfate crystals inside a very hot drying oven at 200 °C and returns to find a **white powder**. What happened?",
        options: [
          "The blue crystals reacted with nitrogen gas in the oven",
          "The crystals melted and recrystallised into pure copper",
          "Leftover sulfuric acid bleached the copper crystals white",
          "Excessive heat drove off the crystals' water of crystallisation",
        ],
        answerIndex: 3,
        explanation:
          "Blue copper(II) sulfate crystals are **hydrated** ({{CuSO_4 · 5H_2O}}). Strong heating drives off the water of crystallisation, leaving **white anhydrous copper(II) sulfate powder**. That is why freshly filtered crystals should be patted dry gently between filter paper or dried in a cool/warm place!",
        hints: [
          "Why does the salt-making method tell you to pat crystals dry between filter paper rather than roasting them?",
          "Hydrated copper(II) sulfate is blue; anhydrous copper(II) sulfate is white.",
        ],
      },
      {
        id: "making-and-purifying-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "chemical-gas-tests",
        question:
          "Four test tubes contain H₂, O₂, CO₂ and Cl₂. A student places **damp blue litmus paper** into Tube 1 (it turns red then white), inserts a **glowing splint** into Tube 2 (it relights), bubbles Tube 3 through **limewater** (it turns milky), and holds a **lit splint** to Tube 4 (squeaky pop). What is the correct order of gases in Tubes 1 to 4?",
        options: [
          "1: CO₂, 2: H₂, 3: Cl₂, 4: O₂",
          "1: Cl₂, 2: O₂, 3: CO₂, 4: H₂",
          "1: Cl₂, 2: H₂, 3: CO₂, 4: O₂",
          "1: O₂, 2: Cl₂, 3: H₂, 4: CO₂",
        ],
        answerIndex: 1,
        explanation:
          "Match each test one by one: Tube 1 (damp blue litmus red → bleached white) = **Cl₂**; Tube 2 (glowing splint relights) = **O₂**; Tube 3 (limewater milky) = **CO₂**; Tube 4 (lit splint squeaky pop) = **H₂**.",
        hints: [
          "Match Tube 1 first: which gas bleaches damp blue litmus paper?",
          "Check Tube 2 carefully: a GLOWING splint relights for oxygen, whereas a LIT splint pops for hydrogen.",
        ],
      },
      {
        id: "making-and-purifying-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "making-soluble-salts",
        question:
          "Why should a student **NEVER** attempt to prepare potassium chloride by dropping solid **potassium metal** directly into dilute hydrochloric acid?",
        options: [
          "Potassium is dangerously reactive and reacts violently with dilute acid",
          "Potassium sits below hydrogen so it will not react with dilute acid",
          "Potassium chloride is completely insoluble and ruins the filter paper",
          "Potassium reacts with hydrochloric acid to produce toxic chlorine gas",
        ],
        answerIndex: 0,
        explanation:
          "Although acid + reactive metal produces salt + hydrogen for moderately reactive metals like magnesium, zinc, and iron, **sodium and potassium** are dangerously reactive and react violently/explosively with dilute acids. A common trap is thinking all metals above hydrogen are safe to drop into acid, or confusing potassium with unreactive metals like copper.",
        hints: [
          "Check where potassium sits in the reactivity series — is it unreactive or extremely reactive?",
          "Recall which metals are too dangerous to react directly with dilute acids.",
        ],
      },
      {
        id: "making-and-purifying-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "purity-formulations",
        question:
          "Using particle ideas, why does dissolving a non-volatile solute such as salt **raise** the boiling point of pure water?",
        options: [
          "Salt particles freeze the water molecules into a solid crystal lattice",
          "Salt particles react chemically to convert water into denser oxygen gas",
          "Salt particles push water molecules faster out into the gas phase",
          "Salt particles sit at the liquid surface and obstruct water escaping",
        ],
        answerIndex: 3,
        explanation:
          "Dissolved non-volatile impurity particles sit at the liquid surface and **obstruct** solvent molecules trying to escape into the gas phase, so more thermal energy (a higher temperature) is needed for boiling. A common trap is thinking dissolved impurities make surface escape easier or speed up boiling — the exact opposite happens.",
        hints: [
          "Think about what must happen at the liquid surface for molecules to escape as gas.",
          "How do non-volatile solute particles sitting at the surface interfere with escaping water molecules?",
        ],
      },
      {
        id: "making-and-purifying-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distillation-chromatography",
        question:
          "A chemist runs the same yellow dye twice in water at the same temperature. In Run 1 the solvent front moves **6.0 cm**, and in Run 2 it moves **12.0 cm**. How does the dye's {{R_f}} value in Run 2 compare with Run 1?",
        options: [
          "It doubles because the spot travelled twice as far up the paper",
          "It stays identical because both distances double in the same ratio",
          "It halves because the denominator solvent distance became twice as big",
          "It drops to zero because the dye stops moving after 6.0 cm",
        ],
        answerIndex: 1,
        explanation:
          "At a fixed temperature in the same solvent, a dye moves at a constant fraction of the solvent's speed. When the solvent front travels twice as far, the spot travels twice as far too, so their ratio ({{R_f}}) remains **identical**. A frequent misconception is thinking a longer run doubles or halves {{R_f}}.",
        hints: [
          "Write Rf = spot distance ÷ solvent distance and see what happens when both numerator and denominator multiply by 2.",
          "Remember why Rf is useful for identifying substances across different paper lengths.",
        ],
      },
      {
        id: "making-and-purifying-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "chemical-gas-tests",
        question:
          "A student bubbles **carbon dioxide** through clear limewater until it turns milky white, and then keeps bubbling **excess** carbon dioxide through it for several minutes. What happens next?",
        options: [
          "The milky liquid bursts into flame with a loud squeaky pop",
          "The white solid turns pale green as chlorine gas forms",
          "The cloudiness clears as soluble calcium hydrogencarbonate forms",
          "The mixture freezes solid into pure dry calcium oxide crystals",
        ],
        answerIndex: 2,
        explanation:
          "Initial CO₂ precipitates insoluble white calcium carbonate ({{CaCO_3}}), turning limewater milky. Continuing to bubble **excess CO₂** converts the insoluble {{CaCO_3}} and water into **soluble calcium hydrogencarbonate**, {{Ca(HCO_3)_2}}, making the liquid turn clear and colourless again! Students often assume limewater only ever gets thicker and cloudier.",
        hints: [
          "Think about the limestone-cave reaction from the Think Deeper note in the gas tests section.",
          "Does insoluble calcium carbonate react further with excess carbon dioxide and water?",
        ],
      },
      {
        id: "making-and-purifying-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "making-soluble-salts",
        question:
          "While making copper(II) sulfate crystals from warm dilute sulfuric acid and excess black copper(II) oxide, a student **forgets the filtration step** and evaporates the beaker contents directly before cooling. What will they obtain?",
        options: [
          "Blue copper(II) sulfate crystals mixed with black oxide powder",
          "Pure large blue crystals because copper(II) oxide evaporates away",
          "Colourless liquid water contaminated with leftover sulfuric acid",
          "Pure copper metal strips formed as the black powder melts down",
        ],
        answerIndex: 0,
        explanation:
          "Because copper(II) oxide was added in **excess** and is an **insoluble** high-melting solid, skipping filtration leaves unreacted black oxide powder sitting inside the evaporating basin, contaminating the blue copper(II) sulfate crystals. Students sometimes mistakenly assume solid impurities evaporate away during gentle heating.",
        hints: [
          "What was still sitting at the bottom of the beaker right before the filtration step?",
          "Does insoluble black copper(II) oxide evaporate when water is heated gently?",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER M4 — Salt Equations, Purity & Separation Principles (20 MCQs)
  // =========================================================================
  {
    id: "making-and-purifying-m4",
    title: "MCQ Paper 4: Salt Equations, Purity & Separation Principles",
    questions: [
      {
        id: "making-and-purifying-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "making-soluble-salts",
        question:
          "Which laboratory acid has the chemical formula **H₂SO₄** and always forms **sulfate** salts?",
        options: [
          "Hydrochloric acid",
          "Nitric acid",
          "Sulfuric acid",
          "Carbonic acid",
        ],
        answerIndex: 2,
        explanation:
          "**Sulfuric acid** has the formula **H₂SO₄** and always forms **sulfate** salts (such as zinc sulfate). A common trap is confusing **H₂SO₄** with **HCl** (hydrochloric acid, which forms chlorides) or **HNO₃** (nitric acid, which forms nitrates).",
        hints: [
          "Look at the 'S' for sulfur inside the formula H₂SO₄.",
          "Match the acid name root directly to the salt ending '-sulfate'.",
        ],
      },
      {
        id: "making-and-purifying-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "purity-formulations",
        question:
          "Pure solid **sodium chloride** contains both sodium and chlorine. Why do chemists still classify it as a **pure substance**?",
        options: [
          "Sodium and chlorine are chemically bonded as one single compound",
          "Sodium and chlorine can be separated simply using filter paper",
          "It is a useful formulation designed with measured salt ratios",
          "It melts over a wide range of temperatures below 0 °C",
        ],
        answerIndex: 0,
        explanation:
          "A chemically pure substance is either a **single element** or a **single compound**. Because sodium and chlorine are chemically bonded together in a fixed ratio as one single compound, pure sodium chloride is chemically pure. A classic misconception is thinking only single elements can be pure and mistaking compounds for mixtures.",
        hints: [
          "Check the two halves of the scientific definition of a pure substance: single element OR single ...?",
          "Are sodium and chlorine merely mixed together, or chemically bonded into one compound?",
        ],
      },
      {
        id: "making-and-purifying-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "distillation-chromatography",
        question:
          "During simple distillation of salty water, what is the correct scientific term for the purified liquid water collected in the receiving flask?",
        options: [
          "The residue",
          "The filtrate",
          "The mobile phase",
          "The distillate",
        ],
        answerIndex: 3,
        explanation:
          "The pure condensed liquid collected at the end of distillation is called the **distillate**. Students frequently mix up separation vocabulary — **filtrate** is the liquid passing through filter paper during filtration, while **residue** is the insoluble solid trapped on the filter paper.",
        hints: [
          "Match the name of the collected liquid to the name of the separation technique: distillation.",
          "Distinguish distillation terms from filtration terms (filtrate and residue).",
        ],
      },
      {
        id: "making-and-purifying-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "chemical-gas-tests",
        question:
          "When **hydrogen** gas ignites with a squeaky pop during the lit-splint test, what chemical product is formed?",
        options: [
          "Carbon dioxide gas",
          "Water vapour",
          "Calcium carbonate",
          "Hydrochloric acid",
        ],
        answerIndex: 1,
        explanation:
          "Hydrogen undergoes rapid combustion with oxygen from the air according to {{2H_2 + O_2 -> 2H_2O}}, forming **water vapour** (in a tiny explosion, heard as the squeaky pop). A common trap is assuming every combustion reaction forms carbon dioxide — hydrogen contains no carbon, so only water is made.",
        hints: [
          "Write down which two elements react when hydrogen burns in air: H₂ and O₂.",
          "Combine hydrogen and oxygen to name the only chemical product.",
        ],
      },
      {
        id: "making-and-purifying-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "making-soluble-salts",
        question:
          "Which reactant pair produces a soluble salt with **NO fizzing (no gas evolved)**?",
        options: [
          "Dilute hydrochloric acid and solid zinc oxide",
          "Dilute hydrochloric acid and magnesium ribbon",
          "Dilute sulfuric acid and solid calcium carbonate",
          "Dilute sulfuric acid and solid zinc metal granules",
        ],
        answerIndex: 0,
        explanation:
          "**Acid + metal oxide → salt + water** is a neutralisation reaction that releases **no gas**. In contrast, reactive metals (magnesium, zinc) produce **hydrogen** bubbles and carbonates produce **carbon dioxide** bubbles. Students often mistakenly assume all acid reactions fizz.",
        hints: [
          "Compare the general word equations for metal oxides, metal carbonates, and reactive metals.",
          "Identify which reaction forms only salt and water as its products.",
        ],
      },
      {
        id: "making-and-purifying-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "purity-formulations",
        question:
          "In a tin of household wall paint, what is the specific function of the **solvent** component?",
        options: [
          "It gives the dry painted wall its bright final colour",
          "It kills mould spores growing inside the damp wall",
          "It thins the paint for easy spreading and then evaporates",
          "It glues pigment grains into a permanent hard dry coat",
        ],
        answerIndex: 2,
        explanation:
          "In a paint formulation, the **solvent** lowers viscosity so the paint spreads smoothly with a brush or roller, and then evaporates into the air as the paint dries. Students often confuse the solvent with the **binder** (which forms the dry adhering film) or the **pigment** (which provides colour).",
        hints: [
          "Think about why liquid paint in a tin is runny, yet dries solid once spread on a wall.",
          "Match each paint ingredient: pigment (colour), binder (dry film), solvent (thinning/evaporating).",
        ],
      },
      {
        id: "making-and-purifying-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "When calculating an {{R_f}} value from a finished paper chromatogram, why should you measure from the pencil baseline to the **centre** of each dye spot?",
        options: [
          "Because the top edge of every spot always touches the solvent front",
          "Because measuring to the bottom edge always gives an Rf over 1",
          "Because dye spots shrink to invisible dots once the paper dries",
          "Because spots spread out as they rise, so the centre is repeatable",
        ],
        answerIndex: 3,
        explanation:
          "As dyes move up chromatography paper they spread into oval smudges. Measuring to the **centre** of each spot ensures consistent, repeatable {{R_f}} values across different runs and labs. A common student trap is measuring to the leading top edge or bottom edge, which skews the calculated {{R_f}}.",
        hints: [
          "Think about the shape of a real ink spot on chromatography paper — is it a tiny point or a spread-out smudge?",
          "Which point on a spread-out spot gives the most consistent average distance travelled?",
        ],
      },
      {
        id: "making-and-purifying-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        question:
          "Which balanced symbol equation represents the chemical reaction that turns clear **limewater** milky white?",
        options: [
          "{{2H_2 + O_2 -> 2H_2O}}",
          "{{Ca(OH)_2 + CO_2 -> CaCO_3 + H_2O}}",
          "{{CaCO_3 + 2HCl -> CaCl_2 + H_2O + CO_2}}",
          "{{Cl_2 + H_2O -> HCl + HClO}}",
        ],
        answerIndex: 1,
        explanation:
          "Limewater is aqueous calcium hydroxide, {{Ca(OH)_2}}. Bubbling carbon dioxide forms insoluble white calcium carbonate precipitate and water: **{{Ca(OH)_2 + CO_2 -> CaCO_3 + H_2O}}**. A common trap is picking the acid + carbonate equation ({{CaCO_3 + 2HCl}}), which *generates* CO₂ rather than *testing* for it.",
        hints: [
          "Start with the formula of limewater (calcium hydroxide) plus carbon dioxide as reactants.",
          "Look for insoluble white calcium carbonate (CaCO₃) on the product side.",
        ],
      },
      {
        id: "making-and-purifying-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "A student wants to prepare **zinc chloride** by reacting dilute hydrochloric acid with an insoluble compound that **fizzes** during the reaction. Which compound should they choose?",
        options: [
          "Zinc oxide",
          "Zinc hydroxide",
          "Zinc carbonate",
          "Copper(II) carbonate",
        ],
        answerIndex: 2,
        explanation:
          "**Zinc carbonate** supplies zinc ions for zinc chloride AND reacts with hydrochloric acid to release carbon dioxide bubbles (**fizzing**): hydrochloric acid + zinc carbonate → zinc chloride + water + CO₂. Watch out for two traps: zinc oxide and zinc hydroxide make zinc chloride with **no fizzing**, while copper(II) carbonate makes the wrong salt (copper(II) chloride).",
        hints: [
          "You need BOTH the metal 'zinc' AND a compound type that releases gas bubbles with acid.",
          "Compare what happens with metal oxides, metal hydroxides, and metal carbonates.",
        ],
      },
      {
        id: "making-and-purifying-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "purity-formulations",
        question:
          "Why does **tap water** fail the scientific test for a chemically pure substance even when it looks completely clear and colourless?",
        options: [
          "It contains dissolved mineral salts not chemically bonded to water",
          "It is a single compound made of hydrogen and oxygen atoms",
          "It freezes at a sharp fixed temperature of exactly 0.0 °C",
          "It contains insoluble sand grains trapped by a filter funnel",
        ],
        answerIndex: 0,
        explanation:
          "Clear tap water contains small quantities of **dissolved minerals and ions** mixed with {{H_2O}} molecules, so it is a **mixture** (with a slightly raised boiling point above 100 °C). A classic student misconception is assuming any clear, colourless, transparent liquid must be chemically pure.",
        hints: [
          "Can dissolved substances be completely invisible in water?",
          "Contrast pure distilled water with tap water from pipes and reservoirs.",
        ],
      },
      {
        id: "making-and-purifying-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "Which separation technique should a student use to recover **pure liquid water** from a beaker of blue ink solution?",
        options: [
          "Filtration through folded filter paper",
          "Simple distillation using a Liebig condenser",
          "Evaporation to dryness in an open basin",
          "Paper chromatography with a pencil baseline",
        ],
        answerIndex: 1,
        explanation:
          "**Simple distillation** boils the water out of the ink solution and condenses the steam back into pure liquid water (**distillate**) while leaving the dye behind. A common trap is choosing **evaporation**, which lets the water escape into the room as steam, or **filtration**, which cannot trap dissolved ink dyes.",
        hints: [
          "Ask yourself: do you want to keep the dissolved dye, or collect the pure liquid water?",
          "Which method both boils a solvent and condenses the vapour back into a liquid?",
        ],
      },
      {
        id: "making-and-purifying-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        question:
          "When **chlorine** gas touches damp blue litmus paper, why does the paper turn **red** before it bleaches white?",
        options: [
          "Chlorine forms an alkaline hydroxide that turns blue paper red",
          "Chlorine reacts with nitrogen in air to deposit red rust",
          "Chlorine burns the damp paper edges with a hot red flame",
          "Chlorine dissolves in water to form acidic hydrochloric acid",
        ],
        answerIndex: 3,
        explanation:
          "Chlorine dissolves in the moisture on the paper ({{Cl_2 + H_2O -> HCl + HClO}}). The acidic **hydrochloric acid (HCl)** turns blue litmus **red** first, and then hypochlorous acid (HClO) bleaches the dye white. A common trap is forgetting the acidic red intermediate stage or confusing acids with alkalis (alkalis turn red litmus blue).",
        hints: [
          "What kind of solution turns blue litmus paper red: acidic, neutral, or alkaline?",
          "Recall the two acids formed when chlorine dissolves in water.",
        ],
      },
      {
        id: "making-and-purifying-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "At the end of salt crystallisation, why are the damp crystals **patted gently between sheets of filter paper** rather than roasted directly over a roaring Bunsen flame?",
        options: [
          "Filter paper absorbs moisture without dehydrating the crystals",
          "Filter paper reacts chemically to double the mass of crystals",
          "Roasting directly turns solid salt back into dilute acid",
          "Patting with paper lowers the salt's melting point safely",
        ],
        answerIndex: 0,
        explanation:
          "Patting gently between absorbent filter paper removes surface water while leaving the delicate **hydrated crystals** and their water of crystallisation intact. Roasting strongly over a direct flame drives off water of crystallisation (turning blue crystals into white anhydrous powder) or decomposes the salt.",
        hints: [
          "Think about what strong direct heat does to hydrated crystals like copper(II) sulfate.",
          "How does dry filter paper remove leftover liquid from crystal surfaces?",
        ],
      },
      {
        id: "making-and-purifying-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "purity-formulations",
        question:
          "Pure cyclohexane freezes sharply at **6.5 °C**. A cooling curve for an unknown sample of cyclohexane shows a **sloped freezing region** falling from **3.8 °C to 1.2 °C**. What does this curve prove?",
        options: [
          "The sample is chemically pure cyclohexane cooling very rapidly",
          "The sample is pure water contaminated with dissolved oxygen",
          "The sample is impure cyclohexane because it freezes lower over a range",
          "The thermometer failed because mixtures always freeze above 6.5 °C",
        ],
        answerIndex: 2,
        explanation:
          "Just like melting curves, a pure substance freezes at a single fixed temperature (horizontal plateau at 6.5 °C), whereas impurities **lower** the freezing/melting point and cause state change over a **sloped range** (3.8 °C to 1.2 °C). A common trap is thinking impurities raise the freezing point.",
        hints: [
          "Remember that melting point and freezing point are the same temperature for a pure substance.",
          "Compare both the temperature value, below 6.5 °C, and the sloped shape of the freezing region.",
        ],
      },
      {
        id: "making-and-purifying-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "A student measures a chromatogram and writes **{{R_f = 1.40}}** for a violet food dye. What mistake has the student made?",
        options: [
          "They drew the starting baseline in graphite pencil instead of pen",
          "They placed a glass lid on top of the chromatography beaker",
          "They left the paper running for slightly longer than usual",
          "They divided solvent distance by spot distance upside down",
        ],
        answerIndex: 3,
        explanation:
          "Because a dye spot can **never travel further than the solvent carrying it**, {{R_f}} must ALWAYS lie between **0 and 1**. Getting **1.40** (greater than 1) is the classic signature of inverting the fraction ({{d_{solvent} / d_{spot}}} instead of {{d_{spot} / d_{solvent}}}). Running the paper longer never pushes {{R_f}} above 1.",
        hints: [
          "Can a dissolved spot ever overtake the solvent front that is pushing it up the paper?",
          "Check what value you get if you put the larger number on top of the Rf fraction.",
        ],
      },
      {
        id: "making-and-purifying-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        question:
          "A student holds a **lit splint** inside a test tube of colourless gas and the flame goes out immediately without popping. Why does this **NOT** prove the gas is carbon dioxide?",
        options: [
          "Carbon dioxide always relights a glowing splint instead of extinguishing it",
          "Other non-flammable gases like nitrogen also extinguish a burning splint",
          "Carbon dioxide burns rapidly with a loud squeaky pop in open air",
          "A burning splint only extinguishes when damp blue litmus is present",
        ],
        answerIndex: 1,
        explanation:
          "Extinguishing a flame only shows the gas does not support combustion — several gases (such as **nitrogen** or argon, as well as carbon dioxide) put out a splint. To confirm **carbon dioxide** positively, you MUST bubble it through **clear limewater** and observe it turning **milky white**.",
        hints: [
          "Is carbon dioxide the ONLY gas in the world that puts out a candle or splint flame?",
          "Recall the unique positive chemical test required for carbon dioxide.",
        ],
      },
      {
        id: "making-and-purifying-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "making-soluble-salts",
        question:
          "Which pure metal can be reacted **safely and effectively** with dilute sulfuric acid to make a soluble sulfate salt and hydrogen gas?",
        options: [
          "Pure copper turnings",
          "Pure sodium lumps",
          "Pure silver wire",
          "Pure iron filings",
        ],
        answerIndex: 3,
        explanation:
          "Moderately reactive metals above hydrogen — such as **magnesium, zinc, and iron** — react steadily and safely with dilute acids to form salt + hydrogen (here iron(II) sulfate + {{H_2}}). Watch out for both ends of the reactivity trap: **copper and silver** sit below hydrogen and do not react, while **sodium** reacts dangerously explosively.",
        hints: [
          "Check both extremes of the reactivity series: neither unreactive nor violently explosive!",
          "Which metal lies in the middle zone above hydrogen alongside magnesium and zinc?",
        ],
      },
      {
        id: "making-and-purifying-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "purity-formulations",
        question:
          "Using particle theory, why do impurities **lower** the melting point of a pure crystalline solid?",
        options: [
          "Impurity particles disrupt the neat lattice, weakening forces in places",
          "Impurity particles pack even tighter, making all bonds much stronger",
          "Impurity particles release extra oxygen gas that melts the solid",
          "Impurity particles turn the solid into a pure element with lower mass",
        ],
        answerIndex: 0,
        explanation:
          "In a pure solid, identical particles pack in a uniform repeating crystal lattice, so the forces between them are overcome at one exact temperature. Foreign **impurity particles disrupt that neat packing**, weakening forces in places so melting starts at a lower temperature and spreads across a range. Stronger packing would raise, not lower, the melting point.",
        hints: [
          "Picture neat rows of identical spheres in a pure crystal, then insert differently sized foreign particles.",
          "Does disrupting regular packing make forces between particles stronger or weaker?",
        ],
      },
      {
        id: "making-and-purifying-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distillation-chromatography",
        question:
          "In a **fractional distillation** setup separating miscible liquids, what is the primary function of the **glass beads** packed inside the fractionating column?",
        options: [
          "They filter out insoluble sand and salt grains from the vapour",
          "They give a large surface area so higher-boiling vapour condenses back",
          "They heat the top of the column hotter than the boiling flask below",
          "They absorb the lower-boiling liquid permanently so it cannot escape",
        ],
        answerIndex: 1,
        explanation:
          "The packed **glass beads** provide a huge surface area along a temperature gradient (hot at the bottom, cooler at the top). Higher-boiling vapour cools on the beads and **condenses back down** into the flask, letting only the lowest-boiling vapour reach the side-arm first. A common trap is thinking the glass beads act as a solid filter.",
        hints: [
          "Notice that only VAPOURS enter the fractionating column — solids stay down in the flask.",
          "Why does a tall column packed with cool glass surfaces help separate vapours with close boiling points?",
        ],
      },
      {
        id: "making-and-purifying-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "chemical-gas-tests",
        question:
          "A student adds dilute sulfuric acid to **magnesium ribbon** in Tube X, and to **magnesium carbonate** in Tube Y. Which pair of gas test results will be observed?",
        options: [
          "Tube X turns limewater milky; Tube Y relights a glowing splint",
          "Tube X bleaches damp litmus; Tube Y burns with a squeaky pop",
          "Tube X pops with a lit splint; Tube Y turns limewater milky",
          "Tube X relights a glowing splint; Tube Y pops with a lit splint",
        ],
        answerIndex: 2,
        explanation:
          "Tube X (reactive metal + acid) produces **hydrogen**, which gives a **squeaky pop with a lit splint**. Tube Y (metal carbonate + acid) produces **carbon dioxide**, which turns clear **limewater milky**. A common student trap is mixing up hydrogen and carbon dioxide, or confusing hydrogen's lit splint with oxygen's glowing splint.",
        hints: [
          "Write the gas produced in each tube first: Mg + acid → ? and MgCO₃ + acid → ?",
          "Match each gas to its exact positive test observation.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER M5 — Calculations, Formulations & Lab Techniques (20 MCQs)
  // =========================================================================
  {
    id: "making-and-purifying-m5",
    title: "MCQ Paper 5: Calculations, Formulations & Lab Techniques",
    questions: [
      {
        id: "making-and-purifying-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "making-soluble-salts",
        question:
          "Which acid-to-salt naming pair below is **INCORRECT**?",
        options: [
          "Hydrochloric acid (HCl) → chloride salt",
          "Nitric acid (HNO₃) → chloride salt",
          "Sulfuric acid (H₂SO₄) → sulfate salt",
          "Nitric acid (HNO₃) → nitrate salt",
        ],
        answerIndex: 1,
        explanation:
          "**Nitric acid** ({{HNO_3}}) always produces **nitrate** salts, never chlorides — chlorides come exclusively from **hydrochloric acid** (HCl). A common student slip is mixing up acid roots when writing salt equations quickly under exam pressure.",
        hints: [
          "Match the first part of each acid's name to the salt ending.",
          "Remember: Hydrochloric → chloride, Sulfuric → sulfate, Nitric → nitrate.",
        ],
      },
      {
        id: "making-and-purifying-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "purity-formulations",
        question:
          "Why does a medicinal tablet formulation include a measured amount of **filler / binder** alongside the tiny mass of active drug?",
        options: [
          "To lower the tablet's melting point below human body temperature",
          "To neutralise stomach acid by releasing carbon dioxide gas",
          "To bleach the active drug pure white before packaging",
          "To give the tablet enough bulk and shape to handle safely",
        ],
        answerIndex: 3,
        explanation:
          "Many active drugs are needed in tiny milligram doses that would be almost impossible to pick up on their own. The **filler/binder** gives the tablet practical **bulk and shape** so every dose can be pressed and swallowed reliably. A common trap is thinking fillers are useless impurities rather than engineered parts of a formulation.",
        hints: [
          "Imagine trying to swallow 5 mg of bare medicinal powder without anything holding it together.",
          "Recall the roles of active drug, filler/binder, and coating in a tablet formulation.",
        ],
      },
      {
        id: "making-and-purifying-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "distillation-chromatography",
        question:
          "Which experimental change will actually **alter** the {{R_f}} value of a given food dye during paper chromatography?",
        options: [
          "Changing the mobile phase solvent from water to ethanol",
          "Using a slightly taller strip of the same chromatography paper",
          "Stopping the run 2 minutes earlier at the same temperature",
          "Drawing the pencil baseline 0.5 cm higher up from the bottom",
        ],
        answerIndex: 0,
        explanation:
          "A substance's {{R_f}} value depends on its solubility in the mobile phase and attraction to the stationary phase, so **changing the solvent** (or temperature) changes its {{R_f}}. Stopping earlier or using taller paper simply scales both distances proportionally, leaving {{R_f}} unchanged — a very common student misconception!",
        hints: [
          "Remember which two factors can change a dye's Rf value: solvent and temperature.",
          "Check whether scaling the run distance changes the ratio of spot distance to solvent distance.",
        ],
      },
      {
        id: "making-and-purifying-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "chemical-gas-tests",
        question:
          "Which balanced symbol equation represents the explosive reaction heard during the **hydrogen squeaky-pop test**?",
        options: [
          "{{H_2 + O_2 -> H_2O}}",
          "{{2H_2O -> 2H_2 + O_2}}",
          "{{2H_2 + O_2 -> 2H_2O}}",
          "{{H_2 + Cl_2 -> 2HCl}}",
        ],
        answerIndex: 2,
        explanation:
          "When ignited by a lit splint, hydrogen reacts rapidly with oxygen in air to form water vapour: **{{2H_2 + O_2 -> 2H_2O}}** (4 H atoms and 2 O atoms on each side). Watch out for the classic trap of picking the unbalanced equation {{H_2 + O_2 -> H_2O}} or reversing it into water decomposition.",
        hints: [
          "Count the oxygen atoms on both sides to check that the equation is properly balanced.",
          "Make sure hydrogen and oxygen are on the reactant side and water is on the product side.",
        ],
      },
      {
        id: "making-and-purifying-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "A student reacts dilute **nitric acid** with insoluble **copper(II) hydroxide**. What are ALL the products formed?",
        options: [
          "Copper(II) nitrate, water and carbon dioxide gas",
          "Copper(II) nitrate and hydrogen gas only",
          "Copper(II) sulfate and liquid water only",
          "Copper(II) nitrate and liquid water only",
        ],
        answerIndex: 3,
        explanation:
          "The general neutralisation equation is **acid + metal hydroxide → salt + water** (with NO gas). Nitric acid forms **copper(II) nitrate**, so the products are **copper(II) nitrate and water only**. Students often fall into the trap of adding hydrogen gas (from reactive metals) or carbon dioxide (from carbonates).",
        hints: [
          "Check the general word equation for acid + metal hydroxide.",
          "Confirm both the salt ending from nitric acid and whether any gas is released.",
        ],
      },
      {
        id: "making-and-purifying-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "purity-formulations",
        question:
          "A **400 g** brass gear is an alloy formulation made from **260 g** of copper with the remainder being **zinc**. What percentage by mass of the brass is **zinc**?",
        options: ["65%", "35%", "26%", "40%"],
        answerIndex: 1,
        explanation:
          "First find the mass of zinc: {{400 - 260 = 140}} g. Then calculate percentage by mass: {{(140 / 400) * 100 = 35}}%. The classic trap is dividing 260 by 400 to get **65%** — that is the percentage of **copper**, not zinc!",
        hints: [
          "Read carefully: the question asks for the percentage of ZINC, not copper.",
          "Subtract 260 g from 400 g first, then divide by 400 g and multiply by 100.",
        ],
      },
      {
        id: "making-and-purifying-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "In a water chromatogram, a green dye travels **3.6 cm** while the solvent front travels **9.0 cm**. In a second run using the same solvent, the solvent front travels **15.0 cm**. How far will the green dye travel in the second run?",
        options: ["6.0 cm", "4.5 cm", "7.5 cm", "9.6 cm"],
        answerIndex: 0,
        explanation:
          "First find {{R_f = 3.6 / 9.0 = 0.40}}. Because {{R_f}} stays constant in the same solvent, the new spot distance is {{0.40 * 15.0 = 6.0}} cm. A common trap is simply adding the 6.0 cm increase in solvent front directly to 3.6 cm to get **9.6 cm** instead of keeping the ratio constant.",
        hints: [
          "First calculate the green dye's Rf value from the first run (3.6 ÷ 9.0).",
          "Multiply that Rf value by the new solvent front distance of 15.0 cm.",
        ],
      },
      {
        id: "making-and-purifying-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        question:
          "Why does the test for **oxygen** gas specifically use a **glowing** splint (flame blown out so only an orange ember remains) rather than a fully **burning** splint?",
        options: [
          "Because a fully burning splint turns oxygen into carbon dioxide first",
          "Because a glowing splint causes oxygen to explode with a squeaky pop",
          "Because relighting an ember into flame is a clear positive observation",
          "Because oxygen immediately extinguishes any splint that already has a flame",
        ],
        answerIndex: 2,
        explanation:
          "Blowing out the flame to leave a **glowing orange ember** allows you to clearly witness the dramatic **relighting** into bright flame caused by concentrated oxygen accelerating combustion. Students frequently confuse glowing splints (oxygen) with lit splints (hydrogen squeaky pop).",
        hints: [
          "Think about what you would actually observe if the splint were already fully on fire.",
          "How does starting with an ember make the positive test for oxygen unmistakable?",
        ],
      },
      {
        id: "making-and-purifying-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "When evaporating a filtered zinc sulfate solution, why is the evaporating basin heated over a **boiling water bath** rather than directly over a roaring Bunsen flame?",
        options: [
          "A water bath raises the temperature well above 300 °C to melt the salt",
          "A water bath gives gentle controlled heating without spitting or dehydration",
          "A roaring flame cools the solution down and prevents evaporation occurring",
          "A water bath adds extra sulfuric acid steam into the evaporating basin",
        ],
        answerIndex: 1,
        explanation:
          "Heating over a **boiling water bath** caps the temperature gently near 100 °C, letting water evaporate steadily to the crystallisation point without hazardous **spitting**, thermal decomposition, or driving off water of crystallisation. A common misconception is thinking stronger direct heat produces better crystals faster.",
        hints: [
          "Compare the harsh heat of a roaring Bunsen flame with the gentle heat of steam from a water bath.",
          "Think about both safety (spitting) and crystal quality (water of crystallisation).",
        ],
      },
      {
        id: "making-and-purifying-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "purity-formulations",
        question:
          "Pure propanone boils at **56 °C**, pure ethanol boils at **78 °C**, and pure water boils at **100 °C**. An unknown clear liquid boils completely at a steady **56 °C**. What is the best conclusion?",
        options: [
          "It is an impure mixture of ethanol and water boiling early",
          "It is impure propanone containing dissolved common salt",
          "It is pure ethanol heated too slowly over a water bath",
          "It is a pure substance consistent with pure propanone",
        ],
        answerIndex: 3,
        explanation:
          "Boiling at a **single sharp, steady temperature** proves the liquid is chemically **pure**, and matching **56 °C** identifies it as consistent with **pure propanone**. A frequent trap is thinking dissolved impurities could lower ethanol's boiling point down to 56 °C — non-volatile impurities *raise* boiling points and spread them over a range.",
        hints: [
          "Check BOTH clues: is the boiling point sharp or a range, and which pure liquid matches 56 °C?",
          "Remember that dissolved impurities raise boiling points rather than lowering them sharply.",
        ],
      },
      {
        id: "making-and-purifying-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "During distillation, a student mistakenly attaches the cold water tap to the **TOP** nozzle of the Liebig condenser and lets water drain from the **BOTTOM**. What goes wrong?",
        options: [
          "Cold water leaks directly inside the glass tube into the distillate",
          "The glass condenser immediately shatters because water flows downwards",
          "Water drains rapidly leaving air pockets, so hot vapour cools poorly",
          "The boiling point of the liquid in the flask rises above 200 °C",
        ],
        answerIndex: 2,
        explanation:
          "If cold water enters at the top, gravity pulls it straight down the lower wall leaving **air gaps** in the cooling jacket, reducing heat transfer so hot vapour condenses poorly and may escape. Students often make the intuitive but wrong assumption that connecting water at the top lets gravity help cooling.",
        hints: [
          "Picture water running down a tilted open pipe — does it fill the whole cylinder if poured in at the top?",
          "Why does entering from the bottom force all air pockets out?",
        ],
      },
      {
        id: "making-and-purifying-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        question:
          "When chlorine dissolves on damp blue litmus paper, which chemical product is responsible for **bleaching** the litmus paper **white**?",
        options: [
          "Hypochlorous acid (HClO), which oxidises and destroys the dye",
          "Calcium carbonate (CaCO₃), which coats the paper in white chalk",
          "Pure water vapour (H₂O), which washes the dye off the strip",
          "Hydrogen gas (H₂), which pops and burns the colour away",
        ],
        answerIndex: 0,
        explanation:
          "Chlorine reacts with water on the damp paper ({{Cl_2 + H_2O -> HCl + HClO}}). Hydrochloric acid turns the litmus red, while **hypochlorous acid (HClO)** is a powerful bleach that oxidises and destroys the dye, turning it white. A common trap is confusing white bleached paper with white calcium carbonate precipitate from the CO₂ test.",
        hints: [
          "Recall the two acids produced when Cl₂ reacts with H₂O: HCl and HClO.",
          "One causes the acidic blue-to-red shift; the other is the oxidising bleach.",
        ],
      },
      {
        id: "making-and-purifying-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "When adding insoluble **magnesium oxide** a spatula at a time to warm dilute sulfuric acid, why should you stir thoroughly with a **glass rod** after each spatula?",
        options: [
          "To evaporate half of the water before filtration takes place",
          "To cool the beaker rapidly so salt crystals grow immediately",
          "To break the glass rod tip and check for the crystallisation point",
          "To mix the solid with acid so all acid reacts completely",
        ],
        answerIndex: 3,
        explanation:
          "Stirring with a glass rod keeps insoluble oxide particles dispersed and colliding with acid ions so neutralisation proceeds thoroughly and you can tell accurately when **unreacted solid truly remains** in excess. Don't confuse stirring during reaction with dipping a *cool* glass rod during the later evaporation stage!",
        hints: [
          "Think about what would happen if powder just sat in one clump at the bottom of the beaker.",
          "Keep Step 2 (stirring during reaction) separate from Step 4 (testing crystallisation point).",
        ],
      },
      {
        id: "making-and-purifying-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "purity-formulations",
        question:
          "A **1500 g** bag of garden NPK fertiliser formulation contains **18%** nitrogen compounds, **12%** phosphorus compounds, **10%** potassium compounds, and the rest is **inert carrier filler**. What **mass** (in grams) of inert carrier filler is in the bag?",
        options: ["600 g", "900 g", "60 g", "270 g"],
        answerIndex: 1,
        explanation:
          "First find the percentage of inert filler: {{100% - (18% + 12% + 10%) = 100% - 40% = 60%}}. Then calculate 60% of 1500 g: {{0.60 * 1500 = 900}} g. Watch out for classic traps: **600 g** is the 40% active nutrients mass, **60 g** confuses percentage with grams, and **270 g** is nitrogen alone.",
        hints: [
          "Add 18% + 12% + 10% and subtract from 100% to find the percentage of inert carrier filler.",
          "Now compute 60% of the total 1500 g bag mass.",
        ],
      },
      {
        id: "making-and-purifying-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "Two students test unknown dye samples using water as the solvent. Student 1 gets a spot at **2.4 cm** with a solvent front of **6.0 cm**. Student 2 gets a spot at **4.4 cm** with a solvent front of **11.0 cm**. What can they conclude?",
        options: [
          "Both spots share Rf = 0.40, so they are likely the same dye",
          "The two dyes must be different because 4.4 cm is higher than 2.4 cm",
          "Student 2's dye is nearly twice as soluble in water as Student 1's",
          "Both runs failed because the solvent fronts were not identical",
        ],
        answerIndex: 0,
        explanation:
          "Calculate both {{R_f}} values: Student 1 gives {{2.4 / 6.0 = 0.40}}, and Student 2 gives {{4.4 / 11.0 = 0.40}}. Because their **{{R_f}} values match** in the same solvent, they are likely the **same substance**. A classic trap is comparing raw centimetre heights (4.4 vs 2.4 cm) without dividing by each run's solvent front!",
        hints: [
          "Never compare raw spot heights when two chromatograms ran for different distances.",
          "Calculate Rf for Student 1 (2.4 ÷ 6.0) and for Student 2 (4.4 ÷ 11.0).",
        ],
      },
      {
        id: "making-and-purifying-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "chemical-gas-tests",
        question:
          "Inside a fume cupboard, a student holds a strip of **completely dry** blue litmus paper in a jar of pale-green chlorine gas and sees almost no colour change. Why did the test fail?",
        options: [
          "Dry litmus paper only detects oxygen and carbon dioxide gases",
          "Chlorine gas turns dry blue litmus dark purple instead of white",
          "Without water, chlorine cannot form the acids that turn and bleach it",
          "Pale-green chlorine is completely unreactive with all dyes in water",
        ],
        answerIndex: 2,
        explanation:
          "Dry chlorine gas barely reacts with dry litmus paper because **water is required** for chlorine to dissolve and form hydrochloric acid (turning it red) and hypochlorous acid (bleaching it white). This is why forgetting the word **damp** in an exam answer costs marks!",
        hints: [
          "Look back at the equation Cl₂ + H₂O → HCl + HClO.",
          "What essential reactant is missing when the litmus paper is dry?",
        ],
      },
      {
        id: "making-and-purifying-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "making-soluble-salts",
        question:
          "A chemist reacts dilute **sulfuric acid** with **excess iron filings**, filters the mixture, gently evaporates the filtrate to crystallisation point, cools it slowly, and pats the crystals dry. Which salt crystals are collected and which gas escaped during Step 1?",
        options: [
          "Iron(II) sulfate crystals; hydrogen gas escaped",
          "Iron(II) sulfate crystals; carbon dioxide gas escaped",
          "Iron(II) chloride crystals; hydrogen gas escaped",
          "Iron(II) nitrate crystals; no gas escaped at all",
        ],
        answerIndex: 0,
        explanation:
          "Iron is a reactive metal above hydrogen, so **iron + sulfuric acid → iron(II) sulfate + hydrogen**. Filtering removes excess iron filings, and crystallisation yields **iron(II) sulfate** crystals. A common student trap is saying carbon dioxide escapes (which only happens with a **carbonate**, not a pure metal).",
        hints: [
          "Identify both the acid (sulfuric → sulfate) and the solid type (pure metal, not carbonate).",
          "Recall the general word equation: reactive metal + acid → salt + ?",
        ],
      },
      {
        id: "making-and-purifying-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "purity-formulations",
        question:
          "Before a freezing night forecast to drop to **−4 °C**, winter road crews spread solid **rock salt** (sodium chloride) onto damp highways. How does this prevent sheet ice from forming?",
        options: [
          "Salt reacts exothermically with tarmac to keep roads above 100 °C",
          "Salt raises the freezing point of water well above 0 °C to melt ice",
          "Salt forms a pure covalent compound that never freezes at any temperature",
          "Salt dissolves to form a mixture whose freezing point drops below −4 °C",
        ],
        answerIndex: 3,
        explanation:
          "Rock salt dissolves in surface moisture to create an impure saltwater mixture. Because **impurities lower the freezing/melting point** of water (down to around −10 °C or lower), water stays liquid even at −4 °C. A classic trap is reversing the effect and claiming salt raises the melting point.",
        hints: [
          "Apply the melting/freezing-point purity rule to water with dissolved salt.",
          "Does dissolving salt push the freezing point below 0 °C or above 0 °C?",
        ],
      },
      {
        id: "making-and-purifying-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distillation-chromatography",
        question:
          "Three dyes separate on a paper chromatogram: **Spot L** ({{R_f = 0.85}}), **Spot M** ({{R_f = 0.45}}), and **Spot N** ({{R_f = 0.15}}). Which statement accurately compares Spot L and Spot N?",
        options: [
          "Spot N is the most soluble in the mobile phase and least attracted to paper",
          "Spot L is completely insoluble in the solvent and sticks tightly to paper",
          "Spot L is more soluble in the mobile phase and less attracted to paper",
          "Spot M must be a mixture because its Rf sits halfway between L and N",
        ],
        answerIndex: 2,
        explanation:
          "A higher {{R_f}} value (**Spot L at 0.85**) means the substance is **more soluble in the mobile phase** (solvent) and **less strongly attracted to the stationary phase** (paper), whereas **Spot N at 0.15** sticks much more strongly to the paper. Students sometimes wrongly invert this relationship.",
        hints: [
          "Which spot travelled furthest with the moving solvent: L (0.85) or N (0.15)?",
          "Link travelling further with higher solubility in the mobile phase and weaker attraction to the stationary paper.",
        ],
      },
      {
        id: "making-and-purifying-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "chemical-gas-tests",
        question:
          "A student adds dilute hydrochloric acid to three unlabelled solids containing magnesium:\n- Tube P reacts steadily with **no fizzing**\n- Tube Q fizzes and turns **limewater milky**\n- Tube R fizzes and gives a **squeaky pop** with a lit splint\nWhich row correctly identifies the solids in Tubes P, Q and R?",
        options: [
          "P: magnesium metal, Q: magnesium oxide, R: magnesium carbonate",
          "P: magnesium oxide, Q: magnesium carbonate, R: magnesium metal",
          "P: magnesium carbonate, Q: magnesium metal, R: magnesium oxide",
          "P: magnesium oxide, Q: magnesium metal, R: magnesium carbonate",
        ],
        answerIndex: 1,
        explanation:
          "No fizzing (Tube P) indicates neutralisation with **magnesium oxide** (forming salt + water only). Turning limewater milky (Tube Q) proves CO₂ from **magnesium carbonate**. A squeaky pop (Tube R) proves H₂ from **magnesium metal**. Mixing up which solid releases CO₂ vs H₂ is a classic exam error.",
        hints: [
          "Match each observation to the gas produced: no gas, CO₂, or H₂.",
          "Link no gas → oxide, CO₂ → carbonate, and H₂ → reactive metal.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER M6 — Mastery, Troubleshooting & Multi-Step Synthesis (20 MCQs)
  // =========================================================================
  {
    id: "making-and-purifying-m6",
    title: "MCQ Paper 6: Mastery, Troubleshooting & Multi-Step Synthesis",
    questions: [
      {
        id: "making-and-purifying-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "making-soluble-salts",
        question:
          "Why must **filtration** happen **BEFORE** gentle evaporation when making copper(II) sulfate crystals from warm sulfuric acid and excess copper(II) oxide?",
        options: [
          "To boil away the liquid water before reacting the black solid",
          "To remove unreacted corrosive acid trapped inside the filter paper",
          "To cool the saturated solution down so blue crystals grow quickly",
          "To remove excess insoluble oxide so only pure salt solution is heated",
        ],
        answerIndex: 3,
        explanation:
          "Filtering first traps the **unreacted excess copper(II) oxide** as the residue so that only the clear **copper(II) sulfate filtrate** goes into the evaporating basin. A common trap is thinking filter paper removes unreacted acid — dissolved acid passes straight through filter paper pores!",
        hints: [
          "Remember what two things are inside the beaker right after adding excess insoluble oxide.",
          "Can filter paper trap a dissolved liquid acid, or only an insoluble solid?",
        ],
      },
      {
        id: "making-and-purifying-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "purity-formulations",
        question:
          "Pure salicylic acid melts sharply at **159 °C**. A laboratory tests three white powders:\n- Sample J melts sharply at **159 °C**\n- Sample K melts sharply at **122 °C**\n- Sample L melts from **151 °C to 156 °C**\nWhat is the correct classification of **Sample K**?",
        options: [
          "Impure salicylic acid containing a small quantity of wax",
          "A different chemically pure substance, not salicylic acid",
          "Pure salicylic acid heated over a cooler Bunsen flame",
          "A formulation made by blending Sample J with Sample L",
        ],
        answerIndex: 1,
        explanation:
          "Sample K melts **sharply at a single fixed temperature** (122 °C), which proves it IS chemically **pure** — yet because 122 °C does not match 159 °C, it must be a **different pure substance** (not salicylic acid). A common student trap is assuming any melting point below 159 °C automatically means impure salicylic acid (ignoring the sharp vs range clue!).",
        hints: [
          "Check BOTH purity criteria: is the melting point sharp or a range, and does it match 159 °C?",
          "Only an impure mixture melts over a range; a sharp fixed melting point means a pure substance.",
        ],
      },
      {
        id: "making-and-purifying-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "A beaker contains a mixture of **insoluble sand**, **dissolved sodium chloride**, and **water**. Which pair of separation techniques, in order, recovers **pure sand** AND **pure liquid water**?",
        options: [
          "Evaporation to dryness first, then paper chromatography",
          "Fractional distillation first, then patting dry with filter paper",
          "Filtration first to trap sand, then simple distillation of the filtrate",
          "Simple distillation first to remove sand, then filtration of steam",
        ],
        answerIndex: 2,
        explanation:
          "Step 1: **Filtration** separates insoluble sand (residue) from the salty water (filtrate). Step 2: **Simple distillation** of the salty filtrate boils and condenses pure liquid water (**distillate**), leaving sodium chloride behind. A common trap is picking evaporation, which wastes the water as steam instead of collecting pure liquid water.",
        hints: [
          "First separate the insoluble solid from the salt solution.",
          "Next, remember you must collect PURE LIQUID WATER from the salt solution, not let it escape as steam.",
        ],
      },
      {
        id: "making-and-purifying-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        question:
          "A student answers an exam question asking how to test for **carbon dioxide** by writing only: *'Bubble the gas into a clear liquid and it turns cloudy.'* Why does this answer lose full marks?",
        options: [
          "It fails to name limewater as the specific reagent required",
          "It forgets to say that a glowing splint relights inside the liquid",
          "It should say the clear liquid bleaches completely white instead",
          "It fails to mention that carbon dioxide is a pale green toxic gas",
        ],
        answerIndex: 0,
        explanation:
          "Exam mark schemes for gas tests always require **both** the exact named reagent/apparatus (**limewater**, aqueous calcium hydroxide) AND the exact positive observation (**turns milky/cloudy white**). Writing merely 'clear liquid turns cloudy' is one of the most frequent mark-losing exam mistakes.",
        hints: [
          "Check the Exam Mistakes list: what specific reagent name is missing from the student's sentence?",
          "Would pure water or hydrochloric acid turn milky when carbon dioxide bubbles through it?",
        ],
      },
      {
        id: "making-and-purifying-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "A student drops strips of **pure silver metal** into warm dilute sulfuric acid hoping to make silver sulfate crystals, but observes **no reaction at all**. Why?",
        options: [
          "Silver is so reactive that it evaporated instantly before touching acid",
          "Silver sits below hydrogen in the reactivity series and cannot displace it",
          "Sulfuric acid only reacts with non-metals and never with metal solids",
          "Silver metal immediately neutralised the acid silently without fizzing",
        ],
        answerIndex: 1,
        explanation:
          "Just like copper and gold, **silver sits below hydrogen** in the reactivity series, so it cannot displace hydrogen ions ({{H^+}}) from dilute acids and no reaction occurs. A common student trap is assuming every metal reacts with dilute acid to produce salt + hydrogen.",
        hints: [
          "Recall which three unreactive metals sit below hydrogen in the reactivity series.",
          "Can a metal less reactive than hydrogen displace H₂ gas from dilute sulfuric acid?",
        ],
      },
      {
        id: "making-and-purifying-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "purity-formulations",
        question:
          "Which pair below contains **one chemically pure substance** and **one formulation**?",
        options: [
          "Pure distilled water and pure solid sodium chloride",
          "Stainless steel alloy and unleaded petrol motor fuel",
          "Freshly squeezed orange juice and muddy rainwater",
          "Pure oxygen gas and measured NPK garden fertiliser",
        ],
        answerIndex: 3,
        explanation:
          "**Pure oxygen gas** ({{O_2}}) is a single element (chemically pure), while **NPK garden fertiliser** is a carefully designed mixture with measured proportions of nitrogen, phosphorus and potassium compounds (a **formulation**). Don't fall into the trap of picking two pure substances (water + NaCl) or two formulations (steel + petrol)!",
        hints: [
          "Classify BOTH items in each choice as pure substance, accidental mixture, or formulation.",
          "Look for one single element/compound paired with one engineered useful mixture.",
        ],
      },
      {
        id: "making-and-purifying-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        question:
          "A food safety inspector compares unknown sweet colouring **Z** against three legal reference dyes: **E1** ({{R_f = 0.30}}), **E2** ({{R_f = 0.55}}), and **E3** ({{R_f = 0.80}}). Colouring Z separates into **two spots** at {{R_f = 0.30}} and {{R_f = 0.68}}. What does this prove?",
        options: [
          "Z is a pure mixture of E2 and E3 averaged together at 0.68",
          "Z contains only legal dye E1 because the upper spot is an error",
          "Z is a mixture containing E1 plus an unidentified substance",
          "Z contains all three reference dyes E1, E2 and E3 together",
        ],
        answerIndex: 2,
        explanation:
          "Two spots prove Z is a **mixture**. The spot at **0.30** matches reference dye **E1**, while the spot at **0.68** matches **none** of E1, E2, or E3 — proving Z also contains an **unidentified substance** that needs further testing. A classic student error is averaging E2 (0.55) and E3 (0.80) to get 0.675 ≈ 0.68 — dyes do NOT average their {{R_f}} values!",
        hints: [
          "Match each of Z's spots (0.30 and 0.68) directly against 0.30, 0.55, and 0.80.",
          "Does 0.68 match any of the three legal reference dyes?",
        ],
      },
      {
        id: "making-and-purifying-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        question:
          "In a demonstration linking chemistry to swimming pool disinfection, tiny quantities of **chlorine gas** are generated and tested. Alongside safety goggles, what safety precaution is **mandatory**?",
        options: [
          "Conduct the entire experiment inside a working fume cupboard",
          "Hold a lit Bunsen burner at the mouth of the tube to burn chlorine",
          "Keep the test tube sealed tightly with rubber so pressure builds up",
          "Use completely dry red litmus paper so no acid forms on the strip",
        ],
        answerIndex: 0,
        explanation:
          "Chlorine is a **toxic** gas that irritates and damages the lungs, so all experiments generating or testing it MUST take place inside a **working fume cupboard**. Students sometimes wrongly think holding a lit splint burns chlorine away safely — chlorine is non-flammable and toxic to inhale.",
        hints: [
          "Think about the main health hazard of inhaling chlorine gas.",
          "What specialist laboratory enclosure extracts toxic gases safely away from students?",
        ],
      },
      {
        id: "making-and-purifying-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        question:
          "When making zinc chloride from dilute hydrochloric acid and insoluble zinc oxide, a student adds **too little** zinc oxide so every grain dissolves immediately. If they proceed straight to evaporation and cooling, what is the consequence?",
        options: [
          "Pure large zinc chloride crystals form twice as quickly",
          "Unreacted zinc oxide clogs the filter paper during filtration",
          "Hydrogen gas keeps bubbling out of the dry cooled crystals",
          "Leftover unreacted hydrochloric acid contaminates the salt",
        ],
        answerIndex: 3,
        explanation:
          "If zinc oxide is NOT added in excess, **unreacted hydrochloric acid** stays dissolved in the solution. Because acid is soluble, filtration cannot remove it — so corrosive leftover acid **contaminates** the salt solution and crystals. That is the exact reason insoluble bases are always added **in excess**!",
        hints: [
          "Ask: when all the added powder disappears, is any dilute acid still left unreacted?",
          "Can filtration or gentle cooling remove dissolved unreacted hydrochloric acid?",
        ],
      },
      {
        id: "making-and-purifying-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "purity-formulations",
        question:
          "A decorator paints a wall using **1200 g** of wet emulsion paint formulation. Once completely dry, the solid paint film left on the wall weighs **720 g** because all the solvent evaporated. What percentage by mass of the wet paint was **solvent**?",
        options: ["60%", "40%", "48%", "25%"],
        answerIndex: 1,
        explanation:
          "Mass of evaporated solvent = {{1200 - 720 = 480}} g. Percentage by mass of solvent = {{(480 / 1200) * 100 = 40}}%. Watch out for the classic trap of calculating {{(720 / 1200) * 100 = 60%}} (that is the percentage of dry solids, not solvent) or confusing 480 g with 48%!",
        hints: [
          "First find the mass of solvent lost by subtracting 720 g from 1200 g.",
          "Divide the solvent mass by the original 1200 g wet mass and multiply by 100.",
        ],
      },
      {
        id: "making-and-purifying-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distillation-chromatography",
        question:
          "Why does **simple distillation** (without a fractionating column) fail to separate **ethanol** (b.p. 78 °C) cleanly from **water** (b.p. 100 °C) in one run?",
        options: [
          "Water vapour also rises below 100 °C, so both vapours mix in the condenser",
          "Ethanol and water are immiscible liquids that form two separate layers",
          "Water has the lower boiling point and traps ethanol inside the flask",
          "Simple distillation only works when a Liebig condenser has no water",
        ],
        answerIndex: 0,
        explanation:
          "Because ethanol, boiling at 78 °C, and water, boiling at 100 °C, have relatively close boiling points, significant **water vapour evaporates even near 78 °C**. Without a glass-bead **fractionating column** to condense the higher-boiling water vapour back into the flask, both vapours pass into the condenser together, giving impure distillate. A common student trap is assuming water cannot evaporate at all until it hits 100 °C, or thinking ethanol and water are immiscible.",
        hints: [
          "Does water ONLY evaporate at exactly 100 °C, or does water vapour also form at 78 °C?",
          "What job does a fractionating column perform that simple distillation lacks?",
        ],
      },
      {
        id: "making-and-purifying-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "chemical-gas-tests",
        question:
          "A technician mixes up two unlabelled jars of white powder: **calcium oxide** and **calcium carbonate**. Which quick laboratory test cleanly distinguishes the two powders?",
        options: [
          "Add dilute HCl: both powders release hydrogen that pops loudly",
          "Insert a glowing splint into each dry jar: calcium oxide relights it",
          "Add dilute HCl: only calcium carbonate fizzes and turns limewater milky",
          "Add damp blue litmus to both dry jars: calcium carbonate bleaches it",
        ],
        answerIndex: 2,
        explanation:
          "Reacting with dilute HCl distinguishes them immediately: **calcium carbonate** fizzes vigorously and evolves **CO₂** (which turns clear limewater milky), whereas **calcium oxide** neutralises HCl to form calcium chloride and water with **no gas evolved**. Students sometimes wrongly expect metal oxides to fizz as well.",
        hints: [
          "Compare the products of acid + metal oxide versus acid + metal carbonate.",
          "Which of the two solids produces a gas you can confirm with limewater?",
        ],
      },
      {
        id: "making-and-purifying-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "making-soluble-salts",
        question:
          "Which pair of reactants **CANNOT** use the excess-insoluble-solid filtration method and instead requires a **titration** with an indicator to prepare pure salt crystals?",
        options: [
          "Dilute sulfuric acid and insoluble copper(II) oxide",
          "Dilute nitric acid and soluble potassium hydroxide solution",
          "Dilute hydrochloric acid and insoluble zinc carbonate",
          "Dilute nitric acid and insoluble magnesium oxide",
        ],
        answerIndex: 1,
        explanation:
          "**Potassium hydroxide** is a **soluble alkali** (like sodium hydroxide), so any excess dissolves completely and passes straight through filter paper, contaminating the salt. Exact neutralising volumes must be mixed by **titration**. Copper(II) oxide, zinc carbonate, and magnesium oxide are all insoluble solids that filter cleanly.",
        hints: [
          "Check which solid/base reactant is SOLUBLE in water instead of insoluble.",
          "Filtration only separates an insoluble excess solid from a salt solution.",
        ],
      },
      {
        id: "making-and-purifying-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "purity-formulations",
        question:
          "A pharmaceutical company manufactures **500 mg** cold tablets containing **60%** active drug, **25%** starch binder, **10%** sugar coating, and **5%** lubricant. How many **grams** of active drug are needed to produce **200 tablets**?",
        options: ["60 g", "30 g", "100 g", "600 g"],
        answerIndex: 0,
        explanation:
          "Active drug per tablet = {{0.60 * 500 = 300}} mg = {{0.30}} g. For 200 tablets: {{200 * 0.30 = 60}} g (or {{200 * 300 = 60,000}} mg = **60 g**). Watch out for the decimal conversion trap giving **600 g** (off by ×10) or using 500 mg × 200 = **100 g** (total tablet mass instead of active drug mass).",
        hints: [
          "First calculate 60% of 500 mg to find the mass of active drug in ONE tablet.",
          "Multiply by 200 tablets, then divide by 1000 to convert milligrams to grams.",
        ],
      },
      {
        id: "making-and-purifying-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distillation-chromatography",
        question:
          "On a paper chromatogram, Dye X has {{R_f = 0.72}} and the solvent front rises **10.0 cm** above the pencil baseline. How many centimetres **BELOW the solvent front** does the centre of Dye X sit?",
        options: ["7.2 cm", "0.28 cm", "3.8 cm", "2.8 cm"],
        answerIndex: 3,
        explanation:
          "Distance of Dye X above the pencil baseline = {{0.72 * 10.0 = 7.2}} cm. Therefore, its distance **below the solvent front** is {{10.0 - 7.2 = 2.8}} cm. The classic reading trap is stopping at **7.2 cm** — that is the height *above the baseline*, not the gap *below the solvent front*!",
        hints: [
          "Read the question wording very carefully: it asks how far BELOW the solvent front Dye X sits.",
          "First find Dye X's height above the baseline (0.72 × 10.0), then subtract that from 10.0 cm.",
        ],
      },
      {
        id: "making-and-purifying-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "chemical-gas-tests",
        question:
          "A colourless gas from an acid reaction is tested in three ways: limewater stays clear, damp blue litmus stays blue, and a **lit splint** produces a sharp **squeaky pop**. Which gas and reaction match all three results?",
        options: [
          "Carbon dioxide from zinc carbonate and dilute sulfuric acid",
          "Oxygen from decomposing hydrogen peroxide solution",
          "Hydrogen from zinc metal and dilute sulfuric acid",
          "Chlorine from sodium chloride and dilute nitric acid",
        ],
        answerIndex: 2,
        explanation:
          "Clear limewater rules out CO₂, unchanged damp blue litmus rules out Cl₂, and a **squeaky pop with a lit splint** confirms **hydrogen** ({{H_2}}), which is produced by reacting a reactive metal such as **zinc** with dilute sulfuric acid. Students sometimes pick zinc carbonate out of habit whenever they see fizzing.",
        hints: [
          "Use the positive observation (squeaky pop with a lit splint) to identify the gas.",
          "Match that gas to the right type of acid reaction: reactive metal vs carbonate.",
        ],
      },
      {
        id: "making-and-purifying-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "making-soluble-salts",
        question:
          "After filtering off excess copper(II) oxide, why must the blue filtrate be **evaporated gently to about half its volume** before leaving it to cool, rather than letting the dilute filtrate cool immediately?",
        options: [
          "Evaporating half the water converts copper(II) oxide into sulfate ions",
          "Removing water concentrates the hot filtrate to its crystallisation point",
          "Evaporating drives off leftover sulfuric acid before crystals can form",
          "Cold dilute filtrate boils violently unless half the water is removed",
        ],
        answerIndex: 1,
        explanation:
          "Freshly filtered salt solution is too **dilute** for crystals to form on cooling alone. Gently evaporating roughly half the water concentrates the hot solution until it becomes **saturated (crystallisation point)**, so that cooling forces pure hydrated crystals to precipitate. A common trap is thinking evaporation removes unreacted acid (excess base already neutralised all acid!).",
        hints: [
          "Think about why a very dilute salt solution will not form crystals simply by cooling to room temperature.",
          "How does reducing the water volume prepare the hot solution for crystallisation on cooling?",
        ],
      },
      {
        id: "making-and-purifying-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "purity-formulations",
        question:
          "A colourless liquid boils completely at a steady **100.0 °C** for 8 minutes, and when chilled it freezes sharply at **0.0 °C**. What is the most accurate scientific conclusion?",
        options: [
          "It is salty seawater because salt holds temperatures completely steady",
          "It is pure ethanol because ethanol boils at exactly 100.0 °C",
          "It is chemically pure water with sharp fixed melting and boiling points",
          "It is a medicinal formulation engineered to boil at exactly 100.0 °C",
        ],
        answerIndex: 2,
        explanation:
          "Having **both** a sharp, fixed melting/freezing point (**0.0 °C**) and a sharp, fixed boiling point (**100.0 °C**) proves the sample is a **chemically pure substance** matching pure water ({{H_2O}}). Any dissolved salt or formulation ingredients would lower the freezing point below 0 °C and raise the boiling point above 100 °C over a range.",
        hints: [
          "Check whether the state changes happen sharply at fixed temperatures or over a range.",
          "Match 0.0 °C and 100.0 °C to the known pure substance in your study guide.",
        ],
      },
      {
        id: "making-and-purifying-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distillation-chromatography",
        question:
          "A student removes a paper chromatogram from an ethanol beaker **without marking the solvent front in pencil**, and leaves the strip to dry overnight. Why can they NO LONGER calculate accurate {{R_f}} values the next day?",
        options: [
          "The volatile ethanol evaporated, leaving no visible solvent front line",
          "Overnight drying causes the pencil baseline to fade and disappear",
          "The separated dye spots slide back down to the baseline once dry",
          "Ethanol destroys the chromatography paper fibres after one hour",
        ],
        answerIndex: 0,
        explanation:
          "Ethanol is a clear, volatile liquid that **evaporates completely** as the paper dries. Without immediately marking the **solvent front in pencil**, you can no longer tell how far the solvent travelled — making the denominator in {{R_f = d_{spot} / d_{solvent}}} impossible to measure!",
        hints: [
          "Once clear liquid ethanol dries completely off white paper, can you still see where the wet edge stopped?",
          "Which measurement in the Rf formula is lost when the solvent front is left unmarked?",
        ],
      },
      {
        id: "making-and-purifying-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "chemical-gas-tests",
        question:
          "Tube A contains **oxygen** from decomposing hydrogen peroxide, and Tube B contains **carbon dioxide** from reacting calcium carbonate with dilute hydrochloric acid. If a student inserts a **glowing wooden splint** into BOTH tubes, what will they observe?",
        options: [
          "It gives a squeaky pop in Tube A and relights brightly in Tube B",
          "It relights brightly in both Tube A and Tube B equally fast",
          "It goes out immediately in Tube A and turns milky white in Tube B",
          "It relights into flame in Tube A and goes out immediately in Tube B",
        ],
        answerIndex: 3,
        explanation:
          "Concentrated **oxygen** in Tube A accelerates combustion so the **glowing splint relights** into flame. **Carbon dioxide** in Tube B does not support combustion, so the glowing ember **goes out**. A classic student trap is confusing oxygen's glowing splint test with hydrogen's squeaky-pop lit splint test.",
        hints: [
          "Predict the effect of oxygen on a glowing ember first.",
          "Now predict what happens when a glowing ember is lowered into carbon dioxide, which does not support burning.",
        ],
      },
    ],
  },
];
