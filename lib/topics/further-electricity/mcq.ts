import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // MCQ PAPER 1 — Core Concepts & Foundations
  // ===========================================================================
  {
    id: "further-electricity-m1",
    title: "MCQ Paper 1 — Charge, Circuits & Core Rules",
    questions: [
      {
        id: "further-electricity-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "charge-current-pd",
        question: "Which statement correctly defines electric current in a circuit?",
        options: [
          "The energy transferred per coulomb of charge",
          "The rate of flow of electric charge past a point",
          "The opposition to electrons drifting in a wire",
          "The total amount of charge stored inside a cell",
        ],
        answerIndex: 1,
        hints: [
          "Think about what quantity is measured in coulombs per second (C/s).",
          "Energy per coulomb defines potential difference, while opposition defines resistance.",
        ],
        explanation:
          "Electric current is the rate of flow of electric charge ({{I = Q / t}}), measured in amperes (1 A = 1 C/s). Energy transferred per coulomb defines potential difference, and opposition to flow defines resistance.",
      },
      {
        id: "further-electricity-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "charge-current-pd",
        question: "A steady current of 3 A flows through a heating element for 40 s. How much electric charge passes through it?",
        options: ["0.075 C", "13.3 C", "120 C", "43 C"],
        answerIndex: 2,
        hints: [
          "Use the equation linking charge, current, and time: {{Q = I * t}}.",
          "Check that time is already in seconds, then multiply current by time.",
        ],
        explanation:
          "Using {{Q = I * t}}: {{Q = 3 * 40 = 120}} C. Dividing 40 by 3 gives 13.3 C and adding gives 43 C, both of which apply the wrong operation.",
      },
      {
        id: "further-electricity-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "How must an ammeter and a voltmeter be connected to measure the current through and potential difference across a resistor?",
        options: [
          "Ammeter in series with the resistor; voltmeter in parallel across it",
          "Ammeter in parallel across the resistor; voltmeter in series with it",
          "Both the ammeter and the voltmeter connected in series with it",
          "Both the ammeter and the voltmeter connected in parallel across it",
        ],
        answerIndex: 0,
        hints: [
          "An ammeter must count every coulomb flowing through the resistor.",
          "A voltmeter compares energy before and after a component, so it clips across the component's two terminals.",
        ],
        explanation:
          "An ammeter is placed in series so the full current flows through it, while a voltmeter is connected in parallel across the resistor to measure the potential difference between its two ends.",
      },
      {
        id: "further-electricity-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "Which component is represented by a rectangular box with a diagonal arrow drawn straight through it?",
        options: ["Fixed resistor", "Melting fuse", "NTC thermistor", "Variable resistor"],
        answerIndex: 3,
        hints: [
          "A plain rectangle represents a fixed resistor.",
          "A diagonal arrow crossing a symbol in circuit diagrams means its value can be adjusted.",
        ],
        explanation:
          "A rectangle with a diagonal arrow represents a variable resistor (rheostat). A fuse has a straight wire continuing through the box, and a thermistor has a hockey-stick line across the box.",
      },
      {
        id: "further-electricity-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "A current of 0.8 A flows through a portable radio for 3 minutes. What total charge passes through the radio?",
        options: ["2.4 C", "144 C", "225 C", "37.5 C"],
        answerIndex: 1,
        hints: [
          "Convert the time from minutes into seconds before calculating.",
          "Multiply 3 minutes by 60 to get seconds, then use {{Q = I * t}}.",
        ],
        explanation:
          "First convert 3 minutes to seconds: {{t = 3 * 60 = 180}} s. Then {{Q = I * t = 0.8 * 180 = 144}} C. Forgetting to convert minutes to seconds gives the common trap answer 2.4 C.",
      },
      {
        id: "further-electricity-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "series-parallel-circuits",
        question: "Two lamps and two ammeters are connected in a single series loop with a battery. The first ammeter reads 0.6 A. What does the second ammeter read?",
        options: ["0.3 A", "1.2 A", "0.6 A", "0.0 A"],
        answerIndex: 2,
        hints: [
          "In a series loop there are no junctions where charge can split away.",
          "Is electric current used up as it passes through a lamp?",
        ],
        explanation:
          "Electric charge is conserved and cannot disappear, so in a single series loop the current is identical everywhere: 0.6 A. Halving to 0.3 A comes from the misconception that lamps use up current.",
      },
      {
        id: "further-electricity-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "Resistors of 5 Ω, 7 Ω, and 3 Ω are connected together in series. What is their combined total resistance?",
        options: ["15 Ω", "5 Ω", "1.4 Ω", "105 Ω"],
        answerIndex: 0,
        hints: [
          "Every electron in a series circuit must push through all three resistors in turn.",
          "Use the series resistance rule: {{R_total = R_1 + R_2 + R_3}}.",
        ],
        explanation:
          "In series, resistances add directly: {{R_total = 5 + 7 + 3 = 15}} Ω. Averaging them (5 Ω) or multiplying them (105 Ω) is incorrect.",
      },
      {
        id: "further-electricity-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "A 9 V battery is connected in parallel across a 3 Ω resistor and a 6 Ω resistor. What is the potential difference across the 6 Ω resistor?",
        options: ["3 V", "4.5 V", "6 V", "9 V"],
        answerIndex: 3,
        hints: [
          "Think about the potential difference rule for parallel branches.",
          "Each parallel branch connects directly across the two terminals of the battery.",
        ],
        explanation:
          "In a parallel circuit, every branch receives the full supply potential difference, regardless of its resistance: 9 V. The value 6 V is what the 6 Ω resistor would receive if the two resistors were in series instead.",
      },
      {
        id: "further-electricity-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "resistance-ohms-law",
        question: "A current of 2 A flows through a 9 Ω fixed resistor. What is the potential difference across the resistor?",
        options: ["4.5 V", "18 V", "11 V", "0.22 V"],
        answerIndex: 1,
        hints: [
          "Recall Ohm's Law linking potential difference, current, and resistance.",
          "Substitute into {{V = I * R}}.",
        ],
        explanation:
          "By Ohm's Law, {{V = I * R = 2 * 9 = 18}} V. Dividing 9 by 2 gives 4.5 V and adding gives 11 V, both of which misuse the formula.",
      },
      {
        id: "further-electricity-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "Under which condition is the current through a fixed metal resistor directly proportional to the potential difference across it?",
        options: [
          "Provided the circuit contains at least two cells",
          "Provided the current is kept above two amps",
          "Provided the temperature of the resistor stays constant",
          "Provided the resistor is wired in a parallel branch",
        ],
        answerIndex: 2,
        hints: [
          "What physical factor causes a metal wire's resistance to change when large currents flow?",
          "Recall the exact wording of Ohm's Law for an ohmic conductor.",
        ],
        explanation:
          "Ohm's Law applies only when temperature stays constant, because heating increases lattice vibrations and raises a metal conductor's resistance.",
      },
      {
        id: "further-electricity-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "As the potential difference across a filament lamp increases, what happens to its resistance and why?",
        options: [
          "It increases because the hotter filament's ions vibrate more",
          "It decreases because electrons gain extra speed from the battery",
          "It stays constant because metal wires always obey Ohm's Law",
          "It drops to zero once the tungsten filament glows brightly",
        ],
        answerIndex: 0,
        hints: [
          "A glowing bulb feels very hot to the touch.",
          "How do faster-vibrating metal ions affect drifting electrons?",
        ],
        explanation:
          "As the filament heats up, its metal ions vibrate with greater amplitude, causing more frequent collisions with drifting electrons and increasing the filament's resistance.",
      },
      {
        id: "further-electricity-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "An LDR (Light-Dependent Resistor) is moved from a dark cupboard into bright sunlight. How does its resistance change?",
        options: [
          "It increases steadily as more light hits the sensor",
          "It stays exactly the same regardless of brightness",
          "It rises at first and then falls back to normal",
          "It decreases sharply as the light intensity rises",
        ],
        answerIndex: 3,
        hints: [
          "Remember the mnemonic L-U-R-D for Light-Dependent Resistors.",
          "Light Up → Resistance Down!",
        ],
        explanation:
          "In an LDR, greater light intensity releases more charge carriers inside the semiconductor, causing its resistance to decrease sharply.",
      },
      {
        id: "further-electricity-m1-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "electrical-power-safety-static",
        question: "In a standard UK or Singapore 3-pin mains plug, what colour is the insulation on the live wire and which side is it wired to?",
        options: [
          "Blue insulation, wired to the left-hand neutral terminal",
          "Brown insulation, wired to the right-hand terminal via the fuse",
          "Green and yellow stripes, wired to the topmost earth terminal",
          "Brown insulation, wired directly to the topmost safety terminal",
        ],
        answerIndex: 1,
        hints: [
          "Use the plug rhyme: bLue Left, bRown Right, sTriped Top.",
          "The live wire also passes through the cartridge fuse.",
        ],
        explanation:
          "The live wire has brown insulation and connects to the right-hand pin via the fuse. Blue is neutral (left) and green/yellow is earth (top).",
      },
      {
        id: "further-electricity-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "A 12 V spotlight draws a current of 2.5 A. What is its electrical power?",
        options: ["4.8 W", "14.5 W", "30 W", "0.21 W"],
        answerIndex: 2,
        hints: [
          "Recall the power equation linking power, current, and potential difference.",
          "Multiply current by potential difference: {{P = I * V}}.",
        ],
        explanation:
          "Using {{P = I * V}}: {{P = 2.5 * 12 = 30}} W. Dividing 12 by 2.5 gives the resistance (4.8 Ω), not the power.",
      },
      {
        id: "further-electricity-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "A dry polythene rod is rubbed with a woollen cloth and becomes negatively charged. Which statement explains why?",
        options: [
          "Negatively charged electrons transferred from the cloth onto the rod",
          "Positively charged protons transferred from the rod onto the cloth",
          "Negatively charged electrons were created inside the polythene rod",
          "Positively charged neutrons moved out of the polythene atoms",
        ],
        answerIndex: 0,
        hints: [
          "Which subatomic particle is free to transfer between insulating surfaces during friction?",
          "Protons and neutrons are locked inside atomic nuclei and never move during rubbing.",
        ],
        explanation:
          "Friction transfers negatively charged electrons from the woollen cloth onto the polythene rod, giving the rod an overall negative charge while leaving the cloth equally positive.",
      },
      {
        id: "further-electricity-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "series-parallel-circuits",
        question: "Three identical bulbs are connected in a single series loop with a 12 V battery. If one bulb's filament snaps and breaks, what happens to the other two bulbs?",
        options: [
          "Both glow brighter because they share the full 12 V supply",
          "Both stay lit at exactly the same brightness as before",
          "Only the bulb nearer to the positive terminal remains lit",
          "Both go out immediately because the series loop is broken",
        ],
        answerIndex: 3,
        hints: [
          "In a series circuit, how many pathways exist for charge to travel around the loop?",
          "Can electric current continue flowing anywhere in a single loop once a gap opens?",
        ],
        explanation:
          "A series circuit provides only one closed pathway, so breaking any single filament opens the entire loop and all bulbs go out immediately. Remaining lit independently is a property of parallel circuits, not series circuits.",
      },
      {
        id: "further-electricity-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "A second fixed resistor is added in series to a simple circuit containing one resistor and a cell. How do total resistance and circuit current change?",
        options: [
          "Total resistance increases and circuit current decreases",
          "Total resistance decreases and circuit current increases",
          "Total resistance increases and circuit current stays constant",
          "Total resistance decreases and circuit current stays constant",
        ],
        answerIndex: 0,
        hints: [
          "In series, every electron must pass through BOTH resistors one after the other.",
          "If total opposition increases while battery voltage stays unchanged, what happens to current ({{I = V / R}})?",
        ],
        explanation:
          "Adding a resistor in series adds to the total resistance ({{R_total = R_1 + R_2}}), so electrons experience more collisions overall and circuit current falls. Thinking total resistance drops confuses series wiring with adding a parallel branch.",
      },
      {
        id: "further-electricity-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "resistance-ohms-law",
        question: "A 20 Ω fixed resistor is connected across a 5 V battery. What current flows through the resistor?",
        options: ["100 A", "4 A", "0.25 A", "15 A"],
        answerIndex: 2,
        hints: [
          "Rearrange Ohm's Law {{V = I * R}} to make current {{I}} the subject.",
          "Divide the potential difference (5 V) by the resistance (20 Ω).",
        ],
        explanation:
          "Rearranging {{V = I * R}} gives {{I = V / R = 5 / 20 = 0.25}} A. Dividing 20 by 5 gives the common inversion trap 4 A, while multiplying gives 100 A.",
      },
      {
        id: "further-electricity-m1-q19",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "electrical-power-safety-static",
        question: "Inside a standard UK or Singapore 3-pin mains plug, what are the colour, terminal side, and approximate potential of the neutral wire?",
        options: [
          "Brown insulation, right terminal, approximately 230 V",
          "Blue insulation, left terminal, approximately 0 V",
          "Green and yellow stripes, top terminal, approximately 0 V",
          "Blue insulation, right terminal, approximately 230 V",
        ],
        answerIndex: 1,
        hints: [
          "Recall the wiring mnemonic: bLue Left, bRown Right, sTriped Top.",
          "The neutral wire completes the return path at near earth potential.",
        ],
        explanation:
          "The neutral wire has blue insulation, connects to the left-hand terminal, and sits at approximately 0 V to complete the circuit. Brown on the right at 230 V describes the live wire, a frequent mix-up.",
      },
      {
        id: "further-electricity-m1-q20",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "electrical-power-safety-static",
        question: "Electrical power is measured in watts (W). Which quantity is equal to one watt?",
        options: [
          "One coulomb of charge flowing past a point per second",
          "One joule of energy transferred per coulomb of charge",
          "One volt of potential difference per ampere of current",
          "One joule of energy transferred every single second",
        ],
        answerIndex: 3,
        hints: [
          "Power measures the rate at which energy is transferred.",
          "Look for the unit linking energy (joules) and time (seconds).",
        ],
        explanation:
          "Electrical power is the rate of energy transfer, so 1 W = 1 J/s (one joule transferred per second). One coulomb per second defines 1 amp (current), and one joule per coulomb defines 1 volt (potential difference).",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 2 — Circuit Analysis, Graphs & Safety
  // ===========================================================================
  {
    id: "further-electricity-m2",
    title: "MCQ Paper 2 — Circuit Analysis, I–V Graphs & Safety",
    questions: [
      {
        id: "further-electricity-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "How do the directions of conventional current and actual electron flow compare in a metal wire connected to a cell?",
        options: [
          "Both flow together from the positive terminal to the negative terminal",
          "Both flow together from the negative terminal to the positive terminal",
          "Conventional current runs positive to negative; electrons drift negative to positive",
          "Conventional current runs negative to positive; electrons drift positive to negative",
        ],
        answerIndex: 2,
        hints: [
          "What electrical charge does an electron carry?",
          "Negative electrons are repelled by the negative terminal and attracted toward the positive terminal, opposite to the historical convention.",
        ],
        explanation:
          "Conventional current is drawn from positive (+) to negative (−), whereas negatively charged electrons actually drift from negative (−) to positive (+).",
      },
      {
        id: "further-electricity-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "A battery charger delivers a constant current of 1.5 A until 540 C of charge has flowed. For how many minutes was the charger running?",
        options: ["6 minutes", "9 minutes", "13.5 minutes", "3.6 minutes"],
        answerIndex: 0,
        hints: [
          "Rearrange {{Q = I * t}} to find the time in seconds first: {{t = Q / I}}.",
          "Divide your answer in seconds by 60 to convert to minutes.",
        ],
        explanation:
          "First find time in seconds: {{t = 540 / 1.5 = 360}} s. Converting to minutes: {{360 / 60 = 6}} minutes. Multiplying 540 by 1.5 instead of dividing leads to 13.5 minutes.",
      },
      {
        id: "further-electricity-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "When 20 C of electric charge flows through a motor, 240 J of energy is transferred. What is the potential difference across the motor?",
        options: ["4800 V", "260 V", "0.083 V", "12 V"],
        answerIndex: 3,
        hints: [
          "Potential difference is energy transferred per coulomb of charge.",
          "Rearrange {{E = Q * V}} to {{V = E / Q}}.",
        ],
        explanation:
          "Using {{V = E / Q}}: {{V = 240 / 20 = 12}} V (12 joules per coulomb). Multiplying gives 4800 V, which confuses {{V = E / Q}} with {{E = Q * V}}.",
      },
      {
        id: "further-electricity-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "A 2 Ω resistor and a 4 Ω resistor are connected in series to a 12 V battery. What is the potential difference across the 4 Ω resistor?",
        options: ["4 V", "8 V", "6 V", "12 V"],
        answerIndex: 1,
        hints: [
          "Find the total series resistance first, then calculate the circuit current using {{I = V / R_total}}.",
          "Once you know the current, multiply it by 4 Ω using {{V = I * R}}.",
        ],
        explanation:
          "Total resistance is {{2 + 4 = 6}} Ω, so the series current is {{12 / 6 = 2}} A. Across the 4 Ω resistor, {{V = 2 * 4 = 8}} V (leaving 4 V across the 2 Ω resistor; 8 + 4 = 12 V).",
      },
      {
        id: "further-electricity-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "Two resistors are connected in parallel to a power supply. The total current leaving the supply is 4.5 A, and 1.8 A flows through the first branch. What current flows through the second branch?",
        options: ["4.5 A", "6.3 A", "2.7 A", "2.5 A"],
        answerIndex: 2,
        hints: [
          "In a parallel circuit, the branch currents add up to the total supply current.",
          "Subtract the known branch current from 4.5 A.",
        ],
        explanation:
          "Because {{I_total = I_1 + I_2}}, the second branch carries {{4.5 - 1.8 = 2.7}} A. Adding the values to get 6.3 A would imply more current in one branch than leaves the supply.",
      },
      {
        id: "further-electricity-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "Two lamps are wired in parallel across a battery. A third identical lamp is added in a new parallel branch. What happens to the total resistance and total battery current?",
        options: [
          "Total resistance decreases and total battery current increases",
          "Total resistance increases and total battery current decreases",
          "Total resistance stays constant and total battery current drops",
          "Total resistance increases and total battery current increases",
        ],
        answerIndex: 0,
        hints: [
          "Adding a parallel branch opens an extra pathway for electrons to leave the battery.",
          "If more total current flows from the same battery voltage, what must have happened to total resistance ({{R = V / I}})?",
        ],
        explanation:
          "Adding a parallel branch gives charge an extra pathway, so total battery current increases for the same voltage. Since {{R_total = V / I_total}}, total resistance decreases.",
      },
      {
        id: "further-electricity-m2-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "series-parallel-circuits",
        question: "Two identical 12 Ω resistors are connected in parallel across a 6 V supply. What is the combined total resistance of the two resistors?",
        options: ["24 Ω", "12 Ω", "3 Ω", "6 Ω"],
        answerIndex: 3,
        hints: [
          "Find the current in ONE 12 Ω branch across 6 V using {{I = V / R}}.",
          "Add the two identical branch currents to get total current from the 6 V supply.",
          "Finally compute {{R_total = V / I_total}}.",
        ],
        explanation:
          "Each 12 Ω branch receives 6 V, so each carries {{6 / 12 = 0.5}} A. Total current is {{0.5 + 0.5 = 1.0}} A, giving {{R_total = 6 / 1.0 = 6}} Ω (half of one resistor). 24 Ω is the series sum.",
      },
      {
        id: "further-electricity-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "A potential difference of 9 V across a buzzer produces a current of 0.15 A. What is the resistance of the buzzer?",
        options: ["1.35 Ω", "60 Ω", "0.017 Ω", "9.15 Ω"],
        answerIndex: 1,
        hints: [
          "Rearrange Ohm's Law {{V = I * R}} to make resistance {{R}} the subject.",
          "Divide 9 V by 0.15 A carefully (note 0.15 = 15/100).",
        ],
        explanation:
          "Using {{R = V / I}}: {{R = 9 / 0.15 = 60}} Ω. Multiplying 9 × 0.15 gives 1.35 (which is actually power in watts, not resistance).",
      },
      {
        id: "further-electricity-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "Two ohmic resistors, X and Y, are plotted on the same I–V graph (current I on the vertical axis, potential difference V on the horizontal axis). Line X is steeper than line Y. Which conclusion is correct?",
        options: [
          "Resistor X has a greater resistance than resistor Y",
          "Resistor X heats up faster than resistor Y",
          "Resistor X has a smaller resistance than resistor Y",
          "Resistor X and resistor Y have identical resistance",
        ],
        answerIndex: 2,
        hints: [
          "Pick the same voltage V on the horizontal axis and read up to both lines.",
          "The steeper line allows MORE current for the same voltage—does that mean higher or lower resistance?",
        ],
        explanation:
          "For any given voltage V, steeper line X passes a larger current I. Since {{R = V / I}} (and gradient = {{1 / R}}), resistor X has the smaller resistance.",
      },
      {
        id: "further-electricity-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "Which description matches the I–V characteristic graph of a semiconductor diode?",
        options: [
          "Zero current for negative voltages, then a steep rise above about +0.7 V",
          "A perfectly straight line passing symmetrically through the origin",
          "An S-shaped curve that levels off symmetrically at large positive and negative V",
          "A flat horizontal line showing constant current at every positive voltage",
        ],
        answerIndex: 0,
        hints: [
          "Remember that a diode acts like a one-way valve for electric current.",
          "What happens in reverse bias (negative V) vs forward bias (positive V)?",
        ],
        explanation:
          "A diode has extremely high resistance in reverse bias (giving essentially zero current for negative V) and conducts sharply once forward voltage exceeds roughly 0.7 V.",
      },
      {
        id: "further-electricity-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "An NTC thermistor is connected in series with a fixed battery and an ammeter as a heat detector. When the room becomes hotter, what happens?",
        options: [
          "Thermistor resistance rises and ammeter reading falls",
          "Thermistor resistance rises and ammeter reading rises",
          "Thermistor resistance falls and ammeter reading falls",
          "Thermistor resistance falls and ammeter reading rises",
        ],
        answerIndex: 3,
        hints: [
          "Recall how an NTC thermistor responds to rising temperature (T-U-R-D).",
          "If circuit resistance drops while supply voltage stays fixed, what happens to current ({{I = V / R}})?",
        ],
        explanation:
          "As temperature rises, an NTC thermistor's resistance decreases sharply, allowing a larger current to flow through the circuit so the ammeter reading rises.",
      },
      {
        id: "further-electricity-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "A microwave oven rated at 920 W runs on the 230 V mains supply. Which standard plug fuse should be fitted?",
        options: ["3 A fuse", "5 A fuse", "13 A fuse", "1 A fuse"],
        answerIndex: 1,
        hints: [
          "First find the normal operating current using {{I = P / V}}.",
          "Select the standard fuse rating just ABOVE the normal current so it does not blow during normal use.",
        ],
        explanation:
          "Normal current is {{I = 920 / 230 = 4}} A. A 3 A fuse is rated below this, so it could melt in normal use, while 13 A is unnecessarily high; the correct rating just above 4 A is 5 A.",
      },
      {
        id: "further-electricity-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "A 60 W laptop power adapter runs continuously for 5 minutes. How much electrical energy does it transfer?",
        options: ["300 J", "12 kJ", "18 kJ", "1.8 kJ"],
        answerIndex: 2,
        hints: [
          "Convert 5 minutes into seconds first.",
          "Use {{E = P * t}}, then divide by 1000 to express in kilojoules (kJ).",
        ],
        explanation:
          "Time in seconds is {{5 * 60 = 300}} s. Energy transferred is {{E = 60 * 300 = 18000}} J = 18 kJ. Forgetting the minutes-to-seconds conversion gives the trap 300 J.",
      },
      {
        id: "further-electricity-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "How does the earth wire protect a user if a loose live wire touches the metal casing of a toaster?",
        options: [
          "It provides a low-resistance path to earth so a huge surge melts the fuse",
          "It absorbs all 230 V into the plastic plug case so the toaster stays on",
          "It increases the toaster's resistance so only a harmless trickle flows",
          "It reverses the current direction back down the blue neutral wire safely",
        ],
        answerIndex: 0,
        hints: [
          "Does the earth wire have a very high or very low resistance?",
          "Think about what a sudden large current surge through the live wire does to the fuse.",
        ],
        explanation:
          "The earth wire connects the metal case to ground with very low resistance. If the live wire touches the case, a huge fault current flows to earth, immediately melting the live fuse and isolating the appliance.",
      },
      {
        id: "further-electricity-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "A suspended insulating rod P is pushed away (repelled) when a negatively charged rod Q is brought close to it. What must be true about rod P?",
        options: [
          "Rod P must be electrically neutral overall",
          "Rod P must carry a net positive charge",
          "Rod P could be either positive or neutral",
          "Rod P must carry a net negative charge",
        ],
        answerIndex: 3,
        hints: [
          "Recall the law of electrostatic forces: like charges repel, unlike charges attract.",
          "Note that a neutral object can be attracted by induction, but can it ever be repelled?",
        ],
        explanation:
          "Only two like charges repel each other. Since rod Q is negatively charged and repels rod P, rod P must also be negatively charged.",
      },
      {
        id: "further-electricity-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "A 9 V battery pushes 35 C of electric charge through a small heating coil. How much electrical energy is transferred to the coil?",
        options: ["3.89 J", "315 J", "44 J", "0.26 J"],
        answerIndex: 1,
        hints: [
          "Recall that 1 volt equals 1 joule transferred per coulomb of charge.",
          "Substitute into {{E = Q * V}}.",
        ],
        explanation:
          "Using {{E = Q * V}}: {{E = 35 * 9 = 315}} J. Dividing 35 by 9 gives 3.89 J and adding gives 44 J, both of which misuse the potential-difference equation.",
      },
      {
        id: "further-electricity-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "Which component is represented by a resistor rectangle with a bent hockey-stick line drawn diagonally across it?",
        options: ["Variable resistor", "Cartridge fuse", "NTC thermistor", "Light-dependent resistor"],
        answerIndex: 2,
        hints: [
          "Compare the symbols for a variable resistor, fuse, LDR, and thermistor.",
          "A variable resistor has a straight diagonal arrow, whereas this temperature sensor has an angled flat-ended line.",
        ],
        explanation:
          "An NTC thermistor is drawn as a resistor rectangle with a hockey-stick line across it. A variable resistor uses a diagonal arrow, a fuse has a straight line through the box, and an LDR sits inside a circle with inward arrows.",
      },
      {
        id: "further-electricity-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "A 3 Ω resistor and a 12 Ω resistor are connected in parallel across a 12 V supply. Which statement correctly compares the currents in the two branches?",
        options: [
          "The 3 Ω branch carries four times as much current as the 12 Ω branch",
          "The 12 Ω branch carries four times as much current as the 3 Ω branch",
          "Both branches carry identical currents because they share one supply",
          "The 3 Ω branch carries all the current while the 12 Ω branch carries none",
        ],
        answerIndex: 0,
        hints: [
          "Both parallel branches receive the full 12 V supply.",
          "Calculate {{I = V / R}} for each branch and compare the two currents.",
        ],
        explanation:
          "With 12 V across each branch, the 3 Ω branch carries {{12 / 3 = 4}} A while the 12 Ω branch carries {{12 / 12 = 1}} A—four times more current flows through the lower-resistance pathway. Claiming the 12 Ω branch takes more confuses parallel current splitting with series voltage splitting.",
      },
      {
        id: "further-electricity-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "A student tests an unknown component at constant temperature and records: 0.25 A at 2 V, 0.50 A at 4 V, and 0.75 A at 6 V. What type of component is it, and what is its resistance?",
        options: [
          "A tungsten filament lamp with resistance 8 Ω",
          "A semiconductor diode with resistance 0.125 Ω",
          "An ohmic conductor with resistance 0.125 Ω",
          "An ohmic conductor with resistance 8 Ω",
        ],
        answerIndex: 3,
        hints: [
          "Compute {{R = V / I}} for all three pairs of readings to see whether resistance stays constant.",
          "Check carefully that you divide potential difference by current, not current by potential difference.",
        ],
        explanation:
          "At every point {{R = V / I = 2 / 0.25 = 4 / 0.50 = 6 / 0.75 = 8}} Ω. Because resistance stays constant, it is an ohmic conductor of 8 Ω. Computing {{I / V}} produces the common inversion trap 0.125 Ω.",
      },
      {
        id: "further-electricity-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "What are the standard voltage and frequency of the UK and Singapore domestic alternating current (AC) mains supply?",
        options: ["110 V and 60 Hz", "230 V and 50 Hz", "230 V and 60 Hz", "12 V and 50 Hz"],
        answerIndex: 1,
        hints: [
          "Recall the mains potential difference used in all UK and Singapore 3-pin plug calculations.",
          "Mains alternating current in the UK and Singapore goes through 50 complete cycles every second.",
        ],
        explanation:
          "Both the UK and Singapore use a 230 V AC mains supply at a frequency of 50 Hz. Values like 110 V and 60 Hz belong to North American supplies, not UK/Singapore mains.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 3 — Exam Mastery & Applied Multi-Step Problems
  // ===========================================================================
  {
    id: "further-electricity-m3",
    title: "MCQ Paper 3 — Applied Problems & Exam Mastery",
    questions: [
      {
        id: "further-electricity-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "An LED indicator draws a current of 250 mA for 80 seconds. How much charge flows through the LED?",
        options: ["20000 C", "20 C", "3.125 C", "200 C"],
        answerIndex: 1,
        hints: [
          "Convert milliamps into amps by dividing by 1000.",
          "Substitute your current in amps into {{Q = I * t}}.",
        ],
        explanation:
          "First convert: 250 mA = 0.25 A. Then {{Q = I * t = 0.25 * 80 = 20}} C. Multiplying without converting mA gives 20000 C.",
      },
      {
        id: "further-electricity-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "charge-current-pd",
        question: "A 12 V immersion heater carries a current of 2 A for 30 s. How much total energy is transferred by the charge passing through the heater?",
        options: ["60 J", "24 J", "720 J", "360 J"],
        answerIndex: 2,
        hints: [
          "First calculate the charge transferred using {{Q = I * t}} (or find power {{P = I * V}} first).",
          "Then multiply charge by potential difference using {{E = Q * V}}.",
        ],
        explanation:
          "Charge transferred is {{Q = 2 * 30 = 60}} C. Energy is {{E = Q * V = 60 * 12 = 720}} J (equivalently {{P = 2 * 12 = 24}} W, then {{E = 24 * 30 = 720}} J).",
      },
      {
        id: "further-electricity-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "Why is a voltmeter designed to have an extremely high internal resistance?",
        options: [
          "So virtually no current diverts through the meter from the tested component",
          "So all the circuit's current flows straight through the voltmeter coil",
          "So the voltmeter doubles the battery's potential difference when connected",
          "So the voltmeter protects the battery like a fast-acting cartridge fuse",
        ],
        answerIndex: 0,
        hints: [
          "Remember a voltmeter is connected in parallel across a component.",
          "If a parallel branch had low resistance, what would happen to the current through the original component?",
        ],
        explanation:
          "Because a voltmeter sits in parallel across a component, its very high resistance prevents current from taking a shortcut through the meter, leaving the circuit's behaviour unchanged.",
      },
      {
        id: "further-electricity-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "A 16 Ω resistor and an unknown resistor X are connected in series to an 18 V supply. The circuit current is 0.5 A. What is the resistance of X?",
        options: ["9 Ω", "36 Ω", "52 Ω", "20 Ω"],
        answerIndex: 3,
        hints: [
          "First find the total resistance of the whole series circuit using {{R_total = V / I}}.",
          "Subtract the known 16 Ω resistor from {{R_total}}.",
        ],
        explanation:
          "Total resistance is {{R_total = 18 / 0.5 = 36}} Ω. Since resistors add in series, {{R_X = 36 - 16 = 20}} Ω. Adding instead of subtracting gives 52 Ω.",
      },
      {
        id: "further-electricity-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "series-parallel-circuits",
        question: "A 6 Ω resistor and a 3 Ω resistor are wired in parallel across a 12 V supply. What total current leaves the power supply?",
        options: ["1.33 A", "6 A", "2 A", "9 A"],
        answerIndex: 1,
        hints: [
          "Both branches receive the full 12 V potential difference.",
          "Calculate each branch current separately with {{I = V / R}}.",
          "Add the two branch currents to find the total supply current.",
        ],
        explanation:
          "The 6 Ω branch carries {{12 / 6 = 2}} A and the 3 Ω branch carries {{12 / 3 = 4}} A. Total current leaving the supply is {{2 + 4 = 6}} A. Adding resistances to get 9 Ω and 1.33 A is the series mistake.",
      },
      {
        id: "further-electricity-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "series-parallel-circuits",
        question: "A 6 Ω resistor and a 12 Ω resistor are connected in parallel across a 12 V battery. What is the combined total resistance of the parallel pair?",
        options: ["18 Ω", "9 Ω", "4 Ω", "3 Ω"],
        answerIndex: 2,
        hints: [
          "Find the current in each branch across 12 V: {{I_1 = 12 / 6}} and {{I_2 = 12 / 12}}.",
          "Add the branch currents to get total battery current {{I_total}}.",
          "Use {{R_total = V / I_total}} — check that your answer is smaller than 6 Ω!",
        ],
        explanation:
          "Branch currents are {{12 / 6 = 2}} A and {{12 / 12 = 1}} A, giving {{I_total = 3}} A. Therefore {{R_total = 12 / 3 = 4}} Ω (smaller than the smallest branch resistor of 6 Ω).",
      },
      {
        id: "further-electricity-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "Why are ceiling lights in a school classroom wired in parallel rather than in series?",
        options: [
          "Each light gets full mains voltage and stays lit if another lamp fails",
          "Each light shares a tiny fraction of mains voltage to save wire",
          "Parallel wiring makes total resistance much higher than series wiring",
          "Parallel lights use half as much copper wire as a single series loop",
        ],
        answerIndex: 0,
        hints: [
          "What happens to the remaining bulbs in a series string if one bulb blows?",
          "Does every appliance in a building need the full 230 V supply?",
        ],
        explanation:
          "In parallel, every lamp receives the full 230 V supply at full brightness, can be switched independently, and remains lit even if another bulb breaks.",
      },
      {
        id: "further-electricity-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "A green LED lights brightly in a DC circuit. A student flips the battery round so its terminals are reversed, and the LED goes completely dark. Why?",
        options: [
          "The battery's voltage drops to zero whenever its polarity is reversed",
          "The connecting wires only conduct electrons in one fixed direction",
          "The reversed battery destroys all the delocalised electrons in the loop",
          "An LED is a diode with extremely high resistance in the reverse direction",
        ],
        answerIndex: 3,
        hints: [
          "What does the 'D' in LED stand for?",
          "Think about how a diode behaves when voltage is reversed.",
        ],
        explanation:
          "An LED (Light-Emitting Diode) allows current in one direction only. Reversing the battery places the LED in reverse bias where its resistance is extremely high, blocking current.",
      },
      {
        id: "further-electricity-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "resistance-ohms-law",
        question: "A filament lamp draws 0.5 A at 3 V, and draws 1.2 A when the potential difference is raised to 12 V. By how much did the lamp's resistance increase?",
        options: ["2 Ω", "4 Ω", "6 Ω", "10 Ω"],
        answerIndex: 1,
        hints: [
          "Calculate the resistance at 3 V using {{R = V / I}}.",
          "Calculate the resistance at 12 V using {{R = V / I}}.",
          "Subtract the lower resistance from the higher resistance.",
        ],
        explanation:
          "At 3 V: {{R_1 = 3 / 0.5 = 6}} Ω. At 12 V: {{R_2 = 12 / 1.2 = 10}} Ω. The resistance increased by {{10 - 6 = 4}} Ω as the filament heated up.",
      },
      {
        id: "further-electricity-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "resistance-ohms-law",
        question: "An LDR and a fixed resistor are connected in series across a 6 V battery. As night falls and light fades, what happens to the circuit current and the potential difference across the LDR?",
        options: [
          "Circuit current increases and PD across the LDR decreases",
          "Circuit current stays fixed and PD across the LDR stays fixed",
          "Circuit current decreases and PD across the LDR increases",
          "Circuit current decreases and PD across the LDR decreases",
        ],
        answerIndex: 2,
        hints: [
          "In darkness, does an LDR's resistance increase or decrease?",
          "Higher total series resistance reduces current, AND the larger resistor in a series pair takes a larger share of the 6 V supply!",
        ],
        explanation:
          "In darkness, the LDR's resistance rises sharply. Total series resistance rises so current falls, while the LDR now represents a bigger fraction of total resistance and claims a larger share of the 6 V potential difference.",
      },
      {
        id: "further-electricity-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "A thermistor connected in series with a 9 V battery and an ammeter is lowered from warm water into an ice bath. What happens to the thermistor's resistance and the ammeter reading?",
        options: [
          "Resistance decreases and the ammeter reading increases",
          "Resistance decreases and the ammeter reading decreases",
          "Resistance stays unchanged and the ammeter reading stays steady",
          "Resistance increases and the ammeter reading decreases",
        ],
        answerIndex: 3,
        hints: [
          "In an NTC thermistor, lowering the temperature produces the opposite change to heating.",
          "Higher resistance at constant supply voltage means smaller current.",
        ],
        explanation:
          "Cooling an NTC thermistor increases its resistance steeply. With a fixed 9 V battery, higher resistance means a smaller current ({{I = V / R}}), so the ammeter reading decreases.",
      },
      {
        id: "further-electricity-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "electrical-power-safety-static",
        question: "A 12 Ω electric heater coil is connected directly to a 24 V DC supply. What is the electrical power of the heater?",
        options: ["288 W", "48 W", "12 W", "24 W"],
        answerIndex: 1,
        hints: [
          "First find the current through the heater using Ohm's Law {{I = V / R}}.",
          "Then calculate power using {{P = I * V}}.",
        ],
        explanation:
          "Current is {{I = 24 / 12 = 2}} A. Power is {{P = I * V = 2 * 24 = 48}} W. Multiplying 24 × 12 directly gives the wrong trap 288 W.",
      },
      {
        id: "further-electricity-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "Why must a mains switch and fuse ALWAYS be connected in the live wire rather than the neutral wire?",
        options: [
          "Because the neutral wire carries a much higher voltage than the live wire",
          "Because current only flows through the live wire and never enters neutral",
          "Because breaking the live wire isolates the appliance from the 230 V supply",
          "Because the brown copper wire melts faster than the blue copper wire",
        ],
        answerIndex: 2,
        hints: [
          "Which wire sits at an alternating 230 V potential relative to earth?",
          "If a switch were in the neutral wire only, what voltage would still reach the inside of the appliance when switched off?",
        ],
        explanation:
          "Placing the switch and fuse in the live wire disconnects the appliance from the 230 V potential when off or faulted. Breaking only the neutral wire leaves internal parts live at 230 V!",
      },
      {
        id: "further-electricity-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "Why does a double-insulated phone charger with a sealed plastic casing NOT require an earth wire?",
        options: [
          "The outer plastic casing is an insulator and cannot become live if a wire comes loose",
          "Plastic casings conduct fault currents directly into the surrounding air safely",
          "Double-insulated appliances never use any live or neutral conductors inside",
          "Phone chargers draw currents too small to ever cause a dangerous electric shock",
        ],
        answerIndex: 0,
        hints: [
          "What material is the outside of a double-insulated appliance made from?",
          "Why would an earth wire attached to plastic serve no purpose?",
        ],
        explanation:
          "A double-insulated appliance has a non-conducting plastic outer casing (plus internal insulation), so a user cannot touch live metal even if an internal live wire comes loose.",
      },
      {
        id: "further-electricity-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "electrical-power-safety-static",
        question: "Before refuelling an aircraft at Changi Airport, ground crew connect a copper earthing cable between the fuel tanker and the plane. Why is this safety step essential?",
        options: [
          "To power the aircraft's cabin lights while the main jet engines are turned off",
          "To keep the aviation fuel warm so it flows rapidly through the rubber hose",
          "To magnetise the aluminium wings so fuel droplets stick inside the tank",
          "To discharge static built up by fuel friction so no spark ignites fuel vapour",
        ],
        answerIndex: 3,
        hints: [
          "Fuel rushing rapidly past the insulating walls of a hose creates friction.",
          "What danger arises if a large potential difference builds up near flammable vapour?",
        ],
        explanation:
          "Friction between fast-flowing fuel and the hose transfers electrons, creating static charge. An earthing cable lets charge flow away safely so no spark can jump and ignite fuel vapour.",
      },
      {
        id: "further-electricity-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "charge-current-pd",
        question: "A student accidentally connects a voltmeter in series with a 6 V battery and a small lamp instead of in parallel across the lamp. What happens to the lamp and why?",
        options: [
          "The lamp fails to light because the voltmeter's huge resistance cuts current almost to zero",
          "The lamp glows far too brightly because the voltmeter doubles the battery voltage",
          "The lamp burns out immediately because the voltmeter has nearly zero resistance",
          "The lamp lights normally while the voltmeter displays the circuit current in amps",
        ],
        answerIndex: 0,
        hints: [
          "Recall whether a voltmeter has an extremely high or extremely low internal resistance.",
          "Think about what putting an enormous resistance inside a single series loop does to {{I = V / R_total}}.",
        ],
        explanation:
          "A voltmeter has an extremely high internal resistance, so wiring it in series raises total circuit resistance hugely and cuts current almost to zero—the lamp stays dark. Confusing a voltmeter with an ammeter leads to the false short-circuit trap.",
      },
      {
        id: "further-electricity-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "charge-current-pd",
        question: "Wire P transfers 150 C of charge in 1 minute, while Wire Q transfers 90 C of charge in 30 seconds. Which wire carries the larger current, and by how much?",
        options: [
          "Wire P carries 60 A more than Wire Q",
          "Wire P carries 0.5 A more than Wire Q",
          "Wire Q carries 0.5 A more than Wire P",
          "Both wires carry an identical current of 2.5 A",
        ],
        answerIndex: 2,
        hints: [
          "Convert 1 minute to 60 seconds before calculating Wire P's current with {{I = Q / t}}.",
          "Compare the two rates of charge flow (coulombs per second) rather than raw total charge.",
        ],
        explanation:
          "Wire P carries {{I_P = 150 / 60 = 2.5}} A, while Wire Q carries {{I_Q = 90 / 30 = 3.0}} A. Therefore Wire Q carries {{3.0 - 2.5 = 0.5}} A more current despite moving less total charge. Subtracting raw coulombs (150 − 90 = 60) confuses charge with current.",
      },
      {
        id: "further-electricity-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "series-parallel-circuits",
        question: "Three identical 15 Ω resistors are connected in parallel across a 15 V battery. What is the combined total resistance of all three resistors?",
        options: ["45 Ω", "5 Ω", "7.5 Ω", "15 Ω"],
        answerIndex: 1,
        hints: [
          "Each of the three parallel branches receives the full 15 V potential difference.",
          "Find each branch current ({{15 / 15}}), sum all three currents, then divide 15 V by {{I_total}}.",
        ],
        explanation:
          "Each 15 Ω branch carries {{15 / 15 = 1}} A, so total battery current is {{1 + 1 + 1 = 3}} A. Combined resistance is {{R_total = 15 / 3 = 5}} Ω (one-third of one resistor). Adding them to get 45 Ω applies the series rule by mistake.",
      },
      {
        id: "further-electricity-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "resistance-ohms-law",
        question: "Why does heating an NTC thermistor reduce its resistance, whereas heating a tungsten lamp filament increases its resistance?",
        options: [
          "Heating frees extra charge carriers in the semiconductor thermistor, outweighing ion vibrations",
          "Heating makes the thermistor's atoms stop vibrating while tungsten ions vibrate faster",
          "Heating destroys the tungsten wire's free electrons while creating protons in the thermistor",
          "Heating lowers supply voltage across the thermistor while raising voltage across the filament",
        ],
        answerIndex: 0,
        hints: [
          "Compare how the number of available charge carriers changes with heat in a metal versus a semiconductor.",
          "In a metal filament, the free-electron count is fixed, so only lattice vibrations increase.",
        ],
        explanation:
          "An NTC thermistor is made of a semiconductor: extra heat frees many more charge carriers, vastly outweighing extra lattice vibrations so resistance falls. Claiming atoms stop vibrating when heated contradicts kinetic particle theory.",
      },
      {
        id: "further-electricity-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "electrical-power-safety-static",
        question: "A bedside lamp normally draws 0.4 A from the 230 V mains, but someone replaces its blown 3 A plug fuse with a 13 A fuse. Why is this dangerous?",
        options: [
          "The 13 A fuse immediately forces 13 A through the lamp and shatters the bulb",
          "The 13 A fuse will melt every time the bedside lamp is switched on normally",
          "The 13 A fuse connects the live wire directly onto the lamp's metal stand",
          "A fault current below 13 A could overheat the thin flex without melting the fuse",
        ],
        answerIndex: 3,
        hints: [
          "Does a fuse control how much current flows in normal use, or set the maximum fault current before breaking?",
          "Imagine a 10 A fault flowing through a thin bedside-lamp cable designed for 3 A.",
        ],
        explanation:
          "A fuse does not force current into an appliance; it sets the trip threshold. Fitting a 13 A fuse lets a dangerous fault current of 10 A overheat the thin lamp flex and cause a fire before the fuse ever melts. Believing a higher rating is safer is a classic exam trap.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 4 — Charge, Symbols, Series & Parallel Reasoning (20 Qs)
  // ===========================================================================
  {
    id: "further-electricity-m4",
    title: "MCQ Paper 4 — Charge, Symbols, Series & Parallel Reasoning",
    questions: [
      {
        id: "further-electricity-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "charge-current-pd",
        question: "Which subatomic particles drift through a copper wire to carry electric current around a closed circuit?",
        options: [
          "Positive copper ions moving along the metal lattice",
          "Positively charged protons released from the battery cells",
          "Negatively charged delocalised electrons drifting through the wire",
          "Uncharged neutrons pushed steadily along the copper strand",
        ],
        answerIndex: 2,
        hints: [
          "Remember which particles are free to move inside a metallic structure.",
          "Positive metal ions stay locked in fixed lattice positions and only vibrate.",
        ],
        explanation:
          "Electric current in metal wires is the drift of negatively charged delocalised electrons through a fixed lattice of positive metal ions. Protons and ions never travel along solid copper wires.",
      },
      {
        id: "further-electricity-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "charge-current-pd",
        question: "Potential difference is measured in volts (V). Which statement correctly defines one volt?",
        options: [
          "One joule of energy transferred per coulomb of charge",
          "One coulomb of charge passing a circuit point each second",
          "One joule of energy transferred by a device each second",
          "One ohm of resistance per ampere of current",
        ],
        answerIndex: 0,
        hints: [
          "Look at the equation linking energy, charge, and potential difference: {{E = Q * V}}.",
          "Rearrange to {{V = E / Q}} and read the units of numerator and denominator.",
        ],
        explanation:
          "Potential difference is energy transferred per unit charge (1 V = 1 J/C). One coulomb per second defines 1 amp (current), and one joule per second defines 1 watt (power)—two common mix-ups.",
      },
      {
        id: "further-electricity-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "charge-current-pd",
        question: "In the standard circuit diagram symbol for a single cell, what do the two vertical parallel lines represent?",
        options: [
          "Two identical lines whose thickness shows the cell's voltage",
          "Short thick line is positive (+); long thin line is negative (−)",
          "The alternating live and neutral terminals of a mains supply",
          "Long thin line is positive (+); short thick line is negative (−)",
        ],
        answerIndex: 3,
        hints: [
          "Visualise a drawn cell symbol: one line is taller and thinner, the other is shorter and thicker.",
          "Think: a plus sign (+) takes more ink length than a minus sign (−), matching the longer line!",
        ],
        explanation:
          "In a standard cell symbol, the long thin vertical line represents the positive (+) terminal and the short thick vertical line represents the negative (−) terminal. Reversing the polarity is a frequent diagram error.",
      },
      {
        id: "further-electricity-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "A small fan motor transfers 540 J of energy while running across a 12 V potential difference. How much electric charge passed through the motor?",
        options: ["6480 C", "45 C", "552 C", "0.022 C"],
        answerIndex: 1,
        hints: [
          "Use the equation {{E = Q * V}} and rearrange to make charge {{Q}} the subject.",
          "Divide energy transferred (540 J) by potential difference (12 V).",
        ],
        explanation:
          "Rearranging {{E = Q * V}} gives {{Q = E / V = 540 / 12 = 45}} C. Multiplying 540 × 12 yields 6480 C, which forgets to rearrange the formula.",
      },
      {
        id: "further-electricity-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "A student accidentally wires a low-resistance ammeter in parallel directly across a 6 V battery. What is the most likely outcome?",
        options: [
          "A dangerously large short-circuit current surges through the ammeter",
          "The ammeter accurately displays the battery's potential difference in volts",
          "No current flows at all because ammeters block parallel branch flow",
          "The battery voltage safely drops to zero without heating the leads",
        ],
        answerIndex: 0,
        hints: [
          "Recall that an ammeter is engineered to have an extremely low internal resistance.",
          "Apply {{I = V / R}} when {{V = 6}} V and {{R}} is almost zero!",
        ],
        explanation:
          "Because an ammeter has very low resistance, placing it directly across a battery creates a short circuit: {{I = V / R}} becomes huge, risking a blown meter fuse or overheated wires. Thinking no current flows confuses an ammeter with a high-resistance voltmeter.",
      },
      {
        id: "further-electricity-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "series-parallel-circuits",
        question: "Three components are connected in series to a power supply. Voltmeters across the three components read 2.5 V, 4.0 V, and 5.5 V. What is the potential difference of the power supply?",
        options: ["4.0 V", "5.5 V", "12.0 V", "6.5 V"],
        answerIndex: 2,
        hints: [
          "In a series loop, the supply potential difference is shared between all the components.",
          "Apply {{V_total = V_1 + V_2 + V_3}}.",
        ],
        explanation:
          "In series, component potential differences sum to the supply potential difference: {{V_total = 2.5 + 4.0 + 5.5 = 12.0}} V. Averaging the readings (4.0 V) or picking the largest reading (5.5 V) violates energy conservation.",
      },
      {
        id: "further-electricity-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "A 15 V power supply is connected in series with two resistors. A voltmeter across the first resistor reads 6 V. What is the potential difference across the second resistor?",
        options: ["21 V", "9 V", "6 V", "15 V"],
        answerIndex: 1,
        hints: [
          "In series, the potential differences across the two resistors must add up to 15 V.",
          "Solve {{6 + V_2 = 15}}.",
        ],
        explanation:
          "Because {{V_total = V_1 + V_2}}, the second resistor receives {{15 - 6 = 9}} V. Choosing 15 V mistakenly applies the parallel voltage rule, while adding gives 21 V.",
      },
      {
        id: "further-electricity-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "A lamp and a variable resistor are connected in series to a 9 V battery. The slider is moved so the variable resistor's resistance increases. What happens to the circuit current and the lamp's brightness?",
        options: [
          "Circuit current increases and the lamp glows more brightly",
          "Circuit current stays unchanged and the lamp becomes dimmer",
          "Circuit current decreases and the lamp glows more brightly",
          "Circuit current decreases and the lamp becomes dimmer",
        ],
        answerIndex: 3,
        hints: [
          "Raising the variable resistor's value increases the total resistance of the series loop.",
          "With fixed battery voltage (9 V), higher total resistance means smaller current everywhere in the loop.",
        ],
        explanation:
          "Increasing the variable resistor raises total series resistance, so circuit current drops everywhere ({{I = V / R_total}}). Less current flows through the lamp (and it takes a smaller share of 9 V), so the lamp becomes dimmer. Thinking current stays unchanged forgets Ohm's Law.",
      },
      {
        id: "further-electricity-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "Two identical bulbs are connected in parallel across a 6 V battery. A third identical bulb is then connected in a new parallel branch. What happens to the brightness of the original two bulbs?",
        options: [
          "Each original bulb stays at the same brightness because each still gets 6 V",
          "Each original bulb becomes dimmer because the 6 V is now shared three ways",
          "Each original bulb glows brighter because total battery current increased",
          "One original bulb goes dark while the other glows twice as brightly",
        ],
        answerIndex: 0,
        hints: [
          "Does adding a new parallel branch change the potential difference across the existing parallel branches?",
          "If a bulb's voltage and resistance are unchanged, its current and brightness cannot change.",
        ],
        explanation:
          "Every parallel branch sits directly across the full 6 V battery, so adding a third branch leaves each original bulb's voltage, current, and brightness unchanged (while total battery current rises). Expecting them to dim applies the series voltage-sharing rule to a parallel circuit.",
      },
      {
        id: "further-electricity-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "Three branches are connected in parallel across a 12 V supply. Branch 1 carries 0.8 A, branch 2 carries 1.4 A, and the total current leaving the supply is 3.5 A. What current flows in branch 3?",
        options: ["5.7 A", "2.2 A", "3.5 A", "1.3 A"],
        answerIndex: 3,
        hints: [
          "In a parallel circuit, all branch currents add up to the total current leaving the supply.",
          "First add 0.8 A and 1.4 A, then subtract that subtotal from 3.5 A.",
        ],
        explanation:
          "By the parallel current rule, {{I_total = I_1 + I_2 + I_3}}, so {{I_3 = 3.5 - (0.8 + 1.4) = 3.5 - 2.2 = 1.3}} A. Stopping at 2.2 A gives only the sum of the first two branches, and adding all three gives 5.7 A.",
      },
      {
        id: "further-electricity-m4-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "series-parallel-circuits",
        question: "An engineer connects an 8 Ω heating strip and a 40 Ω indicator lamp in parallel across a 12 V supply. Without calculating the exact value, what MUST be true about their combined total resistance?",
        options: [
          "It lies halfway between 8 Ω and 40 Ω, at about 24 Ω",
          "It equals exactly 48 Ω, the sum of both components",
          "It is strictly smaller than 8 Ω, the smallest branch",
          "It is strictly greater than 40 Ω, the largest branch",
        ],
        answerIndex: 2,
        hints: [
          "Think about how adding a second parallel pathway affects total current from a fixed 12 V supply.",
          "Even the 8 Ω branch alone gives a resistance of 8 Ω—does adding the 40 Ω branch in parallel raise or lower total resistance?",
        ],
        explanation:
          "Adding any branch in parallel opens an extra pathway for current, raising total battery current for the same voltage. Since {{R_total = V / I_total}}, the combined parallel resistance is ALWAYS strictly smaller than the smallest branch resistor (here smaller than 8 Ω; in fact 6.67 Ω). Adding to get 48 Ω or averaging to 24 Ω are common traps.",
      },
      {
        id: "further-electricity-m4-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "resistance-ohms-law",
        question: "Which circuit symbol shows a resistor rectangle inside a circle with two parallel arrows pointing INWARD toward the resistor?",
        options: [
          "Light-emitting diode (LED)",
          "Light-dependent resistor (LDR)",
          "Negative temperature thermistor",
          "Adjustable variable resistor",
        ],
        answerIndex: 1,
        hints: [
          "Notice the base component inside the circle is a resistor rectangle, not a diode triangle.",
          "Inward arrows show light shining ONTO the component rather than light being emitted outward.",
        ],
        explanation:
          "A resistor inside a circle with two inward arrows represents a Light-Dependent Resistor (LDR), because incoming light lowers its resistance. Confusing inward and outward arrows is the classic LDR vs LED mix-up.",
      },
      {
        id: "further-electricity-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "A 50 Ω fixed resistor is connected to a power pack and carries a current of 160 mA. What is the potential difference across the resistor?",
        options: ["8 V", "8000 V", "3.2 V", "0.8 V"],
        answerIndex: 0,
        hints: [
          "Convert 160 mA into amps by dividing by 1000 before using Ohm's Law.",
          "Substitute current in amps and resistance in ohms into {{V = I * R}}.",
        ],
        explanation:
          "Convert first: 160 mA = 0.16 A. Then {{V = I * R = 0.16 * 50 = 8}} V. Forgetting to convert milliamps to amps produces the unrealistic trap answer 8000 V.",
      },
      {
        id: "further-electricity-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "On an I–V graph (current I on the vertical axis, potential difference V on the horizontal axis), a straight line through the origin passes through the point (10 V, 0.4 A). What is the resistance of this conductor?",
        options: ["0.04 Ω", "4 Ω", "10.4 Ω", "25 Ω"],
        answerIndex: 3,
        hints: [
          "Read the potential difference V = 10 V and current I = 0.4 A directly from the point.",
          "Use {{R = V / I}} rather than the raw gradient {{I / V}}.",
        ],
        explanation:
          "Resistance is {{R = V / I = 10 / 0.4 = 25}} Ω. Computing the graph's gradient {{I / V = 0.4 / 10 = 0.04}} gives {{1 / R}} instead of {{R}}—a very frequent I–V graph error.",
      },
      {
        id: "further-electricity-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "While investigating the I–V characteristic of a metal wire in a school lab, why should a student switch off the power supply between taking readings?",
        options: [
          "To allow the power supply voltage to recharge between measurements",
          "To let the ammeter needle reset to zero before each reading",
          "To stop the wire warming up so its temperature remains constant",
          "To reverse the direction of electrons inside the connecting leads",
        ],
        answerIndex: 2,
        hints: [
          "Recall the key physical condition needed for a metal wire to obey Ohm's Law.",
          "What happens to a thin wire's resistance if current flows continuously and heats it up?",
        ],
        explanation:
          "Ohm's Law holds only at constant temperature. Switching off between readings stops the wire heating up, preventing its resistance from rising and curving the graph. Recharging the supply or resetting the meter is unnecessary.",
      },
      {
        id: "further-electricity-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "An automatic classroom air-conditioner uses an NTC thermistor to sense room temperature. As the room cools down from 28 °C to 20 °C, how does the thermistor's resistance change?",
        options: [
          "It decreases sharply as the room cools down",
          "It increases sharply as the room cools down",
          "It drops to zero once the room reaches 20 °C",
          "It remains unchanged because sensors keep constant resistance",
        ],
        answerIndex: 1,
        hints: [
          "Remember T-U-R-D (Temperature Up → Resistance Down) for an NTC thermistor.",
          "Here the temperature is going DOWN, so apply the reverse trend.",
        ],
        explanation:
          "In an NTC thermistor, higher temperature lowers resistance, so cooling the room from 28 °C to 20 °C causes its resistance to increase sharply. Thinking cooling lowers resistance confuses a semiconductor thermistor with a metal filament.",
      },
      {
        id: "further-electricity-m4-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "electrical-power-safety-static",
        question: "Why are the three contact pins of a UK or Singapore mains plug made of brass while the outer plug casing is made of rigid plastic?",
        options: [
          "Brass insulates the user's fingers while plastic conducts mains current",
          "Both brass and plastic conduct mains electricity equally well at 230 V",
          "Brass melts rapidly like a fuse while plastic strengthens copper wires",
          "Brass conducts electricity reliably while plastic insulates the user's hand",
        ],
        answerIndex: 3,
        hints: [
          "Classify brass (a metal alloy) and plastic as either electrical conductors or electrical insulators.",
          "Which part must carry current into the wall socket, and which part do humans grip?",
        ],
        explanation:
          "Brass is a strong, corrosion-resistant metal that conducts electricity cleanly into the socket, whereas plastic is an electrical insulator that prevents anyone gripping the plug from receiving a shock. Reversing conductor and insulator roles is a basic trap.",
      },
      {
        id: "further-electricity-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "A 1.15 kW electric grill operates on the 230 V mains supply. What normal operating current does it draw?",
        options: ["5 A", "0.005 A", "200 A", "264.5 A"],
        answerIndex: 0,
        hints: [
          "First convert 1.15 kW into watts by multiplying by 1000.",
          "Rearrange {{P = I * V}} to {{I = P / V}} and divide by 230 V.",
        ],
        explanation:
          "Convert power first: 1.15 kW = 1150 W. Then {{I = P / V = 1150 / 230 = 5}} A. Dividing 1.15 by 230 without converting kilowatts to watts yields the common exam trap 0.005 A.",
      },
      {
        id: "further-electricity-m4-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "A hairdryer displays a symbol showing one square neatly nested inside a larger square on its label. What does this symbol tell a user?",
        options: [
          "The appliance must be fitted with a thick green-and-yellow earth wire",
          "The appliance is double insulated and does not require an earth wire",
          "The appliance contains two separate 13 A fuses wired in parallel",
          "The appliance operates only on a low-voltage DC battery pack",
        ],
        answerIndex: 1,
        hints: [
          "Count the two nested protective layers represented by the double-square icon.",
          "What safety wire becomes unnecessary when an appliance has a sealed insulating plastic outer shell?",
        ],
        explanation:
          "The double-square symbol marks a double-insulated appliance with a non-conducting plastic outer casing that cannot become live, so it needs no earth wire. Assuming it still requires an earth wire misunderstands double insulation.",
      },
      {
        id: "further-electricity-m4-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "A dry cloth is rubbed vigorously against an insulating polythene rod, transferring electrons from the cloth onto the rod. If the cloth and rod are then held close together without touching, how do they interact?",
        options: [
          "They repel because both surfaces gained extra negative electrons",
          "They exert no force because total charge remained zero overall",
          "They attract because the rod is negative and the cloth is positive",
          "They repel because friction always creates matching charges on both",
        ],
        answerIndex: 2,
        hints: [
          "If electrons left the cloth and moved onto the rod, what net charge is left on each object?",
          "Apply the electrostatic rule for opposite (unlike) charges.",
        ],
        explanation:
          "Gaining electrons makes the polythene rod negatively charged, while losing those exact electrons leaves the cloth positively charged. Because unlike charges attract, the rod and cloth pull toward each other. Thinking both become negative forgets charge conservation.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 5 — Resistance, I–V Graphs & Sensing Circuits (20 Qs)
  // ===========================================================================
  {
    id: "further-electricity-m5",
    title: "MCQ Paper 5 — Resistance, I–V Graphs & Sensing Circuits",
    questions: [
      {
        id: "further-electricity-m5-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "A steady current of 600 mA flows through a bicycle tail-light for 5 minutes. What total charge passes through the lamp?",
        options: ["3 C", "180 C", "3000 C", "180000 C"],
        answerIndex: 1,
        hints: [
          "Convert 600 mA to amps (÷ 1000) AND 5 minutes to seconds (× 60) first.",
          "Multiply current in amps by time in seconds using {{Q = I * t}}.",
        ],
        explanation:
          "Convert both units to SI: {{I = 600 / 1000 = 0.6}} A and {{t = 5 * 60 = 300}} s. Then {{Q = 0.6 * 300 = 180}} C. Leaving time in minutes gives 3 C, and leaving current in milliamps gives 180000 C.",
      },
      {
        id: "further-electricity-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "A wireless speaker transfers 720 C of electric charge while running at a constant current of 0.4 A. For how many minutes was the speaker playing?",
        options: ["4.8 minutes", "18 minutes", "12 minutes", "30 minutes"],
        answerIndex: 3,
        hints: [
          "Rearrange {{Q = I * t}} to find the time in seconds first: {{t = Q / I}}.",
          "Divide the time in seconds by 60 to convert to minutes.",
        ],
        explanation:
          "First find time in seconds: {{t = 720 / 0.4 = 1800}} s. Converting to minutes: {{1800 / 60 = 30}} minutes. Multiplying 720 × 0.4 = 288 s (4.8 minutes) misuses the charge formula.",
      },
      {
        id: "further-electricity-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "In a simple DC circuit with a battery on the left and a lamp on the right, conventional current is drawn clockwise around the loop. Which way do free electrons actually drift in the copper wires?",
        options: [
          "Anticlockwise, from the negative terminal toward the positive terminal",
          "Clockwise, travelling alongside conventional current from positive to negative",
          "Back and forth in place without ever circulating around the closed loop",
          "Anticlockwise, moving away from the positive terminal toward negative",
        ],
        answerIndex: 0,
        hints: [
          "Remember that conventional current and electron drift point in opposite directions.",
          "Negatively charged electrons are repelled by the negative terminal and attracted toward positive.",
        ],
        explanation:
          "Because electrons carry negative charge, they drift from the negative (−) terminal to the positive (+) terminal—directly opposite (anticlockwise) to clockwise conventional current. Assuming electrons follow conventional arrows is a common misconception.",
      },
      {
        id: "further-electricity-m5-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "charge-current-pd",
        question: "A 6 V torch bulb carries a steady current of 0.5 A for 4 minutes. How much electrical energy is transferred by the charge passing through the bulb?",
        options: ["12 J", "120 J", "720 J", "1440 J"],
        answerIndex: 2,
        hints: [
          "Convert 4 minutes into seconds (× 60) first.",
          "Find total charge with {{Q = I * t}}, then multiply by 6 V using {{E = Q * V}}.",
        ],
        explanation:
          "Time is {{t = 4 * 60 = 240}} s, so charge is {{Q = 0.5 * 240 = 120}} C and energy is {{E = Q * V = 120 * 6 = 720}} J. Leaving time in minutes gives 12 J, while stopping at charge gives 120.",
      },
      {
        id: "further-electricity-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "A 6 Ω resistor and a 14 Ω resistor are wired in series across a 10 V battery. What is the potential difference across the 6 Ω resistor?",
        options: ["7 V", "10 V", "5 V", "3 V"],
        answerIndex: 3,
        hints: [
          "Add the two series resistances first, then find the single circuit current using {{I = V / R_total}}.",
          "Multiply that series current by 6 Ω using {{V = I * R}}.",
        ],
        explanation:
          "Total resistance is {{6 + 14 = 20}} Ω, so series current is {{10 / 20 = 0.5}} A. Across the 6 Ω resistor, {{V = 0.5 * 6 = 3}} V. Answering 7 V gives the voltage across the 14 Ω resistor instead, while 10 V treats the circuit as parallel.",
      },
      {
        id: "further-electricity-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "A 12 V car battery powers two identical parallel headlights (each drawing 3 A) and one parallel dashboard radio (drawing 1.5 A). What total electric charge leaves the battery in 20 seconds?",
        options: ["90 C", "150 C", "7.5 C", "120 C"],
        answerIndex: 1,
        hints: [
          "Remember there are TWO parallel headlights plus the radio: sum all three branch currents to get {{I_total}}.",
          "Once you know total battery current, calculate charge with {{Q = I * t}}.",
        ],
        explanation:
          "All three parallel branches draw current from the battery: {{I_total = 3 + 3 + 1.5 = 7.5}} A. Over 20 seconds, total charge is {{Q = I * t = 7.5 * 20 = 150}} C. Forgetting the second headlight yields 90 C, ignoring the radio gives 120 C, and stopping at 7.5 confuses current with charge.",
      },
      {
        id: "further-electricity-m5-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "series-parallel-circuits",
        question: "A 10 Ω resistor and an unknown resistor Y are connected in parallel across a 20 V supply. The total current leaving the supply is 7 A. What is the resistance of Y?",
        options: ["4 Ω", "10 Ω", "2.86 Ω", "5 Ω"],
        answerIndex: 0,
        hints: [
          "Find the current in the 10 Ω branch across 20 V using {{I = V / R}}.",
          "Subtract that branch current from 7 A to find the current flowing through resistor Y.",
          "Finally apply {{R_Y = 20 / I_Y}}.",
        ],
        explanation:
          "The 10 Ω branch carries {{20 / 10 = 2}} A, leaving {{I_Y = 7 - 2 = 5}} A through resistor Y. Across 20 V, {{R_Y = 20 / 5 = 4}} Ω. Choosing 5 Ω confuses the 5 A branch current with resistance, while 2.86 Ω is the combined resistance {{20 / 7}}.",
      },
      {
        id: "further-electricity-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "Two identical 4 Ω resistors are connected first in series and then rewired in parallel across an 8 V battery. How do their combined resistances compare?",
        options: [
          "2 Ω in series and 8 Ω in parallel",
          "8 Ω in series and 4 Ω in parallel",
          "8 Ω in series and 2 Ω in parallel",
          "16 Ω in series and 2 Ω in parallel",
        ],
        answerIndex: 2,
        hints: [
          "In series, add the two resistances directly ({{R_1 + R_2}}).",
          "For two identical resistors in parallel, their combined resistance is exactly half of one resistor ({{R / 2}}).",
        ],
        explanation:
          "In series the resistances add to {{4 + 4 = 8}} Ω, whereas in parallel two identical 4 Ω pathways carry double the current so combined resistance halves to {{4 / 2 = 2}} Ω. Multiplying 4 × 4 = 16 Ω is a common series error.",
      },
      {
        id: "further-electricity-m5-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "series-parallel-circuits",
        question: "A circuit has a 5 Ω resistor in series with two parallel branches, each containing a 10 Ω resistor, connected across a 20 V supply. What total current leaves the supply?",
        options: ["0.8 A", "2 A", "4 A", "1.33 A"],
        answerIndex: 1,
        hints: [
          "First collapse the parallel pair of two identical 10 Ω resistors into one equivalent resistance ({{R / 2}}).",
          "Add that equivalent resistance to the 5 Ω series resistor, then divide 20 V by {{R_total}}.",
        ],
        explanation:
          "Two identical 10 Ω resistors in parallel act like {{10 / 2 = 5}} Ω. In series with the 5 Ω resistor, {{R_total = 5 + 5 = 10}} Ω, so {{I = 20 / 10 = 2}} A. Adding 5 + 10 + 10 = 25 Ω gives the series trap 0.8 A.",
      },
      {
        id: "further-electricity-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "A student records four measurements for a component: (2 V, 0.40 A), (4 V, 0.70 A), (6 V, 0.90 A), and (8 V, 1.00 A). Which component produced these measurements?",
        options: [
          "A tungsten filament lamp",
          "An ohmic fixed metal resistor",
          "A reverse-biased silicon diode",
          "An illuminated light-dependent resistor",
        ],
        answerIndex: 0,
        hints: [
          "Compute {{R = V / I}} at 2 V and again at 8 V to see whether resistance stays fixed or changes.",
          "Which component shows increasing resistance as voltage and current rise?",
        ],
        explanation:
          "Computing {{R = V / I}} gives 5.0 Ω at 2 V, 5.7 Ω at 4 V, 6.7 Ω at 6 V, and 8.0 Ω at 8 V—resistance rises as heating increases ion vibrations, matching a filament lamp. Assuming it is ohmic simply because current rises with voltage overlooks non-constant {{V / I}}.",
      },
      {
        id: "further-electricity-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "Why is it incorrect to calculate the resistance of a glowing filament lamp at 6 V by finding the gradient of a tangent line on its curved I–V graph?",
        options: [
          "Because a filament lamp has zero resistance once the tungsten glows",
          "Because the equation R = V / I cannot be used on metal wires",
          "Because the gradient of any curved graph always measures power",
          "Because resistance at a point equals V divided by I, not tangent slope",
        ],
        answerIndex: 3,
        hints: [
          "How is resistance {{R}} defined at a single operating point on an I–V curve?",
          "On a curve, does the tangent slope equal the ratio {{I / V}} of the coordinates?",
        ],
        explanation:
          "Resistance at any point on an I–V graph is ALWAYS defined by the coordinate ratio {{R = V / I}}, not the local tangent gradient (which only matches {{1 / R}} on a straight line through the origin). Thinking {{R = V / I}} fails on non-ohmic components is a widespread misconception.",
      },
      {
        id: "further-electricity-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "In forward bias, a silicon semiconductor diode is connected across a 0.2 V supply and then across a 0.9 V supply. How does the current compare?",
        options: [
          "Large current at 0.2 V, dropping to zero above 0.7 V",
          "Identical moderate current at both 0.2 V and 0.9 V",
          "Virtually zero current at 0.2 V, rising sharply above ~0.7 V",
          "Current flows in reverse at 0.2 V and stops completely at 0.9 V",
        ],
        answerIndex: 2,
        hints: [
          "Remember the forward-bias threshold potential difference on a diode's I–V graph.",
          "Compare 0.2 V and 0.9 V against the ~0.7 V turn-on threshold.",
        ],
        explanation:
          "Even in forward bias, a diode barely conducts until potential difference exceeds its small threshold (~0.7 V). At 0.2 V current is virtually zero, whereas at 0.9 V resistance drops sharply and current rises steeply. Assuming conduction begins immediately at 0.01 V misses the threshold.",
      },
      {
        id: "further-electricity-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "A light-meter circuit has an LDR in series with a fixed resistor across a 5 V supply. When you carry it outside into bright sunlight, what happens to circuit current and the potential difference across the FIXED resistor?",
        options: [
          "Circuit current decreases and PD across the fixed resistor decreases",
          "Circuit current increases and PD across the fixed resistor increases",
          "Circuit current increases and PD across the fixed resistor decreases",
          "Circuit current decreases and PD across the fixed resistor increases",
        ],
        answerIndex: 1,
        hints: [
          "Remember L-U-R-D: bright sunlight makes the LDR's resistance drop sharply.",
          "Lower total resistance raises circuit current {{I}}; now apply {{V_fixed = I * R_fixed}}!",
        ],
        explanation:
          "Bright light sharply reduces the LDR's resistance, lowering total series resistance so circuit current increases. Since the fixed resistor's resistance stays constant, {{V = I * R}} across the fixed resistor increases (while PD across the LDR drops—the trap if you look at the wrong component!).",
      },
      {
        id: "further-electricity-m5-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "resistance-ohms-law",
        question: "A fire-alarm circuit connects an NTC thermistor in series with a 40 Ω fixed resistor across a 12 V supply. At high temperature, a voltmeter across the 40 Ω resistor reads 8 V. What is the thermistor's resistance at this temperature?",
        options: ["20 Ω", "60 Ω", "80 Ω", "4 Ω"],
        answerIndex: 0,
        hints: [
          "Find the shared series current from the known 40 Ω resistor: {{I = 8 / 40}}.",
          "Find the remaining voltage across the thermistor ({{12 - 8}} V), then compute {{R_therm = V_therm / I}}.",
        ],
        explanation:
          "Series current is {{I = 8 / 40 = 0.2}} A and PD across the thermistor is {{12 - 8 = 4}} V, so {{R_therm = 4 / 0.2 = 20}} Ω (half of 40 Ω because it takes half the voltage). Stopping at total resistance {{12 / 0.2 = 60}} Ω forgets to subtract 40 Ω.",
      },
      {
        id: "further-electricity-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "resistance-ohms-law",
        question: "A filament bulb draws 0.4 A at 2 V and draws 0.8 A at 8 V. How many times greater is the bulb's resistance at 8 V than at 2 V?",
        options: ["4 times greater", "5 times greater", "0.5 times greater", "2 times greater"],
        answerIndex: 3,
        hints: [
          "Calculate resistance at 2 V using {{R = V / I}}, then calculate resistance at 8 V.",
          "Divide the 8 V resistance by the 2 V resistance.",
        ],
        explanation:
          "At 2 V, {{R_1 = 2 / 0.4 = 5}} Ω; at 8 V, {{R_2 = 8 / 0.8 = 10}} Ω. Thus resistance is {{10 / 5 = 2}} times greater. Guessing 4 times assumes resistance scales directly with voltage while ignoring that current also doubled.",
      },
      {
        id: "further-electricity-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "A 1200 W hairdryer transfers 144 kJ of electrical energy while drying hair. For how many minutes was the hairdryer switched on?",
        options: ["120 minutes", "0.12 minutes", "2 minutes", "12 minutes"],
        answerIndex: 2,
        hints: [
          "Convert 144 kJ into joules (× 1000) before rearranging {{E = P * t}} to {{t = E / P}}.",
          "Convert your time from seconds into minutes (÷ 60).",
        ],
        explanation:
          "Convert first: 144 kJ = 144 000 J. Time in seconds is {{t = 144000 / 1200 = 120}} s = 2 minutes. Answering 120 minutes forgets the seconds-to-minutes conversion, while 0.12 forgets to convert kJ to J and also skips the seconds-to-minutes step.",
      },
      {
        id: "further-electricity-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "A 60 W USB-C laptop charger can deliver power at either 5 V or 20 V. How does raising the charging voltage from 5 V to 20 V affect the current in the cable?",
        options: [
          "Current falls from 12 A to 3 A, keeping the cable cooler",
          "Current rises from 3 A to 12 A, charging four times faster",
          "Current stays constant at 12 A while voltage quadruples",
          "Current rises from 12 A to 48 A inside the copper leads",
        ],
        answerIndex: 0,
        hints: [
          "Power is fixed at 60 W in both modes; calculate {{I = P / V}} at 5 V and at 20 V.",
          "Lower current means less resistive heating in a thin USB cable.",
        ],
        explanation:
          "Since {{I = P / V}}, delivering 60 W requires {{60 / 5 = 12}} A at 5 V but only {{60 / 20 = 3}} A at 20 V, keeping cables thin and cool. Thinking higher voltage always produces larger current forgets that total power is fixed at 60 W.",
      },
      {
        id: "further-electricity-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "A 1.61 kW electric kitchen steamer operates on the 230 V Singapore mains supply. What is its normal operating current, and which standard plug fuse must be installed?",
        options: [
          "7 A current and a 5 A fuse",
          "7 A current and a 13 A fuse",
          "0.007 A current and a 3 A fuse",
          "14 A current and a 13 A fuse",
        ],
        answerIndex: 1,
        hints: [
          "First convert 1.61 kW into watts (× 1000), then calculate normal current with {{I = P / V}}.",
          "Select the standard plug fuse from 3 A, 5 A, or 13 A that sits just ABOVE that current.",
        ],
        explanation:
          "Converting power gives 1.61 kW = 1610 W, so normal current is {{I = 1610 / 230 = 7}} A. A 5 A fuse is rated below this and could melt in normal use, so a 13 A fuse is required. Forgetting to convert kilowatts to watts produces the common trap 0.007 A.",
      },
      {
        id: "further-electricity-m5-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "Why is the top earth pin of a UK or Singapore BS 1363 3-pin plug deliberately made slightly longer than the live and neutral pins?",
        options: [
          "To deliver 230 V mains voltage before the neutral pin connects",
          "To stop the plug fitting into double-insulated wall sockets",
          "To increase electrical resistance inside the plug during use",
          "To open the socket safety shutters and earth the casing first",
        ],
        answerIndex: 3,
        hints: [
          "Think about which pin enters a wall socket first when you push a 3-pin plug in.",
          "Why is it safer to ground the metal casing BEFORE live contact is ever made?",
        ],
        explanation:
          "The longer earth pin enters the socket first, pushing open the internal safety shutters over the live and neutral holes and earthing any metal casing before live contact occurs. The earth pin sits at 0 V and never supplies 230 V.",
      },
      {
        id: "further-electricity-m5-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "Why can you easily build up a lasting static charge by rubbing a dry plastic ruler with a cloth, but NOT by rubbing a bare copper rod held in your bare hand?",
        options: [
          "Copper atoms contain no electrons that can transfer during rubbing",
          "Plastic contains loose protons that rub off easily onto the cloth",
          "Copper conducts so excess electrons flow straight through your hand to earth",
          "Friction cannot happen between a smooth metal bar and a woollen cloth",
        ],
        answerIndex: 2,
        hints: [
          "Compare the electrical conductivity of plastic (an insulator) and copper (a metal conductor).",
          "Where do any transferred electrons go if they land on a bare metal rod connected to your body?",
        ],
        explanation:
          "Charging by friction lasts only on insulators like plastic because transferred electrons stay trapped on the surface. Copper and the human body conduct electricity, so electrons immediately flow away to earth. Saying metals lack movable electrons reverses conductor physics.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 6 — Multi-Step Circuits, Power & Exam Synthesis (20 Qs)
  // ===========================================================================
  {
    id: "further-electricity-m6",
    title: "MCQ Paper 6 — Multi-Step Circuits, Power & Exam Synthesis",
    questions: [
      {
        id: "further-electricity-m6-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "A power supply transfers 900 J of energy to a motor in 25 seconds while delivering a steady current of 3 A. What is the potential difference across the motor?",
        options: ["36 V", "75 V", "300 V", "12 V"],
        answerIndex: 3,
        hints: [
          "Calculate total charge transferred using {{Q = I * t}} (or power using {{P = E / t}}).",
          "Then find potential difference using {{V = E / Q}} (or {{V = P / I}}).",
        ],
        explanation:
          "Charge transferred is {{Q = 3 * 25 = 75}} C, so {{V = E / Q = 900 / 75 = 12}} V (equivalently {{P = 900 / 25 = 36}} W and {{V = 36 / 3 = 12}} V). Stopping at 36 gives power in watts, and 75 gives charge in coulombs.",
      },
      {
        id: "further-electricity-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "A digital wall clock draws a steady current of 50 mA for 1 hour. How much electric charge flows through the clock?",
        options: ["3 C", "180 C", "50 C", "180000 C"],
        answerIndex: 1,
        hints: [
          "Convert 50 mA into amps (÷ 1000) AND 1 hour into seconds (60 × 60 = 3600 s).",
          "Multiply current in amps by time in seconds: {{Q = I * t}}.",
        ],
        explanation:
          "Converting units gives {{I = 0.05}} A and {{t = 3600}} s, so {{Q = 0.05 * 3600 = 180}} C. Converting 1 hour to 60 instead of 3600 gives 3 C, while forgetting to convert mA gives 180000 C.",
      },
      {
        id: "further-electricity-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "charge-current-pd",
        question: "Which derivation correctly shows why electrical power {{P = I * V}} follows directly from the definitions of current and potential difference?",
        options: [
          "{{I * V = (Q * t) * (E / Q) = E * t}}",
          "{{I * V = (t / Q) * (Q / E) = t / E}}",
          "{{I * V = (Q / t) * (E / Q) = E / t}}",
          "{{I * V = (Q / t) * (Q / E) = Q^2 / (E * t)}}",
        ],
        answerIndex: 2,
        hints: [
          "Write current as charge per unit time ({{I = Q / t}}) and potential difference as energy per unit charge ({{V = E / Q}}).",
          "Multiply those two fractions together and cancel the coulombs ({{Q}}).",
        ],
        explanation:
          "Substituting {{I = Q / t}} and {{V = E / Q}} gives {{I * V = (Q / t) * (E / Q) = E / t = P}} (joules per second = watts). Inverting either ratio prevents {{Q}} from cancelling cleanly.",
      },
      {
        id: "further-electricity-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "charge-current-pd",
        question: "In a circuit testing a fixed resistor with a 9 V battery, an ammeter in series reads 0.00 A while a voltmeter wired in parallel across the resistor reads 9.0 V. Which fault best explains BOTH readings?",
        options: [
          "The resistor wire has snapped open, leaving the voltmeter across the 9 V supply",
          "The ammeter has been replaced with a low-resistance copper connecting lead",
          "The 9 V battery is completely flat and supplies zero potential difference",
          "The resistor has a much smaller resistance than the value printed on it",
        ],
        answerIndex: 0,
        hints: [
          "If the battery were flat, could the voltmeter possibly read 9.0 V?",
          "Trace the path of the voltmeter if the resistor between its two clips breaks open.",
        ],
        explanation:
          "If the resistor breaks open, essentially zero current flows and the ammeter reads 0.00 A because the only remaining loop passes through the voltmeter's huge resistance—which then reads the full 9.0 V supply across the break. A flat battery would give 0 V on the voltmeter too.",
      },
      {
        id: "further-electricity-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "Two resistors X and Y are wired in series across an 18 V battery. A voltmeter reads 12 V across X, and an ammeter in the loop reads 1.5 A. What is the resistance of Y?",
        options: ["8 Ω", "4 Ω", "12 Ω", "9 Ω"],
        answerIndex: 1,
        hints: [
          "First find the potential difference across Y by subtracting 12 V from 18 V.",
          "Because X and Y are in series, Y carries the exact same 1.5 A current; apply {{R_Y = V_Y / I}}.",
        ],
        explanation:
          "The potential difference across Y is {{18 - 12 = 6}} V, and the shared series current is 1.5 A, so {{R_Y = 6 / 1.5 = 4}} Ω. Dividing 12 by 1.5 gives 8 Ω (the resistance of X), while 18 ÷ 1.5 = 12 Ω is the total resistance.",
      },
      {
        id: "further-electricity-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "series-parallel-circuits",
        question: "A 12 V battery feeds a 3 Ω resistor in series with two parallel lamps, each of resistance 6 Ω. What is the potential difference across the 3 Ω resistor?",
        options: ["12 V", "4 V", "2.4 V", "6 V"],
        answerIndex: 3,
        hints: [
          "Simplify the two identical 6 Ω parallel lamps first ({{6 / 2 = 3}} Ω).",
          "Add that equivalent resistance to the 3 Ω series resistor, find total current, then calculate {{V = I * 3}}.",
        ],
        explanation:
          "The two 6 Ω parallel lamps behave like one {{6 / 2 = 3}} Ω resistor. In series with the 3 Ω resistor, {{R_total = 3 + 3 = 6}} Ω and {{I = 12 / 6 = 2}} A, so PD across the 3 Ω resistor is {{2 * 3 = 6}} V. Adding 3 + 6 + 6 = 15 Ω gives the series trap 2.4 V.",
      },
      {
        id: "further-electricity-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "series-parallel-circuits",
        question: "A 3 Ω resistor is connected in series with two identical parallel lamps across a 12 V battery. One of the parallel lamps blows and breaks. What happens to the total circuit resistance and the current through the 3 Ω resistor?",
        options: [
          "Total resistance decreases and current through the 3 Ω resistor increases",
          "Total resistance stays unchanged and current through the 3 Ω resistor stays fixed",
          "Total resistance increases and current through the 3 Ω resistor decreases",
          "Total resistance drops to zero and current stops in the remaining lamp too",
        ],
        answerIndex: 2,
        hints: [
          "When one of the two parallel branches breaks, does that parallel section gain or lose a pathway?",
          "Compare one lamp ({{R}}) versus two parallel lamps ({{R / 2}}) in series with the 3 Ω resistor.",
        ],
        explanation:
          "Removing a parallel branch takes away one pathway, so the parallel section's resistance doubles (from {{R / 2}} to {{R}}). Total circuit resistance increases and current through the 3 Ω resistor decreases (the remaining lamp stays lit). Thinking removing a lamp reduces resistance reverses the parallel rule.",
      },
      {
        id: "further-electricity-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        question: "Two identical bulbs X and Y are wired in parallel across a 12 V battery, with a switch S placed ONLY inside Y's branch. When S is closed, each bulb draws 0.5 A. What happens to the main battery current and bulb X's brightness when switch S is opened?",
        options: [
          "Main current falls from 1.0 A to 0.5 A, and bulb X stays equally bright",
          "Main current falls from 1.0 A to 0.0 A, and bulb X goes completely dark",
          "Main current stays fixed at 1.0 A, and bulb X glows twice as brightly",
          "Main current rises from 1.0 A to 1.5 A, and bulb X becomes dimmer",
        ],
        answerIndex: 0,
        hints: [
          "Opening switch S breaks only branch Y—is branch X still connected directly across the 12 V battery?",
          "Compare total current with two 0.5 A branches versus only one 0.5 A branch still closed.",
        ],
        explanation:
          "With S closed, total battery current is {{0.5 + 0.5 = 1.0}} A. Opening S shuts off branch Y alone, so main current drops to 0.5 A while bulb X still sits across the full 12 V supply at unchanged brightness. Claiming bulb X glows twice as brightly mistakenly assumes battery current stays fixed at 1.0 A.",
      },
      {
        id: "further-electricity-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "series-parallel-circuits",
        question: "Four identical 24 Ω heaters are connected in parallel across a 12 V supply. What total current leaves the supply?",
        options: ["0.125 A", "0.5 A", "2.0 A", "8.0 A"],
        answerIndex: 2,
        hints: [
          "Find the current in ONE 24 Ω branch across 12 V using {{I = V / R}}.",
          "Multiply that single-branch current by all four identical parallel branches.",
        ],
        explanation:
          "Each 24 Ω branch receives 12 V and carries {{12 / 24 = 0.5}} A. Across four parallel branches, {{I_total = 4 * 0.5 = 2.0}} A. Giving 0.5 A states just one branch, and 0.125 A mistakenly adds {{4 * 24 = 96}} Ω in series.",
      },
      {
        id: "further-electricity-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "A student plots a graph with potential difference V on the VERTICAL axis and current I on the HORIZONTAL axis for two ohmic wires, P and Q. Line P is steeper than line Q. Which wire has the larger resistance?",
        options: [
          "Wire Q has the larger resistance because steeper always means smaller",
          "Wire P has the larger resistance because gradient equals V divided by I",
          "Both wires have equal resistance because both lines pass through zero",
          "Neither wire obeys Ohm's Law because the two axes were swapped",
        ],
        answerIndex: 1,
        hints: [
          "Check the axes VERY carefully: here V is vertical and I is horizontal (a V–I graph, not an I–V graph!).",
          "What does rise divided by run ({{V / I}}) equal on this graph?",
        ],
        explanation:
          "When V is vertical and I is horizontal, gradient equals {{V / I = R}}, so the steeper line (Wire P) has the LARGER resistance! Blindly applying the I–V rule ('steeper = smaller R') without checking the axes is a classic exam trap.",
      },
      {
        id: "further-electricity-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "A silicon diode is wired in series with a 100 Ω protective resistor and a 5 V battery in forward bias. When conducting, the potential difference across the diode is 0.7 V. What current flows through the resistor?",
        options: ["43 mA", "50 mA", "7 mA", "57 mA"],
        answerIndex: 0,
        hints: [
          "In series, subtract the diode's 0.7 V drop from the 5 V battery to get the PD across the 100 Ω resistor.",
          "Calculate {{I = V_R / R}} in amps, then multiply by 1000 to convert to milliamps (mA).",
        ],
        explanation:
          "The resistor receives {{5 - 0.7 = 4.3}} V, giving {{I = 4.3 / 100 = 0.043}} A = 43 mA. Forgetting to subtract the diode's 0.7 V voltage drop gives the common trap 50 mA, while adding gives 57 mA.",
      },
      {
        id: "further-electricity-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "resistance-ohms-law",
        question: "An LDR has resistance 1500 Ω in dim evening light and 500 Ω in bright noon light. It is wired in series with a 500 Ω fixed resistor across a 12 V supply. What is the potential difference across the LDR in dim evening light?",
        options: ["3 V", "6 V", "4 V", "9 V"],
        answerIndex: 3,
        hints: [
          "Use the dim-light resistance (1500 Ω) to find total series resistance with the 500 Ω resistor.",
          "Calculate the series current {{I = 12 / R_total}}, then multiply by 1500 Ω.",
        ],
        explanation:
          "In dim light, {{R_total = 1500 + 500 = 2000}} Ω and {{I = 12 / 2000 = 0.006}} A. Thus {{V_LDR = 0.006 * 1500 = 9}} V (three-quarters of 12 V). Giving 3 V reports the PD across the 500 Ω fixed resistor, and 6 V uses the bright-noon resistance.",
      },
      {
        id: "further-electricity-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "resistance-ohms-law",
        question: "An incubator thermostat places an NTC thermistor in series with a fixed resistor across a 9 V supply, and turns a cooling fan ON when the voltage across the FIXED resistor rises above 6 V. When does the cooling fan switch on?",
        options: [
          "When the incubator gets too cold, lowering the thermistor's resistance",
          "When the incubator gets too warm, raising the thermistor's resistance",
          "When the incubator gets too warm, lowering the thermistor's resistance",
          "When the incubator gets too cold, raising the thermistor's resistance",
        ],
        answerIndex: 2,
        hints: [
          "For the FIXED resistor to claim more than 6 V, the circuit current {{I}} must increase.",
          "What temperature change makes an NTC thermistor's resistance drop so total series resistance falls?",
        ],
        explanation:
          "When the incubator gets too warm, the NTC thermistor's resistance drops sharply, increasing series current and raising the PD across the fixed resistor above 6 V to trigger the cooling fan. Confusing which resistor gets the larger share leads to the cold-trigger trap.",
      },
      {
        id: "further-electricity-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        question: "Why does a tungsten filament lamp draw a much smaller current at 12 V than you would predict by keeping its initial 1 V resistance constant?",
        options: [
          "Higher current heats the wire, making metal ions vibrate more and raising resistance",
          "Higher voltage destroys delocalised electrons inside the tungsten filament permanently",
          "Higher voltage cools the filament down until tungsten becomes a plastic insulator",
          "Higher current forces electrons to collide with protons escaping atomic nuclei",
        ],
        answerIndex: 0,
        hints: [
          "Remember that a tungsten filament glows white-hot at 12 V.",
          "Connect higher temperature to lattice ion vibrations and electron collisions.",
        ],
        explanation:
          "As potential difference and current rise, the tungsten filament heats up, causing positive metal ions in the lattice to vibrate more violently. More frequent collisions with drifting electrons raise resistance, curbing current. Electrons are never destroyed and protons never escape nuclei.",
      },
      {
        id: "further-electricity-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "A 230 V electric oven has a power rating of 2.3 kW. What is the resistance of its heating element during normal operation?",
        options: ["10 Ω", "23 Ω", "2300 Ω", "0.043 Ω"],
        answerIndex: 1,
        hints: [
          "Convert 2.3 kW to watts (× 1000) and find the normal current using {{I = P / V}}.",
          "Then calculate resistance using Ohm's Law {{R = V / I}}.",
        ],
        explanation:
          "Power is {{2300}} W, so normal current is {{I = 2300 / 230 = 10}} A. Therefore {{R = V / I = 230 / 10 = 23}} Ω. Stopping at 10 gives the current in amps, while dividing {{I / V}} gives 0.043.",
      },
      {
        id: "further-electricity-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "electrical-power-safety-static",
        question: "A 20 Ω heating element is connected across a 10 V power supply for 2 minutes. How much electrical energy does it transfer?",
        options: ["10 J", "2400 J", "120 J", "600 J"],
        answerIndex: 3,
        hints: [
          "Find current first using {{I = V / R}}, then find electrical power using {{P = I * V}}.",
          "Convert 2 minutes into seconds (× 60) before calculating {{E = P * t}}.",
        ],
        explanation:
          "Current is {{I = 10 / 20 = 0.5}} A, so power is {{P = 0.5 * 10 = 5}} W. Over {{t = 2 * 60 = 120}} s, energy transferred is {{E = 5 * 120 = 600}} J. Forgetting to convert minutes gives 10 J, while computing {{20 / 10 = 2}} A yields 2400 J.",
      },
      {
        id: "further-electricity-m6-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "Inside a 3-pin mains plug, what is the safety function of the plastic cable grip screwed across the outer sheath of the mains flex?",
        options: [
          "To stop tugs on the cable pulling internal copper wires out of terminals",
          "To conduct fault current safely from the brown live wire into the earth pin",
          "To act as a backup cartridge fuse whenever the 13 A fuse fails to melt",
          "To step the 230 V alternating mains supply down to a safe low voltage",
        ],
        answerIndex: 0,
        hints: [
          "Notice that the cable grip clamps tightly over the insulated outer jacket at the bottom of the plug.",
          "What could happen inside the plug if someone yanked the cord without a cable grip?",
        ],
        explanation:
          "The plastic cable grip provides mechanical strain relief so tugs on the cord cannot yank the live, neutral, or earth wires loose from their brass terminals inside the plug. Being plastic, it is an insulator and never conducts fault current.",
      },
      {
        id: "further-electricity-m6-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "An appliance wired with an earth connection develops a fault where the live wire touches its metal casing. Why must the earth wire have a VERY LOW resistance?",
        options: [
          "So only a gentle trickle flows, letting the appliance keep working safely",
          "So the metal casing warms up slowly and warns the user not to touch it",
          "So a huge fault current flows instantly, melting the live fuse to cut power",
          "So all 230 V stays trapped harmlessly inside the green-and-yellow wire",
        ],
        answerIndex: 2,
        hints: [
          "Apply {{I = V / R}} to the fault loop between the 230 V live wire and earth.",
          "What size of current is needed to melt a 5 A or 13 A cartridge fuse immediately?",
        ],
        explanation:
          "Very low earth-wire resistance ensures {{I = V / R}} produces a massive fault surge that melts the live fuse (or trips the breaker) almost instantaneously, isolating the 230 V supply. High resistance would restrict current below the fuse rating and leave the metal case live!",
      },
      {
        id: "further-electricity-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "electrical-power-safety-static",
        question: "A negatively charged polythene rod attracts a suspended lightweight insulating ball X when held nearby. What can you conclude with certainty about the charge on ball X?",
        options: [
          "Ball X must definitely carry a net positive static charge",
          "Ball X must definitely carry a net negative static charge",
          "Ball X must definitely be completely electrically neutral",
          "Ball X could be positively charged OR electrically neutral",
        ],
        answerIndex: 3,
        hints: [
          "Clearly a positive ball is attracted by a negative rod (unlike charges attract).",
          "Wait: what happens when a charged rod approaches tiny uncharged bits of tissue paper?",
        ],
        explanation:
          "A negatively charged rod attracts a positively charged ball (unlike charges attract), AND it also attracts an electrically neutral ball by pushing electrons slightly away to induce a positive near side. Only repulsion proves an object carries a net charge.",
      },
      {
        id: "further-electricity-m6-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        question: "Walking across a dry synthetic carpet transfers electrons onto your rubber-soled shoes and body. When you then touch an earthed metal door handle, you feel a sharp static shock. What causes the shock?",
        options: [
          "Protons leap from the metal door handle onto your fingertips to neutralise you",
          "Excess electrons discharge suddenly from your hand through the handle to earth",
          "The metal handle generates 230 V alternating mains electricity by friction",
          "Neutral air atoms turn into metal ions whenever touched by rubber soles",
        ],
        answerIndex: 1,
        hints: [
          "Remember which subatomic particle moves both during static build-up AND during static discharge.",
          "The earthed metal handle conducts excess charge safely away to ground.",
        ],
        explanation:
          "Touching the conducting, earthed metal handle lets excess electrons jump suddenly from your fingertips through the handle to earth, creating a tiny spark and shock. Saying protons leap from the handle falls for the classic static-electricity misconception.",
      },
    ],
  },
];
