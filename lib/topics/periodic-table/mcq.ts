import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER 1: Atomic Structure, Shells & Mendeleev (15 MCQs)
  // =========================================================================
  {
    id: "periodic-table-m1",
    title: "MCQ Paper 1 — Subatomic Particles, Shells & Mendeleev",
    questions: [
      {
        id: "periodic-table-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "atomic-structure-shells",
        question: "Which row correctly matches the relative mass and relative charge of a neutron?",
        options: [
          "Relative mass 1, relative charge +1",
          "Relative mass 1, relative charge 0",
          "Relative mass negligible, relative charge −1",
          "Relative mass negligible, relative charge 0",
        ],
        answerIndex: 1,
        hints: [
          "Neutrons sit in the nucleus alongside protons, so they have mass 1 — and 'neutron' sounds like 'neutral'!",
        ],
        explanation:
          "A neutron sits in the nucleus with a relative mass of 1 and a relative charge of 0 (electrically neutral). Protons have mass 1 and charge +1; electrons have negligible mass and charge −1.",
      },
      {
        id: "periodic-table-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "atomic-structure-shells",
        question: "An atom of aluminium has atomic number 13 and mass number 27. How many protons, neutrons, and electrons does a neutral aluminium atom contain?",
        options: [
          "13 protons, 27 neutrons, 13 electrons",
          "14 protons, 13 neutrons, 14 electrons",
          "27 protons, 13 neutrons, 27 electrons",
          "13 protons, 14 neutrons, 13 electrons",
        ],
        answerIndex: 3,
        hints: [
          "Atomic number = protons (= electrons in a neutral atom).",
          "Neutrons = mass number − atomic number = 27 − 13.",
        ],
        explanation:
          "Atomic number 13 gives 13 protons and 13 electrons. Neutrons = mass number − atomic number = 27 − 13 = 14 neutrons.",
      },
      {
        id: "periodic-table-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "What makes carbon-12 and carbon-14 isotopes of the same element?",
        options: [
          "Same number of protons, different number of neutrons",
          "Same number of neutrons, different number of protons",
          "Same mass number, different number of electrons",
          "Different atomic number, same number of outer shells",
        ],
        answerIndex: 0,
        hints: [
          "Both atoms are carbon, so which subatomic particle MUST stay fixed at 6?",
          "Mass number equals protons + neutrons — so if mass changes from 12 to 14, which particle changed?",
        ],
        explanation:
          "Isotopes are atoms of the same element with identical proton numbers (6 for carbon) but different neutron numbers (6 in carbon-12 vs 8 in carbon-14).",
      },
      {
        id: "periodic-table-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "What is the correct electronic configuration of a neutral potassium atom (atomic number 19)?",
        options: [
          "2, 8, 9",
          "2, 9, 8",
          "2, 8, 8, 1",
          "2, 8, 7, 2",
        ],
        answerIndex: 2,
        hints: [
          "Remember the shell filling pattern for the first 20 elements: 2, 8, 8, 2.",
          "Check the sum (2 + 8 + 8 + 1 = 19) and remember potassium is in Group 1, Period 4.",
        ],
        explanation:
          "Shell capacities up to calcium are 2, 8, 8, 2. Placing 19 electrons gives 2,8,8,1 — placing potassium in Group 1 (1 outer electron) and Period 4 (4 occupied shells).",
      },
      {
        id: "periodic-table-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "Element Z has the electronic configuration 2, 8, 5. Where does Element Z sit in the Periodic Table?",
        options: [
          "Period 5, Group 3",
          "Period 3, Group 5",
          "Period 8, Group 5",
          "Period 3, Group 2",
        ],
        answerIndex: 1,
        hints: [
          "Count how many numbers (occupied shells) appear in 2, 8, 5 to find the Period.",
          "Read the last number (outer-shell electrons) to find the Group.",
        ],
        explanation:
          "2,8,5 has 3 occupied shells (Period 3) and 5 electrons in its outer shell (Group 5) — which is phosphorus (atomic number 15).",
      },
      {
        id: "periodic-table-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "Why is helium (electronic configuration 2) placed in Group 0 rather than Group 2?",
        options: [
          "Its first shell is completely full, making it chemically inert",
          "It is a metallic solid that loses two electrons easily in water",
          "It contains zero protons and two neutrons inside its nucleus",
          "Its two electrons occupy the third energy shell instead of the first",
        ],
        answerIndex: 0,
        hints: [
          "What is the maximum capacity of the very first electron shell?",
          "Atoms with a completely full outer shell behave like the unreactive noble gases.",
        ],
        explanation:
          "Because the first shell holds at most 2 electrons, helium's outer shell is already completely full. Like neon (2,8) and argon (2,8,8), helium is an unreactive Group 0 noble gas.",
      },
      {
        id: "periodic-table-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mendeleev-layout",
        question: "Why did Dmitri Mendeleev leave empty spaces in his 1869 Periodic Table?",
        options: [
          "He ran out of space on his chart for the heavy transition metals",
          "He wanted to separate metals cleanly from liquid noble gases",
          "He mistakenly deleted elements whose names were not yet agreed",
          "He predicted undiscovered elements belonged in those exact gaps",
        ],
        answerIndex: 3,
        hints: [
          "Think about what happened when gallium (1875) and germanium (1886) were later discovered.",
          "Mendeleev prioritised keeping elements with matching chemical properties in the same vertical group.",
        ],
        explanation:
          "Mendeleev left gaps for undiscovered elements so known elements stayed aligned by chemical properties, and he accurately predicted the properties of missing elements like gallium and germanium.",
      },
      {
        id: "periodic-table-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mendeleev-layout",
        question: "Mendeleev ordered elements by atomic mass, yet swapped tellurium (mass 128) and iodine (mass 127). What later scientific discovery explained why this swap was right?",
        options: [
          "Tellurium and iodine are both inert monatomic Group 0 gases",
          "Iodine is actually a shiny solid metal that forms basic oxides",
          "Elements are truly ordered by proton number and isotopes affect mass",
          "Atomic mass increases randomly whenever elements are heated up",
        ],
        answerIndex: 2,
        hints: [
          "Tellurium has 52 protons while iodine has 53 protons.",
          "What causes an element with fewer protons to have a higher average atomic mass?",
        ],
        explanation:
          "The modern Periodic Table orders elements by atomic (proton) number. Tellurium (52 protons) has heavier abundant isotopes than iodine (53 protons), so ordering by proton number automatically puts iodine in Group 7.",
      },
      {
        id: "periodic-table-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mendeleev-layout",
        question: "Where are the non-metallic elements mainly located on the modern Periodic Table?",
        options: [
          "Along the bottom row and far left column",
          "Clustered in the top-right corner above the stepped line",
          "Packed strictly inside the central transition-metal block",
          "Spread evenly along Groups 1 and 2 on the far left",
        ],
        answerIndex: 1,
        hints: [
          "Picture the diagonal staircase starting near boron and aluminium.",
        ],
        explanation:
          "Metals occupy the left and centre of the Periodic Table (around three-quarters of all elements), while non-metals sit in the upper-right section to the right of the stepped line (plus hydrogen).",
      },
      {
        id: "periodic-table-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mendeleev-layout",
        question: "Which non-metal is a famous exception to typical non-metal properties because it conducts electricity well?",
        options: [
          "Solid sulfur",
          "Solid iodine",
          "Liquid bromine",
          "Carbon as graphite",
        ],
        answerIndex: 3,
        hints: [
          "Think of the slippery dark-grey material used inside pencil leads and electrolysis electrodes.",
          "It is an allotrope of carbon with delocalised electrons between layers.",
        ],
        explanation:
          "Graphite (a form of carbon) is a non-metal that conducts electricity because each carbon atom bonds to three others, leaving delocalised electrons free to carry charge.",
      },
      {
        id: "periodic-table-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mendeleev-layout",
        question: "An unknown shiny solid bends when hammered, conducts heat well, and burns in oxygen to form an oxide that turns universal indicator purple in water. How should it be classified?",
        options: [
          "A metal forming a basic oxide",
          "A non-metal forming an acidic oxide",
          "A noble gas with a full outer shell",
          "A halogen forming a diatomic liquid",
        ],
        answerIndex: 0,
        hints: [
          "Check each clue: shiny, malleable (bends when hammered), good conductor, and oxide gives alkaline purple (pH > 7).",
          "Which broad side of the Periodic Table forms basic/alkaline oxides?",
        ],
        explanation:
          "Lustre, malleability, thermal conductivity, and forming a basic/alkaline oxide (pH > 7, purple universal indicator) are hallmark properties of metals.",
      },
      {
        id: "periodic-table-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "Why is an uncombined atom electrically neutral overall?",
        options: [
          "Neutrons cancel out the mass of all electrons in outer shells",
          "The nucleus contains zero charged particles when uncombined",
          "It contains equal numbers of positive protons and negative electrons",
          "All electrons remain permanently locked inside the dense nucleus",
        ],
        answerIndex: 2,
        hints: [
          "Look at the charges of the three subatomic particles: +1, 0, and −1.",
          "When does total charge add up to exactly 0?",
        ],
        explanation:
          "In a neutral atom, the number of positively charged protons (+1 each) equals the number of negatively charged electrons (−1 each), so the charges cancel completely.",
      },
      {
        id: "periodic-table-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "Why are Group 1 alkali metals like sodium and potassium stored submerged under paraffin oil in school laboratories?",
        options: [
          "To lower their melting points before cutting them with a knife",
          "To prevent their atoms losing neutrons during warm weather",
          "To stop them dissolving rapidly into solid glass storage jars",
          "To keep oxygen and water vapour away from their reactive surfaces",
        ],
        answerIndex: 3,
        hints: [
          "Think about what happens to freshly cut sodium in air or if moisture touches it.",
          "Oil forms a waterproof, airtight barrier.",
        ],
        explanation:
          "Alkali metals tarnish rapidly in oxygen and react dangerously with water vapour in air, so storing them under oil keeps both air and moisture completely away.",
      },
      {
        id: "periodic-table-m1-q14",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "group7-group0",
        question: "Which Group 7 halogen is a red-brown liquid at room temperature (20 °C)?",
        options: [
          "Bromine (Br₂)",
          "Chlorine (Cl₂)",
          "Fluorine (F₂)",
          "Iodine (I₂)",
        ],
        answerIndex: 0,
        hints: [
          "Remember the states down Group 7: F₂ gas, Cl₂ gas, Br₂ liquid, I₂ solid.",
        ],
        explanation:
          "Bromine melts at −7 °C and boils at 59 °C, making it the only non-metal element that is a liquid at room temperature (20 °C).",
      },
      {
        id: "periodic-table-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "Which statement accurately describes the elements in Group 0 (the noble gases)?",
        options: [
          "Diatomic coloured gases that react vigorously with cold water",
          "Monatomic colourless gases that are unreactive with full shells",
          "Soft silvery metals that lose one outer electron very easily",
          "Brittle dark solids whose melting points decrease down the group",
        ],
        answerIndex: 1,
        hints: [
          "Consider helium, neon, and argon — do they form pairs like Cl₂ or stay as single atoms?",
          "Link their full outer shells directly to their reactivity.",
        ],
        explanation:
          "Noble gases exist as single unbonded atoms (monatomic), are colourless gases at room temperature, and are chemically unreactive because they have full outer electron shells.",
      },
      {
        id: "periodic-table-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "atomic-structure-shells",
        question: "Which row correctly states the location, relative mass, and relative charge of an electron?",
        options: [
          "Nucleus · relative mass 1 · relative charge +1",
          "Nucleus · relative mass negligible · relative charge 0",
          "Shells around nucleus · relative mass negligible · relative charge −1",
          "Shells around nucleus · relative mass 1 · relative charge −1",
        ],
        answerIndex: 2,
        hints: [
          "Electrons orbit outside the dense central nucleus in energy levels (shells).",
          "Their mass is about 1/1836 of a proton's mass and their charge cancels out positive protons.",
        ],
        explanation:
          "Electrons orbit in shells around the nucleus with negligible relative mass (approximately 1/1836) and a relative charge of −1. A common trap is giving electrons a relative mass of 1 like protons and neutrons, or placing them inside the nucleus.",
      },
      {
        id: "periodic-table-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "A student draws a Bohr shell diagram of a neutral atom showing 2 electrons in the inner ring and 5 electrons in the outer ring. Which atomic number and Periodic Table location match this drawing?",
        options: [
          "Atomic number 7 — Period 2, Group 5",
          "Atomic number 15 — Period 3, Group 5",
          "Atomic number 7 — Period 5, Group 2",
          "Atomic number 5 — Period 2, Group 3",
        ],
        answerIndex: 0,
        hints: [
          "Add all the drawn electrons (2 + 5) to find the atomic number of this neutral atom.",
          "Count how many rings (shells) are drawn for the Period, and count outer-ring electrons for the Group.",
        ],
        explanation:
          "Adding the electrons gives 2 + 5 = 7 (nitrogen, atomic number 7), while 2 occupied rings place it in Period 2 and 5 outer-ring electrons place it in Group 5. Picking Period 5, Group 2 swaps the two rules, while atomic number 15 (phosphorus, 2,8,5) requires 3 drawn rings.",
      },
      {
        id: "periodic-table-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mendeleev-layout",
        question: "Why did other chemists reject John Newlands' early Periodic Table before Dmitri Mendeleev published his 1869 version?",
        options: [
          "He ordered elements alphabetically rather than by any atomic property",
          "He placed all Group 0 noble gases into Group 1 with lithium and sodium",
          "He grouped elements by proton number before protons had been named",
          "He ordered strictly by atomic mass without leaving gaps, clashing metals and non-metals",
        ],
        answerIndex: 3,
        hints: [
          "Think about what goes wrong if you force known elements into a strict grid when some elements have not yet been discovered.",
          "Contrast Newlands' rigid approach with Mendeleev's two key breakthroughs.",
        ],
        explanation:
          "Newlands lined up known elements strictly by atomic mass without leaving gaps for undiscovered elements, forcing chemically unrelated metals and non-metals into the same column. A frequent misconception is thinking early tables already used proton number or already included the noble gases.",
      },
      {
        id: "periodic-table-m1-q19",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mendeleev-layout",
        question: "Which property word describes a metal's ability to be stretched and drawn out into thin wires without breaking?",
        options: [
          "Brittle",
          "Ductile",
          "Sonorous",
          "Lustrous",
        ],
        answerIndex: 1,
        hints: [
          "Think of copper electrical cables pulled into long, flexible strands.",
        ],
        explanation:
          "Ductile means a metal can be drawn out into thin wires without snapping. Students often mix up ductile with malleable (hammered into flat sheets), lustrous (shiny), sonorous (rings when struck), or brittle (shatters when hit, typical of solid non-metals).",
      },
      {
        id: "periodic-table-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "Why do different elements placed in the same vertical group of the Periodic Table show very similar chemical reactions?",
        options: [
          "Their nuclei always contain the exact same number of neutrons",
          "Their atoms always occupy the exact same number of electron shells",
          "Their atoms have the same number of outer-shell electrons involved in reactions",
          "Their relative atomic masses increase by exactly 1 across every group",
        ],
        answerIndex: 2,
        hints: [
          "Only electrons in one specific region of an atom take part in chemical bonding.",
          "Check what stays identical as you move vertically down any group (e.g., Li 2,1 → Na 2,8,1 → K 2,8,8,1).",
        ],
        explanation:
          "Chemical reactions involve only outer-shell electrons because inner shells are buried close to the nucleus, and elements in the same vertical group have the same number of outer electrons, so they react in the same family pattern. Saying they have the same number of shells is the classic Period vs Group mix-up.",
      },
    ],
  },

  // =========================================================================
  // PAPER 2: Group 1 Alkali Metals, Group 7 Halogens & Group 0 (15 MCQs)
  // =========================================================================
  {
    id: "periodic-table-m2",
    title: "MCQ Paper 2 — Alkali Metals, Halogens & Noble Gases",
    questions: [
      {
        id: "periodic-table-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "group1-alkali-metals",
        question: "What are the two products formed when lithium reacts with cold water?",
        options: [
          "Lithium oxide and oxygen gas",
          "Lithium chloride and hydrogen gas",
          "Lithium hydroxide and hydrogen gas",
          "Lithium carbonate and oxygen gas",
        ],
        answerIndex: 2,
        hints: [
          "Recall the word equation: alkali metal + water → metal hydroxide + hydrogen.",
        ],
        explanation:
          "Every Group 1 alkali metal reacts with cold water to form an alkaline metal hydroxide solution and hydrogen gas: 2Li + 2H₂O → 2LiOH + H₂.",
      },
      {
        id: "periodic-table-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "Which set of observations best matches a small piece of potassium dropped onto water containing universal indicator?",
        options: [
          "Floats, ignites with a lilac flame, and indicator turns purple",
          "Sinks immediately, stays solid, and indicator turns bright red",
          "Floats without fizzing, melts slowly, and indicator stays green",
          "Sinks to the base, produces green gas, and indicator turns yellow",
        ],
        answerIndex: 0,
        hints: [
          "Potassium is less dense than water, very reactive, and produces alkaline KOH.",
          "Recall potassium's signature flame colour on water.",
        ],
        explanation:
          "Potassium floats (low density), melts immediately, fizzes violently, ignites with a characteristic lilac flame, and forms alkaline potassium hydroxide that turns universal indicator purple.",
      },
      {
        id: "periodic-table-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "How do melting point and reactivity change as you move DOWN Group 1 from lithium to caesium?",
        options: [
          "Melting point increases and reactivity decreases",
          "Melting point increases and reactivity increases",
          "Melting point decreases and reactivity decreases",
          "Melting point decreases and reactivity increases",
        ],
        answerIndex: 3,
        hints: [
          "Compare melting points down the group: Li 181 °C → Na 98 °C → K 63 °C.",
          "Compare reactions on water: Li gives a gentle fizz whereas K ignites with a lilac flame.",
        ],
        explanation:
          "Down Group 1, melting points decrease from 181 °C for Li to 98 °C for Na, 63 °C for K, 39 °C for Rb, and 29 °C for Cs, while reactivity increases dramatically because the outer electron is lost more easily.",
      },
      {
        id: "periodic-table-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "Why is potassium (2,8,8,1) more reactive than lithium (2,1)?",
        options: [
          "Potassium has more protons so it pulls incoming electrons closer",
          "Potassium's outer electron is further from the nucleus and lost more easily",
          "Potassium has fewer inner shells so it forms covalent pairs faster",
          "Potassium has a higher melting point so it releases extra heat energy",
        ],
        answerIndex: 1,
        hints: [
          "Do Group 1 metals react by LOSING or GAINING their outer electron?",
          "How do extra shells and greater distance affect the nuclear attraction on that outer electron?",
        ],
        explanation:
          "Potassium has 4 electron shells versus lithium's 2, so its single outer electron sits further from the positive nucleus with more inner-shell shielding, weakening electrostatic attraction so it is lost much more easily.",
      },
      {
        id: "periodic-table-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "Which balanced symbol equation correctly shows sodium reacting with chlorine gas?",
        options: [
          "Na + Cl → NaCl",
          "Na + Cl₂ → NaCl₂",
          "2Na + Cl₂ → 2NaCl",
          "2Na + 2Cl₂ → 2NaCl",
        ],
        answerIndex: 2,
        hints: [
          "Remember chlorine is diatomic (Cl₂) and sodium chloride has formula NaCl (from Na⁺ and Cl⁻).",
          "Balance the number of Cl and Na atoms on both sides.",
        ],
        explanation:
          "Chlorine exists as diatomic Cl₂ and sodium forms +1 ions with Cl⁻ to give NaCl. Balancing gives 2Na + Cl₂ → 2NaCl (2 Na and 2 Cl on both sides).",
      },
      {
        id: "periodic-table-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "How do boiling point and reactivity change as you move DOWN Group 7 from fluorine to iodine?",
        options: [
          "Boiling point decreases and reactivity increases",
          "Boiling point decreases and reactivity decreases",
          "Boiling point increases and reactivity increases",
          "Boiling point increases and reactivity decreases",
        ],
        answerIndex: 3,
        hints: [
          "States at room temp go gas (F₂, Cl₂) → liquid (Br₂) → solid (I₂), so what happens to boiling point?",
          "Which halogen sits at the top as the strongest electron grabber?",
        ],
        explanation:
          "Down Group 7, larger halogen molecules have stronger intermolecular forces (so boiling point increases), while the larger atomic radius makes it harder to attract and gain an incoming electron (so reactivity decreases).",
      },
      {
        id: "periodic-table-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "Why is chlorine (2,8,7) more reactive than iodine (2,8,18,18,7)?",
        options: [
          "Chlorine's outer shell is closer to the nucleus, attracting an electron more strongly",
          "Chlorine has more electron shells, allowing it to lose seven electrons more easily",
          "Chlorine is a dark grey solid at room temperature with very high density",
          "Chlorine atoms already have a full outer shell so they gain protons rapidly",
        ],
        answerIndex: 0,
        hints: [
          "Group 7 halogens react by GAINING 1 electron to fill their outer shell.",
          "Does a smaller atom with less shielding pull an incoming electron more strongly or more weakly?",
        ],
        explanation:
          "Chlorine has fewer shells and less shielding than iodine, so its outer shell is closer to the positive nucleus, exerting a stronger electrostatic pull on an incoming electron to form Cl⁻.",
      },
      {
        id: "periodic-table-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "What happens when pale green chlorine water is added to colourless aqueous potassium bromide (KBr)?",
        options: [
          "No reaction occurs because bromine is higher in Group 7 than chlorine",
          "Chlorine displaces bromine and the solution turns orange-brown",
          "Potassium metal precipitates out and bursts into a lilac flame",
          "Solid dark grey iodine crystals form at the bottom of the tube",
        ],
        answerIndex: 1,
        hints: [
          "Check which halogen is higher (more reactive) in Group 7: Cl₂ or Br₂?",
          "When Br₂ is released into water, what colour does the solution turn?",
        ],
        explanation:
          "Chlorine is more reactive than bromine, so it displaces bromine: Cl₂ + 2KBr → 2KCl + Br₂. The displaced aqueous bromine turns the solution orange-brown.",
      },
      {
        id: "periodic-table-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "Which mixture will produce NO chemical reaction at all?",
        options: [
          "Chlorine water added to potassium bromide solution",
          "Chlorine water added to potassium iodide solution",
          "Bromine water added to potassium iodide solution",
          "Iodine solution added to potassium chloride solution",
        ],
        answerIndex: 3,
        hints: [
          "Order of halogen reactivity from highest to lowest: F₂ > Cl₂ > Br₂ > I₂.",
          "Look for the mixture where the ADDED halogen is LESS reactive than the halogen already in the salt.",
        ],
        explanation:
          "Iodine is less reactive than chlorine, so iodine cannot displace chloride ions from potassium chloride (I₂ + KCl → no reaction). In the other three mixtures, a more reactive halogen displaces a less reactive one.",
      },
      {
        id: "periodic-table-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "What is the balanced symbol equation for bromine reacting with aqueous potassium iodide?",
        options: [
          "Br + KI → KBr + I",
          "Br₂ + KI → KBr + I₂",
          "Br₂ + 2KI → 2KBr + I₂",
          "2Br₂ + 2KI → 2KBr₂ + I₂",
        ],
        answerIndex: 2,
        hints: [
          "Both bromine (Br₂) and iodine (I₂) are diatomic molecules.",
          "Balance the K, Br, and I atoms on both sides.",
        ],
        explanation:
          "Each Br₂ molecule contains 2 bromine atoms and produces 1 molecule of I₂, requiring 2 formula units of KI and producing 2KBr: Br₂ + 2KI → 2KBr + I₂.",
      },
      {
        id: "periodic-table-m2-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "group7-group0",
        question: "Why is helium used instead of hydrogen to fill party balloons and airships?",
        options: [
          "Helium is denser than air and turns universal indicator purple",
          "Helium has low density and is completely non-flammable (inert)",
          "Helium reacts with oxygen in the sky to release extra lift heat",
          "Helium forms diatomic He₂ molecules that never leak from rubber",
        ],
        answerIndex: 1,
        hints: [
          "Hydrogen floats well too, so what major safety hazard makes helium far better?",
        ],
        explanation:
          "Helium is less dense than air (so it floats) and belongs to Group 0 with a full outer shell, making it totally unreactive and non-flammable, unlike explosive hydrogen gas.",
      },
      {
        id: "periodic-table-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "Why is argon gas sealed inside hot filament light bulbs and used during steel arc welding?",
        options: [
          "It provides an unreactive atmosphere preventing hot metal oxidising",
          "It reacts rapidly with hot tungsten to produce brighter white light",
          "It has a higher density than solid steel so it cools down welds",
          "It bleaches damp litmus paper to keep glass bulbs transparent",
        ],
        answerIndex: 0,
        hints: [
          "What would happen to red-hot tungsten or molten steel if normal oxygen-rich air touched it?",
          "Argon is a Group 0 noble gas with a full outer shell (2,8,8).",
        ],
        explanation:
          "Argon's full outer shell (2,8,8) makes it chemically inert, so surrounding hot metal filaments or molten welds with argon prevents oxygen from reacting with and burning the hot metal.",
      },
      {
        id: "periodic-table-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "How do the boiling points of Group 0 noble gases change going down the group from helium to xenon?",
        options: [
          "They decrease because atoms get heavier and hold less charge",
          "They stay fixed at exactly −200 °C because all are unreactive",
          "They increase because larger atoms have stronger intermolecular forces",
          "They jump erratically between positive and negative values",
        ],
        answerIndex: 2,
        hints: [
          "Compare noble gas boiling points: He −269 °C → Ne −246 °C → Ar −186 °C → Kr −153 °C.",
          "Larger atoms with more electrons experience stronger attractions between neighbouring atoms.",
        ],
        explanation:
          "Going down Group 0, atomic mass and size increase, strengthening intermolecular forces between atoms so more energy is needed to boil them (He −269 °C up to Xe −108 °C).",
      },
      {
        id: "periodic-table-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "Iodine has a melting point of 114 °C and a boiling point of 184 °C. What is the physical state of iodine at 150 °C?",
        options: [
          "Dark grey solid",
          "Purple vapour gas",
          "Aqueous brown salt",
          "Molten liquid",
        ],
        answerIndex: 3,
        hints: [
          "Compare 150 °C with both 114 °C (m.p.) and 184 °C (b.p.).",
          "Any temperature between melting point and boiling point corresponds to the liquid state.",
        ],
        explanation:
          "Since 114 °C < 150 °C < 184 °C, iodine has already melted but has not yet boiled, so at 150 °C it exists as a liquid.",
      },
      {
        id: "periodic-table-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "Why does sodium melt into a shiny sphere on cold water whereas lithium remains a solid piece?",
        options: [
          "Sodium gives out heat faster and has a much lower melting point",
          "Lithium is denser than water and sinks before it can absorb heat",
          "Sodium does not react with oxygen until water exceeds 181 °C",
          "Lithium hydroxide freezes water into ice around the metal surface",
        ],
        answerIndex: 0,
        hints: [
          "Compare the melting points: Li melts at 181 °C whereas Na melts at just 98 °C.",
          "Also compare how vigorously Na releases heat compared to Li.",
        ],
        explanation:
          "Sodium is both more reactive (releasing heat faster) and has a much lower melting point (98 °C vs lithium's 181 °C), so the exothermic heat easily melts sodium into a sphere on the water surface.",
      },
      {
        id: "periodic-table-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "group1-alkali-metals",
        question: "A student collects the gas given off when lithium fizzes in cold water. Which positive lab test confirms this gas is hydrogen?",
        options: [
          "It relights a glowing wooden splint immediately",
          "It burns with a squeaky pop using a lit splint",
          "It turns damp blue litmus paper red then white",
          "It turns clear colourless limewater milky white",
        ],
        answerIndex: 1,
        hints: [
          "Recall the classic ignition test for flammable hydrogen gas (H₂).",
        ],
        explanation:
          "Hydrogen gas (H₂) ignites rapidly with oxygen in air and burns with a characteristic squeaky pop when a lit splint is brought to the mouth of the tube. A common trap is picking relighting a glowing splint, which is the test for oxygen — wrongly assuming alkali metals release oxygen from water.",
      },
      {
        id: "periodic-table-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "How do the densities of lithium, sodium, and potassium compare with liquid water (1.0 g/cm³), and what does this cause during their water reactions?",
        options: [
          "All three are denser than water, so they sink straight to the bottom",
          "Only lithium is less dense than water, while sodium and potassium sink",
          "All three match water's exact density, so they hover motionless midway",
          "All three are less dense than water, so they float on the surface",
        ],
        answerIndex: 3,
        hints: [
          "Recall the physical properties of Group 1 metals compared with typical heavy metals like iron.",
          "Think about where you watch lithium, sodium, and potassium move when dropped into a water trough.",
        ],
        explanation:
          "Lithium, sodium, and potassium all have unusually low densities below 1.0 g/cm³, so all three float on the surface of water while fizzing. Students often assume metals must always sink because dense transition metals like iron and copper sink in water.",
      },
      {
        id: "periodic-table-m2-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "group7-group0",
        question: "What is the physical state and colour of fluorine (F₂) at 20 °C, and what ion charge does it form when it reacts?",
        options: [
          "Pale green gas forming F⁺ ions with a +1 charge",
          "Red-brown liquid forming F⁻ ions with a −1 charge",
          "Pale yellow gas forming F⁻ ions with a −1 charge",
          "Dark grey solid forming F²⁻ ions with a −2 charge",
        ],
        answerIndex: 2,
        hints: [
          "Fluorine sits at the very top of Group 7 with a boiling point of −188 °C.",
          "All Group 7 halogens have 7 outer electrons and gain 1 electron to fill their outer shell.",
        ],
        explanation:
          "Fluorine (F₂) is a pale yellow gas at 20 °C, boiling at −188 °C, and gains 1 electron to form a −1 fluoride ion (F⁻). Confusing fluorine with pale green chlorine or assigning a +1 charge (mixing up electron gain with loss) are the main exam traps.",
      },
      {
        id: "periodic-table-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "Which Group 0 noble gas is used in brightly glowing signs, and why does it exist as single atoms rather than pairs?",
        options: [
          "Neon, because its outer shell of 8 electrons is full so it forms no bonds",
          "Helium, because its atoms covalently bond into stable diatomic He₂ pairs",
          "Chlorine, because its 7 outer electrons make it glow without reacting",
          "Argon, because it loses one outer electron whenever electricity flows",
        ],
        answerIndex: 0,
        hints: [
          "Think of the everyday name for brightly lit glass-tube shop signs.",
          "Remember why Group 0 noble gases are monatomic and chemically inert.",
        ],
        explanation:
          "Neon (2,8) glows brightly in electric discharge signs and stays monatomic because its full outer shell of 8 electrons makes it energetically stable with no tendency to share, lose, or gain electrons. Treating noble gases as diatomic pairs like halogens is a frequent mistake.",
      },
      {
        id: "periodic-table-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "Which balanced symbol equation correctly represents lithium reacting with oxygen gas in air to form dull solid lithium oxide?",
        options: [
          "Li + O₂ → LiO₂",
          "4Li + O₂ → 2Li₂O",
          "2Li + O → Li₂O",
          "2Li + O₂ → 2LiO",
        ],
        answerIndex: 1,
        hints: [
          "Oxygen gas is diatomic (O₂), and lithium oxide has the formula Li₂O (two Li⁺ ions per O²⁻ ion).",
          "Count both Li and O atoms on the left and right sides to verify balance.",
        ],
        explanation:
          "Oxygen is diatomic (O₂) and lithium oxide has formula Li₂O, so 2 formula units of Li₂O require 4 Li atoms and 1 O₂ molecule: 4Li + O₂ → 2Li₂O. Writing monatomic O (2Li + O → Li₂O) or inventing wrong formulae like LiO or LiO₂ are common balancing traps.",
      },
    ],
  },

  // =========================================================================
  // PAPER 3: Mastery, Predictions & Quantitative Analysis (15 MCQs)
  // =========================================================================
  {
    id: "periodic-table-m3",
    title: "MCQ Paper 3 — Tanglin Mastery, Predictions & Calculations",
    questions: [
      {
        id: "periodic-table-m3-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "atomic-structure-shells",
        question: "A neutral atom of isotope X has 17 protons and 20 neutrons. Which element is X, and what is its mass number?",
        options: [
          "Chlorine with mass number 37",
          "Calcium with mass number 37",
          "Chlorine with mass number 20",
          "Potassium with mass number 39",
        ],
        answerIndex: 0,
        hints: [
          "Atomic number (number of protons) uniquely identifies the element: Z = 17 is chlorine.",
          "Mass number = protons + neutrons = 17 + 20.",
        ],
        explanation:
          "17 protons identifies the element as chlorine (Z = 17), and 17 + 20 = 37 gives the isotope chlorine-37 (³⁷Cl). An atom needs 20 PROTONS to be calcium; 20 neutrons does not make it calcium!",
      },
      {
        id: "periodic-table-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "atomic-structure-shells",
        question: "When a magnesium atom (2,8,2) forms a Mg²⁺ ion, what is its new electronic configuration, and which noble gas has that exact same electron arrangement?",
        options: [
          "2,8,4 — matching silicon",
          "2,8,8 — matching argon",
          "2,8 — matching neon",
          "2 — matching helium",
        ],
        answerIndex: 2,
        hints: [
          "A 2+ charge means the magnesium atom LOST 2 negatively charged outer electrons.",
          "Remove the 2 outer electrons from 2,8,2 — how many total electrons remain?",
        ],
        explanation:
          "Losing its 2 outer electrons turns Mg (2,8,2) into Mg²⁺ (2,8) with 10 electrons — the same stable full-shell electronic structure as neon (Z = 10).",
      },
      {
        id: "periodic-table-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "atomic-structure-shells",
        question: "Naturally occurring chlorine consists of 75% chlorine-35 and 25% chlorine-37. What is its relative atomic mass?",
        options: [
          "36.0",
          "35.5",
          "35.25",
          "36.5",
        ],
        answerIndex: 1,
        hints: [
          "Use the weighted mean: ((75 × 35) + (25 × 37)) ÷ 100.",
          "Notice 75% is three-quarters and 25% is one-quarter — so the mean sits one-quarter of the way from 35 toward 37!",
        ],
        explanation:
          "Relative atomic mass = (0.75 × 35) + (0.25 × 37) = 26.25 + 9.25 = 35.5. The unweighted midpoint 36.0 wrongly assumes 50% of each isotope.",
      },
      {
        id: "periodic-table-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "Why do chlorine-35 and chlorine-37 have identical chemical reactions with sodium metal?",
        options: [
          "Both isotopes contain exactly 18 neutrons inside their nuclei",
          "Both isotopes have identical relative mass and identical density",
          "Neutrons directly form ionic bonds with outer sodium shells",
          "Both isotopes share the exact same electronic configuration (2,8,7)",
        ],
        answerIndex: 3,
        hints: [
          "Which subatomic particles actually take part in chemical bonding and reactions?",
          "Do isotopes differ in electrons or only in neutrons?",
        ],
        explanation:
          "Chemical properties depend on outer-shell electrons. Both ³⁵Cl and ³⁷Cl have 17 protons and 17 electrons arranged as 2,8,7, so they react identically.",
      },
      {
        id: "periodic-table-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mendeleev-layout",
        question: "Element Q sits directly below silicon (Group 4, Period 3) in Mendeleev's table. Knowing silicon forms the oxide SiO₂, what formula did Mendeleev predict for Q's oxide (germanium oxide)?",
        options: [
          "QO₂",
          "Q₂O",
          "QO",
          "Q₂O₃",
        ],
        answerIndex: 0,
        hints: [
          "Elements in the same vertical group have the same number of outer electrons and form compounds with matching formulae.",
          "Match the ratio of element to oxygen in SiO₂.",
        ],
        explanation:
          "Because elements in Group 4 share 4 outer electrons, they form analogous dioxides: CO₂, SiO₂, and GeO₂ (QO₂). Mendeleev famously predicted GeO₂ before germanium was ever discovered!",
      },
      {
        id: "periodic-table-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group1-alkali-metals",
        question: "Rubidium (Rb) sits directly below potassium (m.p. 63 °C) and above caesium (m.p. 29 °C) in Group 1. Which prediction for rubidium is most consistent with Group 1 trends?",
        options: [
          "Melting point around 110 °C; reacts more slowly with water than sodium",
          "Melting point around 39 °C; reacts explosively with cold water",
          "Melting point around 15 °C; forms an acidic oxide with pH 2 in water",
          "Melting point around 85 °C; exists as a red-brown diatomic liquid",
        ],
        answerIndex: 1,
        hints: [
          "Interpolate the melting point between potassium at 63 °C and caesium at 29 °C.",
          "Check how reactivity changes down Group 1 past potassium.",
        ],
        explanation:
          "Melting point decreases steadily down Group 1, placing rubidium between 63 °C and 29 °C (actual value 39 °C), while reactivity increases past potassium so Rb reacts explosively with water.",
      },
      {
        id: "periodic-table-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group7-group0",
        question: "Astatine (At₂) lies directly beneath iodine (dark grey solid, m.p. 114 °C) in Group 7. Which set of predictions for astatine at 20 °C is scientifically sound?",
        options: [
          "Pale yellow gas; displaces chlorine from aqueous sodium chloride",
          "Red-brown liquid; reacts violently with water to give a lilac flame",
          "Black solid; displaced from sodium astatide by aqueous iodine",
          "Colourless monatomic gas; refuses to react with any alkali metal",
        ],
        answerIndex: 2,
        hints: [
          "Follow the trends down Group 7: colour darkens, melting point rises above 114 °C, and reactivity drops below iodine.",
          "If astatine is LESS reactive than iodine, can iodine displace astatine from NaAt?",
        ],
        explanation:
          "Down Group 7 colour darkens (grey → black), melting point rises (well above 114 °C → solid at 20 °C), and reactivity falls below iodine — so more reactive I₂ displaces At₂ from aqueous astatides.",
      },
      {
        id: "periodic-table-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group7-group0",
        question: "A student tests an unknown colourless halide salt solution (KX) with two reagents: adding chlorine water turns it brown, AND adding bromine water also causes a displacement reaction that turns it brown. What is the unknown salt KX?",
        options: [
          "Potassium iodide (KI)",
          "Potassium bromide (KBr)",
          "Potassium chloride (KCl)",
          "Potassium fluoride (KF)",
        ],
        answerIndex: 0,
        hints: [
          "BOTH chlorine AND bromine displaced a halogen from KX!",
          "Which halogen lies BELOW both chlorine and bromine in Group 7, so that both can displace it from its salt and turn the solution brown?",
        ],
        explanation:
          "Because bromine (Br₂) displaced a halogen from KX, that halogen must be LESS reactive than bromine, so it is iodine and KX is potassium iodide. Both Cl₂ and Br₂ displace brown aqueous I₂ from KI.",
      },
      {
        id: "periodic-table-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group7-group0",
        question: "Why do Group 1 reactivity and Group 7 reactivity move in OPPOSITE directions going down their groups?",
        options: [
          "Group 1 atoms get smaller down the group whereas Group 7 atoms get bigger",
          "Group 1 elements are non-metals whereas Group 7 elements are soft metals",
          "Group 1 atoms lose an outer electron whereas Group 7 atoms must gain one",
          "Group 1 nuclei have negative charges whereas Group 7 nuclei are positive",
        ],
        answerIndex: 2,
        hints: [
          "In BOTH groups, atoms get larger with more shells and weaker nuclear pull on the outer shell going down.",
          "Does weaker nuclear attraction make LOSING an electron easier or harder? Now ask the same for GAINING an electron!",
        ],
        explanation:
          "In both groups, more shells weaken the nucleus's pull on the outer shell. Weaker pull makes it EASIER for Group 1 metals to lose 1 electron (reactivity increases down) but HARDER for Group 7 halogens to attract and gain 1 electron (reactivity decreases down).",
      },
      {
        id: "periodic-table-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "When 4.6 g of sodium reacts completely with 7.1 g of chlorine gas in a sealed flask to form sodium chloride (2Na + Cl₂ → 2NaCl), what total mass of white solid sodium chloride is produced?",
        options: [
          "2.5 g",
          "11.7 g",
          "23.4 g",
          "7.1 g",
        ],
        answerIndex: 1,
        hints: [
          "Apply the Law of Conservation of Mass inside a sealed flask.",
          "Add the masses of both reactants: 4.6 + 7.1.",
        ],
        explanation:
          "No atoms enter or escape a sealed flask, so total product mass equals total reactant mass: 4.6 g + 7.1 g = 11.7 g of NaCl.",
      },
      {
        id: "periodic-table-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group7-group0",
        question: "Damp blue litmus paper is held inside a gas jar containing pale green chlorine gas (Cl₂). What exact colour sequence is observed?",
        options: [
          "Stays bright blue with no colour change",
          "Turns purple immediately then fades to green",
          "Turns bright yellow and sparks with a squeaky pop",
          "Turns red first and then bleaches completely white",
        ],
        answerIndex: 3,
        hints: [
          "Chlorine is a non-metal that dissolves in water on the damp paper to form an acidic solution first.",
          "Chlorine is also famous for its bleaching action in swimming pools and bleach.",
        ],
        explanation:
          "Chlorine dissolves in the moisture to form acidic HCl and HClO (turning blue litmus red) and then bleaches the indicator completely white — the standard chemical test for chlorine gas.",
      },
      {
        id: "periodic-table-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "Which pair of elements belongs to the SAME vertical group of the Periodic Table and therefore has similar chemical reactions?",
        options: [
          "Carbon (2,4) and nitrogen (2,5)",
          "Fluorine (2,7) and chlorine (2,8,7)",
          "Neon (2,8) and sodium (2,8,1)",
          "Lithium (2,1) and beryllium (2,2)",
        ],
        answerIndex: 1,
        hints: [
          "Look at the LAST digit (outer-shell electrons) in each electronic configuration.",
          "Which pair shares the exact same number of outer-shell electrons?",
        ],
        explanation:
          "Fluorine (2,7) and chlorine (2,8,7) both have 7 outer-shell electrons, placing them in Group 7 with matching chemical behaviour. All other pairs sit in different groups: carbon/nitrogen and lithium/beryllium are neighbours in Period 2, while neon (Group 0, Period 2) and sodium (Group 1, Period 3) are in different periods.",
      },
      {
        id: "periodic-table-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group7-group0",
        question: "At −190 °C, which of the following noble gases is a LIQUID? (Boiling points: He −269 °C, Ne −246 °C, Ar −186 °C; melting point of Ar is −189 °C; Kr melts at −157 °C.)",
        options: [
          "None — He and Ne are gases while Ar and Kr are both solids at −190 °C",
          "Argon only, because −190 °C lies halfway between −189 °C and −186 °C",
          "Neon only, because −190 °C is cooler than −246 °C",
          "Krypton only, because −190 °C is warmer than −157 °C",
        ],
        answerIndex: 0,
        hints: [
          "Be super careful with negative temperatures! −190 °C is COLDER (more negative) than −189 °C and −157 °C, and WARMER than −246 °C and −269 °C!",
          "Check each gas against its m.p. and b.p. on a number line.",
        ],
        explanation:
          "On the number line, −190 °C > −246 °C (so He and Ne are gases), while −190 °C < −189 °C (so Ar is already frozen solid!) and −190 °C < −157 °C (Kr is solid). Thus none of them is liquid at −190 °C.",
      },
      {
        id: "periodic-table-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mendeleev-layout",
        question: "Why does sodium oxide (Na₂O) dissolve in water to give pH 13 while sulfur dioxide (SO₂) dissolves in water to give pH 3?",
        options: [
          "Sodium is a noble gas whereas sulfur is a Group 1 alkali metal",
          "All solid oxides are acidic while all gaseous oxides are alkaline",
          "Water always neutralises sulfur oxides into strong alkali hydroxides",
          "Metals typically form basic/alkaline oxides while non-metals form acidic oxides",
        ],
        answerIndex: 3,
        hints: [
          "Classify sodium and sulfur as metal vs non-metal.",
          "Recall the general rule linking metal/non-metal oxides to pH.",
        ],
        explanation:
          "Sodium is a metal (its soluble oxide reacts with water to form alkaline NaOH, pH 13), whereas sulfur is a non-metal (its oxide forms acidic sulfurous acid in water, pH 3 — a major cause of acid rain).",
      },
      {
        id: "periodic-table-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group1-alkali-metals",
        question: "In the balanced equation 2K + 2H₂O → 2KOH + H₂, how many molecules of hydrogen gas (H₂) are formed when 12 atoms of potassium react completely with excess water?",
        options: [
          "12 molecules of H₂",
          "24 molecules of H₂",
          "6 molecules of H₂",
          "3 molecules of H₂",
        ],
        answerIndex: 2,
        hints: [
          "Read the ratio from the balanced equation: 2 K atoms produce 1 H₂ molecule.",
          "Divide 12 potassium atoms by 2.",
        ],
        explanation:
          "The 2 : 1 ratio in 2K + 2H₂O → 2KOH + H₂ shows every 2 potassium atoms generate 1 H₂ molecule. Therefore 12 potassium atoms produce 12 ÷ 2 = 6 molecules of H₂.",
      },
      {
        id: "periodic-table-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "atomic-structure-shells",
        question: "A sample of gallium consists of 60% gallium-69 and 40% gallium-71. What is its relative atomic mass (Aᵣ)?",
        options: [
          "70.0",
          "70.2",
          "69.4",
          "69.8",
        ],
        answerIndex: 3,
        hints: [
          "Apply the weighted average formula: ((%₁ × mass₁) + (%₂ × mass₂)) ÷ 100.",
          "Calculate (60 × 69) + (40 × 71), then divide the sum by 100.",
        ],
        explanation:
          "Relative atomic mass = ((60 × 69) + (40 × 71)) ÷ 100 = (4140 + 2840) ÷ 100 = 69.8. Choosing 70.0 wrongly takes an unweighted 50/50 midpoint, while 70.2 swaps the two percentages to weight gallium-71 more heavily.",
      },
      {
        id: "periodic-table-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mendeleev-layout",
        question: "Aluminium (directly above gallium) has a density of 2.7 g/cm³ and indium (directly below gallium) has a density of 7.3 g/cm³. Using the midpoint of these two values, what is the estimated density of gallium?",
        options: [
          "5.0 g/cm³",
          "4.6 g/cm³",
          "10.0 g/cm³",
          "3.65 g/cm³",
        ],
        answerIndex: 0,
        hints: [
          "Find the arithmetic mean (midpoint) of the element directly above and directly below.",
          "Add 2.7 + 7.3 first, then divide by 2.",
        ],
        explanation:
          "Taking the midpoint gives (2.7 + 7.3) ÷ 2 = 10.0 ÷ 2 = 5.0 g/cm³. This is only a rough estimate: Mendeleev also used the elements on each side and predicted about 5.9, very close to the true value. Students often subtract instead of averaging (7.3 − 2.7 = 4.6) or forget to divide the sum 10.0 by 2.",
      },
      {
        id: "periodic-table-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group1-alkali-metals",
        question: "Caesium (Cs, Group 1) has a melting point of 29 °C. On a warm 32 °C afternoon in Singapore, what physical state would pure caesium have inside a sealed glass tube, and how would it react if exposed to cold water?",
        options: [
          "Hard grey solid; fizzes more slowly than lithium to form caesium oxide",
          "Liquid metal; reacts explosively to form caesium hydroxide and hydrogen",
          "Pale yellow gas; shows no reaction because its outer shell is already full",
          "Brittle dark solid; sinks and turns universal indicator bright red",
        ],
        answerIndex: 1,
        hints: [
          "Compare the ambient temperature of 32 °C with caesium's melting point of 29 °C.",
          "Caesium sits below potassium and rubidium in Group 1, where reactivity keeps rising.",
        ],
        explanation:
          "Because 32 °C is above its 29 °C melting point, caesium melts into a liquid metal on a warm day, and sitting near the bottom of Group 1 makes it react explosively with cold water to produce alkaline CsOH and H₂. A classic trap is assuming all metals must be solid at 32 °C or form oxides rather than hydroxides in water.",
      },
      {
        id: "periodic-table-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "atomic-structure-shells",
        question: "A chloride ion (Cl⁻, atomic number 17) and a potassium ion (K⁺, atomic number 19) both reach the electronic configuration 2,8,8. Why are they still ions of two completely different elements?",
        options: [
          "Cl⁻ has 18 electrons whereas K⁺ has 20 electrons in its outer shell",
          "Cl⁻ has more occupied electron shells than K⁺ after gaining an electron",
          "K⁺ contains zero neutrons whereas Cl⁻ contains 18 neutrons in its nucleus",
          "Cl⁻ still has 17 protons in its nucleus whereas K⁺ still has 19 protons",
        ],
        answerIndex: 3,
        hints: [
          "Which subatomic particle uniquely defines an element's identity?",
          "Do chemical reactions and ion formation ever change the nucleus of an atom?",
        ],
        explanation:
          "An element is uniquely defined by its proton (atomic) number, which never changes during ion formation: Cl⁻ has 17 protons and K⁺ has 19 protons even though both hold 18 electrons (2,8,8). A common misconception is thinking that gaining or losing electrons turns an atom into a noble gas.",
      },
      {
        id: "periodic-table-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group7-group0",
        question: "In the balanced displacement equation Cl₂ + 2KI → 2KCl + I₂, if 14 molecules of Cl₂ react completely with excess potassium iodide solution, what quantities of products are formed?",
        options: [
          "7 molecules of I₂ and 14 formula units of KCl",
          "28 molecules of I₂ and 14 formula units of KCl",
          "14 molecules of I₂ and 28 formula units of KCl",
          "28 molecules of I₂ and 28 formula units of KCl",
        ],
        answerIndex: 2,
        hints: [
          "Read the balancing ratio from Cl₂ + 2KI → 2KCl + I₂: every 1 Cl₂ produces 2 KCl and 1 I₂.",
          "Multiply the 1 : 2 : 1 ratio by 14.",
        ],
        explanation:
          "The balanced equation gives a 1 Cl₂ : 2 KCl : 1 I₂ ratio, so 14 molecules of Cl₂ yield 14 molecules of I₂ and 14 × 2 = 28 formula units of KCl. Doubling I₂ to 28 forgets that I₂ already contains two iodine atoms per molecule.",
      },
    ],
  },

  // =========================================================================
  // PAPER 4: Atomic Structure, Shells, Isotopes & Ions (20 MCQs)
  // =========================================================================
  {
    id: "periodic-table-m4",
    title: "MCQ Paper 4 — Atomic Structure, Shells, Isotopes & Mendeleev",
    questions: [
      {
        id: "periodic-table-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "atomic-structure-shells",
        question: "Which subatomic particles account for almost the entire mass of an atom, and where are they located?",
        options: [
          "Protons and electrons, orbiting in outer shells",
          "Protons and neutrons, packed inside the central nucleus",
          "Neutrons and electrons, spread evenly through the shells",
          "Electrons only, spinning rapidly around the empty centre",
        ],
        answerIndex: 1,
        hints: [
          "Compare the relative masses: proton = 1, neutron = 1, electron ≈ 1/1836 (negligible).",
        ],
        explanation:
          "Protons and neutrons each have a relative mass of 1 and sit inside the tiny, dense central nucleus, while electrons have negligible mass (about 1/1836). Students sometimes include electrons in mass calculations, wrongly treating them as weighing 1 like protons.",
      },
      {
        id: "periodic-table-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "atomic-structure-shells",
        question: "A neutral atom of beryllium contains 4 protons, 5 neutrons, and 4 electrons. Which pair of key numbers should appear on beryllium's Periodic Table tile?",
        options: [
          "Atomic number 5 and mass number 9",
          "Atomic number 4 and mass number 13",
          "Atomic number 9 and mass number 4",
          "Atomic number 4 and mass number 9",
        ],
        answerIndex: 3,
        hints: [
          "Atomic number counts protons only, while mass number counts protons + neutrons inside the nucleus.",
          "Remember electrons have negligible mass and are NOT added into the mass number.",
        ],
        explanation:
          "Atomic number equals the proton count (4) and mass number equals protons + neutrons (4 + 5 = 9). Writing mass number 13 wrongly adds the 4 electrons (4 + 5 + 4), while choosing atomic number 5 confuses neutrons with protons.",
      },
      {
        id: "periodic-table-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "On one wall chart sodium is printed with 23 at the top and 11 at the bottom, while in a textbook 11 is at the top and 23 is at the bottom. How can you always identify the atomic number reliably?",
        options: [
          "The atomic number is always the smaller of the two numbers on an element tile",
          "The atomic number is always the top number on every printed Periodic Table",
          "The atomic number is always the larger number because protons outweigh neutrons",
          "The atomic number is always an even number while mass number is always odd",
        ],
        answerIndex: 0,
        hints: [
          "Compare what each number counts: atomic number = protons; mass number = protons + neutrons.",
          "Can protons alone ever be greater than protons + neutrons?",
        ],
        explanation:
          "Because mass number equals protons plus neutrons while atomic number counts only protons, the atomic number is always the smaller number (except hydrogen-1 where both are 1). Memorising 'top equals atomic number' fails whenever different exam boards flip the layout.",
      },
      {
        id: "periodic-table-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "Which neutral atom has equal numbers of protons, neutrons, and electrons that add up to a grand total of 36 subatomic particles?",
        options: [
          "Carbon-12 (atomic number 6)",
          "Oxygen-16 (atomic number 8)",
          "Magnesium-24 (atomic number 12)",
          "Silicon-28 (atomic number 14)",
        ],
        answerIndex: 2,
        hints: [
          "If protons, neutrons, and electrons are all equal and sum to 36, divide 36 by 3.",
          "Which element has atomic number 12 and mass number 24?",
        ],
        explanation:
          "Magnesium-24 has 12 protons, 12 neutrons (24 − 12), and 12 electrons, giving 12 + 12 + 12 = 36 subatomic particles in total. Students who forget to count electrons wrongly look for mass number 36, whereas oxygen-16 only totals 24 and silicon-28 totals 42.",
      },
      {
        id: "periodic-table-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "Calcium (atomic number 20) sits directly below magnesium (2,8,2) in the same vertical group. Using the 2, 8, 8, 2 shell rule, how are calcium's 20 electrons arranged?",
        options: [
          "2, 8, 10 (3 shells, 10 outer electrons)",
          "2, 8, 8, 2 (4 shells, 2 outer electrons)",
          "2, 8, 8, 1 (4 shells, 1 outer electron)",
          "2, 8, 6, 4 (4 shells, 4 outer electrons)",
        ],
        answerIndex: 1,
        hints: [
          "Sitting directly below magnesium (3 shells, 2 outer electrons) adds one more full shell while keeping 2 outer electrons.",
          "Check that the shell numbers obey 2, 8, 8, 2 and add up to exactly 20.",
        ],
        explanation:
          "Calcium's 20 electrons fill shells as 2,8,8,2 — giving 4 occupied shells (Period 4) and 2 outer electrons matching magnesium in Group 2. Writing 2,8,10 breaks the Year 9/GCSE 2,8,8,2 rule, while 2,8,8,1 sums to only 19 (potassium).",
      },
      {
        id: "periodic-table-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "A student writes the electronic configuration of a neutral oxygen atom (atomic number 8) as 2, 4, 2. Which shell-filling rule did the student break?",
        options: [
          "Inner shells must fill completely (2nd shell holds 8) before a 3rd shell begins",
          "The first shell must hold 4 electrons before the second shell receives any",
          "Total electrons should add up to the mass number 16 instead of 8",
          "Non-metal atoms always place all of their electrons into the outermost shell",
        ],
        answerIndex: 0,
        hints: [
          "Count how many electrons the 2nd shell can hold before electrons enter the 3rd shell.",
          "With 8 electrons total and 2 in shell 1, how many remain for shell 2?",
        ],
        explanation:
          "Shells fill strictly from the inside outwards: after 2 electrons fill shell 1, the remaining 6 electrons all fit inside shell 2 (capacity 8), giving 2,6. Starting a 3rd shell while shell 2 holds only 4 breaks the inside-out filling rule; total electrons also equal atomic number (8), not mass number (16).",
      },
      {
        id: "periodic-table-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "A single atomic particle contains 9 protons, 10 neutrons, and 10 electrons. How should this particle be identified?",
        options: [
          "A neutral neon atom (Ne)",
          "A positive fluorine ion (F⁺)",
          "A neutral fluorine atom (F)",
          "A negative fluoride ion (F⁻)",
        ],
        answerIndex: 3,
        hints: [
          "Use the number of protons (9) to identify the element first — never use the electron count!",
          "Compare total positive charge (+9) with total negative charge (−10).",
        ],
        explanation:
          "9 protons uniquely identifies the element as fluorine (Z = 9), and having 10 electrons (+9 − 10 = −1) makes it a fluoride ion, F⁻. Calling it neutral neon is a major trap caused by looking at the 10 electrons instead of the 9 protons.",
      },
      {
        id: "periodic-table-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "Atom J has 11 protons, 12 neutrons, and 11 electrons. Atom K has 11 protons, 13 neutrons, and 11 electrons. Which statement about J and K is correct?",
        options: [
          "They are different elements because their mass numbers are 23 and 24",
          "They react differently with water because K has one extra neutron",
          "They are isotopes of sodium with identical chemical properties",
          "Atom K is a negatively charged sodium ion because it is heavier than J",
        ],
        answerIndex: 2,
        hints: [
          "Check which particle count is identical in both atoms and which particle count differs.",
          "Recall how electronic configuration (2,8,1 in both) governs chemical reactions.",
        ],
        explanation:
          "Both atoms have 11 protons (sodium) and 11 electrons (2,8,1) but different neutron numbers (12 vs 13), making them isotopes of sodium with identical chemical properties. Thinking an extra neutron changes the element or gives a negative charge confuses neutrons (charge 0) with protons (+1) or electrons (−1).",
      },
      {
        id: "periodic-table-m4-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "atomic-structure-shells",
        question: "When an aluminium atom (atomic number 13, configuration 2,8,3) reacts with chlorine, it forms an Al³⁺ ion. How many protons and electrons does one Al³⁺ ion contain?",
        options: [
          "13 protons and 10 electrons",
          "13 protons and 16 electrons",
          "10 protons and 10 electrons",
          "16 protons and 13 electrons",
        ],
        answerIndex: 0,
        hints: [
          "Does forming an ion change the number of protons inside the nucleus?",
          "A 3+ charge means the atom LOST 3 negatively charged outer electrons.",
        ],
        explanation:
          "Aluminium keeps all 13 protons in its nucleus and loses its 3 outer electrons to leave 13 − 3 = 10 electrons (2,8), giving net charge +13 − 10 = +3. Choosing 16 electrons is the classic sign-reversal trap (adding 3 instead of subtracting 3 for a positive charge).",
      },
      {
        id: "periodic-table-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "atomic-structure-shells",
        question: "Element R is in Period 2, Group 7 and Element T is in Period 3, Group 1. What is the difference between their atomic numbers?",
        options: [
          "1",
          "2",
          "6",
          "8",
        ],
        answerIndex: 1,
        hints: [
          "Write the electronic configuration of R (2 shells, 7 outer electrons) and T (3 shells, 1 outer electron).",
          "Sum each configuration to get the atomic numbers, then subtract.",
        ],
        explanation:
          "Element R is 2,7 (atomic number 9, fluorine) and Element T is 2,8,1 (atomic number 11, sodium), so the difference is 11 − 9 = 2 (neon sits between them at Z = 10). Answering 6 wrongly subtracts the Group numbers (7 − 1) instead of finding the atomic numbers.",
      },
      {
        id: "periodic-table-m4-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "atomic-structure-shells",
        question: "Naturally occurring lithium has a relative atomic mass of 6.9 and consists solely of two isotopes: lithium-6 and lithium-7. What can you immediately deduce about their natural abundances?",
        options: [
          "Both isotopes are present in an exact 50% and 50% equal mixture",
          "Lithium-6 makes up about 90% of the sample while lithium-7 makes up about 10%",
          "Every individual lithium atom contains exactly 3.9 neutrons inside its nucleus",
          "Lithium-7 is far more abundant than lithium-6 (roughly 90% lithium-7 and 10% lithium-6)",
        ],
        answerIndex: 3,
        hints: [
          "Compare 6.9 with the two isotope masses (6 and 7) — which whole number does 6.9 sit much closer to?",
          "Check ((10 × 6) + (90 × 7)) ÷ 100 to verify the weighted mean!",
        ],
        explanation:
          "Because the weighted mean 6.9 lies nine-tenths of the way from 6 to 7, lithium-7 must be far more abundant — about 90% Li-7 and 10% Li-6, giving ((10 × 6) + (90 × 7)) ÷ 100 = 6.9. An equal 50/50 split would give 6.5, and individual atoms can never hold fractional neutrons like 3.9.",
      },
      {
        id: "periodic-table-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "Why do chemical reactions involve ONLY the electrons in an atom's outermost shell rather than electrons in inner shells?",
        options: [
          "Inner-shell electrons carry a positive charge that repels other atoms",
          "Inner-shell electrons weigh 1 unit each and stay welded to neutrons",
          "Inner shells are buried deep inside and tightly held by the nucleus",
          "Outer-shell electrons exist only after an element is heated in oxygen",
        ],
        answerIndex: 2,
        hints: [
          "Compare the distance from the positive nucleus for inner-shell electrons versus outer-shell electrons.",
          "Which electrons sit on the outside edge where colliding atoms actually interact?",
        ],
        explanation:
          "Inner-shell electrons lie close to the positive nucleus and are held very tightly by electrostatic attraction, so only the exposed outermost-shell electrons are lost, gained, or shared during reactions. Inner electrons still carry a −1 charge and negligible mass, just like outer electrons.",
      },
      {
        id: "periodic-table-m4-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mendeleev-layout",
        question: "Approximately what fraction of all elements on the modern Periodic Table are classified as metals?",
        options: [
          "About one-quarter",
          "About three-quarters",
          "About one-half",
          "Fewer than one-tenth",
        ],
        answerIndex: 1,
        hints: [
          "Picture the stepped diagonal line near boron/aluminium — metals fill everything to its left and across the centre.",
        ],
        explanation:
          "Around three-quarters of all known chemical elements are metals, occupying the entire left side and central transition-metal block of the Periodic Table. Students often guess one-half because familiar gases such as oxygen and nitrogen make non-metals seem more numerous than they are.",
      },
      {
        id: "periodic-table-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mendeleev-layout",
        question: "Most non-metals have low melting points, yet carbon (as diamond or graphite) is a famous exception. What physical property does solid carbon share with typical metals?",
        options: [
          "A very high melting point",
          "High malleability when hammered",
          "Forming basic oxides in water",
          "High ductility when drawn into wires",
        ],
        answerIndex: 0,
        hints: [
          "Check the Metals vs Non-Metals comparison table for the melting-point exception.",
          "Think about whether diamond or graphite bends like copper or melts easily like sulfur.",
        ],
        explanation:
          "Unlike most non-metals (which are gases or low-melting solids), carbon in diamond and graphite has an exceptionally high melting point. However, solid carbon is still brittle rather than malleable or ductile, and burns to form acidic carbon dioxide (CO₂), not a basic oxide.",
      },
      {
        id: "periodic-table-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mendeleev-layout",
        question: "Why do elements on the left of the Periodic Table behave as metals that form positive ions, whereas elements on the top right behave as non-metals that form negative ions or share electrons?",
        options: [
          "Left-side atoms have more neutrons so their nuclei attract extra electrons easily",
          "Top-right atoms have fewer protons so they cannot hold onto their inner shells",
          "Left-side atoms have 1–3 outer electrons (easier to lose), while top-right atoms have 5–7 (easier to gain or share)",
          "Left-side atoms have full outer shells while top-right atoms have empty shells",
        ],
        answerIndex: 2,
        hints: [
          "Compare how many outer electrons sit in Groups 1–3 versus Groups 5–7.",
          "Is it energetically easier to lose 1–3 electrons or gain 5–7 electrons?",
        ],
        explanation:
          "Atoms on the left hold only 1–3 outer electrons, so losing them requires far less energy and forms positive cations; atoms on the top right hold 5–7 outer electrons, making it much easier to gain or share electrons. Group 0 (not the left side) has full outer shells.",
      },
      {
        id: "periodic-table-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mendeleev-layout",
        question: "Between 1869 and 1871 Dmitri Mendeleev predicted two undiscovered elements he nicknamed eka-aluminium and eka-silicon. Which pair of real elements later filled those exact gaps?",
        options: [
          "Lithium and potassium",
          "Chlorine and bromine",
          "Helium and argon",
          "Gallium and germanium",
        ],
        answerIndex: 3,
        hints: [
          "Look one Period directly below aluminium (Group 3) and directly below silicon (Group 4).",
          "Recall the two elements discovered in 1875 and 1886 that confirmed Mendeleev's predictions.",
        ],
        explanation:
          "Gallium (discovered 1875, sitting under aluminium) and germanium (discovered 1886, sitting under silicon) matched Mendeleev's predicted atomic masses, densities, and oxide formulae with remarkable precision. Confusing them with Group 1, 7, or 0 elements misses where the gaps sat.",
      },
      {
        id: "periodic-table-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mendeleev-layout",
        question: "A dark grey solid element shatters into powder when tapped with a hammer, yet completes an electrical circuit and lights a bulb. Which element matches BOTH observations?",
        options: [
          "Carbon (graphite)",
          "Solid sulfur",
          "Solid copper",
          "Solid iodine",
        ],
        answerIndex: 0,
        hints: [
          "Shattering when tapped means it is brittle (a non-metal property).",
          "Which single non-metal breaks the insulator rule and conducts electricity well?",
        ],
        explanation:
          "Graphite (a form of carbon) is a brittle dark grey non-metal that conducts electricity because of delocalised electrons between its layers. Picking copper ignores the shattering/brittle clue (copper is malleable), while sulfur and iodine are electrical insulators.",
      },
      {
        id: "periodic-table-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mendeleev-layout",
        question: "Magnesium burns in oxygen to form magnesium oxide (MgO), while nitrogen reacts with oxygen to form nitrogen dioxide (NO₂). What pH ranges would you expect when each oxide reacts with water?",
        options: [
          "Both MgO and NO₂ give neutral solutions with pH 7",
          "MgO gives an acidic solution (pH < 7); NO₂ gives an alkaline solution (pH > 7)",
          "MgO gives a basic/alkaline solution (pH > 7); NO₂ gives an acidic solution (pH < 7)",
          "Both MgO and NO₂ give strongly alkaline solutions with pH 13",
        ],
        answerIndex: 2,
        hints: [
          "Identify whether magnesium and nitrogen sit on the metal side or non-metal side of the stepped line.",
          "Match metal oxide → basic/alkaline (pH > 7) and non-metal oxide → acidic (pH < 7).",
        ],
        explanation:
          "Magnesium is a Group 2 metal so MgO forms a basic/alkaline solution (pH > 7), whereas nitrogen is a Group 5 non-metal so NO₂ dissolves to form an acidic solution (pH < 7). Reversing the two pH ranges is the classic metal-oxide vs non-metal-oxide trap.",
      },
      {
        id: "periodic-table-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mendeleev-layout",
        question: "Element W sits directly below sulfur (Group 6, Period 3) and directly above tellurium (52 protons) on the Periodic Table. Which prediction about Element W is most consistent with its position?",
        options: [
          "It has 4 outer electrons and reacts violently with cold water to give a lilac flame",
          "It has 6 outer electrons, lies on the non-metal side, and forms an acidic oxide",
          "It has a full outer shell of 8 electrons and exists as a colourless monatomic gas",
          "It has 1 outer electron, conducts electricity like copper, and forms a basic oxide",
        ],
        answerIndex: 1,
        hints: [
          "Elements in the same vertical group share the same outer-shell electron count.",
          "Sulfur is a Group 6 non-metal that forms acidic sulfur dioxide (SO₂).",
        ],
        explanation:
          "Sitting in Group 6 directly beneath sulfur gives Element W (selenium) 6 outer-shell electrons and non-metal character, so it forms an acidic oxide just like sulfur. Describing Group 1 alkali-metal or Group 0 noble-gas traits confuses vertical families.",
      },
      {
        id: "periodic-table-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mendeleev-layout",
        question: "Moving step by step from left to right across Period 3 (from sodium to argon), why do the elements shift from reactive metals to reactive non-metals and finally an unreactive noble gas?",
        options: [
          "Each step adds a new electron shell while keeping outer electrons fixed at 1",
          "Each step removes a proton from the nucleus until zero charge remains",
          "Each step replaces solid metallic atoms with heavier radioactive isotopes",
          "Each step adds one proton to the nucleus and one electron to the 3rd shell, until it holds 8",
        ],
        answerIndex: 3,
        hints: [
          "Compare configurations across Period 3: Na (2,8,1) → Mg (2,8,2) → ... → Cl (2,8,7) → Ar (2,8,8).",
          "Notice what stays constant (number of shells) and what increases by 1 each box.",
        ],
        explanation:
          "Across Period 3, every element has 3 occupied shells, and each box to the right increases atomic number by 1 — adding one electron to the 3rd shell from 1 (reactive metal Na) to 7 (reactive non-metal Cl) to a full 8 (inert Ar). Adding a new shell happens going DOWN a group, not across a period.",
      },
    ],
  },

  // =========================================================================
  // PAPER 5: Group 1 Alkali Metals & Periodic Reactivity (20 MCQs)
  // =========================================================================
  {
    id: "periodic-table-m5",
    title: "MCQ Paper 5 — Group 1 Alkali Metals & Periodic Reactivity",
    questions: [
      {
        id: "periodic-table-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "group1-alkali-metals",
        question: "Which physical properties make Group 1 alkali metals very unusual compared with typical metals like iron or copper?",
        options: [
          "They are hard, extremely dense, and melt only above 1500 °C",
          "They are brittle coloured powders that cannot conduct electricity",
          "They are soft enough to cut with a knife, with low density and low melting points",
          "They are colourless monatomic gases that do not tarnish in dry air",
        ],
        answerIndex: 2,
        hints: [
          "Think about how a teacher prepares a piece of sodium before dropping it into water.",
        ],
        explanation:
          "Unlike typical transition metals such as iron or copper, Group 1 metals are soft enough to slice with a knife, have very low densities (Li, Na, and K float on water), and have low melting points. Students often forget that Group 1 metals are exceptions to the usual 'high density and high melting point' metal rule.",
      },
      {
        id: "periodic-table-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "group1-alkali-metals",
        question: "Why are lithium, sodium, potassium, rubidium, and caesium known as the 'alkali metals'?",
        options: [
          "They react with water to form alkaline metal hydroxide solutions (pH 13–14)",
          "They are mined exclusively from strongly acidic rainwater lakes",
          "They neutralise acids without forming any gas or metal compound",
          "They turn universal indicator bright red whenever dropped into water",
        ],
        answerIndex: 0,
        hints: [
          "Think about the pH of the LiOH, NaOH, or KOH solution left behind after their reaction with water.",
        ],
        explanation:
          "Group 1 metals react with cold water to produce dissolved metal hydroxides (such as LiOH, NaOH, and KOH), which are strong alkalis with pH 13–14. A common misconception is assuming their oxides or water reactions make acidic solutions (red indicator).",
      },
      {
        id: "periodic-table-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "What ion charge does EVERY Group 1 alkali metal form when it reacts chemically, and why?",
        options: [
          "A −1 ion, because each atom gains one extra electron into its outer shell",
          "A +2 ion, because each atom loses two electrons from its inner shell",
          "A 0 charge, because each atom shares electrons only with itself",
          "A +1 ion, because each atom loses its single outer-shell electron",
        ],
        answerIndex: 3,
        hints: [
          "Check the outer-shell electron count of Li (2,1), Na (2,8,1), and K (2,8,8,1).",
          "Remember that losing 1 negatively charged electron leaves 1 extra positive proton.",
        ],
        explanation:
          "Every Group 1 atom has 1 outer-shell electron, which it loses to expose a full inner shell, forming a +1 ion (Li⁺, Na⁺, K⁺). Confusing electron loss with a −1 charge is a frequent sign error because students forget electrons are negative.",
      },
      {
        id: "periodic-table-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "How do softness and density generally change as you move DOWN Group 1 from lithium to caesium?",
        options: [
          "Metals become harder and density steadily decreases down the group",
          "Metals become softer and density generally increases down the group",
          "Metals become harder and density stays fixed below 0.5 g/cm³",
          "Metals become softer and density drops to zero at caesium",
        ],
        answerIndex: 1,
        hints: [
          "Lithium is slightly harder to cut than sodium and potassium.",
          "Think about heavier atoms packing more mass into each atom going down Group 1.",
        ],
        explanation:
          "Moving down Group 1, the alkali metals become progressively softer to cut (matching their falling melting points) while their density generally increases as atomic mass rises steeply. Assuming density decreases just because melting point decreases is a common trend mix-up.",
      },
      {
        id: "periodic-table-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "A teacher slices a cube of lithium and a cube of sodium on a white tile. Both freshly exposed faces gleam silver before turning dull grey. Which metal tarnishes faster and why?",
        options: [
          "Lithium tarnishes faster because it has fewer shells and reacts more violently",
          "Both tarnish at the exact same speed because both have 1 outer electron",
          "Sodium tarnishes faster because it is lower in Group 1 and reacts faster with oxygen",
          "Lithium tarnishes faster because sodium cannot react with oxygen at 20 °C",
        ],
        answerIndex: 2,
        hints: [
          "Tarnishing is a chemical reaction between the exposed metal surface and oxygen gas in air.",
          "Compare the positions of lithium and sodium in Group 1 to see which loses its outer electron more easily.",
        ],
        explanation:
          "Tarnishing occurs as alkali metals react with oxygen in air to form dull metal oxides, and because reactivity increases down Group 1, sodium (3 shells) loses its outer electron more easily and tarnishes faster than lithium (2 shells). Having the same outer-electron count gives similar reactions, not identical reaction speeds.",
      },
      {
        id: "periodic-table-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "Which balanced symbol equation correctly represents potassium reacting with cold water?",
        options: [
          "K + H₂O → KO + H₂",
          "K + H₂O → KOH + H",
          "2K + H₂O → K₂O + H₂",
          "2K + 2H₂O → 2KOH + H₂",
        ],
        answerIndex: 3,
        hints: [
          "Remember the two products are potassium hydroxide (KOH) and diatomic hydrogen gas (H₂).",
          "Check that K, H, and O atom counts match on both sides of the arrow.",
        ],
        explanation:
          "Potassium reacts with cold water in the standard Group 1 ratio 2 : 2 : 2 : 1 to form potassium hydroxide and diatomic hydrogen: 2K + 2H₂O → 2KOH + H₂. Writing KO or K₂O mistakenly gives an oxide instead of a hydroxide, while writing H forgets that hydrogen is diatomic H₂.",
      },
      {
        id: "periodic-table-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "A teacher drops a small piece of an unknown Group 1 metal onto cold water. It floats, melts into a silvery sphere, whizzes rapidly across the surface, fizzes vigorously, and does NOT ignite with a lilac flame. Which metal was tested?",
        options: [
          "Lithium (Li)",
          "Sodium (Na)",
          "Potassium (K)",
          "Rubidium (Rb)",
        ],
        answerIndex: 1,
        hints: [
          "Compare the three benchmark observations: steady solid fizz (Li), molten silvery ball (Na), lilac flame (K).",
          "Use the melting-into-a-ball clue and the absence of a lilac flame to narrow it down.",
        ],
        explanation:
          "Sodium melts at just 98 °C, so it floats, melts into a silvery ball, whizzes rapidly, and fizzes vigorously without spontaneously igniting with a lilac flame. Lithium melts at 181 °C so it stays solid and moves slowly, whereas potassium ignites with a lilac flame and rubidium explodes.",
      },
      {
        id: "periodic-table-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "Why is lithium chosen over heavier alkali metals for rechargeable batteries in smartphones and electric vehicles?",
        options: [
          "It is the lightest metal on Earth (0.53 g/cm³) and readily releases its outer electron",
          "It is completely unreactive with water and air because it has a full outer shell",
          "It is a liquid at 20 °C so it flows freely through copper battery wires",
          "It has the highest density in Group 1 so it stores more weight per cell",
        ],
        answerIndex: 0,
        hints: [
          "Portable phones and EVs need batteries that are as lightweight as possible.",
          "Lithium sits at the very top of Group 1 with only 3 protons and 1 outer electron.",
        ],
        explanation:
          "Sitting at the top of Group 1, lithium is the lightest metal on Earth (density 0.53 g/cm³) while still readily giving up its single outer electron, making lithium-ion batteries compact and lightweight. Lithium is definitely still reactive (not inert) and solid up to 181 °C.",
      },
      {
        id: "periodic-table-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "What is formed when heated sodium metal is lowered into a gas jar filled with pale green chlorine gas?",
        options: [
          "A colourless alkaline solution of sodium hydroxide and hydrogen gas",
          "A red-brown liquid layer of bromine floating on sodium oxide",
          "A white ionic solid deposit of sodium chloride (NaCl)",
          "A dark grey solid mixture of unreactive argon and sodium",
        ],
        answerIndex: 2,
        hints: [
          "Recall the equation for an alkali metal reacting directly with chlorine gas: 2Na + Cl₂ → ?",
          "Think of everyday table salt!",
        ],
        explanation:
          "Sodium reacts vigorously with chlorine gas according to 2Na + Cl₂ → 2NaCl to produce a white ionic solid, sodium chloride. Mentioning sodium hydroxide or hydrogen confuses the chlorine reaction with the reaction of sodium in water.",
      },
      {
        id: "periodic-table-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "A student writes four statements comparing sodium (2,8,1) and lithium (2,1). Which statement contains a scientific ERROR?",
        options: [
          "Sodium reacts more vigorously because it gains 1 outer electron more easily than lithium",
          "Sodium has 3 occupied electron shells compared with only 2 occupied shells in lithium",
          "Sodium's outer electron experiences greater shielding by inner shells than lithium's",
          "Electrostatic attraction between the nucleus and outer electron is weaker in sodium",
        ],
        answerIndex: 0,
        hints: [
          "Read each statement carefully to spot whether it describes Group 1 electron LOSS or Group 7 electron GAIN.",
          "Check what Group 1 metals actually do with their 1 outer electron.",
        ],
        explanation:
          "Group 1 alkali metals react by LOSING their single outer electron to form +1 ions — never by gaining an electron! Saying sodium gains an electron is one of the most common exam mistakes when students mix up Group 1 and Group 7 reactivity explanations.",
      },
      {
        id: "periodic-table-m5-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group1-alkali-metals",
        question: "Suppose 3.5 g of lithium reacts with 80.0 g of water in an open beaker sitting on a balance. After fizzing stops, the balance reads 83.0 g. Why did the reading drop by 0.5 g?",
        options: [
          "0.5 g of lithium atoms were destroyed during the exothermic chemical reaction",
          "0.5 g of hydrogen gas (H₂) formed and escaped into the air from the open beaker",
          "0.5 g of lithium hydroxide sank into the balance pan and stopped weighing anything",
          "0.5 g of oxygen gas dissolved out of the air and reduced the mass of the solution",
        ],
        answerIndex: 1,
        hints: [
          "Start by adding the starting masses: 3.5 g + 80.0 g = 83.5 g.",
          "By the Law of Conservation of Mass, atoms are never destroyed — so where did the missing 0.5 g go?",
        ],
        explanation:
          "Starting mass was 3.5 + 80.0 = 83.5 g, and the 0.5 g drop occurred because 0.5 g of hydrogen gas (H₂) escaped into the surrounding air from the open beaker. Claiming atoms were destroyed violates the Law of Conservation of Mass.",
      },
      {
        id: "periodic-table-m5-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group1-alkali-metals",
        question: "Francium (Fr) sits at the bottom of Group 1 directly beneath caesium (m.p. 29 °C). Which prediction for francium best matches Group 1 trends?",
        options: [
          "Melting point above 181 °C; reacts more gently with cold water than lithium",
          "Melting point around 98 °C; sinks without reacting and turns indicator yellow",
          "Melting point around 63 °C; forms Fr₂ diatomic molecules that bleach litmus paper",
          "Melting point below 29 °C; reacts explosively with water to form FrOH and H₂",
        ],
        answerIndex: 3,
        hints: [
          "Continue both Group 1 trends below caesium: melting point keeps falling, reactivity keeps rising.",
          "All Group 1 metals form MOH + H₂ in cold water.",
        ],
        explanation:
          "Melting points fall all the way down Group 1 (so Fr melts below caesium's 29 °C), while reactivity increases to its peak because francium has the most shells and loses its outer electron most easily, reacting explosively to form FrOH and H₂. Predicting a higher melting point reverses Group 1's trend.",
      },
      {
        id: "periodic-table-m5-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group1-alkali-metals",
        question: "Sodium burns in oxygen according to the balanced equation 4Na + O₂ → 2Na₂O. How many formula units of sodium oxide (Na₂O) are produced when 20 atoms of sodium react completely with excess oxygen?",
        options: [
          "40 formula units of Na₂O",
          "20 formula units of Na₂O",
          "10 formula units of Na₂O",
          "5 formula units of Na₂O",
        ],
        answerIndex: 2,
        hints: [
          "Compare the coefficients in front of Na and Na₂O: 4 Na atoms make 2 Na₂O formula units.",
          "Simplify the ratio 4 : 2 to 2 : 1, then apply it to 20 Na atoms.",
        ],
        explanation:
          "Each Na₂O formula unit requires 2 sodium atoms (ratio 4 Na : 2 Na₂O = 2 : 1), so 20 sodium atoms form 20 ÷ 2 = 10 formula units of Na₂O. Picking 5 gives the number of O₂ molecules used (20 ÷ 4), while picking 20 ignores the subscript 2 in Na₂O.",
      },
      {
        id: "periodic-table-m5-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group1-alkali-metals",
        question: "When comparing the water reactions of lithium, sodium, and potassium, why must a teacher cut identically sized pieces and use the same volume and temperature of cold water each time?",
        options: [
          "To guarantee that all three metals melt at exactly 98 °C in every trial",
          "To keep control variables constant so differences reflect only the metal's reactivity",
          "To ensure that lithium produces a brighter lilac flame than potassium",
          "To prevent hydrogen gas from forming during the sodium and potassium trials",
        ],
        answerIndex: 1,
        hints: [
          "Think about Working Scientifically: what is the independent variable and what are the control variables?",
          "If you dropped a huge chunk of lithium into boiling water and a tiny speck of potassium into ice water, would the comparison be fair?",
        ],
        explanation:
          "Keeping piece size, water volume, and water temperature constant as control variables ensures a fair test, so any increase in fizzing, speed, or flame is caused solely by changing the Group 1 metal (the independent variable). Control variables never change a metal's fixed melting point.",
      },
      {
        id: "periodic-table-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "atomic-structure-shells",
        question: "When a neutral sodium atom (2,8,1) reacts with water to become a sodium ion (Na⁺), how many occupied electron shells remain in the Na⁺ ion?",
        options: [
          "2 occupied shells (2,8)",
          "3 occupied shells (2,8,2)",
          "4 occupied shells (2,8,8,1)",
          "1 occupied shell (2)",
        ],
        answerIndex: 0,
        hints: [
          "Forming Na⁺ removes the single electron sitting alone in the 3rd shell.",
          "Count how many shells still contain electrons after that outer electron leaves.",
        ],
        explanation:
          "Losing its single 3rd-shell electron empties the 3rd shell completely, leaving Na⁺ with configuration 2,8 — just 2 occupied shells (the same stable full-shell arrangement as neon). Writing 2,8,2 mistakenly adds an electron instead of removing one.",
      },
      {
        id: "periodic-table-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "Which chemical formula correctly represents the white ionic compound formed when potassium (Group 1) reacts with bromine (Group 7)?",
        options: [
          "K₂Br",
          "KBr₂",
          "K₂Br₂",
          "KBr",
        ],
        answerIndex: 3,
        hints: [
          "Find the ion charges: potassium is in Group 1 (K⁺) and bromine is in Group 7 (Br⁻).",
          "Balance total positive and negative charges in the simplest whole-number ratio.",
        ],
        explanation:
          "Potassium forms +1 ions (K⁺) and bromine forms −1 halide ions (Br⁻), so their charges balance 1 : 1 to give potassium bromide, KBr. Writing KBr₂ is a classic trap caused by copying the subscript 2 from diatomic Br₂ into the ionic salt formula.",
      },
      {
        id: "periodic-table-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mendeleev-layout",
        question: "Why is sodium still firmly classified as a metal even though it is soft and melts at only 98 °C?",
        options: [
          "Because every element with atomic number below 20 is automatically a metal",
          "Because it conducts electricity and heat, loses electrons to form positive ions, and forms a basic oxide",
          "Because it floats on water and dissolves to form an acidic solution with pH 3",
          "Because it sits to the right of the stepped diagonal line near chlorine and argon",
        ],
        answerIndex: 1,
        hints: [
          "Check the key chemical and electrical criteria in the Metals vs Non-Metals table.",
          "Remember that Group 1 metals are low-m.p. exceptions yet still show core metallic behaviour.",
        ],
        explanation:
          "Despite its low melting point and softness, sodium sits on the far left of the stepped line, conducts electricity and heat well, loses 1 outer electron to form Na⁺ cations, and forms a basic/alkaline oxide (Na₂O). Many elements below Z = 20 (such as C, N, O, F, Cl) are non-metals.",
      },
      {
        id: "periodic-table-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group1-alkali-metals",
        question: "The melting points down Group 1 are: Li 181 °C, Na 98 °C, K 63 °C, Rb 39 °C, and Cs 29 °C. Between which two consecutive elements is the drop in melting point the LARGEST?",
        options: [
          "Between lithium and sodium (a drop of 83 °C)",
          "Between sodium and potassium (a drop of 35 °C)",
          "Between potassium and rubidium (a drop of 24 °C)",
          "Between rubidium and caesium (a drop of 10 °C)",
        ],
        answerIndex: 0,
        hints: [
          "Subtract each consecutive pair of melting points down the list.",
          "Compare 181 − 98, 98 − 63, 63 − 39, and 39 − 29.",
        ],
        explanation:
          "The melting-point drops shrink as you descend Group 1: Li→Na falls by 83 °C (181 − 98), Na→K by 35 °C, K→Rb by 24 °C, and Rb→Cs by only 10 °C. Students who assume the biggest jump occurs near the most reactive bottom elements misread the numerical pattern.",
      },
      {
        id: "periodic-table-m5-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group1-alkali-metals",
        question: "Universal indicator is added to pure neutral water (green, pH 7) BEFORE a piece of lithium is dropped in. What colour change occurs, and which product causes it?",
        options: [
          "Green to bright red, caused by dissolved acidic lithium oxide",
          "Green to colourless, caused by escaping hydrogen gas bleaching the dye",
          "Green to yellow, caused by dissolved neutral lithium chloride",
          "Green to purple/blue, caused by dissolved alkaline lithium hydroxide (LiOH)",
        ],
        answerIndex: 3,
        hints: [
          "Name the dissolved compound formed in: lithium + water → ? + hydrogen.",
          "Recall what colour universal indicator shows at pH 13–14.",
        ],
        explanation:
          "Lithium reacts with water to form dissolved lithium hydroxide (LiOH), a strong alkali (pH 13–14) that turns universal indicator from green to purple/blue. Confusing hydrogen with chlorine (which bleaches litmus) or thinking the product is acidic are common errors.",
      },
      {
        id: "periodic-table-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "atomic-structure-shells",
        question: "A neutral atom of sodium-23 (atomic number 11, mass number 23) loses 1 electron to become a Na⁺ ion. How many protons, neutrons, and electrons are in this Na⁺ ion?",
        options: [
          "10 protons, 12 neutrons, 10 electrons",
          "11 protons, 11 neutrons, 10 electrons",
          "11 protons, 12 neutrons, 10 electrons",
          "11 protons, 12 neutrons, 12 electrons",
        ],
        answerIndex: 2,
        hints: [
          "Forming an ion changes ONLY the electron count — protons and neutrons inside the nucleus stay untouched.",
          "Find neutrons from 23 − 11, and electrons from 11 − 1.",
        ],
        explanation:
          "The nucleus stays completely unchanged at 11 protons and 23 − 11 = 12 neutrons, while losing 1 electron reduces the electron count from 11 to 10 (giving +11 − 10 = +1). Choosing 12 electrons mistakenly adds an electron for a +1 charge, while changing protons to 10 alters the element.",
      },
    ],
  },

  // =========================================================================
  // PAPER 6: Group 7 Halogens, Group 0 Noble Gases & Synoptic Mastery (20 MCQs)
  // =========================================================================
  {
    id: "periodic-table-m6",
    title: "MCQ Paper 6 — Halogens, Noble Gases & Synoptic Mastery",
    questions: [
      {
        id: "periodic-table-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "group7-group0",
        question: "What is the appearance and physical state of iodine (I₂) at room temperature (20 °C), and what colour vapour does it produce when warmed?",
        options: [
          "Pale yellow gas producing a colourless vapour",
          "Pale green gas producing a bright orange vapour",
          "Red-brown liquid producing a white solid crust",
          "Dark grey solid producing a purple vapour",
        ],
        answerIndex: 3,
        hints: [
          "Iodine melts at 114 °C, which is well above 20 °C.",
          "Recall the distinctive colour of heated iodine vapour.",
        ],
        explanation:
          "Iodine melts at 114 °C and boils at 184 °C, so it is a dark grey solid at 20 °C and gives off a vivid purple vapour when gently warmed. Students often mix up iodine's purple vapour with the brown colour of aqueous iodine dissolved in water, or confuse iodine with red-brown liquid bromine.",
      },
      {
        id: "periodic-table-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "group7-group0",
        question: "What single term describes Group 0 noble gases such as helium, neon, and argon because they exist as single unbonded atoms rather than molecules?",
        options: [
          "Diatomic",
          "Monatomic",
          "Isotopic",
          "Malleable",
        ],
        answerIndex: 1,
        hints: [
          "Think of the prefix 'mono-' meaning one (single atom).",
        ],
        explanation:
          "Noble gases are monatomic ('one atom') because their full outer shells mean they do not need to bond in pairs. Confusing monatomic with diatomic (paired atoms like Group 7 halogens F₂, Cl₂, Br₂, I₂) is a very frequent exam slip.",
      },
      {
        id: "periodic-table-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "How does the colour of the Group 7 halogens change as you move DOWN the group from fluorine to iodine?",
        options: [
          "It stays pale green all the way down Group 7",
          "It gets lighter, fading from dark grey to colourless",
          "It gets darker: pale yellow → pale green → red-brown → dark grey",
          "It alternates randomly between bright blue and silver-white",
        ],
        answerIndex: 2,
        hints: [
          "List the colours of F₂, Cl₂, Br₂, and I₂ in order from top to bottom of Group 7.",
          "Notice whether the shades become paler or deeper/darker.",
        ],
        explanation:
          "Going down Group 7, halogen colours darken smoothly: fluorine is pale yellow, chlorine is pale green, bromine is red-brown, and iodine is dark grey (with astatine predicted to be black). Reversing the trend or confusing halogens with colourless Group 0 gases loses easy marks.",
      },
      {
        id: "periodic-table-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "Fluorine has a melting point of −220 °C and a boiling point of −188 °C. What is the physical state of fluorine at −200 °C?",
        options: [
          "Liquid",
          "Gas",
          "Solid",
          "Aqueous solution",
        ],
        answerIndex: 0,
        hints: [
          "Plot −220, −200, and −188 carefully on a negative number line.",
          "Remember that −200 °C is WARMER than −220 °C and COLDER than −188 °C.",
        ],
        explanation:
          "On the temperature number line, −220 °C < −200 °C < −188 °C, so fluorine has already melted above −220 °C but has not yet boiled at −188 °C — making it a liquid at −200 °C. A classic trap with negative temperatures is misreading −200 as colder than −220 or warmer than −188.",
      },
      {
        id: "periodic-table-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "Pale green chlorine water is added to colourless aqueous sodium iodide (NaI). Which balanced symbol equation and final solution colour are correct?",
        options: [
          "Cl + NaI → NaCl + I — solution stays colourless",
          "Cl₂ + NaI → NaCl + I₂ — solution turns bright purple",
          "Cl₂ + 2NaI → 2NaCl + I₂ — no colour change occurs",
          "Cl₂ + 2NaI → 2NaCl + I₂ — solution turns brown",
        ],
        answerIndex: 3,
        hints: [
          "Chlorine is higher in Group 7 than iodine, so chlorine displaces iodine from NaI.",
          "Both Cl₂ and I₂ are diatomic molecules, and aqueous iodine in water has a brown colour.",
        ],
        explanation:
          "More reactive chlorine displaces iodine according to Cl₂ + 2NaI → 2NaCl + I₂, and the displaced aqueous iodine turns the solution brown. Dropping the diatomic subscripts (Cl, I), leaving NaI unbalanced, or confusing aqueous brown iodine with purple iodine vapour are classic traps.",
      },
      {
        id: "periodic-table-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "A student adds bromine water to two tubes: Tube 1 holds aqueous sodium chloride (NaCl) and Tube 2 holds aqueous sodium iodide (NaI). What happens in each tube?",
        options: [
          "Both tubes react vigorously, displacing chlorine in Tube 1 and iodine in Tube 2",
          "Tube 1 turns pale green as chlorine forms; Tube 2 shows no reaction at all",
          "Tube 1 shows no reaction; Tube 2 turns brown as bromine displaces iodine",
          "Neither tube reacts because liquid bromine is less reactive than all halides",
        ],
        answerIndex: 2,
        hints: [
          "Check Group 7 reactivity order: Cl₂ > Br₂ > I₂.",
          "Compare bromine with chlorine (the halogen in NaCl) for Tube 1, and bromine with iodine (the halogen in NaI) for Tube 2.",
        ],
        explanation:
          "Because reactivity decreases down Group 7 (Cl₂ > Br₂ > I₂), bromine cannot displace more reactive chlorine in Tube 1 (no reaction), but CAN displace less reactive iodine in Tube 2 (Br₂ + 2NaI → 2NaBr + I₂), turning Tube 2 brown. Predicting a reaction in Tube 1 reverses Group 7's reactivity trend.",
      },
      {
        id: "periodic-table-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "Which row correctly matches three Group 7 halogens (or their ions) to their everyday public-health uses?",
        options: [
          "Fluoride strengthens tooth enamel · trace chlorine disinfects water · iodine is an antiseptic for wounds",
          "Fluoride fills party balloons · chlorine prevents bulbs burning · iodine powers phone batteries",
          "Fluoride neutralises acid rain · chlorine makes glowing shop signs · iodine forms bronze wires",
          "Fluoride melts tungsten metal · chlorine turns airships buoyant · iodine softens drinking water",
        ],
        answerIndex: 0,
        hints: [
          "Connect each halogen to toothpaste, swimming pools/tap water, and hospital antiseptics.",
          "Watch out for distractors that sneak in Group 0 noble gas uses (balloons, bulbs, signs) or lithium batteries!",
        ],
        explanation:
          "Fluoride ions (F⁻) strengthen tooth enamel against decay, trace chlorine (Cl₂) disinfects drinking water and swimming pools, and iodine solutions are antiseptics used on wounds. Mixing up halogen uses with noble-gas uses (helium balloons, neon signs, argon bulbs) is a common distractor trap.",
      },
      {
        id: "periodic-table-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "Why is the exam statement 'Every Group 0 noble gas atom has 8 electrons in its outer shell' scientifically imprecise?",
        options: [
          "Because argon has 18 electrons in its outer shell instead of 8",
          "Because helium only has 2 electrons, which completely fills its 1st shell",
          "Because neon loses 2 outer electrons whenever cooled below −200 °C",
          "Because krypton and xenon have only 7 outer electrons like halogens",
        ],
        answerIndex: 1,
        hints: [
          "Check the electronic configurations of the first three Group 0 elements: He (2), Ne (2,8), Ar (2,8,8).",
          "Which noble gas does NOT have 8 outer electrons, yet still has a full outer shell?",
        ],
        explanation:
          "Helium (atomic number 2) has only 2 electrons in total, which completely fills its 1st shell — so saying 'all noble gases have a full outer shell' is 100% accurate, whereas saying 'all have 8 outer electrons' wrongly excludes helium. Argon has 18 TOTAL electrons (2,8,8), not 18 outer electrons.",
      },
      {
        id: "periodic-table-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "A party balloon filled with helium rises rapidly to the ceiling, whereas an identical balloon filled with xenon drops straight to the floor like a stone. What trend down Group 0 explains this contrast?",
        options: [
          "Density decreases down Group 0 because larger noble gas atoms spread infinitely apart",
          "Density stays identical across Group 0, but xenon reacts with oxygen inside the balloon",
          "Xenon turns into a heavy solid metal at 20 °C whereas helium remains an inert gas",
          "Density increases down Group 0 because each successive noble gas atom has greater mass",
        ],
        answerIndex: 3,
        hints: [
          "Both helium and xenon are unreactive Group 0 gases at 20 °C (xenon boils at −108 °C).",
          "Compare how mass per atom changes from helium (at the top) down to xenon (near the bottom).",
        ],
        explanation:
          "Both helium and xenon are unreactive gases at 20 °C, but density increases steeply down Group 0 as atomic mass climbs from helium to xenon — making helium less dense than air (rises) and xenon much denser than air (sinks). Assuming all noble gases float like helium is a common misconception.",
      },
      {
        id: "periodic-table-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "During the displacement reaction Cl₂ + 2KBr → 2KCl + Br₂, what happens to the outer electrons of each reacting chlorine atom?",
        options: [
          "Each chlorine atom loses 1 outer electron to become a Cl⁺ ion",
          "Each chlorine atom gains 1 electron from a bromide ion to become a Cl⁻ ion",
          "Each chlorine atom loses all 7 outer electrons to empty its 3rd shell",
          "Each chlorine atom gains 1 proton from potassium to become an argon atom",
        ],
        answerIndex: 1,
        hints: [
          "Chlorine starts as neutral Cl₂ (each atom 2,8,7) and ends inside ionic KCl as chloride ions.",
          "Do halogens gain or lose 1 electron when forming halide ions?",
        ],
        explanation:
          "Chlorine is more reactive than bromine, so each chlorine atom (2,8,7) pulls 1 electron away from a bromide ion (Br⁻) to form a full-shell chloride ion (Cl⁻, 2,8,8), while the bromide ions pair up as neutral Br₂. Protons never transfer in chemical reactions, and halogens gain rather than lose 1 electron.",
      },
      {
        id: "periodic-table-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group7-group0",
        question: "The boiling points of the first four Group 0 noble gases are: He −269 °C, Ne −246 °C, Ar −186 °C, and Kr −153 °C. Which value is the most reasonable prediction for xenon (Xe) directly below krypton?",
        options: [
          "−108 °C",
          "−190 °C",
          "−285 °C",
          "+350 °C",
        ],
        answerIndex: 0,
        hints: [
          "Check the direction of the boiling points on a number line: −269 → −246 → −186 → −153 (getting less negative / higher!).",
          "The jumps are roughly +23 °C, +60 °C, and +33 °C — add a similar step above −153 °C.",
        ],
        explanation:
          "Boiling points rise steadily down Group 0 (becoming less negative) as larger atoms experience stronger intermolecular forces, so xenon must boil above −153 °C by a moderate step — its true value is −108 °C. Choosing −190 °C or −285 °C misreads negative numbers as increasing when they actually get colder.",
      },
      {
        id: "periodic-table-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group7-group0",
        question: "Using the guide's melting and boiling points (F₂: −220 °C, −188 °C; Cl₂: −101 °C, −35 °C; Br₂: −7 °C, 59 °C; I₂: 114 °C, 184 °C), which halogen is a LIQUID at −100 °C?",
        options: [
          "Fluorine (F₂)",
          "Bromine (Br₂)",
          "Chlorine (Cl₂)",
          "Iodine (I₂)",
        ],
        answerIndex: 2,
        hints: [
          "A substance is liquid at −100 °C ONLY if its melting point is below −100 °C AND its boiling point is above −100 °C.",
          "Check −100 °C carefully against −101 °C and −35 °C on a number line!",
        ],
        explanation:
          "At −100 °C, chlorine sits just above its melting point of −101 °C and well below its boiling point of −35 °C, so Cl₂ is a liquid. Fluorine (−100 > −188) is already a gas, while bromine (−100 < −7) and iodine (−100 < 114) are both frozen solids.",
      },
      {
        id: "periodic-table-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group7-group0",
        question: "Astatine (At₂) sits directly beneath iodine in Group 7. What happens if aqueous bromine (Br₂) is mixed with a colourless solution of sodium astatide (NaAt)?",
        options: [
          "Bromine displaces astatine (Br₂ + 2NaAt → 2NaBr + At₂) because bromine is higher and more reactive",
          "No reaction occurs because astatine is heavier and therefore more reactive than bromine",
          "Sodium metal precipitates out because both bromine and astatine repel sodium ions",
          "Astatine oxidises water into flammable hydrogen gas with a lilac flame",
        ],
        answerIndex: 0,
        hints: [
          "Check the order down Group 7: F₂ > Cl₂ > Br₂ > I₂ > At₂.",
          "Is bromine MORE reactive or LESS reactive than astatine?",
        ],
        explanation:
          "Reactivity decreases all the way down Group 7, so bromine (Period 4) is much more reactive than astatine (Period 6) and displaces astatine via Br₂ + 2NaAt → 2NaBr + At₂. Thinking heavier halogens are more reactive confuses Group 7's reactivity trend with Group 1's.",
      },
      {
        id: "periodic-table-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group7-group0",
        question: "Which statement accurately compares how melting and boiling points change going DOWN Group 1, Group 7, and Group 0?",
        options: [
          "They increase going down Group 1, Group 7, and Group 0 alike",
          "They decrease going down Group 1, Group 7, and Group 0 alike",
          "They increase down Group 1, but decrease down both Group 7 and Group 0",
          "They decrease down Group 1, but increase down both Group 7 and Group 0",
        ],
        answerIndex: 3,
        hints: [
          "Check Group 1 m.p.: Li 181 °C → Na 98 °C → K 63 °C → Cs 29 °C.",
          "Check Group 7 (F₂ gas → I₂ solid) and Group 0 (He −269 °C → Kr −153 °C).",
        ],
        explanation:
          "Melting and boiling points DECREASE going down Group 1 alkali metals (181 °C down to 29 °C), whereas they INCREASE going down both Group 7 halogens and Group 0 noble gases because larger, heavier particles have stronger intermolecular forces. Assuming melting points rise down every group is a classic misconception.",
      },
      {
        id: "periodic-table-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "atomic-structure-shells",
        question: "Which trio of particles ALL share the exact same electronic configuration 2,8?",
        options: [
          "K⁺, Cl⁻, and Ne",
          "Na⁺, F⁻, and Ne",
          "Mg²⁺, Cl⁻, and Ar",
          "Li⁺, F⁻, and He",
        ],
        answerIndex: 1,
        hints: [
          "Count the total electrons in 2,8: 2 + 8 = 10 electrons.",
          "Check each ion by adjusting neutral atomic number for its charge (lose for +, gain for −).",
        ],
        explanation:
          "Na⁺ (11 − 1 = 10 e⁻), F⁻ (9 + 1 = 10 e⁻), and neutral Ne (10 e⁻) all have 10 electrons arranged as 2,8. Each other set mixes configurations: K⁺ and Cl⁻ are 2,8,8 but Ne is 2,8; Cl⁻ and Ar are 2,8,8 but Mg²⁺ is 2,8; Li⁺ and He are 2 but F⁻ is 2,8.",
      },
      {
        id: "periodic-table-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group7-group0",
        question: "In the balanced displacement reaction Br₂ + 2KI → 2KBr + I₂, exactly 10 molecules of bromine (Br₂) react completely with excess potassium iodide. How many TOTAL iodine atoms are inside the I₂ molecules produced?",
        options: [
          "5 iodine atoms",
          "10 iodine atoms",
          "20 iodine atoms",
          "40 iodine atoms",
        ],
        answerIndex: 2,
        hints: [
          "First find how many molecules of I₂ are formed from 10 molecules of Br₂ (1 : 1 ratio).",
          "Now remember each diatomic I₂ molecule contains TWO iodine atoms!",
        ],
        explanation:
          "The 1 : 1 ratio produces 10 molecules of I₂, and because each diatomic I₂ molecule consists of 2 bonded iodine atoms, 10 × 2 = 20 iodine atoms are formed in total (matching the 20 KI units that reacted). Answering 10 counts I₂ molecules instead of individual iodine atoms.",
      },
      {
        id: "periodic-table-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mendeleev-layout",
        question: "An unknown element X is a colourless gas at 20 °C, does not conduct electricity, refuses to react with either sodium or chlorine, and boils at −246 °C. Where does Element X sit on the Periodic Table?",
        options: [
          "Period 2, Group 7 (fluorine)",
          "Period 3, Group 1 (sodium)",
          "Period 3, Group 0 (argon)",
          "Period 2, Group 0 (neon)",
        ],
        answerIndex: 3,
        hints: [
          "Complete chemical inertness with both alkali metals and halogens identifies Group 0.",
          "Match the boiling point −246 °C to the Group 0 trend: He −269 °C, Ne −246 °C, Ar −186 °C.",
        ],
        explanation:
          "Being a colourless, non-conducting, completely unreactive gas places Element X in Group 0, and its boiling point of −246 °C identifies it specifically as neon (2,8) in Period 2, Group 0. Argon boils much higher at −186 °C, while fluorine is pale yellow and violently reactive.",
      },
      {
        id: "periodic-table-m6-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "group7-group0",
        question: "Why does argon (boiling point −186 °C) remain a gas inside a cool filament bulb at 20 °C and still not react when the glowing tungsten filament reaches 2500 °C?",
        options: [
          "20 °C is far above its boiling point, and its full outer shell (2,8,8) keeps it inert even when superheated",
          "Argon melts at 2500 °C and temporarily forms diatomic Ar₂ molecules around the hot metal",
          "Argon reacts first with oxygen in the bulb to coat tungsten with protective argon oxide",
          "Argon has only 2 outer electrons so it behaves like a liquid metal inside glass bulbs",
        ],
        answerIndex: 0,
        hints: [
          "Compare 20 °C with argon's boiling point of −186 °C to explain its physical state.",
          "Link argon's electronic configuration (2,8,8) to its chemical stability at extreme temperatures.",
        ],
        explanation:
          "Because 20 °C is far above −186 °C, argon is always a gas at room temperature, and its full outer shell (2,8,8) means it remains monatomic and completely unreactive even at 2500 °C — blocking oxygen from burning the hot tungsten. Argon never forms Ar₂ or oxides.",
      },
      {
        id: "periodic-table-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "group1-alkali-metals",
        question: "Potassium (Group 1) reacts vigorously with liquid bromine (Group 7) to form white solid potassium bromide (2K + Br₂ → 2KBr). Which description of electron transfer during this reaction is correct?",
        options: [
          "Each bromine atom loses 1 electron to a potassium atom, forming K⁻ and Br⁺ ions",
          "Each potassium atom shares 7 outer electrons covalently with a single bromine atom",
          "Each potassium atom loses 1 outer electron and each bromine atom gains 1 electron, forming K⁺ and Br⁻ ions",
          "Potassium and bromine both lose 1 electron into empty space to form neutral noble gases",
        ],
        answerIndex: 2,
        hints: [
          "Identify which element is a Group 1 metal (1 outer electron) and which is a Group 7 non-metal (7 outer electrons).",
          "Trace which direction the single electron moves so BOTH achieve full outer shells.",
        ],
        explanation:
          "Potassium (2,8,8,1) loses its 1 outer electron to become K⁺, while each bromine atom (7 outer electrons) gains 1 electron to become Br⁻, creating ionic potassium bromide (KBr). Reversing the transfer (giving K⁻ and Br⁺) confuses metal electron loss with non-metal electron gain.",
      },
      {
        id: "periodic-table-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "atomic-structure-shells",
        question: "Element M has the electronic configuration 2,8,7. Element L sits directly ABOVE Element M in the same group, and Element N sits immediately to the RIGHT of Element M in the same period. What are the configurations of L and N?",
        options: [
          "L is 2,8,6 and N is 2,8,8,1",
          "L is 2,7 and N is 2,8,8",
          "L is 2,8,8 and N is 2,7",
          "L is 2,8,8,7 and N is 2,8,6",
        ],
        answerIndex: 1,
        hints: [
          "Moving UP one box in the same group keeps outer electrons at 7 but removes 1 full electron shell.",
          "Moving RIGHT one box in the same period keeps 3 occupied shells and adds 1 electron to the outer shell.",
        ],
        explanation:
          "Element M (2,8,7) is chlorine (Period 3, Group 7). Directly above it in Period 2, Group 7 is L = 2,7 (fluorine), and immediately to its right in Period 3, Group 0 is N = 2,8,8 (argon). Giving L = 2,8,6 moves left instead of up, while swapping L and N mixes up groups and periods.",
      },
    ],
  },
];
