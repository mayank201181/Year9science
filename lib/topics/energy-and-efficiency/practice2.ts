import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Energy Stores, Sankey Diagrams & Thermal Transfer (10 Written Qs)
  // =========================================================================
  {
    id: "energy-and-efficiency-p3",
    title: "Written Paper 3 — Energy Stores, Sankey Diagrams & Thermal Transfer",
    questions: [
      {
        id: "energy-and-efficiency-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "stores-transfers-conservation",
        question:
          "Explain the difference between an **energy store** and an **energy transfer pathway**, using a battery-powered torch to name one starting store and two pathways. [3 marks]",
        marks: 3,
        hints: [
          "Define what a store holds versus what a pathway does.",
          "Identify which of the 8 stores is kept inside a battery and how energy moves to the bulb and room.",
        ],
        modelAnswer:
          "An energy store describes where energy is kept inside an object or system, whereas a transfer pathway describes how energy moves from one store to another. In a torch, energy begins in the chemical store of the battery. It then moves to the bulb via the electrical working pathway and leaves into the room via the radiation (light waves) and heating pathways.",
        markScheme: [
          {
            point: "Distinguishes a store (where energy is kept/held) from a pathway (how energy moves between stores)",
            keywords: ["kept", "held", "moves", "between stores"],
          },
          {
            point: "Identifies the battery's starting store as the chemical store",
            keywords: ["chemical"],
          },
          {
            point: "Names two valid pathways (electrical working, radiation/light waves, or heating)",
            keywords: ["electrical working", "radiation", "heating"],
          },
        ],
        commonError:
          "Listing 'electricity' or 'light' as energy stores rather than transfer pathways.",
      },
      {
        id: "energy-and-efficiency-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question:
          "A 3.0 kg toy glider is launched by a stretched rubber band holding 90 J in its elastic potential store. Halfway through its climb, the glider holds 38 J in its gravitational potential store and 29 J in its kinetic store. State the Law of Conservation of Energy, calculate the dissipated energy, and explain where it has gone and why it is less useful. [4 marks]",
        marks: 4,
        hints: [
          "State what the Law of Conservation of Energy says about creating or destroying energy.",
          "Add 38 J and 29 J, then subtract from 90 J to find the dissipated remainder.",
          "Name the store into which wasted energy spreads and explain what dissipation means.",
        ],
        modelAnswer:
          "The Law of Conservation of Energy states that energy cannot be created or destroyed; it can only be transferred usefully, stored, or dissipated between stores. Adding the useful stores gives {{38 + 29 = 67}} J, so the dissipated energy is {{90 - 67 = 23}} J. This 23 J has transferred into the thermal store of the surrounding air and rubber band. Because it is spread out thinly among surrounding particles, it can no longer be easily recovered for useful work.",
        markScheme: [
          {
            point: "States that energy cannot be created or destroyed, only transferred, stored, or dissipated",
            keywords: ["cannot be created", "destroyed"],
          },
          {
            point: "Calculates dissipated energy accurately: 90 − (38 + 29) = 23 J",
            keywords: ["23"],
          },
          {
            point: "Identifies the thermal store of the surroundings / air",
            keywords: ["thermal store", "surroundings", "surrounding air"],
          },
          {
            point: "Explains that the energy is spread out thinly so it is less useful / hard to recover",
            keywords: ["spread out", "thinly", "recovered"],
          },
        ],
        commonError:
          "Adding 38 J and 29 J to give 67 J as the final answer instead of subtracting from 90 J, or writing that the missing 23 J was 'destroyed by air resistance'.",
      },
      {
        id: "energy-and-efficiency-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question:
          "Modern MRT trains use **regenerative braking** when slowing into a station, whereas standard bicycles rely purely on rubber brake pads rubbing against wheel rims. Compare the main energy store transfers in both systems and explain why regenerative braking improves overall efficiency. [3 marks]",
        marks: 3,
        hints: [
          "Trace where the kinetic energy goes in friction brake pads versus an electric motor running in reverse.",
          "Connect reduced thermal dissipation to the definition of efficiency.",
        ],
        modelAnswer:
          "In standard bicycle friction brakes, rubbing pads do mechanical work that transfers the bicycle's kinetic store into the thermal store of the pads, rims, and surrounding air as wasted heat. In regenerative braking, the train's electric motor runs in reverse as a generator, shifting energy from the kinetic store via electrical working back to the power supply, where it can charge batteries (a chemical store) or run other trains. Because less kinetic energy is dissipated thermally, a higher proportion of the total input energy is used usefully, raising overall efficiency.",
        markScheme: [
          {
            point: "Friction braking shifts kinetic energy into the thermal store of pads/wheels/air (wasted dissipation)",
            keywords: ["thermal store", "wasted heat", "dissipated"],
          },
          {
            point: "Regenerative braking runs the motor as a generator, shifting kinetic energy via electrical working back to the supply or batteries (chemical store) for reuse",
            keywords: ["generator", "electrical working", "reuse"],
          },
          {
            point: "Less wasted thermal energy means a higher useful proportion / higher efficiency",
            keywords: ["higher proportion", "higher efficiency", "raising overall efficiency"],
          },
        ],
        commonError:
          "Claiming that regenerative braking creates extra brand-new energy rather than recovering part of the train's existing kinetic store.",
      },
      {
        id: "energy-and-efficiency-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question:
          "An electric water pump takes in 1200 J of electrical energy and transfers 780 J usefully to lift water, dissipating the remainder thermally. Calculate (a) the wasted energy, (b) the efficiency as both a decimal and a percentage, and (c) describe the exact widths and directions needed to draw this on a scale Sankey diagram where 1 cm represents 100 J. [4 marks]",
        marks: 4,
        hints: [
          "Subtract useful output from total input to find wasted energy.",
          "Divide 780 J by 1200 J for the decimal, then multiply by 100 for the percentage.",
          "Convert 1200 J, 780 J, and 420 J into centimetres using 1 cm = 100 J, and state which way each arrow points.",
        ],
        modelAnswer:
          "(a) Wasted thermal energy = {{1200 - 780 = 420}} J. (b) Decimal efficiency = {{780 / 1200 = 0.65}}, which equals {{65%}}. (c) Using a scale of 1 cm per 100 J, draw a 12 cm wide total input arrow entering from the left, splitting into a 7.8 cm wide useful arrow pointing horizontally right and a 4.2 cm wide wasted arrow curving downward (arrow length does not matter).",
        markScheme: [
          {
            point: "Wasted energy correctly calculated as 420 J",
            keywords: ["420"],
          },
          {
            point: "Efficiency correctly given as both 0.65 and 65%",
            keywords: ["0.65", "65%"],
          },
          {
            point: "Input arrow 12 cm wide from the left and useful arrow 7.8 cm wide horizontally right",
            keywords: ["7.8", "horizontally right", "from the left"],
          },
          {
            point: "Wasted arrow 4.2 cm wide curving downward",
            keywords: ["4.2", "downward"],
          },
        ],
        commonError:
          "Drawing arrow LENGTH proportional to energy instead of arrow WIDTH, or writing efficiency as 0.65% instead of 65%.",
      },
      {
        id: "energy-and-efficiency-p3-q05",
        kind: "written",
        difficulty: "challenge",
        guideRef: "sankey-efficiency",
        question:
          "A portable petrol generator operates at 30% efficiency and supplies 540 kJ of useful electrical energy. (a) Calculate the total chemical energy input from the petrol and the wasted thermal energy. (b) Explain why no engineering redesign could ever raise the generator's efficiency to 105%. [4 marks]",
        marks: 4,
        hints: [
          "Rearrange efficiency = useful ÷ total so that total input = useful ÷ efficiency.",
          "Check that your total input is larger than 540 kJ, then subtract 540 kJ to get wasted energy.",
          "Link an efficiency above 100% directly to the Law of Conservation of Energy.",
        ],
        modelAnswer:
          "(a) Convert 30% to 0.30 and rearrange to find total input: {{540 / 0.30 = 1800}} kJ. The wasted thermal energy is therefore {{1800 - 540 = 1260}} kJ. (b) Efficiency can never exceed 100% (or 1) because useful output cannot be greater than total input. Reaching 105% would mean creating 5% extra energy out of nothing, which breaks the Law of Conservation of Energy.",
        markScheme: [
          {
            point: "Total chemical energy input calculated as 1800 kJ (540 ÷ 0.30)",
            keywords: ["1800"],
          },
          {
            point: "Wasted thermal energy calculated as 1260 kJ (1800 − 540)",
            keywords: ["1260"],
          },
          {
            point: "States efficiency cannot exceed 100% because useful output cannot exceed total input",
            keywords: ["exceed 100%", "greater than total input", "cannot exceed 100"],
          },
          {
            point: "Explains that >100% would create energy from nothing, violating conservation of energy",
            keywords: ["creating", "out of nothing", "conservation of energy"],
          },
        ],
        commonError:
          "Multiplying 540 by 0.30 to get 162 kJ (which is impossibly smaller than the useful output!) instead of dividing by 0.30.",
      },
      {
        id: "energy-and-efficiency-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question:
          "A chef simmers soup in a saucepan featuring a thick **copper base** and a **hard plastic handle**. Explain at the particle level why thermal energy conducts rapidly into the soup through the copper base yet barely warms the plastic handle. [4 marks]",
        marks: 4,
        hints: [
          "Describe what happens to vibrating particles when one surface is heated.",
          "Name the mobile particles unique to metals like copper and explain how they transfer energy.",
          "Contrast this with why non-metal insulators like plastic conduct very slowly.",
        ],
        modelAnswer:
          "When the stove heats the base, particles vibrate with greater kinetic energy and collide with adjacent particles. Copper is a metal containing delocalised (free) electrons. These free electrons move rapidly through the metallic lattice, colliding with metal ions across the base and transferring kinetic energy far faster than lattice vibrations alone. Plastic is an insulator with no free electrons, so thermal energy can only pass very slowly through vibrations between neighbouring fixed particles, keeping the handle cool.",
        markScheme: [
          {
            point: "Heated particles vibrate faster / with more kinetic energy and collide with neighbours",
            keywords: ["vibrate", "kinetic energy", "collide"],
          },
          {
            point: "Copper contains delocalised / free electrons",
            keywords: ["delocalised", "free electrons"],
          },
          {
            point: "Free electrons move rapidly through the metal lattice colliding with ions to transfer energy fast",
            keywords: ["lattice", "ions", "far faster"],
          },
          {
            point: "Plastic is an insulator lacking free electrons, so conduction is very slow",
            keywords: ["insulator", "no free electrons", "slowly"],
          },
        ],
        commonError:
          "Writing that metals 'attract heat' or 'hold more heat' without describing particle vibrations and delocalised (free) electrons.",
      },
      {
        id: "energy-and-efficiency-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question:
          "On a sunny afternoon at East Coast Beach, a refreshing **sea breeze** blows inland from the ocean, whereas late at night a **land breeze** blows offshore toward the sea. Explain using expansion and density how the daytime breeze forms and why the direction reverses at night. [4 marks]",
        marks: 4,
        hints: [
          "Compare how quickly sand and seawater heat up in daytime versus cool down at night.",
          "Use the 5-step convection chain: heated → expands → less dense → rises → cooler denser air flows in.",
          "Apply the reverse temperature difference for the night-time land breeze.",
        ],
        modelAnswer:
          "During the sunny afternoon, sand warms up much faster than seawater, heating the air above the beach so it expands. Because the same mass now fills a larger volume, this warm air becomes less dense and rises. Cooler, denser air over the ocean flows inland at ground level to take its place, setting up a daytime convection current. At night, dry land cools faster than the sea, so the air above the warmer sea expands, becomes less dense, and rises, drawing cooler, denser air offshore from the land.",
        markScheme: [
          {
            point: "By day, sand/land heats faster than sea, warming the air above it so it expands",
            keywords: ["expands", "sand warms", "heats faster"],
          },
          {
            point: "Warmed air over the land becomes less dense and rises",
            keywords: ["less dense", "rises"],
          },
          {
            point: "Cooler, denser sea air flows inland to replace it, creating a convection current",
            keywords: ["denser", "inland", "convection"],
          },
          {
            point: "At night, land cools faster than sea, so warmer less dense air rises over the sea and cooler land air flows offshore",
            keywords: ["cools faster", "offshore", "warmer sea"],
          },
        ],
        commonError:
          "Writing 'heat rises above the sand' instead of explaining that warmed air expands, decreases in density, and rises, or omitting the night-time reversal.",
      },
      {
        id: "energy-and-efficiency-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question:
          "Two identical metal flasks are filled with hot water at 85 °C and placed on thick **cork mats** in a cool laboratory: Flask X has a **dull black** outer finish and Flask Y has a **shiny silver** outer finish. Predict which flask cools faster, explain why in terms of infrared radiation, and state the purpose of the cork mats. [3 marks]",
        marks: 3,
        hints: [
          "Remember that the best absorber of infrared radiation is also the best emitter.",
          "Think about which heat-transfer mechanism cork reduces between the hot metal base and the cold bench.",
        ],
        modelAnswer:
          "Flask X (dull black) cools faster than Flask Y (shiny silver). A dull matt black surface is the best emitter of infrared radiation, radiating thermal energy away rapidly, whereas shiny silver is the poorest emitter. The cork mats act as thermal insulators that minimise conduction into the laboratory bench, ensuring the temperature difference mainly reflects infrared emission.",
        markScheme: [
          {
            point: "Predicts Flask X (dull black) cools faster",
            keywords: ["flask x", "cools faster"],
          },
          {
            point: "Explains dull/matt black is the best emitter of infrared radiation (shiny silver is poorest emitter)",
            keywords: ["best emitter", "poorest emitter", "radiating"],
          },
          {
            point: "Cork mats are insulators that reduce thermal conduction into the bench",
            keywords: ["insulators", "conduction", "minimise conduction"],
          },
        ],
        commonError:
          "Assuming shiny silver cools faster because it 'reflects heat away', or forgetting that matt black excels at EMITTING infrared radiation, not just absorbing it.",
      },
      {
        id: "energy-and-efficiency-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "thermal-transfer",
        question:
          "Plan a valid laboratory experiment using a **Leslie cube** (a hollow metal cube with matt black, shiny black, white, and shiny silver sides) filled with boiling water to compare infrared emission across surfaces. Identify the independent variable, dependent variable, two essential control variables, and the expected ranking from highest to lowest emission. [4 marks]",
        marks: 4,
        hints: [
          "Independent variable = what you deliberately vary; dependent variable = what the IR detector records.",
          "Infrared emission rate depends strongly on both temperature and distance from the face.",
          "Recall which finish emits the most infrared radiation and which emits the least.",
        ],
        modelAnswer:
          "The independent variable is the surface finish (colour and texture) of each cube face, and the dependent variable is the infrared intensity reading measured by the IR detector. First, keep all faces at the same temperature by filling the conducting metal cube with boiling water and taking readings promptly. Second, hold the infrared detector at the exact same fixed distance (such as 10 cm) perpendicular to each face. Matt black emits the greatest infrared reading, followed by shiny black and then white, whereas shiny silver produces the lowest reading.",
        markScheme: [
          {
            point: "Correct independent variable (surface finish/colour) and dependent variable (IR detector reading)",
            keywords: ["surface finish", "detector reading", "intensity reading"],
          },
          {
            point: "Control variable 1: same temperature across all faces (same hot water inside metal cube)",
            keywords: ["same temperature"],
          },
          {
            point: "Control variable 2: same fixed distance between detector and each face",
            keywords: ["same fixed distance", "same distance", "10 cm"],
          },
          {
            point: "Expected ranking: matt black highest and shiny silver lowest",
            keywords: ["matt black emits", "matt black highest", "silver produces the lowest", "silver lowest"],
          },
        ],
        commonError:
          "Swapping independent and dependent variables, or failing to specify keeping the detector distance identical for every face.",
      },
      {
        id: "energy-and-efficiency-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "sankey-efficiency",
        question:
          "A natural gas power station uses a boiler that is 80% efficient, a turbine-generator that is 45% efficient, and transmission cables that deliver 90% of generated electrical energy to homes. (a) Calculate the overall efficiency from gas fuel to household sockets as a percentage. (b) Describe two distinct engineering methods used in machines or homes to shrink the downward wasted arrows on a Sankey diagram. [4 marks]",
        marks: 4,
        hints: [
          "Convert each stage's efficiency to a decimal (0.80, 0.45, 0.90) and multiply them together.",
          "Convert your overall decimal back into a percentage by multiplying by 100.",
          "Name two different waste-reduction methods from lubrication, streamlining, thermal insulation, or ball bearings.",
        ],
        modelAnswer:
          "(a) Multiply the three decimal efficiencies: {{0.80 * 0.45 * 0.90 = 0.324}}. Multiplying by 100 gives an overall efficiency of {{32.4%}}. (b) Engineers can shrink wasted arrows by lubricating moving bearings with oil to cut sliding friction and thermal dissipation, and by adding thermal insulation (trapped air or foam) around hot boilers or house walls to slow unwanted heat loss to the surroundings.",
        markScheme: [
          {
            point: "Multiplies decimal efficiencies correctly: 0.80 × 0.45 × 0.90 = 0.324",
            keywords: ["0.324"],
          },
          {
            point: "Gives final overall percentage efficiency as 32.4%",
            keywords: ["32.4%"],
          },
          {
            point: "Valid method 1 (e.g. lubrication / oil / ball bearings to reduce friction, or streamlining to reduce drag)",
            keywords: ["lubricat", "friction", "streamlin"],
          },
          {
            point: "Valid method 2 (e.g. thermal insulation / trapped air / foam to slow heat loss, or tightening parts to cut vibrations)",
            keywords: ["insulation", "trapped air", "heat loss"],
          },
        ],
        commonError:
          "Averaging the three percentages (71.7%) instead of multiplying them as decimals.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: Work Done, Power, Insulation & Energy Resources (10 Written Qs)
  // =========================================================================
  {
    id: "energy-and-efficiency-p4",
    title: "Written Paper 4 — Work Done, Power, Insulation & Energy Resources",
    questions: [
      {
        id: "energy-and-efficiency-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "work-power-resources",
        question:
          "Two students each have a mass of 55 kg and climb the exact same 6.0 m vertical staircase (take {{g = 10 \"N/kg\"}}). Ravi jogs up in 5.0 s while Noah walks up in 15 s. Calculate the work done against gravity by each student, calculate each student's power, and explain why their powers differ despite identical work. [3 marks]",
        marks: 3,
        hints: [
          "Convert mass into weight using weight = m × g, then multiply by vertical height 6.0 m.",
          "Divide work done by time ({{P = W / t}}) for each student.",
          "Recall how power measures the RATE at which work is done.",
        ],
        modelAnswer:
          "Each student has a weight of {{55 * 10 = 550}} N, so both Ravi and Noah perform {{550 * 6.0 = 3300}} J of work against gravity. Ravi's power is {{3300 / 5.0 = 660}} W, whereas Noah's power is {{3300 / 15 = 220}} W. Because power equals the rate of energy transfer ({{P = W / t}}), transferring 3300 J in one-third of the time produces three times greater power.",
        markScheme: [
          {
            point: "Weight 550 N and work done calculated as 3300 J for both students",
            keywords: ["3300"],
          },
          {
            point: "Correct powers calculated: Ravi = 660 W and Noah = 220 W",
            keywords: ["660", "220"],
          },
          {
            point: "Explains power is the rate of energy transfer, so doing the same work faster gives higher power",
            keywords: ["rate of energy transfer", "one-third", "three times"],
          },
        ],
        commonError:
          "Claiming the faster student did more mechanical work, or substituting 55 kg straight into W = F × d without multiplying by g = 10 N/kg.",
      },
      {
        id: "energy-and-efficiency-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "work-power-resources",
        question:
          "A harbour crane lifts an 800 kg shipping crate vertically by 15 m in 24 s (take {{g = 10 \"N/kg\"}}). Its electric motor has an efficiency of 80%. Calculate (a) the useful work done, (b) the useful power output, and (c) the electrical input power drawn in kilowatts (kW). [4 marks]",
        marks: 4,
        hints: [
          "Find the crate's weight first (800 × 10), then multiply by 15 m for useful work.",
          "Divide useful work by 24 s to find useful power in watts.",
          "Divide useful power by 0.80 for total electrical input power, then divide by 1000 for kW.",
        ],
        modelAnswer:
          "(a) Crate weight = {{800 * 10 = 8000}} N, so useful work = {{8000 * 15 = 120 000}} J (120 kJ). (b) Useful power = {{120 000 / 24 = 5000}} W. (c) Since the motor is 80% (0.80) efficient, total electrical input power = {{5000 / 0.80 = 6250}} W. Dividing by 1000 converts this to {{6.25}} kW.",
        markScheme: [
          {
            point: "Useful work done calculated as 120 000 J (or 120 kJ)",
            keywords: ["120 000", "120000", "120 kj"],
          },
          {
            point: "Useful power output calculated as 5000 W (or 5.0 kW)",
            keywords: ["5000", "5 kw", "5.0 kw"],
          },
          {
            point: "Rearranges efficiency correctly to obtain 6250 W electrical input power",
            keywords: ["6250"],
          },
          {
            point: "Converts final input power cleanly into kilowatts: 6.25 kW",
            keywords: ["6.25"],
          },
        ],
        commonError:
          "Multiplying 5000 W by 0.80 to get 4000 W (smaller than useful output!) or leaving the final answer in watts instead of kilowatts.",
      },
      {
        id: "energy-and-efficiency-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "work-power-resources",
        question:
          "A 1.6 kW toaster and a 2.4 kW kettle run simultaneously for 2.5 minutes during breakfast. Calculate the total energy transferred by both appliances combined in **kilojoules (kJ)**, showing all unit conversions clearly. [3 marks]",
        marks: 3,
        hints: [
          "Convert 2.5 minutes into seconds by multiplying by 60.",
          "Add the powers (1.6 kW + 2.4 kW = 4.0 kW = 4000 W) and apply {{E = P * t}}.",
          "Divide joules by 1000 to convert your final answer into kilojoules.",
        ],
        modelAnswer:
          "First convert units to SI: time = {{2.5 * 60 = 150}} s, and combined power = {{1600 + 2400 = 4000}} W. Using {{E = P * t}}, total energy transferred = {{4000 * 150 = 600 000}} J. Dividing by 1000 gives {{600}} kJ.",
        markScheme: [
          {
            point: "Converts time to 150 s and combined power to 4000 W (or 4.0 kW)",
            keywords: ["150", "4000"],
          },
          {
            point: "Applies E = P × t to obtain 600 000 J",
            keywords: ["600 000", "600000"],
          },
          {
            point: "Converts accurately to 600 kJ",
            keywords: ["600 kj"],
          },
        ],
        commonError:
          "Multiplying 4.0 kW directly by 2.5 minutes to get 10 kJ without converting minutes into seconds first.",
      },
      {
        id: "energy-and-efficiency-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "work-power-resources",
        question:
          "A technician holds a 90 N toolbox completely still 1.2 m above the floor for 10 s, then walks 8.0 m horizontally across the level workshop keeping the box at the exact same height. Explain why **zero mechanical work is done against gravity** in both stages, yet the technician's muscles still feel tired. [3 marks]",
        marks: 3,
        hints: [
          "Check the value of distance {{d}} in {{W = F * d}} while standing still.",
          "Check the angle between the upward holding force and the horizontal walking direction.",
          "Identify what energy transfer still happens inside tensed muscles.",
        ],
        modelAnswer:
          "While standing motionless, the toolbox moves zero distance ({{d = 0}}), so {{W = F * d = 0}} J. While walking across the level floor, the upward supporting force acts perpendicular to the horizontal motion and the height does not change, so no distance is moved in the direction of the upward force and work against gravity remains zero. Nevertheless, the technician's muscle fibres continuously transfer energy internally from their chemical store to the thermal store to maintain tension, causing fatigue.",
        markScheme: [
          {
            point: "While stationary, distance moved d = 0 so mechanical work W = F × d = 0 J",
            keywords: ["d = 0", "zero distance", "motionless"],
          },
          {
            point: "While walking horizontally, upward force is perpendicular to motion (no vertical distance moved)",
            keywords: ["perpendicular", "direction of the upward force", "height does not change"],
          },
          {
            point: "Muscles still transfer internal chemical energy into thermal energy to stay tensed",
            keywords: ["chemical store", "thermal store", "tension"],
          },
        ],
        commonError:
          "Multiplying 90 N by 1.2 m or 8.0 m without checking whether the object moved in the direction of the force.",
      },
      {
        id: "energy-and-efficiency-p4-q05",
        kind: "written",
        difficulty: "challenge",
        guideRef: "work-power-resources",
        question:
          "A 1000 kg car travels at 10 m/s and later accelerates to 20 m/s. (a) Calculate the car's kinetic energy at both speeds using {{E_k = 1/2 m v^2}}. (b) If the brakes exert a constant opposing force of 5000 N, calculate the braking distance at both speeds and explain why doubling speed quadruples braking distance. [4 marks]",
        marks: 4,
        hints: [
          "Substitute v = 10 and v = 20 separately into {{E_k = 1/2 * m * v^2}}, remembering to square speed first.",
          "Set mechanical braking work {{F * d}} equal to kinetic energy to find {{d = E_k / F}}.",
          "Explain mathematically how squaring {{2v}} affects both kinetic energy and braking distance.",
        ],
        modelAnswer:
          "(a) At 10 m/s, {{E_k = 0.5 * 1000 * 10^2 = 50 000}} J (50 kJ). At 20 m/s, {{E_k = 0.5 * 1000 * 20^2 = 200 000}} J (200 kJ). (b) Using {{d = W / F}}, the braking distance at 10 m/s is {{50 000 / 5000 = 10}} m, and at 20 m/s it is {{200 000 / 5000 = 40}} m. Because kinetic energy depends on speed squared ({{v^2}}), doubling speed multiplies kinetic energy by {{2^2 = 4}}, so a constant braking force must act over four times the distance to dissipate it.",
        markScheme: [
          {
            point: "Correct kinetic energies: 50 000 J (50 kJ) at 10 m/s and 200 000 J (200 kJ) at 20 m/s",
            keywords: ["50 000", "200 000", "200 kj"],
          },
          {
            point: "Braking distance at 10 m/s calculated as 10 m",
            keywords: ["10 m"],
          },
          {
            point: "Braking distance at 20 m/s calculated as 40 m",
            keywords: ["40 m"],
          },
          {
            point: "Explains KE is proportional to v² so doubling speed gives 4× the kinetic energy and 4× the braking work/distance",
            keywords: ["speed squared", "four times", "2^2 = 4"],
          },
        ],
        commonError:
          "Assuming doubling speed merely doubles kinetic energy and braking distance (forgetting the squared exponent on speed).",
      },
      {
        id: "energy-and-efficiency-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question:
          "In Singapore's tropical climate, air-conditioning units are mounted high near the **ceiling**, whereas winter radiators in UK homes are mounted low near the **floor**. Use density and convection currents to explain why both placements are effective, and explain what would go wrong if an air-conditioner were mounted near the floor. [4 marks]",
        marks: 4,
        hints: [
          "Describe what happens to air density when cooled by an AC versus warmed by a radiator.",
          "Trace the full convection loop formed in each room.",
          "Predict where cold air would settle if cooled at floor level.",
        ],
        modelAnswer:
          "A high air-conditioner cools air near the ceiling; the cooled air contracts, becomes denser, and sinks downward across the room. Warmer, less dense air from lower down rises toward the unit to be cooled, establishing a room-wide convection current. Conversely, a low winter radiator warms air near the floor so it expands, becomes less dense, and rises while cooler, denser air sinks to be heated. If an air-conditioner were installed on the floor, cold dense air would pool around people's feet while hot, less dense air stayed trapped higher up without circulating.",
        markScheme: [
          {
            point: "Ceiling AC cools upper air, which becomes denser and sinks across the room",
            keywords: ["contracts", "denser", "sinks"],
          },
          {
            point: "Warmer, less dense air rises toward the AC, creating a full-room convection current",
            keywords: ["less dense", "convection current"],
          },
          {
            point: "Floor radiator heats lower air, which expands, becomes less dense, and rises while cooler air sinks",
            keywords: ["expands", "rises"],
          },
          {
            point: "Floor-mounted AC would pool cold dense air at the bottom leaving warm air trapped above",
            keywords: ["pool", "trapped", "feet"],
          },
        ],
        commonError:
          "Writing 'cold sinks and heat rises' without referring to cooled/warmed air expanding, contracting, and changing density.",
      },
      {
        id: "energy-and-efficiency-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question:
          "A homeowner in a cold climate upgrades two parts of their house: injecting **insulating foam** into the wide hollow gap inside external cavity walls, and installing **double glazing** in the windows. Explain how each modification reduces unwanted thermal energy transfer, naming the mechanisms reduced. [4 marks]",
        marks: 4,
        hints: [
          "Ask what happens to air inside a wide empty wall cavity versus inside tiny foam bubbles.",
          "Describe the construction of double glazing and explain why a narrow sealed gas layer slows two transfer mechanisms.",
        ],
        modelAnswer:
          "Inside an empty wide cavity wall, warm air circulates and carries thermal energy across the gap by convection. Injecting foam traps millions of tiny stationary pockets of air, preventing convection currents from forming while using air and foam, which are very poor conductors. Double glazing places a narrow sealed layer of dry air or argon between two panes of glass. Because gas particles are far apart, conduction across the window is greatly reduced, and keeping the gap narrow restricts convection.",
        markScheme: [
          {
            point: "Foam traps air in tiny pockets so it cannot circulate, which stops (or greatly reduces) convection across the cavity",
            keywords: ["tiny","pocket","bubble","traps air","traps the air","trapping air","foam stops air","foam stops the air","foam stops convection","foam prevents air","foam prevents convection","foam reduces convection","circulate","stops the air moving","stops air moving","air cannot move","air can't move","can't move around","preventing convection"],
          },
          {
            point: "Trapped air and foam are poor conductors, so conduction across the cavity is reduced",
            keywords: ["poor conductor","bad conductor","insulator","foam does not conduct","foam doesn't conduct","foam reduces conduction","conduction through the foam"],
          },
          {
            point: "Double glazing: the sealed layer of dry air or argon conducts very poorly (gas particles are far apart), so conduction is reduced",
            keywords: ["far apart","spread out","argon","layer of air","layer of gas","layer of dry air","air between","gas between","between the panes","gas is a poor","conduction across the window"],
          },
          {
            point: "Double glazing: the narrow, sealed gap restricts convection between the panes",
            keywords: ["narrow","thin gap","small gap","gap is thin","gap is small","gap is so small","gap is too","too small for","restricts convection"],
          },
        ],
        commonError:
          "Claiming standard household double glazing contains a vacuum rather than sealed dry air or argon, or thinking an open wall cavity already prevents convection.",
      },
      {
        id: "energy-and-efficiency-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "work-power-resources",
        question:
          "Explain why **nuclear power** is classified as **non-renewable** despite emitting zero carbon dioxide during electricity generation, and evaluate one major advantage and two major limitations of nuclear power compared with a coal-fired station. [4 marks]",
        marks: 4,
        hints: [
          "Focus on whether uranium fuel can be replenished on a human timescale.",
          "Contrast nuclear's reliable zero-CO₂ electricity output against coal's greenhouse-gas emissions.",
          "Name two distinct drawbacks of nuclear plants listed in the guide (waste and costs).",
        ],
        modelAnswer:
          "Nuclear power is non-renewable because it relies on finite reserves of uranium ore that cannot be replenished on a human timescale; being carbon-free does not make a resource renewable. A major advantage over coal is that nuclear fission delivers huge, reliable 24/7 baseload electricity with zero {{CO_2}} emissions, whereas burning coal releases carbon dioxide, which causes global warming, and sulfur dioxide, which causes acid rain. However, nuclear stations produce dangerous radioactive waste requiring secure long-term disposal, and they carry very high decommissioning and construction costs.",
        markScheme: [
          {
            point: "Non-renewable because uranium ore is finite and cannot be replenished on a human timescale",
            keywords: ["uranium", "finite", "replenished"],
          },
          {
            point: "Advantage over coal: no CO₂ released while generating, so it does not add to global warming (accept: no acid rain from SO₂; huge, reliable output from very little fuel)",
            keywords: ["co2","carbon dioxide","greenhouse","global warming","climate change","acid rain","reliable","baseload","less fuel","little fuel"],
          },
          {
            point: "One major limitation, e.g. it produces hazardous radioactive waste",
            keywords: ["waste","accident","meltdown","radiation leak","leak radiation","radiation could leak","chernobyl","fukushima"],
          },
          {
            point: "A second, different limitation, e.g. high decommissioning (and construction) costs, or the risk of a serious accident",
            keywords: ["decommission","expensive","costs a lot","high cost","accident","meltdown","radiation leak","leak radiation","radiation could leak","chernobyl","fukushima"],
          },
        ],
        commonError:
          "Confusing 'carbon-free' with 'renewable' and incorrectly classifying nuclear fuel as a renewable energy resource.",
      },
      {
        id: "energy-and-efficiency-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "work-power-resources",
        question:
          "Singapore generates most of its electricity from natural gas and has very little spare land, weak winds, and no volcanic activity. Explain why **floating solar farms** (such as on Tengeh Reservoir) and **imported low-carbon electricity** are practical clean-energy strategies for Singapore, whereas **geothermal** and **large onshore wind farms** are not at present. [4 marks]",
        marks: 4,
        hints: [
          "Connect floating solar panels to Singapore's sunny climate and scarce land area.",
          "Explain how importing hydroelectric or solar power from neighbouring countries addresses land limits and intermittency.",
          "State the specific geographical requirement missing in Singapore for geothermal and onshore wind.",
        ],
        modelAnswer:
          "Floating solar farms make full use of Singapore's strong year-round tropical sunlight without taking up scarce urban land, and the reservoir water underneath keeps panels cooler and more efficient. Importing low-carbon hydroelectric or solar electricity from neighbouring regions helps overcome both Singapore's tiny land footprint and the night-time intermittency of local solar panels. Geothermal power is not practical yet because Singapore is not in a volcanically active region, so any hot rock is deep underground and is still being studied. Large onshore wind farms are also unsuitable because the island lacks steady strong winds and wide open spaces.",
        markScheme: [
          {
            point: "Floating solar exploits abundant sunlight without using scarce land (and water cools panels)",
            keywords: ["sunlight","sunshine","sunny","cooler","scarce","take up","taking up","use up","using up","any land","no land is","needs no land","uses no land","using land","saves land","save land"],
          },
          {
            point: "Imported low-carbon electricity gets round the land shortage and/or the intermittency of solar",
            keywords: ["neighbour","intermitten","hydroelectric","hydropower","at night","cloudy","other countries","lack of land","need land","more land","more space"],
          },
          {
            point: "Geothermal is not practical yet: no volcanic activity, so there are no hot rocks close to the surface (accept: deep heat is still being studied)",
            keywords: ["volcan","hot rock","near the surface","close to the surface","deep underground","too deep","still being studied"],
          },
          {
            point: "Large onshore wind fails due to lack of steady strong winds and/or open space",
            keywords: ["strong wind","steady wind","steady strong","weak wind","wind is weak","winds are weak","too weak","not windy","n't windy","enough wind","open space","lots of space","enough space","space for wind","room for wind","land for wind","land for a wind","land for large wind"],
          },
        ],
        commonError:
          "Claiming solar panels alone can supply 100% of Singapore's electricity 24/7 while ignoring night-time intermittency and land constraints.",
      },
      {
        id: "energy-and-efficiency-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "thermal-transfer",
        question:
          "An uninsulated tropical school building gains 5000 W of thermal power from sunlight through its dark roof and thin windows. Applying bright white roof paint and double glazing cuts this thermal gain by 64%. (a) Calculate the thermal power prevented (in W) and the new rate of thermal gain (in W). (b) Explain how the white roof reduces infrared transfer. (c) If this cuts air-conditioning electrical demand by 1.2 kW across an 8.0-hour school day, calculate the electrical energy saved per day in **megajoules (MJ)**. [5 marks]",
        marks: 5,
        hints: [
          "Find 64% of 5000 W for the power prevented, then subtract from 5000 W for the new rate of gain.",
          "Compare how bright white versus dark matt surfaces interact with incoming infrared radiation.",
          "Convert 1.2 kW into watts and 8.0 hours into seconds (× 3600), then divide joules by 1 000 000 for MJ.",
        ],
        modelAnswer:
          "(a) Thermal power prevented = {{0.64 * 5000 = 3200}} W. The new rate of thermal gain is {{5000 - 3200 = 1800}} W. (b) Bright white surfaces are strong reflectors and poor absorbers of incoming solar infrared radiation, so far less radiation enters the roof structure. (c) Convert units first: {{1.2 \"kW\" = 1200 \"W\"}} and {{8.0 \"hours\" = 8.0 * 3600 = 28 800 \"s\"}}. Using {{E = P * t}}, daily energy saved = {{1200 * 28 800 = 34 560 000}} J, which equals {{34.56}} MJ.",
        markScheme: [
          {
            point: "Thermal power prevented calculated as 3200 W (64% of 5000 W)",
            keywords: ["3200"],
          },
          {
            point: "New rate of thermal gain calculated as 1800 W (5000 − 3200)",
            keywords: ["1800"],
          },
          {
            point: "Explains bright white reflects incoming infrared radiation and is a poor absorber",
            keywords: ["reflectors", "reflect", "poor absorber"],
          },
          {
            point: "Converts 8.0 hours to 28 800 s and 1.2 kW to 1200 W",
            keywords: ["28 800", "28800", "1200"],
          },
          {
            point: "Calculates daily electrical energy saved as 34.56 MJ (34 560 000 J)",
            keywords: ["34.56"],
          },
        ],
        commonError:
          "Giving 3200 W as the new rate of heat gain instead of subtracting it from 5000 W, or forgetting to convert hours into seconds before calculating megajoules.",
      },
    ],
  },
];
