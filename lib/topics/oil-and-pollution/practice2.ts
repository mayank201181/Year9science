import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // PAPER P3 — Written Paper 3: Alkanes, Distillation & Cracking Chemistry (10 Qs)
  // =========================================================================
  {
    id: "oil-and-pollution-p3",
    title: "Written Paper 3: Alkanes, Distillation & Cracking Chemistry",
    questions: [
      {
        id: "oil-and-pollution-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "hydrocarbons-alkanes",
        marks: 2,
        question:
          "**Define** the term **hydrocarbon** precisely, and **explain** why ethanol ({{C_2H_5OH}}) is NOT classified as a hydrocarbon.",
        modelAnswer:
          "A hydrocarbon is a compound made of hydrogen and carbon atoms ONLY. Ethanol is excluded because its molecule also contains an oxygen atom in addition to carbon and hydrogen.",
        markScheme: [
          {
            point:
              "Compound containing hydrogen and carbon atoms ONLY",
            keywords: ["only"],
          },
          {
            point:
              "Ethanol contains an oxygen atom as well as carbon and hydrogen",
            keywords: ["oxygen"],
          },
        ],
        commonError:
          "Leaving out the essential word 'ONLY' from the hydrocarbon definition — examiners deduct the definition mark immediately if 'only' is missing.",
        hints: [
          "Include the crucial single limiting word that excludes any third element.",
          "Inspect every element symbol inside the formula C₂H₅OH.",
        ],
      },
      {
        id: "oil-and-pollution-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "hydrocarbons-alkanes",
        marks: 3,
        question:
          "**Describe** how crude oil formed underground, and **state** why scientists classify it as both a **finite** resource and a **mixture**.",
        modelAnswer:
          "Crude oil formed over millions of years from the compressed remains of ancient marine plankton buried under mud and rock in the absence of oxygen. It is finite (non-renewable) because humans extract and burn it far faster than millions of years of geology can replace it. It is a mixture because it contains many different hydrocarbons that are not chemically bonded to each other.",
        markScheme: [
          {
            point:
              "Formed from compressed remains of ancient marine plankton buried beneath mud/rock without oxygen",
            keywords: ["plankton", "absence of oxygen", "without oxygen", "no oxygen"],
          },
          {
            point:
              "Finite / non-renewable because it takes millions of years to form and is used faster than it can be replaced",
            keywords: ["non-renewable", "millions of years", "faster than", "replaced"],
          },
          {
            point:
              "Mixture because it consists of many different hydrocarbons not chemically joined together",
            keywords: ["many different", "different hydrocarbons", "not chemically"],
          },
        ],
        commonError:
          "Claiming crude oil formed from dinosaurs or land trees in oxygen, or calling crude oil a single compound instead of a mixture of many hydrocarbons.",
        hints: [
          "Name the tiny ancient marine organisms and specify whether oxygen was present during burial.",
          "Contrast the geological timescale of formation with modern human consumption.",
          "Explain why crude oil can be separated physically into fractions like petrol and diesel.",
        ],
      },
      {
        id: "oil-and-pollution-p3-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "fractional-distillation-oil",
        marks: 3,
        question:
          "**State** one major everyday or industrial use for each of these three crude oil fractions: **refinery gases**, **kerosene**, and **bitumen**.",
        modelAnswer:
          "Refinery gases (LPG) are used for domestic heating, camping stoves, and cooking gas. Kerosene (paraffin) is used as aviation jet fuel for aircraft. Bitumen is used for surfacing roads and waterproofing flat roofs.",
        markScheme: [
          {
            point:
              "Refinery gases: domestic heating, camping stoves, or cooking gas",
            keywords: ["cooking", "heating", "camping"],
          },
          {
            point: "Kerosene: aviation / aircraft jet fuel",
            keywords: ["jet", "aircraft", "aviation"],
          },
          {
            point: "Bitumen: surfacing roads or waterproofing flat roofs",
            keywords: ["road", "roof", "tarmac"],
          },
        ],
        commonError:
          "Mixing up kerosene (jet aircraft fuel) with diesel oil (lorries, buses, and trains) or heavy fuel oil (cargo ships).",
        hints: [
          "Think about bottled cooking/camping gas for the lightest fraction at the very top.",
          "Link kerosene to commercial airliners and bitumen to thick black road surfacing.",
        ],
      },
      {
        id: "oil-and-pollution-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        marks: 3,
        question:
          "**Explain**, using the number of bonds each carbon atom forms, why every straight-chain alkane with {{n}} carbons obeys {{C_{n}H_{2n+2}}}, and **deduce** the molecular formula of **nonane** (9 carbons).",
        modelAnswer:
          "Every carbon atom forms four single covalent bonds in a saturated chain. Each middle carbon uses two bonds to connect left and right (leaving two for hydrogens), while the two end carbons each have one extra bond capping the ends of the chain — giving 2n + 2 hydrogens in total. Substituting n = 9 yields 2(9) + 2 = 20 hydrogens, so nonane has the formula C₉H₂₀.",
        markScheme: [
          {
            point: "Each carbon atom forms 4 single covalent bonds",
            keywords: ["four", "4 single", "single covalent"],
          },
          {
            point:
              "Each interior carbon holds 2 H atoms while the two end carbons each hold an extra capping H atom",
            keywords: ["middle", "interior", "end carbons", "capping", "extra"],
          },
          {
            point: "Molecular formula of nonane is C₉H₂₀ (20 hydrogens)",
            keywords: ["c9h20", "c₉h₂₀", "20"],
          },
        ],
        commonError:
          "Forgetting the two capping hydrogen atoms at the ends of the carbon chain and writing C₉H₁₈ (which is nonene, an alkene) instead of C₉H₂₀.",
        hints: [
          "Recall how many covalent bonds every carbon atom must make.",
          "Count hydrogens on interior carbons versus the two carbons at opposite ends of the chain.",
          "Substitute n = 9 into 2n + 2 to find nonane's formula.",
        ],
      },
      {
        id: "oil-and-pollution-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "fractional-distillation-oil",
        marks: 4,
        question:
          "A fractionating column has collecting trays at **330 °C**, **250 °C**, **160 °C**, **70 °C**, and **20 °C**. Three alkanes enter at 360 °C: **propane** (b.p. −42 °C), **heptane** (b.p. 98 °C), and **pentadecane** (b.p. 271 °C). **Predict** where each alkane leaves the tower and **justify** your answers.",
        modelAnswer:
          "Hot vapours rise up the cooling gradient and condense on the first tray whose temperature is lower than their boiling point. Pentadecane (b.p. 271 °C) stays gaseous at 330 °C and condenses on the 250 °C tray. Heptane (b.p. 98 °C) stays gaseous past 330 °C, 250 °C, and 160 °C, condensing on the 70 °C tray. Propane (b.p. −42 °C) never condenses because even the coolest 20 °C level is warmer than −42 °C, so it exits the top as a gas.",
        markScheme: [
          {
            point:
              "Rising vapours condense on the first tray cooler/lower than their boiling point",
            keywords: ["first tray", "lower than", "cooler than", "below its boiling"],
          },
          {
            point: "Pentadecane condenses on the 250 °C tray",
            keywords: ["250"],
          },
          {
            point: "Heptane condenses on the 70 °C tray",
            keywords: ["70"],
          },
          {
            point:
              "Propane never condenses (even 20 °C > −42 °C) and exits the top as a gas",
            keywords: ["never condenses", "top", "exits", "gas"],
          },
        ],
        commonError:
          "Picking the tray hotter than the boiling point (e.g. placing pentadecane at 330 °C or heptane at 160 °C) — at a temperature above its boiling point, a hydrocarbon is still a vapour and keeps rising!",
        hints: [
          "State the rule for deciding whether a rising vapour stays gas or turns to liquid at a given tray.",
          "Trace each alkane upward from 360 °C through 330 °C → 250 °C → 160 °C → 70 °C → 20 °C.",
          "Check whether propane's boiling point (−42 °C) is ever reached inside the tower.",
        ],
      },
      {
        id: "oil-and-pollution-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        marks: 3,
        question:
          "**Compare** the industrial operating conditions for **catalytic cracking** and **steam cracking**, and **state** the type of chemical reaction taking place in both.",
        modelAnswer:
          "Catalytic cracking passes vaporised heavy alkanes over a hot solid catalyst (aluminium oxide or zeolite) at around 500–600 °C. In contrast, steam cracking mixes hydrocarbon vapour with steam at a much higher temperature of 800–900 °C without any catalyst. Both industrial processes are thermal decomposition reactions that use heat to break large molecules into smaller ones.",
        markScheme: [
          {
            point:
              "Catalytic cracking uses a hot solid catalyst (aluminium oxide / zeolite) at ~500–600 °C",
            keywords: ["catalyst", "zeolite", "aluminium oxide", "alumina", "500", "550", "600"],
          },
          {
            point:
              "Steam cracking mixes vapour with steam at higher temperature (~800–900 °C) with no catalyst",
            keywords: ["800", "850", "900", "without any catalyst", "no catalyst"],
          },
          {
            point: "Both processes are thermal decomposition reactions",
            keywords: ["thermal decomposition"],
          },
        ],
        commonError:
          "Writing that steam cracking also uses a solid catalyst, or confusing cracking (thermal decomposition) with combustion or physical distillation.",
        hints: [
          "Include BOTH the temperature range AND catalyst presence/absence for each method.",
          "Recall the two-word reaction type meaning 'breaking down a large molecule using heat'.",
        ],
      },
      {
        id: "oil-and-pollution-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        marks: 4,
        question:
          "One molecule of **tetradecane ({{C_{14}H_{30}}})** cracks into **one molecule of hexane ({{C_6H_{14}}})** and **TWO identical molecules of alkene X**. **Deduce** the molecular formula and name of **X**, **write** the balanced equation, and **explain** why X is unsaturated.",
        modelAnswer:
          "Conserving atoms leaves 14 − 6 = 8 carbons and 30 − 14 = 16 hydrogens shared equally across two molecules, so each molecule of X has formula C₄H₈. With four carbons and formula CₙH₂ₙ, X is named butene. Balanced equation: C₁₄H₃₀ → C₆H₁₄ + 2C₄H₈. Butene is classified as unsaturated because it contains a carbon–carbon double covalent bond (C=C).",
        markScheme: [
          {
            point: "Formula of X is C₄H₈ (8 C and 16 H split across 2 molecules)",
            keywords: ["c4h8", "c₄h₈"],
          },
          {
            point: "Name of X is butene",
            keywords: ["butene"],
          },
          {
            point: "Complete balanced equation: C₁₄H₃₀ → C₆H₁₄ + 2C₄H₈",
            keywords: ["2c4h8", "2c₄h₈"],
          },
          {
            point:
              "Unsaturated because it contains a carbon–carbon double covalent bond (C=C)",
            keywords: ["double", "c=c"],
          },
        ],
        commonError:
          "Forgetting to divide the remaining 8 carbons and 16 hydrogens by 2 and answering octene (C₈H₁₆) instead of two molecules of butene (2C₄H₈).",
        hints: [
          "Subtract C₆H₁₄ from C₁₄H₃₀ first, then remember TWO identical molecules of X are made.",
          "Name the 4-carbon alkene using the prefix 'but-' and ending '-ene'.",
          "Recall the exact covalent bond that defines unsaturation.",
        ],
      },
      {
        id: "oil-and-pollution-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        marks: 4,
        question:
          "At 25 °C, **butane ({{C_4H_{10}}})** is an easily lit gas, **octane ({{C_8H_{18}}})** is a runny liquid, and **bitumen (>{{C_{35}}})** is a sticky black residue. **Explain** how increasing carbon chain length causes the trends in **viscosity** and **flammability** across these three substances.",
        modelAnswer:
          "As molecules get longer from butane to octane to bitumen, intermolecular forces between neighbouring chains grow much stronger. Longer chains tangle together far more easily, increasing viscosity so liquid octane flows freely whereas bitumen is thick and treacly. Stronger attractions also make longer chains far less volatile and much harder to evaporate into vapour. Because hydrocarbons must vaporise to mix with air and burn, flammability decreases sharply — making bitumen very hard to ignite and smoky.",
        markScheme: [
          {
            point:
              "Longer chains have stronger intermolecular forces between neighbouring molecules",
            keywords: ["intermolecular", "attractions"],
          },
          {
            point:
              "Longer chains tangle together more easily, raising viscosity (thicker / slower to pour)",
            keywords: ["tangle", "thicker", "treacly", "slower to pour", "higher viscosity", "increasing viscosity"],
          },
          {
            point:
              "Longer chains are less volatile / harder to evaporate into vapour",
            keywords: ["volatile", "evaporat", "vapour", "vapor"],
          },
          {
            point:
              "Lower evaporation makes long chains harder to ignite / lowers flammability (smokier flames)",
            keywords: ["hard to ignite", "harder to ignite", "flammability decreases", "smoky", "smokier"],
          },
        ],
        commonError:
          "Claiming covalent bonds inside molecules get stronger or break when liquids pour or evaporate, or getting viscosity and flammability mixed up.",
        hints: [
          "Begin with how chain length changes intermolecular forces between separate molecules.",
          "Explain physically why long chains pour slowly (think of tangled spaghetti strands).",
          "Connect volatility (ease of evaporation) to how readily a hydrocarbon ignites.",
        ],
      },
      {
        id: "oil-and-pollution-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "cracking-alkenes",
        marks: 4,
        question:
          "**Explain** at the molecular level why **propene ({{C_3H_6}})** rapidly turns orange bromine water colourless whereas **propane ({{C_3H_8}})** causes no colour change, and **explain** why writing *'turns clear'* loses credit in exams.",
        modelAnswer:
          "Propene possesses a reactive, electron-rich C=C double covalent bond. During an addition reaction, one bond of the double link opens up so two bromine atoms attach across the two carbons to form a colourless dibromoalkane. In contrast, propane is fully saturated with single C–C bonds only, so every carbon already holds four bonds and bromine has nowhere to attach. Writing 'clear' loses the mark because 'clear' only means transparent — orange bromine water is already transparent before the test, so students must state colourless.",
        markScheme: [
          {
            point:
              "Propene has a reactive electron-rich C=C double covalent bond",
            keywords: ["double", "c=c", "electron-rich"],
          },
          {
            point:
              "Addition reaction: one bond opens and two bromine atoms attach across the carbons forming a colourless dibromoalkane",
            keywords: ["addition", "attach", "dibromo", "opens"],
          },
          {
            point:
              "Propane is saturated (single C–C bonds only / 4 single bonds per carbon) so bromine cannot add",
            keywords: ["saturated", "single", "nowhere to attach", "cannot add"],
          },
          {
            point:
              "'Clear' means transparent and orange bromine water is already transparent/clear (must write colourless)",
            keywords: ["transparent", "already clear", "see through"],
          },
        ],
        commonError:
          "Saying bromine breaks the carbon chain in half, or failing to explain the scientific distinction between 'clear' (transparent) and 'colourless' (absence of colour).",
        hints: [
          "Describe what happens to the C=C double bond and the two bromine atoms during an addition reaction.",
          "Explain why saturated propane cannot accept bromine atoms.",
          "Think of clear apple juice or coloured glass to explain why 'clear' does not mean 'colourless'.",
        ],
      },
      {
        id: "oil-and-pollution-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "fractional-distillation-oil",
        marks: 5,
        question:
          "A refinery processes 500 tonnes of crude oil. Fractional distillation yields **90 tonnes of petrol** (customer demand: 200 tonnes) and **210 tonnes of heavy fuel oil** (customer demand: 80 tonnes). **Quantify** the supply–demand imbalance, **explain** how the refinery resolves it without buying extra crude oil, and **explain** why distillation alone cannot supply raw materials for plastics.",
        modelAnswer:
          "The refinery faces a 110-tonne shortage of petrol (200 − 90) alongside a 130-tonne surplus of heavy fuel oil (210 − 80). To close this gap, engineers crack the surplus heavy fuel oil into shorter, high-demand petrol alkanes. Cracking simultaneously produces unsaturated alkenes such as ethene and propene, which serve as essential monomers for making polymers (plastics). Fractional distillation alone cannot supply these monomers because it is purely a physical separation that breaks no covalent bonds and creates no new molecules. Raw crude oil consists mainly of saturated alkanes, so chemical bond-breaking by cracking is essential to create C=C double bonds.",
        markScheme: [
          {
            point:
              "Quantifies 110-tonne shortage of petrol and 130-tonne surplus of heavy fuel oil",
            keywords: ["110", "130"],
          },
          {
            point:
              "Cracks surplus heavy fuel oil into shorter, high-demand petrol alkanes",
            keywords: ["crack", "shorter"],
          },
          {
            point:
              "Cracking also produces alkenes used as monomers for plastics/polymers",
            keywords: ["alkene", "monomer", "polymer", "plastic"],
          },
          {
            point:
              "Fractional distillation is purely a physical separation (no covalent bonds broken / no new molecules formed)",
            keywords: ["physical", "no new", "breaks no covalent", "not break"],
          },
          {
            point:
              "Crude oil contains mainly saturated alkanes, so chemical cracking is needed to form C=C double bonds",
            keywords: ["saturated", "chemical", "double bond", "c=c"],
          },
        ],
        commonError:
          "Stating vaguely that 'there is too little petrol' without calculating 110 tonnes and 130 tonnes, or wrongly claiming fractional distillation produces ethene.",
        hints: [
          "Subtract supply from demand for petrol AND subtract demand from supply for heavy fuel oil.",
          "Name the chemical process that turns surplus long chains into shorter petrol plus plastic monomers.",
          "Contrast physical separation (fractional distillation) against chemical bond-breaking (cracking).",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER P4 — Written Paper 4: Combustion, Air Pollution & Refinery Synthesis (10 Qs)
  // =========================================================================
  {
    id: "oil-and-pollution-p4",
    title: "Written Paper 4: Combustion, Air Pollution & Refinery Synthesis",
    questions: [
      {
        id: "oil-and-pollution-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "combustion-pollution",
        marks: 2,
        question:
          "**Write** the complete **word equation** and the **balanced symbol equation** for burning **methane ({{CH_4}})** in excess oxygen.",
        modelAnswer:
          "Word equation: methane + oxygen → carbon dioxide + water. Balanced symbol equation: CH₄ + 2O₂ → CO₂ + 2H₂O.",
        markScheme: [
          {
            point:
              "Word equation: methane + oxygen → carbon dioxide + water",
            keywords: ["carbon dioxide + water", "carbon dioxide and water"],
          },
          {
            point: "Balanced symbol equation: CH₄ + 2O₂ → CO₂ + 2H₂O",
            keywords: ["2o2", "2o₂", "2h2o", "2h₂o"],
          },
        ],
        commonError:
          "Writing an unbalanced symbol equation (CH₄ + O₂ → CO₂ + H₂O) or writing carbon monoxide instead of carbon dioxide despite excess oxygen being stated.",
        hints: [
          "Excess oxygen means complete combustion: carbon forms CO₂ and hydrogen forms H₂O.",
          "Check C, H, and O atom totals on both sides of the symbol equation.",
        ],
      },
      {
        id: "oil-and-pollution-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "combustion-pollution",
        marks: 3,
        question:
          "**Compare** the **complete combustion** and **incomplete combustion** of a hydrocarbon fuel in terms of oxygen availability, flame appearance, and thermal energy released per gram.",
        modelAnswer:
          "Complete combustion takes place with a plentiful (excess) supply of oxygen, whereas incomplete combustion happens when oxygen is limited. Complete combustion burns with a clean, hot blue flame, whereas incomplete combustion produces a cooler, smoky yellow flame. Finally, complete combustion releases maximum (more) thermal energy per gram of fuel, whereas incomplete combustion releases less energy.",
        markScheme: [
          {
            point:
              "Complete uses excess/plentiful oxygen; incomplete occurs in limited/insufficient oxygen",
            keywords: ["excess", "plentiful", "limited", "insufficient"],
          },
          {
            point:
              "Complete gives a clean blue flame; incomplete gives a smoky yellow flame",
            keywords: ["blue", "yellow", "smoky"],
          },
          {
            point:
              "Complete releases more / maximum energy per gram; incomplete releases less energy",
            keywords: ["maximum", "more", "less energy"],
          },
        ],
        commonError:
          "Describing only complete combustion without contrasting incomplete combustion, or wrongly stating that a bright yellow flame is hotter than a blue flame.",
        hints: [
          "Make three explicit side-by-side contrasts: oxygen, flame colour/soot, and energy output.",
          "Picture a Bunsen burner with the air hole open versus closed.",
        ],
      },
      {
        id: "oil-and-pollution-p4-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "cracking-alkenes",
        marks: 3,
        question:
          "**Explain** why no alkene called **'methene'** exists, and **state** the names and molecular formulas of the **first two real alkenes**.",
        modelAnswer:
          "Every alkene must contain at least one carbon–carbon double covalent bond (C=C), which is impossible with only one carbon atom because at least two carbon atoms are needed to form that bond. The smallest alkene is ethene (C₂H₄) and the second alkene is propene (C₃H₆).",
        markScheme: [
          {
            point:
              "A carbon–carbon double bond (C=C) requires at least two carbon atoms",
            keywords: ["double", "c=c", "two carbon", "at least two"],
          },
          {
            point: "First alkene: ethene, C₂H₄",
            keywords: ["ethene", "c2h4", "c₂h₄"],
          },
          {
            point: "Second alkene: propene, C₃H₆",
            keywords: ["propene", "c3h6", "c₃h₆"],
          },
        ],
        commonError:
          "Writing 'ethane (C₂H₆)' and 'propane (C₃H₈)' — confusing alkane '-ane' names/formulas with alkene '-ene' names/formulas.",
        hints: [
          "Focus on the specific covalent bond every alkene must contain.",
          "Use the alkene formula CₙH₂ₙ starting at n = 2 and n = 3.",
        ],
      },
      {
        id: "oil-and-pollution-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "combustion-pollution",
        marks: 3,
        question:
          "**Show** step-by-step how to balance the complete combustion of **butane ({{C_4H_{10}}})** using the **C → H → O** order to obtain the smallest whole-number coefficients.",
        modelAnswer:
          "Start with one butane molecule: balancing carbon gives 4CO₂ and balancing hydrogen gives 5H₂O, which totals 4(2) + 5(1) = 13 oxygen atoms (requiring 6.5 O₂ molecules). To remove the half-molecule and obtain whole numbers, double every coefficient across the equation. The final balanced equation is 2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O.",
        markScheme: [
          {
            point:
              "Balances C and H first for 1 C₄H₁₀ (4CO₂ and 5H₂O), giving 13 O atoms / 6.5 O₂",
            keywords: ["4co2", "4co₂", "5h2o", "5h₂o", "6.5", "13 oxygen"],
          },
          {
            point:
              "Doubles all coefficients to eliminate the half-molecule (6.5 O₂ → 13 O₂)",
            keywords: ["double", "whole number", "13o2", "13o₂"],
          },
          {
            point:
              "Final balanced equation: 2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O",
            keywords: ["8co2", "8co₂", "10h2o", "10h₂o"],
          },
        ],
        commonError:
          "Leaving 6.5 O₂ in the final equation, or doubling ONLY O₂ without also doubling C₄H₁₀, CO₂, and H₂O.",
        hints: [
          "Balance 4 C → 4CO₂ and 10 H → 5H₂O first, then sum all oxygen atoms on the right.",
          "When oxygen atoms add to an odd number (13), double EVERY term in the equation.",
        ],
      },
      {
        id: "oil-and-pollution-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "combustion-pollution",
        marks: 4,
        question:
          "Older diesel vans operating in busy city streets release tiny solid **carbon particulates (soot)**. **Explain** how soot forms inside engines, **describe** one environmental effect and one human health effect, and **name** the exhaust device fitted to trap it.",
        modelAnswer:
          "Soot forms during incomplete combustion when heavy diesel fuel burns in an insufficient (limited) supply of oxygen, leaving unburnt solid carbon particles. In the atmosphere, airborne soot absorbs and scatters incoming sunlight to cause global dimming (and blackens buildings). When inhaled, fine particles lodge deep inside human lungs, triggering asthma and respiratory disease. Modern diesel exhausts are fitted with a particulate filter to trap soot before it escapes into the air.",
        markScheme: [
          {
            point:
              "Forms from incomplete combustion of diesel in limited/insufficient oxygen (unburnt carbon)",
            keywords: ["incomplete", "limited", "insufficient", "unburnt"],
          },
          {
            point:
              "Environmental effect: stops some sunlight reaching the ground (global dimming), or blackens buildings",
            keywords: ["global dimming","sunlight","reflect","scatter","blacken","buildings"],
          },
          {
            point:
              "Health effect: enters lungs triggering asthma or respiratory/cardiovascular disease",
            keywords: ["asthma", "respiratory", "lungs"],
          },
          {
            point: "Diesel particulate filter traps the soot particles",
            keywords: ["particulate filter"],
          },
        ],
        commonError:
          "Naming 'catalytic converter' instead of 'particulate filter' for trapping solid soot, or blaming soot for acid rain instead of global dimming and lung disease.",
        hints: [
          "State the exact type of combustion and oxygen condition that leaves unburnt carbon.",
          "Keep environmental damage (less sunlight reaching the ground) separate from human lung damage.",
          "Recall the exhaust filter designed specifically for diesel soot particulates.",
        ],
      },
      {
        id: "oil-and-pollution-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "cracking-alkenes",
        marks: 4,
        question:
          "A class demonstrates cracking by heating **liquid paraffin** beside **broken porcelain pot** and collecting the product gas over water. **State** the purpose of the hot porcelain pot, **describe** the essential safety action when ending heating, **explain** why it prevents glass shattering, and **state** the observation when the collected gas is shaken with orange bromine water.",
        modelAnswer:
          "The heated broken porcelain (porous pot) acts as a solid catalyst that speeds up thermal decomposition of the paraffin vapour. Before switching off the Bunsen burner, you must lift the delivery tube completely out of the water trough. If heated glass cools while the tube stays submerged, trapped gas contracts and pressure drops, causing cold water to suck back into the red-hot boiling tube and crack it. Because the product mixture contains unsaturated alkenes, shaking it with orange bromine water rapidly turns the solution colourless.",
        markScheme: [
          {
            point:
              "Hot porcelain acts as a solid catalyst speeding up cracking / thermal decomposition",
            keywords: ["catalyst", "speed up", "speeds up"],
          },
          {
            point:
              "Remove/lift the delivery tube from the water trough BEFORE turning off the Bunsen burner",
            keywords: ["before", "lift", "remove", "delivery tube"],
          },
          {
            point:
              "Cooling causes gas inside to contract / pressure to drop, so cold water sucks back onto hot glass",
            keywords: ["suck back", "suck-back", "contracts", "pressure"],
          },
          {
            point:
              "Contains alkenes so orange bromine water turns colourless / decolourises",
            keywords: ["colourless", "colorless", "decolouris", "decoloris"],
          },
        ],
        commonError:
          "Writing 'turn off the Bunsen burner first and wait for it to cool' (which causes dangerous suck-back!) or writing 'turns clear' instead of 'colourless'.",
        hints: [
          "Connect broken porcelain pot to industrial catalytic cracking.",
          "Trace what happens to trapped gas pressure when a hot tube starts cooling.",
          "Remember the golden colour word for alkenes + orange bromine water.",
        ],
      },
      {
        id: "oil-and-pollution-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "hydrocarbons-alkanes",
        marks: 4,
        question:
          "An unknown saturated alkane **H** has a relative molecular mass ({{M_r}}) of **100** (using {{A_r(C) = 12}} and {{A_r(H) = 1}}). **Calculate** the number of carbon atoms in **H**, **write** its molecular formula, **predict** its state at 25 °C (comparing with pentane, b.p. 36 °C), and **identify** its crude oil fraction.",
        modelAnswer:
          "Using the alkane formula CₙH₂ₙ₊₂, express Mr as 12n + (2n + 2) = 14n + 2 = 100. Subtracting 2 gives 14n = 98, so n = 98 / 14 = 7 carbon atoms. Substituting n = 7 yields the molecular formula C₇H₁₆ (heptane). Because heptane has a longer chain and stronger intermolecular forces than pentane (C₅H₁₂, already liquid with b.p. 36 °C), its boiling point is well above 36 °C, making H a liquid at 25 °C. With 7 carbons (within C₅–C₁₀), H belongs to the petrol (gasoline) fraction.",
        markScheme: [
          {
            point:
              "Solves 14n + 2 = 100 → 14n = 98 → n = 7 carbon atoms",
            keywords: ["14n", "98", "7"],
          },
          {
            point: "Molecular formula is C₇H₁₆ (heptane)",
            keywords: ["c7h16", "c₇h₁₆", "heptane"],
          },
          {
            point:
              "Liquid at 25 °C because a longer chain than pentane has a higher boiling point (above 36 °C)",
            keywords: ["liquid", "higher boiling", "above 36"],
          },
          {
            point: "Belongs to the petrol (gasoline) fraction (C₅–C₁₀)",
            keywords: ["petrol", "gasoline"],
          },
        ],
        commonError:
          "Dividing 100 by 12 directly (forgetting the mass of the hydrogen atoms) or writing 14n = 100 (using the alkene formula instead of the alkane formula 14n + 2 = 100).",
        hints: [
          "Write Mr for CₙH₂ₙ₊₂ algebraically: 12n + 2n + 2 = 14n + 2.",
          "Solve 14n + 2 = 100 to get n, then check 7 × 12 + 16 × 1 = 100.",
          "Use the chain-length table (petrol = C₅–C₁₀) and compare chain length against pentane (n = 5).",
        ],
      },
      {
        id: "oil-and-pollution-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "combustion-pollution",
        marks: 4,
        question:
          "A newspaper article claims: *'Removing all sulfur impurities from petrol will stop petrol cars from causing acid rain, and ensuring complete combustion will solve global warming.'* **Evaluate** both parts of this claim with clear scientific corrections.",
        modelAnswer:
          "The first claim is only partially right: desulfurising petrol eliminates sulfur dioxide (SO₂) formed from fuel impurities, which helps cut acid rain. However, it will NOT stop acid rain completely because extreme spark-ignition temperatures inside engines still force atmospheric N₂ and O₂ from air to react into nitrogen oxides (NOₓ), which also dissolve in clouds to form acid rain. The second claim is wrong: complete combustion avoids toxic CO and soot, but converts every carbon atom in petrol into carbon dioxide (CO₂). Because CO₂ is a greenhouse gas that absorbs outgoing infrared heat radiation, complete combustion still drives global warming.",
        markScheme: [
          {
            point:
              "Removing sulfur stops SO₂ forming from fuel impurities (partially reduces acid rain)",
            keywords: ["so2", "so₂", "sulfur dioxide", "desulfuris"],
          },
          {
            point:
              "Hot engines still react atmospheric N₂ and O₂ from air to form nitrogen oxides (NOₓ), which also cause acid rain",
            keywords: ["nitrogen oxides", "nox", "noₓ", "air"],
          },
          {
            point:
              "Complete combustion still produces carbon dioxide (CO₂) from the hydrocarbon fuel",
            keywords: ["carbon dioxide", "co2", "co₂"],
          },
          {
            point:
              "CO₂ is a greenhouse gas that traps/absorbs outgoing infrared radiation, continuing global warming",
            keywords: ["greenhouse", "infrared", "absorbs", "traps"],
          },
        ],
        commonError:
          "Agreeing completely with either half of the newspaper claim, or mistakenly writing that NOₓ comes from nitrogen impurities inside petrol rather than from the air.",
        hints: [
          "Split your evaluation cleanly into Part 1 (acid rain: SO₂ vs NOₓ) and Part 2 (global warming: products of complete combustion).",
          "State explicitly where NOₓ comes from even in 100% sulfur-free petrol.",
          "Name the carbon-containing product of complete combustion and its atmospheric effect.",
        ],
      },
      {
        id: "oil-and-pollution-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "combustion-pollution",
        marks: 5,
        question:
          "Under **IMO 2020** clean-air shipping rules, the allowed sulfur content in heavy marine fuel oil fell from **3.5%** to **0.5%** by mass. A container ship burns **400 tonnes** of fuel oil on a long voyage. **Calculate** the mass of sulfur prevented from burning per voyage, **write** the balanced equation for sulfur burning in oxygen, **explain** how this rule protects coastal ecosystems and buildings, and **suggest** one cleaner long-term propulsion alternative from the topic.",
        modelAnswer:
          "The sulfur percentage falls by 3.5% − 0.5% = 3.0%, so the mass of sulfur saved is 3.0% × 400 = 12 tonnes per voyage (dropping from 14 tonnes down to 2 tonnes). When sulfur burns in oxygen it forms sulfur dioxide: S + O₂ → SO₂. Cutting SO₂ dramatically reduces acid rain formed when SO₂ dissolves in clouds and rainwater. Lowering acid rain protects marine and freshwater fish/aquatic life and reduces corrosion of limestone buildings and metal bridges near ports. A cleaner long-term alternative is hydrogen fuel cells (which emit only water) or renewable-powered electric propulsion.",
        markScheme: [
          {
            point:
              "Calculates 3.0% reduction × 400 tonnes = 12 tonnes of sulfur saved",
            keywords: ["12"],
          },
          {
            point: "Balanced symbol equation: S + O₂ → SO₂",
            keywords: ["s + o2", "s + o₂", "so2", "so₂"],
          },
          {
            point:
              "Reduces SO₂ dissolving in rainwater to form acid rain",
            keywords: ["acid rain", "rainwater"],
          },
          {
            point:
              "Protects fish/aquatic life and reduces corrosion of limestone buildings and metal bridges",
            keywords: ["fish", "aquatic", "limestone", "corrod", "bridges"],
          },
          {
            point:
              "Cleaner long-term alternative: hydrogen fuel cells (producing only water) or renewable electric power",
            keywords: ["hydrogen fuel cell", "only water", "electric", "renewable", "solar", "wind"],
          },
        ],
        commonError:
          "Giving 14 tonnes (the old sulfur mass at 3.5%) or 3% (forgetting to multiply by 400 tonnes) instead of subtracting to get 12 tonnes saved.",
        hints: [
          "Find the percentage-point decrease (3.5% − 0.5%) and take that percentage of 400 tonnes.",
          "Write the simple combination equation for sulfur reacting with O₂.",
          "Link reduced acid rain to both living organisms and stone/metal port infrastructure, then name a zero-carbon clean energy alternative.",
        ],
      },
      {
        id: "oil-and-pollution-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "fractional-distillation-oil",
        marks: 6,
        question:
          "A student writes an explanation of an industrial crude oil tower: *'Crude oil is a pure alkane compound. Heating it in the furnace breaks its covalent bonds to manufacture petrol, diesel, and road bitumen. Inside the tower, the bottom is coldest so bitumen freezes out first while petrol rises to the hottest top.'* **Identify** THREE distinct scientific errors in this paragraph and **write** the accurate scientific explanation correcting each one.",
        modelAnswer:
          "Error 1: Crude oil is NOT a pure single compound; it is a finite mixture of hundreds of different hydrocarbons with varying chain lengths. Error 2: Heating in the furnace and separating in the tower does NOT break covalent bonds or create new molecules — fractional distillation is purely a physical separation that overcomes weak intermolecular forces between existing molecules. Breaking strong covalent C–C bonds to manufacture shorter alkanes and alkenes requires a separate chemical thermal decomposition process called cracking (at ~550 °C with a catalyst or ~850 °C with steam). Error 3: The temperature gradient is upside down — the column is hottest at the bottom (~350 °C) and progressively cooler towards the top (~25 °C). Heavy bitumen stays at the bottom as a thick liquid residue because its boiling point exceeds 350 °C (not because it freezes). Shorter petrol vapours rise up the cooling tower and condense higher up when the tray temperature drops below their lower boiling points.",
        markScheme: [
          {
            point:
              "Error 1 corrected: crude oil is a mixture of many different hydrocarbons (not a pure compound)",
            keywords: ["mixture", "many different", "hundreds"],
          },
          {
            point:
              "Error 2 corrected: fractional distillation is a physical separation overcoming intermolecular forces (covalent bonds do not break)",
            keywords: ["physical", "intermolecular"],
          },
          {
            point:
              "Distinguishes cracking as the chemical thermal decomposition process that breaks covalent bonds",
            keywords: ["cracking", "thermal decomposition"],
          },
          {
            point:
              "Error 3 corrected: column is hottest at the bottom (~350 °C) and coolest at the top (~25 °C)",
            keywords: ["hottest at the bottom", "hot at the bottom", "coolest at the top", "cooler towards the top"],
          },
          {
            point:
              "Bitumen stays a thick liquid residue at the base because its boiling point is above 350 °C (does not freeze)",
            keywords: ["residue", "350", "exceeds 350", "above 350"],
          },
          {
            point:
              "Shorter petrol vapours rise upward and condense higher up where trays drop below their lower boiling points",
            keywords: ["condense", "lower boiling"],
          },
        ],
        commonError:
          "Spotting the three errors briefly without providing the positive scientific mechanism for each (e.g. forgetting to mention intermolecular forces, cracking, or why bitumen stays liquid at 350 °C).",
        hints: [
          "Audit all three sentences one by one: (1) pure compound vs mixture, (2) bond-breaking vs physical separation, (3) column temperature gradient.",
          "Name the specific forces overcome during distillation AND the separate chemical process that breaks covalent bonds.",
          "Explain why bitumen collects at the hot base AND why petrol condenses much higher up.",
        ],
      },
    ],
  },
];
