# Storyboard — Episode 8: The Parachute That Flew Upward
**Show:** *Beaker Breakers* (Year 9 Science · Lab S2, Singapore)
**Topic:** `further-forces` — Further Forces, Motion & Pressure (`lib/topics/further-forces/guide.ts`)
**Cast:** `neel` (Year 9 lab enthusiast), `ms_wong` (Year 9 Science Teacher), `helix` (Biology orb), `beaker` (Chemistry card), `spark` (Physics shield), `narr` (Narrator).
**Shared helpers (`lessons/sitcom-further-forces/lib.js`):** `ep8Pill` (status pill), `ep8ForceArrow` (animated labelled force arrow), `ep8MiniGraph` (clean graph axes helper), `ep8Spring` (animated helical spring coil with load), `ep8Skydiver` (mini parachute & diver icon). All prefixed `ep8` to avoid global collisions.

---

## cold: The Parachute That Flew Upward (Cold Open, no card)
Layout: Lab S2 room (`sci9Room`) cutting to punchy confessionals (`spark`, `beaker`) and ending on the `sci9Title` Episode 8 banner with all 5 cast members.
- `open`: Camera slowly pans across Lab S2; location pill **Lab S2 · Year 9 Science · Singapore** pops in.
- `neel1`: Neel excitedly unveils his red-bordered **NEEL'S STUNT POSTER** showing 4 classic Forces blunders (parachute blasts upward + 60 kg "weight", flat v–t line = stopped, 1 m² = 100 cm², total 27 cm plugged into Hooke's Law). Strike-through slashes the first blunder.
- `spark1`: Confessional on Spark (shock + screen shake): Physics Alert card bursts in — opening a parachute creates an **upward resultant force** that **decelerates** the diver while still falling downward! **MYTH BUSTED!** stamp slams down.
- `helix1`: Room shot on Helix (annoyed): Motion Graph alert card — always check the **y-axis first**; a flat line above zero on a velocity–time graph means **constant velocity**, NOT stopped!
- `beaker1`: Confessional on Beaker (annoyed + screen shake): Units & Hooke's Law card — **1 m² = 10 000 cm²** (never 100!), and Hooke's Law uses **extension**, never entire length!
- `wong1`: Room shot on Ms Wong (warm, composed): Episode roadmap card **FORCES, MOTION & PRESSURE** previewing all five teaching scenes.
- `title`: Full-screen **BEAKER BREAKERS** title card (`Episode 8: The Parachute That Flew Upward`) with all 5 cast lined up along the bottom.

---

## newton: Resultant forces, Newton's laws & skydivers
Layout: Spotlight stage (`sci9StageBg`) and Lab S2 room (`sci9Room`) alternating with animated physics diagrams and worked step panels.
- `space`: Animated deep-space spacecraft gliding steadily across a starfield with engines OFF (`F_res = 0` → constant velocity forever), contrasting Earth friction/air resistance.
- `vec`: Two-column `sci9Compare` panel: **SCALARS (Size only)** vs **VECTORS (Size + Direction)**, plus an animated 1D resultant-force bar showing same-direction adding and opposite-direction subtracting.
- `laws`: Three-row animated Newton's Laws board (`1st Law: F_res = 0`, `2nd Law: F = m × a`, `3rd Law: Equal & Opposite pairs`) revealing each law in sync with Spark's narration.
- `car`: `sci9Steps` worked example for the **1200 kg electric car** (4200 N forward − 1800 N drag = 2400 N forward → `a = 2400 ÷ 1200 = 2.0 m/s²`), paired with a mini force-arrow car sketch.
- `massweight`: Side-by-side **Earth (g = 10 N/kg)** vs **Moon (g = 1.6 N/kg)** astronaut comparison panel: mass stays **72 kg** everywhere, while weight drops from **720 N** to **115.2 N**.
- `sky1`: **SHOWPIECE (Part 1)** — Four-stage animated **Skydiver Force Balance (Weight = 700 N)** panel! Stage 1 (Jump out: Drag 0 N, F_res = 700 N ↓, max acceleration) and Stage 2 (Terminal v₁: Drag 700 N ↑ balances Weight 700 N ↓, F_res = 0 N, high constant speed) animate with live force arrows.
- `sky2`: **SHOWPIECE (Part 2)** — Stages 3 & 4 light up on the same skydiver board! Stage 3 (Parachute opens: Drag spikes to 1400 N ↑ → F_res = 700 N ↑, **decelerates downward** — NEVER shoots up!) and Stage 4 (Slow safe terminal v₂: Drag drops back to 700 N ↑ = Weight, F_res = 0 N).
- `heavier`: Confessional/stage insight card explaining why a heavier skydiver reaches a **higher terminal velocity** (must fall faster so air molecules slam harder/more often until drag balances greater weight), plus **hammer & feather in vacuum** (`a = mg/m = g`, mass cancels!).

---

