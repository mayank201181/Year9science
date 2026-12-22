import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Atomic Structure, Mendeleev & Alkali Metals (10 Written Qs)
  // =========================================================================
  {
    id: "periodic-table-p3",
    title: "Written Paper 3 — Atomic Structure, Mendeleev & Alkali Metals",
    questions: [
      {
        id: "periodic-table-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "atomic-structure-shells",
        question:
          "Compare the location, relative mass, and relative charge of a proton and an electron inside a neutral atom, and explain why the atom has no overall electrical charge. [3 marks]",
        marks: 3,
        hints: [
          "Give the location, relative mass, and charge of a proton first.",
          "Contrast those three properties for an electron.",
          "State how proton and electron counts relate in an uncombined neutral atom.",
        ],
        modelAnswer:
          "A proton sits inside the central nucleus with a relative mass of 1 and a relative charge of +1. An electron orbits in shells around the nucleus with negligible relative mass (approximately 1/1836) and a relative charge of −1. A neutral atom contains equal numbers of positive protons and negative electrons, so their opposite charges cancel out to zero.",
        markScheme: [
          {
            point: "Proton is in the nucleus with relative mass 1 and charge +1",
            keywords: ["nucleus", "+1", "mass of 1", "mass 1"],
          },
          {
            point: "Electron orbits in shells with negligible mass (~1/1836) and charge −1",
            keywords: ["shells", "negligible", "1/1836", "-1"],
          },
          {
            point: "Equal numbers of protons and electrons so charges cancel out to zero",
            keywords: ["equal numbers", "cancel", "zero"],
          },
        ],
        commonError:
          "Writing that electrons have a relative mass of 1 (same as protons/neutrons) or forgetting to state that equal numbers of protons and electrons cancel the charges.",
      },
      {
        id: "periodic-table-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question:
          "A neutral atom of oxygen has atomic number 8 and mass number 16. Determine its numbers of protons, neutrons, and electrons, write its electronic configuration, and explain how this fixes its Period and Group on the Periodic Table. [4 marks]",
        marks: 4,
        hints: [
          "Find protons and electrons from the atomic number, and neutrons from mass number minus atomic number.",
          "Fill 8 electrons from the inside out using the 2, 8, 8, 2 shell capacities.",
          "Link occupied shell count to Period and outer-shell electrons to Group.",
        ],
        modelAnswer:
          "Oxygen contains 8 protons, 8 electrons, and 8 neutrons (16 − 8 = 8). Arranging 8 electrons from the innermost shell outwards gives the electronic configuration 2,6 (2 in shell 1 and 6 in shell 2). Because 2 electron shells are occupied, oxygen belongs in Period 2. Because there are 6 electrons in its outermost shell, oxygen belongs in Group 6.",
        markScheme: [
          {
            point: "Correct subatomic counts: 8 protons, 8 neutrons, and 8 electrons",
            keywords: ["8 protons", "8 neutrons", "8 electrons"],
          },
          {
            point: "Electronic configuration written accurately as 2,6",
            keywords: ["2,6", "2.6", "2, 6"],
          },
          {
            point: "2 occupied shells places oxygen in Period 2",
            keywords: ["period 2", "2 electron shells", "two shells"],
          },
          {
            point: "6 outer-shell electrons places oxygen in Group 6",
            keywords: ["group 6", "6 electrons in its outermost", "6 outer"],
          },
        ],
        commonError:
          "Swapping Period and Group (writing Period 6, Group 2 instead of Period 2, Group 6) or writing 2,8,6 for oxygen (which is sulfur, Z = 16).",
      },
      {
        id: "periodic-table-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question:
          "A student claims that helium (configuration 2) belongs in Group 2 above magnesium, and writes potassium's configuration (Z = 19) as 2,8,9. Identify and correct BOTH mistakes using electron-shell rules. [3 marks]",
        marks: 3,
        hints: [
          "Check the maximum capacity of the very first electron shell for helium.",
          "Recall the Year 9/GCSE shell-filling capacity pattern up to calcium (2, 8, 8, 2).",
          "Write the correct shell arrangement and group/period for potassium.",
        ],
        modelAnswer:
          "Helium's 2 electrons completely fill its first electron shell, making helium chemically unreactive (inert) so it sits in Group 0 with the noble gases rather than Group 2. For elements up to calcium (Z = 20), the third shell holds 8 electrons before the fourth shell begins filling. Therefore potassium's true electronic configuration is 2,8,8,1 (Group 1, Period 4), not 2,8,9.",
        markScheme: [
          {
            point: "Helium's 1st shell is completely full (2 electrons), so it is inert and belongs in Group 0",
            keywords: ["group 0", "completely fill", "full first", "inert"],
          },
          {
            point: "The 3rd shell fills to 8 electrons before the 4th shell starts filling",
            keywords: ["third shell holds 8", "3rd shell", "fourth shell", "4th shell"],
          },
          {
            point: "Potassium's correct electronic configuration is 2,8,8,1",
            keywords: ["2,8,8,1", "2.8.8.1", "2, 8, 8, 1"],
          },
        ],
        commonError:
          "Saying helium is in Group 0 only 'because it is a gas' without explaining that its first electron shell is completely full.",
      },
      {
        id: "periodic-table-p3-q04",
        kind: "written",
        difficulty: "challenge",
        guideRef: "atomic-structure-shells",
        question:
          "Naturally occurring chlorine contains 75% chlorine-35 and 25% chlorine-37. Show the full calculation proving why chlorine's relative atomic mass is 35.5, and explain why both isotopes undergo identical chemical reactions with sodium. [3 marks]",
        marks: 3,
        hints: [
          "Write out the weighted average formula: ((%₁ × mass₁) + (%₂ × mass₂)) ÷ 100.",
          "Show the exact numerator sum before dividing by 100.",
          "Link identical chemical reactions to the subatomic particles involved in bonding.",
        ],
        modelAnswer:
          "Using the weighted average formula: Aᵣ = ((75 × 35) + (25 × 37)) ÷ 100 = (2625 + 925) ÷ 100 = 3550 ÷ 100 = 35.5. Both isotopes react identically with sodium because both have 17 protons and 17 electrons arranged in the exact same electronic configuration (2,8,7), and chemical reactions depend only on outer-shell electrons.",
        markScheme: [
          {
            point: "Correct weighted-average setup: ((75 × 35) + (25 × 37)) ÷ 100",
            keywords: ["75", "2625", "925"],
          },
          {
            point: "Accurate arithmetic leading to 3550 ÷ 100 = 35.5",
            keywords: ["3550", "35.5"],
          },
          {
            point: "Both isotopes have the same electronic configuration (2,8,7 / same outer electrons), which determines chemical properties",
            keywords: ["2,8,7", "same electronic configuration", "outer-shell electrons", "same electron"],
          },
        ],
        commonError:
          "Calculating the unweighted midpoint (35 + 37) ÷ 2 = 36, or writing that both isotopes react identically 'because they have the same mass or same neutrons'.",
      },
      {
        id: "periodic-table-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "mendeleev-layout",
        question:
          "Explain why John Newlands' early Periodic Table was mocked by other chemists, and explain how the discoveries of gallium (1875) and germanium (1886) convinced scientists to accept Mendeleev's 1869 table. [3 marks]",
        marks: 3,
        hints: [
          "Describe what happened when Newlands lined elements up strictly by atomic mass without leaving spaces.",
          "State what Mendeleev predicted for the empty boxes under aluminium and silicon.",
          "Explain what chemists observed when gallium and germanium were finally isolated.",
        ],
        modelAnswer:
          "Newlands arranged elements strictly by atomic mass without leaving any gaps, which forced dissimilar elements such as metals and non-metals to clash inside the same column. Mendeleev boldly left empty gaps for undiscovered elements (such as eka-aluminium and eka-silicon) and used neighbouring trends to predict their atomic masses, densities, and chemical formulae. When gallium and germanium were later discovered, their real properties matched Mendeleev's predictions remarkably closely, proving his table was genuinely predictive.",
        markScheme: [
          {
            point: "Newlands left no gaps when ordering by mass, causing metals and non-metals to clash in the same column",
            keywords: ["without leaving", "no gaps", "clash", "metals and non-metals"],
          },
          {
            point: "Mendeleev left empty gaps and predicted properties of undiscovered elements",
            keywords: ["empty gaps", "undiscovered", "predict"],
          },
          {
            point: "Gallium and germanium matched Mendeleev's predicted properties closely",
            keywords: ["matched", "predictions", "predictive"],
          },
        ],
        commonError:
          "Claiming Mendeleev arranged his 1869 table by atomic (proton) number — protons were not discovered until decades later!",
      },
      {
        id: "periodic-table-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "mendeleev-layout",
        question:
          "You are handed two unlabelled solid elements, Sample X and Sample Y. Describe ONE physical laboratory test and ONE chemical laboratory test you could carry out to distinguish which sample is a metal and which is a non-metal, giving the expected results for each. [4 marks]",
        marks: 4,
        hints: [
          "For a physical test, consider electrical conductivity in a simple circuit or testing malleability vs brittleness with a hammer.",
          "State clearly what a typical metal does versus what a typical non-metal does in your physical test.",
          "For a chemical test, burn each sample in oxygen, dissolve the oxide in water, and check pH with universal indicator.",
        ],
        modelAnswer:
          "Physical test: connect each solid into a simple electrical circuit with a battery and bulb (or tap gently with a hammer). A metal conducts electricity to light the bulb (and is malleable, bending into shape), whereas a typical non-metal is an electrical insulator (except graphite) and is brittle so it shatters. Chemical test: burn each element in oxygen, shake the resulting oxide with water, and add universal indicator. A soluble metal oxide produces a basic/alkaline solution with pH above 7 (turning indicator blue/purple), whereas a non-metal oxide produces an acidic solution with pH below 7 (turning indicator red/orange/yellow).",
        markScheme: [
          {
            point: "Valid physical test described (electrical conductivity circuit OR hammering for malleability/brittleness)",
            keywords: ["circuit", "conductivity", "hammer", "bulb"],
          },
          {
            point: "Contrasting physical outcome: metal conducts/is malleable vs non-metal insulates/is brittle and shatters",
            keywords: ["conducts", "malleable", "insulator", "brittle", "shatters"],
          },
          {
            point: "Valid chemical test: burn each element in oxygen, dissolve the oxide in water, and test pH/universal indicator",
            keywords: ["burn", "oxide", "universal indicator", "ph"],
          },
          {
            point: "Contrasting chemical outcome: metal oxide is basic/alkaline (pH > 7) vs non-metal oxide is acidic (pH < 7)",
            keywords: ["alkaline", "basic", "acidic", "above 7", "below 7"],
          },
        ],
        commonError:
          "Forgetting to burn the element in oxygen to form its oxide before testing with water and universal indicator, or only giving the result for a metal without contrasting the non-metal.",
      },
      {
        id: "periodic-table-p3-q07",
        kind: "written",
        difficulty: "challenge",
        guideRef: "mendeleev-layout",
        question:
          "Graphite (carbon) and mercury are famous exceptions when classifying elements. State whether each is a metal or non-metal, explain how each breaks the usual pattern, and explain using outer-shell electrons why metals form positive ions while non-metals form negative ions. [3 marks]",
        marks: 3,
        hints: [
          "Identify graphite's classification and the unusual physical property it shows.",
          "Identify mercury's classification and its room-temperature state.",
          "Compare outer-shell electron counts on the left (1–3) versus top right (5–7) of the Periodic Table.",
        ],
        modelAnswer:
          "Graphite is a non-metal that unusually conducts electricity well (and has a very high melting point). Mercury is a metal that is unusually a liquid at standard room temperature (20 °C). Metals sit on the left with only 1 to 3 outer electrons, so losing electrons requires less energy and produces positive cations; non-metals sit on the top right with 5 to 7 outer electrons, so gaining electrons to fill their outer shell produces negative ions.",
        markScheme: [
          {
            point: "Graphite is a non-metal that conducts electricity well (exception to non-metal insulators)",
            keywords: ["non-metal", "conducts electricity", "delocalised"],
          },
          {
            point: "Mercury is a metal that is a liquid at room temperature",
            keywords: ["metal", "liquid at", "room temperature"],
          },
          {
            point: "Metals lose 1–3 outer electrons to form positive ions; non-metals gain electrons (with 5–7 outer electrons) to form negative ions",
            keywords: ["lose", "positive", "gain", "negative"],
          },
        ],
        commonError:
          "Confusing mercury (liquid metal) with bromine (liquid non-metal), or claiming metals gain protons to become positively charged.",
      },
      {
        id: "periodic-table-p3-q08",
        kind: "written",
        difficulty: "warmup",
        guideRef: "group1-alkali-metals",
        question:
          "Describe THREE practical observations or storage procedures seen when a teacher removes a block of sodium from its bottle and slices it on a lab tile, explaining the reason behind each one. [3 marks]",
        marks: 3,
        hints: [
          "State what liquid sodium is kept submerged inside and which two substances in air it blocks.",
          "Describe how easily the knife cuts the metal and what the fresh cut looks like.",
          "Describe what happens to that shiny surface within seconds and name the gas in air responsible.",
        ],
        modelAnswer:
          "Sodium is stored submerged under paraffin oil to prevent oxygen and moisture (water vapour) in air from reacting with its reactive surface. Sodium is unusually soft for a metal, so a knife cuts through it easily to expose a shiny silvery interior. Within seconds the shiny face tarnishes to a dull grey coat because sodium reacts rapidly with oxygen in air to form sodium oxide.",
        markScheme: [
          {
            point: "Stored under oil to keep air/oxygen and moisture/water away from the surface",
            keywords: ["oil", "moisture", "water vapour", "keep air"],
          },
          {
            point: "Soft, so a knife cuts it easily / the freshly cut surface is shiny and silvery",
            keywords: ["soft", "shiny", "silvery", "knife"],
          },
          {
            point: "Quickly tarnishes dull grey as it reacts with oxygen in air to form sodium oxide",
            keywords: ["tarnishes", "dull grey", "sodium oxide", "oxygen"],
          },
        ],
        commonError:
          "Saying oil is used 'to keep sodium cool' or 'to stop it melting', rather than keeping reactive oxygen and moisture away.",
      },
      {
        id: "periodic-table-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question:
          "Compare the observations when equal small pieces of lithium, sodium, and potassium are dropped separately onto cold water containing universal indicator, and write the balanced symbol equation for sodium reacting with water. [4 marks]",
        marks: 4,
        hints: [
          "Mention two things ALL three metals do on water (floating/fizzing and the indicator colour change).",
          "Contrast lithium's gentle motion with sodium melting into a silvery ball.",
          "State potassium's signature flame colour and write the balanced 2 : 2 : 2 : 1 equation for sodium.",
        ],
        modelAnswer:
          "All three alkali metals float on the surface, fizz as hydrogen gas is evolved, and turn universal indicator purple/blue because alkaline metal hydroxide forms. Lithium stays solid, moves slowly, and fizzes steadily, whereas sodium melts into a silvery ball, whizzes rapidly, and fizzes vigorously. Potassium reacts most violently, melting instantly and igniting with a lilac flame. Balanced symbol equation: 2Na + 2H₂O → 2NaOH + H₂.",
        markScheme: [
          {
            point: "What all three do, any two of: float / fizz or bubble (hydrogen) / turn universal indicator purple or blue (alkaline hydroxide)",
            keywords: ["float", "purple", "blue", "hydroxide"],
          },
          {
            point: "Sodium is more vigorous than lithium: sodium melts into a silvery ball or whizzes about, while lithium stays solid or moves and fizzes steadily",
            keywords: ["silvery ball", "melts", "steadily", "whizzes"],
          },
          {
            point: "Potassium reacts violently and ignites with a lilac flame",
            keywords: ["lilac", "ignites", "violently"],
          },
          {
            point: "Balanced symbol equation: 2Na + 2H₂O → 2NaOH + H₂",
            keywords: ["2na + 2h₂o", "2na + 2h2o", "2naoh + h₂", "2naoh + h2"],
          },
        ],
        commonError:
          "Writing Na + H₂O → NaO + H₂ (writing an oxide instead of hydroxide) or writing monatomic H instead of diatomic H₂.",
      },
      {
        id: "periodic-table-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "group1-alkali-metals",
        question:
          "Suppose 2.3 g of sodium reacts with 100.0 g of cold water in an open beaker on a digital balance. After fizzing finishes, the balance reads 102.2 g. Explain why the reading fell despite conservation of mass, calculate the mass of gas lost, and explain why sodium melts on water whereas lithium (m.p. 181 °C) remains solid. [4 marks]",
        marks: 4,
        hints: [
          "Sum the initial reactant masses (2.3 + 100.0) and subtract 102.2 g.",
          "Explain where the 'missing' mass went in an open beaker so conservation of mass still holds.",
          "Compare BOTH the melting points (98 °C vs 181 °C) AND the rate of heat release for Na versus Li.",
        ],
        modelAnswer:
          "No atoms were destroyed: the balance reading dropped because hydrogen gas (H₂) escaped into the surrounding air from the open beaker, so total mass of all products still equals the starting mass. Total reactants weighed 2.3 + 100.0 = 102.3 g, meaning 102.3 − 102.2 = 0.1 g of hydrogen gas escaped. Sodium melts into a sphere because it has a much lower melting point (98 °C) than lithium (181 °C). In addition, sodium is more reactive and releases exothermic heat energy much faster, easily exceeding 98 °C.",
        markScheme: [
          {
            point: "Hydrogen gas escaped from the open beaker into the air (mass is still conserved overall)",
            keywords: ["hydrogen", "escaped", "air", "conserved"],
          },
          {
            point: "Mass of gas lost calculated correctly: 102.3 − 102.2 = 0.1 g",
            keywords: ["0.1 g", "0.1g", "0.1"],
          },
          {
            point: "Sodium has a much lower melting point (98 °C) than lithium (181 °C)",
            keywords: ["98", "lower melting point"],
          },
          {
            point: "Sodium is more reactive and releases exothermic heat faster to melt the metal",
            keywords: ["exothermic", "more heat", "heat energy", "faster", "more reactive"],
          },
        ],
        commonError:
          "Saying mass 'disappeared' or atoms were destroyed, or mentioning only sodium's lower melting point without also mentioning that sodium releases heat faster.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: Group Trends, Displacements & Noble Gases (10 Written Qs)
  // =========================================================================
  {
    id: "periodic-table-p4",
    title: "Written Paper 4 — Group Trends, Displacements & Noble Gases",
    questions: [
      {
        id: "periodic-table-p4-q01",
        kind: "written",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question:
          "Rubidium (Rb) sits directly below potassium (m.p. 63 °C) and above caesium (m.p. 29 °C) in Group 1. Predict (a) a reasonable melting point for rubidium, (b) how its reaction with water compares to potassium, (c) the word equation for rubidium with water, and (d) the atomic-structure reason for its reactivity. [4 marks]",
        marks: 4,
        hints: [
          "Check which way melting point trends down Group 1 and interpolate between 63 °C and 29 °C.",
          "Use the general word equation: alkali metal + water → metal hydroxide + hydrogen.",
          "Explain reactivity using electron shells, distance, shielding, electrostatic attraction, and losing 1 electron.",
        ],
        modelAnswer:
          "(a) Because melting points decrease down Group 1, rubidium melts between 29 °C and 63 °C — around 39 °C. (b) It reacts even more violently and explosively with cold water than potassium. (c) Word equation: rubidium + water → rubidium hydroxide + hydrogen. (d) Rubidium has 5 electron shells (more shells than potassium), placing its single outer electron further from the positive nucleus with greater shielding, so weaker electrostatic attraction allows that outer electron to be lost even more easily.",
        markScheme: [
          {
            point: "Predicted melting point between 29 °C and 63 °C (around 39 °C) because m.p. decreases down Group 1",
            keywords: ["39", "between 29", "below 63", "decreases"],
          },
          {
            point: "Reacts more violently / explosively than potassium",
            keywords: ["more violently", "explosive", "more vigorously"],
          },
          {
            point: "Correct word equation: rubidium + water → rubidium hydroxide + hydrogen",
            keywords: ["rubidium hydroxide", "hydrogen"],
          },
          {
            point: "More shells / larger atom / greater shielding → weaker electrostatic attraction → outer electron lost more easily",
            keywords: ["more shells", "5 electron shells", "shielding", "weaker", "lost"],
          },
        ],
        commonError:
          "Predicting a melting point ABOVE 63 °C by confusing Group 1's falling melting points with Group 7's rising melting points.",
      },
      {
        id: "periodic-table-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question:
          "Heated potassium reacts vigorously in a gas jar of pale green chlorine to form a white solid salt. Name this salt, write the balanced symbol equation, and describe the electron transfer between potassium (2,8,8,1) and chlorine (2,8,7) atoms. [3 marks]",
        marks: 3,
        hints: [
          "Metal + chlorine produces a metal chloride.",
          "Remember chlorine gas is diatomic (Cl₂) when balancing the equation.",
          "Trace the single outer electron moving from potassium to chlorine to give both full shells.",
        ],
        modelAnswer:
          "The white ionic solid formed is potassium chloride. The balanced symbol equation is 2K + Cl₂ → 2KCl. During the reaction, each potassium atom loses its 1 outer electron to become a K⁺ ion (2,8,8), and each chlorine atom gains 1 electron to become a Cl⁻ chloride ion (2,8,8).",
        markScheme: [
          {
            point: "Product correctly named as potassium chloride",
            keywords: ["potassium chloride"],
          },
          {
            point: "Balanced symbol equation: 2K + Cl₂ → 2KCl",
            keywords: ["2k + cl₂", "2k + cl2", "2kcl"],
          },
          {
            point: "Each K atom loses 1 outer electron (forming K⁺) and each Cl atom gains 1 electron (forming Cl⁻)",
            keywords: ["loses", "gains", "k+", "k⁺", "cl-", "cl⁻"],
          },
        ],
        commonError:
          "Writing K + Cl → KCl (forgetting that chlorine exists as diatomic Cl₂) or writing an incorrect salt formula like KCl₂.",
      },
      {
        id: "periodic-table-p4-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "group7-group0",
        question:
          "Describe how colour, room-temperature state (20 °C), and boiling point change moving down Group 7 from fluorine (F₂) to iodine (I₂), explaining why the boiling point follows this trend. [3 marks]",
        marks: 3,
        hints: [
          "List the shades from F₂ down to I₂ to state the colour trend.",
          "Track the states at 20 °C from top (F₂, Cl₂) through Br₂ to bottom (I₂).",
          "Link increasing molecular size/mass to intermolecular forces between molecules.",
        ],
        modelAnswer:
          "Colour darkens steadily down Group 7: pale yellow (F₂) → pale green (Cl₂) → red-brown (Br₂) → dark grey (I₂). Physical state at 20 °C changes from gases (fluorine and chlorine) to liquid (bromine) to solid (iodine). Boiling points increase down the group because halogen molecules get larger and heavier, making intermolecular forces between neighbouring molecules stronger so more thermal energy is needed to overcome them.",
        markScheme: [
          {
            point: "Colour gets darker down Group 7 (pale yellow → pale green → red-brown → dark grey)",
            keywords: ["darkens", "darker", "pale yellow", "red-brown", "dark grey"],
          },
          {
            point: "State at 20 °C goes from gas (F₂, Cl₂) → liquid (Br₂) → solid (I₂)",
            keywords: ["gases", "gas", "liquid", "solid"],
          },
          {
            point: "Boiling points increase because larger/heavier molecules have stronger intermolecular forces requiring more energy to overcome",
            keywords: ["intermolecular", "stronger", "larger", "heavier", "more energy"],
          },
        ],
        commonError:
          "Claiming that covalent bonds inside halogen molecules break during boiling — boiling only overcomes weak intermolecular forces BETWEEN molecules.",
      },
      {
        id: "periodic-table-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "group7-group0",
        question:
          "Bromine melts at −7 °C and boils at 59 °C, while chlorine melts at −101 °C and boils at −35 °C. Deduce the physical state of BOTH halogens at −50 °C and at 25 °C, justifying every answer with the given temperatures. [4 marks]",
        marks: 4,
        hints: [
          "Recall the state rule: T < m.p. → solid; m.p. < T < b.p. → liquid; T > b.p. → gas.",
          "Be very careful on the negative number line: −101 °C < −50 °C < −35 °C < −7 °C.",
          "Give four distinct state + justification pairs (Br₂ at −50 °C, Cl₂ at −50 °C, Br₂ at 25 °C, Cl₂ at 25 °C).",
        ],
        modelAnswer:
          "At −50 °C, bromine is a solid because −50 °C is below its melting point of −7 °C. At −50 °C, chlorine is a liquid because −50 °C lies between its melting point (−101 °C) and boiling point (−35 °C). At 25 °C, bromine is a liquid because 25 °C lies between −7 °C and 59 °C. At 25 °C, chlorine is a gas because 25 °C is above its boiling point of −35 °C.",
        markScheme: [
          {
            point: "At −50 °C, bromine is a solid (below m.p. −7 °C)",
            keywords: ["bromine is a solid", "below its melting point", "below -7"],
          },
          {
            point: "At −50 °C, chlorine is a liquid (between −101 °C and −35 °C)",
            keywords: ["chlorine is a liquid", "between its melting", "-101"],
          },
          {
            point: "At 25 °C, bromine is a liquid (between −7 °C and 59 °C)",
            keywords: ["bromine is a liquid", "between -7", "59"],
          },
          {
            point: "At 25 °C, chlorine is a gas (above b.p. −35 °C)",
            keywords: ["chlorine is a gas", "above its boiling", "above -35"],
          },
        ],
        commonError:
          "Misordering negative temperatures and thinking −50 °C is colder than −101 °C (which would wrongly call chlorine a solid at −50 °C).",
      },
      {
        id: "periodic-table-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "group7-group0",
        question:
          "Pale green chlorine water is mixed with colourless aqueous sodium bromide (NaBr). State the colour change observed, explain why a reaction occurs, write the balanced symbol equation, and predict what happens if bromine water is added to sodium chloride (NaCl) solution instead. [4 marks]",
        marks: 4,
        hints: [
          "Check which halogen sits higher (more reactive) in Group 7: chlorine or bromine.",
          "State the colour of displaced bromine in water.",
          "Balance diatomic Cl₂ and Br₂ carefully with 2NaBr and 2NaCl, then evaluate the reverse mixture.",
        ],
        modelAnswer:
          "The colourless solution turns orange-brown as aqueous bromine is displaced. This occurs because chlorine sits above bromine in Group 7, making chlorine more reactive so it displaces bromide ions from sodium bromide. Balanced symbol equation: Cl₂ + 2NaBr → 2NaCl + Br₂. Adding bromine water to sodium chloride solution causes no reaction because bromine is less reactive than chlorine and cannot displace chloride ions.",
        markScheme: [
          {
            point: "Solution turns orange-brown (as aqueous bromine forms)",
            keywords: ["orange-brown", "orange brown", "orange"],
          },
          {
            point: "Chlorine is more reactive than bromine so it displaces bromine from NaBr",
            keywords: ["more reactive", "displaces"],
          },
          {
            point: "Balanced symbol equation: Cl₂ + 2NaBr → 2NaCl + Br₂",
            keywords: ["cl₂ + 2nabr", "cl2 + 2nabr", "2nacl + br₂", "2nacl + br2"],
          },
          {
            point: "Bromine + NaCl gives no reaction because bromine is less reactive than chlorine",
            keywords: ["no reaction", "less reactive", "cannot displace"],
          },
        ],
        commonError:
          "Forgetting the balancing 2s in front of NaBr and NaCl, or omitting the diatomic subscript 2 on Cl₂ and Br₂.",
      },
      {
        id: "periodic-table-p4-q06",
        kind: "written",
        difficulty: "challenge",
        guideRef: "group7-group0",
        question:
          "Labels have fallen off three colourless aqueous salt bottles known to contain KCl, KBr, and KI. Using ONLY aqueous chlorine water and aqueous bromine water, plan a clear experimental procedure to identify every bottle, stating the exact observations expected. [4 marks]",
        marks: 4,
        hints: [
          "Think about which test reagent reacts with ONLY ONE of the three salts first (bromine water!).",
          "State which bottle turns brown with bromine water and why.",
          "Now use chlorine water on fresh samples of the remaining two bottles to separate KBr from KCl.",
        ],
        modelAnswer:
          "First, pour small separate samples of each unknown liquid into three clean test tubes and add a few drops of bromine water to each. The bottle whose sample turns brown must be KI because bromine displaces iodine (Br₂ + 2KI → 2KBr + I₂). The other two show no reaction: they just go the pale orange of the bromine water itself. Next, take fresh samples of the two remaining unknowns and add pale green chlorine water to each. The bottle turning orange-brown is KBr because chlorine displaces bromine (Cl₂ + 2KBr → 2KCl + Br₂), whereas the bottle showing no reaction (staying colourless or very pale green) must be KCl. (Testing with chlorine water first works too: it picks out KCl, and bromine water then tells KBr from KI.)",
        markScheme: [
          {
            point: "Tests separate samples of the unknowns with bromine water (or with chlorine water first, which works too)",
            keywords: ["separate samples", "test tubes", "add a few drops of bromine"],
          },
          {
            point: "Sample turning brown with bromine water is identified as KI (bromine displaces iodine)",
            keywords: ["brown", "ki", "displaces iodine"],
          },
          {
            point: "Tests fresh samples of the bottles still unknown with the other halogen water",
            keywords: ["fresh samples", "remaining two", "chlorine water"],
          },
          {
            point: "Sample turning orange-brown is KBr (displaces bromine); sample with no reaction is KCl",
            keywords: ["orange-brown", "kbr", "no reaction", "kcl"],
          },
        ],
        commonError:
          "Adding chlorine water directly into the same tubes already contaminated with bromine water instead of taking fresh samples, or failing to state the exact colour change for each halide.",
      },
      {
        id: "periodic-table-p4-q07",
        kind: "written",
        difficulty: "challenge",
        guideRef: "group7-group0",
        question:
          "Astatine (At₂) sits directly beneath iodine in Group 7. Predict (a) astatine's appearance and state at 20 °C, (b) the symbol and charge of the ion it forms when reacting with sodium, (c) whether aqueous iodine will displace astatine from potassium astatide (KAt), and (d) the atomic-structure reason for your prediction in (c). [4 marks]",
        marks: 4,
        hints: [
          "Extrapolate Group 7's colour (darkening past dark grey) and melting point (above iodine's 114 °C).",
          "Every Group 7 halogen forms the same −1 halide ion charge.",
          "Compare iodine and astatine in terms of shell count, distance, shielding, electrostatic attraction, and gaining 1 electron.",
        ],
        modelAnswer:
          "(a) Astatine will be a black (very dark) solid at 20 °C because colour darkens and melting point rises well above iodine's 114 °C going down Group 7. (b) It forms a −1 astatide ion, At⁻ (giving NaAt). (c) Yes — iodine will displace astatine (I₂ + 2KAt → 2KI + At₂) because iodine sits above astatine and is more reactive. (d) Astatine atoms have more electron shells and stronger inner-shell shielding, so their outer shell lies further from the positive nucleus with weaker electrostatic attraction for an incoming electron, making it harder for astatine to gain 1 electron than iodine.",
        markScheme: [
          {
            point: "Black / very dark solid at 20 °C",
            keywords: ["black", "very dark", "solid"],
          },
          {
            point: "Forms a −1 astatide ion (At⁻)",
            keywords: ["at-", "at⁻", "-1", "astatide"],
          },
          {
            point: "Yes, iodine displaces astatine because iodine is higher / more reactive in Group 7",
            keywords: ["yes", "displace", "more reactive"],
          },
          {
            point: "Astatine has more shells / more shielding / outer shell further from nucleus → weaker attraction → harder to gain 1 electron",
            keywords: ["more electron shells", "shielding", "weaker", "harder", "gain"],
          },
        ],
        commonError:
          "Assuming iodine cannot displace anything because it is the least reactive of F₂, Cl₂, Br₂, and I₂ — iodine is still MORE reactive than astatine beneath it!",
      },
      {
        id: "periodic-table-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "group7-group0",
        question:
          "Describe the laboratory test for chlorine gas using damp blue litmus paper, explain why TWO colour changes happen in sequence, and state ONE everyday public-health use of chlorine. [3 marks]",
        marks: 3,
        hints: [
          "State the exact two-stage colour change on damp blue litmus paper.",
          "Explain what happens first when chlorine dissolves in the moisture on the paper, and what happens second.",
          "Connect chlorine's ability to kill bacteria to an everyday water-treatment use.",
        ],
        modelAnswer:
          "Hold damp blue litmus paper inside the gas: it turns red first and then bleaches completely white. The paper turns red initially because chlorine dissolves in the moisture to form an acidic solution, and then turns white because chlorine acts as a strong bleach. In everyday life, trace chlorine is used to disinfect drinking water (such as Singapore's tap water) and swimming pools to kill harmful bacteria.",
        markScheme: [
          {
            point: "Damp blue litmus turns red first and then bleaches white",
            keywords: ["red", "bleaches", "white"],
          },
          {
            point: "Chlorine dissolves in moisture to form an acidic solution (turns red) and then bleaches the dye white",
            keywords: ["acidic", "dissolves", "bleach"],
          },
          {
            point: "Everyday use: disinfecting drinking water / tap water / swimming pools",
            keywords: ["disinfect", "drinking water", "tap water", "swimming pool", "bacteria"],
          },
        ],
        commonError:
          "Writing only 'turns litmus white' without mentioning the essential initial blue-to-red acidic change (or using dry litmus paper, which gives no colour change).",
      },
      {
        id: "periodic-table-p4-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "group7-group0",
        question:
          "State how boiling point and density change moving down Group 0 from helium (−269 °C) through neon (−246 °C) to argon (−186 °C), explain why the boiling point changes in this way, and explain why helium is used instead of hydrogen in party balloons and airships. [3 marks]",
        marks: 3,
        hints: [
          "Check both boiling point (−269 → −246 → −186 is rising!) and density down Group 0.",
          "Explain the boiling-point trend using atomic size/mass and intermolecular attractions.",
          "Compare helium and hydrogen on BOTH density/buoyancy AND flammability/inertness.",
        ],
        modelAnswer:
          "Both boiling points and densities increase going down Group 0 from helium to argon. Boiling points rise because larger, heavier noble gas atoms experience stronger intermolecular attractions between neighbouring atoms, needing more heat energy to separate into a gas. Helium is chosen over hydrogen for airships and party balloons because helium has low density (less dense than air so it floats) and is completely non-flammable and inert thanks to its full outer shell, whereas hydrogen is explosively flammable.",
        markScheme: [
          {
            point: "Both boiling points and densities increase going down Group 0",
            keywords: ["increase", "densities", "boiling points"],
          },
          {
            point: "Larger/heavier atoms have stronger intermolecular attractions requiring more heat energy to overcome",
            keywords: ["intermolecular", "stronger", "heavier", "larger", "energy"],
          },
          {
            point: "Helium is non-flammable / inert, whereas hydrogen is flammable / explosive (low density on its own does not score, because hydrogen's is even lower)",
            keywords: ["non-flammable","not flammable","inert","flammable","explosive","explode","burn","catch fire"],
          },
        ],
        commonError:
          "Claiming helium is chosen because it is 'lighter than hydrogen' — hydrogen is actually even less dense than helium (about half its density); safety (non-flammability) is the decisive advantage!",
      },
      {
        id: "periodic-table-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "atomic-structure-shells",
        question:
          "Element E lies in Period 3, Group 1; Element G lies in Period 3, Group 7; and Element J lies in Period 3, Group 0. Deduce the electronic configuration and identity of all three elements, state which two react vigorously together to form an ionic compound, and explain in terms of electron shells why Element J refuses to react with either E or G. [5 marks]",
        marks: 5,
        hints: [
          "Period 3 means every one of these three elements has 3 occupied electron shells (2, 8, ...).",
          "Use each Group number to fill the 3rd shell and sum the electrons to find atomic numbers.",
          "Identify the metal + halogen pair that transfers 1 electron, then explain J's stability.",
        ],
        modelAnswer:
          "All three elements have 3 occupied electron shells. Element E has configuration 2,8,1 (atomic number 11), which is sodium (Na). Element G has configuration 2,8,7 (atomic number 17), which is chlorine (Cl). Element J has configuration 2,8,8 (atomic number 18), which is argon (Ar). Sodium and chlorine react vigorously together (2Na + Cl₂ → 2NaCl) as each sodium atom loses 1 outer electron and each chlorine atom gains 1 electron. Argon refuses to react because its outermost shell is already completely full with 8 electrons, making it energetically stable so it does not easily lose, gain, or share electrons.",
        markScheme: [
          {
            point: "Element E is 2,8,1 — sodium (Na, Z = 11)",
            keywords: ["2,8,1", "sodium"],
          },
          {
            point: "Element G is 2,8,7 — chlorine (Cl, Z = 17)",
            keywords: ["2,8,7", "chlorine"],
          },
          {
            point: "Element J is 2,8,8 — argon (Ar, Z = 18)",
            keywords: ["2,8,8", "argon"],
          },
          {
            point: "Sodium (E) and chlorine (G) react vigorously together (forming NaCl via 1-electron transfer)",
            keywords: ["sodium and chlorine", "nacl", "loses 1", "gains 1"],
          },
          {
            point: "Argon already has a full outer shell of 8 electrons, so it is stable and does not lose, gain, or share electrons",
            keywords: ["full", "stable", "share"],
          },
        ],
        commonError:
          "Giving potassium (2,8,8,1, Period 4) instead of sodium (Period 3), or swapping Period and Group counts when writing the shell configurations.",
      },
    ],
  },
];
