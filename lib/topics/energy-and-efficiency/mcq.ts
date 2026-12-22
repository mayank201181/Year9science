import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER 1: Core Foundations (15 MCQs)
  // =========================================================================
  {
    id: "energy-and-efficiency-m1",
    title: "MCQ Paper 1 — Stores, Sankey & Thermal Basics",
    questions: [
      {
        id: "energy-and-efficiency-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stores-transfers-conservation",
        question: "Which of the following is an **energy store** rather than an energy transfer pathway?",
        options: [
          "Elastic potential energy",
          "Electrical working in wires",
          "Infrared radiation waves",
          "Mechanical working by forces",
        ],
        answerIndex: 0,
        explanation:
          "Elastic potential energy is one of the 8 energy stores (held in stretched or squashed objects). Electrical working, mechanical working and radiation are all transfer pathways that shift energy between stores.",
        hints: [
          "Stores describe where energy is kept; pathways describe how energy moves.",
          "Check which item holds energy inside an object such as a stretched spring.",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stores-transfers-conservation",
        question: "A cyclist pedals hard up a steep hill and then stops at the top. Which primary store transfer occurred from the cyclist's muscles to the cyclist-and-bike system?",
        options: [
          "Thermal store to magnetic store",
          "Chemical store to gravitational potential store",
          "Nuclear store to electrostatic store",
          "Elastic potential store to chemical store",
        ],
        answerIndex: 1,
        explanation:
          "Food molecules in the cyclist's body hold a **chemical store**. Climbing higher increases the **gravitational potential store** (while some energy is also dissipated to thermal stores).",
        hints: [
          "What energy store is held in food and muscles?",
          "What energy store increases whenever an object moves higher above the ground?",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "A model rocket's fuel transfers 500 J from its chemical store during launch. At a certain height, the rocket has gained 180 J in its gravitational potential store and 120 J in its kinetic store. How much energy has been dissipated to the thermal store of the surroundings?",
        options: ["100 J", "180 J", "200 J", "300 J"],
        answerIndex: 2,
        explanation:
          "By conservation of energy, total input (500 J) equals useful stores (180 J + 120 J = 300 J) plus dissipated energy. Therefore 500 − 300 = 200 J has been dissipated. Choosing 300 J gives the useful sum instead of the dissipated remainder.",
        hints: [
          "Add the gravitational potential energy and kinetic energy gained first.",
          "Subtract that total from the 500 J chemical input using conservation of energy.",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stores-transfers-conservation",
        question: "When a bouncing rubber ball eventually comes to rest on a classroom floor, what has happened to its original gravitational potential energy?",
        options: [
          "It has been completely destroyed by gravity",
          "It has turned into extra mass inside the rubber",
          "It has disappeared into the elastic store forever",
          "It has dissipated to the thermal store of the surroundings",
        ],
        answerIndex: 3,
        explanation:
          "Energy is never created or destroyed. Each bounce warms the ball, floor and air slightly via friction and sound waves, dissipating all the original energy into the thermal store of the surroundings.",
        hints: [
          "Recall the Law of Conservation of Energy — can energy ever vanish?",
          "Where does wasted energy from friction and sound always end up?",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "A Sankey diagram for a petrol lawnmower shows a total energy input of 400 J and a useful kinetic energy output of 100 J. What is the efficiency of the lawnmower?",
        options: ["25%", "33%", "75%", "400%"],
        answerIndex: 0,
        explanation:
          "Efficiency = (useful output ÷ total input) × 100% = (100 ÷ 400) × 100% = 25%. Choosing 75% uses the wasted energy (300 J) by mistake, and 400% is impossible since efficiency cannot exceed 100%.",
        hints: [
          "Use Efficiency = (useful output ÷ total input) × 100%.",
          "Divide 100 J by 400 J, then multiply by 100.",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "A desk lamp takes in 50 W of electrical power and dissipates 35 W to the thermal store of the room. What is its efficiency as a decimal?",
        options: ["0.15", "0.30", "0.70", "1.43"],
        answerIndex: 1,
        explanation:
          "First find the useful light power: 50 W − 35 W = 15 W. Then efficiency = 15 ÷ 50 = 0.30. Choosing 0.70 divides the wasted power (35 W) instead of the useful power.",
        hints: [
          "The 35 W given is WASTED power, not useful power.",
          "Subtract 35 W from 50 W to get the useful power, then divide by 50 W.",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sankey-efficiency",
        question: "On a correctly drawn scale Sankey diagram, which measurement of an arrow represents the amount of energy transferred?",
        options: [
          "The horizontal length of the arrow shaft",
          "The angle at which the arrow bends downward",
          "The perpendicular width of the arrow shaft",
          "The area of the triangular arrowhead only",
        ],
        answerIndex: 2,
        explanation:
          "In a Sankey diagram, the **width (thickness)** of each arrow is strictly proportional to the energy or power it represents. Length and arrowhead area do not represent energy.",
        hints: [
          "Think about how the input arrow splits smoothly into useful and wasted branches.",
          "Which dimension must add up so that useful + wasted equals total input?",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "A mechanic oils the rusty chain and wheel bearings of a bicycle. How does this change the bicycle's efficiency and why?",
        options: [
          "Efficiency decreases because oil absorbs kinetic energy",
          "Efficiency stays unchanged because mass stays constant",
          "Efficiency increases because gravity pulls less strongly",
          "Efficiency increases because lubrication reduces friction",
        ],
        answerIndex: 3,
        explanation:
          "Lubricating moving parts reduces friction between metal surfaces, so less energy is dissipated to the thermal store of the chain and surroundings, increasing the useful fraction.",
        hints: [
          "What unwanted force acts between rubbing metal parts in a chain?",
          "If less energy is wasted by heating, what happens to efficiency?",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "Why does copper conduct thermal energy much faster than glass?",
        options: [
          "Copper contains delocalised electrons that transfer kinetic energy rapidly",
          "Copper atoms are much further apart so convection flows between them",
          "Copper has a shiny outer surface that absorbs all infrared radiation",
          "Copper particles are completely stationary and never lose vibrational energy",
        ],
        answerIndex: 0,
        explanation:
          "Metals such as copper contain **delocalised (free) electrons** that move quickly through the metallic lattice, colliding with ions and transferring kinetic energy far faster than lattice vibrations alone.",
        hints: [
          "Conduction happens in solids, so rule out convection currents.",
          "What special mobile particles exist inside metals that glass does not have?",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "During a convection current in a heated saucepan of water, why does the warm water at the bottom rise?",
        options: [
          "Water molecules become lighter when they are heated",
          "Warm water expands and becomes less dense than cooler water",
          "Boiling water pushes gravity downward away from the pan",
          "Warm water contracts and becomes denser than cooler water",
        ],
        answerIndex: 1,
        explanation:
          "Heating makes water particles move faster and spread slightly further apart, so the warm water expands. The same mass occupies a larger volume, decreasing its **density**, so it rises above cooler, denser water.",
        hints: [
          "Individual water molecules keep the exact same mass when heated.",
          "What happens to volume and density when particles spread further apart?",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "Four identical metal cans filled with hot water at 95 °C are placed in a cool room. Which surface finish will cool down the **fastest** by infrared radiation?",
        options: [
          "Polished shiny silver",
          "Glossy bright white",
          "Dull matt black",
          "Mirrored chrome plating",
        ],
        answerIndex: 2,
        explanation:
          "A **dull matt black** surface is the best emitter (as well as the best absorber) of infrared radiation, so it radiates thermal energy away fastest and cools most quickly. Shiny silver is the poorest emitter.",
        hints: [
          "Cooling involves EMITTING infrared radiation to the surroundings.",
          "Remember: the best absorber of IR is also the best emitter of IR.",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q12",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "work-power-resources",
        question: "A warehouse worker pushes a crate across a flat floor using a horizontal force of 60 N over a distance of 12 m. How much mechanical work is done?",
        options: ["5 J", "72 J", "120 J", "720 J"],
        answerIndex: 3,
        explanation:
          "Work done = force × distance = 60 N × 12 m = 720 J. Dividing 60 by 12 gives 5, which uses the formula backwards.",
        hints: [
          "Use the formula {{W = F * d}}.",
          "Multiply 60 N by 12 m.",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "An electric motor transfers 3600 J of energy in 30 s. What is its power?",
        options: ["120 W", "180 W", "3630 W", "108 000 W"],
        answerIndex: 0,
        explanation:
          "Power = energy ÷ time = 3600 J ÷ 30 s = 120 W. Multiplying 3600 × 30 = 108 000 incorrectly multiplies energy and time instead of dividing.",
        hints: [
          "Power is the rate of energy transfer: {{P = E / t}}.",
          "Divide 3600 J by 30 s.",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q14",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "work-power-resources",
        question: "Which row lists ONLY **renewable** energy resources?",
        options: [
          "Coal, geothermal and wind",
          "Solar, hydroelectric and wind",
          "Natural gas, nuclear and solar",
          "Nuclear, oil and biomass",
        ],
        answerIndex: 1,
        explanation:
          "Solar, hydroelectric and wind are all naturally replenished and will not run out. Coal, oil, natural gas and nuclear (uranium) are all non-renewable.",
        hints: [
          "Check every list for fossil fuels (coal, oil, natural gas) or nuclear fuel.",
          "Nuclear fuel (uranium) is finite, so any list containing nuclear is out.",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "Which statement accurately describes **nuclear power**?",
        options: [
          "It is renewable and emits large amounts of carbon dioxide",
          "It is renewable and produces no hazardous waste products",
          "It is non-renewable and emits no carbon dioxide during operation",
          "It is non-renewable and depends completely on sunny weather",
        ],
        answerIndex: 2,
        explanation:
          "Nuclear power uses finite uranium fuel (so it is **non-renewable**), but nuclear fission does not burn carbon, so it emits **no {{CO_2}}** while generating reliable electricity.",
        hints: [
          "Does uranium replenish naturally on a human timescale?",
          "Is anything being burned (combusted) inside a nuclear reactor?",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stores-transfers-conservation",
        question: "After rubbing a party balloon on a woollen jumper, it clings to a classroom wall. Which energy store holds energy because of the attracting electric charges?",
        options: [
          "Magnetic store",
          "Nuclear store",
          "Elastic potential store",
          "Electrostatic store",
        ],
        answerIndex: 3,
        explanation:
          "Energy held by attracting or repelling electric charges is kept in the **electrostatic store**. A common trap is picking the magnetic store, which only involves attracting or repelling magnetic poles, not static electric charges.",
        hints: [
          "Rubbing a balloon builds up static electric charge rather than magnetism.",
          "Which of the 8 energy stores is linked to attracting or repelling electric charges?",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sankey-efficiency",
        question: "Why can no real machine ever have an efficiency greater than 100%?",
        options: [
          "Useful energy output can never exceed total energy input because energy cannot be created",
          "Friction acts only inside electrical appliances that draw alternating current from sockets",
          "Sankey arrows cannot be drawn wider than a standard ruler on school graph paper",
          "Power ratings are always measured in watts rather than kilojoules during laboratory tests",
        ],
        answerIndex: 0,
        explanation:
          "By the **Law of Conservation of Energy**, energy cannot be created out of nothing, so useful output can never exceed total input and efficiency can never exceed 1 (100%). Students who divide total input by useful output accidentally get values above 100%, which is physically impossible.",
        hints: [
          "Think about what an efficiency of 120% would claim about useful output compared with total input.",
          "Which fundamental law of physics forbids creating energy from nothing?",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "thermal-transfer",
        question: "Which thermal transfer mechanism is the ONLY one capable of carrying energy from the Sun across the vacuum of space to Earth?",
        options: [
          "Thermal conduction",
          "Fluid convection",
          "Infrared radiation",
          "Mechanical working",
        ],
        answerIndex: 2,
        explanation:
          "**Infrared radiation** is an electromagnetic wave that needs no particles and travels freely through a vacuum. A frequent misconception is thinking convection or conduction works in space, yet both mechanisms strictly require matter.",
        hints: [
          "Outer space is almost a complete vacuum containing virtually no particles.",
          "Which thermal transfer mechanism travels as an electromagnetic wave rather than through particles?",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "Why are gases such as dry air very poor thermal conductors compared with solid metals?",
        options: [
          "Gas particles stop vibrating completely whenever their temperature drops below 100 °C",
          "Gases reflect all incoming thermal energy away before it can enter the material",
          "Gas molecules destroy kinetic energy every time they collide with each other",
          "Gas particles are very far apart and lack free electrons, so collisions transfer energy slowly",
        ],
        answerIndex: 3,
        explanation:
          "Thermal conduction relies on particles passing kinetic energy through frequent collisions and (in metals) mobile delocalised electrons. Air particles are very far apart with no free electrons, making air a poor conductor. Thinking gas molecules stop moving or destroy energy contradicts particle theory and conservation of energy.",
        hints: [
          "Compare how closely packed particles are in a gas versus a solid metal.",
          "Remember that gases also lack the delocalised electrons found in metals.",
        ],
      },
      {
        id: "energy-and-efficiency-m1-q20",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "work-power-resources",
        question: "An electric clothes iron is labelled with a power rating of **1200 W**. What does this power rating tell you?",
        options: [
          "It transfers 1200 J of energy every minute",
          "It transfers 1200 J of energy every second",
          "It applies a force of 1200 N across clothing",
          "It operates with an efficiency of 1200%",
        ],
        answerIndex: 1,
        explanation:
          "Power is the rate of energy transfer, where {{1 \"W\" = 1 \"J/s\"}}, so a 1200 W iron transfers **1200 J every second**. A common trap is confusing seconds with minutes (1200 J per minute would only be 20 W) or mistaking watts for newtons.",
        hints: [
          "Recall the definition of the watt: {{1 \"W\" = 1 \"J/s\"}}.",
          "Check the time unit in the SI equation {{P = E / t}}.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER 2: Applied Calculations & Mechanisms (15 MCQs)
  // =========================================================================
  {
    id: "energy-and-efficiency-m2",
    title: "MCQ Paper 2 — Rearranging Formulas & Thermal Design",
    questions: [
      {
        id: "energy-and-efficiency-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "A stretched catapult launches a stone straight upward. Which sequence correctly describes the main **energy stores** from launch until the stone reaches its highest point?",
        options: [
          "Chemical store → thermal store → nuclear store",
          "Gravitational potential → elastic potential → kinetic",
          "Kinetic store → magnetic store → gravitational potential",
          "Elastic potential → kinetic → gravitational potential",
        ],
        answerIndex: 3,
        explanation:
          "Energy starts in the **elastic potential store** of the stretched band, transfers mechanically to the **kinetic store** as the stone accelerates, and transfers to the **gravitational potential store** as the stone rises and slows down.",
        hints: [
          "What store holds energy in a stretched rubber band before release?",
          "As the stone flies upward and slows down, kinetic energy shifts into which store?",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "A pendulum bob is released from rest with 85 J in its gravitational potential store. At the bottom of its first swing, its kinetic store holds 72 J and its gravitational potential store is 0 J. What happened to the remaining 13 J?",
        options: [
          "It was dissipated to the thermal store of the air and pivot",
          "It remained hidden inside the nuclear store of the string",
          "It was destroyed by air resistance during the downward swing",
          "It turned into electrostatic charge on the metal pendulum bob",
        ],
        answerIndex: 0,
        explanation:
          "By conservation of energy, 85 J − 72 J = 13 J was transferred by mechanical work against air resistance and pivot friction, dissipating into the thermal store of the surroundings.",
        hints: [
          "Calculate 85 J − 72 J first.",
          "What forces oppose a swinging pendulum, and which store do they warm up?",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "An electric kettle heats cold water from 25 °C to 100 °C. Which **pathway** carries energy from the wall socket to the heating element, and which **store** increases inside the water?",
        options: [
          "Mechanical working pathway → chemical store of the water",
          "Electrical working pathway → thermal store of the water",
          "Radiation pathway → elastic potential store of the water",
          "Heating pathway → nuclear store of the water",
        ],
        answerIndex: 1,
        explanation:
          "An electric current transfers energy to the heating element by **electrical working**, and the element heats the water, raising the water's **thermal store**.",
        hints: [
          "Which of the 4 pathways describes energy transferred by an electric current?",
          "Raising temperature increases which of the 8 energy stores?",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "An electric heater takes in 2000 J electrically and transfers 1960 J to the thermal store of the room and 40 J as visible light from its glowing coils. If the heater's job is to warm the room, what is its efficiency?",
        options: ["2%", "50%", "98%", "102%"],
        answerIndex: 2,
        explanation:
          "For a heater, thermal energy transferred to the room is the **useful** output (1960 J). Efficiency = (1960 ÷ 2000) × 100% = 98%. Only the 40 J of unwanted light is wasted.",
        hints: [
          "Ask what the device is DESIGNED to do — thermal energy is useful for a heater!",
          "Divide 1960 J by 2000 J and multiply by 100%.",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "A winch motor is 40% efficient and delivers 320 J of useful work lifting a stage backdrop. What was the total energy input to the motor?",
        options: ["128 J", "448 J", "533 J", "800 J"],
        answerIndex: 3,
        explanation:
          "Rearranging Efficiency = Useful ÷ Total gives Total = Useful ÷ Efficiency = 320 ÷ 0.40 = 800 J. Multiplying 320 × 0.40 = 128 J gives an input smaller than the useful output, which is physically impossible.",
        hints: [
          "Total input must be LARGER than the 320 J useful output.",
          "Convert 40% to 0.40 and calculate 320 ÷ 0.40.",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "A small hydroelectric generator receives 2.5 kW of power from falling water and operates at an efficiency of 0.64. What is its useful electrical power output?",
        options: ["1.6 kW", "0.9 kW", "3.9 kW", "16.0 kW"],
        answerIndex: 0,
        explanation:
          "Useful power = efficiency × total input = 0.64 × 2.5 kW = 1.6 kW (or 1600 W). Notice that 0.9 kW is the wasted power (2.5 − 1.6), not the useful output.",
        hints: [
          "Rearrange Efficiency = Useful ÷ Total to Useful = Efficiency × Total.",
          "Calculate 0.64 × 2.5 kW.",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "On a grid-paper Sankey diagram, the input arrow is 10 squares wide and represents 500 J. The useful straight arrow is 6 squares wide, a downward thermal arrow is 3 squares wide, and a downward sound arrow is 1 square wide. How much thermal energy is wasted and what is the efficiency?",
        options: [
          "300 J wasted thermal; 40% efficiency",
          "150 J wasted thermal; 60% efficiency",
          "50 J wasted thermal; 60% efficiency",
          "200 J wasted thermal; 70% efficiency",
        ],
        answerIndex: 1,
        explanation:
          "Each square equals 500 J ÷ 10 = 50 J. The thermal waste arrow is 3 squares = 3 × 50 = 150 J. Useful output is 6 squares out of 10, so efficiency = 6 ÷ 10 = 60%.",
        hints: [
          "First find the energy value of 1 grid square: 500 J ÷ 10.",
          "Multiply by 3 squares for wasted thermal energy, and divide 6 by 10 for efficiency.",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "In a vacuum flask, what is the specific purpose of the **vacuum** between the double glass walls?",
        options: [
          "It reflects infrared radiation back into the hot liquid",
          "It traps convection currents inside the hollow plastic stopper",
          "It prevents conduction and convection because there are no particles",
          "It stops all infrared radiation from passing through the glass",
        ],
        answerIndex: 2,
        explanation:
          "Conduction and convection both require particles (to vibrate or flow). A vacuum contains no particles, so it eliminates both mechanisms. Infrared radiation is reduced by the **silvered walls**, not the vacuum.",
        hints: [
          "Can electromagnetic waves (infrared radiation) pass through a vacuum?",
          "Which two heat-transfer mechanisms require matter/particles?",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "Why are air-conditioning units in Singapore classrooms mounted near the **ceiling** rather than near the floor?",
        options: [
          "Cold air is less dense and rises upward to cool the ceiling",
          "Metals in the ceiling conduct coldness downward by free electrons",
          "Infrared radiation can only travel downward from high walls",
          "Cold air is denser and sinks, displacing warmer air upward",
        ],
        answerIndex: 3,
        explanation:
          "Cooled air contracts, becomes **denser** than the surrounding warm air, and **sinks** down across the room. Warmer, less dense air rises toward the ceiling unit to be cooled, forming a room-wide convection current.",
        hints: [
          "Does cold air sink or rise compared with warm air?",
          "Trace the convection loop that cools the whole classroom evenly.",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "Why does filling the air gap inside a house's cavity wall with foam dramatically cut heat transfer compared with leaving an empty wide air gap?",
        options: [
          "Foam traps tiny pockets of air so convection currents cannot circulate",
          "Foam turns the air gap into a complete particle-free vacuum",
          "Foam contains free electrons that reflect all thermal vibrations",
          "Foam increases the density of the wall so heat rises out the roof",
        ],
        answerIndex: 0,
        explanation:
          "In a wide empty gap, air can circulate and transfer heat by **convection**. Foam traps millions of tiny air bubbles that cannot move (stopping convection), while air itself is a very poor conductor.",
        hints: [
          "What happens to air inside a wide gap when one side is hotter than the other?",
          "Air is a poor conductor, so why wasn't an open gap already enough?",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "Solar water-heating panels on rooftops are painted **matt black** rather than shiny silver. Why?",
        options: [
          "Matt black conducts heat faster than shiny copper metal",
          "Matt black is the best absorber of incoming infrared radiation",
          "Matt black prevents convection currents inside the water pipes",
          "Matt black reflects sunlight downward onto the roof tiles",
        ],
        answerIndex: 1,
        explanation:
          "Solar thermal panels need to absorb as much infrared radiation from the Sun as possible; **matt black** surfaces are the best absorbers of IR radiation, whereas shiny silver would reflect it away.",
        hints: [
          "How does energy reach rooftop panels from the Sun across space?",
          "Which surface colour and finish absorbs the highest fraction of IR waves?",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "A constant horizontal force does 900 J of mechanical work pulling a sled 15 m across snow. What is the size of the force?",
        options: ["15 N", "45 N", "60 N", "13 500 N"],
        answerIndex: 2,
        explanation:
          "Rearranging {{W = F * d}} gives {{F = W / d = 900 / 15 = 60}} N. Multiplying 900 × 15 = 13 500 rearranges the equation backwards.",
        hints: [
          "Rearrange {{W = F * d}} to make force {{F}} the subject.",
          "Divide 900 J by 15 m.",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "A 1.5 kW electric kettle runs for 4.0 minutes. How much energy does it transfer?",
        options: ["6.0 kJ", "90 kJ", "240 kJ", "360 kJ"],
        answerIndex: 3,
        explanation:
          "Convert units first: {{P = 1.5 \"kW\" = 1500 \"W\"}} and {{t = 4.0 * 60 = 240 \"s\"}}. Then {{E = P * t = 1500 * 240 = 360 000 \"J\" = 360 \"kJ\"}}. Choosing 6.0 kJ forgot to convert minutes to seconds.",
        hints: [
          "Always convert minutes to seconds (4 × 60) and kW to W (1.5 × 1000).",
          "Use {{E = P * t}} and divide joules by 1000 for kilojoules.",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "A building lift exerts an upward force of 4000 N to raise a load vertically by 12 m in 16 s. What is the useful power of the lift?",
        options: ["3.0 kW", "0.75 kW", "48 kW", "768 kW"],
        answerIndex: 0,
        explanation:
          "First find work done: {{W = 4000 * 12 = 48 000 \"J\"}}. Then divide by time: {{P = 48 000 / 16 = 3000 \"W\" = 3.0 \"kW\"}}.",
        hints: [
          "Step 1: calculate work done with {{W = F * d}}.",
          "Step 2: divide work done by 16 s to find watts, then divide by 1000 for kW.",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "Which pairing correctly states a **major advantage** and a **major disadvantage** of hydroelectric power?",
        options: [
          "Advantage: works anywhere flat; Disadvantage: releases sulfur dioxide",
          "Advantage: reliable fast start-up; Disadvantage: floods valley habitats",
          "Advantage: needs no water supply; Disadvantage: produces radioactive waste",
          "Advantage: cheapest to build; Disadvantage: stops working at night",
        ],
        answerIndex: 1,
        explanation:
          "Hydroelectric dams can release water through turbines within seconds to meet peak demand reliably with zero {{CO_2}}, but building reservoirs floods large valleys and disrupts river ecosystems.",
        hints: [
          "Hydroelectric power uses water stored behind a dam in hilly terrain.",
          "Think about what happens to land upstream when a valley is dammed.",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "A drummer strikes a taut drumskin firmly with a drumstick. Which **transfer pathway** carries energy across the room from the vibrating drumskin to a listener's ears?",
        options: [
          "Electrical working through air molecules",
          "Heating by direct thermal conduction",
          "Radiation by sound waves through air",
          "Magnetic attraction across the room",
        ],
        answerIndex: 2,
        explanation:
          "Energy carried by waves such as light or sound moves along the **radiation (waves) pathway**. A common misconception is treating sound as an energy store or mistaking sound transmission in air for direct thermal conduction.",
        hints: [
          "Recall the 4 transfer pathways: mechanical working, electrical working, heating, and radiation.",
          "Which pathway covers energy carried by light waves and sound waves?",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "An electric bike's battery transfers **2.5 MJ** from its chemical store on a long ride. How many **kilojoules (kJ)** of energy is this?",
        options: ["2500 kJ", "250 kJ", "25 000 kJ", "0.0025 kJ"],
        answerIndex: 0,
        explanation:
          "Since {{1 \"MJ\" = 1 000 000 \"J\"}} and {{1 \"kJ\" = 1000 \"J\"}}, there are **1000 kJ in 1 MJ**, so {{2.5 * 1000 = 2500 \"kJ\"}}. Choosing 250 kJ multiplies by 100 instead of 1000, while 0.0025 kJ divides by 1000 by mistake.",
        hints: [
          "Convert 2.5 MJ into joules first (1 MJ = 1 000 000 J).",
          "Divide the joules by 1000 to convert into kilojoules (kJ).",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "A food processor has a total electrical input power of 900 W and operates at 60% efficiency. How much power is **wasted** as thermal and sound outputs?",
        options: ["540 W", "150 W", "600 W", "360 W"],
        answerIndex: 3,
        explanation:
          "Useful power = {{0.60 * 900 = 540 \"W\"}}, so wasted power = {{900 - 540 = 360 \"W\"}} (or directly {{40%}} of 900 W = 360 W). A frequent exam trap is stopping at 540 W, which is the **useful** power rather than the wasted power requested.",
        hints: [
          "Read carefully: the question asks for the WASTED power, not the useful power.",
          "If 60% is useful, what percentage of 900 W is wasted?",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "Why can **convection currents** NOT form inside a solid iron bar when one end is heated in a furnace?",
        options: [
          "Solid iron has no particles capable of vibrating when heated",
          "Particles in a solid are held in fixed positions and cannot flow",
          "Iron has a density higher than every liquid so it cannot expand",
          "Free electrons inside solid metals block all upward thermal flow",
        ],
        answerIndex: 1,
        explanation:
          "Convection requires heated particles to move freely from place to place, so it only occurs in **fluids (liquids and gases)**. In solids, particles vibrate around fixed positions and cannot flow; thinking metals cannot expand or lack vibrating particles is incorrect.",
        hints: [
          "Which states of matter are classified as fluids?",
          "Compare how particles move in a solid lattice versus in a liquid or gas.",
        ],
      },
      {
        id: "energy-and-efficiency-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "A car's brakes apply a steady opposing force of 2500 N and do 45 000 J of mechanical work bringing the car to a halt. How far does the car travel while braking?",
        options: ["5.6 m", "180 m", "18 m", "42.5 m"],
        answerIndex: 2,
        explanation:
          "Rearranging {{W = F * d}} gives {{d = W / F = 45 000 / 2500 = 18 \"m\"}}. Choosing 180 m adds an extra zero during division, while 42.5 m subtracts 2.5 from 45 instead of dividing.",
        hints: [
          "Rearrange {{W = F * d}} to make distance {{d}} the subject.",
          "Divide 45 000 J by 2500 N carefully, cancelling two zeros first.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER 3: Stretch & Exam Mastery (15 MCQs)
  // =========================================================================
  {
    id: "energy-and-efficiency-m3",
    title: "MCQ Paper 3 — Multi-Step & Exam Mastery",
    questions: [
      {
        id: "energy-and-efficiency-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "A weightlifter holds a 1200 N barbell completely stationary 2.0 m above the floor for 5.0 seconds. How much **mechanical work** is done **on the barbell** during those 5.0 seconds?",
        options: ["240 J", "480 J", "0 J", "2400 J"],
        answerIndex: 2,
        explanation:
          "Mechanical work requires movement in the direction of the force ({{W = F * d}}). While held completely stationary, {{d = 0 \"m\"}}, so mechanical work done on the barbell is {{1200 * 0 = 0 \"J\"}} (though the lifter's muscles still transfer chemical to thermal energy internally).",
        hints: [
          "Read carefully: is the barbell moving during those 5.0 seconds?",
          "Substitute {{d = 0}} into {{W = F * d}}.",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sankey-efficiency",
        question: "In a gas power station, the boiler transfers 80% of the fuel's chemical energy to steam, and the turbine-generator transfers 50% of the steam's energy into electrical output. What is the **overall efficiency** of the power station?",
        options: ["30%", "65%", "130%", "40%"],
        answerIndex: 3,
        explanation:
          "Chain efficiencies by multiplying decimals: {{0.80 * 0.50 = 0.40 = 40%}}. Averaging (65%) or subtracting (30%) is wrong: out of 100 J in, 80 J reaches the steam, and 50% of 80 J is 40 J out.",
        hints: [
          "Start with 100 J of fuel input and trace it through both stages.",
          "First find 80% of 100 J, then find 50% of THAT result.",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "A roller-coaster car starts from rest at Peak A (height 40 m) and coasts without an engine along a real track with friction. Why must Peak B later in the ride be **lower** than 40 m?",
        options: [
          "Friction dissipates some energy thermally, leaving less GPE available",
          "Gravity gets weaker after the first drop so mass decreases",
          "Kinetic energy cannot convert back into gravitational potential energy",
          "Air resistance destroys momentum and cancels out conservation of energy",
        ],
        answerIndex: 0,
        explanation:
          "Friction and air resistance continuously dissipate part of the initial GPE into the thermal store of the track and air, so the car never has enough remaining mechanical energy to climb back to 40 m.",
        hints: [
          "Can the car have MORE gravitational potential energy at Peak B than at Peak A?",
          "Where does some of the original mechanical energy go along a real track?",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sankey-efficiency",
        question: "An electric pump is 75% efficient. During one test, it dissipates 150 J of wasted thermal energy. What was its **useful** energy output?",
        options: ["200 J", "450 J", "600 J", "112.5 J"],
        answerIndex: 1,
        explanation:
          "If 75% is useful, then 25% is wasted. Since 25% = 150 J, total input = 150 ÷ 0.25 = 600 J, and useful output = 75% of 600 J = 450 J (or simply 3 × 150 J = 450 J). Choosing 600 J gives the total input rather than useful output.",
        hints: [
          "What percentage of the input energy is WASTED if efficiency is 75%?",
          "25% corresponds to 150 J; useful output is 75% (three times as much!).",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sankey-efficiency",
        question: "An 8 W LED bulb is 75% efficient. An old filament bulb gives the **exact same useful light power** as the LED, but is only 10% efficient. How much electrical input power does the filament bulb require?",
        options: ["10 W", "48 W", "60 W", "80 W"],
        answerIndex: 2,
        explanation:
          "Useful light power from the LED = 0.75 × 8 W = 6 W. For the filament bulb to emit 6 W at 10% (0.10) efficiency, total input = 6 ÷ 0.10 = 60 W — saving 52 W by switching to LED!",
        hints: [
          "First find the useful light power of the LED: 0.75 × 8 W.",
          "Now treat that useful power as 10% of the filament bulb's total input.",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "A student tests four rods (copper, aluminium, iron, glass) of identical length and diameter using wax-stuck drawing pins at one end while heating the other end. Which variable is the **dependent variable**?",
        options: [
          "The material each rod is made from",
          "The diameter and length of each rod",
          "The distance from the Bunsen flame to the rods",
          "The time taken for each drawing pin to drop off",
        ],
        answerIndex: 3,
        explanation:
          "The material is the **independent variable** (changed deliberately), rod dimensions and flame position are **control variables**, and the **time taken for each pin to fall** is what you measure (the **dependent variable**).",
        hints: [
          "Dependent variable = what you MEASURE as the outcome.",
          "Length and flame distance must be kept the same to ensure a fair test.",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "During a sunny afternoon on East Coast Beach, the sand heats up much faster than the sea. Which way does the **sea breeze** blow near ground level, and why?",
        options: [
          "From sea to land, as warm air over the sand rises and cool sea air flows in",
          "From land to sea, as hot sand pulls denser air downward toward the water",
          "From sea to land, as seawater conducts coldness horizontally through sand",
          "From land to sea, as infrared radiation blows air molecules offshore",
        ],
        answerIndex: 0,
        explanation:
          "Air above the hot sand heats up, expands, becomes less dense and **rises**. Cooler, denser air from over the sea flows inland at ground level to replace it, creating a sea breeze convection current.",
        hints: [
          "Where does air get warmer and less dense — over the hot sand or the cooler sea?",
          "When air rises over the land, which direction must surface air move to replace it?",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "thermal-transfer",
        question: "A Leslie cube (a hollow metal cube with matt black, shiny black, white and shiny silver vertical faces) is filled with boiling water. An infrared detector placed 10 cm from each face reads the highest value opposite the **matt black** face. What control variable is essential for a valid comparison?",
        options: [
          "Each face must be heated to a completely different temperature",
          "All four faces must be at the same temperature and same distance from the detector",
          "The cube must be made from four different insulating plastics",
          "The water must be stirred faster before testing the silver face only",
        ],
        answerIndex: 1,
        explanation:
          "To isolate surface colour/texture as the only independent variable, all four faces must share the same temperature (ensured by boiling water inside a conducting metal cube) and the detector must stay at the exact same distance.",
        hints: [
          "Rate of IR emission depends on both surface finish AND temperature/distance.",
          "Which quantities must stay identical when switching from one face to the next?",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "Emergency foil blankets used after marathons are ultra-thin, shiny metallic sheets. How do they mainly reduce heat loss from an exhausted runner?",
        options: [
          "They are thick insulators packed with wool fibres to stop conduction",
          "They absorb cold wind and convert it into chemical energy",
          "They reflect the runner's infrared radiation back and block wind convection",
          "They create a permanent vacuum layer between the runner and the ground",
        ],
        answerIndex: 2,
        explanation:
          "Because the foil is very thin, its main insulating mechanisms are **reflecting emitted infrared radiation** back toward the body and forming an airtight barrier that reduces **convection** and evaporation.",
        hints: [
          "Think about the two properties of shiny plastic-backed metal foil: shiny AND windproof.",
          "Thin metal foil is NOT thick enough to trap foam bubbles or form a vacuum.",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "Why does placing a **shiny aluminium foil sheet** behind a home radiator on an external wall reduce heating bills?",
        options: [
          "Aluminium absorbs heat from outside air and conducts it inward",
          "Aluminium stops water from flowing inside the radiator pipes",
          "Aluminium eliminates convection currents rising above the radiator",
          "Aluminium reflects infrared radiation back into the room instead of heating the wall",
        ],
        answerIndex: 3,
        explanation:
          "A radiator emits infrared radiation in all directions, including toward the cold outside wall. Shiny foil reflects that IR back into the room, reducing thermal loss through the exterior wall.",
        hints: [
          "How does shiny metal interact with infrared waves striking it?",
          "Without foil, where does IR emitted from the back of the radiator go?",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "work-power-resources",
        question: "A crane lifts a 50 kg steel beam vertically by 18 m in 15 s (take {{g = 10 \"N/kg\"}}). If the crane's electric motor is 60% efficient, what electrical **input power** does it draw?",
        options: ["1000 W", "600 W", "360 W", "9000 W"],
        answerIndex: 0,
        explanation:
          "Weight = {{50 * 10 = 500 \"N\"}}. Useful work = {{500 * 18 = 9000 \"J\"}}. Useful power = {{9000 / 15 = 600 \"W\"}}. Since efficiency is 0.60, electrical input power = {{600 / 0.60 = 1000 \"W\"}}. Choosing 600 W stops at useful power; 360 W multiplies by 0.60 instead of dividing.",
        hints: [
          "First find the beam's weight ({{W = m g}}) and useful work done ({{F * d}}).",
          "Divide useful work by 15 s to get useful power.",
          "Finally divide useful power by 0.60 to find total electrical input power.",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "work-power-resources",
        question: "A cyclist pedals at a steady speed of 6.0 m/s for 25 s against a constant total resistive force of 80 N. What is the cyclist's mechanical power output?",
        options: ["192 W", "480 W", "3000 W", "12 000 W"],
        answerIndex: 1,
        explanation:
          "Distance travelled = {{6.0 * 25 = 150 \"m\"}}. Work done = {{80 * 150 = 12 000 \"J\"}}. Power = {{12 000 / 25 = 480 \"W\"}} (notice the shortcut {{P = F * v = 80 * 6.0 = 480 \"W\"}}!). Choosing 12 000 W confuses work (J) with power (W).",
        hints: [
          "Find the distance travelled in 25 s at 6.0 m/s first.",
          "Calculate work done {{W = F * d}}, then divide by time {{t = 25 \"s\"}}.",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "work-power-resources",
        question: "Car A and Car B have the **exact same mass**, but Car B travels at **twice the speed** of Car A. Using {{E_k = 1/2 m v^2}}, how does Car B's kinetic energy compare with Car A's?",
        options: [
          "It is half as large",
          "It is twice as large",
          "It is four times as large",
          "It is eight times as large",
        ],
        answerIndex: 2,
        explanation:
          "Kinetic energy depends on speed **squared** ({{v^2}}). Doubling {{v}} multiplies {{v^2}} by {{2^2 = 4}}, so Car B has **four times** as much kinetic energy (which is also why braking distances quadruple when speed doubles!).",
        hints: [
          "Look at the exponent on speed {{v}} in {{E_k = 1/2 m v^2}}.",
          "What is {{(2v)^2}} compared with {{v^2}}?",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "work-power-resources",
        question: "A 3.0 kW rooftop solar array operates for 5.0 hours at an average output equal to 40% of its peak rating. How much electrical energy does it generate in total?",
        options: ["6.0 MJ", "12.0 MJ", "54.0 MJ", "21.6 MJ"],
        answerIndex: 3,
        explanation:
          "Average power = {{0.40 * 3000 \"W\" = 1200 \"W\"}}. Time in seconds = {{5.0 * 3600 = 18 000 \"s\"}}. Energy = {{1200 * 18 000 = 21 600 000 \"J\" = 21.6 \"MJ\"}}.",
        hints: [
          "First find the average power in watts: 40% of 3000 W.",
          "Convert 5.0 hours into seconds (5 × 60 × 60 = 18 000 s).",
          "Multiply watts by seconds and divide by 1 000 000 for megajoules (MJ).",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "work-power-resources",
        question: "A national grid wants to replace coal power stations with solar and wind farms while still guaranteeing reliable electricity on calm nights. Which pairing best solves the intermittency problem?",
        options: [
          "Grid-scale batteries or pumped hydroelectric storage plus diverse renewable links",
          "Painting wind turbine blades matt black to generate electricity from moonlight",
          "Replacing all transmission cables with wood to reduce thermal conduction loss",
          "Running solar panels at 150% efficiency during midday to eliminate night demand",
        ],
        answerIndex: 0,
        explanation:
          "Because solar and wind are intermittent, pairing them with energy storage (grid batteries or pumped-storage hydro) and interconnected regional grids keeps supply balanced 24/7 without relying on coal.",
        hints: [
          "Think about how surplus daytime solar or windy-day energy can be saved for later.",
          "Check each option for physical impossibilities (like >100% efficiency or wooden cables).",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "An MRT train slows down approaching a station using **regenerative braking** instead of friction pads alone. Which main store transfer does regenerative braking achieve?",
        options: [
          "Chemical store of the battery into gravitational potential store of the rails",
          "Kinetic store of the train, sent electrically to batteries or other trains for reuse",
          "Nuclear store of the motor into elastic potential store of the train wheels",
          "Thermal store of the surrounding air back into the kinetic store of the train",
        ],
        answerIndex: 1,
        explanation:
          "Regenerative braking runs the traction motor in reverse as a generator, shifting energy from the train's **kinetic store** via electrical working back to the power supply, where it can charge batteries (a chemical store) or run other trains. A common misconception is assuming braking can pull random thermal energy out of cool air back into useful motion.",
        hints: [
          "Which energy store decreases whenever a moving train slows down?",
          "Instead of wasting all that energy as heat in brake pads, where does a generator send it?",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stores-transfers-conservation",
        question: "A 60 kg bungee jumper leaps from a bridge and comes to a momentary stop at the very bottom of the fall while the cord is fully stretched. Ignoring air resistance, into which store has almost all of the lost gravitational potential energy shifted at that lowest instant?",
        options: [
          "Kinetic store of the jumper",
          "Magnetic store of the bridge",
          "Chemical store of the muscles",
          "Elastic potential store of the cord",
        ],
        answerIndex: 3,
        explanation:
          "At the very bottom, the jumper is momentarily stationary (kinetic store is zero) while the bungee cord is maximally stretched, holding the energy in its **elastic potential store**. Choosing the kinetic store is a classic trap because kinetic energy peaks partway down, not at the stationary lowest point.",
        hints: [
          "What is the jumper's speed at the exact instant they stop moving at the bottom?",
          "Which store holds energy inside a stretched elastic material?",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stores-transfers-conservation",
        question: "A sealed, perfectly thermally insulated room contains an electric fan running off a battery. After one hour, the spinning fan has warmed the room air slightly. How has the **total energy** inside this closed system changed?",
        options: [
          "It stayed constant, shifting from the chemical store into kinetic and thermal stores",
          "It increased steadily because the spinning blades created brand-new kinetic energy",
          "It decreased steadily because air friction destroyed energy from the lithium battery",
          "It dropped to zero as soon as the battery's chemical store became fully discharged",
        ],
        answerIndex: 0,
        explanation:
          "In a **closed system**, the Law of Conservation of Energy guarantees total energy before equals total energy after ({{E_\"before\" = E_\"after\"}}). Energy merely shifted from the battery's chemical store into kinetic and thermal stores; thinking friction destroys energy or that a flat battery means zero total energy is a classic misconception.",
        hints: [
          "Can any energy enter or leave a perfectly sealed, insulated closed system?",
          "Remember that energy is never created or destroyed — it only changes stores.",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sankey-efficiency",
        question: "On a scale Sankey diagram for an industrial motor, the horizontal useful output arrow is **18 mm** wide and the single downward wasted arrow is **42 mm** wide. What is the efficiency of the motor?",
        options: ["43%", "30%", "70%", "18%"],
        answerIndex: 1,
        explanation:
          "Total input width = {{18 + 42 = 60 \"mm\"}}. Efficiency = {{(18 / 60) * 100% = 30%}}. A frequent trap is dividing useful width by wasted width ({{18 / 42 = 43%}}) instead of total input width, or giving the wasted percentage ({{42 / 60 = 70%}}).",
        hints: [
          "First find the TOTAL input arrow width by adding the useful and wasted widths.",
          "Divide the useful width (18 mm) by the total width (60 mm), then multiply by 100%.",
        ],
      },
      {
        id: "energy-and-efficiency-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sankey-efficiency",
        question: "A television draws 120 W of electrical power, emitting **36 W** usefully as light waves and **12 W** usefully as sound waves, with the remainder dissipated thermally. What is the television's overall efficiency?",
        options: ["30%", "60%", "40%", "10%"],
        answerIndex: 2,
        explanation:
          "Both light and sound are useful outputs for a television, so total useful power = {{36 + 12 = 48 \"W\"}}. Efficiency = {{(48 / 120) * 100% = 40%}}. Choosing 30% ignores the useful sound output (only using 36 W), while 60% calculates the wasted thermal fraction ({{72 / 120}}).",
        hints: [
          "A television is designed to produce TWO useful outputs: both light AND sound.",
          "Add both useful powers first, then divide by the 120 W total input.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER 4: Energy Pathways, Sankey & Insulation (20 MCQs)
  // =========================================================================
  {
    id: "energy-and-efficiency-m4",
    title: "MCQ Paper 4 — Energy Pathways, Sankey & Insulation",
    questions: [
      {
        id: "energy-and-efficiency-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stores-transfers-conservation",
        question: "Two strong bar magnets are held close together with their north poles facing each other so they strongly repel. Which energy store increases as you push the two north poles closer together?",
        options: [
          "Electrostatic store",
          "Nuclear store",
          "Magnetic store",
          "Chemical store",
        ],
        answerIndex: 2,
        explanation:
          "Energy held by attracting or repelling magnetic poles sits in the **magnetic store**. A common trap is confusing magnetic poles with electric charges, which belong to the electrostatic store.",
        hints: [
          "Notice that bar magnets exert forces between magnetic poles rather than electric charges.",
          "Recall the 8 energy stores listed in the guide.",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stores-transfers-conservation",
        question: "In modern physics, energy moves between stores via four distinct transfer pathways. Which group consists exclusively of **transfer pathways** with no energy stores included?",
        options: [
          "Mechanical working, electrical working, heating, radiation",
          "Kinetic, electrical working, heating, thermal",
          "Radiation, sound, elastic potential, chemical",
          "Gravitational potential, radiation, nuclear, heating",
        ],
        answerIndex: 0,
        explanation:
          "The four transfer pathways are **mechanical working, electrical working, heating, and radiation (waves)**. Every other row mixes in energy stores such as kinetic, thermal, chemical, nuclear, elastic potential, or gravitational potential.",
        hints: [
          "Remember the M-E-H-R mnemonic for the 4 transfer pathways.",
          "Eliminate any list that contains one of the 8 energy stores (like kinetic, chemical, or nuclear).",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "A pole vaulter sprints down a runway, plants a flexible fibreglass pole so it bends sharply, and then springs high over the bar. Which sequence correctly describes the main **energy stores** during the vault?",
        options: [
          "Elastic potential → nuclear → kinetic",
          "Gravitational potential → chemical → magnetic",
          "Thermal → electrostatic → gravitational potential",
          "Kinetic → elastic potential → gravitational potential",
        ],
        answerIndex: 3,
        explanation:
          "The sprinting vaulter begins with a **kinetic store**, transfers it into the **elastic potential store** of the bent pole, and then rises high into the **gravitational potential store** above the bar. Choosing a sequence starting with elastic potential misses the initial running kinetic energy.",
        hints: [
          "Which store does a sprinting athlete have just before planting the pole?",
          "Which store holds energy inside a bent fibreglass pole, and which store peaks at the highest point?",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "Inside the Sun, hydrogen nuclei fuse at extreme temperatures, transferring energy across space to warm Earth. Which energy store inside the Sun decreases, and which transfer pathway carries energy across space?",
        options: [
          "Chemical store decreases; thermal conduction pathway",
          "Nuclear store decreases; radiation (waves) pathway",
          "Thermal store decreases; fluid convection pathway",
          "Electrostatic store decreases; electrical working pathway",
        ],
        answerIndex: 1,
        explanation:
          "Hydrogen fusion draws on forces inside atomic nuclei (the **nuclear store**), and electromagnetic waves carry the energy across the vacuum of space via the **radiation pathway**. A common misconception is claiming the Sun burns fuel from a chemical store like a campfire.",
        hints: [
          "Which energy store involves forces inside atomic nuclei such as fusing hydrogen?",
          "Only one transfer pathway can cross empty space from the Sun to Earth.",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "A mug of hot kopi containing 35 kJ of excess thermal energy cools on a café table until it reaches room temperature. According to the Law of Conservation of Energy, what has happened to that 35 kJ?",
        options: [
          "It has dissipated into the thermal store of the surrounding air and table",
          "It has been destroyed as the liquid cooled down to room temperature",
          "It has converted back into the chemical store of the roasted coffee beans",
          "It has disappeared into the gravitational potential store of the ceramic mug",
        ],
        answerIndex: 0,
        explanation:
          "Energy is never destroyed when an object cools; it transfers by heating and **dissipates** into the **thermal store of the surrounding air and table**. Believing that cooled energy is destroyed or disappears breaks the Law of Conservation of Energy.",
        hints: [
          "Thermal energy always moves spontaneously from a hotter object to cooler surroundings.",
          "Can those 35 kJ ever be destroyed according to conservation of energy?",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sankey-efficiency",
        question: "Which statement accurately describes the standard rules for drawing a **Sankey diagram**?",
        options: [
          "Useful output curves upward, input enters from the right, and wasted energy points straight left",
          "Arrow length is proportional to energy in joules while arrow thickness is chosen arbitrarily",
          "Total input enters from the bottom and splits into two equal vertical arrows for every device",
          "Total input enters from the left, useful output points straight right, and wasted arrows curve downward",
        ],
        answerIndex: 3,
        explanation:
          "In a standard Sankey diagram, total input enters from the **left**, useful output continues **horizontally right**, and wasted energy arrows curve **downward**, with **width** proportional to energy. Treating arrow length as the energy scale is a classic exam mistake.",
        hints: [
          "Recall which direction the useful output arrow always points versus the wasted arrows.",
          "Check whether arrow width or arrow length represents energy.",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "A student draws a Sankey diagram for an electric drill with a **10 cm** wide input arrow, a **7 cm** wide useful arrow, and a **4 cm** wide wasted arrow. Why is this diagram physically impossible?",
        options: [
          "A downward wasted arrow must always be drawn wider than the useful arrow",
          "Arrow widths must be measured in joules rather than centimetres on graph paper",
          "The output widths total 11 cm, exceeding the 10 cm input and breaking conservation of energy",
          "An electric drill is never allowed to transfer more than half of its input energy usefully",
        ],
        answerIndex: 2,
        explanation:
          "On a Sankey diagram, total input width must equal the sum of all output widths. Here {{7 + 4 = 11 \"cm\"}} exceeds the 10 cm input, implying energy was created from nothing. Useful arrows can certainly be wider than wasted arrows when efficiency exceeds 50%.",
        hints: [
          "Add the widths of the useful arrow and wasted arrow together.",
          "Compare that sum with the width of the total input arrow.",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "Why is **efficiency** always written as a pure decimal or percentage with **no units**?",
        options: [
          "Energy and power have no recognised SI units in school physics formulas",
          "It divides two quantities with identical units (J ÷ J or W ÷ W), so the units cancel",
          "Efficiency only counts how many separate branches appear on a Sankey diagram",
          "Multiplying by 100 removes joules and turns the answer into newtons instead",
        ],
        answerIndex: 1,
        explanation:
          "Efficiency is calculated as useful output divided by total input — either joules divided by joules or watts divided by watts — so the identical units cancel out completely. Writing units like '0.75 J' or '75 W' for efficiency is a common exam slip.",
        hints: [
          "Write down the units in the numerator and denominator of Efficiency = Useful ÷ Total.",
          "What happens algebraically when you divide joules by joules?",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "A noisy factory conveyor belt overheats at its rollers. Engineers install smooth **ball bearings** and tighten loose metal guards. How do these upgrades affect efficiency?",
        options: [
          "Efficiency decreases because tighter guards prevent cool air touching the motor",
          "Efficiency stays unchanged because the electrical supply voltage stayed the same",
          "Efficiency climbs above 100% because smooth ball bearings create extra kinetic energy",
          "Efficiency increases because bearings cut sliding friction and tight guards cut sound vibrations",
        ],
        answerIndex: 3,
        explanation:
          "Ball bearings reduce sliding friction (less thermal dissipation) and tightening loose parts reduces unwanted vibrations (less wasted sound), raising the useful fraction of input energy. No upgrade can ever lift efficiency above 100%.",
        hints: [
          "Identify what unwanted energy transfers cause the overheating and noise.",
          "If unwanted thermal and sound outputs shrink, what happens to efficiency?",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sankey-efficiency",
        question: "Machine X takes in **600 J** and produces **420 J** of useful work. Machine Y takes in **500 J** and produces **375 J** of useful work. Which machine is more efficient, and by how many percentage points?",
        options: [
          "Machine Y is more efficient by 5 percentage points (75% versus 70%)",
          "Machine X is more efficient by 45 percentage points because it outputs 45 J more work",
          "Both machines share the exact same efficiency of 72.5% because both waste energy",
          "Machine X is more efficient by 5 percentage points because it receives more input energy",
        ],
        answerIndex: 0,
        explanation:
          "Machine X efficiency = {{(420 / 600) * 100% = 70%}}; Machine Y efficiency = {{(375 / 500) * 100% = 75%}}, so **Machine Y is more efficient by 5 percentage points**. A common trap is judging solely by raw useful work (420 J > 375 J) without dividing by each machine's total input.",
        hints: [
          "Calculate the percentage efficiency of Machine X: (420 ÷ 600) × 100%.",
          "Calculate the percentage efficiency of Machine Y: (375 ÷ 500) × 100%, then compare them.",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "thermal-transfer",
        question: "How does thermal energy travel slowly along a solid **glass** rod when one end is held in a warm flame?",
        options: [
          "Delocalised free electrons race from the hot end to the cold end of the glass",
          "Vibrating particles pass kinetic energy to neighbouring particles through collisions",
          "Warm glass molecules expand, become less dense, and rise through the solid rod",
          "Glass particles detach and carry infrared waves through a vacuum inside the rod",
        ],
        answerIndex: 1,
        explanation:
          "Glass is a non-metal solid with no free electrons, so conduction happens solely as hotter particles **vibrate more vigorously and collide with neighbours**, passing kinetic energy slowly along the rod. Attributing free electrons to glass confuses insulators with metals.",
        hints: [
          "Is glass a metal or a non-metal insulator?",
          "In a solid non-metal, particles stay in fixed positions — how do they pass energy along?",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "In cold climates, heating radiators are placed low near the **floor**. What would happen if a radiator were mounted high near the **ceiling** instead?",
        options: [
          "Warm air would contract, become denser, and sink rapidly to cool the floorboards",
          "Infrared waves would stop leaving the radiator because radiation only travels upward",
          "Warmed, less dense air would stay trapped near the ceiling, leaving the lower room cold",
          "Conduction through the ceiling plaster would double the convection current near the floor",
        ],
        answerIndex: 2,
        explanation:
          "Air warmed near the ceiling expands, becomes **less dense**, and remains trapped at the top of the room instead of circulating downward, leaving the lower room cold. Mounting radiators low lets warm air rise and draw cool denser air in beneath it.",
        hints: [
          "Does warm, less dense air tend to rise or sink?",
          "If the air is already at the ceiling when heated, can a room-wide convection loop form?",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "Why does a thick woollen jumper or down-filled jacket keep a hiker warm in cold mountain air?",
        options: [
          "Its fibres trap tiny pockets of air, which conducts poorly and cannot circulate by convection",
          "Wool fibres contain free electrons that generate fresh thermal energy on contact with skin",
          "Tightly packed feathers form a particle-free vacuum layer between skin and outside air",
          "Dark wool absorbs coldness from the mountain wind and converts it into chemical energy",
        ],
        answerIndex: 0,
        explanation:
          "Wool and feathers trap countless **tiny pockets of air**. Air is an excellent insulator (poor conductor), and keeping it trapped in tiny spaces stops **convection currents**. Claiming clothing creates a vacuum or generates heat itself is a frequent misconception.",
        hints: [
          "What invisible substance fills the tiny spaces between wool fibres or feathers?",
          "Why does trapping that substance in tiny pockets stop both conduction and convection?",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "On a sunny tropical afternoon in Singapore, buildings with **bright white roofs** stay noticeably cooler inside than identical buildings with **dull black roofs**. Why?",
        options: [
          "White paint contains delocalised electrons that pump thermal energy out into space",
          "Dull black roof tiles completely block convection currents inside air-conditioning ducts",
          "White paint conducts thermal energy downward much faster than dark concrete roofs",
          "White surfaces reflect most incoming infrared radiation and absorb far less than dull black",
        ],
        answerIndex: 3,
        explanation:
          "**Shiny silver and bright white** surfaces are strong reflectors and poor absorbers of solar **infrared radiation**, whereas dull black surfaces absorb IR readily and heat up fast. Thinking colour changes electrical conduction or free electrons mixes up radiation with conduction.",
        hints: [
          "How does thermal energy travel from the Sun to a building's rooftop?",
          "Compare how bright white versus dull black surfaces interact with incoming infrared waves.",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "thermal-transfer",
        question: "During convection in a room, warm air rises above cooler air. Which statement gives the scientifically accurate reason **why** warm air has a lower density than cool air?",
        options: [
          "Heating breaks gas molecules apart so each individual molecule loses mass",
          "Faster-moving molecules spread further apart so the same mass occupies a larger volume",
          "Gravity stops pulling downward on air molecules once their temperature increases",
          "Warm air molecules pack tightly together, pushing cooler molecules downward",
        ],
        answerIndex: 1,
        explanation:
          "Each air molecule keeps the exact same mass when heated, but moving faster pushes molecules **further apart** so the gas expands. The same mass in a larger volume means lower **density**, so denser cool air pushes it upward. Thinking individual molecules get 'lighter' is a classic misconception.",
        hints: [
          "Does heating a gas molecule change the mass of that single molecule?",
          "Recall density = mass ÷ volume: what happens to volume when faster particles spread apart?",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "work-power-resources",
        question: "An energy planner lists electricity fuels that will eventually run out because they cannot be replenished on a human timescale. Which group contains ONLY **non-renewable** resources?",
        options: [
          "Coal, biomass, oil and wind",
          "Natural gas, geothermal, coal and oil",
          "Coal, oil, natural gas and nuclear",
          "Nuclear, tidal, natural gas and solar",
        ],
        answerIndex: 2,
        explanation:
          "The four non-renewable energy resources are the three fossil fuels (**coal, oil, natural gas**) plus **nuclear (uranium)**, all of which are finite on a human timescale. Biomass, geothermal, wind, tidal, and solar are all renewable.",
        hints: [
          "Non-renewable resources are finite and cannot be replenished on a human timescale.",
          "Eliminate any list containing solar, wind, tidal, geothermal, or biomass.",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "A student carries a **40 N** backpack horizontally across a flat **15 m** corridor at a constant height above the floor. How much mechanical work does the upward carrying force do on the backpack?",
        options: [
          "600 J, calculated by multiplying 40 N by 15 m",
          "0 J, because the upward force is perpendicular to the horizontal motion",
          "2.7 J, calculated by dividing 40 N by 15 m",
          "55 J, calculated by adding 40 N and 15 m together",
        ],
        answerIndex: 1,
        explanation:
          "In {{W = F * d}}, distance {{d}} must be measured **in the direction of the force**. Because the carrying force acts vertically upward while the motion is purely horizontal (constant height), zero distance is moved in the force's direction, so work done is **0 J**. Multiplying {{40 * 15 = 600 \"J\"}} is the classic trap of ignoring force direction.",
        hints: [
          "Which direction does the carrying force point — upward or sideways?",
          "Does the backpack move upward or downward while walking along a flat corridor?",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "A **2.0 kW** electric water heater must transfer **480 kJ** of thermal energy to warm a bath tank. For how many **minutes** must the heater stay switched on?",
        options: ["240 minutes", "0.25 minutes", "16 minutes", "4.0 minutes"],
        answerIndex: 3,
        explanation:
          "Convert to SI units: {{P = 2000 \"W\"}} and {{E = 480 000 \"J\"}}. Rearranging {{P = E / t}} gives {{t = 480 000 / 2000 = 240 \"s\"}}. Dividing by 60 converts seconds to minutes: {{240 / 60 = 4.0 \"minutes\"}}. Picking 240 minutes is the classic mistake of forgetting to convert seconds into minutes.",
        hints: [
          "Convert 2.0 kW to watts and 480 kJ to joules, then use {{t = E / P}} to get time in seconds.",
          "Divide your time in seconds by 60 to convert to minutes.",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "Which pairing accurately states a key **advantage** and a key **limitation** of **geothermal** power?",
        options: [
          "Advantage: reliable 24/7 baseload output; Limitation: few suitable sites, mostly in volcanic regions",
          "Advantage: works cheaply on any flat coast; Limitation: emits huge quantities of carbon dioxide",
          "Advantage: needs no turbines or generators; Limitation: stops generating electricity every night",
          "Advantage: uses finite uranium fuel rods; Limitation: leaves long-lived radioactive waste behind",
        ],
        answerIndex: 0,
        explanation:
          "Geothermal stations tap underground heat to supply **reliable 24/7 renewable baseload electricity** with very low/no {{CO_2}}, but there are **few suitable sites, mostly in volcanically active regions**. Confusing geothermal with solar (stops at night) or nuclear (uranium/radioactive waste) mixes up distinct resources.",
        hints: [
          "Where does geothermal energy come from — sunlight, wind, or hot rocks deep underground?",
          "Can geothermal power run day and night, and can it be built anywhere on Earth?",
        ],
      },
      {
        id: "energy-and-efficiency-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "work-power-resources",
        question: "Two hikers of equal weight climb from the base to the summit of Bukit Timah Hill along the same vertical height gain. Maya reaches the top in **10 minutes** while Ethan takes **20 minutes**. How do their **work done against gravity** and **power** compare?",
        options: [
          "Maya does twice as much work and develops half as much power as Ethan",
          "Ethan does twice as much work because he spent twice as much time climbing",
          "They do the exact same work, but Maya's power is twice Ethan's",
          "They develop the exact same power, but Maya does half as much work as Ethan",
        ],
        answerIndex: 2,
        explanation:
          "Both lift the same weight through the same vertical height, so {{W = F * d}} is **identical** for both hikers. Because Maya finishes in half the time, {{P = W / t}} is **twice as large**. A common trap is thinking the faster hiker did more total work.",
        hints: [
          "Does time appear anywhere in the work done equation {{W = F * d}}?",
          "Now substitute half the time into {{P = W / t}} to compare Maya's power with Ethan's.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER 5: Calculations, Convection & Clean Energy (20 MCQs)
  // =========================================================================
  {
    id: "energy-and-efficiency-m5",
    title: "MCQ Paper 5 — Calculations, Convection & Clean Energy",
    questions: [
      {
        id: "energy-and-efficiency-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stores-transfers-conservation",
        question: "A wind-up clockwork toy car is wound tightly and released to zoom across a flat classroom floor. Which initial-to-useful **energy store** transfer drives its motion?",
        options: [
          "Chemical store to electrostatic store",
          "Elastic potential store to kinetic store",
          "Magnetic store to gravitational potential store",
          "Nuclear store to elastic potential store",
        ],
        answerIndex: 1,
        explanation:
          "Winding the internal spring stores energy in the **elastic potential store**, which transfers mechanically to the toy's **kinetic store** as it unwinds and moves forward. A common trap is assuming every toy car uses a chemical battery store.",
        hints: [
          "What store holds energy inside a twisted or coiled metal spring?",
          "Which store increases when the toy car speeds up across the flat floor?",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "Why does modern physics classify **electricity** as a transfer pathway (**electrical working**) rather than one of the 8 energy stores?",
        options: [
          "Electric currents carry zero joules of energy until they reach a heater",
          "Electricity can only travel through insulating plastic rather than copper wires",
          "Energy inside a battery sits inside a kinetic store until the switch closes",
          "An electric current moves energy around a circuit, whereas a cell holds a chemical store",
        ],
        answerIndex: 3,
        explanation:
          "An electric current cannot sit still in a box waiting to be used — it is the **pathway** shifting energy from a cell's **chemical store** to components like motors or heaters. Listing electricity as a store is one of the most common Year 9 exam mistakes.",
        hints: [
          "Think about where the energy actually sits when a battery is unplugged on a shelf.",
          "Contrast keeping energy in a store versus moving energy along a wire.",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "A 5.0 kg wooden box slides from rest down a rough ramp, losing **240 J** from its gravitational potential store. At the bottom, its kinetic store holds **165 J**. How much energy dissipated to the thermal store of the ramp and box?",
        options: ["75 J", "405 J", "165 J", "120 J"],
        answerIndex: 0,
        explanation:
          "By conservation of energy, {{240 \"J\" = 165 \"J\" + E_\"dissipated\"}}, so {{E_\"dissipated\" = 240 - 165 = 75 \"J\"}}. Choosing 405 J mistakenly adds the two energy values instead of subtracting.",
        hints: [
          "Apply conservation of energy: GPE lost = kinetic energy gained + thermal energy dissipated.",
          "Subtract 165 J from 240 J.",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "A student records three energy measurements: **0.45 MJ**, **45 kJ**, and **4500 J**. Which value represents the **largest** amount of energy?",
        options: [
          "45 kJ, because it equals 450 000 J",
          "4500 J, because joules are larger units than megajoules",
          "0.45 MJ, because it equals 450 000 J",
          "0.45 MJ and 45 kJ are identical because both share digits 45",
        ],
        answerIndex: 2,
        explanation:
          "Converting all three into joules gives: {{0.45 \"MJ\" = 450 000 \"J\"}}, {{45 \"kJ\" = 45 000 \"J\"}}, and {{4500 \"J\"}}, so **0.45 MJ** is ten times larger than 45 kJ. A common error is confusing mega (× 1 000 000) with kilo (× 1000).",
        hints: [
          "Convert all three quantities into plain joules (J) so you can compare them directly.",
          "Recall {{1 \"kJ\" = 1000 \"J\"}} and {{1 \"MJ\" = 1 000 000 \"J\"}}.",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stores-transfers-conservation",
        question: "A diver leaps downward onto a springboard, bending it deeply, and rebounds high above the pool. At the exact instant the board reaches maximum bend and the diver momentarily stops moving, which store holds the energy transferred from the diver's fall?",
        options: [
          "Kinetic store of the stationary diver",
          "Thermal store of the swimming pool water",
          "Gravitational potential store at the highest peak",
          "Elastic potential store of the bent springboard",
        ],
        answerIndex: 3,
        explanation:
          "At maximum deflection, the diver is momentarily at rest (zero kinetic energy) while the board is maximally bent, holding energy in its **elastic potential store** before launching the diver upward. Choosing the kinetic store overlooks that the diver momentarily stops at the turnaround point.",
        hints: [
          "Is the diver moving at the exact instant the springboard stops bending downward?",
          "Which energy store increases whenever a flexible object is bent or stretched?",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "An electric scooter motor operates at **80% efficiency** and dissipates **60 W** of wasted thermal power while cruising. What is its **useful mechanical power output**?",
        options: ["48 W", "240 W", "300 W", "75 W"],
        answerIndex: 1,
        explanation:
          "If 80% is useful, then 20% is wasted. Since {{20% = 60 \"W\"}}, total input = {{60 / 0.20 = 300 \"W\"}}, and useful power = {{0.80 * 300 = 240 \"W\"}} (four times the wasted 60 W). Choosing 300 W gives the total input power, while 48 W mistakenly multiplies 60 W by 0.80.",
        hints: [
          "Find what percentage of total power is WASTED if 80% is useful.",
          "If 20% equals 60 W, calculate 100% (total input) and then 80% (useful output).",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "Why does calculating efficiency using **power** ({{P_\"useful\" / P_\"total\"}}) always give the exact same value as calculating efficiency using **energy** ({{E_\"useful\" / E_\"total\"}})?",
        options: [
          "Both power values equal energy divided by the same time {{t}}, so time cancels out",
          "Power and energy are always measured in the exact same SI unit of joules",
          "Efficiency calculations ignore time because electrical machines act instantaneously",
          "Multiplying watts by 100 automatically converts electrical power into kilojoules",
        ],
        answerIndex: 0,
        explanation:
          "Since {{P = E / t}}, over the same operating time {{t}}, {{P_\"useful\" / P_\"total\" = (E_\"useful\" / t) / (E_\"total\" / t) = E_\"useful\" / E_\"total\"}} — time {{t}} cancels completely. Claiming power and energy share the same unit confuses watts (J/s) with joules (J).",
        hints: [
          "Substitute {{P = E / t}} into both the top and bottom of {{P_\"useful\" / P_\"total\"}}.",
          "Look at what happens to the time {{t}} in the numerator and denominator.",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "An electric drill takes in **2.0 kJ** of electrical energy and transfers **450 J** usefully to spin the drill bit. What is its efficiency as a percentage?",
        options: ["77.5%", "4.4%", "22.5%", "90%"],
        answerIndex: 2,
        explanation:
          "Convert to matching units first: {{2.0 \"kJ\" = 2000 \"J\"}}. Efficiency = {{(450 / 2000) * 100% = 22.5%}}. Choosing 77.5% calculates the wasted percentage ({{1550 / 2000}}), while failing to convert kJ to J produces an impossible value above 100%.",
        hints: [
          "Convert 2.0 kJ into joules before dividing so both quantities share the same unit.",
          "Divide 450 J by 2000 J, then multiply by 100%.",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "High-speed passenger trains are designed with long, smooth, tapered noses instead of flat vertical fronts. How does this aerodynamic shape improve efficiency?",
        options: [
          "Streamlining reduces air resistance (drag), so less kinetic energy dissipates heating air",
          "Tapered metal noses increase friction with the rails so the train accelerates faster",
          "Smooth fronts weaken gravity so the train requires less gravitational potential energy",
          "Longer noses absorb infrared waves from the rails and convert them into electricity",
        ],
        answerIndex: 0,
        explanation:
          "**Streamlining** lowers **air resistance (drag)**, reducing mechanical work done pushing air aside so less energy is dissipated into the thermal store of the surroundings. Increasing friction would actually lower efficiency, not improve it.",
        hints: [
          "What resistive force pushes strongly against a fast-moving train?",
          "Recall how streamlining affects the downward wasted arrow on a Sankey diagram.",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sankey-efficiency",
        question: "A student calculates the decimal efficiency of an old filament lamp as **0.08**. Which percentage efficiency matches this decimal, and what percentage of the input energy is wasted?",
        options: [
          "0.08% efficient; 99.92% of the input energy is wasted",
          "80% efficient; 20% of the input energy is wasted",
          "8% efficient; 8% of the input energy is wasted",
          "8% efficient; 92% of the input energy is wasted",
        ],
        answerIndex: 3,
        explanation:
          "Multiply the decimal by 100 to obtain a percentage: {{0.08 * 100% = 8%}}, leaving {{100% - 8% = 92%}} wasted thermally. Writing '0.08%' without multiplying by 100, or writing '80%' (confusing 0.08 with 0.8), are two of the most common exam mistakes.",
        hints: [
          "Convert 0.08 to a percentage by multiplying by 100 (move the decimal point two places right).",
          "Subtract that useful percentage from 100% to find the wasted percentage.",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "At **night** along a sandy coast, the land cools down faster than the sea. Which way does the **land breeze** blow near ground level, and why?",
        options: [
          "From sea to land, as cold water pushes denser sea air onto the warm sand",
          "From land to sea, as seawater pulls air molecules offshore by magnetic attraction",
          "From land to sea, as warm less dense air rises over the sea and cool land air flows out",
          "From sea to land, as dark beach sand absorbs moonlight faster than the ocean",
        ],
        answerIndex: 2,
        explanation:
          "At night the sea remains warmer than the land, so air above the sea expands, becomes **less dense**, and **rises**. Cooler, denser air over the land flows out toward the sea at ground level to replace it. Reversing this confuses a night-time land breeze with a daytime sea breeze.",
        hints: [
          "At night, which surface stays warmer — the dry land or the sea?",
          "Where does warm, less dense air rise, and which direction must surface air move to take its place?",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "A cooking saucepan has a thick **copper base** and a **plastic handle**. Which explanation accurately links both materials to thermal conduction?",
        options: [
          "Copper reflects all infrared waves from the flame, while plastic creates strong convection",
          "Copper has delocalised electrons for rapid conduction, while plastic lacks them and insulates",
          "Plastic conducts heat faster than copper so the handle cools down before you grip it",
          "Both materials conduct at identical rates, but plastic is moulded into a darker colour",
        ],
        answerIndex: 1,
        explanation:
          "Copper is a metal rich in **delocalised (free) electrons**, conducting thermal energy rapidly from the hob into the food, whereas plastic is an **insulator** with no free electrons, slowing conduction so the handle stays safe to hold. Thinking plastic conducts faster to 'stay cool' reverses how thermal conductors work.",
        hints: [
          "Which material should let thermal energy pass through quickly, and which should block it?",
          "Recall the particle difference between metallic conductors and non-metal insulators.",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "Why can open-top supermarket chest freezers keep frozen food cold without needing a tightly sealed top lid?",
        options: [
          "Cold air is less dense and rises upward to form a solid blanket over the freezer",
          "Painted metal walls stop infrared waves by forming a vacuum across the open top",
          "Frozen packages radiate coldness downward faster than warm air can conduct",
          "Cold air inside the chest is denser than warm shop air, so it stays sunk at the bottom",
        ],
        answerIndex: 3,
        explanation:
          "Cooled air contracts and becomes **denser** than the warmer shop air above, so it stays trapped down at the bottom of the chest freezer instead of rising out by convection. Saying cold air is less dense or that food radiates 'coldness' reverses convection physics.",
        hints: [
          "Compare the density of cold freezer air with the warmer air in the supermarket aisle.",
          "Does denser cold air tend to sink or rise?",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "Two identical metal cans — one painted **matt black** and one polished **shiny silver** — hold equal volumes of 20 °C water at equal distances from a glowing electric heater. After 10 minutes, which can is hotter and why?",
        options: [
          "The matt black can, because dull black surfaces are the best absorbers of infrared radiation",
          "The shiny silver can, because shiny surfaces absorb and trap infrared waves most strongly",
          "Both cans share the same temperature, because metal walls conduct heat at identical speeds",
          "The shiny silver can, because reflection pushes extra heat inward through the metal wall",
        ],
        answerIndex: 0,
        explanation:
          "Energy reaches both cans via **infrared radiation** from the heater. **Matt black** is the best absorber of IR waves, so the black can gains thermal energy fastest, while shiny silver reflects most IR away. Thinking shiny metal absorbs more confuses reflection with absorption.",
        hints: [
          "Here the cans are cold and GAINING energy from an external glowing heater.",
          "Which surface finish absorbs the highest proportion of incoming infrared radiation?",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "thermal-transfer",
        question: "A student weights an ice cube at the **bottom** of a test tube of cold water with wire gauze, then heats the water near the **top** until it boils. The ice at the bottom barely melts. What does this demonstration show?",
        options: [
          "Ice conducts thermal energy upward faster than boiling water can absorb it",
          "Water is an excellent metallic conductor, but glass blocks all infrared waves",
          "Water is a poor conductor, and warm less dense water rises rather than sinking by convection",
          "Convection currents only move downward through liquids whenever heated from above",
        ],
        answerIndex: 2,
        explanation:
          "Heating from above creates warm, **less dense** water that stays at the top rather than sinking by convection, and because liquid water is a **poor thermal conductor**, very little energy conducts downward to melt the ice. Thinking convection pushes warm water downward reverses the density rule.",
        hints: [
          "When water at the TOP of the tube is heated, does that warm less dense water sink or stay at the top?",
          "If heat still barely reaches the bottom ice cube, is water a good or poor conductor?",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "A **60 kg** mountain rescue drone climbs straight upward, gaining **18 kJ** in its gravitational potential store (take {{g = 10 \"N/kg\"}}). What vertical height did it climb?",
        options: ["3.0 m", "30 m", "300 m", "10.8 m"],
        answerIndex: 1,
        explanation:
          "Convert {{18 \"kJ\" = 18 000 \"J\"}}. Rearranging {{E_p = m * g * h}} gives {{h = 18 000 / (60 * 10) = 18 000 / 600 = 30 \"m\"}}. Choosing 300 m forgets to multiply 60 kg by {{g = 10}}, while 3.0 m drops a zero when converting kilojoules to joules.",
        hints: [
          "Convert 18 kJ into joules first (18 000 J).",
          "Rearrange {{E_p = m * g * h}} to {{h = E_p / (m * g)}} with {{m * g = 600 \"N\"}}.",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "A **4.0 kg** bowling ball rolls steadily along a lane at **5.0 m/s**. Using {{E_k = 1/2 m v^2}}, what is its kinetic energy?",
        options: ["10 J", "20 J", "100 J", "50 J"],
        answerIndex: 3,
        explanation:
          "Substitute directly into {{E_k = 1/2 * m * v^2}}: {{0.5 * 4.0 * 5.0^2 = 2.0 * 25 = 50 \"J\"}}. Choosing 10 J forgets to square the speed ({{0.5 * 4 * 5}}), while 100 J forgets to multiply by {{1/2}}.",
        hints: [
          "Square the speed first: {{5.0^2 = 25}}.",
          "Multiply {{1/2 * 4.0 * 25}}.",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "Why is **biomass** classed as renewable and approximately carbon-neutral when forests or energy crops are managed sustainably?",
        options: [
          "Replanted crops absorb {{CO_2}} as they grow, offsetting the {{CO_2}} released when burned",
          "Burning wood pellets releases zero carbon dioxide gas into the surrounding atmosphere",
          "Biomass forms deep underground over millions of years in the same way as coal and oil",
          "Biomass power stations split atomic nuclei inside plant cells instead of burning fuel",
        ],
        answerIndex: 0,
        explanation:
          "Burning biomass does release {{CO_2}}, but if replacement crops are **replanted**, they absorb roughly the same amount of {{CO_2}} while growing, keeping the cycle renewable and approximately carbon-neutral. Claiming biomass emits zero {{CO_2}} when burned is a common misconception.",
        hints: [
          "Does burning wood or plant waste release carbon dioxide?",
          "How do newly replanted trees and crops balance that released carbon dioxide?",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "Why is Singapore's 60 MW floating solar farm on **Tengeh Reservoir** far more viable for Singapore than large onshore wind or geothermal plants?",
        options: [
          "Floating solar panels generate full power all night using reservoir waves",
          "Reservoir water converts sunlight into a non-renewable fossil fuel store",
          "Singapore has abundant sunlight but lacks spare land, strong steady winds, and volcanic heat",
          "Freshwater cooling raises solar photovoltaic panel efficiency above 100%",
        ],
        answerIndex: 2,
        explanation:
          "Sunny tropical Singapore suits solar PV, and placing panels on reservoirs avoids scarce land use while water keeps panels cooler; by contrast, Singapore lacks volcanic geology (geothermal) and open land with strong steady winds. Solar panels still cannot generate at night or exceed 100% efficiency.",
        hints: [
          "Think about Singapore's geography: sunshine, land area, wind speed, and volcanic activity.",
          "Eliminate any option that breaks conservation of energy or claims solar works at night.",
        ],
      },
      {
        id: "energy-and-efficiency-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "work-power-resources",
        question: "An escalator motor draws **5.0 kW** of electrical power and runs at **80% efficiency** for **2.0 minutes**. How much **useful mechanical work** does the escalator do during those 2.0 minutes?",
        options: ["600 kJ", "480 kJ", "8.0 kJ", "120 kJ"],
        answerIndex: 1,
        explanation:
          "Useful power = {{0.80 * 5000 \"W\" = 4000 \"W\"}}. Convert time: {{2.0 \"min\" = 120 \"s\"}}. Useful work = {{4000 * 120 = 480 000 \"J\" = 480 \"kJ\"}}. Choosing 600 kJ forgets the 80% efficiency, 120 kJ finds the wasted energy instead, and 8.0 kJ forgets to convert minutes to seconds.",
        hints: [
          "Step 1: find useful power in watts (80% of 5000 W).",
          "Step 2: convert 2.0 minutes to seconds (120 s).",
          "Step 3: multiply useful power by time in seconds, then divide by 1000 for kJ.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER 6: Synoptic Stretch & Experimental Physics (20 MCQs)
  // =========================================================================
  {
    id: "energy-and-efficiency-m6",
    title: "MCQ Paper 6 — Synoptic Stretch & Experimental Physics",
    questions: [
      {
        id: "energy-and-efficiency-m6-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "In a hydroelectric power station, water stored high behind a dam flows down steel pipes to spin a turbine coupled to an electrical generator. Which sequence tracks the main **stores and final output pathway**?",
        options: [
          "Gravitational potential store → kinetic store → electrical working pathway",
          "Elastic potential store → chemical store → heating pathway",
          "Nuclear store → magnetic store → mechanical working pathway",
          "Chemical store → thermal store → infrared radiation pathway",
        ],
        answerIndex: 0,
        explanation:
          "Elevated water behind a dam holds a **gravitational potential store**, accelerates into a **kinetic store** spinning the turbine, and transfers energy to the national grid via the **electrical working pathway**. Listing chemical or nuclear stores confuses hydroelectric dams with fossil-fuel or nuclear power stations.",
        hints: [
          "Which energy store holds energy in water trapped high behind a dam?",
          "Which transfer pathway carries energy out of a spinning generator along grid cables?",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "Two identical steel balls are released from rest at the top of two ramps of identical vertical height: Ramp 1 is smooth and nearly frictionless, while Ramp 2 is lined with rough sandpaper. How do their energies compare at the bottom?",
        options: [
          "The ball on Ramp 2 loses more GPE because sandpaper pulls downward with extra gravity",
          "Both reach the bottom with identical kinetic energy because mass and height are equal",
          "Both lose the same GPE, but the Ramp 2 ball has less kinetic energy due to thermal dissipation",
          "The ball on Ramp 1 creates extra energy because it reaches a higher final speed",
        ],
        answerIndex: 2,
        explanation:
          "Since mass and vertical height are equal, both balls lose the exact same GPE ({{m * g * h}}). However, greater friction on sandpaper dissipates more energy to the **thermal store**, leaving **less kinetic energy** on Ramp 2. Assuming identical kinetic energies ignores frictional dissipation.",
        hints: [
          "Does ramp roughness change the starting GPE ({{E_p = m * g * h}})?",
          "Where does extra mechanical work against sandpaper friction end up?",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stores-transfers-conservation",
        question: "A **50 kg** skier starts from rest at the top of a slope **20 m** high (take {{g = 10 \"N/kg\"}}). During the descent, **2800 J** dissipates into the thermal store of the snow and air. What is the skier's **kinetic energy** at the bottom?",
        options: ["10 000 J", "7200 J", "12 800 J", "2800 J"],
        answerIndex: 1,
        explanation:
          "Starting GPE = {{m * g * h = 50 * 10 * 20 = 10 000 \"J\"}}. By conservation of energy, {{E_k = 10 000 - 2800 = 7200 \"J\"}}. Choosing 10 000 J ignores frictional losses completely, while 12 800 J mistakenly adds the dissipated energy to GPE instead of subtracting.",
        hints: [
          "Step 1: calculate the starting gravitational potential energy with {{E_p = m * g * h}}.",
          "Step 2: subtract the 2800 J dissipated thermally to find the remaining kinetic energy.",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stores-transfers-conservation",
        question: "When a lithium battery powers a loud buzzer in a circuit, which **transfer pathways** move energy from the battery to the buzzer and then out from the buzzer into the room?",
        options: [
          "Mechanical working to the buzzer, then nuclear fission into the room",
          "Thermal conduction through the wires, then magnetic attraction into the room",
          "Infrared radiation through the wires, then elastic potential storage in the room",
          "Electrical working to the buzzer, then radiation (sound waves) and heating into the room",
        ],
        answerIndex: 3,
        explanation:
          "Electric current transfers energy from the battery's chemical store to the buzzer by **electrical working**, and the buzzer transfers energy into the room via **radiation (sound waves)** plus unwanted **heating**. Calling sound or electricity an energy store is a classic misconception.",
        hints: [
          "Which pathway moves energy through electric wires in a circuit?",
          "Which pathways carry sound and unwanted warmth out from the buzzer into the room?",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stores-transfers-conservation",
        question: "A **2.0 kg** steel sphere rolls across a horizontal bench with **36 J** in its kinetic store. Using {{E_k = 1/2 m v^2}}, what is the sphere's speed?",
        options: ["18 m/s", "36 m/s", "6.0 m/s", "3.0 m/s"],
        answerIndex: 2,
        explanation:
          "Substitute into {{E_k = 1/2 * m * v^2}}: {{36 = 0.5 * 2.0 * v^2 = v^2}}. Taking the square root gives {{v = sqrt(36) = 6.0 \"m/s\"}}. Choosing 36 m/s forgets the crucial square-root step, while 18 m/s divides by 2 without taking the square root.",
        hints: [
          "Substitute {{m = 2.0}} and {{E_k = 36}} into {{E_k = 1/2 * m * v^2}} to find {{v^2}}.",
          "Remember to take the square root of {{v^2}} to find speed {{v}}.",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "Why can an electric room heater achieve nearly 100% efficiency, whereas an old filament light bulb that also gets very hot is only about 10% efficient?",
        options: [
          "Thermal energy is the intended useful output of a heater, but it is wasted output for a bulb",
          "Room heaters use special superconductors that completely eliminate electrical resistance",
          "Filament bulbs break conservation of energy by destroying 90% of their electrical input",
          "Electric heaters always have smaller wattage ratings than bulbs so they transfer fewer joules",
        ],
        answerIndex: 0,
        explanation:
          "Whether an output counts as **useful** or **wasted** depends on the device's purpose: thermal energy is useful for a room heater, whereas for a light bulb only visible light is useful and thermal dissipation is wasted. Neither device ever destroys energy.",
        hints: [
          "Ask what job a room heater is designed to do versus what job a light bulb is designed to do.",
          "Is thermal output useful or wasted in each appliance?",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sankey-efficiency",
        question: "A pumped-storage hydroelectric plant uses an electric pump (**80% efficient**) to push water uphill, and later runs that water back down through a turbine-generator (**75% efficient**). What is the **overall round-trip efficiency** of the storage cycle?",
        options: ["77.5%", "5%", "155%", "60%"],
        answerIndex: 3,
        explanation:
          "Multiply the efficiencies in series as decimals: {{0.80 * 0.75 = 0.60 = 60%}}. Averaging (77.5%), subtracting (5%), or adding (155%, impossibly >100%) are common traps — 75% of 80 J is 60 J.",
        hints: [
          "Trace 100 J of surplus electricity: how much GPE is stored after the 80% efficient pump?",
          "Now take 75% of THAT stored GPE to find how many joules return from the generator.",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sankey-efficiency",
        question: "Upgrading a factory pump raises its efficiency from **25% to 50%** while still delivering the exact same **200 J of useful work** per cycle. How much **less total input energy** does the upgraded pump need per cycle?",
        options: [
          "200 J less input energy",
          "400 J less input energy",
          "100 J less input energy",
          "800 J less input energy",
        ],
        answerIndex: 1,
        explanation:
          "At 25% efficiency, total input = {{200 / 0.25 = 800 \"J\"}}. At 50% efficiency, total input = {{200 / 0.50 = 400 \"J\"}}. Energy saved per cycle = {{800 - 400 = 400 \"J\"}}. Choosing 800 J gives the old input rather than the saving, while 200 J simply repeats the useful work rather than finding the saving.",
        hints: [
          "Calculate the old total input using {{200 / 0.25}} and the new total input using {{200 / 0.50}}.",
          "Subtract the new input from the old input to find the energy saved.",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sankey-efficiency",
        question: "Engineers line the steel outer wall of an aluminium-melting furnace with thick ceramic-wool insulation. How does this insulation improve the furnace's efficiency?",
        options: [
          "It stops electrical working from entering the heating coils inside the furnace",
          "It lowers the melting point of aluminium so far less thermal energy is needed",
          "It slows unwanted thermal dissipation outside, so a larger fraction heats the metal",
          "It converts wasted sound waves directly back into chemical fuel inside the chamber",
        ],
        answerIndex: 2,
        explanation:
          "Thermal insulation shrinks the downward wasted-heating arrow by slowing thermal energy escaping to the surroundings, so a larger proportion of total input energy heats the aluminium usefully. Insulation cannot change a metal's physical melting point.",
        hints: [
          "Which unwanted energy transfer is largest around a red-hot industrial furnace?",
          "What happens to efficiency when less energy escapes into the surrounding air?",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sankey-efficiency",
        question: "On a scale Sankey diagram, the total input arrow is **5.0 cm** wide and represents **2.5 kW**. If the appliance is **36% efficient**, how wide must the **downward wasted arrow** be drawn?",
        options: ["3.2 cm", "1.8 cm", "0.90 cm", "4.1 cm"],
        answerIndex: 0,
        explanation:
          "If 36% is useful, then {{100% - 36% = 64%}} (0.64) is wasted. Wasted arrow width = {{0.64 * 5.0 = 3.2 \"cm\"}}. Choosing 1.8 cm ({{0.36 * 5.0}}) gives the width of the horizontal **useful** arrow instead of the downward wasted arrow requested.",
        hints: [
          "Read carefully: the question asks for the WASTED arrow width, not the useful arrow width.",
          "Find the wasted percentage (100% − 36% = 64%) and multiply 0.64 by 5.0 cm.",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "In a conduction experiment, wax-stuck drawing pins drop off four identical rods heated equally at one end after: **Rod P = 18 s**, **Rod Q = 64 s**, **Rod R = 31 s**, and **Rod S = 140 s**. Which conclusion is valid?",
        options: [
          "Rod S is the best thermal conductor because it held its drawing pin the longest",
          "Rod P contains the fewest delocalised electrons of all four materials tested",
          "All four rods conducted at identical rates because their lengths were kept equal",
          "Rod P is the best thermal conductor and Rod S is the poorest thermal conductor",
        ],
        answerIndex: 3,
        explanation:
          "A **shorter drop time** means thermal energy conducted along the rod faster to melt the wax, so **Rod P (18 s)** is the best conductor and **Rod S (140 s)** is the poorest. Treating the largest number (140 s) as 'fastest' is a very common data-reading trap.",
        hints: [
          "If a material conducts thermal energy rapidly, will the wax melt in a short time or a long time?",
          "Match the shortest time to the best conductor and the longest time to the poorest conductor.",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "Satellites orbiting Earth in the vacuum of space are wrapped in **shiny metallic foil**, while their waste-heat radiator fins are painted **dull black**. Why are both surface finishes used on the same spacecraft?",
        options: [
          "Shiny foil stops space convection currents, while dull black fins conduct heat into vacuum",
          "Shiny foil reflects fierce solar infrared radiation, while dull black fins emit internal IR fast",
          "Dull black fins reflect intense solar radiation, while shiny foil emits internal heat rapidly",
          "Both surface coatings prevent vacuum particles from colliding with the aluminium hull",
        ],
        answerIndex: 1,
        explanation:
          "In the vacuum of space, thermal exchange occurs strictly by **infrared radiation**: **shiny foil** reflects intense solar IR away from instruments, while **dull black** panels are the best emitters to radiate excess electronic heat away. Mentioning conduction or convection into a vacuum is physically impossible.",
        hints: [
          "Which thermal transfer mechanism is the ONLY one that operates in the vacuum of space?",
          "Match shiny foil (reflects incoming IR) and dull black (best emitter of excess internal IR).",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "thermal-transfer",
        question: "Even a well-made vacuum flask with silvered walls and a plastic lid eventually lets hot soup cool to room temperature after 48 hours. Why does thermal energy still escape slowly?",
        options: [
          "Small conduction occurs through the stopper and glass neck, and silvering cannot reflect 100% of IR",
          "The vacuum layer gradually creates cold particles that flow inward into the soup",
          "Soup molecules steadily lose mass over 48 hours until the remaining liquid freezes",
          "Strong convection currents slowly form inside the particle-free vacuum gap overnight",
        ],
        answerIndex: 0,
        explanation:
          "No real insulator is 100% perfect: slight **conduction** still passes through the plastic stopper and joined glass neck, and silvered surfaces still emit/transmit a tiny fraction of **infrared radiation**. Convection cannot happen inside a vacuum at any time.",
        hints: [
          "Insulation REDUCES the rate of thermal transfer rather than making it absolute zero.",
          "Think about the solid parts connecting the inside to the outside, plus imperfect reflection.",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "thermal-transfer",
        question: "A student tests how surface finish affects cooling by filling a dull black can with **200 cm³** of water at **90 °C** and a shiny silver can with **100 cm³** of water at **80 °C**. Why is this investigation **invalid**?",
        options: [
          "Infrared radiation cannot be investigated with thermometers outside a vacuum chamber",
          "Shiny silver cans must always start hotter than black cans to make a cooling test fair",
          "Water volume and starting temperature were both altered, so control variables were not kept constant",
          "Hot water cools purely by conduction through the table, so surface colour has no measurable effect",
        ],
        answerIndex: 2,
        explanation:
          "For a fair test, only the **independent variable** (surface finish) may vary; altering both water volume and starting temperature introduces confounding variables that invalidate any comparison. Keeping volume, starting temperature, and room conditions identical is essential.",
        hints: [
          "In a valid fair test, how many variables are you allowed to change deliberately?",
          "Check what else differed between the black can and the silver can besides surface finish.",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "thermal-transfer",
        question: "An uninsulated tropical home gains **4000 W** of thermal power through its roof and windows at midday. Upgrading to double glazing and reflective roof insulation cuts this heat gain by **60%**. How much **thermal energy in megajoules (MJ)** is prevented from entering over **5.0 hours (18 000 s)**?",
        options: ["28.8 MJ", "72.0 MJ", "12.0 MJ", "43.2 MJ"],
        answerIndex: 3,
        explanation:
          "Thermal power prevented = {{0.60 * 4000 \"W\" = 2400 \"W\"}}. Energy prevented = {{2400 * 18 000 = 43 200 000 \"J\" = 43.2 \"MJ\"}}. Choosing 28.8 MJ calculates the remaining heat gain ({{1600 * 18 000}}) instead of the energy prevented, while 72.0 MJ uses the full uninsulated 4000 W.",
        hints: [
          "Step 1: calculate 60% of 4000 W to find the thermal power prevented each second.",
          "Step 2: multiply watts prevented by 18 000 s to get joules.",
          "Step 3: divide joules by 1 000 000 to convert to megajoules (MJ).",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "A librarian lifts a **12 N** dictionary vertically upward by **75 cm** onto an upper shelf. How much mechanical work is done?",
        options: ["900 J", "9.0 J", "16 J", "0.16 J"],
        answerIndex: 1,
        explanation:
          "Convert centimetres to metres first: {{75 \"cm\" = 0.75 \"m\"}}. Then {{W = F * d = 12 * 0.75 = 9.0 \"J\"}}. Choosing 900 J is the classic exam trap of substituting centimetres straight into {{W = F * d}} without dividing by 100.",
        hints: [
          "Check the units of distance: convert 75 cm into metres (÷ 100).",
          "Multiply 12 N by 0.75 m using {{W = F * d}}.",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "work-power-resources",
        question: "Truck Y has **twice the mass** of Van X and travels at **twice the speed** of Van X. Using {{E_k = 1/2 m v^2}}, how many times greater is Truck Y's kinetic energy than Van X's?",
        options: [
          "8 times greater",
          "4 times greater",
          "2 times greater",
          "16 times greater",
        ],
        answerIndex: 0,
        explanation:
          "Replacing {{m}} with {{2m}} doubles kinetic energy, and replacing {{v}} with {{2v}} multiplies {{v^2}} by {{2^2 = 4}}. Combined, {{2 * 4 = 8}} times greater. Choosing 4 times overlooks the doubled mass, while 16 times mistakenly squares the mass as well as the speed.",
        hints: [
          "Find the factor from doubling mass ({{2m}}) and the factor from doubling speed ({{(2v)^2}}).",
          "Multiply those two scaling factors together.",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "A coastal country considers building a fission reactor to cut carbon emissions without weather intermittency. Which two major drawbacks must engineers manage when selecting **nuclear** electricity generation?",
        options: [
          "Large carbon dioxide emissions and severe acid rain during everyday reactor operation",
          "Complete inability to supply electricity at night or during calm, overcast winter weeks",
          "Flooding vast mountain valleys and disrupting river ecosystems behind concrete dams",
          "Hazardous radioactive waste disposal and very high long-term decommissioning costs",
        ],
        answerIndex: 3,
        explanation:
          "Although nuclear plants provide reliable 24/7 zero-{{CO_2}} electricity, their major drawbacks are **radioactive waste** requiring safe storage and **high decommissioning costs**. Claiming nuclear emits {{CO_2}} or depends on weather confuses it with fossil fuels or solar/wind.",
        hints: [
          "Nuclear fission does not burn carbon and runs reliably day and night.",
          "Think about what remains inside spent uranium fuel rods and the cost of dismantling old reactors.",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "work-power-resources",
        question: "How does **pumped hydroelectric storage** help an electricity grid that relies heavily on solar and wind farms?",
        options: [
          "It burns stored rainwater as chemical fuel whenever solar panels stop generating",
          "Surplus electricity pumps water uphill into a high reservoir, then runs it back through turbines at peak demand",
          "It converts spare wind energy directly into nuclear fuel rods kept beneath the dam",
          "It cools overheated transmission cables so wind turbine efficiency rises above 100%",
        ],
        answerIndex: 1,
        explanation:
          "Pumped storage acts like a giant rechargeable battery: spare renewable electricity pumps water uphill (storing **GPE**), and during calm nights or peak demand water flows back downhill through turbines within seconds. Water cannot burn as fuel or push efficiency over 100%.",
        hints: [
          "Which energy store increases when water is pumped up to a high mountain reservoir?",
          "How is that stored energy rapidly converted back into electricity when evening demand surges?",
        ],
      },
      {
        id: "energy-and-efficiency-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "work-power-resources",
        question: "A tugboat pulls a barge steadily across **0.40 km** of calm water using a constant tow-rope force of **1500 N**. If the journey takes **2.0 minutes**, what is the tugboat's mechanical power output?",
        options: ["300 kW", "600 kW", "5.0 kW", "5.0 W"],
        answerIndex: 2,
        explanation:
          "Convert both units to SI first: {{d = 0.40 \"km\" = 400 \"m\"}} and {{t = 2.0 \"min\" = 120 \"s\"}}. Work done = {{1500 * 400 = 600 000 \"J\"}}. Power = {{600 000 / 120 = 5000 \"W\" = 5.0 \"kW\"}}. Choosing 300 kW forgets to convert minutes to seconds, while 5.0 W forgets to convert kilometres to metres.",
        hints: [
          "Convert 0.40 km into metres (400 m) and 2.0 minutes into seconds (120 s).",
          "Step 1: calculate work done with {{W = F * d}}.",
          "Step 2: divide work done by 120 s to get watts, then divide by 1000 for kilowatts (kW).",
        ],
      },
    ],
  },
];