## graphs: Distance–time & velocity–time graphs
Layout: Stage & Lab S2 with clean custom SVG coordinate graphs, shaded area polygons, and worked-example step panels.
- `yaxis`: Discovery mystery card — a horizontal line with two opposing speech bubbles ("Stopped!" vs "20 m/s!"), resolved by flashing **CHECK THE Y-AXIS FIRST!** badges.
- `eqs`: Motion Equations panel displaying **Average speed (`v = d ÷ t`)** and **Acceleration (`a = (v − u) ÷ t`, in m/s²)**, flagging that negative `a` means **deceleration**.
- `decode`: **SHOWPIECE** — Side-by-side animated **Distance–Time** vs **Velocity–Time** Graph Decoder! Left plot draws steady → stationary → faster (`Gradient = Speed`); right plot draws acceleration → constant v → deceleration with animated shaded area (`Gradient = Accel | Area = Distance`), stamped with the **G-A-A-D** mnemonic pill.
- `curve`: Comparison card highlighting subtle graph shapes: upward steeper curve on distance–time = accelerating; straight diagonal down on distance–time = returning to start, vs straight diagonal down on velocity–time = constant deceleration.
- `cyclist`: `sci9Steps` worked example for the **Cyclist Distance–Time journey** (180 m in 15 s → 12 m/s; 10 s stop; 120 m in 15 s → total 300 m ÷ 40 s = **7.5 m/s**), with red warning banner: include stops, never average stage speeds!
- `mrt1`: Animated **MRT Train Velocity–Time Graph** (0 → 20 m/s in 10 s, steady 20 m/s for 25 s, braking to 0 in 5 s) drawing the rise-over-run gradient triangle for initial acceleration `(20 − 0) ÷ 10 = 2.0 m/s²`.
- `mrt2`: Same MRT graph slices vertically with dashed lines into **Triangle 1 (100 m)** + **Rectangle (500 m)** + **Triangle 2 (50 m)**, summing live to **650 m total distance**!
- `f1`: Real-world card linking **Formula 1 Singapore Night Race** carbon brakes (>50 m/s² steep downward slope on v–t telemetry) and reminding why Area = Distance (`d = v × t` and `½ v × t`).

---

## pressure: Pressure in solids, liquids & gases
Layout: Stage & Lab S2 with animated solid blocks, spouting tank jets, live bouncing gas particles, and altitude gauge.
- `snow`: Discovery & worked comparison panel — **600 N Hiker: Boots (`0.04 m²` → `15 000 Pa`) vs Snowshoes (`0.24 m²` → `2500 Pa`)**, showing 6× larger area cuts pressure to one-sixth while weight stays 600 N.
- `solid`: `P = F ÷ A` formula card (`1 Pa = 1 N/m²`) with two visual strips: **High Pressure (small A)** — sharp knives, pins, ice skates, boot studs — vs **Low Pressure (large A)** — snowshoes, bulldozer tracks, camel feet, wide straps — plus the **×2 shoes / ×4 tyres** alert!
- `brick`: `sci9Steps` worked example for the **36 N rectangular brick (15 cm × 8 cm)** showing both **0.30 N/cm²** and converting **120 cm² ÷ 10 000 = 0.012 m² → 3000 Pa**, with a bold **`1 m² = 10 000 cm²`** warning badge!
- `liquid`: **SHOWPIECE (Part 1)** — Animated **Spouting Water Tank & Marina Barrage Dam**! Three parabolic water jets shoot farther with depth (lowest hole = highest pressure), acting equally in all directions; dam cross-section thickens toward the base; depth + density callouts + width-cancellation note (`P = ρ g h`).
- `gas`: **SHOWPIECE (Part 2)** — Live animated **Gas Particle Collisions** container (`particleBox` in `'gas'` mode) with pressure gauge rising as temperature increases (faster, harder, more frequent wall hits) or volume shrinks (more particles per unit volume → more frequent hits).
- `atmo`: Atmospheric pressure altitude profile — **101 000 Pa (101 kPa)** at sea level dropping to under a quarter at **11 km aircraft cruising altitude** (pressurised cabins, popping ears), plus the collapsing juice-carton explanation (external air pushes walls inward!).

---

## moments: Moments, levers & equilibrium
Layout: Stage & Lab S2 with door-pivot diagram, force-multiplier lever visual, animated balancing seesaw, and Singapore tower crane card.
- `door`: Discovery panel showing a classroom door from above: pushing near the **hinges (small d)** needs huge force vs pushing at the **handle (large d)** needs half the force — introducing **Moment = F × d** (newton-metres, Nm, **perpendicular** distance in m).
- `lever`: Animated **Crowbar Force Multiplier** diagram (200 N effort at `5d` lifting 1000 N boulder at `d`: `200 × 5d = 1000 × d`) showing levers multiply **force**, never energy, and reminding to convert **cm → m (÷ 100)**.
- `principle`: Principle of Moments rule card with mnemonic pill **Clock = Anti-Clock at the Pivot**, plus tip to put a finger on the pivot and **add** multiple moments on the same side.
- `seesaw`: **SHOWPIECE** — Animated **Balanced Seesaw** worked example! Beam tilts into horizontal equilibrium as Maya (**400 N** at **1.8 m** left → `720 Nm ACW`) balances her brother (**600 N** at **1.2 m** right → `720 Nm CW`) with step-by-step solving (`d = 720 ÷ 600 = 1.2 m`).
- `crane`: Singapore skyline **Tower Crane** real-world card showing massive concrete counterweights on the short rear arm balancing heavy steel loads far out on the jib.

