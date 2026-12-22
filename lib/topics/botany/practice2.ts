import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Leaf Structure, Photosynthesis & Limiting Factors (10 Qs)
  // =========================================================================
  {
    id: "botany-p3",
    title: "Written Paper 3 — Leaf Structure, Photosynthesis & Limiting Factors",
    questions: [
      {
        id: "botany-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "leaf-structure-cells",
        question:
          "Explain how the waxy cuticle, upper epidermis, and palisade mesophyll work together near the top of a leaf to maximise photosynthesis while conserving water. [3 marks]",
        marks: 3,
        hints: [
          "Describe the role of the waterproof waxy cuticle first.",
          "Explain why upper epidermal cells have no chloroplasts and how palisade cells below are specialised.",
        ],
        modelAnswer:
          "The thin waxy cuticle is waterproof, reducing water loss by evaporation while letting sunlight pass straight through. Beneath it, the upper epidermis consists of flat, transparent cells with no chloroplasts so light reaches deeper tissues unhindered. Directly underneath, tightly packed vertical palisade mesophyll columns full of chloroplasts absorb maximum light energy for photosynthesis.",
        markScheme: [
          {
            point: "Waxy cuticle is waterproof to reduce evaporation while letting light pass through",
            keywords: ["waterproof", "evaporation", "water loss"],
          },
          {
            point: "Upper epidermis is transparent / contains no chloroplasts so sunlight reaches lower layers",
            keywords: ["transparent", "no chloroplasts", "pass through", "clear"],
          },
          {
            point: "Palisade mesophyll cells are tightly packed tall columns full of chloroplasts to absorb maximum sunlight",
            keywords: ["chloroplasts", "packed", "column", "absorb"],
          },
        ],
        commonError:
          "Claiming the upper epidermis contains chloroplasts for photosynthesis or forgetting that the waxy cuticle must remain transparent to light.",
      },
      {
        id: "botany-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "leaf-structure-cells",
        question:
          "Describe how the spongy mesophyll layer and the overall broad, thin shape of a leaf are adapted for rapid gas exchange and light absorption. [3 marks]",
        marks: 3,
        hints: [
          "Link 'broad' to surface area for light and 'thin' to diffusion distance.",
          "Describe the arrangement of cells and spaces inside the spongy mesophyll.",
        ],
        modelAnswer:
          "A broad leaf blade creates a large surface area to trap maximum sunlight. Being very thin keeps the diffusion distance short so gases rapidly reach every cell inside. Inside the spongy mesophyll, loosely arranged rounded cells leave large air spaces that allow carbon dioxide to diffuse quickly to photosynthesising cells and oxygen or water vapour to diffuse out.",
        markScheme: [
          {
            point: "Broad shape provides a large surface area to absorb maximum sunlight",
            keywords: ["surface area", "sunlight", "trap"],
          },
          {
            point: "Thin leaf gives a short diffusion distance for gases",
            keywords: ["short diffusion", "diffusion distance", "short distance"],
          },
          {
            point: "Spongy mesophyll is loosely packed with large air spaces for rapid CO₂ and O₂ diffusion",
            keywords: ["air spaces", "loosely", "diffuse"],
          },
        ],
        commonError:
          "Confusing the spongy mesophyll (loosely packed with air spaces) with the tightly packed palisade mesophyll, or stating 'thin' without mentioning short diffusion distance.",
      },
      {
        id: "botany-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "leaf-structure-cells",
        question:
          "Explain how a pair of guard cells opens a stoma on a well-watered sunny morning and closes it during a hot, dry afternoon. [4 marks]",
        marks: 4,
        hints: [
          "Describe what happens to water movement and cell turgidity in guard cells when plenty of water is present.",
          "Mention their unevenly thickened inner cell walls when explaining why they curve apart.",
          "Now trace the reverse change (water loss and flaccidity) during hot dry conditions.",
        ],
        modelAnswer:
          "On a well-watered morning, water enters the guard cells by osmosis so they swell and become turgid. Because their inner cell walls bordering the pore are thicker than their outer walls, the swollen pair curves apart, opening the stoma to admit carbon dioxide. During a hot dry afternoon, water leaves the guard cells so they turn flaccid and limp. They straighten back together, closing the pore to conserve water and reduce transpiration.",
        markScheme: [
          {
            point: "Water enters guard cells (by osmosis) so they become turgid / swollen",
            keywords: ["turgid", "swollen", "swell", "osmosis"],
          },
          {
            point: "Unevenly thickened inner walls make turgid guard cells bow/curve apart to open the stoma",
            keywords: ["thicker", "uneven", "curve", "bow"],
          },
          {
            point: "In dry heat, guard cells lose water and become flaccid / limp",
            keywords: ["flaccid", "limp", "lose water", "water leaves"],
          },
          {
            point: "Flaccid guard cells straighten to close the pore and conserve water / reduce transpiration",
            keywords: ["conserve", "reduce transpiration", "straighten", "water loss"],
          },
        ],
        commonError:
          "Reversing the terms turgid and flaccid, or writing that stomata open when guard cells shrink and pull back.",
      },
      {
        id: "botany-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "leaf-structure-cells",
        question:
          "A Tanglin student peels nail varnish from both sides of a hibiscus leaf and inspects three random microscope fields of view, each of area 0.25 mm². On the lower epidermis they count 34, 38, and 36 stomata; on the upper epidermis they count 2, 1, and 3 stomata. Calculate the mean stomatal density on the lower epidermis (in stomata per mm²) and explain why the lower surface has far more stomata. [4 marks]",
        marks: 4,
        hints: [
          "First find the mean lower count: (34 + 38 + 36) ÷ 3.",
          "Divide the mean count by 0.25 mm² (dividing by 0.25 is multiplying by 4).",
          "Compare the temperature and sunlight exposure on the underside versus the top surface of a leaf.",
        ],
        modelAnswer:
          "Mean lower count = (34 + 38 + 36) ÷ 3 = 108 ÷ 3 = 36 stomata per 0.25 mm². Stomatal density = 36 ÷ 0.25 = 144 stomata per mm². Most stomata sit on the underside because it is cooler and shaded from direct sunlight. Positioning pores underneath allows carbon dioxide to diffuse in while limiting excessive evaporation and transpiration water loss.",
        markScheme: [
          {
            point: "Correct mean count on lower epidermis = 36 stomata per 0.25 mm²",
            keywords: ["36"],
          },
          {
            point: "Correct stomatal density = 36 ÷ 0.25 = 144 stomata/mm²",
            keywords: ["144"],
          },
          {
            point: "The lower surface is cooler and shaded away from direct sunlight",
            keywords: ["shaded", "cooler", "direct sun", "shade"],
          },
          {
            point: "Having most stomata underneath limits excess water loss by evaporation / transpiration while letting CO₂ enter",
            keywords: ["water loss", "evaporation", "transpiration", "conserve"],
          },
        ],
        commonError:
          "Multiplying 36 × 0.25 = 9 instead of dividing 36 ÷ 0.25 = 144, or failing to link the shaded underside to reduced water loss.",
      },
      {
        id: "botany-p3-q05",
        kind: "written",
        difficulty: "warmup",
        guideRef: "photosynthesis-starch",
        question:
          "Write the balanced symbol equation for photosynthesis, state the two conditions required above and below the reaction arrow, and explain why plants convert glucose into starch for storage inside leaf cells. [3 marks]",
        marks: 3,
        hints: [
          "Check that your balanced equation has 6 carbon, 12 hydrogen, and 18 oxygen atoms on both sides.",
          "Think about solubility and osmosis when comparing glucose with starch.",
        ],
        modelAnswer:
          "The balanced equation is 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, with light energy and chlorophyll written above and below the arrow. Plants join soluble glucose molecules into insoluble starch for storage because insoluble starch does not affect osmosis or water balance inside leaf cells, preventing excess water from being drawn in.",
        markScheme: [
          {
            point: "Balanced symbol equation: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
            keywords: ["6co₂", "6co2", "c₆h₁₂o₆", "c6h12o6"],
          },
          {
            point: "Requires light (energy) and chlorophyll",
            keywords: ["chlorophyll", "light"],
          },
          {
            point: "Starch is insoluble so storing it does not affect osmosis / water potential in cells",
            keywords: ["insoluble", "osmosis", "water balance", "water potential"],
          },
        ],
        commonError:
          "Writing an unbalanced formula like CO₂ + H₂O → C₆H₁₂O₆ + O₂, listing energy as a chemical product, or forgetting to mention insolubility and osmosis.",
      },
      {
        id: "botany-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "photosynthesis-starch",
        question:
          "Besides storing glucose as insoluble starch, describe four other ways a flowering plant uses the glucose made during photosynthesis, naming any soil mineral ion required. [4 marks]",
        marks: 4,
        hints: [
          "First remember the life process that releases energy from glucose 24 hours a day.",
          "Next recall the polymer in cell walls, the energy-dense reserve stored in seeds, and what nitrogen-rich molecules build proteins.",
        ],
        modelAnswer:
          "First, plant cells break down glucose continuously in aerobic respiration to release energy. Second, plants link glucose into tough cellulose fibres to construct cell walls. Third, glucose is converted into lipids and oils stored as energy reserves inside seeds. Fourth, plants combine glucose with dissolved nitrate ions absorbed from soil to synthesise amino acids for building proteins.",
        markScheme: [
          {
            point: "Used in aerobic respiration (24 hours a day) to release energy",
            keywords: ["respiration", "respire"],
          },
          {
            point: "Used to make cellulose for strong plant cell walls",
            keywords: ["cellulose", "cell wall"],
          },
          {
            point: "Converted into lipids / fats / oils stored in seeds",
            keywords: ["lipid", "oil", "fats"],
          },
          {
            point: "Combined with nitrate ions from soil to make amino acids and proteins",
            keywords: ["nitrate", "amino acid", "protein"],
          },
        ],
        commonError:
          "Forgetting that plants use glucose in respiration continuously, or mentioning proteins without naming nitrate ions from the soil.",
      },
      {
        id: "botany-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "photosynthesis-starch",
        question:
          "Plan a valid laboratory investigation using a potted plant to prove that carbon dioxide is essential for starch production during photosynthesis. Include the preparation step, the chemical used, a suitable control, and the expected iodine results. [4 marks]",
        marks: 4,
        hints: [
          "What must you do for 24–48 hours BEFORE starting any photosynthesis starch experiment?",
          "Name the alkali that absorbs CO₂ inside a sealed flask, and design a matching control leaf that DOES get CO₂.",
          "State both iodine colour outcomes clearly at the end.",
        ],
        modelAnswer:
          "First destarch the potted plant in a dark cupboard for 24–48 hours so respiration uses up all existing starch. Seal one attached leaf inside a clear flask containing potassium hydroxide (or soda lime) to absorb carbon dioxide, and seal a second control leaf on the same plant in an identical clear flask with normal air (or water). Place the plant in bright sunlight for several hours, then test both leaves for starch using boiling water, a flame-free hot ethanol water bath, warm-water rinsing, and iodine. The CO₂-free leaf stays orange-brown showing no starch, while the control leaf turns blue-black.",
        markScheme: [
          {
            point: "Destarch the plant in darkness for 24–48 hours beforehand so existing starch is used up",
            keywords: ["destarch", "dark", "48", "24"],
          },
          {
            point: "Seal one leaf in a transparent flask/bag with potassium hydroxide or soda lime to absorb CO₂",
            keywords: ["potassium hydroxide", "soda lime", "absorb"],
          },
          {
            point: "Include a matching control leaf in a transparent flask with normal air / CO₂ in sunlight, then test both for starch",
            keywords: ["control", "normal air", "sunlight", "ethanol"],
          },
          {
            point: "CO₂-free leaf remains orange-brown (no starch) while the control leaf turns blue-black",
            keywords: ["orange-brown", "orange brown", "blue-black", "blue black"],
          },
        ],
        commonError:
          "Forgetting to destarch the plant in darkness beforehand or confusing potassium hydroxide (absorbs CO₂) with sodium hydrogencarbonate (releases CO₂).",
      },
      {
        id: "botany-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "photosynthesis-starch",
        question:
          "A student investigates how light intensity affects the rate of photosynthesis in *Cabomba* pondweed. State TWO variables they must control and HOW to control each one. At 15 cm from the lamp, the student records 52, 56, 21, and 54 bubbles in four 2-minute trials; calculate the valid mean rate in bubbles per minute, and suggest one way to measure oxygen output more accurately than counting bubbles. [5 marks]",
        marks: 5,
        hints: [
          "Think of the other two main limiting factors besides light: CO₂ concentration and temperature.",
          "Discard the clear anomaly (21) before averaging the 2-minute counts, then remember to divide by 2 minutes!",
          "Which laboratory apparatus measures exact gas volume instead of relying on variable bubble sizes?",
        ],
        modelAnswer:
          "Control carbon dioxide concentration by adding excess sodium hydrogencarbonate solution to the water, and control temperature by using a cool LED lamp or placing a clear glass water heat-shield between lamp and beaker. In the data, 21 is an anomalous repeat and must be excluded. The valid 2-minute mean is (52 + 56 + 54) ÷ 3 = 162 ÷ 3 = 54 bubbles, giving a rate of 54 ÷ 2 = 27 bubbles per minute. To measure output more accurately, collect the oxygen gas in a graduated gas syringe so exact volume is recorded regardless of bubble size.",
        markScheme: [
          {
            point: "Control CO₂ concentration by adding excess sodium hydrogencarbonate solution",
            keywords: ["hydrogencarbonate", "bicarbonate", "sodium hydrogen carbonate"],
          },
          {
            point: "Control temperature using an LED lamp or clear glass tank of water as a heat-shield",
            keywords: ["led", "heat-shield", "heat shield", "tank of water", "water bath"],
          },
          {
            point: "Identify and exclude the anomalous repeat (21 bubbles)",
            keywords: ["anomal", "exclude", "discard", "ignore"],
          },
          {
            point: "Correct rate calculation: (52 + 56 + 54) ÷ 3 = 54 in 2 min → 27 bubbles/min",
            keywords: ["27"],
          },
          {
            point: "Collect oxygen in a gas syringe to measure exact gas volume rather than uneven bubbles",
            keywords: ["gas syringe", "syringe", "volume"],
          },
        ],
        commonError:
          "Including the anomaly (21) in the mean, stopping at 54 bubbles per 2 minutes instead of dividing by 2 to get 27 bubbles/min, or naming controlled variables without explaining HOW to keep them constant.",
      },
      {
        id: "botany-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "photosynthesis-starch",
        question:
          "Explain the complete shape of a graph showing how the rate of photosynthesis changes as temperature rises from 10 °C to 55 °C when light and carbon dioxide are in excess. [4 marks]",
        marks: 4,
        hints: [
          "Split the temperature curve into three regions: rising slope (10–35 °C), peak, and sharp crash (above ~40–45 °C).",
          "Use kinetic energy and collisions for the rising section.",
          "Use the exact biological word for permanent active-site shape change above 45 °C — never write 'killed'!",
        ],
        modelAnswer:
          "From 10 °C up to around 35 °C, the rate rises steadily because reactant and enzyme molecules gain kinetic energy and collide more frequently. The rate peaks at the optimum temperature (roughly 30–37 °C) where enzyme activity is fastest. Above about 40–45 °C, the rate plunges sharply to zero because the enzymes controlling photosynthesis denature. Excess thermal energy breaks bonds holding the protein structure, permanently changing the shape of the active site so substrates can no longer fit.",
        markScheme: [
          {
            point: "Rate rises from 10 °C to ~35 °C as particles gain kinetic energy and collide more often",
            keywords: ["kinetic energy", "collide", "collision"],
          },
          {
            point: "Rate peaks at an optimum temperature (~30–37 °C)",
            keywords: ["optimum", "peak"],
          },
          {
            point: "Above ~40–45 °C rate drops rapidly to zero because enzymes denature",
            keywords: ["denature", "denaturation", "denatured"],
          },
          {
            point: "Active site changes shape permanently so substrates no longer fit",
            keywords: ["active site", "shape", "substrate"],
          },
        ],
        commonError:
          "Writing that high temperature 'kills' the enzymes — enzymes are non-living protein molecules, so examiners require 'denature' and 'active site changes shape'.",
      },
      {
        id: "botany-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "photosynthesis-starch",
        question:
          "At 25 °C and 0.04% CO₂, a plant's photosynthesis rate rises from 0 to 28 units between 0 and 500 lux, then stays flat at 28 units up to 1000 lux. When CO₂ is increased to 0.1%, the rate at 1000 lux climbs to 48 units. Identify the limiting factor at (a) 250 lux and (b) 800 lux with 0.04% CO₂, justifying both answers from the data, and explain why the plant still takes in oxygen at midnight. [4 marks]",
        marks: 4,
        hints: [
          "On a limiting-factor graph, the sloping climb means the x-axis factor (light) is limiting, whereas the flat plateau means another factor is limiting.",
          "Look at what happened when CO₂ rose from 0.04% to 0.1% at bright light.",
          "Remember which cellular process runs 24 hours a day even in complete darkness.",
        ],
        modelAnswer:
          "At 250 lux, light intensity is the limiting factor because increasing light between 0 and 500 lux steadily increases the rate. At 800 lux with 0.04% CO₂, the curve has levelled off onto a flat plateau, so extra light makes no difference. Raising CO₂ to 0.1% boosted the rate from 28 to 48 units, proving carbon dioxide concentration was the limiting factor at 800 lux. At midnight there is no light so photosynthesis ceases, yet the plant continues aerobic respiration 24 hours a day, taking in oxygen and releasing CO₂.",
        markScheme: [
          {
            point: "At 250 lux, light intensity is limiting because rising light still increases the rate",
            keywords: ["light intensity", "increasing light", "light is limiting", "light was limiting"],
          },
          {
            point: "At 800 lux (0.04% CO₂), the graph is on a flat plateau so light is no longer limiting",
            keywords: ["plateau", "level", "no longer limiting", "flat"],
          },
          {
            point: "Raising CO₂ to 0.1% lifted the rate from 28 to 48 units, proving CO₂ concentration was limiting",
            keywords: ["carbon dioxide", "co₂", "co2", "48"],
          },
          {
            point: "At midnight photosynthesis stops in darkness, but aerobic respiration continues continuously using oxygen",
            keywords: ["respiration", "respire", "darkness", "no light"],
          },
        ],
        commonError:
          "Claiming light intensity is still limiting along the flat plateau above 500 lux, or believing plants only respire at night rather than continuously.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: Transport, Reproduction & Ecological Fieldwork (10 Qs)
  // =========================================================================
  {
    id: "botany-p4",
    title: "Written Paper 4 — Transport, Reproduction & Ecological Fieldwork",
    questions: [
      {
        id: "botany-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "plant-transport",
        question:
          "Compare xylem vessels and phloem tubes in terms of (a) the substances transported, (b) direction of flow, (c) whether their cells are living or dead, and (d) how their walls or helper cells are specialised. [4 marks]",
        marks: 4,
        hints: [
          "Use the mnemonic: Xylem = water UP (dead, lignified); Phloem = food flows BOTH ways (living, companion cells).",
          "Make sure every comparison point explicitly contrasts BOTH xylem and phloem.",
        ],
        modelAnswer:
          "Xylem transports water and dissolved mineral ions such as nitrates and magnesium, whereas phloem transports dissolved sugars (mainly sucrose) and amino acids. Flow in xylem is strictly one way upwards from roots to leaves, while phloem moves sap in both directions up and down during translocation. Xylem vessels are dead, hollow tubes with no end walls, whereas phloem sieve tubes are living cells with perforated sieve plates. Xylem walls are reinforced with waterproof lignin spirals or rings for passive flow, while phloem relies on companion cells packed with mitochondria to supply respiration energy for active transport.",
        markScheme: [
          {
            point: "Xylem carries water and mineral ions; phloem carries dissolved sugars (sucrose) and amino acids",
            keywords: ["water", "mineral", "sugars", "sucrose"],
          },
          {
            point: "Xylem flows one way upwards; phloem flows both ways (translocation)",
            keywords: ["one way", "upwards", "both directions", "both ways", "translocation"],
          },
          {
            point: "Xylem consists of dead hollow cells (no end walls); phloem consists of living sieve-tube cells with sieve plates",
            keywords: ["dead", "living", "sieve plate", "hollow"],
          },
          {
            point: "Xylem walls have waterproof lignin rings/spirals; phloem is supported by companion cells with mitochondria for active transport",
            keywords: ["lignin", "companion", "mitochondria", "active"],
          },
        ],
        commonError:
          "Mixing up the two tissues by saying xylem carries food upwards or claiming phloem only transports sugars downwards to the roots.",
      },
      {
        id: "botany-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "plant-transport",
        question:
          "Mountain ash (*Eucalyptus regnans*) trees, which grow in Gippsland, can lift water over 90 metres from soil to canopy without any heart or pump. Explain step by step how the transpiration stream moves water continuously from the soil out into the air. [4 marks]",
        marks: 4,
        hints: [
          "Start at the leaves: distinguish liquid evaporation inside the leaf from gas diffusion through stomata.",
          "Explain how water loss at the top creates suction pulling a cohesive water column up the xylem.",
          "Finish at the roots: name the process drawing replacement water from the soil into root hair cells.",
        ],
        modelAnswer:
          "Inside the leaves, liquid water evaporates from the moist surfaces of spongy mesophyll cells into the air spaces and water vapour diffuses out through open stomata. Losing water lowers the pressure in the leaf's xylem, creating a suction pull. Because cohesion makes water molecules stick together, an unbroken column of water is pulled continuously upwards through rigid, lignified xylem vessels. This upward tension draws replacement water from the soil into root hair cells by osmosis.",
        markScheme: [
          {
            point: "Liquid water evaporates from spongy mesophyll cell surfaces and diffuses out as vapour through stomata",
            keywords: ["evaporat", "diffus", "stomata"],
          },
          {
            point: "Water loss from the leaves lowers the pressure / creates a suction pull at the top of the xylem",
            keywords: ["suction", "pressure", "pull", "tension"],
          },
          {
            point: "Cohesion keeps a continuous unbroken column of water rising through lignified xylem vessels",
            keywords: ["cohesion", "continuous", "column", "xylem"],
          },
          {
            point: "Draws replacement water from soil into root hair cells by osmosis",
            keywords: ["osmosis", "root hair"],
          },
        ],
        commonError:
          "Leaving out osmosis into root hair cells, or saying water is pumped upwards actively by xylem rather than pulled passively by cohesion and evaporation.",
      },
      {
        id: "botany-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "plant-transport",
        question:
          "Describe THREE essential practical precautions when setting up a bubble potometer with a leafy shoot, explaining why each precaution is necessary, and state why a potometer only gives an estimate of transpiration rate. [4 marks]",
        marks: 4,
        hints: [
          "Think about how the stem must be cut, how the joints must be sealed, and the condition of the leaves before timing.",
          "Ask yourself whether 100% of the water absorbed by a leafy shoot escapes as vapour.",
        ],
        modelAnswer:
          "First, cut the stem underwater at a slant to stop air bubbles entering and breaking the continuous water column inside the xylem while increasing surface area. Second, smear petroleum jelly around all tubing joints so the apparatus is airtight and watertight with no leaks distorting bubble motion. Third, blot the leaves dry and allow the shoot to acclimatise so surface water does not block stomata or alter evaporation. Finally, a potometer only estimates transpiration because it actually measures water uptake — roughly 1–2% of absorbed water is retained for photosynthesis and keeping cells turgid.",
        markScheme: [
          {
            point: "Cut stem underwater (at a slant) to prevent air bubbles / air locks blocking the xylem water column",
            keywords: ["underwater", "air bubble", "air lock", "slant"],
          },
          {
            point: "Seal joints with petroleum jelly so apparatus is airtight / watertight and prevents leaks",
            keywords: ["petroleum jelly", "vaseline", "leak", "airtight", "watertight"],
          },
          {
            point: "Ensure leaves are dry (or acclimatise shoot / keep conditions steady) before measuring",
            keywords: ["dry", "acclimat", "constant", "steady"],
          },
          {
            point: "Measures water uptake rather than transpiration directly because ~1–2% of water is used in photosynthesis and cell turgidity",
            keywords: ["water uptake", "photosynthesis", "turgid"],
          },
        ],
        commonError:
          "Stating that a potometer measures transpiration directly instead of explaining that it measures water uptake while a small fraction is used in photosynthesis and turgor.",
      },
      {
        id: "botany-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "plant-transport",
        question:
          "In a dark room at 22 °C, a bubble potometer's air bubble travels 12 mm in 6 minutes. When a bright cool LED lamp is switched on beside the same shoot (keeping temperature and humidity constant), the bubble travels 30 mm in 6 minutes. Calculate both rates of water uptake in mm/min, calculate the percentage increase, and explain biologically why bright light caused this change. [4 marks]",
        marks: 4,
        hints: [
          "Calculate rate = distance ÷ time for both trials: 12 ÷ 6 and 30 ÷ 6.",
          "Percentage increase = ((new rate − original rate) ÷ original rate) × 100.",
          "Connect bright light to guard cells, stomatal opening for CO₂, and escaping water vapour.",
        ],
        modelAnswer:
          "In darkness, the uptake rate is 12 ÷ 6 = 2 mm/min. Under the bright LED lamp, the rate rises to 30 ÷ 6 = 5 mm/min. The increase is 5 − 2 = 3 mm/min, giving a percentage increase of (3 ÷ 2) × 100 = 150%. Biologically, bright light triggers guard cells to become turgid and open stomata wider so carbon dioxide can enter for photosynthesis. With stomata open wider, more water vapour simultaneously diffuses out of the leaf, accelerating transpiration and water uptake.",
        markScheme: [
          {
            point: "Correct uptake rates: 2 mm/min (dark) and 5 mm/min (bright light)",
            keywords: ["2 mm/min", "5 mm/min", "2 mm per min", "5 mm per min"],
          },
          {
            point: "Correct percentage increase: ((5 − 2) ÷ 2) × 100 = 150%",
            keywords: ["150"],
          },
          {
            point: "In bright light, guard cells open stomata wider to admit CO₂ for photosynthesis",
            keywords: ["stomata open", "open stomata", "wider", "guard cells"],
          },
          {
            point: "More water vapour diffuses out through open stomata, raising transpiration and uptake",
            keywords: ["water vapour", "diffuses out", "escapes", "transpiration"],
          },
        ],
        commonError:
          "Dividing the increase by the final rate (3 ÷ 5 = 60%) instead of the original rate (3 ÷ 2 = 150%), or claiming the LED lamp heated the air even though temperature was kept constant.",
      },
      {
        id: "botany-p4-q05",
        kind: "written",
        difficulty: "challenge",
        guideRef: "plant-transport",
        question:
          "Two identical freshly picked hibiscus leaves have the same starting mass. Waterproof petroleum jelly is smeared ONLY on the upper surface of Leaf A, and ONLY on the lower surface of Leaf B. Both hang in a breezy room for 24 hours. Predict which leaf loses MORE mass and explain why, then describe one structural adaptation that helps Sungei Buloh mangrove leaves minimise water loss in windy coastal air. [3 marks]",
        marks: 3,
        hints: [
          "Recall which surface of a terrestrial broad leaf carries the vast majority of its stomata.",
          "Check which leaf still has its lower stomata completely unblocked.",
          "Recall the two mangrove leaf adaptations highlighted for Sungei Buloh.",
        ],
        modelAnswer:
          "Leaf A loses far more mass than Leaf B. In typical land plants like hibiscus, almost all stomata sit on the lower epidermis, so coating Leaf B's underside seals the pores and stops transpiration, whereas Leaf A's underside stays uncovered and continues losing water vapour rapidly. At Sungei Buloh, mangrove leaves minimise coastal water loss by having unusually thick waxy cuticles and sunken stomata recessed in pits that trap humid air away from the wind.",
        markScheme: [
          {
            point: "Predicts Leaf A loses more mass than Leaf B",
            keywords: ["leaf a"],
          },
          {
            point: "Most stomata are on the lower epidermis, so Leaf B's pores are blocked while Leaf A's underside stays open to transpire",
            keywords: ["lower epidermis", "underside", "blocked", "stomata"],
          },
          {
            point: "Mangrove leaves have thick waxy cuticles and/or sunken stomata to reduce evaporation and shelter pores from wind",
            keywords: ["thick waxy cuticle", "thick cuticle", "sunken stomata", "sunken"],
          },
        ],
        commonError:
          "Predicting both leaves lose equal mass by assuming stomata are split 50/50 between the upper and lower surfaces.",
      },
      {
        id: "botany-p4-q06",
        kind: "written",
        difficulty: "warmup",
        guideRef: "reproduction-fieldwork",
        question:
          "Explain the exact difference between pollination and fertilisation in a flowering plant, describe how the male gamete reaches the egg cell, and state what the ovule and ovary each develop into afterwards. [4 marks]",
        marks: 4,
        hints: [
          "Define pollination first (anther → stigma).",
          "Name the tube that grows through the style after pollen lands.",
          "Define fertilisation as nuclear fusion, then link ovule and ovary to seed and fruit.",
        ],
        modelAnswer:
          "Pollination is the transfer of pollen grains from an anther onto a stigma. Once a compatible grain lands, it grows a pollen tube down through the style into an ovule. Fertilisation occurs when the male gamete nucleus travels down that tube and fuses with the female egg nucleus inside the ovule. Afterwards, each fertilised ovule develops into a seed while the surrounding ovary swells into a fruit.",
        markScheme: [
          {
            point: "Pollination is the transfer of pollen from an anther to a stigma",
            keywords: ["anther", "stigma", "transfer"],
          },
          {
            point: "A pollen tube grows down through the style into an ovule",
            keywords: ["pollen tube", "style"],
          },
          {
            point: "Fertilisation is the fusion of the male gamete nucleus with the female egg nucleus",
            keywords: ["fuses", "fusion", "nuclei", "nucleus"],
          },
          {
            point: "Each fertilised ovule becomes a seed and the ovary develops into the fruit",
            keywords: ["seed", "fruit"],
          },
        ],
        commonError:
          "Treating pollination and fertilisation as identical steps, or swapping which structure becomes the seed (ovule) versus the fruit (ovary).",
      },
      {
        id: "botany-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "reproduction-fieldwork",
        question:
          "Explain why dispersing seeds away from the parent plant is essential for young seedlings, and explain how THREE specific adaptations achieve dispersal: (a) papery wings on Singapore *Shorea* fruits, (b) fibrous air-filled husks on coastal coconuts, and (c) drying tension pods on Gippsland wattles. [5 marks]",
        marks: 5,
        hints: [
          "State BOTH that dispersal reduces competition AND at least two specific resources seedlings compete for.",
          "Match each named species clearly to its dispersal mechanism (wind, water, or explosive) and how its structure helps.",
        ],
        modelAnswer:
          "Seed dispersal spreads offspring into new ground to reduce competition with the parent plant and other seedlings for light, water, mineral ions, and growing space. Singapore *Shorea* dipterocarps use wind dispersal: their long papery wings spin as they fall, slowing descent so breezes carry seeds out from under the parent shade. Coastal coconuts use water dispersal: their waterproof skin and fibrous air-filled husk give buoyancy to float across ocean tides to distant beaches. Gippsland wattles use explosive self-dispersal: as pods dry in warm air, tension builds until they snap open and fling seeds metres away.",
        markScheme: [
          {
            point: "Reduces competition between seedlings and the parent plant",
            keywords: ["competition", "compete"],
          },
          {
            point: "Names at least two resources (light, water, mineral ions, space)",
            keywords: ["light", "water", "mineral", "space"],
          },
          {
            point: "Shorea papery wings spin/slow descent for wind dispersal on breezes",
            keywords: ["wind", "spin", "breeze", "slow"],
          },
          {
            point: "Coconut air-filled fibrous husk provides buoyancy to float in water dispersal",
            keywords: ["float", "buoyan", "water dispersal", "tide"],
          },
          {
            point: "Gippsland wattle drying pods snap open in explosive/self-dispersal, flinging seeds outward",
            keywords: ["explosive", "self-dispersal", "fling", "snap", "burst"],
          },
        ],
        commonError:
          "Writing only 'reduces competition' without naming resources like light, water, minerals, and space, or failing to name the dispersal mechanism for each example.",
      },
      {
        id: "botany-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "reproduction-fieldwork",
        question:
          "Describe step by step how Year 9 students should carry out an unbiased random quadrat survey to estimate the total number of clover plants on a rectangular 30 m × 20 m Tanglin playing field, and explain why throwing a quadrat blindly over your shoulder is invalid. [4 marks]",
        marks: 4,
        hints: [
          "Start by explaining how two tape measures turn the field into a coordinate grid.",
          "State how coordinates are chosen, how many quadrats to sample, and the scaling formula.",
          "Explain both bias and safety when rejecting hand-throwing.",
        ],
        modelAnswer:
          "Lay two long tape measures at right angles along adjacent edges of the playing field to build an (x, y) coordinate grid. Use a random number generator to pick pairs of coordinates and place the quadrat accurately at each point. Count clover plants inside at least 10 random quadrats to find a reliable mean, then calculate total population = mean per quadrat × (total field area ÷ area of one quadrat). Tossing a quadrat over your shoulder is unsafe and introduces unconscious human bias (avoiding edges or aiming at flower clusters), meaning every square metre does not have an equal chance of selection.",
        markScheme: [
          {
            point: "Lay two tape measures at right angles along edges to create an (x, y) grid",
            keywords: ["tape measure", "right angle", "grid", "perpendicular"],
          },
          {
            point: "Use a random number generator to choose (x, y) coordinates",
            keywords: ["random number", "coordinate"],
          },
          {
            point: "Count the clover in several quadrats, find the mean and multiply it by (total area ÷ quadrat area)",
            keywords: ["10", "mean", "quadrat area", "total area"],
          },
          {
            point: "Hand-throwing is unsafe and introduces human bias so spots lack an equal chance",
            keywords: ["bias", "unsafe", "equal chance"],
          },
        ],
        commonError:
          "Recommending throwing a quadrat with eyes closed as 'random sampling' instead of generating random grid coordinates with two tape measures.",
      },
      {
        id: "botany-p4-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "reproduction-fieldwork",
        question:
          "Students survey a rectangular 24 m × 15 m Gippsland paddock using ten randomly placed 0.5 m × 0.5 m quadrats. They count a total of 45 dandelion plants across all ten quadrats. Show full working to estimate the total dandelion population in the paddock, and state one way the team could increase the reliability of their estimate. [4 marks]",
        marks: 4,
        hints: [
          "Step 1: divide the total count (45) by 10 quadrats to get the mean per quadrat.",
          "Step 2: find paddock area (24 × 15) and the TRUE area of one quadrat (0.5 × 0.5 = 0.25 m²!).",
          "Step 3: multiply mean per quadrat by (paddock area ÷ 0.25), then state how sample size affects reliability.",
        ],
        modelAnswer:
          "Mean per quadrat = 45 ÷ 10 = 4.5 dandelions per quadrat. Total paddock area = 24 × 15 = 360 m², and area of one quadrat = 0.5 × 0.5 = 0.25 m², so 360 ÷ 0.25 = 1440 quadrats fit across the paddock. Estimated total population = 4.5 × 1440 = 6480 dandelions. To improve reliability, the team should use a larger sample size by sampling more random quadrats (such as 20 or 30) to smooth out patchy clumping and anomalies.",
        markScheme: [
          {
            point: "Calculates mean count per quadrat = 45 ÷ 10 = 4.5 dandelions (or 18 per m²)",
            keywords: ["4.5", "18"],
          },
          {
            point: "Calculates paddock area = 360 m² and quadrat area = 0.25 m² (1440 quadrats fit)",
            keywords: ["360", "0.25", "1440"],
          },
          {
            point: "Calculates estimated total population = 6480 dandelions",
            keywords: ["6480", "6,480"],
          },
          {
            point: "Take more random quadrats / larger sample size to improve reliability and reduce effect of clumping",
            keywords: ["more quadrats", "larger sample", "larger number", "more random", "sample size"],
          },
        ],
        commonError:
          "Treating a 0.5 m × 0.5 m quadrat as 0.5 m² instead of 0.25 m² (giving half the true answer: 3240), or forgetting to divide 45 by 10 quadrats first.",
      },
      {
        id: "botany-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "reproduction-fieldwork",
        question:
          "Along a 12 m belt transect from dense Gippsland eucalyptus shade (0 m) into an open sunny clearing (12 m), students record moss percentage cover, grass percentage cover, and light intensity every 4 m: at 0 m (2,000 lux: moss 72%, grass 4%), at 4 m (9,000 lux: moss 48%, grass 22%), at 8 m (32,000 lux: moss 14%, grass 56%), and at 12 m (65,000 lux: moss 2%, grass 80%). Explain why students recorded percentage cover instead of counting individual shoots, describe the trends for BOTH plants using data, and name ONE additional abiotic factor and ONE biotic factor that could also influence their distribution. [5 marks]",
        marks: 5,
        hints: [
          "Think about trying to count individual stems of carpet-forming moss or turf grass inside a quadrat.",
          "Describe each species' trend from 0 m to 12 m with supporting numbers from the dataset.",
          "Remember: abiotic = non-living (e.g., soil moisture, pH, temperature, wind); biotic = living (e.g., grazing, competition, pests/pathogens).",
        ],
        modelAnswer:
          "Percentage cover is used because moss and grass form dense, interwoven mats whose individual shoots are too numerous to separate and count reliably, so estimating covered squares in a gridded quadrat is practical. As distance and light rise from 0 m (2,000 lux) to 12 m (65,000 lux), moss cover falls steadily from 72% down to 2% because it prefers shady conditions. Over the same distance, grass cover climbs sharply from 4% up to 80% as brighter sunlight boosts its photosynthesis. An additional abiotic factor is soil moisture (or soil pH, temperature, or wind), while a biotic factor is grazing animals (or competition from taller plants or fungal pathogens).",
        markScheme: [
          {
            point: "Moss and grass grow as dense interwoven mats whose individual stems cannot be counted reliably",
            keywords: ["interwoven", "dense", "mat", "too many", "cannot be counted", "gridded"],
          },
          {
            point: "Moss cover decreases sharply from shade to sun (72% down to 2%)",
            keywords: ["decreases", "falls", "drops", "72%", "2%"],
          },
          {
            point: "Grass cover increases strongly as light rises (4% up to 80%)",
            keywords: ["increases", "climbs", "rises", "80%"],
          },
          {
            point: "Names a valid additional abiotic (non-living) factor such as soil moisture, temperature, soil pH, or wind",
            keywords: ["moisture", "soil ph", "ph", "temperature", "wind"],
          },
          {
            point: "Names a valid biotic (living) factor such as grazing animals, competition, or pests/pathogens",
            keywords: ["grazing", "competition", "pest", "pathogen", "herbivore"],
          },
        ],
        commonError:
          "Mixing up abiotic and biotic factors (such as calling grazing 'abiotic' or soil pH 'biotic'), or describing only one species without quoting numbers for both moss and grass.",
      },
    ],
  },
];
