import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3 — Charge, Series & Parallel Circuits & Ohm's Law (10 Qs)
  // ===========================================================================
  {
    id: "further-electricity-p3",
    title: "Written Paper 3 — Charge, Circuits & Ohm's Law",
    questions: [
      {
        id: "further-electricity-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "charge-current-pd",
        marks: 2,
        question:
          "Distinguish between the direction of conventional current and the direction of actual electron flow in a copper wire connected to a cell.",
        hints: [
          "Recall the historical convention drawn on circuit diagrams between the (+) and (−) terminals.",
          "Think about which terminal attracts negatively charged delocalised electrons.",
        ],
        modelAnswer:
          "By historical convention, circuit arrows show conventional current flowing from positive (+) to negative (−). In reality, negatively charged delocalised electrons drift the opposite way, travelling from negative (−) to positive (+).",
        markScheme: [
          {
            point: "States that conventional current is shown from the positive (+) terminal to the negative (−) terminal.",
            keywords: ["positive to negative", "+ to -", "positive (+) to negative", "positive terminal to the negative", "positive terminal to negative"],
          },
          {
            point: "States that negatively charged electrons actually drift in the opposite direction, from negative (−) to positive (+).",
            keywords: ["negative to positive", "- to +", "negative (-) to positive", "negative terminal to the positive", "negative terminal to positive"],
          },
        ],
        commonError:
          "Claiming that electrons flow from positive to negative, or stating that positive protons move through copper wires.",
      },
      {
        id: "further-electricity-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "charge-current-pd",
        marks: 3,
        question:
          "A camping lantern draws a steady current of 750 mA from a 12 V supply for 4 minutes. Calculate the total electrical energy transferred to the lantern, showing all unit conversions clearly.",
        hints: [
          "Convert 750 mA into amps (÷ 1000) and 4 minutes into seconds (× 60) before substituting.",
          "Find the total electric charge transferred using {{Q = I * t}} (or electrical power using {{P = I * V}}).",
          "Multiply charge by potential difference using {{E = Q * V}} (or power by time using {{E = P * t}}).",
        ],
        modelAnswer:
          "First convert both quantities to SI units: {{I = 750 / 1000 = 0.75}} A and {{t = 4 * 60 = 240}} s. Next calculate total charge: {{Q = I * t = 0.75 * 240 = 180}} C. Finally calculate energy transferred: {{E = Q * V = 180 * 12 = 2160}} J (or 2.16 kJ).",
        markScheme: [
          {
            point: "Converts current to 0.75 A and time to 240 s.",
            keywords: ["0.75", "240"],
          },
          {
            point: "Calculates total charge Q = 0.75 × 240 = 180 C (or power P = 0.75 × 12 = 9 W).",
            keywords: ["180 c", "180", "9 w"],
          },
          {
            point: "Calculates energy E = 180 × 12 = 2160 J (or 2.16 kJ) with correct unit.",
            keywords: ["2160 j", "2160", "2.16 kj"],
          },
        ],
        commonError:
          "Leaving current in milliamps (giving 2 160 000 J) or leaving time in minutes (giving 36 J) instead of converting both to SI units.",
      },
      {
        id: "further-electricity-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "charge-current-pd",
        marks: 4,
        question:
          "Explain why an ammeter must be wired in series with very low resistance, whereas a voltmeter must be wired in parallel with very high resistance.",
        hints: [
          "Think about what quantity each meter measures: charge passing per second vs energy dropped per coulomb across two points.",
          "Consider how adding extra resistance inside a series loop would alter the current you are trying to measure.",
          "Consider what would happen if a parallel voltmeter offered an easy low-resistance shortcut around the component.",
        ],
        modelAnswer:
          "An ammeter is placed in series so that all the charge flowing through the component passes straight through the meter. It has very low resistance so it does not add appreciable resistance to the loop or reduce the current being measured. A voltmeter clips in parallel across the component to compare energy per coulomb between its two ends. Its very high resistance ensures virtually no current diverts through the meter, leaving the component's current unchanged.",
        markScheme: [
          {
            point: "Explains the ammeter sits in series so all the circuit current / charge passes through it.",
            keywords: ["all the charge", "full current", "all the current", "passes straight through"],
          },
          {
            point: "Explains the ammeter's low resistance prevents it from raising total resistance or reducing the current.",
            keywords: ["reduce the current", "not reduce", "without reducing", "add appreciable resistance"],
          },
          {
            point: "Explains the voltmeter sits in parallel so that it measures the potential difference between the two ends of the component (energy per coulomb between two points).",
            keywords: ["energy per coulomb","two ends","two points","before and after","either side","across the component","potential difference across","potential difference between","voltage across"],
          },
          {
            point: "Explains the voltmeter's high resistance stops current from diverting through the meter.",
            keywords: ["virtually no current", "no current diverts", "diverts", "shortcut", "steal"],
          },
        ],
        commonError:
          "Swapping the internal resistance properties by writing that an ammeter needs high resistance or a voltmeter needs low resistance.",
      },
      {
        id: "further-electricity-p3-q04",
        kind: "written",
        difficulty: "warmup",
        guideRef: "series-parallel-circuits",
        marks: 3,
        question:
          "Compare the rules for current, potential difference, and total resistance in a series circuit versus a parallel circuit made of two resistors.",
        hints: [
          "Address each of the three electrical quantities (I, V and {{R_total}}) separately for both layouts.",
          "Recall which quantity stays identical and which quantity splits in each circuit type.",
        ],
        modelAnswer:
          "In a series loop, current is identical everywhere, whereas in parallel current splits across the branches ({{I_total = I_1 + I_2}}). Potential difference is shared between components in series ({{V_total = V_1 + V_2}}), whereas every parallel branch receives the identical full supply voltage. Total resistance adds together in series ({{R_total = R_1 + R_2}}), whereas in parallel the combined resistance is always smaller than the smallest branch resistor.",
        markScheme: [
          {
            point: "Compares current: identical everywhere in series vs splits across branches in parallel.",
            keywords: ["identical everywhere", "same everywhere", "splits across"],
          },
          {
            point: "Compares potential difference: shared/adds to supply in series vs identical across every branch in parallel.",
            keywords: ["shared", "full supply", "identical full", "same across"],
          },
          {
            point: "Compares total resistance: adds together in series vs smaller than the smallest branch resistor in parallel.",
            keywords: ["adds together", "smaller than the smallest", "less than the smallest"],
          },
        ],
        commonError:
          "Mixing up the series and parallel rules, such as claiming voltage splits in parallel or current splits in series.",
      },
      {
        id: "further-electricity-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        marks: 4,
        question:
          "An 18 V power supply is connected in series with a 5 Ω resistor and a 4 Ω resistor. Calculate (a) the total resistance, (b) the circuit current, and (c) the potential difference across each resistor, then show a numerical check.",
        hints: [
          "Add the two resistances directly using {{R_total = R_1 + R_2}}.",
          "Use Ohm's Law {{I = V / R_total}} to find the single current shared by both resistors.",
          "Multiply that current by each resistance using {{V = I * R}} and verify that both voltages sum to 18 V.",
        ],
        modelAnswer:
          "(a) Because the resistors are in series, total resistance adds: {{R_total = 5 + 4 = 9}} Ω. (b) Circuit current is {{I = V / R_total = 18 / 9 = 2}} A everywhere in the loop. (c) Across the 5 Ω resistor, {{V_1 = 2 * 5 = 10}} V; across the 4 Ω resistor, {{V_2 = 2 * 4 = 8}} V. Numerical check: {{10 + 8 = 18}} V, matching the supply exactly.",
        markScheme: [
          {
            point: "Calculates total series resistance {{R_total = 5 + 4 = 9}} Ω.",
            keywords: ["= 9", "9 ω", "9 ohm"],
          },
          {
            point: "Calculates series current I = 18 ÷ 9 = 2 A.",
            keywords: ["= 2", "2 a", "2 amp"],
          },
          {
            point: "Calculates individual potential differences: 10 V across 5 Ω and 8 V across 4 Ω.",
            keywords: ["10 v", "8 v"],
          },
          {
            point: "Performs sanity check showing 10 + 8 = 18 V matches the supply.",
            keywords: ["10 + 8 = 18", "10 v + 8 v = 18", "matching the supply", "adds up to 18"],
          },
        ],
        commonError:
          "Dividing 18 V by 5 Ω and 4 Ω separately as though each resistor received the full 18 V supply.",
      },
      {
        id: "further-electricity-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        marks: 4,
        question:
          "A 15 Ω resistor and a 30 Ω resistor are wired in parallel across a 30 V battery. Calculate (a) the current in each branch, (b) the total current leaving the battery, and (c) the combined resistance of the pair.",
        hints: [
          "Remember that every parallel branch receives the full 30 V potential difference.",
          "Compute each branch current separately with {{I = V / R}}, then sum them to get {{I_total}}.",
          "Find combined resistance using {{R_total = V / I_total}} and check it is smaller than 15 Ω.",
        ],
        modelAnswer:
          "(a) Each parallel branch receives the full 30 V, so the 15 Ω branch carries {{I_1 = 30 / 15 = 2}} A and the 30 Ω branch carries {{I_2 = 30 / 30 = 1}} A. (b) Total current leaving the battery equals the sum of branch currents: {{I_total = 2 + 1 = 3}} A. (c) Combined resistance is {{R_total = 30 / 3 = 10}} Ω, which is smaller than the smallest branch resistor (15 Ω).",
        markScheme: [
          {
            point: "Calculates current in the 15 Ω branch: {{I_1 = 30 / 15 = 2}} A.",
            keywords: ["= 2", "2 a", "2 amp"],
          },
          {
            point: "Calculates current in the 30 Ω branch: {{I_2 = 30 / 30 = 1}} A.",
            keywords: ["= 1", "1 a", "1 amp"],
          },
          {
            point: "Sums branch currents to obtain total battery current {{I_total = 3}} A.",
            keywords: ["= 3", "3 a", "3 amp"],
          },
          {
            point: "Calculates combined parallel resistance {{R_total = 30 / 3 = 10}} Ω.",
            keywords: ["= 10", "10 ω", "10 ohm"],
          },
        ],
        commonError:
          "Adding the parallel resistances directly (15 + 30 = 45 Ω) instead of calculating branch currents first.",
      },
      {
        id: "further-electricity-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "series-parallel-circuits",
        marks: 3,
        question:
          "Two identical 10 Ω resistors are connected in parallel across a 10 V supply. A third identical 10 Ω resistor is then added in a new parallel branch. Predict and explain what happens to (a) the current in each original resistor and (b) the total current leaving the supply.",
        hints: [
          "Does adding another parallel branch change the 10 V potential difference across the first two branches?",
          "Calculate the current in one 10 Ω branch across 10 V before and after the change.",
          "Sum the branch currents for two branches, then for three branches, and compare the totals.",
        ],
        modelAnswer:
          "(a) The current in each original resistor stays unchanged at {{10 / 10 = 1}} A because every parallel branch remains directly connected across the full 10 V supply. (b) Adding a third identical branch opens an extra pathway drawing another 1 A, so the total current leaving the supply increases from 2 A to 3 A. Because more total current flows from the same 10 V supply, the combined total resistance decreases from 5 Ω to 3.33 Ω.",
        markScheme: [
          {
            point: "States that the current in each original resistor stays the same (1 A).",
            keywords: ["unchanged","stays the same","stay the same","remains the same","remain the same","same current","not change","n't change","no change","at 1 a","still 1 a","not affected","n't affected"],
          },
          {
            point: "Explains that each original resistor still has the full 10 V across it (every parallel branch gets the full supply voltage).",
            keywords: ["full 10 v","still 10 v","has 10 v","have 10 v","gets 10 v","get 10 v","10 v across","same voltage","voltage across","voltage is the same","voltage stays the same","same potential difference","potential difference across","pd across","p.d. across","full voltage","full supply","supply voltage"],
          },
          {
            point: "States that the total current increases (from 2 A to 3 A) because the third branch is an extra path for the current (accept: it adds another 1 A, or the total resistance is now smaller).",
            keywords: ["3 a","increase","goes up","rises","more current","larger current","bigger current","gets bigger","extra path","another path","extra branch"],
          },
        ],
        commonError:
          "Assuming that adding a third branch splits a fixed battery current three ways and lowers the current in the original two branches.",
      },
      {
        id: "further-electricity-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        marks: 3,
        question:
          "State Ohm's Law, including the essential condition for it to hold, and explain how to identify which of two ohmic resistors has the smaller resistance on an I–V graph.",
        hints: [
          "State the proportional relationship between current and potential difference.",
          "Name the physical variable that must not change while testing a metal conductor.",
          "Recall how the gradient of an I–V graph (I vertical, V horizontal) relates to resistance {{R}}.",
        ],
        modelAnswer:
          "Ohm's Law states that the current through an ohmic conductor is directly proportional to the potential difference across it, provided its temperature remains constant. On an I–V graph (with current I on the vertical axis and potential difference V on the horizontal axis), both resistors produce straight lines through the origin whose gradient equals {{1 / R}}. Therefore, the steeper line passes more current for the same voltage and has the smaller resistance.",
        markScheme: [
          {
            point: "States that current is directly proportional to potential difference.",
            keywords: ["directly proportional"],
          },
          {
            point: "Includes the essential condition that temperature remains constant.",
            keywords: ["temperature remains constant", "constant temperature", "temperature stays constant"],
          },
          {
            point: "Explains that the steeper straight line has the smaller resistance, because its gradient is 1/R (or because it passes more current at the same voltage).",
            keywords: ["steeper","1 / r","1/r","gradient","more current"],
          },
        ],
        commonError:
          "Omitting the constant-temperature condition or stating that a steeper line on an I–V graph indicates a larger resistance.",
      },
      {
        id: "further-electricity-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "resistance-ohms-law",
        marks: 4,
        question:
          "A student tests a filament bulb at two settings: at 2 V the current is 0.4 A, and at 10 V the current is 1.0 A. Calculate the bulb's resistance at both settings and explain, in terms of particles, why the resistance changed.",
        hints: [
          "Use {{R = V / I}} separately at 2 V and at 10 V.",
          "Do not take a change in V divided by a change in I—resistance is defined by the point values {{V / I}}.",
          "Explain how higher current alters filament temperature, metal ion vibrations, and electron collisions.",
        ],
        modelAnswer:
          "At 2 V, the resistance is {{R_1 = 2 / 0.4 = 5}} Ω. At 10 V, the resistance rises to {{R_2 = 10 / 1.0 = 10}} Ω (doubling as the bulb glows brighter). The larger current heats the metal filament so its temperature rises sharply. Hotter positive metal ions vibrate faster with greater amplitude, causing drifting electrons to suffer more frequent collisions and increasing the opposition to flow.",
        markScheme: [
          {
            point: "Calculates resistance at 2 V: R = 2 ÷ 0.4 = 5 Ω.",
            keywords: ["= 5", "5 ω", "5 ohm"],
          },
          {
            point: "Calculates resistance at 10 V: R = 10 ÷ 1.0 = 10 Ω.",
            keywords: ["= 10", "10 ω", "10 ohm"],
          },
          {
            point: "Explains that higher current heats the filament so positive metal ions vibrate more violently / with greater amplitude.",
            keywords: ["heats", "temperature", "vibrate", "vibrating"],
          },
          {
            point: "Explains that drifting electrons experience more frequent collisions with the lattice ions, raising resistance.",
            keywords: ["collisions", "collide", "more frequent"],
          },
        ],
        commonError:
          "Computing {{(10 - 2) / (1.0 - 0.4) = 13.3}} Ω (slope of chord) instead of {{V / I}} at each point, or failing to mention vibrating metal ions and electron collisions.",
      },
      {
        id: "further-electricity-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "series-parallel-circuits",
        marks: 5,
        question:
          "A 24 V battery is wired in series with a 4 Ω resistor and a parallel pair of two identical 16 Ω resistors. Calculate (a) the combined resistance of the parallel pair, (b) the total circuit resistance, (c) the total battery current, (d) the potential difference across the 4 Ω resistor, and (e) the current through one of the 16 Ω resistors.",
        hints: [
          "Two identical resistors of value {{R}} wired in parallel have an equivalent resistance of {{R / 2}}.",
          "Add that equivalent resistance to the 4 Ω series resistor, then find total current using {{I = V / R_total}}.",
          "Multiply total current by 4 Ω for part (d), then split the total current equally between the two identical parallel branches for part (e).",
        ],
        modelAnswer:
          "(a) Two identical 16 Ω resistors in parallel have half the resistance of one branch: {{16 / 2 = 8}} Ω. (b) In series with the 4 Ω resistor, total circuit resistance is {{R_total = 4 + 8 = 12}} Ω. (c) Total battery current is {{I_total = 24 / 12 = 2}} A. (d) Potential difference across the 4 Ω resistor is {{V_4 = 2 * 4 = 8}} V (leaving 16 V across the parallel pair). (e) Because both parallel branches are identical, the 2 A current splits equally, so each 16 Ω resistor carries {{2 / 2 = 1}} A.",
        markScheme: [
          {
            point: "Finds equivalent resistance of the parallel pair: 16 ÷ 2 = 8 Ω.",
            keywords: ["= 8", "8 ω", "8 ohm"],
          },
          {
            point: "Adds 4 Ω in series to get total resistance {{R_total = 12}} Ω.",
            keywords: ["= 12", "12 ω", "12 ohm"],
          },
          {
            point: "Calculates total battery current {{I_total = 24 / 12 = 2}} A.",
            keywords: ["= 2", "2 a", "2 amp"],
          },
          {
            point: "Calculates potential difference across the 4 Ω resistor: 2 × 4 = 8 V.",
            keywords: ["8 v", "8 volt"],
          },
          {
            point: "Splits the 2 A current equally to find 1 A through each 16 Ω branch.",
            keywords: ["= 1", "1 a", "1 amp", "splits equally"],
          },
        ],
        commonError:
          "Adding 4 + 16 + 16 = 36 Ω as if all three components were in series, or forgetting to divide the 2 A supply current equally between the two branches.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4 — I–V Curves, Sensors, Power, Safety & Static (10 Qs)
  // ===========================================================================
  {
    id: "further-electricity-p4",
    title: "Written Paper 4 — I–V Curves, Sensors, Power, Safety & Static",
    questions: [
      {
        id: "further-electricity-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "resistance-ohms-law",
        marks: 3,
        question:
          "Describe the shape of the I–V characteristic graph for a semiconductor diode in both reverse bias and forward bias, explaining what this shows about its resistance.",
        hints: [
          "Remember that a diode acts as a one-way valve for electric current.",
          "Describe the graph for negative voltages first, then describe what happens around +0.7 V in the positive direction.",
        ],
        modelAnswer:
          "In reverse bias (negative potential differences), the curve lies flat along the horizontal axis with essentially zero current, showing the diode has an extremely high resistance. In forward bias (positive potential differences), the current remains negligible until a small threshold of about 0.7 V is reached. Above ~0.7 V, the resistance drops sharply and the curve rises steeply, allowing current to flow in one direction only.",
        markScheme: [
          {
            point: "Describes flat zero current for negative V (reverse bias) due to extremely high resistance.",
            keywords: ["zero current", "extremely high resistance", "very high resistance", "high resistance"],
          },
          {
            point: "Mentions the small forward-bias threshold of approximately 0.7 V before conduction begins.",
            keywords: ["0.7", "threshold"],
          },
          {
            point: "Describes resistance dropping sharply and current rising steeply above threshold (one-way conduction).",
            keywords: ["drops sharply", "rises steeply", "one direction", "low resistance"],
          },
        ],
        commonError:
          "Drawing a straight line through the origin or stating that a diode conducts steadily from 0 V onwards in forward bias.",
      },
      {
        id: "further-electricity-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "resistance-ohms-law",
        marks: 4,
        question:
          "Compare how rising temperature affects the resistance of a metal lamp filament versus an NTC thermistor, and explain the microscopic reason for this opposite behaviour.",
        hints: [
          "State clearly whether resistance goes UP or DOWN for each component when heated.",
          "Compare the number of free charge carriers in a metal versus a semiconductor when thermal energy is added.",
          "Mention lattice ion vibrations and collisions for the metal filament.",
        ],
        modelAnswer:
          "Heating a metal filament increases its resistance, whereas heating an NTC thermistor causes its resistance to decrease steeply. In a metal, the number of free electrons is fixed, so heating only makes the positive lattice ions vibrate more violently. This leads to more frequent collisions with drifting electrons, raising resistance. An NTC thermistor is a semiconductor: extra heat energy frees many additional charge carriers inside the material, vastly outweighing extra vibrations so resistance falls.",
        markScheme: [
          {
            point: "States metal filament resistance increases when heated whereas NTC thermistor resistance decreases.",
            keywords: ["increases", "decreases", "decrease steeply"],
          },
          {
            point: "Explains that heating a metal makes its lattice ions vibrate more (no need to say that its number of free electrons is fixed).",
            keywords: ["vibrat","lattice ions","metal ions"],
          },
          {
            point: "Links increased vibrations in the metal to more frequent electron collisions.",
            keywords: ["collisions", "collide"],
          },
          {
            point: "Explains that heating an NTC thermistor (a semiconductor) frees many extra charge carriers (no need to compare this with the vibrations).",
            keywords: ["semiconductor","charge carrier","frees","freed","break free","set free","releases more","electrons are released","extra electrons","more free electrons"],
          },
        ],
        commonError:
          "Claiming that heating an NTC thermistor raises its resistance just like a glowing tungsten filament.",
      },
      {
        id: "further-electricity-p4-q03",
        kind: "written",
        difficulty: "challenge",
        guideRef: "resistance-ohms-law",
        marks: 4,
        question:
          "A classroom air-conditioner controller wires an NTC thermistor in series with a fixed resistor across a 12 V supply. A relay connected across the fixed resistor turns the cooling compressor ON when the potential difference across the fixed resistor exceeds 7 V. Explain how a warm afternoon turns the compressor ON.",
        hints: [
          "Start with how rising afternoon temperature changes the NTC thermistor's resistance.",
          "Deduce what happens to total series resistance and the current flowing through the loop.",
          "Apply {{V = I * R}} to the constant-resistance fixed resistor and link to the 7 V relay threshold.",
        ],
        modelAnswer:
          "As the classroom warms up, the NTC thermistor's resistance falls sharply. Because total series resistance drops across the fixed 12 V supply, the circuit current increases ({{I = V / R_total}}). Since the fixed resistor has a constant resistance and now carries a larger current ({{V = I * R}}), it claims a larger share of the 12 V supply while the thermistor takes less. Once the fixed resistor's potential difference rises above 7 V, the relay triggers and switches the compressor on.",
        markScheme: [
          {
            point: "States that rising temperature causes the NTC thermistor's resistance to fall sharply.",
            keywords: ["falls sharply","resistance falls","resistance decreases","resistance drops","resistance goes down","resistance is low","resistance gets lower","of the thermistor falls","of the thermistor decreases","of the thermistor drops","of the thermistor goes down","of the thermistor is low","low resistance","lower resistance","less resistance"],
          },
          {
            point: "Explains that total series resistance drops so circuit current increases (or that the fixed resistor is now a bigger fraction of the total resistance).",
            keywords: ["current increases","current rises","current goes up","circuit increases","circuit rises","circuit goes up","circuit gets bigger","larger current","bigger current","higher current","more current","total series resistance drops","total resistance","fraction of the total","proportion of the total"],
          },
          {
            point: "Explains that the fixed resistor takes a larger share of the 12 V supply (since V = I × R with higher I).",
            keywords: ["larger share", "bigger share", "v = i", "takes less"],
          },
          {
            point: "Concludes that once voltage across the fixed resistor passes 7 V, the relay triggers the compressor.",
            keywords: ["above 7", "exceed", "triggers", "switches the compressor"],
          },
        ],
        commonError:
          "Confusing the potential difference across the fixed resistor with the potential difference across the thermistor, which falls rather than rises in warm conditions.",
      },
      {
        id: "further-electricity-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        marks: 4,
        question:
          "An electric oven rated at 2.53 kW operates on the 230 V Singapore mains supply for 5 minutes. Calculate (a) its normal operating current, (b) the correct standard plug fuse from 3 A, 5 A, or 13 A, and (c) the total electrical energy transferred in kilojoules (kJ).",
        hints: [
          "Convert 2.53 kW into watts (× 1000) before rearranging {{P = I * V}} to {{I = P / V}}.",
          "Pick the smallest standard fuse rating strictly ABOVE the normal current.",
          "Convert 5 minutes into seconds (× 60), calculate {{E = P * t}} in joules, then divide by 1000 for kJ.",
        ],
        modelAnswer:
          "(a) Convert power to watts: {{P = 2.53 * 1000 = 2530}} W. Normal current is {{I = P / V = 2530 / 230 = 11}} A. (b) Fit a 13 A fuse, as 13 A is the next standard rating above 11 A (3 A and 5 A fuses would melt in normal use). (c) Convert time to seconds: {{t = 5 * 60 = 300}} s. Energy transferred is {{E = P * t = 2530 * 300 = 759000}} J, which equals 759 kJ.",
        markScheme: [
          {
            point: "Converts 2.53 kW to 2530 W and calculates I = 2530 ÷ 230 = 11 A.",
            keywords: ["2530", "11 a", "= 11"],
          },
          {
            point: "Selects a 13 A fuse as the standard rating just above 11 A.",
            keywords: ["13 a", "13 amp"],
          },
          {
            point: "Converts 5 minutes to 300 s and calculates E = 2530 × 300 = 759 000 J.",
            keywords: ["300", "759000", "759 000"],
          },
          {
            point: "Converts joules correctly into 759 kJ.",
            keywords: ["759 kj"],
          },
        ],
        commonError:
          "Forgetting to multiply kW by 1000 or minutes by 60, or giving the final energy answer in joules instead of kilojoules.",
      },
      {
        id: "further-electricity-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        marks: 3,
        question:
          "A laptop requires 60 W of electrical power from a USB-C charger. Compare the current carried by the charging cable at 5 V versus 20 V, and explain one practical advantage of charging at the higher voltage.",
        hints: [
          "Use {{I = P / V}} twice: once with 5 V and once with 20 V.",
          "Think about how a much smaller current affects heating and the required thickness of copper cables.",
        ],
        modelAnswer:
          "At 5 V, the cable must carry {{I = 60 / 5 = 12}} A. Raising the charging potential difference to 20 V cuts the current to one-quarter: {{I = 60 / 20 = 3}} A. Because a smaller current generates far less unwanted heat inside the wires, the charger can safely use a much thinner, lighter, cooler cable.",
        markScheme: [
          {
            point: "Calculates current at 5 V: I = 60 ÷ 5 = 12 A.",
            keywords: ["12 a", "= 12"],
          },
          {
            point: "Calculates current at 20 V: I = 60 ÷ 20 = 3 A (four times smaller).",
            keywords: ["3 a", "= 3", "one-quarter", "quarter"],
          },
          {
            point: "Explains that the lower current heats the wires less, giving one practical advantage (any one of: cooler cable, thinner or lighter cable, less energy wasted).",
            keywords: ["less unwanted heat","less heat","less hot","as hot","heating","overheat","thinner","cooler","lighter","less energy","wasted"],
          },
        ],
        commonError:
          "Assuming higher voltage always forces a higher current through the cable instead of applying {{I = P / V}} at fixed 60 W power.",
      },
      {
        id: "further-electricity-p4-q06",
        kind: "written",
        difficulty: "warmup",
        guideRef: "electrical-power-safety-static",
        marks: 4,
        question:
          "Describe the colour, terminal position, approximate potential, and role of all three wires inside a UK or Singapore 3-pin mains plug, and state which wire holds the cartridge fuse.",
        hints: [
          "Recall the plug wiring rhyme: bLue Left, bRown Right, sTriped Top.",
          "State the voltage relative to earth for each of the three conductors.",
          "Make sure to identify the exact wire connected to the cartridge fuse.",
        ],
        modelAnswer:
          "The brown live wire connects to the right-hand pin at an alternating potential of 230 V to deliver electrical energy from the supply. The blue neutral wire connects to the left-hand pin at roughly 0 V to complete the return path back to the power station. The green-and-yellow striped earth wire connects to the top pin at 0 V and attaches to any metal appliance casing for safety. The cartridge fuse always sits in the live wire.",
        markScheme: [
          {
            point: "Describes live wire: brown, right pin, 230 V alternating supply.",
            keywords: ["brown", "right", "230"],
          },
          {
            point: "Describes neutral wire: blue, left pin, ~0 V, completes the return circuit.",
            keywords: ["blue", "left", "return", "complete"],
          },
          {
            point: "Describes earth wire: green and yellow stripes, top pin, 0 V, safety connection to metal casing.",
            keywords: ["green", "yellow", "top", "metal"],
          },
          {
            point: "States that the cartridge fuse is always connected in the live wire.",
            keywords: ["live wire", "live side", "sits in the live"],
          },
        ],
        commonError:
          "Swapping the left and right positions of the brown live and blue neutral wires, or placing the fuse on the neutral side.",
      },
      {
        id: "further-electricity-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        marks: 3,
        question:
          "A table lamp has been mistakenly wired with its on/off switch in the neutral wire instead of the live wire. Explain why switching it off makes the bulb go dark yet still leaves a dangerous electrocution risk.",
        hints: [
          "Why does opening a switch anywhere in a single loop stop the bulb glowing?",
          "Which wire is still unbroken and directly attached to the bulb socket?",
          "What happens if a person touching the internal socket provides a path to earth?",
        ],
        modelAnswer:
          "Opening the switch breaks the complete circuit loop so current stops flowing and the bulb goes out. However, because the brown live conductor remains unbroken, the internal lamp contacts stay live at 230 V relative to earth. If someone touches those exposed metal parts while changing a bulb, current flows straight through their body to ground, causing a severe electric shock.",
        markScheme: [
          {
            point: "Explains that opening the switch breaks the circuit so current stops flowing.",
            keywords: ["breaks the complete", "breaks the circuit", "current stops", "no current"],
          },
          {
            point: "Explains that internal contacts remain connected to the live conductor at 230 V.",
            keywords: ["230", "stay live", "remains live", "unbroken"],
          },
          {
            point: "Explains that touching those parts allows current to flow through the person's body to earth, causing an electric shock.",
            keywords: ["shock", "body", "ground", "to earth"],
          },
        ],
        commonError:
          "Thinking that because no current flows when the bulb is dark, the appliance's internal wires must be safely at 0 V.",
      },
      {
        id: "further-electricity-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        marks: 3,
        question:
          "Explain why a stainless-steel kettle must be fitted with an earth wire, whereas a plastic-cased phone charger displaying the double-square symbol does not require one.",
        hints: [
          "Contrast the electrical conductivity of stainless steel versus plastic.",
          "State how the earth wire protects someone touching a metal casing during an internal wiring fault.",
          "Explain why double insulation removes the danger of a live outer surface.",
        ],
        modelAnswer:
          "Stainless steel is an electrical conductor, so if a loose live conductor touches the kettle's body the outer metal becomes live at 230 V. Fitting an earth wire provides a very low-resistance path to ground so a huge surge melts the live fuse and cuts the supply immediately. By contrast, a double-insulated charger is enclosed in a non-conducting plastic shell (plus internal insulation), so its outer surface cannot become live even if an internal wire comes loose.",
        markScheme: [
          {
            point: "States metal conducts electricity, so a loose live wire would make the kettle's outer body live at 230 V.",
            keywords: ["conductor", "conducts", "becomes live", "live at 230"],
          },
          {
            point: "Explains the earth wire provides a low-resistance route to ground so a huge surge melts the fuse and isolates the kettle.",
            keywords: ["low-resistance", "low resistance", "melts the live fuse", "melts the fuse", "surge"],
          },
          {
            point: "Explains that double insulation uses a non-conducting plastic outer shell that cannot become live.",
            keywords: ["non-conducting", "insulator", "cannot become live", "double-insulated"],
          },
        ],
        commonError:
          "Claiming that a phone charger skips the earth wire simply because it has a low power rating rather than because its outer casing is an electrical insulator.",
      },
      {
        id: "further-electricity-p4-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "electrical-power-safety-static",
        marks: 3,
        question:
          "A negatively charged polythene rod is held close to two suspended insulating spheres, X and Y. Sphere X swings away from the rod, while sphere Y swings toward it. Deduce what can be concluded with certainty about the charge on each sphere.",
        hints: [
          "Apply the law of electrostatic forces to repulsion first: can a neutral object ever be repelled?",
          "Now consider BOTH possible states for sphere Y that produce attraction toward a negative rod.",
        ],
        modelAnswer:
          "Because sphere X is repelled and only like charges repel each other, sphere X must definitely carry a net negative charge. Sphere Y is attracted, which would happen if Y carried an opposite positive charge (since unlike charges attract). However, a negatively charged rod also attracts an electrically neutral insulator by pushing its electrons slightly away to induce a positive near side—so we cannot be certain whether sphere Y is positive or neutral.",
        markScheme: [
          {
            point: "Concludes sphere X must definitely be negatively charged because only like charges repel.",
            keywords: ["like charges repel", "definitely", "net negative", "must be negative"],
          },
          {
            point: "States sphere Y could be positively charged because unlike/opposite charges attract.",
            keywords: ["unlike charges attract", "opposite positive", "positively charged"],
          },
          {
            point: "Explains sphere Y could alternatively be electrically neutral (attracted by induced charge), so attraction alone does not prove Y is charged.",
            keywords: ["neutral", "uncharged", "induce", "cannot be certain"],
          },
        ],
        commonError:
          "Concluding that sphere Y must definitely be positively charged while overlooking electrostatic induction in neutral objects.",
      },
      {
        id: "further-electricity-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "electrical-power-safety-static",
        marks: 5,
        question:
          "A 6 Ω heating coil is connected across a 15 V battery for 4 minutes. Calculate (a) the current through the coil, (b) the charge transferred in 4 minutes, (c) the electrical power of the coil, and (d) the total electrical energy transferred in kilojoules (kJ), confirming your energy answer using a second independent equation.",
        hints: [
          "Find current first using Ohm's Law {{I = V / R}}.",
          "Convert 4 minutes into seconds (× 60) before finding charge {{Q = I * t}}.",
          "Find power using {{P = I * V}}, then calculate energy with BOTH {{E = P * t}} and {{E = Q * V}} before converting to kJ.",
        ],
        modelAnswer:
          "(a) Using Ohm's Law, current is {{I = 15 / 6 = 2.5}} A. (b) Converting time gives {{t = 4 * 60 = 240}} s, so charge transferred is {{Q = I * t = 2.5 * 240 = 600}} C. (c) Electrical power is {{P = I * V = 2.5 * 15 = 37.5}} W. (d) Energy transferred is {{E = P * t = 37.5 * 240 = 9000}} J = 9 kJ. Independent check using charge and potential difference: {{E = Q * V = 600 * 15 = 9000}} J = 9 kJ, confirming the result.",
        markScheme: [
          {
            point: "Calculates current using Ohm's Law: I = 15 ÷ 6 = 2.5 A.",
            keywords: ["2.5 a", "= 2.5"],
          },
          {
            point: "Converts 4 minutes to 240 s and finds charge Q = 2.5 × 240 = 600 C.",
            keywords: ["240", "600 c", "= 600"],
          },
          {
            point: "Calculates electrical power P = 2.5 × 15 = 37.5 W.",
            keywords: ["37.5 w", "= 37.5"],
          },
          {
            point: "Calculates total energy E = 37.5 × 240 = 9000 J = 9 kJ.",
            keywords: ["9000", "9 kj"],
          },
          {
            point: "Verifies the energy answer independently using E = Q × V = 600 × 15 = 9000 J (9 kJ).",
            keywords: ["600 * 15", "600 × 15", "q * v", "q × v"],
          },
        ],
        commonError:
          "Forgetting to convert 4 minutes to 240 seconds or dividing 6 by 15 instead of 15 by 6 in Ohm's Law.",
      },
    ],
  },
];