---

## hooke: Hooke's law & stretching springs
Layout: Stage & Lab S2 with an animated hanging coil spring coupled directly to a live Force–Extension graph and worked-example steps.
- `ext`: Extension rule panel with a side-by-side unstretched (`L₀`) vs stretched spring visual and bold mnemonic banner **E IS EXTRA, NEVER ENTIRE!** (`e = stretched length − original length`).
- `law`: **Hooke's Law** formula card (`F = k × e`) defining **spring constant `k`** (stiffness in **N/m** = gradient of F–e graph) and comparing a stiff spring (steep line, high `k`) with a softer spring.
- `graph`: **SHOWPIECE** — Animated **Helical Spring + Live Force–Extension Graph**! As weights hang on the spring, the plot traces the straight green **Elastic** line through the origin up to the glowing red **Limit of Proportionality**, then bends into a dashed red **Plastic (Inelastic)** curve where the spring stays permanently stretched!
- `springex`: `sci9Steps` worked example for the **steel spring** (`L₀ = 12 cm`, 6.0 N → 27 cm): (a) `e = 27 − 12 = 15 cm = 0.15 m`, (b) `k = 6.0 ÷ 0.15 = 40 N/m`, (c) for 10 N, `e = 10 ÷ 40 = 0.25 m` (total 37 cm).
- `car_susp`: Real-world card on **Car Suspension Coil Springs** (engineered with high spring constant `k` and wide elastic limits to absorb potholes elastically without permanent plastic deformation).

---

## recap: Save yourself some marks (★)
Layout: Lab S2 room for the 3 memory hooks, then 6 rapid confessional cards targeting the top exam traps from `guide.ts`.
- `intro`: Ms Wong frames the 3 memory hooks and 6 Year 9 Physics exam traps.
- `hooks`: Neel stacks 3 bright tick cards: **G-A-A-D**, **E is Extra, never Entire!**, and **Clock = Anti-Clock at the Pivot**.
- `t1`–`t6`: Six confessional trap cards (`spark`, `helix`, `beaker`, `ms_wong`, `neel`, `spark`) covering:
  1. Using only driving force in `F = ma` instead of subtracting drag first (and parachute shoots upward myth).
  2. Not checking the y-axis on motion graphs (and forgetting the `½` on v–t triangles or averaging stage speeds).
  3. Dividing cm² by 100 instead of **10 000**, or forgetting ×2 shoes / ×4 tyres in `P = F ÷ A`.
  4. Using total stretched length instead of **extension** (`L − L₀`) in `F = k × e`.
  5. Forgetting to convert **cm → m (÷ 100)** in moments (`Nm`) or spring constants (`N/m`).
  6. Confusing **mass (kg)** and **weight (N)**, or multiplying weight in newtons by `g` a second time!

---

## quiz: Quick-fire quiz (?) + Callback Stinger
Layout: `sci9QuizScene` game-show stage with rotating gold rays, cast speaker on left, question/answer cards & 4-second countdown ring on right; transitions smoothly at `sting1` (hiding outro card) into Neel's redeemed stunt report.
- `intro`: Neel launches the 5 quick-fire Lab S2 questions.
- `q1`/`a1` (Spark): 1500 kg van, 5100 N forward, 2100 N drag → **3000 N forward; 2 m/s²**.
- `q2`/`a2` (Helix): Racing drone 0 → 18 m/s in 6 s (v–t triangle area) → **54 m**.
- `q3`/`a3` (Beaker): 4800 N concrete block on 0.60 m² + cm² in 1 m² → **8000 Pa; 10 000 cm²**.
- `q4`/`a4` (Ms Wong): Spanner 85 N at 0.30 m + equilibrium rule → **25.5 Nm; sum CW = sum ACW**.
- `q5`/`a5` (Neel): Spring `k = 80 N/m`, `e = 0.15 m` + past limit of proportionality → **12 N; curves & permanent plastic deformation**.
- `outro`: Neel points learners to **Practise** to lock in forces, graphs, pressure, moments, and Hooke's Law.
- `sting1`–`sting2`: Neel unveils **NEEL'S REDEEMED STUNT REPORT** (700 N parachute decelerates downward, y-axis checked + 650 m area, 1 m² = 10 000 cm², balanced seesaw & extra extension only) → Spark slams down a green **PHYSICS APPROVED!** stamp!
