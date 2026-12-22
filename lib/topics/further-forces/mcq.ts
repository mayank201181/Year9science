import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER 1: Core Foundations (15 MCQs)
  // =========================================================================
  {
    id: "further-forces-m1",
    title: "MCQ Paper 1 — Forces, Graphs, Pressure & Springs Basics",
    questions: [
      {
        id: "further-forces-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "resultant-forces-newton",
        question: "Two students pull a trolley in opposite directions along a straight track: 120 N to the right and 45 N to the left. What is the **resultant force** on the trolley?",
        options: [
          "75 N to the right",
          "75 N to the left",
          "165 N to the right",
          "165 N to the left",
        ],
        answerIndex: 0,
        explanation:
          "Opposing forces subtract: 120 N − 45 N = 75 N, acting in the direction of the larger force (**to the right**). Adding 120 + 45 = 165 N only applies if both forces pull the same way.",
        hints: [
          "Opposite forces cancel each other out, so subtract the smaller from the larger.",
          "The resultant points in the direction of the stronger pull.",
        ],
      },
      {
        id: "further-forces-m1-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "A car travels along a straight, level motorway at a **constant velocity** of 25 m/s. Its engine produces a forward driving force of 1400 N. What is the total backward resistive force (air resistance + friction)?",
        options: ["0 N", "1400 N", "2800 N", "35 000 N"],
        answerIndex: 1,
        explanation:
          "By Newton's First Law, constant velocity means **zero resultant force** (balanced forces). Therefore total backward drag must exactly equal the 1400 N forward driving force.",
        hints: [
          "Constant velocity means acceleration is zero — what does that tell you about the resultant force?",
          "If forces are balanced, forward thrust equals total backward drag.",
        ],
      },
      {
        id: "further-forces-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "A resultant force of 60 N acts on a 15 kg crate resting on smooth ice. What is the crate's acceleration?",
        options: ["0.25 m/s²", "45 m/s²", "4.0 m/s²", "900 m/s²"],
        answerIndex: 2,
        explanation:
          "Rearranging Newton's Second Law ({{F = m * a}}) gives {{a = F / m = 60 / 15 = 4.0}} m/s². Dividing 15 by 60 gives 0.25, which inverts the formula.",
        hints: [
          "Use Newton's Second Law: {{F = m * a}}.",
          "Rearrange to {{a = F / m}} and divide 60 N by 15 kg.",
        ],
      },
      {
        id: "further-forces-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "resultant-forces-newton",
        question: "A student has a mass of 50 kg. Taking Earth's gravitational field strength as {{g = 10 \"N/kg\"}}, what is the student's **weight**?",
        options: ["5.0 N", "50 N", "50 kg", "500 N"],
        answerIndex: 3,
        explanation:
          "Weight is a force measured in newtons: {{W = m * g = 50 * 10 = 500}} N. 50 kg is the student's mass, not weight.",
        hints: [
          "Weight is calculated using {{W = m * g}} and is measured in newtons (N).",
        ],
      },
      {
        id: "further-forces-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "motion-graphs",
        question: "On a **distance–time** graph, what does a straight **horizontal** line indicate?",
        options: [
          "The object is stationary",
          "The object moves at constant speed",
          "The object is accelerating steadily",
          "The object is decelerating steadily",
        ],
        answerIndex: 0,
        explanation:
          "A horizontal line on a **distance–time** graph shows that distance is not changing as time passes, so gradient = 0 and the object is **stationary**.",
        hints: [
          "Check the y-axis: it is DISTANCE, not velocity.",
          "If distance stays at the same value while time ticks on, is the object moving?",
        ],
      },
      {
        id: "further-forces-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "motion-graphs",
        question: "A cyclist rides 360 m along a straight path in 24 s. What is the cyclist's average speed?",
        options: ["12 m/s", "15 m/s", "336 m/s", "8640 m/s"],
        answerIndex: 1,
        explanation:
          "Average speed = distance ÷ time = {{360 / 24 = 15}} m/s. Multiplying 360 × 24 = 8640 misuses the formula.",
        hints: [
          "Use {{v = d / t}}.",
        ],
      },
      {
        id: "further-forces-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "A car accelerates uniformly from 4.0 m/s to 22 m/s in 6.0 s. What is its acceleration?",
        options: ["1.5 m/s²", "3.7 m/s²", "3.0 m/s²", "4.3 m/s²"],
        answerIndex: 2,
        explanation:
          "Acceleration = {{(v - u) / t = (22 - 4) / 6 = 18 / 6 = 3.0}} m/s². Dividing 22 by 6 (3.7) forgets to subtract the starting velocity 4 m/s.",
        hints: [
          "Find the CHANGE in velocity first: {{v - u = 22 - 4}}.",
          "Divide the change in velocity by the time (6.0 s).",
        ],
      },
      {
        id: "further-forces-m1-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "motion-graphs",
        question: "What physical quantity is represented by the **area underneath a velocity–time graph**?",
        options: [
          "The average acceleration",
          "The final velocity reached",
          "The resultant force applied",
          "The total distance travelled",
        ],
        answerIndex: 3,
        explanation:
          "Because velocity (m/s) × time (s) = metres (m), the **area under a velocity–time graph** equals the **total distance travelled**.",
        hints: [
          "Think about multiplying the y-axis unit (m/s) by the x-axis unit (s).",
        ],
      },
      {
        id: "further-forces-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "A heavy crate exerts a downward force of 800 N across a flat contact area of {{0.40 \"m\"^2}}. What pressure does it exert on the floor?",
        options: ["2000 Pa", "320 Pa", "800 Pa", "4000 Pa"],
        answerIndex: 0,
        explanation:
          "Pressure = force ÷ area = {{800 / 0.40 = 2000}} Pa (N/m²). Multiplying 800 × 0.40 = 320 incorrectly multiplies force and area.",
        hints: [
          "Use {{P = F / A}}.",
          "Divide 800 N by {{0.40 \"m\"^2}}.",
        ],
      },
      {
        id: "further-forces-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "Why does a sharp kitchen knife slice vegetables far more easily than a blunt knife pushed with the exact same force?",
        options: [
          "The sharp blade increases the downward gravitational force on the food",
          "The sharp edge has a tiny area, creating a much higher cutting pressure",
          "The sharp metal conducts heat faster to melt the vegetable skin",
          "The sharp blade spreads the force over a wider area to lower pressure",
        ],
        answerIndex: 1,
        explanation:
          "Since {{P = F / A}}, concentrating the same pushing force onto a tiny blade-edge area produces an enormously higher **pressure**, easily slicing through the food.",
        hints: [
          "Compare the contact area of a sharp edge versus a thick blunt edge.",
          "When area {{A}} gets very small in {{P = F / A}}, what happens to {{P}}?",
        ],
      },
      {
        id: "further-forces-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "Three identical small holes are punched vertically down the side of a tall water bottle (top, middle and bottom). Which jet leaves the bottle at the **greatest speed**, and why?",
        options: [
          "The top hole, because atmospheric air pushes down directly on the water",
          "All three leave equally fast, because water pressure is identical everywhere",
          "The bottom hole, because liquid pressure increases with depth below the surface",
          "The middle hole, because gravity pulls sideways most strongly at half height",
        ],
        answerIndex: 2,
        explanation:
          "Liquid pressure increases with **depth** because there is a greater weight of water pressing down from above, forcing water out of the lowest hole at the highest speed.",
        hints: [
          "Which hole has the greatest column of water pressing down above it?",
          "Higher liquid pressure pushes water sideways out of the hole faster.",
        ],
      },
      {
        id: "further-forces-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "A student applies a perpendicular force of 35 N to a door handle situated 0.40 m from the hinges. What is the **moment** produced about the hinges?",
        options: ["8.75 Nm", "35.4 Nm", "87.5 Nm", "14 Nm"],
        answerIndex: 3,
        explanation:
          "Moment = force × perpendicular distance from pivot = {{35 * 0.40 = 14}} Nm. Dividing 35 by 0.40 gives 87.5, using the formula backwards.",
        hints: [
          "Use {{M = F * d}}.",
          "Multiply 35 N by 0.40 m.",
        ],
      },
      {
        id: "further-forces-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "A 300 N child sits 2.0 m to the left of a seesaw's pivot. How far to the right of the pivot must a 600 N parent sit so the seesaw balances?",
        options: ["1.0 m", "2.0 m", "4.0 m", "0.5 m"],
        answerIndex: 0,
        explanation:
          "Anticlockwise moment = {{300 * 2.0 = 600}} Nm. For balance, clockwise moment = {{600 * d = 600}} Nm, giving {{d = 1.0}} m. Twice the weight needs half the distance!",
        hints: [
          "Calculate the child's anticlockwise moment ({{300 * 2.0}}).",
          "Set {{600 * d}} equal to that moment and solve for {{d}}.",
        ],
      },
      {
        id: "further-forces-m1-q14",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "moments-hookes-law",
        question: "A helical spring has an unstretched length of 10 cm. When a weight hangs from it, its total length becomes 18 cm. What is the **extension** of the spring?",
        options: ["10 cm", "8 cm", "18 cm", "28 cm"],
        answerIndex: 1,
        explanation:
          "Extension is the extra length stretched beyond the original unstretched length: {{18 - 10 = 8}} cm. Using 18 cm (total length) is a common mistake.",
        hints: [
          "Extension = stretched length − original unstretched length.",
        ],
      },
      {
        id: "further-forces-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "A spring with spring constant {{k = 50 \"N/m\"}} is stretched elastically by an extension of 0.12 m. Using Hooke's Law ({{F = k * e}}), what force was applied?",
        options: ["4.2 N", "12 N", "6.0 N", "417 N"],
        answerIndex: 2,
        explanation:
          "By Hooke's Law, {{F = k * e = 50 * 0.12 = 6.0}} N. Dividing 50 by 0.12 gives 417 N, rearranging incorrectly.",
        hints: [
          "Substitute directly into {{F = k * e}}.",
          "Multiply 50 N/m by 0.12 m.",
        ],
      },
      {
        id: "further-forces-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "resultant-forces-newton",
        question: "Which pair correctly matches a **scalar** quantity (magnitude only) with a **vector** quantity (magnitude and direction)?",
        options: [
          "Scalar: velocity — Vector: speed",
          "Scalar: weight — Vector: mass",
          "Scalar: acceleration — Vector: distance",
          "Scalar: speed — Vector: velocity",
        ],
        answerIndex: 3,
        explanation:
          "**Speed** is a scalar (size only, e.g. 12 m/s), whereas **velocity** is a vector because it specifies both speed and direction (e.g. 12 m/s north). A common trap is swapping weight and mass — weight is a gravitational force (vector) while mass is a scalar.",
        hints: [
          "Ask which quantity needs a compass direction (like north or downward) to be fully described.",
        ],
      },
      {
        id: "further-forces-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "motion-graphs",
        question: "On a **distance–time** graph, what does a straight diagonal line sloping **downward** back toward the time axis represent?",
        options: [
          "Moving back toward the starting point at constant speed",
          "Slowing down steadily until coming to a complete stop",
          "Standing completely stationary at a fixed distance",
          "Accelerating rapidly away from the starting point",
        ],
        answerIndex: 0,
        explanation:
          "Because the y-axis is **distance**, a straight line sloping downward shows distance decreasing at a steady rate — meaning the object is **returning toward the start at constant speed**. Picking slowing down steadily confuses this with a velocity–time graph!",
        hints: [
          "Check the y-axis label: distance is getting smaller at a steady rate.",
        ],
      },
      {
        id: "further-forces-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "Why are heavy hiking backpacks designed with **wide padded shoulder straps** instead of thin cord straps?",
        options: [
          "Wide straps reduce the total downward weight of the packed bag",
          "Wide straps concentrate the weight onto a smaller area for grip",
          "Wide straps spread the same weight over a larger area to lower pressure",
          "Wide straps cancel out Earth's gravitational pull on the shoulders",
        ],
        answerIndex: 2,
        explanation:
          "Using {{P = F / A}}, widening the straps keeps the bag's downward force {{F}} the same while increasing contact area {{A}}, which reduces the **pressure** on your shoulders so they do not bruise. A common misconception is thinking wide straps actually make the bag lighter (less weight).",
        hints: [
          "Does switching strap width change the weight of the items inside the bag?",
          "In {{P = F / A}}, what happens to pressure when area {{A}} increases?",
        ],
      },
      {
        id: "further-forces-m1-q19",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "pressure-solids-fluids",
        question: "What directly causes the **gas pressure** pushing outward on the inner walls of an inflated football?",
        options: [
          "Gravity pulling trapped air particles downward onto the ground",
          "Fast-moving air particles repeatedly colliding with the inner walls",
          "Elastic bonds stretching between stationary air molecules inside",
          "Outside atmospheric air pulling outward on the leather panels",
        ],
        answerIndex: 1,
        explanation:
          "Gas pressure is produced by fast-moving gas particles **colliding** with the inner walls of their container and exerting tiny forces across the wall area. Thinking gas particles sit still or that outside air pulls outward misses the kinetic particle model completely.",
        hints: [
          "Think about how gas particles move inside a sealed ball and interact with the walls.",
        ],
      },
      {
        id: "further-forces-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "A steel coil spring undergoes **elastic deformation** when a 4.0 N weight is hung from it. What happens immediately after the weight is removed?",
        options: [
          "It remains permanently stretched at its new longer length",
          "It shrinks permanently shorter than its original unstretched length",
          "Its spring constant drops permanently to zero newtons per metre",
          "It returns completely to its exact original unstretched length",
        ],
        answerIndex: 3,
        explanation:
          "In **elastic deformation**, an object **returns to its exact original length** once the stretching force is removed. Choosing that it stays permanently stretched confuses elastic deformation with **plastic (inelastic) deformation**.",
        hints: [
          "Contrast the two types of deformation: elastic vs plastic (inelastic).",
          "Does an elastic spring recover its starting length after unloading?",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER 2: Applied Mechanisms & Graphs (15 MCQs)
  // =========================================================================
  {
    id: "further-forces-m2",
    title: "MCQ Paper 2 — Terminal Velocity, Fluids & Equilibrium",
    questions: [
      {
        id: "further-forces-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "A skydiver falling at terminal velocity pulls the ripcord and opens their parachute. Immediately after the parachute opens, what happens to the **resultant force** and the **motion** of the skydiver?",
        options: [
          "Resultant force points downward; the skydiver accelerates downward faster",
          "Resultant force drops to zero; the skydiver instantly stops mid-air",
          "Resultant force points upward; the skydiver rockets upward toward the plane",
          "Resultant force points upward; the skydiver decelerates while still falling downward",
        ],
        answerIndex: 3,
        explanation:
          "Opening the parachute dramatically increases upward air resistance above weight, producing an **upward resultant force**. Because the skydiver is already moving fast downward, an upward force causes rapid **deceleration downward** (never upward flight!).",
        hints: [
          "Does opening a parachute change the skydiver's weight, or does it change upward air resistance?",
          "When a net force acts OPPOSITE to the direction of motion, does an object reverse instantly or decelerate?",
        ],
      },
      {
        id: "further-forces-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "An 800 kg racing car accelerates forward at {{3.5 \"m/s\"^2}} while experiencing 600 N of backward air resistance. What forward **driving force** must the engine supply?",
        options: ["3400 N", "2800 N", "2200 N", "1400 N"],
        answerIndex: 0,
        explanation:
          "First find the required resultant force: {{F_\"res\" = m * a = 800 * 3.5 = 2800}} N. Since {{F_\"res\" = F_\"engine\" - 600}}, the engine must supply {{2800 + 600 = 3400}} N to both overcome drag and accelerate the car.",
        hints: [
          "Use {{F = m * a}} to find the RESULTANT force needed first.",
          "The engine must overcome the 600 N drag AND still leave that resultant force over!",
        ],
      },
      {
        id: "further-forces-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "An astronaut of mass 60 kg travels from Earth ({{g = 10 \"N/kg\"}}) to the Moon ({{g = 1.6 \"N/kg\"}}). How do her **mass** and **weight** compare on the Moon?",
        options: [
          "Mass drops to 9.6 kg and weight drops to 96 N",
          "Mass stays 60 kg and weight drops from 600 N to 96 N",
          "Mass stays 60 kg and weight stays 600 N everywhere",
          "Mass rises to 96 kg and weight drops to 60 N",
        ],
        answerIndex: 1,
        explanation:
          "Mass measures the amount of matter (60 kg) and never changes with location. Weight depends on gravity ({{W = m * g}}), falling from {{60 * 10 = 600}} N on Earth to {{60 * 1.6 = 96}} N on the Moon.",
        hints: [
          "Does the amount of matter in your body change when you land on the Moon?",
          "Calculate {{W = 60 * 1.6}} for her Moon weight.",
        ],
      },
      {
        id: "further-forces-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "A footballer's boot kicks a stationary football forward with a force of 250 N. According to **Newton's Third Law**, what is the exact interaction-pair force?",
        options: [
          "Gravity pulls the football downward with a force of 250 N",
          "Air resistance pushes the football backward with a force of 250 N",
          "The football exerts a backward force of 250 N on the footballer's boot",
          "Friction from the grass pushes the football forward with 250 N",
        ],
        answerIndex: 2,
        explanation:
          "A Newton's Third Law pair always involves the **same two objects** (boot and ball) exerting **equal and opposite forces of the same contact type** on each other.",
        hints: [
          "Swap the two objects in 'boot pushes ball'.",
          "Newton's Third Law forces are equal in magnitude, opposite in direction, and act on TWO DIFFERENT objects.",
        ],
      },
      {
        id: "further-forces-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "A velocity–time graph shows a flat horizontal line at **16 m/s** from {{t = 5 \"s\"}} to {{t = 20 \"s\"}}. How far does the object travel during this 15-second interval?",
        options: ["0 m", "1.07 m", "80 m", "240 m"],
        answerIndex: 3,
        explanation:
          "A horizontal line at 16 m/s on a velocity–time graph means constant velocity of 16 m/s. Distance = area of rectangle = {{16 * (20 - 5) = 16 * 15 = 240}} m. Choosing 0 m confuses it with a distance–time graph!",
        hints: [
          "Check the graph type: this is a VELOCITY–time graph, so a flat line at 16 m/s means steady motion!",
          "Find the area of the rectangle of height 16 m/s and width (20 − 5) = 15 s.",
        ],
      },
      {
        id: "further-forces-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "A racing car accelerates uniformly from rest (0 m/s) to 24 m/s in 8.0 s. What is the **distance travelled** during these 8.0 seconds?",
        options: ["96 m", "192 m", "3.0 m", "48 m"],
        answerIndex: 0,
        explanation:
          "On a velocity–time graph, uniform acceleration from 0 to 24 m/s over 8 s forms a triangle. Area = {{1/2 * \"base\" * \"height\" = 0.5 * 8 * 24 = 96}} m. Choosing 192 m forgot the factor of {{1/2}} (rectangle instead of triangle).",
        hints: [
          "Sketch the velocity–time graph: it goes straight from (0, 0) up to (8, 24) — a triangle!",
          "Calculate the triangle's area: {{1/2 * 8 * 24}}.",
        ],
      },
      {
        id: "further-forces-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "A train slows down uniformly from 25 m/s to 5.0 m/s in 4.0 s as it approaches a station. What is its acceleration?",
        options: ["+5.0 m/s²", "−5.0 m/s²", "−6.25 m/s²", "−7.5 m/s²"],
        answerIndex: 1,
        explanation:
          "Using {{a = (v - u) / t = (5 - 25) / 4 = -20 / 4 = -5.0}} m/s². The minus sign shows deceleration (velocity decreasing by 5.0 m/s every second).",
        hints: [
          "Here initial velocity {{u = 25}} m/s and final velocity {{v = 5.0}} m/s.",
          "Compute {{(v - u) / t}} and keep careful track of the sign.",
        ],
      },
      {
        id: "further-forces-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "On a **distance–time** graph, a plotted line curves smoothly upward so that its gradient gets **steeper and steeper** as time increases. What is the object doing?",
        options: [
          "Moving at a steady high speed",
          "Slowing down to a complete stop",
          "Accelerating (its speed is increasing)",
          "Travelling backward toward the origin",
        ],
        answerIndex: 2,
        explanation:
          "On a distance–time graph, **gradient = speed**. A curve getting steeper means the gradient is increasing, so the object's speed is increasing (**accelerating**).",
        hints: [
          "What does the gradient of a distance–time graph represent?",
          "If the slope becomes steeper over time, is speed increasing or decreasing?",
        ],
      },
      {
        id: "further-forces-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "An elephant weighs 40 000 N and stands evenly on all **four** feet. Each foot has a contact area of {{0.10 \"m\"^2}}. What pressure does the elephant exert on the ground?",
        options: ["16 000 Pa", "400 000 Pa", "200 000 Pa", "100 000 Pa"],
        answerIndex: 3,
        explanation:
          "Total contact area of 4 feet = {{4 * 0.10 = 0.40 \"m\"^2}}. Pressure = {{(40 000) / 0.40 = 100 000}} Pa (100 kPa). Choosing 400 000 Pa forgets to multiply by 4 feet!",
        hints: [
          "Count how many feet touch the ground: multiply {{0.10 \"m\"^2}} by 4 first!",
          "Divide 40 000 N by the total contact area.",
        ],
      },
      {
        id: "further-forces-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "Why does leaving a sealed rigid aerosol can (with only gas left inside) in a hot parked car cause the gas pressure inside the can to rise dangerously?",
        options: [
          "Gas particles move faster and collide more frequently and harder with the walls",
          "Heating creates extra gas molecules inside the sealed metal container",
          "Gas particles swell up and become heavier as their temperature rises",
          "Metal walls shrink inward while gas particles slow down and clump together",
        ],
        answerIndex: 0,
        explanation:
          "Heating increases the average kinetic energy of the trapped gas particles, so they move faster and strike the fixed inner walls **more frequently and with greater force**, raising pressure.",
        hints: [
          "Remember the container is sealed, so the number and size of gas particles cannot change.",
          "How does higher temperature change particle speed and wall collisions?",
        ],
      },
      {
        id: "further-forces-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "As a mountaineer climbs higher up Mount Everest, how and why does **atmospheric pressure** change?",
        options: [
          "It increases because the mountaineer gets closer to solar radiation",
          "It decreases because there is less weight of air above and air is less dense",
          "It stays constant at 101 kPa at every height above sea level",
          "It increases because colder air always compresses into higher pressure",
        ],
        answerIndex: 1,
        explanation:
          "Atmospheric pressure comes from the weight of the air column overhead. At higher altitude there is **less air above** and lower air density, so fewer collisions occur per second and atmospheric pressure **decreases**.",
        hints: [
          "What causes atmospheric pressure in the first place?",
          "Is there more air above you at sea level or on an 8849 m mountain summit?",
        ],
      },
      {
        id: "further-forces-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "On a balanced uniform 2.0 m beam pivoted at its centre, two weights hang on the left: 20 N at 0.30 m and 15 N at 0.40 m from the pivot. A single weight {{F}} hangs 0.60 m to the right of the pivot. What is {{F}}?",
        options: ["7.2 N", "14 N", "20 N", "35 N"],
        answerIndex: 2,
        explanation:
          "Total anticlockwise moment = {{(20 * 0.30) + (15 * 0.40) = 6.0 + 6.0 = 12}} Nm. For balance, {{F * 0.60 = 12}}, so {{F = 12 / 0.60 = 20}} N.",
        hints: [
          "Calculate BOTH anticlockwise moments separately and ADD them together.",
          "Set {{F * 0.60}} equal to that total anticlockwise moment.",
        ],
      },
      {
        id: "further-forces-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "Why does using a **longer spanner** make it easier to loosen a stubbornly rusted nut?",
        options: [
          "A longer handle reduces friction between the metal threads of the nut",
          "A longer handle makes the required turning moment smaller than before",
          "A longer handle stores elastic potential energy inside the steel bolt",
          "A longer perpendicular distance produces the same moment using a smaller force",
        ],
        answerIndex: 3,
        explanation:
          "The nut still requires the same turning moment {{M}}, but since {{M = F * d}}, increasing the perpendicular distance {{d}} from the pivot means you need a **smaller applied force** {{F}}.",
        hints: [
          "Does the nut's stiffness (needed turning moment) change when you switch spanners?",
          "Look at {{F = M / d}}: what happens to {{F}} when {{d}} increases?",
        ],
      },
      {
        id: "further-forces-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "A spring has an unstretched length of 14 cm. Hanging a 12 N load stretches it to a total length of 22 cm (within its elastic limit). What is its **spring constant** {{k}}?",
        options: ["150 N/m", "54.5 N/m", "1.5 N/m", "85.7 N/m"],
        answerIndex: 0,
        explanation:
          "Extension {{e = 22 - 14 = 8 \"cm\" = 0.08 \"m\"}}. Spring constant {{k = F / e = 12 / 0.08 = 150}} N/m. Choosing 54.5 N/m uses total length (0.22 m) instead of extension; 1.5 N/m forgets to convert cm to m.",
        hints: [
          "First subtract the original 14 cm length from 22 cm to find the extension.",
          "Convert the extension from cm to metres (÷ 100), then calculate {{k = F / e}}.",
        ],
      },
      {
        id: "further-forces-m2-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "A student keeps adding slotted masses to a steel spring past its **limit of proportionality** and **elastic limit**. What two observations will they make?",
        options: [
          "The force–extension graph stays straight and the spring snaps back to original length",
          "The force–extension graph curves and the spring remains permanently stretched",
          "The spring constant becomes infinite and extension drops back down to zero",
          "The force drops to zero while the spring shrinks shorter than its original length",
        ],
        answerIndex: 1,
        explanation:
          "Past the limit of proportionality, Hooke's Law fails so the force–extension graph **curves**; past the elastic limit, **plastic (inelastic) deformation** occurs so the spring is **permanently stretched**.",
        hints: [
          "What shape is a Hooke's Law graph BEFORE vs AFTER the limit of proportionality?",
          "What does plastic (inelastic) deformation mean when the masses are removed?",
        ],
      },
      {
        id: "further-forces-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "A space probe drifts through deep space at **4000 m/s** far from any planets or stars. Its thruster engines are switched **completely off**. What happens to the probe's motion?",
        options: [
          "It slows down steadily and stops once its forward push runs out",
          "It halts instantly the exact moment engine thrust drops to zero",
          "It continues at a constant 4000 m/s in the same straight line",
          "It accelerates faster because no air resistance holds it back",
        ],
        answerIndex: 2,
        explanation:
          "With zero thrust and no friction or drag in deep space, the resultant force is zero ({{F_\"res\" = 0}}). By **Newton's First Law**, a moving object with balanced forces continues at **constant velocity** (4000 m/s in a straight line). Thinking it slows down and stops is an everyday friction trap from Earth!",
        hints: [
          "Is there any air resistance or friction acting on the probe in deep space?",
          "Apply Newton's First Law when resultant force is zero.",
        ],
      },
      {
        id: "further-forces-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "On a **distance–time** graph, a straight line rises smoothly from ({{t = 4 \"s\"}}, {{d = 20 \"m\"}}) to ({{t = 14 \"s\"}}, {{d = 100 \"m\"}}). What is the object's constant speed during this interval?",
        options: ["5.7 m/s", "7.1 m/s", "10 m/s", "8.0 m/s"],
        answerIndex: 3,
        explanation:
          "Speed equals the gradient of a distance–time graph: {{Delta d / Delta t = (100 - 20) / (14 - 4) = 80 / 10 = 8.0}} m/s. Picking 10 m/s forgets to subtract the starting distance 20 m, while 7.1 m/s divides 100 by 14 without finding rise ÷ run.",
        hints: [
          "On a distance–time graph, speed = gradient = change in distance ÷ change in time.",
          "Subtract BOTH starting values: {{100 - 20}} divided by {{14 - 4}}.",
        ],
      },
      {
        id: "further-forces-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "A student seals the nozzle of an air-filled syringe and slowly pushes the plunger inward until the air volume halves while **temperature stays constant**. Why does the gas pressure double?",
        options: [
          "The same particles occupy half the space and hit the walls twice as often",
          "Pushing the plunger doubles the average speed of every air particle",
          "Compressing the syringe creates twice as many new gas molecules inside",
          "Each air particle swells to twice its diameter against the plastic walls",
        ],
        answerIndex: 0,
        explanation:
          "Halving the volume at constant temperature doubles the number of particles per unit volume, so particles **collide with the walls twice as frequently**, doubling pressure. A classic trap is claiming particles move faster — at constant temperature, average particle speed does NOT change!",
        hints: [
          "Because temperature is constant, does the average speed of the gas particles change?",
          "With the same number of particles packed into half the space, how does collision frequency change?",
        ],
      },
      {
        id: "further-forces-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "A scuba diver checks a pressure gauge at a depth of **15 m** in a freshwater lake, and later at the exact same depth of **15 m** in denser seawater. How do the two liquid pressure readings compare?",
        options: [
          "Fresh water gives higher pressure because pure water flows faster",
          "Both readings are identical because the depth is 15 m in both places",
          "Seawater gives higher pressure because a denser liquid weighs more above",
          "Both readings are zero because liquid pressure only acts at the seabed",
        ],
        answerIndex: 2,
        explanation:
          "Liquid pressure increases with **both depth and liquid density**. At the same 15 m depth, denser seawater has a greater weight of liquid pressing down on every square metre, producing higher pressure. Assuming both readings are identical ignores the role of liquid density!",
        hints: [
          "Recall the two factors that control pressure inside a liquid.",
          "Compare the weight of a 15 m column of salty seawater versus fresh water.",
        ],
      },
      {
        id: "further-forces-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "On a uniform seesaw pivoted at its centre, a **250 N** weight sits **1.4 m** to the left of the pivot, while a **400 N** weight sits **0.80 m** to the right. What happens to the seesaw?",
        options: [
          "It tips clockwise because 400 N is a heavier weight than 250 N",
          "It tips anticlockwise because 350 Nm left exceeds 320 Nm right",
          "It stays balanced horizontally because greater distance cancels weight",
          "It tips clockwise because the right-hand moment equals 500 Nm",
        ],
        answerIndex: 1,
        explanation:
          "Anticlockwise moment = {{250 * 1.4 = 350}} Nm; clockwise moment = {{400 * 0.80 = 320}} Nm. Because the anticlockwise moment is larger (by 30 Nm), the seesaw **tips anticlockwise** (left side drops). Guessing clockwise falls into the trap of looking only at the larger force (400 N) without multiplying by distance!",
        hints: [
          "Calculate the anticlockwise moment ({{250 * 1.4}}) and clockwise moment ({{400 * 0.80}}) separately.",
          "Compare the two moments — the larger moment decides the direction of turn.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER 3: Stretch & Exam Mastery (15 MCQs)
  // =========================================================================
  {
    id: "further-forces-m3",
    title: "MCQ Paper 3 — Multi-Step & Exam Mastery",
    questions: [
      {
        id: "further-forces-m3-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "resultant-forces-newton",
        question: "Which description matches the **velocity–time graph** of a skydiver from jump-out, through first terminal velocity, parachute opening, to their second slower terminal velocity?",
        options: [
          "A single straight diagonal line rising forever until touching the ground",
          "A curve rising to a flat line, then dropping straight to zero velocity mid-air",
          "A curve flattening to a high plateau, dropping steeply, then flattening to a lower plateau",
          "A horizontal line from start to finish because weight never changes during the fall",
        ],
        answerIndex: 2,
        explanation:
          "Acceleration starts high (steep curve) and drops to zero (flat high plateau = first terminal velocity). Opening the chute causes rapid deceleration (steep downward drop), then air resistance balances weight again at a lower constant speed (lower flat plateau).",
        hints: [
          "Remember: constant terminal velocity appears as a HORIZONTAL line on a velocity–time graph.",
          "Opening the chute slows the skydiver to a LOWER non-zero landing speed — not zero!",
        ],
      },
      {
        id: "further-forces-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "resultant-forces-newton",
        question: "Two tugboats pull a 2000 kg harbour barge forward along the same straight line with forces of 1800 N and 1400 N. Water drag opposes the barge with 1200 N. What is the barge's acceleration?",
        options: ["2.2 m/s²", "1.6 m/s²", "0.6 m/s²", "1.0 m/s²"],
        answerIndex: 3,
        explanation:
          "Total forward force = {{1800 + 1400 = 3200}} N. Resultant force = {{3200 - 1200 = 2000}} N. Acceleration = {{F / m = 2000 / 2000 = 1.0}} m/s².",
        hints: [
          "Add both forward tugboat pulls first, then subtract the 1200 N water drag.",
          "Divide the resultant force by the 2000 kg mass.",
        ],
      },
      {
        id: "further-forces-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "resultant-forces-newton",
        question: "A 10 kg bowling ball and a 0.01 kg feather are released simultaneously inside a giant evacuated vacuum chamber. Why do they hit the floor at the **exact same instant**?",
        options: [
          "With zero drag, resultant force is mg, so a = mg/m = g for every mass",
          "Gravity switches off inside a vacuum so both float down at the same rate",
          "The vacuum exerts an extra downward force on the feather to match the ball",
          "Both objects have the exact same weight when air molecules are pumped out",
        ],
        answerIndex: 0,
        explanation:
          "Although the bowling ball has 1000× more weight, it also has 1000× more mass (inertia). With zero air resistance, {{a = F / m = (m * g) / m = g}}, so every object accelerates identically at {{g}}!",
        hints: [
          "Substitute {{F = W = m * g}} into Newton's Second Law {{a = F / m}}.",
          "Watch what happens to mass {{m}} in the fraction {{(m * g) / m}}!",
        ],
      },
      {
        id: "further-forces-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "motion-graphs",
        question: "An athlete sprints 100 m in 10 s, rests completely still for 10 s, and then walks another 100 m in 30 s. What is the athlete's **overall average speed** for the entire 50-second session?",
        options: ["6.7 m/s", "4.0 m/s", "5.0 m/s", "4.4 m/s"],
        answerIndex: 1,
        explanation:
          "Overall average speed = total distance ÷ total time (including the rest!) = {{(100 + 0 + 100) / (10 + 10 + 30) = 200 / 50 = 4.0}} m/s. Leaving out the 10 s rest gives 5.0 m/s, and averaging stage speeds (10 and 3.33) gives 6.7 m/s — both classic traps!",
        hints: [
          "Overall average speed ALWAYS equals total distance divided by TOTAL time (including stops!).",
          "Total distance = 200 m; total time = 10 + 10 + 30 = 50 s.",
        ],
      },
      {
        id: "further-forces-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "motion-graphs",
        question: "A shuttle accelerates uniformly from 0 to 16 m/s in 8.0 s, cruises at 16 m/s for 12 s, and brakes uniformly to 0 m/s in 4.0 s. What **total distance** does it cover?",
        options: ["192 m", "384 m", "288 m", "320 m"],
        answerIndex: 2,
        explanation:
          "Area under the v–t graph = Triangle 1 ({{0.5 * 8 * 16 = 64}} m) + Rectangle ({{12 * 16 = 192}} m) + Triangle 2 ({{0.5 * 4 * 16 = 32}} m) = {{64 + 192 + 32 = 288}} m.",
        hints: [
          "Slice the velocity–time graph into 3 sections: left triangle, middle rectangle, right triangle.",
          "Calculate each area separately and sum them: 64 + 192 + 32.",
        ],
      },
      {
        id: "further-forces-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "motion-graphs",
        question: "A boat already moving at 6.0 m/s accelerates uniformly to 18 m/s over a 5.0 s period. How far does the boat travel during those 5.0 seconds?",
        options: ["30 m", "45 m", "90 m", "60 m"],
        answerIndex: 3,
        explanation:
          "The region under the velocity–time graph from 6 m/s to 18 m/s over 5 s is a trapezium: area = {{1/2 * (6 + 18) * 5 = 12 * 5 = 60}} m (or rectangle {{6 * 5 = 30}} m + triangle {{0.5 * 5 * 12 = 30}} m = 60 m).",
        hints: [
          "Do NOT use a triangle starting from zero — the boat starts at 6.0 m/s!",
          "Split the area into a rectangle (6 × 5) plus a triangle on top (0.5 × 5 × 12).",
        ],
      },
      {
        id: "further-forces-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "Two cars start from rest together at {{t = 0}}. On the same velocity–time graph, Car A's straight line is **steeper** than Car B's straight line over the first 6 seconds. Which statement is true?",
        options: [
          "Car A has a larger acceleration and covers more distance in the first 6 s",
          "Car B has a larger acceleration because its line stays closer to the time axis",
          "Both cars travel the exact same distance because both run for 6 seconds",
          "Car A is slowing down while Car B is travelling at a constant speed",
        ],
        answerIndex: 0,
        explanation:
          "On a velocity–time graph, a steeper upward line means a larger gradient (**greater acceleration**), and because Car A's line sits higher throughout the 6 s, the triangular **area** underneath it (**distance travelled**) is also larger.",
        hints: [
          "Compare both the GRADIENT (acceleration) and the AREA UNDER THE LINE (distance) for A vs B.",
          "A higher, steeper line on a velocity–time graph has both a larger gradient and a bigger triangular area underneath.",
        ],
      },
      {
        id: "further-forces-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pressure-solids-fluids",
        question: "A solid rectangular steel block weighs 800 N and has dimensions {{0.50 \"m\" * 0.20 \"m\" * 0.10 \"m\"}}. What is the **maximum** pressure it can exert when resting flat on a workbench?",
        options: ["8000 Pa", "40 000 Pa", "16 000 Pa", "80 000 Pa"],
        answerIndex: 1,
        explanation:
          "Maximum pressure occurs on the **smallest face area**: {{0.20 * 0.10 = 0.02 \"m\"^2}}. Therefore {{P_\"max\" = 800 / 0.02 = 40 000}} Pa (40 kPa). Resting on the largest face ({{0.10 \"m\"^2}}) gives the minimum pressure (8000 Pa).",
        hints: [
          "To MAXIMISE pressure {{P = F / A}}, should you rest the block on its smallest face or its largest face?",
          "Multiply the two shortest dimensions (0.20 m × 0.10 m) for the smallest area, then divide 800 N by it.",
        ],
      },
      {
        id: "further-forces-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pressure-solids-fluids",
        question: "A thumb pushes a drawing pin with a force of 15 N. The pin's flat head has area {{0.5 \"cm\"^2}}. What is the pressure on the thumb in **pascals (N/m²)**?",
        options: ["30 Pa", "3000 Pa", "300 000 Pa", "75 000 Pa"],
        answerIndex: 2,
        explanation:
          "First find pressure in N/cm²: {{15 / 0.5 = 30}} N/cm². Because {{1 \"m\"^2 = 10 000 \"cm\"^2}}, multiply by 10 000: {{30 * 10 000 = 300 000}} Pa (equivalently {{0.5 \"cm\"^2 = 0.00005 \"m\"^2}}, {{15 / 0.00005 = 300 000}} Pa).",
        hints: [
          "Remember {{1 \"m\"^2 = 10 000 \"cm\"^2}}, NOT 100 cm²!",
          "Find N/cm² first (15 ÷ 0.5 = 30 N/cm²), then multiply by 10 000 to get N/m² (Pa).",
        ],
      },
      {
        id: "further-forces-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "Why must a deep-sea exploration submersible be built with thick, curved titanium walls rather than thin flat glass panes?",
        options: [
          "Seawater pressure drops to zero at great depths, pulling walls outward",
          "Water only pushes downward on the roof, leaving the sides unstressed",
          "Cold water turns liquid pressure into solid friction along the exterior",
          "Liquid pressure becomes immense at great depth and pushes inward in every direction",
        ],
        answerIndex: 3,
        explanation:
          "At extreme ocean depths, the colossal weight of dense seawater overhead creates huge hydrostatic pressure pushing **inward equally from all directions**; thick spherical/curved titanium shells resist crushing forces safely.",
        hints: [
          "Think about the two properties of liquid pressure: how it varies with depth AND which directions it acts in.",
          "At great ocean depths, does water push only downward on top, or inward from every side?",
        ],
      },
      {
        id: "further-forces-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pressure-solids-fluids",
        question: "In a hydraulic brake system, an incompressible oil transmits pressure equally to every piston. A driver pushes a {{5.0 \"cm\"^2}} master piston with 40 N. What output force is produced on a {{60 \"cm\"^2}} brake piston?",
        options: ["480 N", "8.0 N", "200 N", "3000 N"],
        answerIndex: 0,
        explanation:
          "Pressure in the oil = {{F_1 / A_1 = 40 / 5.0 = 8.0}} N/cm². That exact same pressure pushes the {{60 \"cm\"^2}} output piston: {{F_2 = P * A_2 = 8.0 * 60 = 480}} N (a 12× force multiplier!).",
        hints: [
          "Calculate the fluid pressure at the input piston: {{P = 40 / 5.0}} N/cm².",
          "The output piston feels the exact same pressure — multiply {{P}} by {{60 \"cm\"^2}}.",
        ],
      },
      {
        id: "further-forces-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "moments-hookes-law",
        question: "A **uniform** 6.0 m wooden plank weighs 300 N (its weight acts at its midpoint, 3.0 m from either end). It rests on a pivot placed **2.0 m from the left end**. What downward force at the far left end just balances the plank horizontally?",
        options: ["100 N", "150 N", "300 N", "450 N"],
        answerIndex: 1,
        explanation:
          "The plank's midpoint (3.0 m from left end) sits {{3.0 - 2.0 = 1.0 \"m\"}} to the right of the pivot, producing a clockwise moment of {{300 * 1.0 = 300}} Nm. A downward force {{F}} at the far left end sits 2.0 m left of the pivot: {{F * 2.0 = 300}}, so {{F = 150}} N.",
        hints: [
          "Mark the pivot at 2.0 m and the plank's weight (300 N) at its midpoint (3.0 m) — how far right of the pivot is that weight?",
          "Calculate the clockwise moment of the plank's weight ({{300 * 1.0}}), then divide by 2.0 m.",
        ],
      },
      {
        id: "further-forces-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "moments-hookes-law",
        question: "A wheelbarrow carries 450 N of wet soil whose centre of mass lies 0.40 m from the front wheel axle (the pivot). A gardener lifts straight up on the handles 1.50 m from the axle. What upward force must the gardener exert?",
        options: ["180 N", "270 N", "120 N", "1688 N"],
        answerIndex: 2,
        explanation:
          "Load moment = {{450 * 0.40 = 180}} Nm. For balance about the wheel axle, {{F_\"handles\" * 1.50 = 180}}, so {{F_\"handles\" = 180 / 1.50 = 120}} N.",
        hints: [
          "The pivot is the front wheel axle! Calculate the downward load moment: {{450 * 0.40}}.",
          "Divide that moment by the 1.50 m handle distance.",
        ],
      },
      {
        id: "further-forces-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "moments-hookes-law",
        question: "Spring A ({{k = 60 \"N/m\"}}) and Spring B ({{k = 20 \"N/m\"}}) both obey Hooke's Law when a 12 N weight hangs from each separately. How much **farther** does Spring B extend than Spring A?",
        options: ["0.20 m", "0.60 m", "0.80 m", "0.40 m"],
        answerIndex: 3,
        explanation:
          "Extension of A: {{e_A = 12 / 60 = 0.20}} m. Extension of B: {{e_B = 12 / 20 = 0.60}} m. Difference = {{0.60 - 0.20 = 0.40}} m.",
        hints: [
          "Find each spring's extension separately using {{e = F / k}}.",
          "Subtract Spring A's extension from Spring B's extension.",
        ],
      },
      {
        id: "further-forces-m3-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "On a graph with **Force (N)** on the y-axis and **Extension (m)** on the x-axis, Spring X produces a steeper straight line through the origin than Spring Y. What does this tell you?",
        options: [
          "Spring X is stiffer and has a larger spring constant k than Spring Y",
          "Spring X is stretchier and has a smaller spring constant k than Spring Y",
          "Spring X does not obey Hooke's Law whereas Spring Y obeys it",
          "Spring X has a longer original unstretched length than Spring Y",
        ],
        answerIndex: 0,
        explanation:
          "With Force on the y-axis and Extension on the x-axis, gradient = {{F / e = k}} (the spring constant). A steeper straight line means a **larger spring constant** — more newtons needed per metre of extension, so Spring X is **stiffer**.",
        hints: [
          "Calculate what rise ÷ run equals when y = Force and x = Extension.",
          "A stiffer spring needs a larger force for the same extension.",
        ],
      },
      {
        id: "further-forces-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "resultant-forces-newton",
        question: "Skydiver P (mass 90 kg) and Skydiver Q (mass 60 kg) fall through air in the exact same spread-eagle body position with identical frontal area. How do their **first terminal velocities** compare?",
        options: [
          "Both reach the same terminal velocity because gravity accelerates all masses at g",
          "Skydiver P reaches a higher terminal velocity so air drag can grow to match 900 N",
          "Skydiver Q reaches a higher terminal velocity because smaller mass cuts through air faster",
          "Both reach the same terminal velocity because air drag is capped at 600 N in free fall",
        ],
        answerIndex: 1,
        explanation:
          "Because air resistance increases with speed, **Skydiver P** (weight 900 N) must fall faster than Skydiver Q (weight 600 N) so air molecules strike harder and more frequently until upward drag finally balances 900 N. Saying both reach the same terminal velocity confuses falling in air with falling in a vacuum!",
        hints: [
          "Compare the downward weights of Skydiver P (900 N) and Skydiver Q (600 N).",
          "For upward air resistance to balance a bigger weight with the same body area, must the skydiver fall faster or slower?",
        ],
      },
      {
        id: "further-forces-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "motion-graphs",
        question: "A metro train starts from rest, accelerates uniformly to peak speed {{v}} in 10 s, cruises at {{v}} for 30 s, and brakes uniformly to rest in 10 s. The total distance covered is **800 m**. What is the peak speed {{v}}?",
        options: ["16 m/s", "26.7 m/s", "40 m/s", "20 m/s"],
        answerIndex: 3,
        explanation:
          "Total area under the velocity–time graph = triangle 1 ({{0.5 * 10 * v = 5v}}) + rectangle ({{30v}}) + triangle 2 ({{0.5 * 10 * v = 5v}}) = {{40v}}. Setting {{40v = 800}} gives {{v = 800 / 40 = 20}} m/s. Picking 16 m/s divides 800 m by 50 s, wrongly treating the whole graph as a flat rectangle!",
        hints: [
          "Express the area of each of the 3 sections (left triangle, middle rectangle, right triangle) in terms of {{v}}.",
          "Add the three areas ({{5v + 30v + 5v = 40v}}) and set equal to 800 m.",
        ],
      },
      {
        id: "further-forces-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pressure-solids-fluids",
        question: "A narrow vertical glass pipe and a huge Olympic swimming pool are both filled with fresh water to an exact depth of **2.5 m**. How does the water pressure at the bottom of the pool compare with the bottom of the pipe?",
        options: [
          "Much higher in the pool because it holds millions of kilograms more water",
          "Higher in the narrow pipe because water is squeezed tightly between its walls",
          "Exactly equal because liquid pressure depends only on depth and density",
          "Lower in the pool because the weight of water spreads over a wider floor",
        ],
        answerIndex: 2,
        explanation:
          "Liquid pressure depends strictly on vertical **depth** and **density**, never container width or total volume. Widening the pool increases both the total weight of water {{F}} and the floor area {{A}} by the exact same factor, so {{P = F / A}} is identical at 2.5 m depth. Thinking the pool has higher pressure because it holds more water is a classic hydrostatic misconception!",
        hints: [
          "If you double the width of a tank of water at the same depth, what happens to BOTH weight {{F}} and base area {{A}}?",
          "Recall the only two variables that determine liquid pressure at a given depth.",
        ],
      },
      {
        id: "further-forces-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "moments-hookes-law",
        question: "Within its limit of proportionality, a helical spring has a total length of **22 cm** under a 4.0 N load and **30 cm** under an 8.0 N load. What is its **original unstretched length**?",
        options: ["11 cm", "14 cm", "16 cm", "18 cm"],
        answerIndex: 1,
        explanation:
          "Adding an extra 4.0 N load (from 4.0 N to 8.0 N) stretches the spring by {{30 - 22 = 8}} cm. By Hooke's Law, the first 4.0 N must also have stretched it by 8 cm, so original length = {{22 - 8 = 14}} cm. Choosing 11 cm mistakenly halves the total stretched length instead of the extension!",
        hints: [
          "Find how much EXTRA extension an extra 4.0 N produces: {{30 - 22}} cm.",
          "Subtract that same extension from the 22 cm length at 4.0 N to get back to 0 N.",
        ],
      },
      {
        id: "further-forces-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "moments-hookes-law",
        question: "Two identical light springs, each with spring constant {{k = 40 \"N/m\"}}, are connected **side by side in parallel** to share a single **16 N** load equally (within their elastic limit). What is the extension of the parallel system?",
        options: ["0.20 m", "0.40 m", "0.80 m", "0.10 m"],
        answerIndex: 0,
        explanation:
          "Because the two identical springs hang side by side in parallel, each spring supports half the load: {{16 / 2 = 8.0}} N. Each spring extends by {{e = F / k = 8.0 / 40 = 0.20}} m. Picking 0.80 m confuses parallel springs with end-to-end series springs, while 0.40 m ignores that the load is shared equally!",
        hints: [
          "When two identical springs hang side by side holding 16 N together, how many newtons does EACH spring support?",
          "Apply {{e = F / k}} to one spring using its share of the load.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER 4: Scalars, Graphs, Fluids & Moments Precision (20 MCQs)
  // =========================================================================
  {
    id: "further-forces-m4",
    title: "MCQ Paper 4 — Scalars, Graphs, Fluids & Moments Precision",
    questions: [
      {
        id: "further-forces-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "resultant-forces-newton",
        question: "Which list contains **only vector** quantities (quantities with both magnitude and direction)?",
        options: [
          "Mass, temperature and distance",
          "Weight, displacement and acceleration",
          "Force, energy and velocity",
          "Speed, time and displacement",
        ],
        answerIndex: 1,
        explanation:
          "**Weight** (a gravitational force), **displacement**, and **acceleration** all have both magnitude and direction, making them vectors. Picking force, energy and velocity falls into the trap of treating energy as a vector — energy is always a scalar.",
        hints: [
          "Check every single word in each list: eliminate any list containing a scalar like mass, speed, energy, or temperature.",
        ],
      },
      {
        id: "further-forces-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "resultant-forces-newton",
        question: "A sled is pulled to the right by two huskies exerting **55 N** and **65 N**, while snow friction pulls to the left with **40 N**. What is the **resultant force** on the sled?",
        options: [
          "160 N to the right",
          "50 N to the right",
          "80 N to the left",
          "80 N to the right",
        ],
        answerIndex: 3,
        explanation:
          "Forces pointing the same way add: {{55 + 65 = 120}} N to the right. Subtracting the opposing 40 N friction gives {{120 - 40 = 80}} N **to the right**. Choosing 160 N adds friction instead of subtracting it, and 80 N to the left picks the wrong direction!",
        hints: [
          "Add the two rightward pulls together first, then subtract the opposing leftward friction.",
        ],
      },
      {
        id: "further-forces-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "A net braking force of **4800 N** decelerates a delivery van at {{3.0 \"m/s\"^2}}. What is the **mass** of the van?",
        options: ["1600 kg", "14 400 kg", "160 kg", "4803 kg"],
        answerIndex: 0,
        explanation:
          "Rearranging Newton's Second Law ({{F = m * a}}) for mass gives {{m = F / a = 4800 / 3.0 = 1600}} kg. Choosing 14 400 kg multiplies force by acceleration instead of dividing!",
        hints: [
          "Start from {{F = m * a}} and rearrange to make mass {{m}} the subject.",
          "Divide 4800 N by {{3.0 \"m/s\"^2}}.",
        ],
      },
      {
        id: "further-forces-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "A **25 kg** lander module has a measured weight of **225 N** on the surface of a rocky exoplanet. What is the gravitational field strength {{g}} on that planet?",
        options: ["0.11 N/kg", "200 N/kg", "9.0 N/kg", "5625 N/kg"],
        answerIndex: 2,
        explanation:
          "Rearranging {{W = m * g}} gives {{g = W / m = 225 / 25 = 9.0}} N/kg. Picking 0.11 N/kg divides mass by weight upside down, while 5625 N/kg multiplies instead of dividing.",
        hints: [
          "Use the weight equation {{W = m * g}} and solve for {{g}}.",
          "Divide weight (225 N) by mass (25 kg).",
        ],
      },
      {
        id: "further-forces-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "A heavy textbook rests motionless on a wooden desk. Earth's gravity pulls the textbook downward with **18 N**. What is the exact **Newton's Third Law** interaction-pair force to Earth's gravitational pull on the book?",
        options: [
          "The desk pushes upward on the textbook with a normal contact force of 18 N",
          "The textbook pushes downward on the wooden desk with a contact force of 18 N",
          "Air pressure pushes upward beneath the textbook cover with a force of 18 N",
          "The textbook pulls upward on the Earth with a gravitational force of 18 N",
        ],
        answerIndex: 3,
        explanation:
          "A Newton's Third Law pair must involve the **same two objects** (Earth and textbook) exerting equal, opposite forces of the **same type** (both gravitational). Picking the desk's upward normal force is the classic trap — that force balances gravity on the SAME object (First Law) and is a different force type (contact vs gravity)!",
        hints: [
          "In Newton's Third Law, swap the two objects AND keep the exact same type of force.",
          "The desk's upward push is a contact force balancing weight on one object — not the gravitational partner!",
        ],
      },
      {
        id: "further-forces-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "motion-graphs",
        question: "A marathon runner maintains a steady speed of **4.5 m/s** for **2.0 minutes**. How far does the runner travel?",
        options: ["9.0 m", "540 m", "270 m", "26.7 m"],
        answerIndex: 1,
        explanation:
          "First convert 2.0 minutes into seconds: {{2.0 * 60 = 120}} s. Then {{d = v * t = 4.5 * 120 = 540}} m. Choosing 9.0 m multiplies 4.5 m/s by 2.0 minutes without converting minutes to seconds!",
        hints: [
          "Speed is in metres per SECOND, so convert 2.0 minutes to seconds before multiplying.",
        ],
      },
      {
        id: "further-forces-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "On a **distance–time** graph, a plotted line rises upward but curves **flatter and flatter** until it becomes completely horizontal. What motion does this curve show?",
        options: [
          "Accelerating steadily until reaching maximum top speed",
          "Moving at a steady speed and then reversing direction",
          "Decelerating gradually until coming to a complete stop",
          "Remaining stationary at first and then starting to speed up",
        ],
        answerIndex: 2,
        explanation:
          "On a **distance–time** graph, gradient equals **speed**. A rising curve that gets flatter has a decreasing gradient, meaning the object is **decelerating** until the horizontal section (gradient = 0, stationary). Confusing this with a velocity–time graph tricks students into thinking the object reaches a constant non-zero top speed!",
        hints: [
          "Check the y-axis: this is a DISTANCE–time graph, so gradient = speed.",
          "If the slope gets gentler and reaches zero (flat), what is happening to speed?",
        ],
      },
      {
        id: "further-forces-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "On a **velocity–time** graph, Line P is a flat horizontal line at {{v = 12 \"m/s\"}} while Line Q lies flat along the horizontal axis at {{v = 0 \"m/s\"}}. Which statement accurately describes both objects?",
        options: [
          "Object P moves at constant velocity (12 m/s), while Object Q is stationary",
          "Both Object P and Object Q are stationary because both plotted lines are flat",
          "Object P accelerates steadily at 12 m/s², while Object Q moves at constant speed",
          "Object P sits parked 12 m from the start, while Object Q sits at the origin",
        ],
        answerIndex: 0,
        explanation:
          "On a velocity–time graph, a horizontal line above zero ({{v = 12}} m/s) shows **constant non-zero velocity**, whereas only a flat line at {{v = 0}} m/s means **stationary**. Claiming both are stationary confuses velocity–time graphs with distance–time graphs!",
        hints: [
          "Read the y-value directly for each flat line: 12 m/s vs 0 m/s.",
          "If velocity stays at 12 m/s every second, is the object stopped or cruising?",
        ],
      },
      {
        id: "further-forces-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "A cyclist coasting at **5.0 m/s** pedals hard down a slope, accelerating uniformly at {{1.5 \"m/s\"^2}} for **6.0 s**. What final velocity does the cyclist reach?",
        options: ["14 m/s", "9.0 m/s", "12.5 m/s", "39 m/s"],
        answerIndex: 0,
        explanation:
          "From {{a = (v - u) / t}}, the velocity increase is {{a * t = 1.5 * 6.0 = 9.0}} m/s. Adding the initial velocity gives {{v = 5.0 + 9.0 = 14}} m/s. Choosing 9.0 m/s stops after finding the change in velocity and forgets to add the starting 5.0 m/s!",
        hints: [
          "Calculate how much speed is GAINED over 6.0 s ({{1.5 * 6.0}}).",
          "Add that gain to the initial speed of 5.0 m/s.",
        ],
      },
      {
        id: "further-forces-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "A high-speed train travelling at **45 m/s** brakes uniformly with a deceleration of {{2.5 \"m/s\"^2}} until its speed drops to **15 m/s**. How many seconds does this braking take?",
        options: ["6.0 s", "18 s", "24 s", "12 s"],
        answerIndex: 3,
        explanation:
          "The drop in velocity is {{45 - 15 = 30}} m/s. Rearranging {{a = (v - u) / t}} gives {{t = 30 / 2.5 = 12}} s. Choosing 18 s divides 45 by 2.5 without subtracting the final 15 m/s, finding the time to stop completely instead!",
        hints: [
          "Find the change in speed first: {{45 - 15}} m/s.",
          "Divide that drop in speed by the deceleration ({{2.5 \"m/s\"^2}}).",
        ],
      },
      {
        id: "further-forces-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "pressure-solids-fluids",
        question: "A steel baseplate has a flat contact area of {{450 \"cm\"^2}}. What is this area expressed in **square metres ({{m^2}})**?",
        options: ["4.5 m²", "0.045 m²", "0.45 m²", "0.0045 m²"],
        answerIndex: 1,
        explanation:
          "Because {{1 \"m\"^2 = 100 \"cm\" * 100 \"cm\" = 10 000 \"cm\"^2}}, divide by 10 000: {{450 / (10 000) = 0.045 \"m\"^2}}. Choosing 4.5 m² falls into the classic exam trap of dividing cm² by 100 instead of 10 000!",
        hints: [
          "Remember {{1 \"m\"^2 = 10 000 \"cm\"^2}} — shift the decimal point 4 places to the left.",
        ],
      },
      {
        id: "further-forces-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "A stone column weighs **24 000 N** and must not exert a pressure greater than **60 000 Pa** on the concrete floor beneath it. What is the **minimum contact area** required for its base?",
        options: ["2.5 m²", "0.25 m²", "0.40 m²", "4.0 m²"],
        answerIndex: 2,
        explanation:
          "Rearranging {{P = F / A}} for area gives {{A = F / P = (24 000) / (60 000) = 0.40 \"m\"^2}}. Picking 2.5 m² divides pressure by force upside down instead of dividing force by pressure!",
        hints: [
          "Rearrange {{P = F / A}} to make area {{A}} the subject.",
          "Divide 24 000 N by 60 000 Pa.",
        ],
      },
      {
        id: "further-forces-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "A gymnast stands evenly on **both feet** on a foam mat, exerting a pressure of **18 kPa**. She then lifts one leg cleanly off the mat and balances on **one foot** only. What happens to the pressure on the mat?",
        options: [
          "It doubles to 36 kPa because the same weight acts on half the contact area",
          "It halves to 9 kPa because only one foot is pushing down on the mat",
          "It stays at 18 kPa because her total body weight has not changed at all",
          "It quadruples to 72 kPa because balancing doubles her downward weight",
        ],
        answerIndex: 0,
        explanation:
          "Her downward weight {{F}} stays unchanged, while standing on one foot halves her contact area {{A}}. From {{P = F / A}}, dividing the same force by half the area **doubles** the pressure to **36 kPa**. Saying it stays 18 kPa ignores the area change, while 9 kPa reverses the inverse relationship!",
        hints: [
          "Does lifting one foot change her total weight, or does it change her contact area with the mat?",
          "In {{P = F / A}}, what happens to {{P}} when {{A}} becomes half as big?",
        ],
      },
      {
        id: "further-forces-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "A rigid, sealed metal diving tank filled with air is moved from a sunny dock into a cold **−10 °C** freezer. Why does the pressure gauge reading drop?",
        options: [
          "Cold temperatures destroy air particles inside the sealed steel cylinder",
          "Air particles shrink in size and stop moving completely at −10 °C",
          "The rigid steel tank expands outward so there is more empty space inside",
          "Air particles move slower and hit the inner walls less often and less hard",
        ],
        answerIndex: 3,
        explanation:
          "Cooling lowers the average speed of the trapped gas particles, so they strike the rigid inner walls **less frequently and with smaller force**, lowering pressure. Claiming air particles shrink or get destroyed is a particle-model misconception — the number and size of particles stay identical in a sealed tank.",
        hints: [
          "In a sealed rigid tank, can the number of air particles or container volume change significantly?",
          "How does cooling affect gas particle speed and wall collisions?",
        ],
      },
      {
        id: "further-forces-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "When you draw air out of a drinking straw dipped in orange juice, liquid rises smoothly up the straw into your mouth. What actually **pushes** the juice up the straw?",
        options: [
          "An upward pulling suction force created by the vacuum inside the straw",
          "Upward gravitational lift exerted by liquid at the bottom of the glass",
          "Higher outside atmospheric pressure pushing down on the juice surface in the cup",
          "Increased gas pressure inside the top of the straw pulling molecules upward",
        ],
        answerIndex: 2,
        explanation:
          "Drawing air out lowers the gas pressure inside the straw below outside **atmospheric pressure** (~101 kPa). The greater outside atmospheric pressure pushing down on the juice surface forces liquid up the straw. Imagining 'suction' as an active pulling force is a classic misconception — fluids are always pushed from higher pressure toward lower pressure!",
        hints: [
          "Compare the air pressure inside the straw with atmospheric pressure pushing on the open juice surface.",
          "Does a low-pressure region pull, or does a high-pressure region push?",
        ],
      },
      {
        id: "further-forces-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "moments-hookes-law",
        question: "Why is a door handle usually fixed near the outer edge of a door, as far from the **hinges** as possible?",
        options: [
          "It shortens the perpendicular distance so a smaller turning moment is needed",
          "A larger distance from the hinges produces the needed moment with less force",
          "It reduces the mass of the wooden door so the hinges turn without friction",
          "Pushing close to the hinges increases the moment and makes the door slam",
        ],
        answerIndex: 1,
        explanation:
          "Since {{M = F * d}}, placing the handle at the greatest perpendicular distance {{d}} from the hinges (the pivot) allows you to produce the required turning moment using a **much smaller force** {{F}}. Thinking the handle reduces the moment needed is a misconception — the door still needs the same moment to swing open.",
        hints: [
          "The hinges act as the pivot; look at {{F = M / d}} when {{d}} is as large as possible.",
        ],
      },
      {
        id: "further-forces-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "A cyclist pushes perpendicularly on a pedal crank with a force of **160 N**, generating a turning moment of **28 Nm** about the crank axle. How long is the crank arm?",
        options: ["5.71 m", "0.28 m", "4.48 m", "0.175 m"],
        answerIndex: 3,
        explanation:
          "Rearranging {{M = F * d}} gives {{d = M / F = 28 / 160 = 0.175}} m (17.5 cm). Choosing 5.71 m divides force by moment upside down (which would be a bicycle pedal nearly 6 metres long!).",
        hints: [
          "Rearrange {{M = F * d}} to solve for perpendicular distance {{d}}.",
          "Divide 28 Nm by 160 N.",
        ],
      },
      {
        id: "further-forces-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "A builder uses a long steel crowbar to lift a **1500 N** concrete slab using only **300 N** of downward effort. Why does this NOT break the law of conservation of energy?",
        options: [
          "The builder pushes the handle 5 times farther than the slab rises, so work is equal",
          "The steel crowbar creates extra mechanical energy out of its own solid mass",
          "Gravity weakens by 5 times whenever a lever is slid underneath a heavy rock",
          "The slab rises 5 times faster and higher than the builder's hand moves downward",
        ],
        answerIndex: 0,
        explanation:
          "A lever is a **force multiplier**, never an energy multiplier: because the builder's hand sits 5 times farther from the pivot, they must push their end **5 times farther** ({{5d}}) while the slab rises only {{d}}, so work in ({{300 * 5d = 1500d}}) equals work out ({{1500 * d}}). Thinking the slab also rises farther violates conservation of energy!",
        hints: [
          "Compare how far the long effort end moves versus how far the short load end rises.",
          "Remember work done = force × distance moved.",
        ],
      },
      {
        id: "further-forces-m4-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "A test spring has an unstretched length of **20 cm** and a spring constant of **120 N/m**. Within its elastic limit, what force stretches the spring to a total length of **35 cm**?",
        options: ["42 N", "24 N", "18 N", "1800 N"],
        answerIndex: 2,
        explanation:
          "First find the extension: {{e = 35 - 20 = 15 \"cm\" = 0.15 \"m\"}}. Then apply Hooke's Law: {{F = k * e = 120 * 0.15 = 18}} N. Choosing 42 N wrongly uses the total stretched length (0.35 m), while 1800 N forgets to convert 15 cm into metres!",
        hints: [
          "Subtract the 20 cm unstretched length from 35 cm first to find extension {{e}}.",
          "Convert {{e}} from cm to metres (÷ 100), then multiply by 120 N/m.",
        ],
      },
      {
        id: "further-forces-m4-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "A student hangs loads on a spring and records extensions: 2 N → 4.0 cm, 4 N → 8.0 cm, 6 N → 12.0 cm, 8 N → 16.0 cm, 10 N → 22.5 cm. Between which two loads was the **limit of proportionality** exceeded?",
        options: [
          "Between 2 N and 4 N",
          "Between 8 N and 10 N",
          "Between 4 N and 6 N",
          "Between 6 N and 8 N",
        ],
        answerIndex: 1,
        explanation:
          "Up to 8 N, every extra 2 N produces an exact 4.0 cm increase in extension (constant ratio {{2.0 \"cm/N\"}}). At 10 N, proportional behaviour would give 20.0 cm, not 22.5 cm — proving the **limit of proportionality** was exceeded **between 8 N and 10 N**. Checking only whether extension keeps increasing misses the breakdown in constant step size.",
        hints: [
          "Check the change in extension for each +2 N step: 4→8, 8→12, 12→16, 16→22.5.",
          "Where does the step size stop being +4.0 cm?",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER 5: Applied Dynamics, Hydraulics & Spring Mechanics (20 MCQs)
  // =========================================================================
  {
    id: "further-forces-m5",
    title: "MCQ Paper 5 — Applied Dynamics, Hydraulics & Spring Mechanics",
    questions: [
      {
        id: "further-forces-m5-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "A **1500 kg** rally car accelerates forward at {{2.2 \"m/s\"^2}} while its engine supplies a forward driving force of **4500 N**. What is the total backward **resistive force** (drag + friction)?",
        options: ["3300 N", "7800 N", "1200 N", "2045 N"],
        answerIndex: 2,
        explanation:
          "First find the resultant force using {{F_\"res\" = m * a = 1500 * 2.2 = 3300}} N. Since {{F_\"res\" = F_\"engine\" - F_\"drag\"}}, backward resistive drag = {{4500 - 3300 = 1200}} N. Stopping at 3300 N reports the resultant force rather than the resistive force!",
        hints: [
          "Use {{F = m * a}} to find the resultant force acting forward.",
          "Subtract that resultant force from the 4500 N driving force to find the opposing drag.",
        ],
      },
      {
        id: "further-forces-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "A **70 kg** skydiver ({{g = 10 \"N/kg\"}}) is falling downward at 30 m/s when upward air resistance has grown to **420 N**. What is her instantaneous acceleration?",
        options: [
          "4.0 m/s² downward",
          "6.0 m/s² downward",
          "10 m/s² downward",
          "16 m/s² downward",
        ],
        answerIndex: 0,
        explanation:
          "Downward weight = {{70 * 10 = 700}} N. Downward resultant force = {{700 - 420 = 280}} N. Acceleration = {{280 / 70 = 4.0 \"m/s\"^2}} downward. Choosing 6.0 m/s² divides the 420 N drag directly by mass instead of finding the resultant force first!",
        hints: [
          "Calculate downward weight ({{70 * 10}}) and subtract the upward 420 N drag.",
          "Divide the downward resultant force by 70 kg.",
        ],
      },
      {
        id: "further-forces-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "A cyclist and bicycle with combined mass **80 kg** slow down uniformly from **12 m/s** to **3.0 m/s** in **4.5 s**. What is the magnitude of the constant backward **resultant braking force**?",
        options: ["213 N", "720 N", "40 N", "160 N"],
        answerIndex: 3,
        explanation:
          "First find deceleration: {{a = (3.0 - 12) / 4.5 = -9.0 / 4.5 = -2.0 \"m/s\"^2}}. Then {{F = m * a = 80 * 2.0 = 160}} N backward. Choosing 720 N multiplies mass by the speed change (9.0 m/s) without dividing by time (4.5 s), while 213 N forgets to subtract the final speed 3.0 m/s!",
        hints: [
          "Step 1: Find the magnitude of deceleration with {{a = (v - u) / t}}.",
          "Step 2: Multiply that deceleration by the 80 kg combined mass.",
        ],
      },
      {
        id: "further-forces-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "A swimmer pushes **backward** against the tiled pool wall with her feet using a force of **420 N**. Why does she accelerate **forward** through the water?",
        options: [
          "Her own backward push turns around inside her legs to drive her forward",
          "The pool wall simultaneously exerts an equal 420 N forward force on her feet",
          "Water pressure behind her drops to zero the instant her feet touch the wall",
          "Her downward weight rotates sideways to push horizontally along the pool lane",
        ],
        answerIndex: 1,
        explanation:
          "By **Newton's Third Law**, when the swimmer pushes backward on the wall with 420 N, the wall simultaneously exerts an **equal and opposite 420 N forward contact force** on her feet, accelerating her forward. A common error is thinking the swimmer's own backward force acts on herself rather than on the wall.",
        hints: [
          "Which object does the swimmer's backward push actually act on?",
          "Apply Newton's Third Law to identify the forward force acting ON the swimmer.",
        ],
      },
      {
        id: "further-forces-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "A laboratory trolley accelerates at {{6.0 \"m/s\"^2}} under a resultant force {{F}}. If the trolley's total **mass is doubled** and the resultant force is **halved**, what is its new acceleration?",
        options: ["1.5 m/s²", "3.0 m/s²", "6.0 m/s²", "24 m/s²"],
        answerIndex: 0,
        explanation:
          "From {{a = F / m}}, halving {{F}} halves acceleration (to 3.0 m/s²) and doubling {{m}} halves it again, giving {{a_\"new\" = (0.5 F) / (2 m) = 0.25 * 6.0 = 1.5 \"m/s\"^2}}. Picking 6.0 m/s² wrongly assumes doubling mass and halving force cancel out!",
        hints: [
          "Look at {{a = F / m}}: does halving {{F}} make {{a}} bigger or smaller? What about doubling {{m}}?",
          "Combine both effects: {{(1/2) / 2 = 1/4}} of the original acceleration.",
        ],
      },
      {
        id: "further-forces-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "On the same **distance–time** graph, Runner X and Runner Y are plotted as straight diagonal lines starting from different positions, and their two lines **intersect** at {{t = 25 \"s\"}}. What happens at {{t = 25 \"s\"}}?",
        options: [
          "Both runners reach the exact same speed and stop running together",
          "Both runners have the exact same constant acceleration at that moment",
          "Both runners are at the same distance from the start as one overtakes the other",
          "Both runners reverse direction and begin running back to the starting line",
        ],
        answerIndex: 2,
        explanation:
          "Because the y-axis shows **distance**, the point where two lines cross means both runners have the **same distance** at {{t = 25}} s — the runner with the steeper slope overtakes the other. Claiming they have the same speed confuses a distance–time crossing with a velocity–time crossing!",
        hints: [
          "Check what the y-coordinate represents at the crossing point of a DISTANCE–time graph.",
          "Do two straight lines crossing at a point have the same gradient, or the same y-value?",
        ],
      },
      {
        id: "further-forces-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "A **velocity–time** graph for an electric scooter shows a straight line from ({{t = 3.0 \"s\"}}, {{v = 6.0 \"m/s\"}}) to ({{t = 11.0 \"s\"}}, {{v = 22.0 \"m/s\"}}). What is the scooter's acceleration during this interval?",
        options: ["2.75 m/s²", "1.45 m/s²", "0.50 m/s²", "2.0 m/s²"],
        answerIndex: 3,
        explanation:
          "Acceleration is the gradient of a velocity–time graph: {{a = (22.0 - 6.0) / (11.0 - 3.0) = 16.0 / 8.0 = 2.0 \"m/s\"^2}}. Picking 2.75 m/s² forgets to subtract the initial speed (6.0 m/s), while 1.45 m/s² forgets to subtract the initial time (3.0 s)!",
        hints: [
          "Find both changes: {{Delta v = 22.0 - 6.0}} and {{Delta t = 11.0 - 3.0}}.",
          "Divide the change in velocity by the elapsed time.",
        ],
      },
      {
        id: "further-forces-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "A ferry cruises at a steady **10 m/s** for **20 s**, then accelerates uniformly from **10 m/s** to **18 m/s** over the next **10 s**. What is the total distance travelled in these 30 seconds?",
        options: ["240 m", "340 m", "380 m", "290 m"],
        answerIndex: 1,
        explanation:
          "Stage 1 (rectangle) = {{10 * 20 = 200}} m. Stage 2 (trapezium) = {{1/2 * (10 + 18) * 10 = 140}} m (or rectangle {{10 * 10 = 100}} m + triangle {{0.5 * 10 * 8 = 40}} m). Total = {{200 + 140 = 340}} m. Choosing 240 m forgets the {{10 * 10 = 100}} m rectangular base beneath the accelerating section!",
        hints: [
          "Find Stage 1's rectangle area ({{10 * 20}}).",
          "In Stage 2, velocity rises from 10 m/s (NOT 0!) to 18 m/s — use a trapezium or a rectangle + triangle.",
        ],
      },
      {
        id: "further-forces-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "On a **velocity–time** graph, a sports car's curve rises steeply from the origin, then gets **gradually less steep** until it becomes flat at 50 m/s. What happens to the car's acceleration?",
        options: [
          "The car is decelerating throughout the run until it stops at 50 m/s",
          "The car's acceleration increases steadily until it reaches 50 m/s²",
          "The car reverses direction once the plotted line becomes horizontal",
          "The car's acceleration decreases smoothly to zero as it reaches steady top speed",
        ],
        answerIndex: 3,
        explanation:
          "On a velocity–time graph, gradient equals **acceleration**. Because the curve still slopes upward, velocity keeps rising, but the gentler gradient shows **decreasing acceleration** until the flat line at 50 m/s ({{a = 0}}, constant top speed). Thinking a flattening curve means slowing down confuses velocity with acceleration!",
        hints: [
          "Remember G-A-A-D: on a velocity–time graph, gradient = acceleration.",
          "While the curve still goes upward, is velocity increasing or decreasing? And what is happening to its slope?",
        ],
      },
      {
        id: "further-forces-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "motion-graphs",
        question: "A survey drone flies **600 m** straight out to a beacon at a constant **15 m/s**, and immediately flies the same **600 m** back at **30 m/s**. What is its **overall average speed** for the entire round trip?",
        options: ["22.5 m/s", "10 m/s", "20 m/s", "25 m/s"],
        answerIndex: 2,
        explanation:
          "Outbound time = {{600 / 15 = 40}} s; return time = {{600 / 30 = 20}} s. Total distance = {{600 + 600 = 1200}} m; total time = {{40 + 20 = 60}} s. Overall average speed = {{1200 / 60 = 20}} m/s. Choosing 22.5 m/s falls into the trap of averaging {{(15 + 30) / 2}} even though the drone spent twice as long at 15 m/s!",
        hints: [
          "Never simply average two stage speeds! Calculate the time taken for each 600 m leg first.",
          "Divide total distance (1200 m) by total time ({{40 + 20}} s).",
        ],
      },
      {
        id: "further-forces-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "A heavy laboratory workbench weighs **1200 N** and rests evenly on **four** square legs, each with contact area {{25 \"cm\"^2}}. What pressure does the workbench exert on the floor in **pascals (Pa)**?",
        options: ["120 000 Pa", "480 000 Pa", "1200 Pa", "12 Pa"],
        answerIndex: 0,
        explanation:
          "Total contact area of 4 legs = {{4 * 25 = 100 \"cm\"^2 = 100 / (10 000) = 0.01 \"m\"^2}}. Pressure = {{1200 / 0.01 = 120 000}} Pa. Picking 480 000 Pa forgets to multiply by 4 legs, while 1200 Pa divides 100 cm² by 100 instead of 10 000!",
        hints: [
          "Multiply {{25 \"cm\"^2}} by all 4 legs first to find total contact area.",
          "Convert cm² to m² by dividing by 10 000, then calculate {{P = F / A}}.",
        ],
      },
      {
        id: "further-forces-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "You push a metal drawing pin into a corkboard with a thumb force of **20 N**. The flat head has area {{1.0 \"cm\"^2}}, while the sharp point has area {{0.002 \"cm\"^2}}. Why does the tip pierce the cork without hurting your thumb?",
        options: [
          "The pin multiplies your 20 N force so a 500× larger force pushes into the cork",
          "Both ends experience 20 N, but the tiny tip area creates 500× higher pressure",
          "Corkboard is softer than skin so the flat head feels zero backward contact force",
          "The flat head absorbs force so only 0.04 N reaches the sharp metal tip",
        ],
        answerIndex: 1,
        explanation:
          "The exact same **20 N force** acts at both the flat head and the sharp tip, but because the tip's area is 500 times smaller, {{P = F / A}} gives **500 times greater pressure** ({{10 000 \"N/cm\"^2}} vs {{20 \"N/cm\"^2}}) to pierce the cork. Claiming the pin multiplies force confuses pressure with force!",
        hints: [
          "Is the FORCE different at the two ends of the pin, or is the AREA different?",
          "Compare {{P = 20 / 1.0}} with {{P = 20 / 0.002}}.",
        ],
      },
      {
        id: "further-forces-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "A hydraulic garage lift must exert an upward output force of **18 000 N** on a large piston of area {{900 \"cm\"^2}}. If the small input piston has area {{15 \"cm\"^2}}, what input force must be applied?",
        options: ["1200 N", "60 N", "300 N", "1 080 000 N"],
        answerIndex: 2,
        explanation:
          "Fluid pressure needed at the large piston = {{(18 000) / 900 = 20 \"N/cm\"^2}}. Because incompressible oil transmits pressure equally, input force = {{P * A_1 = 20 * 15 = 300}} N. Dividing 18 000 directly by 15 gives 1200 N, skipping the large piston area completely!",
        hints: [
          "Calculate the oil pressure at the output piston first: {{P = (18 000) / 900}} N/cm².",
          "Multiply that exact pressure by the small piston's area ({{15 \"cm\"^2}}).",
        ],
      },
      {
        id: "further-forces-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "In a calm freshwater lake, the liquid pressure (excluding air pressure) at a depth of **4.0 m** is **40 kPa**. What is the liquid pressure at a depth of **14 m** in the same lake?",
        options: ["140 kPa", "50 kPa", "100 kPa", "11.4 kPa"],
        answerIndex: 0,
        explanation:
          "Because liquid density and {{g}} are unchanged, liquid pressure is directly proportional to depth ({{P = rho * g * h}}): {{40 / 4.0 = 10}} kPa per metre, so at 14 m depth pressure = {{14 * 10 = 140}} kPa. Choosing 50 kPa wrongly adds {{14 - 4 = 10}} directly onto 40 kPa instead of scaling proportionally!",
        hints: [
          "Find how many kPa of water pressure each 1 metre of depth adds: {{40 / 4.0}}.",
          "Multiply that rate per metre by 14 m.",
        ],
      },
      {
        id: "further-forces-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "At a cruising altitude of 11 km, outside atmospheric pressure drops to less than a quarter of sea-level pressure. Why must passenger aircraft cabins be **sealed and pressurised**?",
        options: [
          "Outside air pressure is so huge at 11 km that it would crush the thin fuselage",
          "Outside air is far too low in pressure and particle density for safe breathing",
          "Gravity vanishes at 11 km so cabin air pressure holds passengers in their seats",
          "Pressurisation cools the cabin air so oxygen particles slow down for breathing",
        ],
        answerIndex: 1,
        explanation:
          "Atmospheric pressure **decreases with altitude** because there is far less air overhead and air density is very low, so cabins must be pressurised to maintain enough air pressure and oxygen particle density to breathe safely. Thinking outside air crushes the plane confuses high altitude with deep-sea submersibles!",
        hints: [
          "Does atmospheric pressure get higher or lower as you climb 11 km into the sky?",
          "What happens to the number of oxygen particles per breath when air density drops sharply?",
        ],
      },
      {
        id: "further-forces-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "A construction tower crane lifts a **25 000 N** steel beam hanging **16 m** in front of its central mast. Its concrete counterweight of **80 000 N** sits on the rear arm. How far behind the mast must the counterweight sit to balance the crane?",
        options: ["3.2 m", "51.2 m", "12.5 m", "5.0 m"],
        answerIndex: 3,
        explanation:
          "Front moment = {{25 000 * 16 = 400 000}} Nm. By the Principle of Moments, {{80 000 * d = 400 000}}, giving {{d = (400 000) / (80 000) = 5.0}} m. Picking 51.2 m multiplies 16 m by {{(80 000) / (25 000)}} backwards — a heavier counterweight needs a SHORTER distance from the mast!",
        hints: [
          "Calculate the load's turning moment first: {{25 000 * 16}}.",
          "Divide that moment by the 80 000 N counterweight.",
        ],
      },
      {
        id: "further-forces-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "A student tries to swing open a heavy garden gate by pushing with **60 N** at a point 1.2 m from the hinges. In which direction should the student push to create the **largest** turning moment?",
        options: [
          "Straight along the gate directly toward the metal hinges",
          "At 90° (perpendicular) to the flat surface of the gate",
          "At a shallow 30° angle across the wooden boards of the gate",
          "Direction makes no difference because force and distance are fixed",
        ],
        answerIndex: 1,
        explanation:
          "In {{M = F * d}}, {{d}} is strictly the **perpendicular** distance from the pivot to the line of action of the force, which reaches its maximum (1.2 m) when pushing at **90°** to the gate. Claiming direction makes no difference overlooks that pushing straight toward the hinges makes perpendicular distance zero (0 Nm moment)!",
        hints: [
          "Recall the exact wording in {{M = F * d}}: what kind of distance is {{d}}?",
          "What happens if you push straight toward the hinges along the gate itself?",
        ],
      },
      {
        id: "further-forces-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "A uniform metre rule balances on a central pivot. On the left, **10 N** hangs at **0.35 m** and **5.0 N** hangs at **0.20 m**. On the right, **8.0 N** hangs at **0.25 m** and a **10 N** weight hangs at an unknown distance {{d}}. What is {{d}}?",
        options: ["0.45 m", "0.65 m", "0.25 m", "0.15 m"],
        answerIndex: 2,
        explanation:
          "Total anticlockwise moment = {{(10 * 0.35) + (5.0 * 0.20) = 3.5 + 1.0 = 4.5}} Nm. Right-side clockwise moment = {{(8.0 * 0.25) + 10 d = 2.0 + 10 d}}. Setting {{2.0 + 10 d = 4.5}} gives {{10 d = 2.5}}, so {{d = 0.25}} m. Picking 0.45 m forgets to subtract the 2.0 Nm already provided by the 8.0 N weight!",
        hints: [
          "Add both left-hand moments ({{3.5 + 1.0 = 4.5}} Nm) and calculate the known right-hand moment ({{8.0 * 0.25 = 2.0}} Nm).",
          "Subtract 2.0 Nm from 4.5 Nm to find the remaining moment needed, then divide by 10 N.",
        ],
      },
      {
        id: "further-forces-m5-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "A laboratory spring extends by **2.5 cm** when a **1.5 N** weight hangs from it (within its elastic limit). What is its spring constant {{k}} in **N/m**?",
        options: ["0.60 N/m", "1.67 N/m", "6.0 N/m", "60 N/m"],
        answerIndex: 3,
        explanation:
          "Convert the extension to metres first: {{2.5 \"cm\" = 0.025 \"m\"}}. Then {{k = F / e = 1.5 / 0.025 = 60}} N/m. Choosing 0.60 N/m forgets to convert cm to metres (giving N/cm instead of N/m), while 1.67 N/m divides extension by force upside down!",
        hints: [
          "Convert 2.5 cm to metres by dividing by 100 ({{0.025}} m).",
          "Substitute into {{k = F / e}}.",
        ],
      },
      {
        id: "further-forces-m5-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "moments-hookes-law",
        question: "Why must coil springs used in a car's suspension have both a **large spring constant {{k}}** and a **high elastic limit**?",
        options: [
          "To support the car's heavy weight with small compression and always bounce back unbent",
          "To stretch very easily over tiny bumps and stay permanently flattened afterwards",
          "To reduce the car's weight to zero whenever the tyres roll over a deep pothole",
          "To break Hooke's Law immediately so extension shrinks whenever force increases",
        ],
        answerIndex: 0,
        explanation:
          "A **large spring constant {{k}}** means a stiff spring that carries heavy vehicle loads without bottoming out, while a **high elastic limit** ensures the coils recover elastically rather than suffering permanent plastic deformation after potholes. Confusing large {{k}} with 'stretchy' reverses what stiffness means!",
        hints: [
          "Does a large spring constant {{k}} describe a stiff spring or a very stretchy spring?",
          "What would happen to a car's suspension if a pothole pushed the springs past their elastic limit?",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER 6: Multi-Step Synthesis & Exam-Trap Mastery (20 MCQs)
  // =========================================================================
  {
    id: "further-forces-m6",
    title: "MCQ Paper 6 — Multi-Step Synthesis & Exam-Trap Mastery",
    questions: [
      {
        id: "further-forces-m6-q01",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "resultant-forces-newton",
        question: "A **500 kg** passenger lift (take {{g = 10 \"N/kg\"}}) accelerates **upward** at {{1.8 \"m/s\"^2}}. Ignoring friction, what upward **tension force** must the steel lift cable exert?",
        options: ["900 N", "4100 N", "5000 N", "5900 N"],
        answerIndex: 3,
        explanation:
          "Downward weight = {{500 * 10 = 5000}} N. Upward resultant force needed = {{m * a = 500 * 1.8 = 900}} N. Since {{T - W = F_\"res\"}}, cable tension {{T = 5000 + 900 = 5900}} N. Choosing 900 N ignores the 5000 N weight, while 4100 N subtracts instead of adding (which would accelerate the lift downward)!",
        hints: [
          "Draw both vertical forces on the lift: upward cable tension {{T}} and downward weight ({{500 * 10 = 5000}} N).",
          "To accelerate UPWARD, tension must exceed weight by {{m * a}} ({{500 * 1.8 = 900}} N).",
        ],
      },
      {
        id: "further-forces-m6-q02",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "resultant-forces-newton",
        question: "A steel ball bearing is released from rest at the top of a tall cylinder filled with thick oil. Which sequence correctly describes its **resultant force** and **speed** as it sinks?",
        options: [
          "Resultant force stays constant throughout; speed increases forever at 10 m/s²",
          "Downward resultant force shrinks to zero as oil drag rises; speed reaches a steady value",
          "Upward resultant force starts huge and shrinks; speed decreases from the very start",
          "Resultant force drops to zero instantly; the ball stops moving halfway down the tube",
        ],
        answerIndex: 1,
        explanation:
          "As the ball accelerates downward, upward fluid drag increases until upward resistive forces equal downward weight ({{F_\"res\" = 0}}), so acceleration drops to zero and the ball falls at a **steady terminal velocity**. Saying the ball stops moving when resultant force hits zero is the classic Newton's First Law misconception!",
        hints: [
          "How does fluid drag change as the ball speeds up through thick oil?",
          "When upward drag finally balances downward weight, does the ball stop or fall at constant velocity?",
        ],
      },
      {
        id: "further-forces-m6-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "resultant-forces-newton",
        question: "An electric cargo trolley has a **weight** of **2500 N** on Earth ({{g = 10 \"N/kg\"}}). A horizontal motor force of **720 N** pushes it forward against **220 N** of rolling friction. What is the trolley's acceleration?",
        options: ["0.20 m/s²", "2.88 m/s²", "2.0 m/s²", "3.76 m/s²"],
        answerIndex: 2,
        explanation:
          "First convert weight to mass: {{m = W / g = 2500 / 10 = 250}} kg. Horizontal resultant force = {{720 - 220 = 500}} N. Therefore {{a = 500 / 250 = 2.0 \"m/s\"^2}}. Picking 0.20 m/s² plugs weight (2500 N) straight into {{a = F / m}} without dividing by {{g}} first, while 2.88 m/s² forgets to subtract friction!",
        hints: [
          "Careful: 2500 N is WEIGHT, not mass! Find mass first using {{m = W / g}}.",
          "Subtract the 220 N friction from 720 N to get the resultant force, then divide by mass.",
        ],
      },
      {
        id: "further-forces-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "resultant-forces-newton",
        question: "A motorboat cruises forward at a steady **12 m/s** when its engine suddenly cuts out (forward thrust drops to **0 N**), while **350 N** of water drag still acts backward. What happens immediately after the engine cuts out?",
        options: [
          "A 350 N backward resultant force makes the boat decelerate while still moving forward",
          "The boat halts instantaneously the exact millisecond engine thrust drops to zero",
          "The boat reverses direction immediately and accelerates backward at high speed",
          "The boat continues moving forward at 12 m/s forever because of its forward inertia",
        ],
        answerIndex: 0,
        explanation:
          "With zero thrust and 350 N backward water drag, the resultant force is **350 N backward**, which opposes the boat's forward motion and causes it to **decelerate while continuing forward** until it slows to rest. Thinking it stops dead instantly or reverses immediately misreads what an opposing resultant force does!",
        hints: [
          "What is the size and direction of the resultant force when thrust = 0 N and drag = 350 N backward?",
          "When a resultant force opposes existing velocity, does an object decelerate or reverse instantaneously?",
        ],
      },
      {
        id: "further-forces-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "resultant-forces-newton",
        question: "A space probe weighs **1470 N** on Earth where {{g = 9.8 \"N/kg\"}}. It is launched into deep intergalactic space where {{g = 0 \"N/kg\"}}. What are its **mass** and **weight** in deep space?",
        options: [
          "Mass = 0 kg; Weight = 0 N",
          "Mass = 150 kg; Weight = 0 N",
          "Mass = 150 kg; Weight = 1470 N",
          "Mass = 147 kg; Weight = 150 N",
        ],
        answerIndex: 1,
        explanation:
          "Find mass on Earth: {{m = W / g = 1470 / 9.8 = 150}} kg. Mass is the amount of matter and remains **150 kg** everywhere, whereas weight {{W = m * g = 150 * 0 = 0}} N in zero gravity. Choosing mass = 0 kg confuses weightlessness with having zero mass!",
        hints: [
          "Calculate the probe's mass on Earth using {{m = 1470 / 9.8}}.",
          "Ask which quantity stays unchanged in deep space (mass) and which becomes zero when {{g = 0}} (weight).",
        ],
      },
      {
        id: "further-forces-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "motion-graphs",
        question: "A runner's **distance–time** graph shows a straight diagonal line rising from ({{0 \"s\"}}, {{0 \"m\"}}) to ({{10 \"s\"}}, {{80 \"m\"}}), followed by a flat horizontal line from ({{10 \"s\"}}, {{80 \"m\"}}) to ({{16 \"s\"}}, {{80 \"m\"}}). How does this exact same journey look on a **velocity–time** graph?",
        options: [
          "A diagonal line rising to 8 m/s for 10 s, then a flat line staying at 8 m/s for 6 s",
          "A diagonal line rising to 80 m/s for 10 s, then sloping down to 0 m/s over 6 s",
          "A horizontal line at 80 m/s for 10 s, then a downward slope to 0 m/s over 6 s",
          "A horizontal line at 8.0 m/s for 10 s, then a horizontal line at 0 m/s for 6 s",
        ],
        answerIndex: 3,
        explanation:
          "From 0 to 10 s, the straight distance–time slope represents constant speed {{80 / 10 = 8.0}} m/s, which plots as a **horizontal line at 8.0 m/s** on a velocity–time graph. From 10 to 16 s, the flat distance–time line means stationary, plotting at **0 m/s**. Copying the rising-then-flat shape straight onto velocity–time axes is a classic graph translation trap!",
        hints: [
          "Find the runner's constant speed in Stage 1 ({{80 / 10}}) and speed in Stage 2 (stationary = 0 m/s).",
          "How is a CONSTANT non-zero speed drawn on a VELOCITY–time graph?",
        ],
      },
      {
        id: "further-forces-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "motion-graphs",
        question: "Car P brakes uniformly from **20 m/s** to rest in **4.0 s**, while Car Q brakes uniformly from **30 m/s** to rest in **6.0 s**. How much **farther** does Car Q travel while braking than Car P?",
        options: ["50 m", "100 m", "20 m", "0 m"],
        answerIndex: 0,
        explanation:
          "Using velocity–time triangle areas ({{1/2 * \"base\" * \"height\"}}): Car P covers {{0.5 * 4.0 * 20 = 40}} m, and Car Q covers {{0.5 * 6.0 * 30 = 90}} m. Difference = {{90 - 40 = 50}} m. Choosing 0 m notices both decelerate at 5.0 m/s² but ignores Car Q's higher starting speed; choosing 100 m forgets the triangle factor of {{1/2}}!",
        hints: [
          "Calculate each car's stopping distance using the triangle area {{1/2 * t * u}}.",
          "Subtract Car P's distance (40 m) from Car Q's distance (90 m).",
        ],
      },
      {
        id: "further-forces-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "motion-graphs",
        question: "A tram accelerates uniformly from rest to **15 m/s** in **6.0 s**, cruises at **15 m/s** for an unknown time {{T}}, and brakes uniformly to rest in **4.0 s**. Total distance between stations is **375 m**. What is the cruising time {{T}}?",
        options: ["25 s", "15 s", "20 s", "30 s"],
        answerIndex: 2,
        explanation:
          "Acceleration triangle = {{0.5 * 6.0 * 15 = 45}} m; braking triangle = {{0.5 * 4.0 * 15 = 30}} m. Together the two triangles cover 75 m, leaving {{375 - 75 = 300}} m for the constant-speed rectangle: {{T = 300 / 15 = 20}} s. Choosing 25 s divides 375 by 15 without subtracting the triangles, while 30 s gives total trip time instead of cruising time!",
        hints: [
          "Find the distances of the two triangles first: {{0.5 * 6 * 15}} and {{0.5 * 4 * 15}}.",
          "Subtract both triangle areas from 375 m to find the cruising rectangle's distance, then divide by 15 m/s.",
        ],
      },
      {
        id: "further-forces-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "motion-graphs",
        question: "A speedboat accelerates uniformly over **8.0 s** from an unknown initial speed {{u}} up to a final speed of **26 m/s**, covering **160 m** during those 8.0 seconds. What was its initial speed {{u}}?",
        options: ["20 m/s", "6.0 m/s", "14 m/s", "10 m/s"],
        answerIndex: 2,
        explanation:
          "Distance equals the trapezium area under the velocity–time graph: {{1/2 * (u + 26) * 8.0 = 160}}, so {{4 * (u + 26) = 160}} → {{u + 26 = 40}} → {{u = 14}} m/s. Picking 20 m/s calculates the average speed ({{160 / 8.0}}) and mistakes average speed for the starting speed {{u}}!",
        hints: [
          "Use the trapezium area formula under a velocity–time graph: {{1/2 * (u + v) * t = 160}}.",
          "Substitute {{v = 26}} and {{t = 8.0}}, then solve for {{u}}.",
        ],
      },
      {
        id: "further-forces-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "motion-graphs",
        question: "A delivery cyclist rides **440 m** in **50 s**, stops for **20 s** to drop off a parcel, and then rides the final **360 m** in **30 s**. Which pair correctly states her **final-stage speed** and her **overall average speed**?",
        options: [
          "Final stage: 12 m/s; Overall average: 8.0 m/s",
          "Final stage: 12 m/s; Overall average: 10 m/s",
          "Final stage: 12 m/s; Overall average: 10.4 m/s",
          "Final stage: 8.0 m/s; Overall average: 12 m/s",
        ],
        answerIndex: 0,
        explanation:
          "Final stage speed = {{360 / 30 = 12}} m/s. Overall average speed = total distance ÷ total time (including the 20 s stop) = {{(440 + 360) / (50 + 20 + 30) = 800 / 100 = 8.0}} m/s. Choosing 10 m/s leaves out the 20 s stop, and 10.4 m/s wrongly averages the two moving stage speeds (8.8 and 12 m/s)!",
        hints: [
          "Final stage speed = {{360 / 30}}.",
          "For overall average speed, include the 20 s stop in total time: {{50 + 20 + 30 = 100}} s.",
        ],
      },
      {
        id: "further-forces-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pressure-solids-fluids",
        question: "A solid granite block measuring {{0.60 \"m\" * 0.30 \"m\" * 0.15 \"m\"}} rests flat on its **largest face**. It is then tipped upright to stand on its **smallest face**. By what factor does the pressure on the floor increase?",
        options: [
          "2 times larger",
          "3 times larger",
          "6 times larger",
          "4 times larger",
        ],
        answerIndex: 3,
        explanation:
          "Largest face area = {{0.60 * 0.30 = 0.18 \"m\"^2}}; smallest face area = {{0.30 * 0.15 = 0.045 \"m\"^2}}. Since the block's weight is unchanged and contact area becomes {{0.18 / 0.045 = 4}} times smaller, pressure increases by a factor of **4**. Guessing 2 times larger compares only adjacent side lengths instead of the largest and smallest face areas!",
        hints: [
          "Calculate the area of the largest face ({{0.60 * 0.30}}) and the smallest face ({{0.30 * 0.15}}).",
          "Divide the largest area by the smallest area to see how many times smaller {{A}} became.",
        ],
      },
      {
        id: "further-forces-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pressure-solids-fluids",
        question: "A hydraulic press uses an input force of **80 N** on a master piston of area {{4.0 \"cm\"^2}} to lift a **5000 N** steel die. What is the **minimum area** needed for the output lifting piston?",
        options: ["62.5 cm²", "250 cm²", "1000 cm²", "16 cm²"],
        answerIndex: 1,
        explanation:
          "Oil pressure = {{80 / 4.0 = 20 \"N/cm\"^2}}. Since the output piston feels the same pressure, {{A_2 = F_2 / P = 5000 / 20 = 250 \"cm\"^2}}. Choosing 62.5 cm² divides 5000 N by 80 N (finding the force ratio) without multiplying by the {{4.0 \"cm\"^2}} input area!",
        hints: [
          "Find the liquid pressure at the input piston: {{P = 80 / 4.0}} N/cm².",
          "Rearrange {{P = F / A}} to {{A_2 = 5000 / P}}.",
        ],
      },
      {
        id: "further-forces-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pressure-solids-fluids",
        question: "Kerosene (a light oil) has a density of **800 kg/m³**, while concentrated brine has a density of **1200 kg/m³**. At what depth in **oil** does the liquid pressure equal the liquid pressure at **6.0 m** depth in **brine**?",
        options: ["4.0 m", "6.0 m", "12.0 m", "9.0 m"],
        answerIndex: 3,
        explanation:
          "Since liquid pressure is proportional to {{rho * h}} (at constant {{g}}), set {{800 * h = 1200 * 6.0 = 7200}}, giving {{h = 7200 / 800 = 9.0}} m. Picking 4.0 m inverts the ratio — because oil is less dense than brine, you must go **deeper** in oil to support the same weight of liquid column per square metre!",
        hints: [
          "Liquid pressure depends on density × depth ({{P = rho * g * h}}).",
          "Because oil is less dense than brine, will you need a GREATER or SMALLER depth in oil to match the pressure?",
        ],
      },
      {
        id: "further-forces-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "pressure-solids-fluids",
        question: "At sea level, atmospheric pressure is **101 000 Pa**. What total force does the atmosphere exert on the outer glass surface of a flat square spacecraft viewport measuring **0.40 m by 0.40 m**?",
        options: ["40 400 N", "631 250 N", "16 160 N", "80 800 N"],
        answerIndex: 2,
        explanation:
          "Viewport area = {{0.40 * 0.40 = 0.16 \"m\"^2}}. Rearranging {{P = F / A}} gives {{F = P * A = 101 000 * 0.16 = 16 160}} N. Choosing 40 400 N multiplies pressure by side length (0.40 m) instead of area, while 631 250 N divides pressure by area instead of multiplying!",
        hints: [
          "Calculate the area of the square viewport first: {{0.40 * 0.40 \"m\"^2}}.",
          "Rearrange {{P = F / A}} to {{F = P * A}} and multiply by 101 000 Pa.",
        ],
      },
      {
        id: "further-forces-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "pressure-solids-fluids",
        question: "A rigid sealed steel cylinder of air is moved out of a cool storeroom into bright sunshine so its temperature rises by 25 °C. How does the particle model explain the resulting pressure rise?",
        options: [
          "Particles move faster in the fixed volume, colliding harder and more often with the walls",
          "Particles expand in diameter until they press continuously against the metal walls",
          "Heat generates brand-new air molecules inside the sealed tank, doubling the gas mass",
          "Particles slow down and clump near the steel walls, pushing outward with extra weight",
        ],
        answerIndex: 0,
        explanation:
          "Heating a gas at fixed volume raises the average speed of its particles, so they strike the rigid walls **more frequently and with greater force**, increasing pressure. Claiming particles themselves swell up or multiply inside a sealed tank is a classic particle-model misconception!",
        hints: [
          "Remember individual gas particles never expand or multiply inside a sealed container.",
          "Link higher temperature → faster motion → collision frequency and collision force.",
        ],
      },
      {
        id: "further-forces-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "moments-hookes-law",
        question: "A **uniform** 4.0 m metal girder (whose weight {{W}} acts at its midpoint, 2.0 m from either end) balances horizontally on a pivot **1.5 m from the left end** when a **180 N** load hangs at the far left end (0 m). What is the weight {{W}} of the girder?",
        options: ["135 N", "540 N", "180 N", "90 N"],
        answerIndex: 1,
        explanation:
          "Anticlockwise moment of the 180 N load = {{180 * 1.5 = 270}} Nm. The girder's midpoint (2.0 m from the left) sits {{2.0 - 1.5 = 0.50}} m to the right of the pivot, so {{W * 0.50 = 270}} → {{W = 270 / 0.50 = 540}} N. Choosing 135 N wrongly uses 2.0 m (distance from the end) instead of 0.50 m (distance from the pivot)!",
        hints: [
          "Measure EVERY distance from the pivot at 1.5 m — how far right of the pivot is the midpoint at 2.0 m?",
          "Set {{W * 0.50 = 180 * 1.5}} and solve for {{W}}.",
        ],
      },
      {
        id: "further-forces-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "moments-hookes-law",
        question: "A light (negligible-weight) **3.0 m** rod carries a **40 N** weight at its left end and an **80 N** weight at its right end. How far from the **left end** must the pivot be placed so the rod balances horizontally?",
        options: ["2.0 m", "1.0 m", "1.5 m", "2.25 m"],
        answerIndex: 0,
        explanation:
          "Let the pivot be distance {{x}} from the left end, so it is {{(3.0 - x)}} from the right end. By the Principle of Moments: {{40 x = 80 (3.0 - x) = 240 - 80 x}} → {{120 x = 240}} → {{x = 2.0}} m (closer to the heavier 80 N weight!). Picking 1.0 m gives the distance from the RIGHT end instead of the LEFT end!",
        hints: [
          "Should the pivot sit closer to the lighter 40 N weight or the heavier 80 N weight?",
          "Check each distance by testing {{40 * x = 80 * (3.0 - x)}}.",
        ],
      },
      {
        id: "further-forces-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "moments-hookes-law",
        question: "A student plots **Extension (m)** on the **y-axis** and **Force (N)** on the **x-axis** for two springs obeying Hooke's Law. Spring M gives a **steeper** straight line through the origin than Spring N. What does this show?",
        options: [
          "Spring M is stiffer and has a larger spring constant k than Spring N",
          "Spring M has already exceeded its elastic limit whereas Spring N has not",
          "Both springs have the exact same spring constant because both lines are straight",
          "Spring M is stretchier and has a smaller spring constant k than Spring N",
        ],
        answerIndex: 3,
        explanation:
          "Because the axes are swapped (y = Extension, x = Force), gradient = {{e / F = 1 / k}}. A steeper line means **more extension per newton**, so Spring M is **stretchier** with a **smaller spring constant {{k}}**. Automatically saying 'steeper = stiffer' without checking the axes is a classic exam trap!",
        hints: [
          "Always check the axes first! Here y = Extension and x = Force, so rise ÷ run = {{e / F}}.",
          "If Spring M has a larger extension for the same 10 N force, is it stiffer or stretchier?",
        ],
      },
      {
        id: "further-forces-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "moments-hookes-law",
        question: "An unstretched spring measures **16 cm**. When a **5.0 N** load hangs from it, its total length is **24 cm**. Within its limit of proportionality, what will its **total stretched length** be under a **12.5 N** load?",
        options: ["60 cm", "36 cm", "20 cm", "32 cm"],
        answerIndex: 1,
        explanation:
          "At 5.0 N, extension = {{24 - 16 = 8.0}} cm ({{8.0 / 5.0 = 1.6 \"cm/N\"}}). At 12.5 N (2.5× the load), extension = {{2.5 * 8.0 = 20}} cm, so total stretched length = {{16 + 20 = 36}} cm. Choosing 60 cm wrongly multiplies total length (24 cm) by 2.5, while 20 cm forgets to add the 16 cm unstretched length back on!",
        hints: [
          "Find the extension at 5.0 N first: {{24 - 16 = 8.0}} cm ('E is Extra, never Entire!').",
          "Scale that extension by {{12.5 / 5.0 = 2.5}}, then ADD the 16 cm original length back on.",
        ],
      },
      {
        id: "further-forces-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "moments-hookes-law",
        question: "A **5.0 kg** rock sample is hung from a spring balance of spring constant {{k = 200 \"N/m\"}} on Earth ({{g = 10 \"N/kg\"}}), and later hung from the **exact same spring** on the Moon ({{g = 1.6 \"N/kg\"}}). How much **less** does the spring extend on the Moon than on Earth?",
        options: ["0.00 m", "0.04 m", "0.21 m", "0.25 m"],
        answerIndex: 2,
        explanation:
          "On Earth: {{W = 5.0 * 10 = 50}} N → {{e_\"Earth\" = 50 / 200 = 0.25}} m. On the Moon: {{W = 5.0 * 1.6 = 8.0}} N → {{e_\"Moon\" = 8.0 / 200 = 0.04}} m. Difference = {{0.25 - 0.04 = 0.21}} m. Choosing 0.00 m mistakenly thinks identical mass creates identical spring stretch despite different weights, while 0.04 m reports the Moon extension rather than the difference!",
        hints: [
          "A spring stretches according to WEIGHT ({{W = m * g}}), not mass alone! Find the rock's weight on Earth and on the Moon.",
          "Calculate both extensions using {{e = W / 200}}, then subtract Moon extension from Earth extension.",
        ],
      },
    ],
  },
];
