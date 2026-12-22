import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER M1 — Foundations & Core Recall (15 MCQs)
  // =========================================================================
  {
    id: "oil-and-pollution-m1",
    title: "MCQ Paper 1: Alkanes, Fractions, Cracking & Combustion",
    questions: [
      {
        id: "oil-and-pollution-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hydrocarbons-alkanes",
        question:
          "Which statement gives the exact scientific definition of a **hydrocarbon**?",
        options: [
          "A compound containing hydrogen and carbon atoms only",
          "A mixture containing carbon, hydrogen and oxygen gas",
          "Any liquid fuel dissolved inside cold distilled water",
          "An element formed from compressed marine plankton",
        ],
        answerIndex: 0,
        explanation:
          "A **hydrocarbon** is strictly a compound made of **hydrogen and carbon atoms ONLY**. Compounds such as ethanol ({{C_2H_5OH}}) also contain oxygen, so they are NOT hydrocarbons.",
        hints: [
          "Look for the crucial limiting word 'only' in the definition.",
        ],
      },
      {
        id: "oil-and-pollution-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hydrocarbons-alkanes",
        question:
          "What is the molecular formula of the alkane **propane**?",
        options: ["CH₄", "C₃H₈", "C₃H₆", "C₄H₁₀"],
        answerIndex: 1,
        explanation:
          "Propane has **3** carbon atoms (Monkeys Eat **Peeled** Bananas). Using the alkane general formula {{C_{n}H_{2n+2}}} with {{n = 3}} gives {{2(3) + 2 = 8}} hydrogens → **{{C_3H_8}}**. {{C_3H_6}} is propene (an alkene).",
        hints: [
          "Use 'Monkeys Eat Peeled Bananas' to find how many carbons are in propane.",
          "Substitute n = 3 into CₙH₂ₙ₊₂.",
        ],
      },
      {
        id: "oil-and-pollution-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hydrocarbons-alkanes",
        question:
          "As the carbon chain length of an alkane **increases**, how do its boiling point and viscosity change?",
        options: [
          "Boiling point decreases and viscosity decreases",
          "Boiling point increases and viscosity decreases",
          "Boiling point increases and viscosity increases",
          "Boiling point decreases and viscosity increases",
        ],
        answerIndex: 2,
        explanation:
          "Longer hydrocarbon molecules experience stronger intermolecular forces between them, so both **boiling point** and **viscosity** (thickness) **increase** as chain length increases.",
        hints: [
          "Compare short methane gas with thick, sticky bitumen at the bottom of a column.",
        ],
      },
      {
        id: "oil-and-pollution-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fractional-distillation-oil",
        question:
          "How does temperature vary inside an industrial crude oil **fractionating column**?",
        options: [
          "Coolest at the bottom and hottest at the very top",
          "Constant at 100 °C from the bottom to the very top",
          "Hottest in the exact middle and freezing at both ends",
          "Hottest at the bottom and coolest at the very top",
        ],
        answerIndex: 3,
        explanation:
          "Hot crude oil vapour at ~350 °C enters near the bottom, so the column is **hottest at the bottom and coolest at the top** at ~25 °C. Vapours cool as they rise and condense at their own boiling points.",
        hints: [
          "Where does the hot vapour from the furnace enter the fractionating tower?",
        ],
      },
      {
        id: "oil-and-pollution-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fractional-distillation-oil",
        question:
          "Which crude oil fraction is primarily used as aviation fuel for **jet aircraft**?",
        options: [
          "Refinery gases",
          "Heavy bitumen",
          "Kerosene",
          "Fuel oil",
        ],
        answerIndex: 2,
        explanation:
          "**Kerosene** (paraffin) condenses between petrol and diesel and is used as aviation jet fuel. Bitumen surfaces roads, fuel oil powers cargo ships, and refinery gases are used for cooking and heating.",
        hints: [
          "Recall the 6 fractions in order: Refinery gases, Petrol, Kerosene, Diesel, Fuel oil, Bitumen.",
        ],
      },
      {
        id: "oil-and-pollution-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cracking-alkenes",
        question:
          "What colour change occurs when an unsaturated **alkene** is shaken with **orange bromine water**?",
        options: [
          "Orange to colourless",
          "Colourless to bright blue",
          "Orange to milky white",
          "Orange stays unchanged",
        ],
        answerIndex: 0,
        explanation:
          "Alkenes contain a reactive **{{C=C}} double bond** that reacts rapidly with bromine, turning orange bromine water **colourless**. Saturated alkanes leave bromine water orange.",
        hints: [
          "Remember: bromine adds across the C=C double bond, removing the orange bromine colour.",
        ],
      },
      {
        id: "oil-and-pollution-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cracking-alkenes",
        question:
          "What is the general formula for the homologous series of **alkenes**?",
        options: ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙHₙ"],
        answerIndex: 1,
        explanation:
          "Alkenes contain one {{C=C}} double bond, giving them 2 fewer hydrogens than the matching alkane: general formula **{{C_{n}H_{2n}}}** (such as ethene {{C_2H_4}} and propene {{C_3H_6}}).",
        hints: [
          "Check the formula of ethene (C₂H₄) and propene (C₃H₆).",
        ],
      },
      {
        id: "oil-and-pollution-m1-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "combustion-pollution",
        question:
          "What are the ONLY two products of the **complete combustion** of a pure hydrocarbon fuel in excess oxygen?",
        options: [
          "Carbon monoxide and black carbon soot",
          "Sulfur dioxide and nitrogen dioxide",
          "Hydrogen gas and solid carbon soot",
          "Carbon dioxide and water",
        ],
        answerIndex: 3,
        explanation:
          "In excess oxygen, all carbon oxidises fully to **carbon dioxide ({{CO_2}})** and all hydrogen oxidises to **water ({{H_2O}})**.",
        hints: [
          "A hydrocarbon contains only C and H — what does each element form when fully oxidised?",
        ],
      },
      {
        id: "oil-and-pollution-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        question:
          "Why are alkanes described as **saturated** hydrocarbons?",
        options: [
          "Every carbon–carbon bond is a single covalent bond",
          "They dissolve completely in cold distilled water",
          "Every molecule contains at least one C=C double bond",
          "They are found exclusively at the bottom of the sea",
        ],
        answerIndex: 0,
        explanation:
          "In chemistry, **saturated** means the carbon chain contains **single {{C-C}} covalent bonds only**, so each carbon atom holds the maximum possible number of hydrogen atoms.",
        hints: [
          "Contrast 'saturated' alkanes with 'unsaturated' alkenes.",
          "Think about single bonds versus double bonds between carbon atoms.",
        ],
      },
      {
        id: "oil-and-pollution-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fractional-distillation-oil",
        question:
          "Which list places four crude oil fractions in the correct order from **TOP (lowest boiling point)** to **BOTTOM (highest boiling point)**?",
        options: [
          "Bitumen → Diesel → Petrol → Refinery gases",
          "Petrol → Refinery gases → Diesel → Kerosene",
          "Refinery gases → Petrol → Kerosene → Diesel",
          "Kerosene → Petrol → Fuel oil → Bitumen",
        ],
        answerIndex: 2,
        explanation:
          "From coolest top to hottest bottom, the fractions run: **Refinery gases → Petrol → Kerosene → Diesel → Fuel oil → Bitumen** ('Really Polite Kids Don't Fight Bullies').",
        hints: [
          "Use the mnemonic: Really Polite Kids Don't Fight Bullies.",
          "Shortest chains (gases) always leave at the very top.",
        ],
      },
      {
        id: "oil-and-pollution-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "When decane ({{C_{10}H_{22}}}) is cracked to make **octane ({{C_8H_{18}}})** plus one other hydrocarbon molecule, what is the formula of the other product?",
        options: ["C₂H₆", "C₄H₈", "C₃H₆", "C₂H₄"],
        answerIndex: 3,
        explanation:
          "Conserve atoms: carbon = {{10 - 8 = 2}}, hydrogen = {{22 - 18 = 4}}, giving **{{C_2H_4}}** (ethene, an alkene). Notice {{C_2H_6}} would have 24 hydrogens in total, violating conservation of atoms.",
        hints: [
          "Subtract the atoms in C₈H₁₈ from the atoms in C₁₀H₂₂.",
          "Check: C = 10 − 8 and H = 22 − 18.",
        ],
      },
      {
        id: "oil-and-pollution-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "Why is **carbon monoxide (CO)** produced by incomplete combustion so dangerous to humans?",
        options: [
          "It dissolves in clouds to corrode limestone buildings",
          "It binds to haemoglobin and blocks oxygen transport in blood",
          "It absorbs UV light and destroys the stratospheric ozone layer",
          "It turns clear rainwater strongly alkaline across farmland",
        ],
        answerIndex: 1,
        explanation:
          "Carbon monoxide is a toxic, colourless, odourless gas that binds tightly to **haemoglobin** inside red blood cells, preventing the blood from carrying oxygen to vital organs.",
        hints: [
          "Think about what red blood cells carry around the human body.",
          "Acid rain is caused by SO₂ and NOₓ, not carbon monoxide.",
        ],
      },
      {
        id: "oil-and-pollution-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "Which two pollutant gases dissolve in rainwater clouds to cause **acid rain**?",
        options: [
          "Methane and carbon monoxide",
          "Oxygen and nitrogen gas",
          "Sulfur dioxide and nitrogen oxides",
          "Argon and water vapour",
        ],
        answerIndex: 2,
        explanation:
          "**Sulfur dioxide ({{SO_2}})** (from sulfur impurities in fuels) and **nitrogen oxides ({{NO_x}})** (from {{N_2 + O_2}} reacting in hot engines) dissolve in rainwater to form acidic solutions (sulfuric and nitric acids) that cause acid rain.",
        hints: [
          "Look for the two acidic non-metal oxides linked to burning fossil fuels and car engines.",
          "Remember methane is a greenhouse gas, not a cause of acid rain.",
        ],
      },
      {
        id: "oil-and-pollution-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "Which two conditions are used for industrial **catalytic cracking** of long-chain alkanes?",
        options: [
          "High temperature (~550 °C) and a hot solid catalyst",
          "Room temperature (25 °C) and dilute sulfuric acid",
          "Freezing temperatures (−40 °C) and ultraviolet light",
          "Boiling water (100 °C) and clear limewater solution",
        ],
        answerIndex: 0,
        explanation:
          "**Catalytic cracking** passes vaporised heavy hydrocarbons over a **hot catalyst** (aluminium oxide or zeolite) at around **500–600 °C**. Steam cracking uses steam and ~850 °C without a catalyst.",
        hints: [
          "Breaking strong C–C covalent bonds requires very high thermal energy.",
          "What does the word 'catalytic' tell you is also present?",
        ],
      },
      {
        id: "oil-and-pollution-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        question:
          "Which compound below is **NOT** a hydrocarbon?",
        options: ["C₅H₁₂", "C₃H₆", "CH₄", "C₂H₅OH"],
        answerIndex: 3,
        explanation:
          "**{{C_2H_5OH}}** (ethanol) contains an **oxygen** atom as well as carbon and hydrogen, so it breaks the strict rule that a hydrocarbon contains hydrogen and carbon **ONLY**.",
        hints: [
          "Check every element symbol in each formula.",
          "A hydrocarbon must contain ONLY C and H atoms.",
        ],
      },
      {
        id: "oil-and-pollution-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hydrocarbons-alkanes",
        question:
          "How did **crude oil** form underground over millions of years?",
        options: [
          "From volcanic lava cooling rapidly inside open air pockets",
          "From ancient marine plankton buried under mud without oxygen",
          "From rainforest trees dissolving inside warm acidic rivers",
          "From atmospheric carbon dioxide freezing under polar ice sheets",
        ],
        answerIndex: 1,
        explanation:
          "Crude oil formed over millions of years from the compressed remains of **ancient marine plankton** buried beneath mud and rock **in the absence of oxygen**. A common trap is confusing crude oil with coal (formed mainly from ancient land plants/swamps) or thinking oxygen was needed for burial — oxygen would have decayed the biomass instead.",
        hints: [
          "Think about tiny ancient ocean organisms buried beneath seabed sediments.",
          "Decide whether oxygen was present or absent during compression.",
        ],
      },
      {
        id: "oil-and-pollution-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fractional-distillation-oil",
        question:
          "Which crude oil fraction is primarily used to fuel **large cargo ships** and **power stations**?",
        options: [
          "Heavy fuel oil",
          "Refinery gases",
          "Aviation kerosene",
          "Road bitumen",
        ],
        answerIndex: 0,
        explanation:
          "**Heavy fuel oil** — chains {{C_{20}}}–{{C_{35}}}, condensing around 300–350 °C — fuels large cargo ships and power stations. Students often confuse heavy fuel oil with road bitumen (which lies even lower and is too thick to burn as ship fuel) or diesel oil (used mainly in lorries, buses, and trains).",
        hints: [
          "Locate the fraction sitting immediately above bitumen near the bottom of the column.",
        ],
      },
      {
        id: "oil-and-pollution-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "Which major everyday materials are manufactured by joining **alkene monomers** such as ethene and propene end-to-end?",
        options: [
          "Pure steel girders and copper wiring",
          "Limestone cement and window glass",
          "Liquid ammonia fertilisers and table salt",
          "Plastics and polymers such as poly(ethene)",
        ],
        answerIndex: 3,
        explanation:
          "Alkenes such as ethene ({{C_2H_4}}) and propene ({{C_3H_6}}) are joined together in polymerisation to manufacture **plastics (polymers)** like poly(ethene) bags and pipes, and poly(propene) syringes. A common misconception is assuming cracking only makes transport fuels and forgetting its vital role supplying plastic monomers.",
        hints: [
          "Think about what 'poly(ethene)' is named after.",
          "Recall the second economic reason oil refineries perform cracking besides making petrol.",
        ],
      },
      {
        id: "oil-and-pollution-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "Which exhaust component fitted to modern **diesel vehicles** physically traps tiny black **soot particles** before they enter city air?",
        options: [
          "A fractionating bubble cap",
          "A limestone chimney scrubber",
          "A diesel particulate filter",
          "A platinum water condenser",
        ],
        answerIndex: 2,
        explanation:
          "**Particulate filters** on diesel exhausts physically trap solid carbon soot particles before release. Students often mix this up with chimney scrubbers (used in power stations to remove {{SO_2}} gas) or catalytic converters (which chemically react gaseous CO and {{NO_x}} rather than filtering solid soot).",
        hints: [
          "Soot consists of tiny solid carbon 'particulates'.",
          "Look for the device designed specifically to trap solid particles on diesel exhausts.",
        ],
      },
      {
        id: "oil-and-pollution-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        question:
          "How many covalent bonds does **each carbon atom** form inside a saturated **alkane** molecule?",
        options: [
          "2 single covalent bonds",
          "4 single covalent bonds",
          "6 single covalent bonds",
          "3 double covalent bonds",
        ],
        answerIndex: 1,
        explanation:
          "Every carbon atom in an alkane forms **4 single covalent bonds**, holding the maximum possible number of hydrogen atoms (saturation). A common trap is thinking carbon only forms 2 bonds because middle carbons in a chain each attach to 2 hydrogens — forgetting the 2 bonds joining neighbouring carbon atoms.",
        hints: [
          "Count the lines coming out of the carbon atom in methane (CH₄).",
          "Check whether alkanes contain single bonds or double bonds.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER M2 — Reasoning, Equations & Refinery Data (15 MCQs)
  // =========================================================================
  {
    id: "oil-and-pollution-m2",
    title: "MCQ Paper 2: Intermolecular Forces, Cracking & Pollutants",
    questions: [
      {
        id: "oil-and-pollution-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        question:
          "Why does octane ({{C_8H_{18}}}, b.p. 126 °C) have a much higher boiling point than methane ({{CH_4}}, b.p. −162 °C)?",
        options: [
          "Octane's covalent C–C bonds break during boiling whereas methane's do not",
          "Octane has stronger intermolecular forces between its larger molecules",
          "Octane contains ionic bonds that require extreme energy to melt",
          "Methane is an unsaturated alkene with weaker C=C double bonds",
        ],
        answerIndex: 1,
        explanation:
          "Boiling is a physical change that overcomes forces **between** separate molecules, NOT covalent bonds inside them. Octane is a much larger molecule, so its **intermolecular forces** are far stronger and need more thermal energy to overcome.",
        hints: [
          "Do covalent bonds inside molecules break when a liquid boils?",
          "Compare the strength of forces BETWEEN large octane molecules vs tiny methane molecules.",
        ],
      },
      {
        id: "oil-and-pollution-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fractional-distillation-oil",
        question:
          "Why do **refinery gases** ({{C_1}} to {{C_4}}) leave as gases from the very top of a fractionating column instead of condensing on a tray?",
        options: [
          "They react with the metal column walls to form steam",
          "Their molecules are too heavy to sink back down the tower",
          "Their boiling points are even lower than the coolest top temperature",
          "They are thermally cracked into solid soot near the top",
        ],
        answerIndex: 2,
        explanation:
          "Methane, ethane, propane, and butane all have boiling points below 0 °C, which is colder than the coolest top zone of the column (~25 °C). Because the column never gets cold enough, they remain gases all the way out of the top.",
        hints: [
          "Compare the boiling points of C₁–C₄ alkanes — all below 0 °C — with the top temperature of the column at ~25 °C.",
          "A vapour only condenses when it reaches a zone COOLER than its boiling point.",
        ],
      },
      {
        id: "oil-and-pollution-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "Which statement gives TWO genuine economic reasons why oil refineries perform **cracking** on heavy fuel oil?",
        options: [
          "High demand for short petrol fuels and alkenes for making plastics",
          "High demand for thick road bitumen and pure oxygen for hospitals",
          "To convert short petrol molecules into longer bitumen chains",
          "To remove sulfur impurities and turn hydrocarbons into pure water",
        ],
        answerIndex: 0,
        explanation:
          "Crude oil naturally yields too many heavy long chains and too few short chains. Cracking breaks heavy chains into **short-chain alkanes** (meeting huge demand for petrol/diesel) plus **alkenes** (vital monomers for manufacturing plastics/polymers).",
        hints: [
          "Ask: which fractions have more demand than crude oil naturally supplies?",
          "Think about what useful industrial materials are made from alkenes like ethene.",
        ],
      },
      {
        id: "oil-and-pollution-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "Which balanced equation correctly represents the cracking of **dodecane ({{C_{12}H_{26}}})**?",
        options: [
          "C₁₂H₂₆ → C₈H₁₈ + C₄H₁₀",
          "C₁₂H₂₆ → C₆H₁₄ + C₅H₁₀",
          "C₁₂H₂₆ → C₇H₁₆ + C₅H₁₂",
          "C₁₂H₂₆ → C₉H₂₀ + C₃H₆",
        ],
        answerIndex: 3,
        explanation:
          "Check atom conservation on each choice: in **{{C_{12}H_{26} -> C_9H_{20} + C_3H_6}}**, carbons = {{9 + 3 = 12}} ✓ and hydrogens = {{20 + 6 = 26}} ✓, yielding a shorter alkane (nonane) + an alkene (propene)! Every other choice fails to conserve C or H atoms.",
        hints: [
          "Add up total C atoms on the right side (must equal 12).",
          "Add up total H atoms on the right side (must equal 26).",
        ],
      },
      {
        id: "oil-and-pollution-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "Where do the **nitrogen oxides ({{NO_x}})** emitted from a petrol car exhaust come from?",
        options: [
          "Nitrogen impurities originally dissolved inside crude oil",
          "Nitrogen and oxygen from the air reacting at high engine temperatures",
          "Incomplete combustion of carbon atoms inside the petrol tank",
          "Breakdown of platinum metal inside the exhaust catalytic converter",
        ],
        answerIndex: 1,
        explanation:
          "Air drawn into a car engine is 78% nitrogen and 21% oxygen. At the extreme temperatures of spark combustion, atmospheric **{{N_2}} and {{O_2}}** react together to form nitrogen oxides ({{NO_x}}). (In contrast, {{SO_2}} comes from sulfur impurities in the fuel.)",
        hints: [
          "Do NOT confuse the source of SO₂ with the source of NOₓ.",
          "What two gases make up 99% of the air sucked into a hot car engine?",
        ],
      },
      {
        id: "oil-and-pollution-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "What is the balanced symbol equation for the **complete combustion of ethane ({{C_2H_6}})**?",
        options: [
          "C₂H₆ + 3O₂ → 2CO₂ + 3H₂O",
          "2C₂H₆ + 5O₂ → 4CO + 6H₂O",
          "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O",
          "C₂H₆ + 4O₂ → 2CO₂ + 6H₂O",
        ],
        answerIndex: 2,
        explanation:
          "For 2 molecules of {{C_2H_6}}: **4 C** → {{4CO_2}}; **12 H** → {{6H_2O}}. Total O atoms on the right = {{4(2) + 6(1) = 8 + 6 = 14}} O atoms = **{{7O_2}}**. Check: {{2C_2H_6 + 7O_2 -> 4CO_2 + 6H_2O}}.",
        hints: [
          "Complete combustion MUST produce CO₂ and H₂O (not CO).",
          "Count total C, H, and O atoms on both sides of each equation.",
        ],
      },
      {
        id: "oil-and-pollution-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "Why is there NO alkene called **'methene'** with only 1 carbon atom?",
        options: [
          "A carbon–carbon double bond requires at least two carbon atoms",
          "One carbon atom can only form two single covalent bonds in total",
          "Methane has too high a boiling point to react with bromine water",
          "One carbon atom cannot bond with hydrogen atoms at all",
        ],
        answerIndex: 0,
        explanation:
          "By definition, every alkene must contain a **carbon–carbon double bond ({{C=C}})**, which is impossible with fewer than **two** carbon atoms — so the smallest alkene is **ethene ({{C_2H_4}})**.",
        hints: [
          "What functional group defines every alkene?",
          "How many carbon atoms are needed to form a C=C bond?",
        ],
      },
      {
        id: "oil-and-pollution-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fractional-distillation-oil",
        question:
          "Compared with **diesel oil**, how do the properties of **petrol** differ?",
        options: [
          "Petrol has longer chains, darker colour and higher viscosity",
          "Petrol has a higher boiling point and lower flammability",
          "Petrol condenses lower down the fractionating column",
          "Petrol has shorter chains, lower viscosity and higher flammability",
        ],
        answerIndex: 3,
        explanation:
          "Petrol condenses **higher up** the column than diesel, meaning petrol contains **shorter hydrocarbon chains**, giving it a lower boiling point, **lower viscosity** (runnier), lighter colour, and **higher flammability**.",
        hints: [
          "Check which fraction sits higher up the column: petrol or diesel?",
          "Higher up = shorter chains, runnier (lower viscosity), easier to ignite (higher flammability).",
        ],
      },
      {
        id: "oil-and-pollution-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "Tiny solid **carbon particulates (soot)** released from incomplete diesel combustion cause which pair of environmental and health problems?",
        options: [
          "Acid rain and limestone erosion",
          "Global dimming and respiratory disease",
          "Ozone depletion and radioactive fallout",
          "Ocean fertilisation and faster plant growth",
        ],
        answerIndex: 1,
        explanation:
          "Airborne soot particulates absorb and scatter incoming sunlight, so less of it reaches the ground (**global dimming**), and they lodge deep inside human lungs, worsening **asthma and respiratory/cardiovascular disease**.",
        hints: [
          "Think about what dark particles floating in the atmosphere do to incoming sunlight.",
          "Think about what inhaling microscopic soot particles does to human lungs.",
        ],
      },
      {
        id: "oil-and-pollution-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        question:
          "An alkane molecule contains **16 hydrogen atoms**. How many **carbon atoms** does it contain?",
        options: ["7", "8", "9", "14"],
        answerIndex: 0,
        explanation:
          "Set {{2n + 2 = 16}} → {{2n = 14}} → {{n = 7}} carbon atoms (heptane, {{C_7H_{16}}}). Dividing 16 by 2 directly gives 8, which would be octene ({{C_8H_{16}}}), an alkene!",
        hints: [
          "Set the alkane formula 2n + 2 equal to 16.",
          "Subtract 2 first, then divide by 2.",
        ],
      },
      {
        id: "oil-and-pollution-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "What chemical reaction takes place inside a car's **catalytic converter** to reduce exhaust pollution?",
        options: [
          "Carbon dioxide and water react to regenerate liquid petrol",
          "Sulfur dioxide and soot react to form pure oxygen gas",
          "Methane and air react to produce solid road bitumen",
          "Carbon monoxide and nitrogen oxide react to form CO₂ and N₂",
        ],
        answerIndex: 3,
        explanation:
          "A catalytic converter uses platinum/rhodium catalysts to convert toxic **CO** and acid-rain-causing **NO** into less harmful **carbon dioxide and nitrogen gas**: {{2CO + 2NO -> 2CO_2 + N_2}}.",
        hints: [
          "Identify the two toxic exhaust gases removed by a catalytic converter.",
          "Check what harmless atmospheric gas nitrogen oxides are reduced back into.",
        ],
      },
      {
        id: "oil-and-pollution-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "Why will an exam marker **reject** the answer 'alkenes turn orange bromine water **clear**'?",
        options: [
          "Because bromine water actually turns bright purple with alkenes",
          "Because bromine water is cloudy white before adding the alkene",
          "Because orange bromine water is already clear; it turns colourless",
          "Because alkenes only react with bromine water below 0 °C",
        ],
        answerIndex: 2,
        explanation:
          "'Clear' simply means transparent (you can see through it). Orange bromine water is **already clear** before the test! The correct colour change is **orange to colourless**.",
        hints: [
          "Think about the exact difference in science between 'clear' (transparent) and 'colourless' (no colour).",
          "Can you see through a glass of clear apple juice, even though it has a colour?",
        ],
      },
      {
        id: "oil-and-pollution-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fractional-distillation-oil",
        question:
          "Which statement correctly compares **fractional distillation** of crude oil with **cracking**?",
        options: [
          "Both are chemical reactions that break strong C–C covalent bonds",
          "Fractional distillation is physical separation; cracking is chemical decomposition",
          "Fractional distillation creates alkenes; cracking separates mixtures by boiling point",
          "Both occur at room temperature without requiring any heating",
        ],
        answerIndex: 1,
        explanation:
          "**Fractional distillation** is a **physical separation** based on boiling points (no covalent bonds break; no new substances form). **Cracking** is a **chemical thermal decomposition** that breaks {{C-C}} covalent bonds to create shorter alkanes and alkenes.",
        hints: [
          "Does fractional distillation create brand-new molecules, or only sort molecules already present?",
          "Which process snaps strong covalent bonds to manufacture alkenes?",
        ],
      },
      {
        id: "oil-and-pollution-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "Which two human activities are major sources of the potent greenhouse gas **methane ({{CH_4}})**?",
        options: [
          "Cattle farming and growing rice in flooded paddy fields",
          "Running electric trains and installing rooftop solar panels",
          "Purifying drinking water and condensing liquid nitrogen",
          "Building wind turbines and surfacing roads with bitumen",
        ],
        answerIndex: 0,
        explanation:
          "**Methane ({{CH_4}})** is released in large quantities by anaerobic microbes in **cattle digestive tracts**, **flooded rice paddies**, and rotting organic waste in **landfill sites**.",
        hints: [
          "Think about agriculture and decomposing waste where bacteria live without oxygen.",
          "Which farming practices are well-known methane emitters?",
        ],
      },
      {
        id: "oil-and-pollution-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        question:
          "Four alkanes have boiling points: P (−42 °C), Q (+69 °C), R (−0.5 °C), and S (+174 °C). Which alkane has the **longest carbon chain** and the **lowest flammability**?",
        options: ["Alkane P", "Alkane R", "Alkane S", "Alkane Q"],
        answerIndex: 2,
        explanation:
          "Higher boiling point corresponds to longer carbon chains and stronger intermolecular forces. **Alkane S** has the highest boiling point (+174 °C), so it has the **longest chain**, highest viscosity, and **lowest flammability**.",
        hints: [
          "Does the longest carbon chain have the highest or lowest boiling point?",
          "Compare −42 °C, −0.5 °C, +69 °C, and +174 °C.",
        ],
      },
      {
        id: "oil-and-pollution-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fractional-distillation-oil",
        question:
          "Moving from the **bottom** (bitumen) UP to the **top** (refinery gases) of a fractionating column, how do **colour** and **volatility** change?",
        options: [
          "Colour becomes darker and volatility decreases",
          "Colour becomes darker and volatility increases",
          "Colour becomes lighter and volatility decreases",
          "Colour becomes lighter and volatility increases",
        ],
        answerIndex: 3,
        explanation:
          "Going UP the column moves to shorter carbon chains: colour shifts from thick black tar to pale yellow and colourless gases (**lighter**), and molecules evaporate much more easily (**volatility increases**). Watch the direction trap — many students read the trend top-to-bottom by habit and accidentally pick darker colour and lower volatility.",
        hints: [
          "Check the direction carefully: you are moving UP from bitumen toward refinery gases.",
          "Volatility means how easily a substance evaporates into vapour.",
        ],
      },
      {
        id: "oil-and-pollution-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "Which conditions are used for industrial **steam cracking** of long-chain hydrocarbons?",
        options: [
          "Hydrocarbon vapour mixed with steam at 800–900 °C and no catalyst",
          "Hydrocarbon vapour passed over zeolite catalyst at 500–600 °C",
          "Liquid crude oil cooled with ice water at 25 °C and high oxygen",
          "Solid bitumen dissolved in orange bromine water at 100 °C",
        ],
        answerIndex: 0,
        explanation:
          "**Steam cracking** mixes vaporised long-chain hydrocarbons with **steam** at an extreme temperature (**800–900 °C**) with **no catalyst**. A frequent student trap is picking 500–600 °C with a zeolite catalyst, which describes **catalytic cracking** rather than steam cracking.",
        hints: [
          "Distinguish catalytic cracking (~550 °C + solid catalyst) from steam cracking.",
          "Does steam cracking require a solid zeolite catalyst or an even higher temperature?",
        ],
      },
      {
        id: "oil-and-pollution-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "Besides creating toxic pollutants, why is **incomplete combustion** economically wasteful compared with complete combustion?",
        options: [
          "It converts oxygen gas into solid road bitumen inside the engine",
          "It requires twice as much liquid air to start burning the fuel",
          "It releases less thermal energy per gram of hydrocarbon fuel burnt",
          "It breaks nitrogen molecules apart to cool the exhaust down to 0 °C",
        ],
        answerIndex: 2,
        explanation:
          "During **incomplete combustion**, carbon is only partially oxidised into CO or left unburnt as soot, so the reaction releases **less thermal energy per gram** of fuel than complete oxidation to {{CO_2}}. Students often think yellow smoky flames are hotter because they look brighter, when clean blue complete-combustion flames actually transfer far more heat.",
        hints: [
          "Compare the heat output of a roaring blue Bunsen flame vs a smoky yellow safety flame.",
          "If unburnt carbon escapes as black soot, has all the fuel's chemical energy been released?",
        ],
      },
      {
        id: "oil-and-pollution-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        question:
          "What are the correct **name** and **molecular formula** of the saturated alkane containing **5 carbon atoms**?",
        options: [
          "Pentene, C₅H₁₀",
          "Pentane, C₅H₁₂",
          "Butane, C₅H₁₂",
          "Propane, C₅H₁₀",
        ],
        answerIndex: 1,
        explanation:
          "Five carbon atoms uses the prefix **pent-**, and an alkane obeys {{C_{n}H_{2n+2}}}: {{2(5) + 2 = 12}} hydrogens → **pentane, {{C_5H_{12}}}**. A classic trap is picking pentene ({{C_5H_{10}}}), which is an unsaturated alkene obeying {{C_{n}H_{2n}}} rather than a saturated alkane.",
        hints: [
          "Remember the 5-carbon prefix (think of a 5-sided pentagon).",
          "Substitute n = 5 into the alkane formula CₙH₂ₙ₊₂, not CₙH₂ₙ.",
        ],
      },
      {
        id: "oil-and-pollution-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "Why are **hydrogen fuel cells** highlighted as a cleaner transport technology than burning petrol or diesel?",
        options: [
          "They absorb sulfur dioxide from clouds to make fresh petrol",
          "They emit only nitrogen oxides and clean carbon monoxide gas",
          "They burn cracked ethene gas to produce solid limestone dust",
          "They produce only water at the exhaust with zero carbon emissions",
        ],
        answerIndex: 3,
        explanation:
          "**Hydrogen fuel cells** combine hydrogen with oxygen to release electrical energy and emit **only water ({{H_2O}})** — zero {{CO_2}}, zero CO, zero soot, and zero {{SO_2}} at the tailpipe. A common misconception is assuming all fuel-burning or fuel-cell vehicles must release {{CO_2}}, forgetting that hydrogen contains no carbon atoms.",
        hints: [
          "Hydrogen fuel contains only H atoms — can reacting H₂ with O₂ create any carbon-based gas?",
          "Identify the single chemical product formed when hydrogen reacts with oxygen.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER M3 — Synthesis, Multi-Step Equations & Critical Analysis (15 MCQs)
  // =========================================================================
  {
    id: "oil-and-pollution-m3",
    title: "MCQ Paper 3: Refinery Puzzles, Cracking & Climate Chemistry",
    questions: [
      {
        id: "oil-and-pollution-m3-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cracking-alkenes",
        question:
          "One molecule of hexadecane ({{C_{16}H_{34}}}) is cracked to produce **one** molecule of octane ({{C_8H_{18}}}) and **TWO** identical molecules of alkene **Y**. What is the formula of **Y**?",
        options: ["C₂H₄", "C₃H₆", "C₄H₈", "C₈H₁₆"],
        answerIndex: 2,
        explanation:
          "Remaining atoms after forming {{C_8H_{18}}}: carbons = {{16 - 8 = 8}}; hydrogens = {{34 - 18 = 16}}. Because **TWO identical molecules** of Y are produced, divide by 2: each molecule of Y has 4 carbons and 8 hydrogens → **{{C_4H_8}}** (butene)!",
        hints: [
          "First subtract C₈H₁₈ from C₁₆H₃₄ to find the atoms left over.",
          "Remember those leftover atoms are split equally between TWO identical molecules of Y!",
        ],
      },
      {
        id: "oil-and-pollution-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combustion-pollution",
        question:
          "Why does fitting a **catalytic converter** to a petrol car NOT eliminate the car's contribution to **global warming**?",
        options: [
          "Catalytic converters release large amounts of liquid sulfur",
          "Catalytic converters double the amount of soot particulates emitted",
          "Catalytic converters convert harmless nitrogen into toxic methane",
          "Catalytic converters still emit carbon dioxide, a greenhouse gas",
        ],
        answerIndex: 3,
        explanation:
          "Catalytic converters successfully remove poisonous CO and acid-rain-causing NO ({{2CO + 2NO -> 2CO_2 + N_2}}), but both the engine and the converter still release **carbon dioxide ({{CO_2}})** — a greenhouse gas that drives global warming.",
        hints: [
          "Write down the products of the catalytic converter reaction: 2CO + 2NO → ?",
          "Check whether one of those products is a greenhouse gas.",
        ],
      },
      {
        id: "oil-and-pollution-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fractional-distillation-oil",
        question:
          "An alkane with boiling point **151 °C** enters the bottom of a fractionating column as hot vapour at 350 °C. The column has collecting trays at 310 °C, 240 °C, 130 °C, and 50 °C. On which tray does this alkane **condense**?",
        options: [
          "The 240 °C tray",
          "The 130 °C tray",
          "The 310 °C tray",
          "The 50 °C tray",
        ],
        answerIndex: 1,
        explanation:
          "As the vapour rises from 350 °C, it stays a gas at 310 °C and 240 °C because both trays are hotter than 151 °C. The **first** tray cooler than 151 °C is the **130 °C tray**, where it condenses into liquid and drains off before ever reaching 50 °C.",
        hints: [
          "Follow the vapour upwards from 350 °C one tray at a time.",
          "It condenses on the VERY FIRST tray whose temperature falls below 151 °C.",
        ],
      },
      {
        id: "oil-and-pollution-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cracking-alkenes",
        question:
          "A student tests four pure hydrocarbon gases with orange bromine water:\n- Gas 1 ({{C_2H_6}})\n- Gas 2 ({{C_3H_6}})\n- Gas 3 ({{C_4H_{10}}})\n- Gas 4 ({{C_4H_8}})\nWhich gases turn the bromine water **colourless**?",
        options: [
          "Gas 2 and Gas 4 only",
          "Gas 1 and Gas 3 only",
          "Gas 1 and Gas 2 only",
          "Gas 3 and Gas 4 only",
        ],
        answerIndex: 0,
        explanation:
          "Only **alkenes** (general formula {{C_{n}H_{2n}}}) decolourise orange bromine water. Check each formula: {{C_3H_6}} (Gas 2: {{2 * 3 = 6}}) and {{C_4H_8}} (Gas 4: {{2 * 4 = 8}}) are alkenes; {{C_2H_6}} and {{C_4H_{10}}} follow {{C_{n}H_{2n+2}}} so they are saturated alkanes.",
        hints: [
          "Check each formula against CₙH₂ₙ (alkene) vs CₙH₂ₙ₊₂ (alkane).",
          "Only unsaturated alkenes react with orange bromine water.",
        ],
      },
      {
        id: "oil-and-pollution-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "When **methane ({{CH_4}})** undergoes incomplete combustion to form **carbon monoxide** and water, what is the balanced symbol equation?",
        options: [
          "CH₄ + 2O₂ → CO₂ + 2H₂O",
          "2CH₄ + 2O₂ → 2CO + 4H₂O",
          "CH₄ + O₂ → CO + 2H₂O",
          "2CH₄ + 3O₂ → 2CO + 4H₂O",
        ],
        answerIndex: 3,
        explanation:
          "Check atom counts in **{{2CH_4 + 3O_2 -> 2CO + 4H_2O}}**: C = 2 both sides ✓; H = 8 both sides ✓; O = {{3 * 2 = 6}} on left and {{2(1) + 4(1) = 6}} on right ✓! (Notice {{CH_4 + 2O_2 -> CO_2 + 2H_2O}} is complete combustion.)",
        hints: [
          "Incomplete combustion here must form CO (not CO₂) plus H₂O.",
          "Count total oxygen atoms on both sides of each remaining equation.",
        ],
      },
      {
        id: "oil-and-pollution-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hydrocarbons-alkanes",
        question:
          "A student claims: 'Crude oil is a pure compound made of identical alkane molecules, which is why it boils at one exact temperature.' What is wrong with this claim?",
        options: [
          "Crude oil is actually an element rather than a compound",
          "Crude oil is a mixture of many hydrocarbons with different boiling points",
          "Crude oil contains only alkenes and zero saturated alkanes",
          "Crude oil is a renewable biofuel that boils sharply at 100 °C",
        ],
        answerIndex: 1,
        explanation:
          "Crude oil is a **finite mixture** of hundreds of different hydrocarbons with different chain lengths and different boiling points — which is precisely why it can be separated by **fractional distillation**!",
        hints: [
          "Can a single pure compound be separated into petrol, kerosene, diesel and bitumen by boiling?",
          "Recall whether crude oil is a pure compound, element, or mixture.",
        ],
      },
      {
        id: "oil-and-pollution-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combustion-pollution",
        question:
          "Which statement accurately explains how **greenhouse gases** warm the Earth's atmosphere?",
        options: [
          "They block incoming short-wave sunlight from reaching Earth at all",
          "They react with rainwater to release exothermic acid heat into oceans",
          "They transmit short-wave sunlight in, then absorb outgoing infrared radiation",
          "They strip oxygen out of the upper atmosphere to create an ozone hole",
        ],
        answerIndex: 2,
        explanation:
          "Short-wavelength solar radiation passes easily through greenhouse gases ({{CO_2}}, {{CH_4}}, {{H_2O}}) to warm Earth's surface. Earth radiates longer-wavelength **infrared radiation** back upward, which greenhouse gas molecules **absorb and re-radiate**, warming the lower atmosphere.",
        hints: [
          "Distinguish between incoming short-wavelength sunlight and outgoing long-wavelength infrared heat.",
          "Greenhouse gases let sunlight IN, then trap outgoing heat.",
        ],
      },
      {
        id: "oil-and-pollution-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "In a school laboratory demonstration of cracking liquid paraffin using heated broken porcelain pot, why must you remove the delivery tube from the water trough **before** turning off the Bunsen burner?",
        options: [
          "To prevent cold water sucking back and cracking the hot glass tube",
          "To stop orange bromine water from boiling out of the porcelain pot",
          "To prevent ethene gas turning instantly into solid road bitumen",
          "To allow air nitrogen to enter and form solid ammonium nitrate",
        ],
        answerIndex: 0,
        explanation:
          "If the flame is removed first, gas inside the hot boiling tube cools and contracts rapidly, lowering pressure so cold trough water **sucks back** into the red-hot glass tube, shattering it!",
        hints: [
          "Think about what happens to gas pressure inside a hot tube when it suddenly cools down.",
          "What happens when cold water hits red-hot glass?",
        ],
      },
      {
        id: "oil-and-pollution-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fractional-distillation-oil",
        question:
          "A refinery processes 1,000 tonnes of crude oil. Fractional distillation yields 180 tonnes of petrol (demand: 350 tonnes) and 420 tonnes of heavy fuel oil (demand: 150 tonnes). How should the refinery close this mismatch?",
        options: [
          "Burn the extra 270 tonnes of fuel oil in open air to waste it",
          "Cool the fractionating column to 0 °C so petrol turns into fuel oil",
          "Distil the petrol fraction a second time to double its mass",
          "Crack surplus heavy fuel oil into shorter petrol chains and alkenes",
        ],
        answerIndex: 3,
        explanation:
          "There is a 270-tonne surplus of heavy fuel oil and a 170-tonne shortage of petrol. **Cracking** the surplus long-chain fuel oil converts low-demand long chains into high-demand shorter petrol alkanes plus valuable alkenes!",
        hints: [
          "Notice you have too much long-chain fuel oil and not enough short-chain petrol.",
          "Which industrial chemical process turns long chains into shorter chains?",
        ],
      },
      {
        id: "oil-and-pollution-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combustion-pollution",
        question:
          "In the balanced complete combustion equation for **butane ({{C_4H_{10}}})**:\n{{2C_4H_{10} + xO_2 -> 8CO_2 + 10H_2O}}\nWhat is the value of {{x}}?",
        options: ["9", "13", "18", "26"],
        answerIndex: 1,
        explanation:
          "Count total oxygen atoms on the right side: {{8 * 2 = 16}} in {{8CO_2}} plus {{10 * 1 = 10}} in {{10H_2O}} = **26 oxygen atoms**. Since each {{O_2}} molecule has 2 oxygen atoms, {{x = 26 / 2 = 13}}.",
        hints: [
          "Count oxygen atoms in 8CO₂ and in 10H₂O separately, then add them.",
          "Divide the total number of O atoms by 2 to get the number of O₂ molecules.",
        ],
      },
      {
        id: "oil-and-pollution-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "Why does a Bunsen burner flame turn from **clean blue** to **smoky yellow** when you close the collar air hole?",
        options: [
          "Less oxygen enters, causing incomplete combustion with glowing soot",
          "More oxygen enters, turning methane into pure sulfur dioxide gas",
          "Closing the collar freezes the methane into liquid propane droplets",
          "Nitrogen from the collar turns the flame yellow by forming acid rain",
        ],
        answerIndex: 0,
        explanation:
          "Closing the air hole restricts oxygen supply, switching methane from complete combustion (hot blue flame) to **incomplete combustion**, which produces tiny hot solid **carbon (soot) particles** that glow bright yellow and deposit black soot.",
        hints: [
          "What gas enters through the collar air hole of a Bunsen burner?",
          "What happens to hydrocarbon combustion when oxygen supply becomes limited?",
        ],
      },
      {
        id: "oil-and-pollution-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cracking-alkenes",
        question:
          "Hydrocarbon **Z** has the molecular formula **{{C_5H_{10}}}**. Which row correctly describes **Z**?",
        options: [
          "Alkane · saturated · bromine water stays orange",
          "Alkane · unsaturated · bromine water turns colourless",
          "Alkene · unsaturated · bromine water turns colourless",
          "Alkene · saturated · bromine water stays orange",
        ],
        answerIndex: 2,
        explanation:
          "Check {{C_5H_{10}}} against the general formulas: {{2(5) = 10}}, so it matches **{{C_{n}H_{2n}}}** → **pentene**, an **unsaturated alkene** with a {{C=C}} double bond that turns orange bromine water **colourless**.",
        hints: [
          "Compare the ratio of H to C in C₅H₁₀: is H equal to 2n or 2n + 2?",
          "Now match alkene to saturated/unsaturated and the bromine water observation.",
        ],
      },
      {
        id: "oil-and-pollution-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fractional-distillation-oil",
        question:
          "Why is **bitumen** well suited to surfacing roads rather than powering passenger cars?",
        options: [
          "Bitumen is a light gas that ignites explosively at room temperature",
          "Bitumen has a very low boiling point and dissolves rapidly in rain",
          "Bitumen contains short C₂ chains that evaporate cleanly in engines",
          "Bitumen is thick, waterproof, sticky and has a very high boiling point",
        ],
        answerIndex: 3,
        explanation:
          "Bitumen contains very long hydrocarbon chains (>35 carbons), making it **extremely viscous (thick), waterproof, sticky**, and non-volatile with a boiling point over 350 °C — ideal for binding road gravel together, useless as a car fuel.",
        hints: [
          "Where is bitumen collected in the fractionating column (top or bottom)?",
          "Connect long chain length to viscosity, boiling point, and flammability.",
        ],
      },
      {
        id: "oil-and-pollution-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combustion-pollution",
        question:
          "Which action is the MOST effective way to cut **sulfur dioxide ({{SO_2}})** emissions from diesel lorries and cargo ships?",
        options: [
          "Open engine air intakes wider so more nitrogen enters",
          "Remove sulfur impurities from the fuel before burning (desulfurisation)",
          "Switch the diesel engine from complete to incomplete combustion",
          "Add extra long-chain bitumen directly into the fuel tank",
        ],
        answerIndex: 1,
        explanation:
          "Because {{SO_2}} comes directly from **sulfur impurities inside the fuel**, **desulfurising** diesel and marine fuel oil at the refinery prevents {{SO_2}} from ever forming during combustion (as enforced globally by IMO 2020 low-sulfur shipping rules).",
        hints: [
          "Recall the exact source of sulfur dioxide in fossil-fuel combustion.",
          "If there is no sulfur atom in the fuel, can SO₂ be created?",
        ],
      },
      {
        id: "oil-and-pollution-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hydrocarbons-alkanes",
        question:
          "Which alkane has a relative molecular mass of **58** (using {{A_r(C) = 12}}, {{A_r(H) = 1}})?",
        options: [
          "Methane (CH₄)",
          "Propane (C₃H₈)",
          "Butane (C₄H₁₀)",
          "Pentane (C₅H₁₂)",
        ],
        answerIndex: 2,
        explanation:
          "Compute each relative molecular mass: {{CH_4 = 12 + 4 = 16}}; {{C_3H_8 = 3(12) + 8 = 44}}; **{{C_4H_{10} = 4(12) + 10 = 48 + 10 = 58}}** ✓; {{C_5H_{12} = 5(12) + 12 = 72}}.",
        hints: [
          "For each formula CₙH₂ₙ₊₂, calculate 12 × n + (2n + 2) = 14n + 2.",
          "Solve 14n + 2 = 58 to find n.",
        ],
      },
      {
        id: "oil-and-pollution-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cracking-alkenes",
        question:
          "During the reaction between **ethene ({{C_2H_4}})** and orange **bromine water**, what happens at the molecular level to remove the orange colour?",
        options: [
          "One bond of C=C opens so two bromine atoms add across the carbons",
          "Bromine breaks every C–H bond and turns ethene into black carbon soot",
          "Ethene evaporates instantly and carries liquid orange bromine into air",
          "Water reacts with carbon to precipitate solid white bromine salt",
        ],
        answerIndex: 0,
        explanation:
          "In this **addition reaction**, the electron-rich **{{C=C}} double bond** opens one of its two links so two bromine atoms attach directly across the two carbon atoms, forming a **colourless** dibromoalkane. A common misconception is thinking bromine breaks the carbon chain apart or simply evaporates out of the test tube.",
        hints: [
          "Recall why an alkene's C=C double bond is far more reactive than an alkane's single C–C bond.",
          "Think about the meaning of an 'addition reaction' across a double bond.",
        ],
      },
      {
        id: "oil-and-pollution-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hydrocarbons-alkanes",
        question:
          "One straight-chain molecule of **decane ({{C_{10}H_{22}}})** contains how many **C–C single bonds** and how many **C–H single bonds**?",
        options: [
          "10 C–C bonds and 20 C–H bonds",
          "10 C–C bonds and 22 C–H bonds",
          "9 C–C bonds and 20 C–H bonds",
          "9 C–C bonds and 22 C–H bonds",
        ],
        answerIndex: 3,
        explanation:
          "Linking 10 carbon atoms in an open chain requires **{{10 - 1 = 9}}** C–C single bonds (just like 10 fence posts have 9 gaps between them), and each of the 22 hydrogen atoms attaches via one C–H bond, giving **22 C–H bonds**. The most common trap is answering 10 C–C bonds by forgetting that the two end carbons only link inward on one side.",
        hints: [
          "Sketch a short 3-carbon or 4-carbon chain first: how many C–C links join n carbons in a row?",
          "Every hydrogen atom forms exactly one single covalent bond to a carbon atom.",
        ],
      },
      {
        id: "oil-and-pollution-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fractional-distillation-oil",
        question:
          "A student argues that hot crude oil vapour should be pumped into the **top** of a fractionating tower so gravity pulls heavy fractions down. Why do refineries instead feed hot vapour near the **bottom**?",
        options: [
          "Hot vapours are denser than bitumen and can only sink through steel trays",
          "Hot vapour rises up a cooling gradient so each fraction condenses at its boiling point",
          "Feeding vapour at the top would freeze petrol into solid carbon crystals",
          "Pumping vapour into the bottom cracks all alkanes immediately into pure ethene",
        ],
        answerIndex: 1,
        explanation:
          "Hot crude oil vapour rises naturally upward from the hottest base at ~350 °C toward the coolest top at ~25 °C; high-boiling heavy chains condense low down immediately, while shorter low-boiling vapours keep climbing to cooler upper trays. Students sometimes fall into the trap of assuming fractional distillation cracks molecules at the base rather than physically separating them.",
        hints: [
          "Which way does hot vapour naturally move inside a tall column?",
          "Trace what happens to boiling points as vapours move away from the hot bottom furnace.",
        ],
      },
      {
        id: "oil-and-pollution-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combustion-pollution",
        question:
          "Why are electronic **carbon monoxide (CO) alarms** essential near household gas boilers even when occupants have a sharp sense of smell?",
        options: [
          "CO is colourless and odourless, yet binds haemoglobin far more tightly than O₂",
          "CO smells like sweet petrol vapour and dissolves harmlessly in rainwater",
          "CO is a bright yellow gas that rises straight through ceilings without harm",
          "CO turns blue flames invisible while doubling the oxygen in red blood cells",
        ],
        answerIndex: 0,
        explanation:
          "**Carbon monoxide** gives zero sensory warning because it is completely **colourless and odourless**, while binding to **haemoglobin** roughly 200 times more tightly than oxygen and rapidly starving tissues of {{O_2}}. A dangerous real-world misconception is expecting a choking smell or black smoke before lethal CO levels build up.",
        hints: [
          "Recall the two physical properties of carbon monoxide that make it impossible to detect by human senses.",
          "Connect CO's effect on haemoglobin to why rapid electronic warning is vital.",
        ],
      },
      {
        id: "oil-and-pollution-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cracking-alkenes",
        question:
          "An unsaturated **alkene** ({{C_{n}H_{2n}}}) has a relative molecular mass ({{M_r}}) of **70** (using {{A_r(C) = 12}}, {{A_r(H) = 1}}). What is its molecular formula?",
        options: ["C₄H₈", "C₅H₁₂", "C₅H₁₀", "C₆H₁₂"],
        answerIndex: 2,
        explanation:
          "For an alkene {{C_{n}H_{2n}}}, {{M_r = 12n + 2n = 14n}}. Solving {{14n = 70}} gives {{n = 70 / 14 = 5}}, so the formula is **{{C_5H_{10}}}** (pentene). Check: {{5(12) + 10(1) = 60 + 10 = 70}} ✓. A frequent error is picking {{C_5H_{12}}} (pentane, an alkane whose {{M_r}} is 72, not 70) or {{C_6H_{12}}} ({{M_r = 84}}).",
        hints: [
          "Write an expression for Mr of an alkene CₙH₂ₙ in terms of n: 12n + 1(2n) = 14n.",
          "Solve 14n = 70 to find n, then check that your formula obeys CₙH₂ₙ.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER M4 — Hydrocarbons, Bonding & Column Properties (20 MCQs)
  // =========================================================================
  {
    id: "oil-and-pollution-m4",
    title: "MCQ Paper 4: Hydrocarbons, Bonding & Column Properties",
    questions: [
      {
        id: "oil-and-pollution-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hydrocarbons-alkanes",
        question:
          "Why is **crude oil** classified by scientists as a **finite** (non-renewable) resource?",
        options: [
          "It can only be refined inside tropical countries near the equator",
          "It evaporates completely into space as soon as wells are opened",
          "It takes millions of years to form, so it is used far faster than it is replaced",
          "It is made artificially inside power stations using electric currents",
        ],
        answerIndex: 2,
        explanation:
          "Crude oil took **millions of years** to form from buried marine plankton, so humans extract and burn reserves far faster than natural geology can replenish them — making it **finite (non-renewable)**. Students sometimes mistakenly believe crude oil is renewable because plankton still live in the oceans today.",
        hints: [
          "Compare the timescale of crude oil formation against how rapidly humans burn fossil fuels.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fractional-distillation-oil",
        question:
          "What is the exact role of the **furnace** situated immediately before a crude oil fractionating column?",
        options: [
          "To heat crude oil to 350–400 °C so almost all hydrocarbons turn into vapour",
          "To cool crude oil below 0 °C so every liquid fraction freezes into solid wax",
          "To mix crude oil with orange bromine water to identify unsaturated alkenes",
          "To burn crude oil completely into carbon dioxide and steam before separation",
        ],
        answerIndex: 0,
        explanation:
          "The furnace heats crude oil to roughly **350–400 °C** so almost all its hydrocarbons **evaporate into hot vapour** (except heavy bitumen residue) before rising into the column. A common mistake is thinking the furnace burns the crude oil — burning would destroy the fuels instead of separating them!",
        hints: [
          "Think about the first step of fractional distillation before vapours can rise up the tower.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cracking-alkenes",
        question:
          "Which list gives the molecular formulas of the **first three alkenes** in order of increasing carbon chain length?",
        options: [
          "CH₂, C₂H₄, C₃H₆",
          "CH₄, C₂H₆, C₃H₈",
          "C₂H₆, C₃H₈, C₄H₁₀",
          "C₂H₄, C₃H₆, C₄H₈",
        ],
        answerIndex: 3,
        explanation:
          "Alkenes obey {{C_{n}H_{2n}}} and start at {{n = 2}} because a {{C=C}} double bond requires at least two carbons: **ethene ({{C_2H_4}})**, **propene ({{C_3H_6}})**, and **butene ({{C_4H_8}})**. A classic trap is starting at {{CH_2}} ('methene'), which cannot exist, or listing alkanes ({{C_{n}H_{2n+2}}}) instead.",
        hints: [
          "Check the general formula CₙH₂ₙ and remember there is NO 1-carbon alkene.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "combustion-pollution",
        question:
          "What flame appearance shows that methane is undergoing **complete combustion** on a laboratory Bunsen burner?",
        options: [
          "A flickering smoky yellow flame leaving black deposits",
          "A clean, hot blue flame with no soot formation",
          "A thick white cloud of sulfuric acid mist",
          "A cool orange flame that emits solid carbon flakes",
        ],
        answerIndex: 1,
        explanation:
          "With the Bunsen collar open, plentiful oxygen allows **complete combustion** ({{CH_4 + 2O_2 -> CO_2 + 2H_2O}}), producing a **clean, hot blue flame** with zero soot. A tempting trap is associating bright yellow flames with hotter burning, when yellow actually signals cooler, smoky incomplete combustion.",
        hints: [
          "Recall how a Bunsen burner flame looks when the air hole is fully open for strong heating.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fractional-distillation-oil",
        question:
          "Which everyday use matches the **refinery gases (LPG)** fraction collected from the very top of a fractionating tower?",
        options: [
          "Domestic heating, camping stoves and cooking gas",
          "Surfacing motorways and waterproofing flat roofs",
          "Fuelling large trans-ocean cargo ships and power plants",
          "Powering commercial jet airliners at high altitude",
        ],
        answerIndex: 0,
        explanation:
          "**Refinery gases (LPG, {{C_1}}–{{C_4}})** ignite effortlessly and are bottled or piped for **domestic heating, camping stoves, and cooking gas**. Students occasionally confuse LPG with kerosene (jet fuel) or heavy fuel oil (cargo ships), both of which are liquid fractions collected much lower down.",
        hints: [
          "Think about the bottled propane/butane gases used in barbecues and kitchen stoves.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        question:
          "Which pair of compounds consists of **TWO genuine hydrocarbons**?",
        options: [
          "C₂H₅OH and CH₄",
          "CO₂ and C₃H₈",
          "C₆H₁₄ and C₄H₈",
          "H₂O and C₂H₄",
        ],
        answerIndex: 2,
        explanation:
          "Both **{{C_6H_{14}}}** (hexane, an alkane) and **{{C_4H_8}}** (butene, an alkene) contain **carbon and hydrogen atoms ONLY**, so both are true hydrocarbons. Every other pair contains an oxygen-bearing compound ({{C_2H_5OH}}, {{CO_2}}, or {{H_2O}}) — students often mistakenly assume carbon dioxide or ethanol counts because it contains carbon.",
        hints: [
          "Check every element symbol in BOTH formulas of each pair.",
          "Both alkanes and alkenes count as hydrocarbons as long as ONLY C and H are present.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        question:
          "Why does a straight-chain alkane with {{n}} carbon atoms ALWAYS have **{{2n + 2}}** hydrogen atoms?",
        options: [
          "Because carbon atoms in alkanes can only form two single bonds each",
          "Each middle carbon holds 2 H atoms and each of the two end carbons holds 3 H atoms",
          "Because alkanes contain a C=C double bond that adds two extra hydrogens",
          "Because every hydrogen atom forms a double bond with two carbon atoms",
        ],
        answerIndex: 1,
        explanation:
          "Every carbon atom forms 4 single bonds: each interior carbon uses 2 bonds to connect left and right (leaving **2** for H), while the two end carbons each have **1 extra bond** capping the chain (3 H each), totaling **{{2n + 2}}** hydrogens. A common trap is thinking a double bond adds hydrogens — double bonds actually *reduce* hydrogens by 2.",
        hints: [
          "Picture a row of n carbon atoms each with 4 bonds: top, bottom, left, and right.",
          "Notice what caps the far-left carbon and the far-right carbon of the chain.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fractional-distillation-oil",
        question:
          "Which chain-length range and condensing temperature zone correctly match the **kerosene (paraffin)** fraction?",
        options: [
          "C₁ – C₄ condensing below 25 °C",
          "C₅ – C₁₀ condensing around 40 – 110 °C",
          "C₂₀ – C₃₅ condensing around 300 – 350 °C",
          "C₁₀ – C₁₆ condensing around 150 – 250 °C",
        ],
        answerIndex: 3,
        explanation:
          "**Kerosene** sits third from the top (between petrol and diesel), containing **{{C_{10}}}–{{C_{16}}}** molecules that condense around **150–250 °C**. Students frequently mix up kerosene's range with petrol — {{C_5}}–{{C_{10}}}, 40–110 °C — directly above it, or heavy fuel oil — {{C_{20}}}–{{C_{35}}}, 300–350 °C — near the bottom.",
        hints: [
          "Kerosene sits directly below petrol at 40–110 °C and above diesel at 250–300 °C.",
          "Match kerosene's middle position in the column to both its chain length and temperature zone.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "A chemist bubbles **butane ({{C_4H_{10}}})** into tube 1 of orange bromine water and **butene ({{C_4H_8}})** into tube 2 of orange bromine water. What is observed?",
        options: [
          "Both tubes rapidly turn from orange to colourless",
          "Tube 1 turns colourless while tube 2 stays orange",
          "Tube 1 stays orange while tube 2 rapidly turns colourless",
          "Both tubes stay orange and form a thick black soot layer",
        ],
        answerIndex: 2,
        explanation:
          "**Butane ({{C_4H_{10}}})** is a saturated alkane (all single bonds), so tube 1 **stays orange**; **butene ({{C_4H_8}})** is an unsaturated alkene (contains a {{C=C}} double bond), so tube 2 rapidly turns **colourless**. A classic error is flipping alkane and alkene endings ('-ane' vs '-ene') under time pressure.",
        hints: [
          "Use the suffix: '-ane' = saturated alkane; '-ene' = unsaturated alkene with C=C.",
          "Only unsaturated alkenes decolourise orange bromine water.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "When coal containing **sulfur impurities** burns inside a power station, which acidic gas forms and how can engineers reduce its release from chimneys?",
        options: [
          "Sulfur dioxide (SO₂), removed by scrubbing waste gases in the chimney",
          "Carbon monoxide (CO), removed by chilling the chimney with liquid methane",
          "Nitrogen gas (N₂), removed by shaking exhaust steam with bromine water",
          "Methane (CH₄), removed by coating the furnace with thick road bitumen",
        ],
        answerIndex: 0,
        explanation:
          "Burning sulfur impurities produces **sulfur dioxide ({{S + O_2 -> SO_2}})**, which power stations capture by **scrubbing** {{SO_2}} out of chimney waste gases (alongside pre-burning desulfurisation of liquid fuels). A common trap is confusing chimney {{SO_2}} scrubbers with car-exhaust CO control.",
        hints: [
          "Write the product when sulfur (S) reacts with oxygen (O₂).",
          "Recall how power-station chimneys treat waste gases before release into the sky.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        question:
          "On an Arctic expedition where the air temperature is **−50 °C**, which of the first four alkanes are still **gases**? (b.p.: methane −162 °C, ethane −89 °C, propane −42 °C, butane −0.5 °C)",
        options: [
          "Methane only",
          "Methane and ethane only",
          "Methane, ethane and propane only",
          "Propane and butane only",
        ],
        answerIndex: 1,
        explanation:
          "A substance is a **gas** whenever the surrounding temperature is **higher (warmer) than its boiling point**. Since −50 °C is warmer than −162 °C and −89 °C, **methane and ethane** are gases; however, −50 °C is colder than −42 °C and −0.5 °C, so propane and butane have already condensed into liquids! Negative-number comparisons are a frequent exam trap: −50 is LOWER than −42.",
        hints: [
          "Compare −50 °C carefully on a negative number line against −162, −89, −42, and −0.5.",
          "An alkane is a gas if the surroundings at −50 °C are WARMER than its boiling point.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fractional-distillation-oil",
        question:
          "Why does **bitumen** drain out as a thick liquid from the bottom of the fractionating column instead of rising up as a vapour?",
        options: [
          "Bitumen reacts with iron pipes at 350 °C to become solid limestone",
          "Bitumen consists of tiny 2-carbon molecules that repel bubble caps",
          "Bitumen has a boiling point below 25 °C so it skips the hot furnace",
          "Bitumen has >C₃₅ chains with a boiling point above the 350 °C furnace",
        ],
        answerIndex: 3,
        explanation:
          "Bitumen contains huge hydrocarbon chains (**>35 carbons**) with extremely strong intermolecular forces and a boiling point **above 350 °C**, so it never vaporises in the furnace and drains off as thick liquid residue at the bottom. Students sometimes wrongly claim bitumen freezes at the bottom, forgetting the base is the *hottest* part of the tower.",
        hints: [
          "Compare bitumen's boiling point above 350 °C with the furnace temperature.",
          "Remember the base of the column is very hot, not cold.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "Which balanced equation correctly shows **octadecane ({{C_{18}H_{38}}})** cracking into **decane ({{C_{10}H_{22}}})** plus **TWO identical alkene molecules**?",
        options: [
          "C₁₈H₃₈ → C₁₀H₂₂ + 2C₄H₈",
          "C₁₈H₃₈ → C₁₀H₂₂ + 2C₄H₁₀",
          "C₁₈H₃₈ → C₁₀H₂₂ + 2C₃H₆",
          "C₁₈H₃₈ → C₁₀H₂₂ + 2C₈H₁₆",
        ],
        answerIndex: 0,
        explanation:
          "Subtract {{C_{10}H_{22}}} from {{C_{18}H_{38}}}: remaining atoms are **8 C** and **16 H**. Splitting equally across 2 identical molecules gives **{{2C_4H_8}}** (two molecules of butene). Check: C = {{10 + 2(4) = 18}} ✓; H = {{22 + 2(8) = 38}} ✓. A common trap is forgetting to divide by 2 and picking {{2C_8H_{16}}}, or choosing the alkane {{2C_4H_{10}}} which breaks hydrogen conservation.",
        hints: [
          "First subtract C₁₀H₂₂ from C₁₈H₃₈ to find the total remaining C and H atoms.",
          "Divide BOTH remaining carbon and hydrogen totals by 2.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "Which pair correctly matches one pollutant causing **photochemical smog** and one pollutant causing **global dimming**?",
        options: [
          "Carbon dioxide causes photochemical smog; methane causes global dimming",
          "Carbon monoxide causes photochemical smog; nitrogen gas causes global dimming",
          "Nitrogen oxides cause photochemical smog; soot particulates cause global dimming",
          "Sulfur dioxide causes photochemical smog; carbon dioxide causes global dimming",
        ],
        answerIndex: 2,
        explanation:
          "**Nitrogen oxides ({{NO_x}})** from hot car engines trigger **photochemical smog** (as well as acid rain and asthma), while airborne solid **carbon soot particulates** scatter sunlight to cause **global dimming**. Students often wrongly blame {{CO_2}} for smog or dimming, when {{CO_2}} is an invisible greenhouse gas.",
        hints: [
          "Recall which engine-exhaust gas triggers urban photochemical smog and breathing issues.",
          "Recall which solid particles in the air stop some sunlight from reaching the ground.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "Which structural feature makes **propene ({{C_3H_6}})** far more chemically reactive towards bromine water than **propane ({{C_3H_8}})**?",
        options: [
          "Propene contains two extra hydrogen atoms that attract bromine ions",
          "Propene is a heavier solid with stronger intermolecular forces than propane",
          "Propene contains an oxygen atom bonded to its central carbon chain",
          "Propene contains an electron-rich C=C double covalent bond",
        ],
        answerIndex: 3,
        explanation:
          "Propene is an unsaturated alkene containing a reactive, electron-rich **{{C=C}} double covalent bond** that readily opens to add bromine atoms; propane has only saturated single {{C-C}} bonds. A common trap is thinking alkenes have *more* hydrogen atoms than alkanes when they actually have **2 fewer**.",
        hints: [
          "Compare the covalent bonding between carbon atoms in propene versus propane.",
          "Recall which specific bond reacts during an addition reaction with bromine.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "When balancing a complete combustion equation using the **C → H → O** method, why is **oxygen ({{O_2}})** always balanced last?",
        options: [
          "Because oxygen atoms are heavier than carbon and hydrogen atoms",
          "Because oxygen appears in both products (CO₂ and H₂O), while C and H each appear in only one",
          "Because oxygen gas never changes its coefficient in any combustion reaction",
          "Because carbon dioxide contains no oxygen atoms until water evaporates",
        ],
        answerIndex: 1,
        explanation:
          "On the product side, carbon appears ONLY in {{CO_2}} and hydrogen appears ONLY in {{H_2O}}, so fixing those coefficients first locks in the exact total number of oxygen atoms needed for {{O_2}}. Balancing oxygen first is a classic student trap because changing {{CO_2}} or {{H_2O}} later immediately wrecks your oxygen count.",
        hints: [
          "Look at the right-hand side of any complete combustion equation: ... → CO₂ + H₂O.",
          "Count how many product formulas contain C, how many contain H, and how many contain O.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hydrocarbons-alkanes",
        question:
          "One molecule of an unknown **alkane** contains **26 atoms in total** (carbon atoms and hydrogen atoms combined). What is its molecular formula?",
        options: ["C₆H₂₀", "C₇H₁₉", "C₈H₁₈", "C₉H₁₇"],
        answerIndex: 2,
        explanation:
          "An alkane {{C_{n}H_{2n+2}}} has {{n + (2n + 2) = 3n + 2}} atoms in total. Setting {{3n + 2 = 26}} gives {{3n = 24}} → {{n = 8}}, so the formula is **{{C_8H_{18}}}** (octane: {{8 + 18 = 26}} atoms ✓). Watch the trap of picking any pair adding to 26 without checking that the formula actually obeys {{C_{n}H_{2n+2}}}!",
        hints: [
          "Write an expression for TOTAL atoms in CₙH₂ₙ₊₂: n + (2n + 2) = 3n + 2.",
          "Solve 3n + 2 = 26 for n, then check H = 2n + 2.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fractional-distillation-oil",
        question:
          "Petrol leaving a refinery column is a mixture of over 100 hydrocarbons from {{C_5}} to {{C_{10}}}. Why do refineries NOT separate pure octane ({{C_8H_{18}}}) from pure heptane ({{C_7H_{16}}}) for everyday motorists?",
        options: [
          "Octane and heptane are chemically identical isotopes with zero boiling-point difference",
          "Pure octane cannot burn inside a car engine without solid bitumen mixed in",
          "Fractional distillation towers physically cannot separate molecules with fewer than 12 carbons",
          "Molecules of similar chain length burn similarly in engines, making fraction collection far cheaper",
        ],
        answerIndex: 3,
        explanation:
          "Hydrocarbons with similar chain lengths ({{C_5}}–{{C_{10}}}) have similar volatility and burn effectively together inside petrol engines, so collecting a narrow boiling-point **fraction** is vastly faster and cheaper than isolating pure single alkanes. A common misconception is assuming every named fraction leaving a tower is a single chemically pure substance.",
        hints: [
          "Ask whether a car engine requires one single pure alkane or just molecules of similar chain length.",
          "Think about the industrial cost and energy of isolating 100 individual pure alkanes.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cracking-alkenes",
        question:
          "One molecule of **pentadecane ({{C_{15}H_{32}}})** cracks into **one molecule of heptane ({{C_7H_{16}}})**, **one molecule of ethene ({{C_2H_4}})**, and **TWO identical molecules of alkene Q**. What is the formula of **Q**?",
        options: ["C₃H₆", "C₆H₁₂", "C₃H₈", "C₂H₄"],
        answerIndex: 0,
        explanation:
          "Conserve atoms: carbon remaining for {{2Q}} = {{15 - 7 - 2 = 6}}; hydrogen remaining = {{32 - 16 - 4 = 12}}. Divide BOTH totals by 2 for one molecule of Q → **{{C_3H_6}}** (propene). Check: C = {{7 + 2 + 2(3) = 15}} ✓; H = {{16 + 4 + 2(6) = 32}} ✓. Forgetting to divide by 2 traps students into selecting {{C_6H_{12}}}.",
        hints: [
          "Subtract BOTH heptane (C₇H₁₆) and ethene (C₂H₄) from C₁₅H₃₂ first.",
          "Divide the remaining C and H counts by 2 because TWO identical molecules of Q form.",
        ],
      },
      {
        id: "oil-and-pollution-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combustion-pollution",
        question:
          "What is the balanced symbol equation for the **complete combustion of octane ({{C_8H_{18}}})** using the smallest whole-number coefficients?",
        options: [
          "C₈H₁₈ + 12O₂ → 8CO₂ + 9H₂O",
          "2C₈H₁₈ + 25O₂ → 16CO₂ + 18H₂O",
          "2C₈H₁₈ + 17O₂ → 16CO + 18H₂O",
          "2C₈H₁₈ + 50O₂ → 16CO₂ + 18H₂O",
        ],
        answerIndex: 1,
        explanation:
          "For 2 molecules of {{C_8H_{18}}}: **16 C** → {{16CO_2}}; **36 H** → {{18H_2O}}. Total oxygen atoms on the right = {{16(2) + 18(1) = 32 + 18 = 50}} O atoms → {{50 / 2 = 25}} molecules of {{O_2}}: **{{2C_8H_{18} + 25O_2 -> 16CO_2 + 18H_2O}}**. Watch two classic traps: forgetting to divide 50 O atoms by 2 (giving {{50O_2}}) or picking the incomplete-combustion equation producing CO.",
        hints: [
          "Start with 1 C₈H₁₈ → 8CO₂ + 9H₂O and count the odd total of oxygen atoms (25).",
          "Double every coefficient so O₂ has a whole-number coefficient, then recheck all atoms.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER M5 — Refinery Operations, Cracking & Combustion Data (20 MCQs)
  // =========================================================================
  {
    id: "oil-and-pollution-m5",
    title: "MCQ Paper 5: Refinery Operations, Cracking & Combustion Data",
    questions: [
      {
        id: "oil-and-pollution-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hydrocarbons-alkanes",
        question:
          "Which scientific term describes how **thick** a liquid hydrocarbon is and how strongly it **resists flowing**?",
        options: [
          "Volatility",
          "Viscosity",
          "Flammability",
          "Saturation",
        ],
        answerIndex: 1,
        explanation:
          "**Viscosity** measures how thick a liquid is and how slowly it pours (thick sticky bitumen has high viscosity; runny petrol has low viscosity). A frequent trap is confusing viscosity with **volatility** (how readily a liquid evaporates into vapour) or **flammability** (how easily it ignites).",
        hints: [
          "Think of comparing runny petrol against thick, honey-like heavy fuel oil when poured.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "fractional-distillation-oil",
        question:
          "Which crude oil fraction collected near the top of the tower is used to fuel **cars and motorbikes**?",
        options: [
          "Heavy fuel oil",
          "Road bitumen",
          "Aviation kerosene",
          "Petrol (gasoline)",
        ],
        answerIndex: 3,
        explanation:
          "**Petrol (gasoline, {{C_5}}–{{C_{10}}})** condenses around 40–110 °C just below refinery gases and fuels cars and motorbikes. Students occasionally mix up petrol with kerosene (jet aircraft fuel directly below it) or heavy fuel oil (cargo ships near the bottom).",
        hints: [
          "Recall the second fraction from the top: Really Polite Kids Don't Fight Bullies.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cracking-alkenes",
        question:
          "Which solid catalyst is commonly used during industrial **catalytic cracking** of vaporised long-chain alkanes?",
        options: [
          "Hot aluminium oxide or zeolite",
          "Cold powdered limestone mixed with rainwater",
          "Liquid orange bromine dissolved in distilled water",
          "Solid sulfur blocks cooled inside an ice bath",
        ],
        answerIndex: 0,
        explanation:
          "Industrial **catalytic cracking** passes hydrocarbon vapour over a hot **aluminium oxide (alumina) or zeolite** catalyst at 500–600 °C. A common confusion is picking orange bromine water, which is the chemical *test* for alkenes rather than a cracking catalyst.",
        hints: [
          "Think of the ceramic or mineral catalyst heated to ~550 °C in catalytic cracking.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "combustion-pollution",
        question:
          "Which pair of urban structures and materials suffers severe **corrosion** from **acid rain** formed by {{SO_2}} and {{NO_x}}?",
        options: [
          "Poly(ethene) plastic bags and glass bottles",
          "Rubber car tyres and waterproof road bitumen",
          "Limestone buildings and metal bridges",
          "Solar panels and wooden power-station chimneys",
        ],
        answerIndex: 2,
        explanation:
          "Acidic rainwater (containing dissolved sulfuric and nitric acids from {{SO_2}} and {{NO_x}}) chemically attacks calcium carbonate in **limestone buildings** and accelerates rusting/corrosion of **metal bridges**. Students sometimes mix this up with soot blackening stone surfaces, which is physical staining rather than chemical acid corrosion.",
        hints: [
          "Think of which building rock (a carbonate) and which structural material react rapidly with acids.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        question:
          "As the carbon chain length of alkanes **decreases** (from heavy oils toward short gases), how do **volatility** and **flammability** change?",
        options: [
          "Volatility decreases and flammability decreases",
          "Volatility decreases and flammability increases",
          "Volatility increases and flammability decreases",
          "Volatility increases and flammability increases",
        ],
        answerIndex: 3,
        explanation:
          "Shorter alkane chains have weaker intermolecular forces, so they evaporate much more readily (**volatility increases**) and ignite far more easily with cleaner flames (**flammability increases**). Watch the direction trap — students often apply the *increasing*-chain-length trend without noticing the question says chain length **decreases**.",
        hints: [
          "Notice the question says chain length DECREASES (molecules getting shorter, not longer).",
          "Compare sticky bitumen against easily evaporated, easily lit propane gas.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fractional-distillation-oil",
        question:
          "In a Jurong Island fractionating tower, which crude oil fraction contains **{{C_{14}}} to {{C_{20}}}** hydrocarbons and condenses in the **250–300 °C** temperature zone?",
        options: [
          "Petrol (gasoline)",
          "Diesel oil",
          "Refinery gases",
          "Bitumen residue",
        ],
        answerIndex: 1,
        explanation:
          "**Diesel oil** condenses fourth from the top in the **250–300 °C** zone with chain lengths **{{C_{14}}}–{{C_{20}}}**, powering lorries, buses, and trains. A common trap is confusing diesel's range with petrol — {{C_5}}–{{C_{10}}}, 40–110 °C — or heavy fuel oil — {{C_{20}}}–{{C_{35}}}, 300–350 °C.",
        hints: [
          "Recall the temperature order top-to-bottom: <25 °C, 40–110 °C, 150–250 °C, 250–300 °C, 300–350 °C, >350 °C.",
          "Identify the fourth fraction down the column.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "A pure hydrocarbon gas **M** has **4 carbon atoms** per molecule and rapidly decolourises orange bromine water. What are the name and molecular formula of **M**?",
        options: [
          "Butene, C₄H₈",
          "Butane, C₄H₁₀",
          "Propene, C₃H₆",
          "Butene, C₄H₁₀",
        ],
        answerIndex: 0,
        explanation:
          "Rapidly decolourising orange bromine water proves **M** is an unsaturated **alkene** obeying {{C_{n}H_{2n}}}. With 4 carbon atoms (prefix **but-**), {{2(4) = 8}} hydrogens → **butene, {{C_4H_8}}**. A classic exam error is writing the alkane formula {{C_4H_{10}}} alongside the name 'butene' or picking saturated butane.",
        hints: [
          "Decolourising bromine water tells you whether M is an alkane (-ane) or an alkene (-ene).",
          "Substitute n = 4 into CₙH₂ₙ.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "What is the balanced symbol equation for the **incomplete combustion of propane ({{C_3H_8}})** when **carbon monoxide** and water are the only products?",
        options: [
          "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O",
          "C₃H₈ + 3O₂ → 3CO + 4H₂O",
          "2C₃H₈ + 7O₂ → 6CO + 8H₂O",
          "2C₃H₈ + 14O₂ → 6CO + 8H₂O",
        ],
        answerIndex: 2,
        explanation:
          "For 2 molecules of {{C_3H_8}}: **6 C** → {{6CO}}; **16 H** → {{8H_2O}}. Total oxygen atoms on the right = {{6(1) + 8(1) = 14}} O atoms → {{14 / 2 = 7}} molecules of {{O_2}}: **{{2C_3H_8 + 7O_2 -> 6CO + 8H_2O}}**. Watch two traps: picking the complete-combustion equation with {{CO_2}}, or forgetting to divide 14 O atoms by 2 (giving {{14O_2}}).",
        hints: [
          "Rule out any equation forming CO₂ because this question specifies carbon monoxide (CO).",
          "Count total C, H, and O atoms on both sides of the remaining equations.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        question:
          "Equal volumes of liquid **hexane ({{C_6H_{14}}})** and liquid **hexadecane ({{C_{16}H_{34}}})** are poured down identical tilted glass ramps at 25 °C. Which flows faster and why?",
        options: [
          "Hexadecane flows faster because its longer chains slide smoothly without tangling",
          "Hexane flows faster because its shorter chains tangle less and have lower viscosity",
          "Both flow at identical speeds because both are saturated alkanes with single bonds",
          "Hexadecane flows faster because its covalent C–C bonds break during pouring",
        ],
        answerIndex: 1,
        explanation:
          "**Hexane ({{C_6H_{14}}})** has much shorter chains than hexadecane ({{C_{16}H_{34}}}), so its molecules experience weaker intermolecular forces and tangle together far less — giving **lower viscosity** so it runs down the ramp rapidly. A common trap is thinking all members of the same homologous series share identical physical properties.",
        hints: [
          "Compare 6 carbons versus 16 carbons in terms of chain tangling and viscosity.",
          "Does lower viscosity mean a liquid pours faster or slower?",
        ],
      },
      {
        id: "oil-and-pollution-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fractional-distillation-oil",
        question:
          "What is the purpose of the **bubble caps** fitted onto the horizontal trays inside an industrial fractionating column?",
        options: [
          "To inject oxygen gas into each tray so heavy fractions ignite cleanly",
          "To grind solid bitumen into fine dust before pumping it to cars",
          "To supply aluminium oxide catalyst so vapours crack into alkenes",
          "To let rising vapours pass upward and condense cleanly onto trays matching their boiling point",
        ],
        answerIndex: 3,
        explanation:
          "**Bubble caps** allow hot rising hydrocarbon vapours to bubble upward through cooler liquid on each tray so molecules whose boiling point is higher than the tray temperature **condense** and drain out cleanly via side pipes. Students often mistakenly think the column injects oxygen or cracks hydrocarbons on the trays.",
        hints: [
          "Recall how vapours travel upward through trays in Section 2 of the guide.",
          "Remember fractional distillation is a physical separation with no combustion or cracking.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "A technician shakes an unlabelled colourless liquid hydrocarbon with **orange bromine water** and observes **no colour change** — the liquid remains orange. Which molecular formula could this liquid have?",
        options: ["C₅H₁₀", "C₆H₁₂", "C₇H₁₆", "C₇H₁₄"],
        answerIndex: 2,
        explanation:
          "Because bromine water **stays orange**, the hydrocarbon must be a **saturated alkane** obeying {{C_{n}H_{2n+2}}}. Check each choice: **{{C_7H_{16}}}** (heptane) satisfies {{2(7) + 2 = 16}} ✓ (and is a liquid at room temp since {{n >= 5}}). {{C_5H_{10}}}, {{C_6H_{12}}}, and {{C_7H_{14}}} all satisfy {{C_{n}H_{2n}}} (alkenes) and would turn bromine water colourless!",
        hints: [
          "If bromine water stays orange, is the sample an alkane (CₙH₂ₙ₊₂) or an alkene (CₙH₂ₙ)?",
          "Check each formula's H:C ratio against 2n + 2.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "Inside a car's three-way **catalytic converter**, why are platinum and rhodium coated onto a **ceramic honeycomb block** rather than a solid smooth metal lump?",
        options: [
          "The honeycomb provides a huge surface area for hot exhaust gases to react rapidly",
          "The honeycomb freezes carbon dioxide into dry ice before it leaves the tailpipe",
          "The honeycomb reacts permanently with sulfur impurities to make pure petrol",
          "The honeycomb traps all outgoing infrared radiation inside the car engine",
        ],
        answerIndex: 0,
        explanation:
          "Coating thin layers of precious-metal catalysts onto a **ceramic honeycomb** creates a massive **surface area** in contact with rushing exhaust gases, maximising conversion of CO and NO into {{CO_2}} and {{N_2}} while keeping metal costs low. A frequent error is thinking the converter freezes or eliminates {{CO_2}}.",
        hints: [
          "Think about how surface area affects the rate of a catalysed gas reaction.",
          "Remember gases pass through a car exhaust in fractions of a second!",
        ],
      },
      {
        id: "oil-and-pollution-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        question:
          "How many **hydrogen atoms** are in one molecule of the alkane **dodecane** (12 carbons) compared with one molecule of the alkene **dodecene** (12 carbons)?",
        options: [
          "Dodecane has 24 H atoms; dodecene has 26 H atoms",
          "Dodecane has 24 H atoms; dodecene has 22 H atoms",
          "Dodecane has 26 H atoms; dodecene has 26 H atoms",
          "Dodecane has 26 H atoms; dodecene has 24 H atoms",
        ],
        answerIndex: 3,
        explanation:
          "For {{n = 12}}, the alkane **dodecane** follows {{C_{n}H_{2n+2}}} → {{2(12) + 2 = 26}} H atoms ({{C_{12}H_{26}}}), whereas the alkene **dodecene** follows {{C_{n}H_{2n}}} → {{2(12) = 24}} H atoms ({{C_{12}H_{24}}}). A very common trap is reversing the two formulas and thinking alkenes have 2 more hydrogens than alkanes.",
        hints: [
          "Substitute n = 12 into CₙH₂ₙ₊₂ for dodecane and into CₙH₂ₙ for dodecene.",
          "Remember: an alkene ALWAYS has 2 fewer hydrogens than the matching alkane.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fractional-distillation-oil",
        question:
          "Hot vapours of **Hydrocarbon J** (b.p. **255 °C**) and **Hydrocarbon K** (b.p. **126 °C**) enter the base of a column at 370 °C. Collecting trays sit at **320 °C**, **220 °C**, **100 °C**, and **30 °C**. On which trays do J and K condense?",
        options: [
          "J condenses at 320 °C; K condenses at 220 °C",
          "J condenses at 220 °C; K condenses at 100 °C",
          "J condenses at 100 °C; K condenses at 30 °C",
          "J condenses at 220 °C; K exits the very top as a gas",
        ],
        answerIndex: 1,
        explanation:
          "A rising vapour condenses on the **first tray cooler than its boiling point**. **J**, boiling at 255 °C, stays vapour at 320 °C and condenses at **220 °C** ({{220 < 255}}). **K**, boiling at 126 °C, passes 320 °C and 220 °C as a vapour and condenses at **100 °C** ({{100 < 126}}). Students often pick the tray *just above* the boiling point — such as 320 °C for J — by mistake: at 320 °C, J is still hotter than its boiling point so it remains a gas!",
        hints: [
          "Trace each vapour rising upward from 370 °C through 320 °C → 220 °C → 100 °C → 30 °C.",
          "Stop on the VERY FIRST tray whose temperature is LOWER than that substance's boiling point.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cracking-alkenes",
        question:
          "A cracking unit decomposes one molecule of **heptadecane ({{C_{17}H_{36}}})** into **nonane ({{C_9H_{20}}})**, **propene ({{C_3H_6}})**, and one molecule of hydrocarbon **X**. What is **X**?",
        options: [
          "Pentene (C₅H₁₀)",
          "Pentane (C₅H₁₂)",
          "Hexene (C₆H₁₂)",
          "Butene (C₄H₈)",
        ],
        answerIndex: 0,
        explanation:
          "Conserve atoms: remaining carbons = {{17 - 9 - 3 = 5}}; remaining hydrogens = {{36 - 20 - 6 = 10}} → **{{C_5H_{10}}}** (**pentene**, an alkene matching {{C_{n}H_{2n}}}). Check totals: C = {{9 + 3 + 5 = 17}} ✓; H = {{20 + 6 + 10 = 36}} ✓. A frequent error is subtracting only carbon atoms and guessing pentane ({{C_5H_{12}}}) without checking hydrogen conservation.",
        hints: [
          "Add the C atoms in C₉H₂₀ and C₃H₆, then subtract from 17.",
          "Do the same for H atoms: subtract (20 + 6) from 36 to see whether X is an alkane or alkene.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combustion-pollution",
        question:
          "A municipal bus fleet switches to **ultra-low-sulfur diesel** AND fits **particulate filters**, but has NO catalytic converter. Which pair of pollutants drops sharply, and which pollutant still forms in large amounts inside hot engines?",
        options: [
          "CO₂ and NOₓ drop sharply; sulfur dioxide remains high",
          "Nitrogen oxides and methane drop sharply; soot remains high",
          "Sulfur dioxide and soot drop sharply; nitrogen oxides remain high",
          "Carbon monoxide and CO₂ drop sharply; sulfur dioxide remains high",
        ],
        answerIndex: 2,
        explanation:
          "Low-sulfur diesel cuts **{{SO_2}}** (by removing sulfur impurities) and particulate filters trap black **soot**; however, without a catalytic converter, high engine temperatures still make atmospheric {{N_2}} and {{O_2}} react into **nitrogen oxides ({{NO_x}})**. A classic student misconception is assuming cleaning sulfur out of fuel also eliminates {{NO_x}}.",
        hints: [
          "Match each technology to the exact pollutant it targets: low-sulfur fuel → ?, particulate filter → ?.",
          "Recall where nitrogen oxides (NOₓ) come from inside a hot internal-combustion engine.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hydrocarbons-alkanes",
        question:
          "An unknown **alkane** ({{C_{n}H_{2n+2}}}) has a relative molecular mass ({{M_r}}) of **170** (using {{A_r(C) = 12}}, {{A_r(H) = 1}}). Which crude oil fraction does this alkane unambiguously belong to?",
        options: [
          "Kerosene (C₁₀–C₁₆)",
          "Refinery gases (C₁–C₄)",
          "Heavy fuel oil (C₂₀–C₃₅)",
          "Bitumen (>C₃₅)",
        ],
        answerIndex: 0,
        explanation:
          "For an alkane {{C_{n}H_{2n+2}}}, {{M_r = 12n + (2n + 2) = 14n + 2}}. Solve {{14n + 2 = 170}} → {{14n = 168}} → {{n = 12}} (dodecane, {{C_{12}H_{26}}}; check: {{12(12) + 26 = 144 + 26 = 170}} ✓). Twelve carbons sits squarely inside **kerosene ({{C_{10}}}–{{C_{16}}})**. Dividing 170 by 12 alone (ignoring H atoms) traps students into guessing {{n = 14}} or higher!",
        hints: [
          "Set up 14n + 2 = 170 to find the number of carbon atoms n.",
          "Match your calculated value of n to the chain-length ranges of the fractions.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fractional-distillation-oil",
        question:
          "When heated in a laboratory flask, raw **crude oil** boils steadily across a wide span from below 40 °C to over 350 °C rather than at one fixed temperature. What is the scientific reason?",
        options: [
          "Crude oil is a pure compound whose covalent bonds weaken at different times",
          "Crude oil is a mixture of many hydrocarbons with different chain lengths and boiling points",
          "Crude oil continuously turns into water vapour and limestone during heating",
          "Crude oil contains only methane gas trapped inside solid carbon soot",
        ],
        answerIndex: 1,
        explanation:
          "Because crude oil is a **mixture** of hundreds of hydrocarbons with different chain lengths and intermolecular force strengths, short low-boiling molecules evaporate first while progressively longer chains boil off at higher temperatures. A frequent misconception is treating crude oil as a single pure compound with one sharp boiling point.",
        hints: [
          "Compare the boiling behaviour of a single pure compound versus a complex mixture.",
          "Link chain length to intermolecular forces and boiling points.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cracking-alkenes",
        question:
          "A student writes the following cracking equation for **octane ({{C_8H_{18}}})** trying to make ONLY ethene:\n{{C_8H_{18} -> 4C_2H_4}}\nWhy is this equation chemically invalid as written?",
        options: [
          "It creates 2 extra carbon atoms on the right side of the arrow",
          "Octane is already an unsaturated alkene and cannot be cracked further",
          "Ethene contains oxygen atoms that are absent from octane",
          "It fails to conserve hydrogen: 18 H on the left but only 16 H on the right",
        ],
        answerIndex: 3,
        explanation:
          "Count atoms on both sides: carbon balances ({{8 = 4 * 2}} ✓), but hydrogen does **NOT** balance — the left side has **18 H** while {{4C_2H_4}} has only **{{4 * 4 = 16}} H**, leaving 2 hydrogen atoms missing! That is why cracking an alkane ({{C_{n}H_{2n+2}}}) normally produces a shorter alkane alongside alkenes (or would have to release {{H_2}} gas). Students often check only carbon atoms and miss the hydrogen mismatch!",
        hints: [
          "Check total carbon atoms AND total hydrogen atoms on both sides of the arrow.",
          "Multiply 4 × 4 to count total H atoms in 4C₂H₄ and compare with 18.",
        ],
      },
      {
        id: "oil-and-pollution-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combustion-pollution",
        question:
          "During the **complete combustion** of **1 molecule of heptane ({{C_7H_{16}}})**, how many molecules of **{{O_2}}** are consumed and how many **total product molecules** ({{CO_2}} plus {{H_2O}}) are formed?",
        options: [
          "11 molecules of O₂ consumed; 7 product molecules formed",
          "22 molecules of O₂ consumed; 15 product molecules formed",
          "11 molecules of O₂ consumed; 15 product molecules formed",
          "15 molecules of O₂ consumed; 11 product molecules formed",
        ],
        answerIndex: 2,
        explanation:
          "Balance using C → H → O: {{C_7H_{16} + 11O_2 -> 7CO_2 + 8H_2O}}. Oxygen atoms on right = {{7(2) + 8(1) = 14 + 8 = 22}} atoms = **11 {{O_2}} molecules**; total product molecules = {{7 + 8 = 15}} molecules. Two classic traps are forgetting to halve 22 O atoms into 11 {{O_2}}, or counting only {{7CO_2}} and ignoring the {{8H_2O}} molecules.",
        hints: [
          "First find the coefficients of CO₂ (7) and H₂O (8) from C₇H₁₆.",
          "Count total O atoms on the right and divide by 2 for O₂, then add CO₂ + H₂O molecules.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER M6 — Diagnostic Traps, Lab Tests & Clean Energy (20 MCQs)
  // =========================================================================
  {
    id: "oil-and-pollution-m6",
    title: "MCQ Paper 6: Diagnostic Traps, Lab Tests & Clean Energy",
    questions: [
      {
        id: "oil-and-pollution-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "hydrocarbons-alkanes",
        question:
          "Which sequence lists the prefixes for the **first four alkanes** ({{C_1}} to {{C_4}}) in the exact order of increasing carbon atoms?",
        options: [
          "Eth-, Meth-, But-, Prop-",
          "Meth-, Prop-, Eth-, But-",
          "Prop-, But-, Meth-, Eth-",
          "Meth-, Eth-, Prop-, But-",
        ],
        answerIndex: 3,
        explanation:
          "Using 'Monkeys Eat Peeled Bananas', 1 to 4 carbons run **Meth- (1), Eth- (2), Prop- (3), But- (4)** — giving methane, ethane, propane, and butane. A common slip is swapping Eth- (2) and Prop- (3) or putting Meth- after Eth-.",
        hints: [
          "Use the memory aid: Monkeys Eat Peeled Bananas (1, 2, 3, 4).",
        ],
      },
      {
        id: "oil-and-pollution-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cracking-alkenes",
        question:
          "Why are **alkenes** described in chemistry as **unsaturated** hydrocarbons?",
        options: [
          "They dissolve immediately in cold water to form neutral solutions",
          "They contain at least one carbon–carbon double covalent bond (C=C)",
          "They contain only single C–C bonds holding the maximum hydrogens",
          "They contain oxygen and sulfur atoms bonded to the carbon backbone",
        ],
        answerIndex: 1,
        explanation:
          "**Unsaturated** hydrocarbons contain at least one **{{C=C}} double covalent bond**, meaning they hold fewer than the maximum possible number of hydrogen atoms and can undergo addition reactions. Students often mix up 'saturated' (all single C–C bonds, alkanes) with 'unsaturated' (has C=C, alkenes).",
        hints: [
          "Contrast saturated alkanes (all single C–C bonds) with unsaturated alkenes.",
        ],
      },
      {
        id: "oil-and-pollution-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "combustion-pollution",
        question:
          "Which major environmental impact of the **enhanced greenhouse effect** poses a direct threat to low-lying coastal cities such as Singapore?",
        options: [
          "Rapid corrosion of limestone statues by sulfuric acid drizzle",
          "Complete blocking of all incoming sunlight by black carbon soot",
          "Global warming causing rising sea levels and more extreme weather",
          "Irreversible binding of carbon dioxide to human red blood cells",
        ],
        answerIndex: 2,
        explanation:
          "Rising levels of greenhouse gases ({{CO_2}}, {{CH_4}}) trap extra outgoing infrared heat, driving **global warming, rising sea levels, and more extreme weather** — a key threat for low-lying islands like Singapore. A common exam error is mixing up global warming with acid rain (caused by {{SO_2}}/{{NO_x}}) or CO blood poisoning.",
        hints: [
          "Think about how rising global temperatures affect polar ice, ocean volume, and weather patterns.",
        ],
      },
      {
        id: "oil-and-pollution-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fractional-distillation-oil",
        question:
          "Moving downwards inside a fractionating column from **kerosene** to **heavy fuel oil**, how do **boiling point** and **colour** change?",
        options: [
          "Boiling point increases and the liquid becomes darker",
          "Boiling point decreases and the liquid becomes lighter",
          "Boiling point increases and the liquid becomes lighter",
          "Boiling point decreases and the liquid becomes darker",
        ],
        answerIndex: 0,
        explanation:
          "Moving down the column from kerosene at ~150–250 °C to heavy fuel oil at ~300–350 °C means longer carbon chains: **boiling point increases** and **colour darkens** from pale straw/yellow toward dark brown and black. Watch out for accidentally reversing either trend when comparing two middle-to-lower fractions.",
        hints: [
          "Compare kerosene's height in the column against heavy fuel oil's height.",
          "Recall how both boiling point and darkness change moving downward toward bitumen.",
        ],
      },
      {
        id: "oil-and-pollution-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        question:
          "A pure hydrocarbon has the molecular formula **{{C_9H_{20}}}**. Which classification is completely accurate?",
        options: [
          "An unsaturated alkene because 9 is an odd number of carbon atoms",
          "A saturated alkane because 2(9) + 2 = 20 obeys the formula CₙH₂ₙ₊₂",
          "Not a hydrocarbon because it has more than 8 carbon atoms in its chain",
          "An unsaturated alkene because it contains 20 hydrogen atoms",
        ],
        answerIndex: 1,
        explanation:
          "Test {{n = 9}} in {{C_{n}H_{2n+2}}}: {{2(9) + 2 = 18 + 2 = 20}} ✓ — matching **{{C_9H_{20}}}** (nonane), a **saturated alkane** with only single C–C bonds. Having an odd number of carbons never makes a molecule an alkene; students must always check the exact H-to-C formula rather than guessing from odd/even carbon counts.",
        hints: [
          "Test n = 9 in both CₙH₂ₙ₊₂ (alkanes) and CₙH₂ₙ (alkenes).",
          "Does 20 equal 2(9) or 2(9) + 2?",
        ],
      },
      {
        id: "oil-and-pollution-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "In a school laboratory cracking apparatus, mineral wool soaked in liquid paraffin is heated beside **broken porcelain pot**. What is the scientific role of the hot broken porcelain pot?",
        options: [
          "It absorbs all carbon atoms so only pure hydrogen gas reaches the trough",
          "It cools the paraffin vapour down so it condenses into road bitumen",
          "It reacts chemically with bromine water to produce an orange colour",
          "It acts as a hot solid catalyst to speed up cracking of the paraffin vapour",
        ],
        answerIndex: 3,
        explanation:
          "Heated broken porcelain (porous pot, rich in aluminium oxide) provides a hot **solid catalyst** surface that speeds up the **thermal decomposition** of vaporised long-chain paraffin into shorter alkanes and alkenes. A common misconception is thinking the porcelain pot is a fuel or reactant that gets used up.",
        hints: [
          "Recall the school-lab version of industrial catalytic cracking (alumina / zeolite / porous pot).",
          "Does a catalyst get used up or speed up the breakdown of paraffin vapour?",
        ],
      },
      {
        id: "oil-and-pollution-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "A student writes in a test: *'Carbon dioxide from burning petrol destroys the ozone layer and causes acid rain.'* Which correction should the teacher give?",
        options: [
          "Carbon dioxide only causes global dimming and never affects climate",
          "Carbon dioxide causes acid rain, while sulfur dioxide causes global warming",
          "Carbon dioxide is a greenhouse gas driving global warming; SO₂ and NOₓ cause acid rain",
          "Carbon dioxide binds to haemoglobin, while carbon monoxide drives global warming",
        ],
        answerIndex: 2,
        explanation:
          "**Carbon dioxide ({{CO_2}})** is a **greenhouse gas** that absorbs outgoing infrared radiation to drive **global warming** — it does NOT destroy the ozone layer, and **acid rain** is caused by **{{SO_2}} and {{NO_x}}**. Confusing the greenhouse effect, acid rain, and ozone depletion is one of the single most common Year 9 exam mistakes!",
        hints: [
          "Keep the environmental effects strictly separated: CO₂/CH₄ vs SO₂/NOₓ vs CO vs soot.",
          "Identify which exact two gases dissolve in clouds to produce acid rain.",
        ],
      },
      {
        id: "oil-and-pollution-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fractional-distillation-oil",
        question:
          "A pupil thinks that trays inside a crude oil fractionating column carry out **chemical reactions** to turn raw oil into brand-new petrol and diesel molecules. Which correction is accurate?",
        options: [
          "Fractional distillation is a physical separation; those hydrocarbons already existed in crude oil",
          "Only bitumen already existed in crude oil; every other fraction is made by combustion",
          "Fractional distillation breaks C=C bonds on every tray to manufacture saturated alkanes",
          "Chemical reactions happen only on the top tray to convert petrol into refinery gas",
        ],
        answerIndex: 0,
        explanation:
          "**Fractional distillation** is purely a **physical separation** by boiling point — no covalent bonds are broken and no new chemical substances are created; petrol, kerosene, diesel, and bitumen molecules were already mixed inside crude oil. Students routinely confuse fractional distillation (physical sorting) with **cracking** (chemical bond-breaking).",
        hints: [
          "Ask whether covalent bonds break during fractional distillation.",
          "Distinguish separating an existing mixture from creating brand-new molecules.",
        ],
      },
      {
        id: "oil-and-pollution-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        question:
          "Why does **ethane ({{C_2H_6}}**, b.p. −89 °C) ignite far more readily than **pentane ({{C_5H_{12}}}**, b.p. +36 °C) at room temperature?",
        options: [
          "Ethane contains a C=C double bond whereas pentane has single bonds only",
          "Ethane has stronger intermolecular forces that pull oxygen molecules inside",
          "Pentane contains oxygen impurities that extinguish flames at 25 °C",
          "Ethane has shorter chains and weaker intermolecular forces, so it is already a vapour",
        ],
        answerIndex: 3,
        explanation:
          "Hydrocarbons burn in the vapour state mixed with air. Because **ethane** has shorter chains and much weaker intermolecular forces, it has a boiling point of −89 °C and is **already a gas/vapour** at 25 °C (higher volatility → higher flammability), whereas liquid pentane must evaporate first. A common mistake is thinking short alkanes contain double bonds.",
        hints: [
          "Compare the physical state of ethane versus pentane at 25 °C.",
          "Connect weaker intermolecular forces → higher volatility → easier ignition.",
        ],
      },
      {
        id: "oil-and-pollution-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        question:
          "Which pair consists of **TWO unsaturated alkenes**?",
        options: [
          "C₃H₈ and C₆H₁₄",
          "C₂H₆ and C₄H₈",
          "C₃H₆ and C₆H₁₂",
          "CH₄ and C₂H₄",
        ],
        answerIndex: 2,
        explanation:
          "Both **{{C_3H_6}}** (propene: {{2 * 3 = 6}}) and **{{C_6H_{12}}}** (hexene: {{2 * 6 = 12}}) obey the alkene general formula **{{C_{n}H_{2n}}}**, so both are unsaturated alkenes. Every other pair includes at least one saturated alkane ({{C_3H_8}}, {{C_6H_{14}}}, {{C_2H_6}}, or {{CH_4}}) obeying {{C_{n}H_{2n+2}}}.",
        hints: [
          "Check BOTH formulas in every pair against the alkene rule H = 2n.",
          "Eliminate any pair that contains an alkane (where H = 2n + 2).",
        ],
      },
      {
        id: "oil-and-pollution-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "What causes an **incomplete combustion** flame on a Bunsen burner or candle to glow **bright yellow** instead of clean blue?",
        options: [
          "Tiny hot solid carbon (soot) particles glow yellow inside the oxygen-starved flame",
          "Carbon dioxide reacts with atmospheric nitrogen to emit yellow laser light",
          "Excess oxygen cools the blue flame down until water droplets turn orange",
          "Sulfur impurities melt inside the metal chimney and drip yellow wax",
        ],
        answerIndex: 0,
        explanation:
          "In limited oxygen, unburnt solid **carbon (soot) particles** form inside the flame and heat up until they glow bright yellow (incandescence), later depositing as black soot on cool glassware. Students often falsely assume yellow flames mean extra oxygen or extra sulfur rather than oxygen starvation.",
        hints: [
          "Recall which black solid is produced when hydrocarbons burn with limited oxygen.",
          "Think about what happens to tiny carbon specks heated to high temperatures inside a flame.",
        ],
      },
      {
        id: "oil-and-pollution-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "fractional-distillation-oil",
        question:
          "Which fraction condenses immediately **below diesel oil** in a crude oil fractionating tower?",
        options: [
          "Kerosene (paraffin)",
          "Heavy fuel oil",
          "Bitumen residue",
          "Petrol (gasoline)",
        ],
        answerIndex: 1,
        explanation:
          "From top to bottom the six fractions run: Refinery gases → Petrol → Kerosene → Diesel oil → **Heavy fuel oil** → Bitumen. Students frequently jump straight from diesel to bitumen, accidentally skipping heavy fuel oil, or go upward by mistake to kerosene.",
        hints: [
          "Use 'Really Polite Kids Don't Fight Bullies' to check the exact neighbour below Diesel.",
          "Watch the direction: BELOW diesel means hotter and longer-chained.",
        ],
      },
      {
        id: "oil-and-pollution-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "combustion-pollution",
        question:
          "In extremely poor ventilation, **ethane ({{C_2H_6}})** undergoes incomplete combustion producing **solid carbon soot ({{C}})** and water only. Which symbol equation is correctly balanced?",
        options: [
          "C₂H₆ + 2O₂ → 2C + 3H₂O",
          "2C₂H₆ + 7O₂ → 4C + 6H₂O",
          "2C₂H₆ + 3O₂ → 4C + 6H₂O",
          "2C₂H₆ + 6O₂ → 4C + 6H₂O",
        ],
        answerIndex: 2,
        explanation:
          "Check atom counts in **{{2C_2H_6 + 3O_2 -> 4C + 6H_2O}}**: C = {{4}} on both sides ✓; H = {{12}} on both sides ✓; O = {{3(2) = 6}} on left and {{6(1) = 6}} on right ✓. Watch the classic trap of picking {{6O_2}} (forgetting that each {{O_2}} molecule already supplies 2 oxygen atoms) or {{7O_2}} (the complete-combustion oxygen amount).",
        hints: [
          "Count oxygen atoms inside 6H₂O (remember solid carbon C contains zero oxygen).",
          "Divide the required oxygen atoms by 2 to get the coefficient of O₂.",
        ],
      },
      {
        id: "oil-and-pollution-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "hydrocarbons-alkanes",
        question:
          "A pure hydrocarbon **W** has a relative molecular mass ({{M_r}}) of **86** (using {{A_r(C) = 12}}, {{A_r(H) = 1}}). Which statement correctly identifies **W** and its bromine water result?",
        options: [
          "W is hexene (C₆H₁₂) and turns orange bromine water colourless",
          "W is heptene (C₇H₁₄) and turns orange bromine water colourless",
          "W is pentane (C₅H₁₂) and leaves orange bromine water orange",
          "W is hexane (C₆H₁₄) and leaves orange bromine water orange",
        ],
        answerIndex: 3,
        explanation:
          "Test both general formulas for {{M_r = 86}}: for an alkene ({{14n = 86}}), {{n = 86 / 14 = 6.14}} (not a whole number!); for an alkane ({{14n + 2 = 86}}), {{14n = 84}} → {{n = 6}} → **hexane ({{C_6H_{14}}})**! Check: {{6(12) + 14 = 72 + 14 = 86}} ✓. Because hexane is a saturated alkane, bromine water **stays orange**. Many students skip checking {{14n}} vs {{14n + 2}} and guess an alkene.",
        hints: [
          "Test 14n = 86 (alkene) versus 14n + 2 = 86 (alkane) to see which gives a whole number n.",
          "Once you know whether W is an alkane or alkene, predict the bromine water test.",
        ],
      },
      {
        id: "oil-and-pollution-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cracking-alkenes",
        question:
          "Working backwards from refinery cracking products: a single molecule of an unknown long-chain alkane **A** thermally decomposes to produce **one molecule of hexane ({{C_6H_{14}}})** and **THREE molecules of ethene ({{3C_2H_4}})**. What was the molecular formula of starting alkane **A**?",
        options: ["C₈H₁₈", "C₁₂H₂₆", "C₁₂H₂₄", "C₁₀H₂₂"],
        answerIndex: 1,
        explanation:
          "Because cracking conserves every carbon and hydrogen atom, add up all product atoms: total C = {{6 + 3(2) = 6 + 6 = 12}}; total H = {{14 + 3(4) = 14 + 12 = 26}} → **{{C_{12}H_{26}}}** (dodecane, matching {{C_{n}H_{2n+2}}} ✓). Two tempting traps are forgetting to multiply ethene by 3 (giving {{C_8H_{18}}}) or writing the alkene formula {{C_{12}H_{24}}}.",
        hints: [
          "Atoms are conserved in cracking, so sum ALL carbon atoms and ALL hydrogen atoms on the product side.",
          "Remember to multiply both subscripts of C₂H₄ by 3 before adding to C₆H₁₄.",
        ],
      },
      {
        id: "oil-and-pollution-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fractional-distillation-oil",
        question:
          "During continuous refinery operation, a fault drops the **furnace** temperature from **380 °C** down to **210 °C**. What is the immediate effect inside the fractionating column?",
        options: [
          "Diesel oil and heavy fuel oil fail to vaporise and drain out mixed with bitumen",
          "Refinery gases and petrol freeze solid inside the furnace pipes",
          "Bitumen evaporates faster and shoots straight out of the top gas pipe",
          "All six fractions still separate identically because furnace heat does not matter",
        ],
        answerIndex: 0,
        explanation:
          "Diesel oil at 250–300 °C and heavy fuel oil at 300–350 °C have boiling points well above 210 °C, so at 210 °C they **never evaporate** in the furnace and remain trapped as liquid mixed with bitumen at the base, while lower-boiling refinery gases, petrol, and light kerosene still vaporise and rise. A common misconception is assuming the trays themselves boil the crude oil rather than the furnace.",
        hints: [
          "Compare 210 °C against the boiling-point zones of all six fractions.",
          "Which fractions require temperatures ABOVE 210 °C just to turn into vapour?",
        ],
      },
      {
        id: "oil-and-pollution-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combustion-pollution",
        question:
          "A city replaces all its diesel buses with **battery electric buses**, but currently generates 100% of its electricity in **coal-fired power stations** without chimney scrubbers. Which evaluation is MOST scientifically accurate?",
        options: [
          "Total global carbon dioxide and sulfur dioxide emissions drop immediately to zero",
          "Electric buses still emit thick soot and carbon monoxide directly onto city pavements",
          "Coal power stations release only harmless water vapour when generating electricity",
          "Street-level exhaust pollution drops, but CO₂ and SO₂ still form at the coal power stations",
        ],
        answerIndex: 3,
        explanation:
          "Battery electric buses have zero tailpipes, so street-level **NOₓ, CO, and diesel soot** fall dramatically where pedestrians breathe; however, burning unscrubbed coal at power stations still emits greenhouse **{{CO_2}}** and acid-rain **{{SO_2}}** until the electricity grid transitions to renewables (solar/wind). Treating EVs as zero-emission regardless of electricity source is a classic evaluation flaw.",
        hints: [
          "Separate what happens at the bus exhaust on city streets from what happens at the coal power plant.",
          "Recall the major pollutants released when unscrubbed coal burns.",
        ],
      },
      {
        id: "oil-and-pollution-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cracking-alkenes",
        question:
          "A student cracks liquid paraffin over hot porcelain pot, collects a jar of product gas, and shakes it with orange bromine water; it turns colourless instantly. Why does this test ALONE fail to prove the gas is **100% pure alkene**?",
        options: [
          "Saturated alkanes mixed into the gas do not react, while alkenes still decolourise the bromine",
          "Orange bromine water turns colourless whenever shaken with ANY saturated alkane",
          "Cold water in the collection trough turns all alkenes into pure ethanol immediately",
          "Hot porcelain pot converts bromine water into colourless hydrochloric acid vapour",
        ],
        answerIndex: 0,
        explanation:
          "Decolourising bromine water confirms that **at least some unsaturated alkene** is present, but any **saturated short-chain alkanes** mixed into the jar simply remain inert while the alkenes react with all the bromine! Students often over-interpret a positive chemical test as proof of 100% purity.",
        hints: [
          "Ask: what happens if you shake a 50/50 mixture of ethane (alkane) and ethene (alkene) with orange bromine water?",
          "Does the presence of an alkane stop an alkene from decolourising bromine water?",
        ],
      },
      {
        id: "oil-and-pollution-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "combustion-pollution",
        question:
          "Inside a car's catalytic converter ({{2CO + 2NO -> 2CO_2 + N_2}}), **60 molecules of CO** and **60 molecules of NO** react completely on the platinum–rhodium surface. What leaves the converter?",
        options: [
          "30 molecules of CO₂ and 60 molecules of N₂",
          "60 molecules of CO₂ and 60 molecules of N₂",
          "60 molecules of CO₂ and 30 molecules of N₂",
          "120 molecules of CO₂ and 30 molecules of N₂",
        ],
        answerIndex: 2,
        explanation:
          "Scale the balanced ratio {{2CO : 2NO : 2CO_2 : 1N_2}} by 30: **60 CO + 60 NO → 60 {{CO_2}} + 30 {{N_2}}** (90 product molecules total). Verify atom conservation: C = 60 both sides ✓; N = {{60 = 30 * 2}} ✓; O = {{60 + 60 = 120 = 60 * 2}} ✓. A classic trap is assuming 60 NO produces 60 {{N_2}}, forgetting that each {{N_2}} molecule pairs up **two** nitrogen atoms!",
        hints: [
          "Look at the ratio in 2CO + 2NO → 2CO₂ + N₂: every 2 NO molecules make only ONE N₂ molecule.",
          "Multiply every coefficient in the balanced equation by 30 and check C, N, and O counts.",
        ],
      },
      {
        id: "oil-and-pollution-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "fractional-distillation-oil",
        question:
          "Four alkanes enter a fractionating tower at 360 °C: **W** ({{C_3H_8}}), **X** ({{C_7H_{16}}}), **Y** ({{C_{17}H_{36}}}), and **Z** ({{C_{28}H_{58}}}). Which statement correctly links their column positions and physical properties?",
        options: [
          "Z exits at the very top as refinery gas while W condenses lowest as thick fuel oil",
          "W exits at the top as refinery gas while Z condenses lowest in heavy fuel oil with highest viscosity",
          "X condenses lower down than Y and has a darker colour and lower flammability than Z",
          "Y and Z both exit the top pipe as colourless gases because their boiling points are below 25 °C",
        ],
        answerIndex: 1,
        explanation:
          "Ordering from shortest to longest chain gives **W ({{C_3}})** → **X ({{C_7}})** → **Y ({{C_{17}}})** → **Z ({{C_{28}}})**. Shortest **W** ({{C_3H_8}}, propane) leaves the top as **refinery gas** with lowest boiling point; longest **Z** ({{C_{28}H_{58}}}, inside {{C_{20}}}–{{C_{35}}}) condenses lowest in **heavy fuel oil** with the **highest viscosity** and darkest colour. Reversing top and bottom chain lengths is a frequent exam trap.",
        hints: [
          "Match each carbon count to the 6 fractions: C₁–C₄ (refinery gas), C₅–C₁₀ (petrol), C₁₄–C₂₀ (diesel), C₂₀–C₃₅ (fuel oil).",
          "Check which end of the tower collects the longest, most viscous molecules.",
        ],
      },
    ],
  },
];
