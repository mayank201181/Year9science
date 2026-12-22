import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // PAPER P3 — Written Paper 3: Salt Making, Purity & Gas Identification (10 Qs)
  // =========================================================================
  {
    id: "making-and-purifying-p3",
    title: "Written Paper 3: Salt Making, Purity & Gas Identification",
    questions: [
      {
        id: "making-and-purifying-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "making-soluble-salts",
        marks: 2,
        question:
          "Define the term **salt** in chemistry, and write the complete word equation for the reaction between dilute nitric acid and solid zinc oxide.",
        modelAnswer:
          "A salt is an ionic compound formed when hydrogen ions from an acid are replaced by metal ions (or ammonium ions). Word equation: nitric acid + zinc oxide → zinc nitrate + water.",
        markScheme: [
          {
            point:
              "A compound formed when the hydrogen of an acid (its H⁺ ions) is replaced by a metal (or ammonium); the word 'ionic' is not essential",
            keywords: ["ionic compound", "hydrogen ions", "replaced", "metal ions"],
          },
          {
            point:
              "Complete word equation: nitric acid + zinc oxide → zinc nitrate + water",
            keywords: ["zinc nitrate", "water"],
          },
        ],
        commonError:
          "Defining a salt only as 'table salt / sodium chloride', or writing 'hydrogen' instead of 'water' as the second product with a metal oxide.",
        hints: [
          "Explain how a salt forms from an acid by replacing its H⁺ ions.",
          "Remember the general neutralisation equation: acid + metal oxide → salt + water.",
        ],
      },
      {
        id: "making-and-purifying-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "purity-formulations",
        marks: 2,
        question:
          "Explain why a carton labelled **'100% pure apple juice'** is NOT classified as a chemically pure substance by a scientist.",
        modelAnswer:
          "In science, a chemically pure substance consists of only one single element or one single compound. Apple juice is a mixture containing water, natural sugars, acids and vitamins that are not chemically bonded together.",
        markScheme: [
          {
            point:
              "A chemically pure substance contains only a single element or a single compound",
            keywords: ["single element", "single compound", "one element", "one compound"],
          },
          {
            point:
              "Apple juice is a mixture of several substances (e.g. water, sugars, acids, vitamins) not chemically bonded",
            keywords: ["mixture", "sugars", "vitamins", "not chemically bonded"],
          },
        ],
        commonError:
          "Repeating everyday marketing language such as 'nothing artificial was added' instead of stating the scientific single-element/single-compound definition.",
        hints: [
          "Start by stating the exact scientific definition of a pure substance.",
          "Name some of the separate dissolved components inside fruit juice to show it is a mixture.",
        ],
      },
      {
        id: "making-and-purifying-p3-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "chemical-gas-tests",
        marks: 3,
        question:
          "Describe the laboratory test and positive observation for **hydrogen** gas, and name the chemical product formed during the test.",
        modelAnswer:
          "Hold a lit burning wooden splint at the mouth of the test tube. If hydrogen is present, it ignites and burns rapidly with a loud squeaky pop. Rapid combustion with oxygen in air produces water vapour ({{2H_2 + O_2 -> 2H_2O}}).",
        markScheme: [
          {
            point: "Hold a lit / burning splint at the mouth of the test tube",
            keywords: ["lit", "burning splint", "burning wooden"],
          },
          {
            point: "Burns with a squeaky pop",
            keywords: ["squeaky pop", "pop"],
          },
          {
            point: "Produces water / water vapour (H₂O)",
            keywords: ["water", "h2o", "steam"],
          },
        ],
        commonError:
          "Writing 'glowing splint' instead of 'lit/burning splint' (confusing hydrogen with oxygen), or claiming carbon dioxide forms when hydrogen burns.",
        hints: [
          "Check carefully whether hydrogen requires a glowing ember or a lit flame.",
          "Write down what reacts when H₂ burns in air (O₂) to identify the single product.",
        ],
      },
      {
        id: "making-and-purifying-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        marks: 3,
        question:
          "Explain how **simple distillation** recovers pure liquid water from salty seawater, including the correct direction of cooling water flow in the Liebig condenser and why that direction matters.",
        modelAnswer:
          "Heating boils the liquid solvent into steam while the high-boiling salt stays behind in the flask. Steam cools inside the Liebig condenser and turns back into pure liquid distillate collected in a receiving flask. Cold water must enter at the bottom and leave at the top so the cooling jacket stays completely full with no air pockets.",
        markScheme: [
          {
            point:
              "Heating boils/evaporates water into steam while solid salt stays behind in the flask",
            keywords: ["boils", "evaporates", "steam", "stays behind"],
          },
          {
            point:
              "Steam condenses back into pure liquid distillate in the Liebig condenser",
            keywords: ["condenses", "distillate", "turns back into"],
          },
          {
            point:
              "Cold water enters at the bottom and exits at the top so the cooling jacket stays completely full",
            keywords: ["bottom", "top", "jacket stays", "full"],
          },
        ],
        commonError:
          "Saying cold water enters at the top of the condenser 'so gravity pulls it down', which actually leaves air gaps and gives poor cooling.",
        hints: [
          "Trace the state changes of water: liquid → vapour in the flask, then vapour → liquid in the condenser.",
          "Explain why entering cooling water at the lower nozzle fills the jacket completely.",
        ],
      },
      {
        id: "making-and-purifying-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        marks: 4,
        question:
          "After filtering excess copper(II) oxide from copper(II) sulfate solution, a student heats the blue filtrate fiercely on a roaring Bunsen flame until all liquid disappears. Explain two problems with boiling completely to dryness, and describe the correct method to obtain pure dry blue crystals.",
        modelAnswer:
          "Fierce direct boiling causes hazardous spitting of hot salt from the basin. Removing all moisture strongly also drives off the water of crystallisation, leaving dull white anhydrous powder (or decomposing the salt) instead of crisp blue hydrated crystals. Instead, evaporate gently over a boiling water bath until crystallisation point is reached (checked with a cool glass rod). Then turn off the heat, let the saturated liquid cool slowly so large crystals grow, filter, and pat gently between sheets of filter paper.",
        markScheme: [
          {
            point: "Fierce heating causes dangerous spitting out of the basin",
            keywords: ["spitting", "spit"],
          },
          {
            point:
              "Drives off water of crystallisation forming anhydrous powder (or decomposes the salt)",
            keywords: ["water of crystallisation", "anhydrous", "powder", "decompos"],
          },
          {
            point:
              "Evaporate gently (over a water bath) to the crystallisation point",
            keywords: ["water bath", "evaporate gently", "crystallisation point", "glass rod"],
          },
          {
            point:
              "Leave to cool slowly and pat the crystals dry gently between sheets of filter paper",
            keywords: ["cool slowly", "filter paper", "pat"],
          },
        ],
        commonError:
          "Writing only 'it ruins the crystals' without specifically naming spitting AND loss of water of crystallisation / anhydrous powder, or forgetting to pat dry with filter paper.",
        hints: [
          "Think of one SAFETY problem and one CHEMICAL/CRYSTAL problem caused by roasting to dryness.",
          "Describe the gentle heating equipment, when to stop heating, and how to dry the final hydrated crystals safely.",
        ],
      },
      {
        id: "making-and-purifying-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "purity-formulations",
        marks: 4,
        question:
          "Pure paracetamol melts at **169 °C**. Three unlabelled white powders are tested: Sample X melts sharply at **169 °C**, Sample Y melts from **161 °C to 166 °C**, and Sample Z melts sharply at **136 °C**. Identify what each sample is and justify every conclusion using melting-point purity rules.",
        modelAnswer:
          "Sample X is pure paracetamol because it melts at a single sharp fixed temperature matching 169 °C exactly. Sample Y is impure paracetamol because impurities lower the melting point below 169 °C and cause melting over a spread range (5 °C wide). Sample Z is a different pure substance because its sharp fixed melting point proves purity, even though 136 °C does not match paracetamol.",
        markScheme: [
          {
            point:
              "Sample X is pure paracetamol because it melts sharply at the fixed literature value (169 °C)",
            keywords: ["pure paracetamol", "fixed", "exact", "matching"],
          },
          {
            point:
              "Sample Y is impure paracetamol because impurities lower the melting point",
            keywords: ["impure paracetamol", "lower", "below"],
          },
          {
            point:
              "Sample Y melts over a range of temperatures (not sharply)",
            keywords: ["range", "spread", "5 °c"],
          },
          {
            point:
              "Sample Z is a different pure substance because it melts sharply at a different fixed temperature",
            keywords: ["different pure", "another pure", "different substance"],
          },
        ],
        commonError:
          "Calling Sample Z 'very impure paracetamol' simply because 136 °C is lower than 169 °C, overlooking that a sharp single temperature proves it is a DIFFERENT pure compound.",
        hints: [
          "Check TWO features for every sample: (1) sharp value vs temperature range, and (2) whether it matches 169 °C.",
          "Remember that Sample Z melts sharply at one fixed temperature — what does sharpness alone prove?",
        ],
      },
      {
        id: "making-and-purifying-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        marks: 3,
        question:
          "On a paper chromatogram using water, the solvent front moves **10.0 cm** from the pencil baseline while an orange spot moves **6.5 cm** and a blue spot moves **2.5 cm**. Calculate the {{R_f}} value of the orange spot, and explain in terms of the two chromatography phases why the orange spot rose higher than the blue spot.",
        modelAnswer:
          "Divide spot travel by solvent travel: {{R_f = 6.5 / 10.0 = 0.65}} (with no units). The orange dye travelled further because it is more soluble in the water mobile phase than the blue dye. It is also less strongly attracted to the paper stationary phase, so it spends more time moving upwards with the solvent.",
        markScheme: [
          {
            point: "Correct calculation: Rf = 6.5 ÷ 10.0 = 0.65 (no units)",
            keywords: ["0.65"],
          },
          {
            point:
              "Orange dye is more soluble in the mobile phase (water solvent)",
            keywords: ["more soluble", "mobile phase"],
          },
          {
            point:
              "Orange dye is less strongly attracted to the stationary phase (paper)",
            keywords: ["less strongly attracted", "weaker attraction", "stationary phase"],
          },
        ],
        commonError:
          "Adding units such as '0.65 cm', dividing upside down (10.0 ÷ 6.5 = 1.54), or mentioning only solubility while forgetting attraction to the stationary phase.",
        hints: [
          "Use Rf = distance moved by spot ÷ distance moved by solvent, and check that Rf has no units.",
          "Explain movement using BOTH named phases: mobile phase (solvent) and stationary phase (paper).",
        ],
      },
      {
        id: "making-and-purifying-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        marks: 3,
        question:
          "Explain why damp blue litmus paper shows a **two-stage colour change** in chlorine gas, and explain why the test fails if completely dry litmus paper is used.",
        modelAnswer:
          "Water on the damp strip allows chlorine to dissolve and react chemically to form acids, whereas dry chlorine barely reacts with dry paper. First, acidic hydrochloric acid (HCl) turns the blue indicator red. Second, hypochlorous acid (HClO) acts as a strong oxidising bleach that destroys the dye, turning the strip white.",
        markScheme: [
          {
            point:
              "Moisture lets chlorine dissolve and form acids; dry chlorine barely reacts with dry paper",
            keywords: ["dissolve", "water", "moisture", "barely reacts"],
          },
          {
            point:
              "Hydrochloric acid (HCl) / acidic solution turns the blue indicator red first",
            keywords: ["acidic", "hcl", "hydrochloric", "red"],
          },
          {
            point:
              "Hypochlorous acid (HClO) / bleach destroys the dye and bleaches it white",
            keywords: ["bleach", "white", "hclo", "hypochlorous"],
          },
        ],
        commonError:
          "Forgetting either the initial acidic 'red' step or failing to explain why moisture is chemically necessary for chlorine to form HCl and HClO.",
        hints: [
          "Recall the reaction between chlorine and water on the paper: Cl₂ + H₂O → HCl + HClO.",
          "Match each acid formed to one stage of the colour change (blue → red → white).",
        ],
      },
      {
        id: "making-and-purifying-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "purity-formulations",
        marks: 4,
        question:
          "A **500 mg** pain-relief tablet contains **325 mg** of active drug, **125 mg** of starch binder, and **50 mg** of sugar coating. Calculate the percentage by mass of the active drug, state why this tablet is called a formulation, and explain the specific roles of BOTH the binder and the coating.",
        modelAnswer:
          "Percentage of active ingredient = {{(325 / 500) * 100 = 65}}%. The tablet is a formulation because it is a designed mixture with carefully measured proportions of substances engineered as a useful product. The starch binder holds the tablet together and gives it practical bulk and shape so the small drug dose can be handled. The outer coating masks bitter flavours and controls how the medicine releases inside the body.",
        markScheme: [
          {
            point: "Percentage calculation: (325 ÷ 500) × 100 = 65%",
            keywords: ["65%", "65"],
          },
          {
            point:
              "Formulation = a mixture designed as a useful product, or made by mixing its parts in carefully measured proportions",
            keywords: ["designed mixture", "measured", "useful product"],
          },
          {
            point: "Binder/filler holds the tablet together or gives it bulk and shape",
            keywords: ["bulk","shape","together"],
          },
          {
            point: "Coating masks the bitter taste or controls how the drug is released",
            keywords: ["bitter", "taste", "flavour", "release"],
          },
        ],
        commonError:
          "Giving 325% or dividing 500 by 325, or defining a formulation simply as 'a mixture' without saying that it is designed, or measured out, for a purpose.",
        hints: [
          "Calculate (mass of active drug ÷ total mass) × 100 first.",
          "Include 'designed mixture' and 'measured proportions' in your formulation explanation, then state one role for binder and one for coating.",
        ],
      },
      {
        id: "making-and-purifying-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "making-soluble-salts",
        marks: 4,
        question:
          "Compare the reactions of **magnesium metal**, **magnesium oxide**, and **magnesium carbonate** with dilute hydrochloric acid. State ALL products formed in each case, identify which reactions fizz, and give the positive gas test for every gas released.",
        modelAnswer:
          "Magnesium metal reacts with effervescence to produce magnesium chloride and hydrogen gas. Magnesium oxide undergoes neutralisation with no fizzing, producing magnesium chloride and liquid water only. Magnesium carbonate reacts with vigorous effervescence to form magnesium chloride, water, and carbon dioxide gas. Confirm hydrogen using a lit splint (burns with a squeaky pop) and confirm carbon dioxide by bubbling through limewater (turns milky white).",
        markScheme: [
          {
            point:
              "Magnesium metal → magnesium chloride + hydrogen (fizzes/effervescence)",
            keywords: ["hydrogen", "effervescence", "fizz"],
          },
          {
            point:
              "Magnesium oxide → magnesium chloride + water only (no fizzing / no gas)",
            keywords: ["no fizzing", "no gas", "water only", "neutralisation"],
          },
          {
            point:
              "Magnesium carbonate → magnesium chloride + water + carbon dioxide (fizzes)",
            keywords: ["carbon dioxide", "co2"],
          },
          {
            point:
              "Positive tests: lit splint squeaky pop for H₂ AND limewater turns milky for CO₂",
            keywords: ["squeaky pop", "limewater", "milky"],
          },
        ],
        commonError:
          "Claiming magnesium oxide produces hydrogen or carbon dioxide, or forgetting to include water as a product alongside carbon dioxide for magnesium carbonate.",
        hints: [
          "All three reactions form the exact same salt (magnesium chloride), but their by-products differ.",
          "Check which two produce gases, and give BOTH the reagent/splint AND positive observation for each gas.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER P4 — Written Paper 4: Particle Models, Diagnostics & Experimental Design (10 Qs)
  // =========================================================================
  {
    id: "making-and-purifying-p4",
    title: "Written Paper 4: Particle Models, Diagnostics & Experimental Design",
    questions: [
      {
        id: "making-and-purifying-p4-q01",
        kind: "written",
        difficulty: "core",
        guideRef: "purity-formulations",
        marks: 3,
        question:
          "Explain, using particle ideas, why dissolving common salt into pure water **lowers** its melting/freezing point and **raises** its boiling point.",
        modelAnswer:
          "In pure ice, water molecules pack in a uniform repeating crystal lattice, so the forces between the molecules are all overcome at one fixed temperature. Dissolved salt particles disrupt that neat packing, weakening forces in places so melting starts earlier at a lower temperature and across a range. When boiling, non-volatile solute particles sit at the liquid surface and obstruct solvent molecules escaping into the gas phase, so more thermal energy and a higher temperature are needed.",
        markScheme: [
          {
            point:
              "Foreign impurity particles disrupt the regular/uniform repeating crystal lattice",
            keywords: ["disrupt", "lattice", "packing"],
          },
          {
            point:
              "Weakened forces require less thermal energy so melting happens at a lower temperature (over a range)",
            keywords: ["weaken", "earlier", "range", "less thermal"],
          },
          {
            point:
              "Non-volatile solute particles sit at the liquid surface and obstruct water molecules escaping into gas",
            keywords: ["surface", "obstruct", "block", "escaping"],
          },
        ],
        commonError:
          "Simply restating that salt 'lowers melting point and raises boiling point' without explaining the underlying crystal-lattice disruption and surface obstruction at the particle level.",
        hints: [
          "For melting, contrast the uniform lattice of a pure solid against a lattice disrupted by foreign particles.",
          "For boiling, picture non-volatile salt particles sitting right at the liquid surface blocking escaping water molecules.",
        ],
      },
      {
        id: "making-and-purifying-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "making-soluble-salts",
        marks: 3,
        question:
          "A student prepares **zinc chloride** safely by reacting excess **zinc metal** with dilute hydrochloric acid. Explain why zinc works safely here, why **potassium metal** must NEVER be used in the same way to make potassium chloride, and why **silver metal** fails to make silver chloride.",
        modelAnswer:
          "Zinc sits moderately above hydrogen in the reactivity series, so it displaces hydrogen steadily and safely to form salt solution and H₂ bubbles. Potassium is dangerously reactive and reacts violently or explosively with dilute acid, making it far too hazardous. Silver lies below hydrogen in the reactivity series, so it is too unreactive to displace hydrogen and no reaction occurs.",
        markScheme: [
          {
            point:
              "Zinc is moderately reactive / above hydrogen so it displaces hydrogen steadily and safely",
            keywords: ["above hydrogen", "steadily", "moderately", "displaces"],
          },
          {
            point:
              "Potassium is dangerously reactive and reacts violently/explosively with dilute acid",
            keywords: ["violently", "explosiv", "dangerously reactive", "too reactive"],
          },
          {
            point:
              "Silver sits below hydrogen so it is unreactive and no reaction occurs",
            keywords: ["below hydrogen", "unreactive", "no reaction"],
          },
        ],
        commonError:
          "Saying potassium does not react (confusing extreme reactivity with low reactivity), or forgetting to link metal behaviour to the position of hydrogen in the reactivity series.",
        hints: [
          "Place zinc, potassium, and silver relative to HYDROGEN in the reactivity series.",
          "Explain the two opposite reasons why the very top (K) and bottom (Ag) metals are unsuitable.",
        ],
      },
      {
        id: "making-and-purifying-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        marks: 4,
        question:
          "A forensic chemist compares ink from a forged cheque (**Sample F**) against three suspect pens (**Pen 1**, **Pen 2**, and **Pen 3**) on a single water chromatogram whose solvent front moved **8.0 cm** from the pencil baseline:\n- **Sample F** separates into two spots at **2.0 cm** and **6.0 cm**.\n- **Pen 1** gives one spot at **2.0 cm**.\n- **Pen 2** gives two spots at **2.0 cm** and **6.0 cm**.\n- **Pen 3** gives one spot at **0.0 cm** (still stuck on the pencil baseline).\nCalculate the {{R_f}} values of both spots in Sample F, deduce what the evidence indicates about Sample F and Pen 2, explain Pen 3's result, and suggest how to test Pen 3 further.",
        modelAnswer:
          "The two spots in Sample F have {{R_f = 2.0 / 8.0 = 0.25}} and {{R_f = 6.0 / 8.0 = 0.75}} (with no units). Because Sample F split into two spots it is a mixture, and because both heights match Pen 2 in water, Sample F and Pen 2 are likely the same ink. Pen 3 stayed stuck at 0.0 cm ({{R_f = 0}}), showing its ink is insoluble in water. To separate and test Pen 3 further, repeat the chromatogram using a different solvent such as ethanol.",
        markScheme: [
          {
            point:
              "Correct Rf values for Sample F: 2.0 ÷ 8.0 = 0.25 and 6.0 ÷ 8.0 = 0.75 (no units)",
            keywords: ["0.25", "0.75"],
          },
          {
            point:
              "Sample F is a mixture and likely matches Pen 2 (same Rf values / spot heights in water)",
            keywords: ["mixture", "same ink", "match", "likely"],
          },
          {
            point:
              "Pen 3 is insoluble in water because it stayed on the baseline (Rf = 0)",
            keywords: ["insoluble", "0"],
          },
          {
            point:
              "Repeat chromatography using a different solvent (e.g. ethanol) to dissolve and separate Pen 3",
            keywords: ["different solvent", "ethanol", "another solvent"],
          },
        ],
        commonError:
          "Claiming Pen 1 wrote the cheque just because its single 2.0 cm spot matches one of Sample F's spots, or suggesting running Pen 3 for longer in the same water rather than changing the solvent.",
        hints: [
          "Divide each of Sample F's spot distances (2.0 cm and 6.0 cm) by 8.0 cm to find both Rf values.",
          "Check which suspect pen matches ALL of Sample F's spots, and think about what Rf = 0 means for Pen 3's solubility in water.",
        ],
      },
      {
        id: "making-and-purifying-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "chemical-gas-tests",
        marks: 4,
        question:
          "Explain the chemistry of the **limewater test** for carbon dioxide, including a balanced symbol equation, and describe what happens if **excess** carbon dioxide keeps bubbling through the milky liquid for a long time.",
        modelAnswer:
          "Clear limewater is aqueous calcium hydroxide, {{Ca(OH)_2}}. Carbon dioxide reacts with it to form an insoluble white precipitate of calcium carbonate ({{CaCO_3}}) that scatters light, turning the liquid cloudy milky white. Balanced equation: {{Ca(OH)_2 + CO_2 -> CaCO_3 + H_2O}}. If excess gas continues bubbling for a long time, the chalky solid reacts further with water and CO₂ to form soluble calcium hydrogencarbonate ({{Ca(HCO_3)_2}}), making the liquid turn clear and colourless again.",
        markScheme: [
          {
            point: "Limewater is aqueous calcium hydroxide (Ca(OH)₂)",
            keywords: ["calcium hydroxide", "ca(oh)2", "ca(oh)_2"],
          },
          {
            point:
              "Forms insoluble white calcium carbonate (CaCO₃) precipitate causing milkiness",
            keywords: ["calcium carbonate", "precipitate", "insoluble"],
          },
          {
            point: "Balanced symbol equation: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O",
            keywords: ["caco3", "caco_3", "h2o", "h_2o"],
          },
          {
            point:
              "Continued bubbling turns the solution clear/colourless again by forming soluble calcium hydrogencarbonate",
            keywords: ["clear", "colourless", "hydrogencarbonate", "soluble"],
          },
        ],
        commonError:
          "Calling limewater itself 'calcium carbonate' instead of 'calcium hydroxide', omitting water from the equation, or thinking extra CO₂ just makes the mixture stay milky forever.",
        hints: [
          "Name the dissolved chemical in fresh limewater AND the insoluble white solid precipitated.",
          "Recall the limestone-cave extension from the Think Deeper note for what happens with prolonged excess CO₂.",
        ],
      },
      {
        id: "making-and-purifying-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "distillation-chromatography",
        marks: 4,
        question:
          "A round-bottom flask holds a miscible mixture of **propanone** (b.p. 56 °C), **ethanol** (b.p. 78 °C), and **water** (b.p. 100 °C). Describe how fractional distillation separates pure samples of all three liquids, stating where the thermometer bulb must sit and how the chemist knows when to swap receiving flasks.",
        modelAnswer:
          "Vapours rise up a fractionating column packed with glass beads that creates a temperature gradient, causing higher-boiling vapours to condense back down into the flask. The thermometer bulb must sit level with the side-arm opening entering the Liebig condenser so it reads the exact temperature of escaping vapour. Liquids distil over in ascending boiling-point order: propanone at 56 °C first, ethanol at 78 °C second, and water at 100 °C last. Whenever the steady plateau temperature starts climbing toward the next boiling point, the chemist swaps receiving flasks.",
        markScheme: [
          {
            point:
              "Fractionating column with glass beads creates a temperature gradient so higher-boiling vapours condense back into the flask",
            keywords: ["column", "glass beads", "gradient", "condense back"],
          },
          {
            point:
              "Thermometer bulb positioned level with the side-arm entering the condenser",
            keywords: ["side-arm", "side arm", "level with"],
          },
          {
            point:
              "Collected in increasing boiling-point order: propanone (56 °C) → ethanol (78 °C) → water (100 °C)",
            keywords: ["propanone", "ethanol", "increasing", "lowest"],
          },
          {
            point:
              "Swap receiving flasks when the thermometer reading begins rising above the steady boiling point",
            keywords: ["rising", "climbing", "swap", "starts rising"],
          },
        ],
        commonError:
          "Placing the thermometer bulb submerged inside the boiling liquid flask (which reads the hot mixture rather than the pure escaping vapour), or listing water first instead of lowest-boiling propanone.",
        hints: [
          "Explain how the glass-bead column separates vapours by temperature gradient.",
          "Check where the thermometer measures pure vapour temperature, the exact boiling-point order, and the temperature signal to change flasks.",
        ],
      },
      {
        id: "making-and-purifying-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "purity-formulations",
        marks: 3,
        question:
          "Explain TWO real-world applications of mixtures: (a) why winter road crews spread **rock salt** onto damp roads when air temperatures drop to −5 °C, and (b) why engineers build bridges from **steel** formulations rather than pure iron.",
        modelAnswer:
          "(a) Rock salt dissolves in thin surface water to create an impure mixture whose freezing point drops well below −5 °C (down to around −10 °C), stopping dangerous sheet ice from forming. (b) Steel is an engineered alloy formulation containing carefully measured proportions of iron with carbon (and, in some steels, other metals such as chromium). Those precise additions make steel far stronger and harder than soft pure iron.",
        markScheme: [
          {
            point:
              "Dissolved rock salt creates an impure mixture whose freezing/melting point is lowered below −5 °C, preventing ice",
            keywords: ["impure", "freezing point", "lower", "below"],
          },
          {
            point:
              "Steel is an alloy formulation with carefully measured proportions of carbon/chromium added to iron",
            keywords: ["alloy", "formulation", "measured", "carbon"],
          },
          {
            point:
              "Gives much greater strength, hardness and durability than pure iron",
            keywords: ["stronger", "harder", "corrosion", "durable"],
          },
        ],
        commonError:
          "Claiming salt 'heats up the road' or 'raises the melting point of ice', or calling steel a chemically pure compound rather than an engineered alloy formulation.",
        hints: [
          "For part (a), connect dissolved rock salt directly to how impurities alter the freezing point of water.",
          "For part (b), identify steel as an alloy formulation with measured percentages of elements like carbon/chromium and state the improved properties.",
        ],
      },
      {
        id: "making-and-purifying-p4-q07",
        kind: "written",
        difficulty: "challenge",
        guideRef: "making-soluble-salts",
        marks: 5,
        question:
          "Sam writes this flawed plan to make pure dry crystals of **copper(II) chloride**:\n1. Mix cold dilute hydrochloric acid with pure copper metal turnings.\n2. Add only half a spatula of solid so nothing is left over at the bottom.\n3. Boil the liquid strongly in an evaporating basin until bone-dry powder remains.\nIdentify the mistakes and missing step in Sam's plan, explain why each causes a problem, and state the corrected steps.",
        modelAnswer:
          "First, pure copper sits below hydrogen in the reactivity series so it will not react with dilute HCl; Sam should use insoluble copper(II) oxide or copper(II) carbonate and warm the acid gently. Second, adding only a tiny amount leaves unreacted corrosive acid contaminating the product; Sam must add the solid in excess until unreacted solid stays at the bottom. Third, Sam completely omitted filtration — the mixture must be filtered to remove excess solid residue and keep the filtrate. Fourth, fierce boiling to dryness causes spitting and drives off water of crystallisation to form anhydrous powder. Instead, evaporate gently over a boiling water bath to the crystallisation point, leave to cool slowly, and pat crystals dry gently between sheets of filter paper.",
        markScheme: [
          {
            point:
              "Copper metal is below hydrogen / unreactive with dilute acid; replace with insoluble copper(II) oxide or carbonate (and warm acid gently)",
            keywords: ["below hydrogen", "oxide", "carbonate", "unreactive"],
          },
          {
            point:
              "Too little solid leaves unreacted acid contaminating the salt; must add solid in excess until solid remains",
            keywords: ["excess", "unreacted acid", "contaminat"],
          },
          {
            point:
              "Missing filtration step: must filter to remove unreacted solid residue and keep the filtrate",
            keywords: ["filter", "filtration", "residue", "filtrate"],
          },
          {
            point:
              "Boiling strongly to dryness causes spitting and removes water of crystallisation (anhydrous powder / decomposition)",
            keywords: ["spitting", "water of crystallisation", "anhydrous", "decompos"],
          },
          {
            point:
              "Evaporate gently (water bath) to crystallisation point, cool slowly, and pat dry between filter paper",
            keywords: ["water bath", "crystallisation point", "cool slowly", "filter paper"],
          },
        ],
        commonError:
          "Spotting the unreactive copper metal and boiling-to-dryness flaws, yet overlooking the missing filtration step needed once excess insoluble oxide/carbonate is added.",
        hints: [
          "Audit all three numbered steps carefully — AND check which crucial separation step is completely missing between Step 2 and Step 3!",
          "For every error, state BOTH why it fails AND what Sam should do instead.",
          "Remember: warm gently, insoluble base in excess, filter, gentle evaporation over water bath, cool slowly, pat between filter paper.",
        ],
      },
      {
        id: "making-and-purifying-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "distillation-chromatography",
        marks: 4,
        question:
          "In water at 20 °C, Dye D has {{R_f = 0.45}}. Explain why letting the chromatogram run for longer leaves its {{R_f}} value unchanged, calculate how far Dye D travels when the solvent front reaches **12.0 cm**, and predict what happens to its {{R_f}} value if the solvent is switched to ethanol.",
        modelAnswer:
          "Dye D continually partitions between sticking to the stationary paper and dissolving in the mobile solvent in a fixed ratio, so it travels at a constant fraction of the solvent's speed. Running for longer increases both the spot distance and the solvent distance by the same factor, so their ratio stays identical. Rearranging gives spot travel = {{0.45 * 12.0 = 5.4}} cm. Switching to ethanol alters the dye's solubility in the mobile phase and balance of attractions, so its {{R_f}} value will change.",
        markScheme: [
          {
            point:
              "Constant partitioning / fixed ratio between stationary and mobile phase (constant fraction of solvent speed)",
            keywords: ["partition", "fixed ratio", "constant fraction", "balance"],
          },
          {
            point:
              "A longer run increases both the spot distance and the solvent distance by the same factor, so their ratio stays the same",
            keywords: ["doubles both", "both", "identical", "quotient", "same ratio"],
          },
          {
            point: "Calculation: 0.45 × 12.0 = 5.4 cm",
            keywords: ["5.4"],
          },
          {
            point:
              "Switching to ethanol changes solubility/attraction balance, so the Rf value changes",
            keywords: ["solubility", "will change", "changes", "alters"],
          },
        ],
        commonError:
          "Saying 'a longer run gives a bigger Rf value' (forgetting that the solvent front moves further too) or assuming Rf is a permanent constant that stays 0.45 even when the solvent is changed.",
        hints: [
          "Think about how both the numerator (spot distance) and denominator (solvent distance) change when you let the strip run for longer.",
          "Rearrange Rf = spot ÷ solvent to compute spot distance = 0.45 × 12.0.",
          "Remember whether changing the mobile phase changes a substance's Rf value.",
        ],
      },
      {
        id: "making-and-purifying-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "chemical-gas-tests",
        marks: 5,
        question:
          "You are given four unlabelled test tubes containing **hydrogen**, **oxygen**, **carbon dioxide**, and **chlorine**. Describe a safe, complete laboratory procedure stating the exact test method, exact positive observation for ALL four gases, and the essential safety precaution.",
        modelAnswer:
          "Carry out the investigation inside a working fume cupboard because chlorine is a toxic, lung-irritating gas. Test with damp blue litmus paper: chlorine turns it red first and then bleaches it white. Insert a glowing wooden splint into another sample: oxygen makes the glowing ember relight into flame. Hold a lit burning splint at the mouth of a tube: hydrogen ignites with a sharp squeaky pop. Bubble gas through clear limewater: carbon dioxide turns it milky cloudy white.",
        markScheme: [
          {
            point:
              "Perform inside a working fume cupboard because chlorine is toxic",
            keywords: ["fume cupboard", "toxic"],
          },
          {
            point:
              "Chlorine: damp litmus paper is bleached white (blue litmus turns red first)",
            keywords: ["damp", "bleach", "white"],
          },
          {
            point: "Oxygen: glowing splint relights",
            keywords: ["glowing", "relight"],
          },
          {
            point: "Hydrogen: lit/burning splint burns with a squeaky pop",
            keywords: ["lit", "burning splint", "squeaky pop"],
          },
          {
            point: "Carbon dioxide: bubble through limewater → turns milky/cloudy white",
            keywords: ["limewater", "milky", "cloudy"],
          },
        ],
        commonError:
          "Swapping 'lit splint' and 'glowing splint', forgetting the crucial word 'damp' for litmus paper, or omitting the fume cupboard safety requirement for toxic chlorine.",
        hints: [
          "State the safety precaution for the toxic gas right at the start.",
          "Give BOTH the exact test reagent/splint AND the exact positive observation for all four gases (H-Pop, O-Glow, C-Lime, Cl-Bleach).",
        ],
      },
      {
        id: "making-and-purifying-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "chemical-gas-tests",
        marks: 5,
        question:
          "A pupil adds dilute sulfuric acid separately to two unlabelled solids:\n- **Solid A** (green powder) fizzes vigorously, forming a bright **blue** solution; the gas turns limewater milky.\n- **Solid B** (shiny grey ribbon) fizzes vigorously, forming a **colourless** solution; the gas gives a squeaky pop with a lit splint.\nDeduce the exact chemical name of Solid A, state what type of substance Solid B is, name both gases, name the salt produced from Solid A, and explain how heating a solid can show whether it is chemically pure.",
        modelAnswer:
          "Because the gas from Solid A turns limewater milky it is carbon dioxide, proving a carbonate, and the bright blue solution confirms copper(II) ions — so Solid A is copper(II) carbonate. The squeaky pop from Solid B identifies hydrogen gas, showing Solid B is a reactive metal above hydrogen (such as magnesium or zinc). Reacting copper(II) carbonate with sulfuric acid forms the salt copper(II) sulfate. To check whether a solid is pure, measure its melting point (or plot a heating curve). A chemically pure solid melts sharply at one fixed temperature, whereas impurities lower the melting point and cause melting over a broad range. (This works for solids that melt without breaking down; hydrated copper(II) sulfate crystals lose their water first.)",
        markScheme: [
          {
            point:
              "Gas from Solid A is carbon dioxide and Solid A is copper(II) carbonate",
            keywords: ["carbon dioxide", "copper(ii) carbonate", "copper carbonate"],
          },
          {
            point:
              "Gas from Solid B is hydrogen and Solid B is a reactive metal (e.g. magnesium or zinc)",
            keywords: ["hydrogen", "reactive metal", "magnesium", "zinc"],
          },
          {
            point: "Salt formed from Solid A is copper(II) sulfate",
            keywords: ["copper(ii) sulfate", "copper sulfate", "copper(ii) sulphate"],
          },
          {
            point:
              "Check purity by measuring melting point (or plotting a heating curve)",
            keywords: ["melting point", "heating curve"],
          },
          {
            point:
              "Pure sample melts sharply at a single fixed temperature (whereas impurities lower and broaden the range)",
            keywords: ["sharp", "fixed temperature", "range"],
          },
        ],
        commonError:
          "Identifying Solid A as copper(II) oxide (forgetting that oxides do not fizz or release CO₂), or saying 'check that it looks clean' instead of using a sharp, fixed melting point to show purity.",
        hints: [
          "Combine TWO clues for Solid A: green powder + blue solution (which metal?) AND limewater milky (which anion?).",
          "Use the squeaky pop test to identify the gas and reactant class for Solid B.",
          "Finish by naming the sulfuric-acid salt from Solid A and the physical constant test for chemical purity.",
        ],
      },
    ],
  },
];
