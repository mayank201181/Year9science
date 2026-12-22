import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Forces, Motion Graphs & Particle Pressure Explanations
  // =========================================================================
  {
    id: "further-forces-p3",
    title: "Written Paper 3 — Forces, Motion Graphs & Particle Pressure Explanations",
    questions: [
      {
        id: "further-forces-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "resultant-forces-newton",
        marks: 3,
        question:
          "Distinguish between a **scalar** quantity and a **vector** quantity, giving **one** example of each (other than mass and weight), and explain why **mass** is a scalar whereas **weight** is a vector.",
        hints: [
          "Focus on whether direction is needed alongside magnitude (size).",
          "Recall how weight is defined in terms of gravity and direction.",
        ],
        modelAnswer:
          "A scalar quantity has magnitude (size) only, such as speed, distance, time, energy, or temperature. A vector quantity has both magnitude and direction, such as velocity, displacement, force, or acceleration. Mass is a scalar because it simply measures the amount of matter in kilograms with no direction, whereas weight is a gravitational force in newtons that always acts downward toward the centre of the planet.",
        markScheme: [
          {
            point: "Scalar has magnitude (size) only, with a valid example (speed, distance, time, energy, or temperature).",
            keywords: ["magnitude", "size only", "speed", "distance", "energy", "temperature"],
          },
          {
            point: "Vector has both magnitude and direction, with a valid example (velocity, displacement, force, or acceleration).",
            keywords: ["direction", "velocity", "displacement", "acceleration"],
          },
          {
            point: "Mass measures the amount of matter (no direction), whereas weight is a gravitational force acting downward.",
            keywords: ["amount of matter", "gravitational force", "downward"],
          },
        ],
        commonError:
          "Saying mass and weight are both measured in kilograms, or forgetting to state that weight acts downward as a gravitational force.",
      },
      {
        id: "further-forces-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "resultant-forces-newton",
        marks: 3,
        question:
          "An ice-hockey puck glides across smooth frictionless ice at a constant **6.0 m/s** in a straight line, then slides onto rough carpet and slows to a stop. Use **Newton's First Law** and **Newton's Second Law** to explain both stages of its motion.",
        hints: [
          "State the resultant horizontal force on frictionless ice first, then link it to Newton's First Law.",
          "Explain what changes when the puck reaches the rough carpet and apply Newton's Second Law.",
        ],
        modelAnswer:
          "On the frictionless ice, the horizontal resultant force is zero (balanced forces), so by Newton's First Law the puck continues moving at a constant velocity of 6.0 m/s in a straight line. When it enters the rough carpet, backward friction creates an unbalanced resultant force opposing its motion. By Newton's Second Law (F = ma), this backward resultant force produces negative acceleration (deceleration) until the puck comes to rest.",
        markScheme: [
          {
            point: "On frictionless ice, horizontal resultant force is zero / balanced, so by Newton's First Law velocity stays constant.",
            keywords: ["zero", "balanced", "constant velocity"],
          },
          {
            point: "On the carpet, backward friction creates an unbalanced / opposing resultant force.",
            keywords: ["unbalanced", "opposing", "backward friction"],
          },
          {
            point: "By Newton's Second Law (F = ma), this backward resultant force causes deceleration until the puck stops.",
            keywords: ["deceleration", "negative acceleration", "f = ma"],
          },
        ],
        commonError:
          "Claiming the puck needs a forward push to keep sliding at 6.0 m/s on frictionless ice — constant velocity requires zero resultant force, not a forward force.",
      },
      {
        id: "further-forces-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        marks: 4,
        question:
          "A heavy crate sits motionless on a level warehouse floor. Name the two vertical forces acting **on the crate** that keep it at rest, give **two** reasons why those two forces are **not** a Newton's Third Law interaction pair, and state the true Third Law partner to Earth's downward gravitational pull on the crate.",
        hints: [
          "Recall that a Newton's Third Law pair acts on TWO DIFFERENT objects and involves the EXACT SAME type of force.",
          "Swap the two objects in 'Earth pulls crate downward via gravity'.",
        ],
        modelAnswer:
          "The two balanced forces acting on the crate are downward weight (Earth's gravitational pull) and the upward normal reaction (contact) force from the floor. They are not a Newton's Third Law pair because first, both forces act on the same single object (the crate) rather than two different objects, and second, they are different types of force (gravitational versus contact). The true Third Law interaction partner is the crate pulling upward on the Earth with an equal gravitational force.",
        markScheme: [
          {
            point: "Identify downward weight (gravity) and upward normal reaction / contact force from the floor.",
            keywords: ["normal reaction", "contact", "weight"],
          },
          {
            point: "Reason 1: both forces act on the same single object (the crate) instead of two different objects.",
            keywords: ["same", "single object", "two different objects"],
          },
          {
            point: "Reason 2: the two forces are different types (gravitational force versus contact force).",
            keywords: ["different types", "gravitational versus contact", "type of force"],
          },
          {
            point: "True Third Law partner: the crate pulls upward on the Earth with an equal gravitational force.",
            keywords: ["pulls upward on the earth", "crate pulls", "equal gravitational"],
          },
        ],
        commonError:
          "Calling the floor's upward normal force and the crate's weight a Newton's Third Law pair — they are actually balanced forces on one object (Newton's First Law).",
      },
      {
        id: "further-forces-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "motion-graphs",
        marks: 4,
        question:
          "A commuter train starts from rest, accelerates uniformly to **24 m/s** in **12 s**, cruises at **24 m/s** for **40 s**, and brakes uniformly to rest in **8.0 s**. Show full working to calculate: (a) its initial acceleration, (b) its braking deceleration, and (c) the total distance between the stations using the area under its velocity–time graph.",
        hints: [
          "Use {{a = (v - u) / t}} for both the acceleration phase and the braking phase.",
          "Split the area beneath the velocity–time graph into two triangles and one central rectangle.",
        ],
        modelAnswer:
          "(a) Initial acceleration = (24 − 0) ÷ 12 = 2.0 m/s². (b) Braking acceleration = (0 − 24) ÷ 8.0 = −3.0 m/s², so the braking deceleration is 3.0 m/s². (c) Splitting the velocity–time graph into three shapes: first triangle area = 0.5 × 12 × 24 = 144 m; middle rectangle area = 40 × 24 = 960 m; braking triangle area = 0.5 × 8.0 × 24 = 96 m. Adding all three areas gives a total distance of 144 + 960 + 96 = 1200 m.",
        markScheme: [
          {
            point: "Initial acceleration calculated as (24 − 0) ÷ 12 = 2.0 m/s².",
            keywords: ["2.0", "2 m/s"],
          },
          {
            point: "Braking acceleration = −3.0 m/s² (or deceleration of 3.0 m/s²).",
            keywords: ["3.0", "-3", "3 m/s"],
          },
          {
            point: "Correct areas of the three sections: 144 m (triangle 1), 960 m (rectangle), and 96 m (triangle 2).",
            keywords: ["144", "960", "96"],
          },
          {
            point: "Total distance summed correctly: 144 + 960 + 96 = 1200 m.",
            keywords: ["1200"],
          },
        ],
        commonError:
          "Forgetting the factor of 0.5 on the acceleration and braking triangles (which wrongly gives 288 + 960 + 192 = 1440 m).",
      },
      {
        id: "further-forces-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "motion-graphs",
        marks: 3,
        question:
          "A runner claims: *'I jogged the first 300 m at 6.0 m/s and walked the next 300 m at 2.0 m/s, so my overall average speed must be 4.0 m/s.'* Explain why the runner's reasoning is incorrect and calculate the true **overall average speed**.",
        hints: [
          "Calculate the time spent jogging (300 ÷ 6.0) and the time spent walking (300 ÷ 2.0) separately.",
          "Explain why spending unequal times at the two speeds prevents simply averaging 6.0 and 2.0.",
        ],
        modelAnswer:
          "You cannot simply average the two stage speeds because the runner spends three times longer moving at the slower speed than at the faster speed. Time for the jogging stage = 300 ÷ 6.0 = 50 s, and time for the walking stage = 300 ÷ 2.0 = 150 s, giving a total time of 200 s and a total distance of 600 m. Dividing total distance by total time gives the true overall average speed: 600 ÷ 200 = 3.0 m/s.",
        markScheme: [
          {
            point: "Explain that the runner spends much more time (longer duration) at the slower speed, so stage speeds cannot be averaged.",
            keywords: ["longer", "more time", "cannot simply average"],
          },
          {
            point: "Calculate individual stage times (50 s and 150 s) to find total time = 200 s and total distance = 600 m.",
            keywords: ["50 s", "150 s", "200 s", "600 m"],
          },
          {
            point: "True overall average speed = 600 ÷ 200 = 3.0 m/s.",
            keywords: ["3.0", "3 m/s"],
          },
        ],
        commonError:
          "Averaging the two stage speeds directly ((6 + 2) ÷ 2 = 4.0 m/s) instead of dividing total distance by total time.",
      },
      {
        id: "further-forces-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        marks: 3,
        question:
          "A rescue worker needs to cross thin ice on a frozen pond. Instead of walking upright in boots, the rescuer crawls flat across a wide wooden ladder laid on the ice. Explain using the **solid pressure equation** why this greatly lowers the chance of falling through.",
        hints: [
          "Quote the equation {{P = F / A}} and state what stays constant versus what changes.",
          "Connect contact area directly to the pressure exerted on the thin ice.",
        ],
        modelAnswer:
          "Solid pressure is defined as force divided by surface contact area (P = F / A). Lying flat across the wide ladder keeps the rescuer's downward weight (force) roughly unchanged while greatly increasing the contact area touching the ice. Spreading the same downward force across a much larger area sharply reduces the pressure on the ice, keeping it below the limit that would crack the frozen surface.",
        markScheme: [
          {
            point: "State the solid pressure relationship P = F / A (force per unit area).",
            keywords: ["p = f / a", "force divided by", "per unit area"],
          },
          {
            point: "Weight (downward force) stays essentially the same while the ladder greatly increases the contact area.",
            keywords: ["larger area", "increases the contact area", "same downward force"],
          },
          {
            point: "Spreading the force over a larger area reduces pressure on the ice below breaking point.",
            keywords: ["reduces the pressure", "lower pressure", "crack"],
          },
        ],
        commonError:
          "Claiming that lying on a ladder reduces the rescuer's weight — the downward gravitational force is unchanged (in fact slightly increased by the ladder), and only pressure drops because area is much larger.",
      },
      {
        id: "further-forces-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        marks: 4,
        question:
          "Using the **particle model of gases**, explain why BOTH of these actions raise gas pressure inside a sealed syringe: (a) warming the trapped air while holding the plunger completely fixed, and (b) pushing the plunger halfway in while keeping temperature constant. Explicitly contrast what happens to **particle speed** in the two cases.",
        hints: [
          "For (a), link higher temperature to particle speed, collision frequency, and collision force.",
          "For (b), link smaller volume at fixed temperature to particle spacing and collision frequency — and check whether particle speed changes!",
        ],
        modelAnswer:
          "(a) Warming the trapped gas at fixed volume gives the air particles higher kinetic energy so they move faster, colliding with the inner syringe walls both more frequently and with greater force (harder). (b) Pushing the plunger halfway in at constant temperature squeezes the same number of particles into half the volume, so they strike the inner walls twice as often. In both cases, a greater total collision force per unit area on the walls increases gas pressure. The key contrast is that warming increases average particle speed, whereas constant-temperature compression leaves average particle speed unchanged.",
        markScheme: [
          {
            point: "Warming at fixed volume makes particles move faster, hitting walls harder and more frequently.",
            keywords: ["move faster", "harder", "greater force"],
          },
          {
            point: "Compressing into a smaller volume packs the same particles closer together so wall collisions happen more often.",
            keywords: ["half the volume", "smaller volume", "twice as often"],
          },
          {
            point: "Greater total force per unit area on the container walls increases gas pressure.",
            keywords: ["force per unit area", "collision force", "walls"],
          },
          {
            point: "Contrast: warming increases average particle speed, whereas constant-temperature compression keeps average particle speed unchanged.",
            keywords: ["unchanged", "stays the same", "contrast"],
          },
        ],
        commonError:
          "Saying gas particles move faster during constant-temperature compression — particle speed depends on temperature, so at constant temperature only collision frequency increases.",
      },
      {
        id: "further-forces-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        marks: 3,
        question:
          "Explain using **moments** why a mechanic finds it much easier to undo a tight car wheel nut with a **long-handled wheel brace** than with a short stubby wrench, and explain why pushing straight along the handle directly toward the nut produces **no turning effect** at all.",
        hints: [
          "Write down {{M = F * d}} and focus on the word 'perpendicular'.",
          "What is the perpendicular distance from the pivot when your push passes right through the nut?",
        ],
        modelAnswer:
          "The turning effect (moment) of a force equals force multiplied by the perpendicular distance from the pivot (M = F × d). Because a tight nut requires a fixed minimum moment to turn, increasing the perpendicular distance d with a longer handle allows the mechanic to produce that same moment using a much smaller applied force F. Pushing straight along the handle aims the line of action directly through the pivot, making the perpendicular distance zero (d = 0) and resulting in zero turning moment.",
        markScheme: [
          {
            point: "State M = F × d, where d is the perpendicular distance from the pivot.",
            keywords: ["perpendicular distance", "m = f"],
          },
          {
            point: "Longer handle increases d, so the same required moment is produced with a smaller applied force.",
            keywords: ["smaller", "same moment", "fixed minimum moment"],
          },
          {
            point: "Pushing directly through the pivot makes perpendicular distance zero (d = 0), giving zero turning moment.",
            keywords: ["d = 0", "zero turning moment", "through the pivot"],
          },
        ],
        commonError:
          "Saying a longer wrench reduces the turning moment needed by the rusted nut — the required moment stays the same, and only the required force shrinks.",
      },
      {
        id: "further-forces-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        marks: 4,
        question:
          "On a uniform seesaw pivoted at its centre, Maya (**360 N**) sits **1.5 m** to the left of the pivot, while Leo (**420 N**) sits **1.0 m** to the right. (a) Calculate Maya's anticlockwise moment and Leo's clockwise moment. (b) State which way the seesaw tips and calculate the unbalanced net moment. (c) Their younger sister (**240 N**) climbs onto the right side to balance the seesaw horizontally; calculate how far from the pivot she must sit.",
        hints: [
          "Calculate {{M = F * d}} separately for Maya (left = anticlockwise) and Leo (right = clockwise).",
          "The sister's clockwise moment must supply the exact missing difference between Maya's and Leo's moments.",
        ],
        modelAnswer:
          "(a) Maya's anticlockwise moment = 360 × 1.5 = 540 Nm; Leo's clockwise moment = 420 × 1.0 = 420 Nm. (b) Since 540 Nm exceeds 420 Nm, the seesaw tips anticlockwise (left side moves down) with an unbalanced net moment of 540 − 420 = 120 Nm. (c) To restore rotational equilibrium, their sister must add 120 Nm of clockwise moment on the right side: 240 × d = 120, so d = 120 ÷ 240 = 0.50 m to the right of the pivot.",
        markScheme: [
          {
            point: "Maya's anticlockwise moment = 540 Nm and Leo's clockwise moment = 420 Nm.",
            keywords: ["540", "420"],
          },
          {
            point: "Seesaw tips anticlockwise (left side down) with an unbalanced net moment of 120 Nm.",
            keywords: ["anticlockwise", "120"],
          },
          {
            point: "Apply Principle of Moments: sister's clockwise moment 240 × d = 120 Nm (or 420 + 240d = 540).",
            keywords: ["240", "equilibrium", "120"],
          },
          {
            point: "Correct distance calculated: d = 120 ÷ 240 = 0.50 m to the right of the pivot.",
            keywords: ["0.50", "0.5 m"],
          },
        ],
        commonError:
          "Assuming the seesaw tips toward Leo just because 420 N is heavier than 360 N, or dividing Maya's entire 540 Nm moment by 240 N instead of only the missing 120 Nm difference.",
      },
      {
        id: "further-forces-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "moments-hookes-law",
        marks: 4,
        question:
          "A student tests an unknown helical spring and records its **total length** as: 12.0 cm at 0 N, 16.0 cm at 2.0 N, 20.0 cm at 4.0 N, 24.0 cm at 6.0 N, and 30.5 cm at 8.0 N. (a) Calculate the spring constant {{k}} in **N/m** in the linear region. (b) Identify which load exceeded the **limit of proportionality** and justify with numbers. (c) State what happens when the 8.0 N load is removed if the elastic limit was also exceeded.",
        hints: [
          "Subtract the 12.0 cm unstretched length first and convert cm to metres (÷ 100) before calculating {{k}}.",
          "Compare the length increase from 6.0 N to 8.0 N against the steady +4.0 cm increases earlier.",
        ],
        modelAnswer:
          "(a) The unstretched length is 12.0 cm, so a 2.0 N load produces an extension of 16.0 − 12.0 = 4.0 cm = 0.040 m. Thus k = F ÷ e = 2.0 ÷ 0.040 = 50 N/m (equivalently 6.0 ÷ 0.12 = 50 N/m). (b) Up to 6.0 N every +2.0 N step adds exactly +4.0 cm, so proportional behaviour predicts 28.0 cm at 8.0 N. Because the length jumped by 6.5 cm to 30.5 cm instead, the limit of proportionality was exceeded between 6.0 N and 8.0 N (by the 8.0 N load). (c) Exceeding the elastic limit causes plastic (inelastic) deformation, so the spring stays permanently stretched longer than 12.0 cm when unloaded.",
        markScheme: [
          {
            point: "Subtract unstretched length 12.0 cm to obtain extension (e.g. 4.0 cm = 0.04 m for 2.0 N, or 12.0 cm = 0.12 m for 6.0 N).",
            keywords: ["0.04", "4.0 cm", "0.12"],
          },
          {
            point: "Calculate spring constant k = 50 N/m (with cm converted to metres).",
            keywords: ["50 n/m", "50"],
          },
          {
            point: "Identify breakdown between 6.0 N and 8.0 N (at 8.0 N), justifying with expected 28.0 cm vs actual 30.5 cm (jump of 6.5 cm instead of 4.0 cm).",
            keywords: ["28.0", "6.5", "between 6"],
          },
          {
            point: "Plastic / inelastic deformation leaves the spring permanently stretched (longer than 12.0 cm) when unloaded.",
            keywords: ["plastic", "inelastic", "permanently stretched"],
          },
        ],
        commonError:
          "Using total length 16.0 cm instead of extension 4.0 cm to get k = 12.5 N/m, or leaving k as 0.50 N/cm instead of converting to N/m.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: Multi-Step Moments, Springs, Fluids & Practical Analysis
  // =========================================================================
  {
    id: "further-forces-p4",
    title: "Written Paper 4 — Multi-Step Moments, Springs, Fluids & Practical Analysis",
    questions: [
      {
        id: "further-forces-p4-q01",
        kind: "written",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        marks: 4,
        question:
          "Two identical-sized steel spheres — one hollow (**mass 0.50 kg**) and one solid (**mass 2.0 kg**) — are dropped together from a 50 m tall tower (take {{g = 10 \"N/kg\"}}). (a) Calculate each sphere's weight. (b) Explain why both have the exact same initial acceleration at {{t = 0}}. (c) If they could fall much further, explain why the solid sphere would reach a **higher terminal velocity** in air than the hollow sphere.",
        hints: [
          "At {{t = 0}}, speed is zero so air resistance is zero — substitute {{W = m * g}} into {{a = F / m}}.",
          "Think about how fast each sphere must fall before upward air resistance grows large enough to balance its downward weight.",
        ],
        modelAnswer:
          "(a) Hollow sphere weight = 0.50 × 10 = 5.0 N; solid sphere weight = 2.0 × 10 = 20 N. (b) At the instant of release (t = 0), speed is zero so air resistance is zero; the only force is weight (mg), so a = F / m = mg / m = g = 10 m/s² for both spheres regardless of mass. (c) As both spheres speed up through air, upward drag grows with speed identically because they have the exact same size and frontal area. Because the solid sphere has a much greater weight (20 N vs 5.0 N), it must fall faster before air resistance grows large enough to equal 20 N and balance its weight.",
        markScheme: [
          {
            point: "Correct weights calculated: hollow = 5.0 N and solid = 20 N.",
            keywords: ["5.0 n", "20 n"],
          },
          {
            point: "At t = 0 air resistance is zero, so a = mg / m = g = 10 m/s² (mass cancels out).",
            keywords: ["mg / m", "cancels", "10 m/s"],
          },
          {
            point: "Upward air resistance increases with speed equally for both same-sized spheres.",
            keywords: ["grows with speed", "increases with speed", "frontal area"],
          },
          {
            point: "Solid sphere must fall faster so upward drag grows to balance its larger 20 N weight.",
            keywords: ["fall faster", "balance its weight", "equal 20"],
          },
        ],
        commonError:
          "Saying the solid sphere accelerates faster right from t = 0 because it is heavier — mass cancels out in free fall without drag, so both start at 10 m/s² and only diverge once air resistance builds up.",
      },
      {
        id: "further-forces-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        marks: 4,
        question:
          "A **1400 kg** racing car approaches a hairpin bend at **42 m/s**. The driver brakes uniformly down to **12 m/s** in **2.5 s** while aerodynamic air drag already opposes the car with **1800 N**. Show full working to calculate: (a) the car's deceleration, (b) the total backward resultant force, and (c) the braking force exerted specifically by the tyre brakes.",
        hints: [
          "Find acceleration first with {{a = (v - u) / t}}, then find total backward resultant force with {{F = m * a}}.",
          "Both air drag AND the tyre brakes push backward together to produce that total resultant force.",
        ],
        modelAnswer:
          "(a) Acceleration a = (12 − 42) ÷ 2.5 = −30 ÷ 2.5 = −12 m/s², giving a deceleration of 12 m/s². (b) Total backward resultant force F = m × a = 1400 × 12 = 16 800 N. (c) Because aerodynamic drag and the tyre brakes both act backward in the same direction, {{F_\"res\" = F_\"drag\" + F_\"brakes\"}}, so the tyre braking force = 16 800 − 1800 = 15 000 N.",
        markScheme: [
          {
            point: "Deceleration calculated as (12 − 42) ÷ 2.5 = −12 m/s² (magnitude 12 m/s²).",
            keywords: ["12 m/s", "-12", "-30"],
          },
          {
            point: "Total backward resultant force = 1400 × 12 = 16 800 N.",
            keywords: ["16 800", "16800"],
          },
          {
            point: "Recognise aerodynamic drag and brakes act together in the same backward direction (subtract 1800 N from total).",
            keywords: ["same direction", "act backward", "16 800 - 1800"],
          },
          {
            point: "Tyre braking force = 15 000 N.",
            keywords: ["15 000", "15000"],
          },
        ],
        commonError:
          "Adding 1800 N onto 16 800 N (giving 18 600 N) — air drag HELPS slow a braking car down rather than opposing the brakes, so you must subtract 1800 N!",
      },
      {
        id: "further-forces-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "motion-graphs",
        marks: 4,
        question:
          "A courier drone's flight is plotted on a **distance–time** graph: Stage 1 is a straight line from (0 s, 0 m) to (20 s, 200 m); Stage 2 is horizontal from (20 s, 200 m) to (30 s, 200 m); Stage 3 slopes straight downward from (30 s, 200 m) back to (80 s, 0 m). Describe the motion in all three stages and calculate the speed in Stage 1, the speed in Stage 3, and the **overall average speed** for the entire 80-second flight.",
        hints: [
          "On a distance–time graph, gradient = speed, horizontal = stationary, and sloping downward = returning to start.",
          "Careful: total distance travelled is outbound PLUS return (200 m + 200 m), NOT zero!",
        ],
        modelAnswer:
          "In Stage 1, the drone flies outward at a constant speed of 200 ÷ 20 = 10 m/s. In Stage 2, the horizontal line shows it hovers stationary (0 m/s) at 200 m for 10 s. In Stage 3, it returns to its launch point at a constant speed of 200 ÷ (80 − 30) = 200 ÷ 50 = 4.0 m/s. Total distance covered is 200 + 200 = 400 m in 80 s, so the overall average speed is 400 ÷ 80 = 5.0 m/s.",
        markScheme: [
          {
            point: "Stage 1: flies away at constant speed 200 ÷ 20 = 10 m/s.",
            keywords: ["10 m/s", "constant speed"],
          },
          {
            point: "Stage 2: stationary / hovering (speed = 0 m/s) for 10 s.",
            keywords: ["stationary", "hovers", "0 m/s"],
          },
          {
            point: "Stage 3: returns to start at constant speed 200 ÷ 50 = 4.0 m/s.",
            keywords: ["returns", "4.0 m/s", "4 m/s"],
          },
          {
            point: "Overall average speed = total distance 400 m ÷ 80 s = 5.0 m/s.",
            keywords: ["400", "5.0 m/s", "5 m/s"],
          },
        ],
        commonError:
          "Saying overall average speed is 0 m/s because the drone ended back at distance 0 m (confusing scalar total distance 400 m with zero net displacement), or dividing 200 m by 80 s.",
      },
      {
        id: "further-forces-p4-q04",
        kind: "written",
        difficulty: "challenge",
        guideRef: "motion-graphs",
        marks: 4,
        question:
          "During an emergency braking test, a car moves at a steady **25 m/s** for **0.80 s** (the driver's reaction time) and then brakes uniformly to a complete stop (0 m/s) over the next **5.0 s**. Using a velocity–time graph method, calculate: (a) the thinking distance during reaction time, (b) the braking deceleration, (c) the braking distance, and (d) the total stopping distance.",
        hints: [
          "During the 0.80 s reaction time velocity is flat at 25 m/s (a rectangle); during the 5.0 s braking phase velocity falls linearly to 0 (a triangle).",
          "Add the rectangle area and triangle area together for total stopping distance.",
        ],
        modelAnswer:
          "(a) Thinking distance equals the rectangular area at constant speed: 25 × 0.80 = 20 m. (b) Braking acceleration = (0 − 25) ÷ 5.0 = −5.0 m/s², so deceleration is 5.0 m/s². (c) Braking distance equals the triangular area under the downward slope: 0.5 × 5.0 × 25 = 62.5 m. (d) Total stopping distance = thinking distance + braking distance = 20 + 62.5 = 82.5 m.",
        markScheme: [
          {
            point: "Thinking distance = rectangle area 25 × 0.80 = 20 m.",
            keywords: ["20 m", "rectangular"],
          },
          {
            point: "Braking deceleration = 5.0 m/s² (acceleration −5.0 m/s²).",
            keywords: ["5.0 m/s", "-5"],
          },
          {
            point: "Braking distance = triangle area 0.5 × 5.0 × 25 = 62.5 m.",
            keywords: ["62.5"],
          },
          {
            point: "Total stopping distance = 20 + 62.5 = 82.5 m.",
            keywords: ["82.5"],
          },
        ],
        commonError:
          "Forgetting to multiply by 0.5 for the braking triangle (which yields 125 m braking distance and 145 m total stopping distance).",
      },
      {
        id: "further-forces-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        marks: 4,
        question:
          "A solid rectangular brass block has a mass of **12 kg** (take {{g = 10 \"N/kg\"}}) and dimensions **20 cm × 10 cm × 5.0 cm**. Calculate: (a) the block's weight in newtons, (b) the **maximum** pressure it can exert in **N/cm²**, (c) its maximum pressure in **pascals (Pa)**, and (d) its **minimum** pressure in **pascals (Pa)**.",
        hints: [
          "Maximum pressure uses the smallest face (10 cm × 5.0 cm); minimum pressure uses the largest face (20 cm × 10 cm).",
          "Remember {{1 \"m\"^2 = 10 000 \"cm\"^2}}, so {{1 \"N/cm\"^2 = 10 000 \"Pa\"}}.",
        ],
        modelAnswer:
          "(a) Weight W = m × g = 12 × 10 = 120 N. (b) Maximum pressure acts on the smallest face area: 10 × 5.0 = 50 cm², so {{P_\"max\"}} = 120 ÷ 50 = 2.4 N/cm². (c) Since 1 m² = 10 000 cm², multiply N/cm² by 10 000: {{P_\"max\"}} = 2.4 × 10 000 = 24 000 Pa. (d) Minimum pressure acts on the largest face area: 20 × 10 = 200 cm² = 0.020 m², so {{P_\"min\"}} = 120 ÷ 0.020 = 6000 Pa.",
        markScheme: [
          {
            point: "Weight calculated correctly: W = 12 × 10 = 120 N.",
            keywords: ["120 n", "120"],
          },
          {
            point: "Smallest face area = 50 cm², giving maximum pressure = 120 ÷ 50 = 2.4 N/cm².",
            keywords: ["50 cm", "2.4"],
          },
          {
            point: "Correct conversion to pascals (× 10 000): maximum pressure = 24 000 Pa.",
            keywords: ["24 000", "24000", "10 000"],
          },
          {
            point: "Largest face area = 200 cm² (0.02 m²), giving minimum pressure = 6000 Pa.",
            keywords: ["200 cm", "6000", "6 000"],
          },
        ],
        commonError:
          "Multiplying 2.4 N/cm² by 100 instead of 10 000 (giving 240 Pa), or forgetting to convert 12 kg into 120 N before dividing by area.",
      },
      {
        id: "further-forces-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        marks: 4,
        question:
          "In a car's hydraulic brake line, a driver exerts **60 N** onto a master piston of area {{3.0 \"cm\"^2}}. The brake oil connects to two identical wheel brake pistons, each of area {{24 \"cm\"^2}}. (a) State **two** properties of liquids that allow hydraulic systems to work effectively. (b) Calculate the pressure inside the brake oil in **N/cm²**. (c) Calculate the output force exerted by **each** wheel brake piston.",
        hints: [
          "Think about whether liquids squash when compressed and which directions liquid pressure acts in.",
          "Fluid pressure is transmitted UNCHANGED to every connected piston — do not halve the pressure between the two wheels!",
        ],
        modelAnswer:
          "(a) Liquids are practically incompressible (they do not squash into a smaller volume under pressure) and transmit pressure equally in all directions throughout the fluid. (b) Pressure in the brake oil = F ÷ A = 60 ÷ 3.0 = 20 N/cm². (c) Because the full 20 N/cm² pressure reaches every connected piston, each wheel brake piston exerts an output force of F = P × A = 20 × 24 = 480 N.",
        markScheme: [
          {
            point: "Property 1: liquids are incompressible (cannot be squashed easily).",
            keywords: ["incompressible", "not squash", "cannot be compressed"],
          },
          {
            point: "Property 2: liquids transmit pressure equally in all directions.",
            keywords: ["all directions", "equally"],
          },
          {
            point: "Oil pressure = 60 ÷ 3.0 = 20 N/cm².",
            keywords: ["20 n/cm", "20"],
          },
          {
            point: "Output force on each brake piston = 20 × 24 = 480 N.",
            keywords: ["480"],
          },
        ],
        commonError:
          "Dividing the 20 N/cm² oil pressure in half (to 10 N/cm²) because there are two wheel pistons — pressure is transmitted equally at full strength to every piston in the fluid!",
      },
      {
        id: "further-forces-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        marks: 3,
        question:
          "Explain BOTH of these everyday effects in terms of **atmospheric pressure** and **pressure differences**: (1) why passengers' ears often 'pop' as an aeroplane climbs steeply after takeoff, and (2) why a rubber suction cup pressed flat against smooth glass sticks firmly without glue.",
        hints: [
          "For (1), compare the falling outside cabin/atmospheric pressure during ascent with the air trapped inside the middle ear.",
          "For (2), never say 'suction pulls' — compare the low pressure under the cup with the ~101 kPa atmospheric pressure outside.",
        ],
        modelAnswer:
          "(1) As the aeroplane climbs to higher altitude, there is less air overhead so outside atmospheric pressure falls and the cabin pressure is allowed to fall with it, dropping below the higher-pressure air trapped inside the middle ear, pushing the eardrum outward until air escapes to equalise the pressure (the pop). (2) Pressing a suction cup flat forces air out from underneath, creating a region of very low pressure inside the cup. Much higher outside atmospheric pressure (~101 kPa) then pushes the cup inward against the glass with a large net force, holding it tightly in place.",
        markScheme: [
          {
            point: "Climbing to higher altitude lowers cabin air pressure below trapped middle-ear pressure, making the eardrum bulge until pressures equalise.",
            keywords: ["higher altitude", "middle ear", "equalise", "eardrum"],
          },
          {
            point: "Pressing the suction cup expels air from beneath it, leaving very low pressure underneath.",
            keywords: ["forces air out", "expels air", "very low pressure"],
          },
          {
            point: "Higher outside atmospheric pressure pushes the cup tightly inward against the glass with a net force.",
            keywords: ["outside atmospheric pressure", "pushes", "net force"],
          },
        ],
        commonError:
          "Explaining a suction cup by saying 'the vacuum pulls the cup onto the glass' — a low-pressure region cannot pull; it is higher outside atmospheric pressure pushing inward that holds it!",
      },
      {
        id: "further-forces-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "moments-hookes-law",
        marks: 4,
        question:
          "A construction tower crane has a horizontal jib pivoted at its central mast. A **15 000 N** pallet of bricks hangs **12 m** to the right of the mast, balanced by a **45 000 N** movable concrete counterweight on the left arm. (a) Calculate how far to the left of the mast the counterweight must be placed. (b) The operator slides the brick pallet **6.0 m farther right** (to 18 m from the mast). Calculate how far and in which direction the counterweight must shift to keep the crane balanced.",
        hints: [
          "Calculate the initial clockwise moment ({{15 000 * 12}}) and divide by 45 000 N.",
          "Recalculate the new clockwise moment at 18 m, find the new counterweight distance, and subtract the original distance to get the shift!",
        ],
        modelAnswer:
          "(a) Initial clockwise moment = 15 000 × 12 = 180 000 Nm. For equilibrium, 45 000 × d = 180 000, so the counterweight must sit d = 180 000 ÷ 45 000 = 4.0 m to the left of the mast. (b) At 18 m, the new clockwise moment = 15 000 × 18 = 270 000 Nm, requiring a new counterweight distance of 270 000 ÷ 45 000 = 6.0 m to the left. Therefore the counterweight must move 6.0 − 4.0 = 2.0 m farther left (away from the mast).",
        markScheme: [
          {
            point: "Initial clockwise moment = 15 000 × 12 = 180 000 Nm.",
            keywords: ["180 000", "180000"],
          },
          {
            point: "Initial counterweight distance = 180 000 ÷ 45 000 = 4.0 m to the left.",
            keywords: ["4.0 m", "4 m"],
          },
          {
            point: "New clockwise moment = 270 000 Nm, giving new counterweight position = 6.0 m.",
            keywords: ["270 000", "270000", "6.0 m"],
          },
          {
            point: "Counterweight must move 2.0 m farther left (away from the mast).",
            keywords: ["2.0 m", "farther left", "away from the mast"],
          },
        ],
        commonError:
          "Stopping at the new total position (6.0 m) instead of calculating how far the counterweight must SHIFT (6.0 − 4.0 = 2.0 m farther left).",
      },
      {
        id: "further-forces-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "moments-hookes-law",
        marks: 5,
        question:
          "Two identical light springs (each with spring constant {{k = 50 \"N/m\"}}) are tested under a **10 N** load: first connected **side by side in parallel**, and then **end to end in series** (staying within the elastic limit). (a) Calculate the extension and effective spring constant of the **parallel** pair. (b) Calculate the total extension and effective spring constant of the **series** pair. (c) State **one** practical precaution to make extension measurements accurate in a Hooke's Law investigation.",
        hints: [
          "In parallel, the two identical springs share the 10 N load (5.0 N each); in series, BOTH springs feel the full 10 N tension.",
          "Effective spring constant = total load (10 N) ÷ total extension of the combination.",
          "Think about ruler alignment, parallax error, or pointers when measuring extension.",
        ],
        modelAnswer:
          "(a) In parallel, each spring shares half the load (5.0 N), so each extends by e = 5.0 ÷ 50 = 0.10 m (10 cm). The effective parallel spring constant is {{k_\"eff\"}} = 10 ÷ 0.10 = 100 N/m. (b) In series, both springs carry the full 10 N tension, so each extends by 10 ÷ 50 = 0.20 m, giving a total combined extension of 0.20 + 0.20 = 0.40 m (40 cm) and an effective series spring constant of {{k_\"eff\"}} = 10 ÷ 0.40 = 25 N/m. (c) To maximise accuracy, read the vertical metre rule strictly at eye level using a horizontal pointer attached to the bottom of the spring to eliminate parallax error (and clamp the ruler strictly vertical using a set square).",
        markScheme: [
          {
            point: "Parallel: load splits to 5.0 N per spring, giving extension = 0.10 m (10 cm).",
            keywords: ["5.0 n", "0.10 m", "10 cm"],
          },
          {
            point: "Effective spring constant in parallel = 10 ÷ 0.10 = 100 N/m.",
            keywords: ["100 n/m", "100"],
          },
          {
            point: "Series: full 10 N acts on each spring (0.20 m each), giving total extension = 0.40 m (40 cm).",
            keywords: ["0.20", "0.40 m", "40 cm"],
          },
          {
            point: "Effective spring constant in series = 10 ÷ 0.40 = 25 N/m.",
            keywords: ["25 n/m", "25"],
          },
          {
            point: "Valid accuracy precaution (read at eye level to avoid parallax error, attach a horizontal pointer, or check ruler is vertical with a set square).",
            keywords: ["eye level", "parallax", "pointer", "set square"],
          },
        ],
        commonError:
          "Assuming two springs in series share the 10 N weight (5 N each) — in an end-to-end vertical chain, BOTH springs support the full 10 N load, doubling the extension and halving effective stiffness!",
      },
      {
        id: "further-forces-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "moments-hookes-law",
        marks: 5,
        question:
          "A gardener uses a rigid wooden lever to pry up a **900 N** tree stump situated **0.30 m** from a stone pivot. The gardener pushes perpendicularly downward at the far handle end **1.80 m** from the pivot. (a) Calculate the minimum downward effort force needed to just lift the stump. (b) If the stump rises by **0.05 m**, calculate how far downward the gardener's hands must push so work input equals work output. (c) Explain why a lever is called a **force multiplier** and NOT an energy multiplier.",
        hints: [
          "Apply the Principle of Moments about the stone pivot to find the effort force.",
          "Calculate work output ({{900 * 0.05}}) and set it equal to effort force × hand distance.",
          "Connect the factor by which force shrinks to the factor by which distance moved increases.",
        ],
        modelAnswer:
          "(a) Load moment of the stump = 900 × 0.30 = 270 Nm. By the Principle of Moments, effort force × 1.80 = 270 Nm, giving F = 270 ÷ 1.80 = 150 N. (b) Work output lifting the stump = 900 × 0.05 = 45 J. Setting work input equal to work output gives 150 × {{d_\"hand\"}} = 45 J, so the gardener's hands must push downward by {{d_\"hand\"}} = 45 ÷ 150 = 0.30 m (6 times farther than the stump rises). (c) A lever is a force multiplier because a small 150 N effort overcomes a 6× larger 900 N load, but it never multiplies energy because the effort must move 6× farther, keeping total work (F × d) conserved.",
        markScheme: [
          {
            point: "Calculate stump load moment = 900 × 0.30 = 270 Nm.",
            keywords: ["270"],
          },
          {
            point: "Apply Principle of Moments to find effort force = 270 ÷ 1.80 = 150 N.",
            keywords: ["150 n", "150"],
          },
          {
            point: "Calculate work output (900 × 0.05 = 45 J) or identify the 6× distance ratio (1.80 ÷ 0.30 = 6).",
            keywords: ["45 j", "6 times", "6×"],
          },
          {
            point: "Calculate hand movement distance = 45 ÷ 150 = 0.30 m.",
            keywords: ["0.30 m", "0.3 m"],
          },
          {
            point: "Explain that force is multiplied by 6× at the cost of moving 6× farther, so total energy / work stays conserved.",
            keywords: ["conserved", "never multiplies energy", "6× farther"],
          },
        ],
        commonError:
          "Thinking the stump rises 6 times higher than the handle moves — a force multiplier always trades distance for force so energy input equals energy output!",
      },
    ],
  },
];
