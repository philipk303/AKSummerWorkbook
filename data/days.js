// Each day = one "Operation" for The Hidden Hearts. 5 Trials per operation: math, science, writing, empathy, logic.
// Academic level: rising 6th grader, targeting 6th-7th grade standards. Theme: original heist/mask academy, P5R-inspired (no trademarked names).
window.DAYS_DATA = [

// ===================== CASE FILE 1 — WEEK 1 =====================
{
  id:1, month:1, week:1, title:"Calling Card: Welcome to the Hidden Hearts",
  flavor:"You've been recruited into the Hidden Hearts, a secret crew that helps people face the truths hiding in their hearts. Your first calling card: prove your ratio sense.",
  math:{ skill:"Ratios & rates (intro)",
    problems:[
      {q:"A crew has 3 strategists for every 2 scouts. Write this ratio (strategists:scouts).", type:"text", answer:"3:2"},
      {q:"If a getaway car travels 90 miles in 2 hours, what is its rate in miles per hour?", type:"text", answer:"45"},
      {q:"A recipe ratio for smoke pellets is 4 parts powder to 1 part charcoal. If you use 12 parts powder, how much charcoal (same ratio)?", type:"text", answer:"3"},
      {q:"Which ratio is equivalent to 2:3? ", type:"mc", choices:["4:6","3:2","6:8"], answer:"4:6"}
    ]},
  science:{ topic:"Cells: The Basic Unit of Life",
    fact:"All living things are made of cells. Plant cells have a rigid cell wall and chloroplasts; animal cells don't. Every cell has a nucleus (control center) and cytoplasm.",
    problems:[
      {q:"What structure controls the activities of a cell?", type:"mc", choices:["The nucleus","The cell wall","The mitochondria"], answer:"The nucleus"},
      {q:"Which structure is found in plant cells but NOT animal cells?", type:"mc", choices:["Cell wall","Nucleus","Cytoplasm"], answer:"Cell wall"}
    ]},
  writing:{ prompt:"Write the opening scene of your own heist story: you've just been recruited into the Hidden Hearts. Describe the secret hideout where the crew meets, using vivid sensory details.", minWords:60},
  empathy:{ scenario:"On your first day with the crew, another new recruit seems nervous and is hanging back from the group.",
    prompt:"Write what you'd say or do to help them feel like they belong, and explain why first impressions matter on a team."},
  logic:{ problems:[
      {q:"Pattern: 2, 6, 18, 54, __ (hint: multiply by 3)", type:"text", answer:"162"},
      {q:"A coded note reads 'MEET AT MIDNIGHT' but every letter is shifted forward by 1 (A→B). What would the coded version of 'CAT' be?", type:"text", answer:"dbu"}
    ]}
},
{
  id:2, month:1, week:1, title:"The Percent Heist",
  flavor:"Every good heist needs a cut. Today's trial: percentages in the real world.",
  math:{ skill:"Percent of a number, discounts & tax",
    problems:[
      {q:"A gadget costs $80, with a 25% discount. What is the discount amount?", type:"text", answer:"20"},
      {q:"After the 25% discount, what is the new price of the $80 gadget?", type:"text", answer:"60"},
      {q:"A $40 item has 8% sales tax added. How much is the tax?", type:"text", answer:"3.2"},
      {q:"What is 15% of 200?", type:"text", answer:"30"}
    ]},
  science:{ topic:"Classification of Living Things",
    fact:"Scientists classify living things into groups: Kingdom, Phylum, Class, Order, Family, Genus, Species. This helps organize the huge diversity of life on Earth.",
    problems:[
      {q:"What is the broadest classification group: Kingdom or Species?", type:"mc", choices:["Kingdom","Species"], answer:"Kingdom"},
      {q:"Humans, dogs, and whales all belong to which kingdom?", type:"mc", choices:["Animalia (Animal)","Plantae (Plant)","Fungi"], answer:"Animalia (Animal)"}
    ]},
  writing:{ prompt:"Write a persuasive paragraph convincing your crew leader why your team deserves a bigger cut (percentage) of the next heist's reward. Use at least 2 strong, logical reasons.", minWords:55},
  empathy:{ scenario:"After a successful mission, the reward is split unevenly and one teammate who worked hard gets a smaller share by mistake.",
    prompt:"Write how you'd speak up to make sure the split is fair, in a way that doesn't create unnecessary conflict."},
  logic:{ problems:[
      {q:"If a heist reward of $500 is split so that one person gets 40%, how much do they get?", type:"text", answer:"200"},
      {q:"Riddle: I have branches but no leaves, no fruit, no trunk. What am I?", type:"mc", choices:["A bank (branch)","A tree","A river"], answer:"A bank (branch)"}
    ]}
},
{
  id:3, month:1, week:1, title:"Integer Infiltration",
  flavor:"Sneaking through a building means moving up and down floors — like integers on a number line.",
  math:{ skill:"Integer operations review",
    problems:[
      {q:"-8 + 15 = ?", type:"text", answer:"7"},
      {q:"-6 − (-10) = ?", type:"text", answer:"4"},
      {q:"-7 × 3 = ?", type:"text", answer:"-21"},
      {q:"-36 ÷ -6 = ?", type:"text", answer:"6"}
    ]},
  science:{ topic:"Genetics: Inherited Traits",
    fact:"Offspring inherit traits from their parents through genes. Some traits are dominant (more likely to show) and some are recessive (often hidden unless both copies are recessive).",
    problems:[
      {q:"A trait that is more likely to be expressed is called:", type:"mc", choices:["Dominant","Recessive","Random"], answer:"Dominant"},
      {q:"If both parents carry a recessive gene, can their child show the recessive trait?", type:"mc", choices:["Yes","No"], answer:"Yes"}
    ]},
  writing:{ prompt:"Write a scene where your character sneaks from the basement (floor -2) up to the rooftop (floor 8) of a target building, describing each floor they pass and what they notice.", minWords:55},
  empathy:{ scenario:"A teammate inherited a reputation (good or bad) from an older sibling who used to be on the crew, and people judge them based on it.",
    prompt:"Write how you'd help others see this teammate for who THEY actually are, not just their family history."},
  logic:{ problems:[
      {q:"If you start on floor -3 and move up 7 floors, what floor are you on?", type:"text", answer:"4"},
      {q:"True or False: a recessive trait can skip a generation and reappear later.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:4, month:1, week:1, title:"Order of Operations: The Vault Code",
  flavor:"The vault's code only opens if you solve the equation in the exact right order.",
  math:{ skill:"Order of operations with exponents (PEMDAS)",
    problems:[
      {q:"3 + 2² × 4 = ?", type:"text", answer:"19"},
      {q:"(5 + 3)² ÷ 2 = ?", type:"text", answer:"32"},
      {q:"10 − 3² + 1 = ?", type:"text", answer:"2"},
      {q:"4 × (6 − 2)² = ?", type:"text", answer:"64"}
    ]},
  science:{ topic:"Atoms & the Periodic Table",
    fact:"Atoms are the basic building blocks of matter, made of protons, neutrons, and electrons. The periodic table organizes elements by their number of protons (atomic number).",
    problems:[
      {q:"What particle in an atom has a positive charge?", type:"mc", choices:["Proton","Electron","Neutron"], answer:"Proton"},
      {q:"The periodic table organizes elements by their:", type:"mc", choices:["Atomic number (protons)","Color","Alphabet"], answer:"Atomic number (protons)"}
    ]},
  writing:{ prompt:"Write a tense scene where your crew must solve the vault's order-of-operations code before the guards return. What's at stake if they get it wrong?", minWords:55},
  empathy:{ scenario:"Under pressure during a stressful task, one teammate starts rushing and skipping steps, causing mistakes.",
    prompt:"Write how you'd calmly help them slow down and follow the right order, without making them feel incompetent."},
  logic:{ problems:[
      {q:"6 + 4 × 2² = ?", type:"text", answer:"22"},
      {q:"Why does the order you solve a multi-step problem in actually matter? Give a real example.", type:"text", answer:"open"}
    ]}
},
{
  id:5, month:1, week:1, title:"Boss Trial: Week 1 Showdown",
  flavor:"The crew's handler tests everything you've learned this week before clearing you for real missions.",
  math:{ skill:"Mixed review (ratios, percent, integers, order of operations)",
    problems:[
      {q:"What is 20% of 150?", type:"text", answer:"30"},
      {q:"-9 + 4 × 2 = ?", type:"text", answer:"-1"},
      {q:"A ratio of 5:4 — if the first number is 20, what is the second?", type:"text", answer:"16"},
      {q:"(2 + 3)² − 10 = ?", type:"text", answer:"15"}
    ]},
  science:{ topic:"Week 1 Science Review",
    fact:"This week: cells, classification, genetics, and atoms/periodic table.",
    problems:[
      {q:"What controls a cell's activities?", type:"mc", choices:["The nucleus","The cell wall","Oxygen"], answer:"The nucleus"},
      {q:"What are atoms made of?", type:"mc", choices:["Protons, neutrons, electrons","Only water","Light"], answer:"Protons, neutrons, electrons"}
    ]},
  writing:{ prompt:"Write the climax of Week 1's story arc: your crew completes its first real operation using everything learned this week. What's the target, and how does it go?", minWords:70},
  empathy:{ scenario:"After a hard first week together, your crew is still learning to trust each other completely.",
    prompt:"Write a short reflection on what trust means to you, and one thing a teammate did this week that earned your trust."},
  logic:{ problems:[
      {q:"The vault's final lock needs (4+2)² ÷ 4. What's the answer?", type:"text", answer:"9"},
      {q:"Riddle: The more of this there is, the less you see. What is it?", type:"mc", choices:["Darkness","Light","Fog"], answer:"Darkness"}
    ]}
},

// ===================== WEEK 2 =====================
{
  id:6, month:1, week:2, title:"Proportional Reasoning",
  flavor:"Scaling a heist plan up or down requires understanding proportions.",
  math:{ skill:"Solving proportions",
    problems:[
      {q:"If 3 lockpicks open 9 doors, how many doors can 5 lockpicks open at the same rate?", type:"text", answer:"15"},
      {q:"If a map scale is 1 inch = 5 miles, how many miles is 4 inches?", type:"text", answer:"20"},
      {q:"Solve the proportion: 4/6 = x/9. What is x?", type:"text", answer:"6"}
    ]},
  science:{ topic:"Ecosystems & Energy Flow",
    fact:"Energy flows through ecosystems in a food chain: producers (plants) → primary consumers (herbivores) → secondary consumers (carnivores). Energy decreases at each level.",
    problems:[
      {q:"What do we call organisms that make their own food, like plants?", type:"mc", choices:["Producers","Consumers","Decomposers"], answer:"Producers"},
      {q:"As energy moves up a food chain, the total amount of usable energy:", type:"mc", choices:["Decreases","Increases","Stays exactly the same"], answer:"Decreases"}
    ]},
  writing:{ prompt:"Write a planning scene where your crew scales up a small practice heist into a full real operation, explaining what needs to change proportionally (team size, time, equipment).", minWords:55},
  empathy:{ scenario:"A teammate's contribution feels small compared to others, but every role matters for a heist to succeed (like every level of a food chain).",
    prompt:"Write about how a 'small' role can still be essential to a team's success, with a specific example."},
  logic:{ problems:[
      {q:"If 2 scouts can map 1 building in 1 hour, how many hours would 1 scout take alone (twice the work)?", type:"text", answer:"2"},
      {q:"Which is a producer in a food chain: a tree, a rabbit, or a wolf?", type:"mc", choices:["A tree","A rabbit","A wolf"], answer:"A tree"}
    ]}
},
{
  id:7, month:1, week:2, title:"Algebraic Expressions: The First Mask",
  flavor:"Every Hidden Heart eventually learns to write their own code — algebraic expressions are your first mask.",
  math:{ skill:"Writing & simplifying algebraic expressions",
    problems:[
      {q:"Write an expression for 'a number n times 5, plus 3'.", type:"text", answer:"5n+3"},
      {q:"Simplify: 3x + 5x", type:"text", answer:"8x"},
      {q:"Simplify: 7y − 2y + 4", type:"text", answer:"5y+4"},
      {q:"If x = 4, evaluate 3x − 2.", type:"text", answer:"10"}
    ]},
  science:{ topic:"Plate Tectonics",
    fact:"Earth's crust is broken into giant plates that slowly move. Where plates meet, they can cause earthquakes, volcanoes, or form mountains.",
    problems:[
      {q:"What can happen when two tectonic plates suddenly shift past each other?", type:"mc", choices:["An earthquake","A rainbow","A solar eclipse"], answer:"An earthquake"},
      {q:"Mountain ranges can form when plates:", type:"mc", choices:["Collide and push upward","Float away","Disappear"], answer:"Collide and push upward"}
    ]},
  writing:{ prompt:"Write a descriptive scene of your character discovering they can write secret 'mask codes' (algebraic expressions) to unlock hidden compartments. Describe the first one they crack.", minWords:55},
  empathy:{ scenario:"Two plates of personality — a careful planner and a bold risk-taker — keep clashing on your team, like tectonic plates.",
    prompt:"Write how their different styles could actually combine into a strength instead of constant friction."},
  logic:{ problems:[
      {q:"Simplify: 2(x + 3)", type:"text", answer:"2x+6"},
      {q:"If x = 5, what is 2x + 3?", type:"text", answer:"13"}
    ]}
},
{
  id:8, month:1, week:2, title:"One-Step Equations",
  flavor:"The handler leaves you a coded note: solve for the missing piece of the plan.",
  math:{ skill:"Solving one-step equations",
    problems:[
      {q:"x + 9 = 17. What is x?", type:"text", answer:"8"},
      {q:"x − 6 = 14. What is x?", type:"text", answer:"20"},
      {q:"5x = 45. What is x?", type:"text", answer:"9"},
      {q:"x ÷ 7 = 6. What is x?", type:"text", answer:"42"}
    ]},
  science:{ topic:"The Rock Cycle",
    fact:"Rocks constantly change form through the rock cycle: igneous rocks (cooled magma), sedimentary rocks (compressed layers), and metamorphic rocks (heat & pressure) can transform into each other over time.",
    problems:[
      {q:"What type of rock forms from compressed layers of sediment?", type:"mc", choices:["Sedimentary","Igneous","Metamorphic"], answer:"Sedimentary"},
      {q:"What two things can turn one rock type into a metamorphic rock?", type:"mc", choices:["Heat and pressure","Water and ice only","Wind alone"], answer:"Heat and pressure"}
    ]},
  writing:{ prompt:"Write a coded message (a short paragraph) your handler might send your crew, where solving a hidden equation reveals the real target location.", minWords:45},
  empathy:{ scenario:"Like rocks transforming under pressure, a tough situation this week has actually helped a teammate grow stronger.",
    prompt:"Write about a time pressure or a hard moment helped you (or someone you know) grow, rather than just feeling bad."},
  logic:{ problems:[
      {q:"x + 15 = 15. What is x?", type:"text", answer:"0"},
      {q:"Which rock type forms directly from cooled lava or magma?", type:"mc", choices:["Igneous","Sedimentary","Metamorphic"], answer:"Igneous"}
    ]}
},
{
  id:9, month:1, week:2, title:"Coordinate Plane: Mapping the Target",
  flavor:"Every good heist starts with a map — plot the target's location using coordinates.",
  math:{ skill:"Plotting points in all 4 quadrants",
    problems:[
      {q:"Point (-4, 5) is in which quadrant? (negative x, positive y = Quadrant 2)", type:"text", answer:"2"},
      {q:"Point (3, -6) is in which quadrant?", type:"text", answer:"4"},
      {q:"What is the distance between (2,3) and (2,8) along the y-axis?", type:"text", answer:"5"},
      {q:"If you reflect point (3,4) across the x-axis, what's the new point?", type:"text", answer:"(3,-4)"}
    ]},
  science:{ topic:"Weather Fronts",
    fact:"A weather front is where two air masses meet. A cold front brings sudden storms; a warm front brings gradual clouds and rain.",
    problems:[
      {q:"Which type of front usually brings sudden, intense storms?", type:"mc", choices:["Cold front","Warm front","No front"], answer:"Cold front"},
      {q:"A weather front forms where:", type:"mc", choices:["Two air masses meet","The sun is brightest","Mountains form"], answer:"Two air masses meet"}
    ]},
  writing:{ prompt:"Write a planning scene where your crew uses a coordinate map (with quadrants) to track a target's movement through a city over four locations.", minWords:55},
  empathy:{ scenario:"A teammate keeps 'mapping' (assuming) other people's intentions negatively before getting to know them.",
    prompt:"Write how you'd encourage them to map people more fairly, based on real evidence instead of assumptions."},
  logic:{ problems:[
      {q:"If a target moves from (0,0) to (5,0) to (5,5), what shape path did they trace (in terms of direction changes)?", type:"mc", choices:["An L-shape (right then up)","A straight diagonal","A circle"], answer:"An L-shape (right then up)"},
      {q:"What is the midpoint between (0,0) and (8,0)?", type:"text", answer:"(4,0)"}
    ]}
},
{
  id:10, month:1, week:2, title:"Boss Trial: Week 2 Showdown",
  flavor:"This week's mission combines proportions, expressions, equations, and coordinates — your hardest test yet.",
  math:{ skill:"Mixed review",
    problems:[
      {q:"Solve: x + 12 = 30. What is x?", type:"text", answer:"18"},
      {q:"Simplify: 4x + 3x − 2", type:"text", answer:"7x-2"},
      {q:"If 4 scouts cover 8 blocks, how many blocks can 6 scouts cover (same rate)?", type:"text", answer:"12"},
      {q:"Point (-2,-5) is in which quadrant?", type:"text", answer:"3"}
    ]},
  science:{ topic:"Week 2 Science Review",
    fact:"This week: ecosystems/energy flow, plate tectonics, the rock cycle, and weather fronts.",
    problems:[
      {q:"What happens to energy as it moves up a food chain?", type:"mc", choices:["It decreases","It increases","It stays the same"], answer:"It decreases"},
      {q:"A cold front usually brings what kind of weather?", type:"mc", choices:["Sudden storms","Calm clear skies always","No change"], answer:"Sudden storms"}
    ]},
  writing:{ prompt:"Write the next saga chapter: your crew executes their biggest operation yet, combining a coded vault equation and a coordinate map to reach the target. Tell the full scene.", minWords:70},
  empathy:{ scenario:"Two weeks in, your crew has had real wins and real friction — typical of any new team finding its rhythm.",
    prompt:"Write a reflection: what's one thing about working with this team that's been harder than you expected, and how are you handling it?"},
  logic:{ problems:[
      {q:"The vault code is 3x − 4 = 11. What is x?", type:"text", answer:"5"},
      {q:"Riddle: What kind of room has no doors or windows?", type:"mc", choices:["A mushroom","A bedroom","A bathroom"], answer:"A mushroom"}
    ]}
},

// ===================== WEEK 3 =====================
{
  id:11, month:1, week:3, title:"Two-Step Equations",
  flavor:"The handler's hardest codes need two steps to crack.",
  math:{ skill:"Two-step equations",
    problems:[
      {q:"2x + 5 = 17. What is x?", type:"text", answer:"6"},
      {q:"3x − 4 = 11. What is x?", type:"text", answer:"5"},
      {q:"4x + 8 = 32. What is x?", type:"text", answer:"6"},
      {q:"5x − 10 = 15. What is x?", type:"text", answer:"5"}
    ]},
  science:{ topic:"Newton's Laws of Motion (Intro)",
    fact:"Newton's First Law: objects stay at rest or in motion unless a force acts on them. Newton's Second Law: force = mass × acceleration. Newton's Third Law: every action has an equal and opposite reaction.",
    problems:[
      {q:"According to Newton's first law, an object at rest will stay at rest unless:", type:"mc", choices:["A force acts on it","It gets bored","Time passes"], answer:"A force acts on it"},
      {q:"Newton's third law says every action has an equal and opposite:", type:"mc", choices:["Reaction","Distraction","Direction only"], answer:"Reaction"}
    ]},
  writing:{ prompt:"Write a scene where your character must crack a two-step vault code while a guard's footsteps grow closer — build the tension.", minWords:55},
  empathy:{ scenario:"Like Newton's third law, your actions toward teammates always cause a reaction — kindness usually returns kindness, but so can harshness.",
    prompt:"Write about a time your own actions toward someone caused a clear 'equal reaction' (positive or negative), and what you learned."},
  logic:{ problems:[
      {q:"2x + 1 = 1. What is x?", type:"text", answer:"0"},
      {q:"If pushing a cart harder makes it accelerate faster, which law of motion does that describe?", type:"mc", choices:["Newton's second law","Newton's first law","Newton's third law"], answer:"Newton's second law"}
    ]}
},
{
  id:12, month:1, week:3, title:"Circles: Circumference & Area",
  flavor:"The target's vault is round — calculate its circumference and area using pi.",
  math:{ skill:"Circumference & area of circles",
    problems:[
      {q:"A circle has radius 7. Its circumference ≈ 2πr. Using π≈3.14, what is the circumference (round to nearest whole)?", type:"text", answer:"44"},
      {q:"A circle has radius 5. Its area ≈ πr². Using π≈3.14, what is the area (round to nearest whole)?", type:"text", answer:"79"},
      {q:"If a circle's diameter is 10, what is its radius?", type:"text", answer:"5"}
    ]},
  science:{ topic:"Simple Machines Deep Dive",
    fact:"There are 6 types of simple machines: lever, wheel & axle, pulley, inclined plane, wedge, and screw. They all make work easier by changing the force needed.",
    problems:[
      {q:"A doorknob is an example of which simple machine?", type:"mc", choices:["Wheel and axle","Pulley","Wedge"], answer:"Wheel and axle"},
      {q:"A ramp used to roll a heavy crate up is an example of:", type:"mc", choices:["An inclined plane","A screw","A lever"], answer:"An inclined plane"}
    ]},
  writing:{ prompt:"Describe the round vault your crew must crack — its exact dimensions, the mechanisms (simple machines) protecting it, and the plan to get inside.", minWords:55},
  empathy:{ scenario:"Some problems feel like they go in circles with no progress, and a teammate is getting frustrated about it.",
    prompt:"Write encouragement that helps them see small progress they might be missing, even if it doesn't feel like a straight line forward."},
  logic:{ problems:[
      {q:"A circular vault door has circumference about 31.4. Using C=2πr (π≈3.14), what is its radius?", type:"text", answer:"5"},
      {q:"Which simple machine changes the direction of a force using a rope and wheel?", type:"mc", choices:["Pulley","Wedge","Screw"], answer:"Pulley"}
    ]}
},
{
  id:13, month:1, week:3, title:"Surface Area & Volume of Prisms",
  flavor:"The crew needs exact measurements to fit through a ventilation shaft (a rectangular prism).",
  math:{ skill:"Surface area & volume of rectangular prisms",
    problems:[
      {q:"A shaft is 2ft × 3ft × 10ft. What is its volume?", type:"text", answer:"60"},
      {q:"A box is 4×4×4. What is its surface area? (6 faces × 16)", type:"text", answer:"96"},
      {q:"A crate is 3×5×2. What is its volume?", type:"text", answer:"30"}
    ]},
  science:{ topic:"Energy Transformations",
    fact:"Energy changes forms constantly: chemical energy in batteries becomes electrical energy, which becomes light or motion. Energy is never lost, only transformed (conservation of energy).",
    problems:[
      {q:"A flashlight turns chemical energy (battery) into what two other forms?", type:"mc", choices:["Light and heat","Sound only","Nothing, it disappears"], answer:"Light and heat"},
      {q:"According to the law of conservation of energy, energy can be:", type:"mc", choices:["Transformed but not destroyed","Created from nothing","Destroyed completely"], answer:"Transformed but not destroyed"}
    ]},
  writing:{ prompt:"Write a tense scene where your character squeezes through a tight ventilation shaft, using its exact measurements to know if they'll fit, while energy (their flashlight) starts to run low.", minWords:55},
  empathy:{ scenario:"A teammate's energy and enthusiasm seem to be running low after a string of difficult missions (energy transformation/burnout).",
    prompt:"Write how you'd help 'recharge' a tired teammate's motivation in a supportive, non-pressuring way."},
  logic:{ problems:[
      {q:"A box has volume 100 and a base area (length×width) of 20. What is its height?", type:"text", answer:"5"},
      {q:"True or False: energy can be destroyed completely if you wait long enough.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:14, month:1, week:3, title:"Statistics: Mean, Median, Mode, Range",
  flavor:"Analyzing the target's daily patterns requires real statistics.",
  math:{ skill:"Mean, median, mode, range",
    problems:[
      {q:"Data: 4, 8, 6, 8, 9. What is the mode?", type:"text", answer:"8"},
      {q:"Data: 3, 7, 9, 12, 14. What is the median?", type:"text", answer:"9"},
      {q:"Data: 2, 5, 9. What is the mean?", type:"text", answer:"5.33"},
      {q:"Data: 4, 10, 6, 15. What is the range (max − min)?", type:"text", answer:"11"}
    ]},
  science:{ topic:"Scientific Method: Variables",
    fact:"In an experiment, the independent variable is what you change, the dependent variable is what you measure, and the control variables are kept the same to make the test fair.",
    problems:[
      {q:"In an experiment testing plant growth with different amounts of water, what is the independent variable?", type:"mc", choices:["The amount of water (what's changed)","The type of plant pot color","The room's wallpaper"], answer:"The amount of water (what's changed)"},
      {q:"What is measured as a result in an experiment called?", type:"mc", choices:["The dependent variable","The control","The hypothesis"], answer:"The dependent variable"}
    ]},
  writing:{ prompt:"Write a report-style paragraph analyzing the target's daily schedule data (made up by you) to predict the best time for the heist. Use statistics terms like average or range.", minWords:50},
  empathy:{ scenario:"You're comparing your own performance stats to teammates and feeling discouraged that you're 'below average' in one skill.",
    prompt:"Write a healthier perspective: how can you use your own personal data (your own growth over time) instead of just comparing to others?"},
  logic:{ problems:[
      {q:"Data: 5, 5, 5, 20. What's the mode?", type:"text", answer:"5"},
      {q:"If you change two things at once in an experiment, can you be sure which one caused the result?", type:"mc", choices:["No","Yes"], answer:"No"}
    ]}
},
{
  id:15, month:1, week:3, title:"Boss Trial: Week 3 Showdown",
  flavor:"Equations, circles, volume, and statistics all collide in this week's toughest operation.",
  math:{ skill:"Mixed review",
    problems:[
      {q:"3x + 2 = 14. What is x?", type:"text", answer:"4"},
      {q:"A circle has radius 4. Area ≈ πr² (π≈3.14). What is it (round to nearest whole)?", type:"text", answer:"50"},
      {q:"A box is 2×3×5. Volume?", type:"text", answer:"30"},
      {q:"Data: 6,8,10. What's the mean?", type:"text", answer:"8"}
    ]},
  science:{ topic:"Week 3 Science Review",
    fact:"This week: Newton's laws, circles in simple machines, energy transformations, and the scientific method's variables.",
    problems:[
      {q:"What does Newton's second law relate force, mass, and:", type:"mc", choices:["Acceleration","Color","Volume"], answer:"Acceleration"},
      {q:"What do we call the variable you intentionally change in an experiment?", type:"mc", choices:["Independent variable","Dependent variable","Control"], answer:"Independent variable"}
    ]},
  writing:{ prompt:"Write the saga's next chapter: your crew completes its most technical operation yet, requiring circle geometry, volume calculations, and the handler's coded equations all at once.", minWords:70},
  empathy:{ scenario:"Three weeks in, your crew is starting to feel like a real team, but everyone's patience is being tested by the toughest missions yet.",
    prompt:"Write a pep talk you'd give the crew about pushing through frustration together instead of turning on each other."},
  logic:{ problems:[
      {q:"The vault's final code: 2x − 6 = 0. What is x?", type:"text", answer:"3"},
      {q:"Riddle: What has a heart that doesn't beat?", type:"mc", choices:["An artichoke","A robot","A clock"], answer:"An artichoke"}
    ]}
},

// ===================== WEEK 4 =====================
{
  id:16, month:1, week:4, title:"Combining Like Terms & the Distributive Property",
  flavor:"Master the art of simplifying complex codes using the distributive property.",
  math:{ skill:"Distributive property & combining like terms",
    problems:[
      {q:"3(x + 4) = ?", type:"text", answer:"3x+12"},
      {q:"5(2x − 1) = ?", type:"text", answer:"10x-5"},
      {q:"Simplify: 4x + 3 + 2x − 1", type:"text", answer:"6x+2"},
      {q:"Simplify: 7y − 3 + 2y + 5", type:"text", answer:"9y+2"}
    ]},
  science:{ topic:"Waves: Sound & Light",
    fact:"Waves carry energy. Sound waves need a medium (air, water) to travel; light waves can travel through empty space. Wavelength and frequency determine pitch (sound) or color (light).",
    problems:[
      {q:"Can sound travel through the vacuum of space?", type:"mc", choices:["No","Yes"], answer:"No"},
      {q:"A higher frequency sound wave produces a:", type:"mc", choices:["Higher pitch","Lower pitch","Louder volume only"], answer:"Higher pitch"}
    ]},
  writing:{ prompt:"Write a scene where your crew must distribute (split up) tasks evenly across the team for a complex operation, mirroring the distributive property in math.", minWords:50},
  empathy:{ scenario:"Tasks for a big operation aren't being distributed fairly — one person has way more work than everyone else.",
    prompt:"Write how you'd bring this up to the team and suggest a fairer way to 'distribute' the workload."},
  logic:{ problems:[
      {q:"Simplify: 2(3x + 4) − 5", type:"text", answer:"6x+3"},
      {q:"If a wave has a longer wavelength, does it usually have a higher or lower frequency?", type:"mc", choices:["Lower frequency","Higher frequency"], answer:"Lower frequency"}
    ]}
},
{
  id:17, month:1, week:4, title:"Inequalities: Setting Boundaries",
  flavor:"Every operation has limits — learn to express boundaries using inequalities.",
  math:{ skill:"Solving and graphing simple inequalities",
    problems:[
      {q:"Solve: x + 4 < 10. What is the largest whole number x could be?", type:"text", answer:"5"},
      {q:"Solve: 2x ≥ 12. What is the smallest value of x?", type:"text", answer:"6"},
      {q:"Is x = 3 a solution to x > 5?", type:"mc", choices:["No","Yes"], answer:"No"}
    ]},
  science:{ topic:"Forces & Friction",
    fact:"Friction is a force that opposes motion between two surfaces. More friction means more resistance to sliding — important for sneaking quietly (less friction = less noise) or stopping safely (more friction = better grip).",
    problems:[
      {q:"Which surface would create LESS friction for sneaking quietly: carpet or smooth tile?", type:"mc", choices:["Smooth tile","Carpet","Same amount"], answer:"Smooth tile"},
      {q:"Friction generally does what to a moving object's speed?", type:"mc", choices:["Slows it down","Speeds it up","No effect"], answer:"Slows it down"}
    ]},
  writing:{ prompt:"Write a scene where your character must set a clear boundary (an inequality, like 'we can't stay past midnight') during a risky operation, and explain why that limit matters.", minWords:50},
  empathy:{ scenario:"A teammate keeps pushing past agreed-upon limits (like staying too late or taking on too much risk) without checking with the group.",
    prompt:"Write how you'd assertively remind them about respecting team boundaries, calmly but firmly."},
  logic:{ problems:[
      {q:"Solve: 3x − 2 > 7. What is the smallest whole number x could be?", type:"text", answer:"4"},
      {q:"True or False: setting clear boundaries with others is a form of healthy communication.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:18, month:1, week:4, title:"Scale Drawings & Maps",
  flavor:"Before any heist, the crew studies a scale drawing of the target building.",
  math:{ skill:"Scale drawings & scale factor",
    problems:[
      {q:"A blueprint scale is 1cm = 4m. How many meters does 5cm represent?", type:"text", answer:"20"},
      {q:"A model building is built at 1:50 scale. If the model is 10cm tall, how tall is the real building (in cm)?", type:"text", answer:"500"},
      {q:"If a map scale is 1 inch = 25 miles, how many miles is 3.5 inches?", type:"text", answer:"87.5"}
    ]},
  science:{ topic:"Astronomy: Star Life Cycles",
    fact:"Stars form from clouds of gas and dust, burn for millions to billions of years, and eventually die — some becoming white dwarfs, others exploding as supernovae or collapsing into black holes.",
    problems:[
      {q:"What happens when a very massive star reaches the end of its life?", type:"mc", choices:["It may explode as a supernova","It turns into a moon","It becomes a comet"], answer:"It may explode as a supernova"},
      {q:"Stars form from clouds of:", type:"mc", choices:["Gas and dust","Solid rock only","Pure water"], answer:"Gas and dust"}
    ]},
  writing:{ prompt:"Describe the scale drawing your crew studies before a major heist on a star-observatory tower — what details does the drawing reveal about getting inside?", minWords:55},
  empathy:{ scenario:"Just like a star's lifecycle has different stages, your own confidence has gone through ups and downs this summer.",
    prompt:"Write about a stage of growth (a 'lifecycle stage') you feel you're in right now with your skills or confidence."},
  logic:{ problems:[
      {q:"A scale of 1:100 means 1 unit on the drawing equals how many real units?", type:"text", answer:"100"},
      {q:"True or False: all stars will eventually become black holes.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:19, month:1, week:4, title:"Probability: Calculating the Odds",
  flavor:"Every heist carries risk — calculate the real odds before committing.",
  math:{ skill:"Basic & compound probability",
    problems:[
      {q:"A guard patrol has a 1/4 chance of passing at any given minute. What's the probability it does NOT pass?", type:"text", answer:"3/4"},
      {q:"If you flip a coin and roll a die, what's the probability of getting heads AND a 6? (1/2 × 1/6)", type:"text", answer:"1/12"},
      {q:"A bag has 3 red keys and 7 blue keys. What's the probability of grabbing a red key?", type:"text", answer:"3/10"}
    ]},
  science:{ topic:"The Atmosphere's Layers",
    fact:"Earth's atmosphere has layers: the troposphere (where weather happens, closest to ground), stratosphere (contains the ozone layer), and others above that.",
    problems:[
      {q:"Which layer of the atmosphere is closest to the ground, where weather happens?", type:"mc", choices:["Troposphere","Stratosphere","Exosphere"], answer:"Troposphere"},
      {q:"The ozone layer, which protects us from harmful UV rays, is found in the:", type:"mc", choices:["Stratosphere","Troposphere","Mesosphere"], answer:"Stratosphere"}
    ]},
  writing:{ prompt:"Write a scene where your crew calculates the odds of a risky window-climb operation, weighing probability against the reward. Do they go through with it?", minWords:55},
  empathy:{ scenario:"A teammate wants to take a risky shortcut in a group project that could save time but might also hurt the final result.",
    prompt:"Write how you'd help the team weigh the real risk versus reward together, instead of one person deciding alone."},
  logic:{ problems:[
      {q:"If there's a 1/5 chance of triggering an alarm each time you pick a lock, about how many picks before you'd expect to trigger it once?", type:"text", answer:"5"},
      {q:"True or False: taking a calculated risk after weighing pros and cons is different from acting recklessly.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:20, month:1, week:4, title:"Boss Trial: Case File 1 Finale",
  flavor:"The handler calls an emergency briefing — Case File 1's biggest target yet. Combine everything from this month to succeed!",
  math:{ skill:"Month 1 cumulative review",
    problems:[
      {q:"Solve: 4(x − 2) = 16. What is x?", type:"text", answer:"6"},
      {q:"A circle has radius 3. Area ≈ πr² (π≈3.14). Round to nearest whole.", type:"text", answer:"28"},
      {q:"Solve: 2x + 3 ≤ 11. What is the largest whole number x?", type:"text", answer:"4"},
      {q:"If a model is built at 1:20 scale and is 8cm, how tall is the real object (cm)?", type:"text", answer:"160"}
    ]},
  science:{ topic:"Month 1 Science Grand Review",
    fact:"You explored cells, classification, genetics, atoms, ecosystems, plate tectonics, the rock cycle, weather fronts, Newton's laws, simple machines, energy transformations, the scientific method, waves, friction, star life cycles, and the atmosphere!",
    problems:[
      {q:"What three particles make up an atom?", type:"mc", choices:["Protons, neutrons, electrons","Cells, tissues, organs","Rocks, sand, dirt"], answer:"Protons, neutrons, electrons"},
      {q:"What do we call the variable a scientist intentionally changes?", type:"mc", choices:["Independent variable","Control variable","Dependent variable"], answer:"Independent variable"}
    ]},
  writing:{ prompt:"Write the grand finale of Case File 1: your crew pulls off its biggest operation yet, using algebra, geometry, statistics, and probability all in one mission. Include a full story arc — setup, rising tension, climax, and resolution.", minWords:90},
  empathy:{ scenario:"Case File 1 is complete — one month in, your crew has bonded through real challenges, mistakes, and wins.",
    prompt:"Write a reflection: what's the single most important thing you've learned about working with a team this month, and how will you carry it forward?"},
  logic:{ problems:[
      {q:"The final vault code: 3x + 6 = 30. What is x?", type:"text", answer:"8"},
      {q:"Final riddle of Case File 1: What can fill a room but takes up no space?", type:"mc", choices:["Light","Sound","A scent"], answer:"Light"}
    ]}
},

// ===================== CASE FILE 2 — WEEK 5 =====================
{
  id:21, month:2, week:5, title:"Case File 2: Shadows of the Old Quarter",
  flavor:"A new district, a new mystery. The Old Quarter hides secrets in its crumbling streets — and your math must get sharper.",
  math:{ skill:"Adding & subtracting fractions and mixed numbers (unlike denominators)",
    problems:[
      {q:"1/3 + 1/4 = ? (common denominator 12)", type:"text", answer:"7/12"},
      {q:"2 1/2 − 1 1/4 = ?", type:"text", answer:"1 1/4"},
      {q:"5/6 − 1/3 = ?", type:"text", answer:"1/2"}
    ]},
  science:{ topic:"Biomes of the World",
    fact:"Biomes are large regions with distinct climates and life forms: rainforests (wet, biodiverse), deserts (dry), tundra (cold, treeless), and grasslands (open, grassy).",
    problems:[
      {q:"Which biome is characterized by extreme dryness?", type:"mc", choices:["Desert","Rainforest","Tundra"], answer:"Desert"},
      {q:"The tundra biome is best described as:", type:"mc", choices:["Cold and treeless","Hot and humid","Covered in tall forests"], answer:"Cold and treeless"}
    ]},
  writing:{ prompt:"Write the opening scene of Case File 2: your crew arrives in the Old Quarter, a maze of crumbling alleys hiding their next target. Describe the atmosphere using strong imagery.", minWords:60},
  empathy:{ scenario:"The Old Quarter is home to people very different from your crew's usual neighborhood, with different customs and ways of speaking.",
    prompt:"Write about how your crew should approach a new community with respect and curiosity instead of assumptions."},
  logic:{ problems:[
      {q:"Pattern: 1/2, 1/4, 1/8, __ (each is half the last)", type:"text", answer:"1/16"},
      {q:"Which biome would have the LEAST biodiversity: rainforest or tundra?", type:"mc", choices:["Tundra","Rainforest"], answer:"Tundra"}
    ]}
},
{
  id:22, month:2, week:5, title:"Multiplying & Dividing Fractions",
  flavor:"Splitting up the crew's resources across the Old Quarter requires full fraction mastery.",
  math:{ skill:"Multiplying & dividing fractions",
    problems:[
      {q:"2/3 × 3/4 = ?", type:"text", answer:"1/2"},
      {q:"1/2 ÷ 1/6 = ?", type:"text", answer:"3"},
      {q:"3/5 × 2/3 = ?", type:"text", answer:"2/5"},
      {q:"4/5 ÷ 2/5 = ?", type:"text", answer:"2"}
    ]},
  science:{ topic:"Endocrine System Basics",
    fact:"The endocrine system uses glands to release hormones — chemical messengers that travel through blood to control growth, mood, and energy.",
    problems:[
      {q:"Hormones are chemical messengers that travel through the:", type:"mc", choices:["Blood","Bones","Skin only"], answer:"Blood"},
      {q:"What releases hormones into the body?", type:"mc", choices:["Glands","Muscles","Nerves only"], answer:"Glands"}
    ]},
  writing:{ prompt:"Write a scene where your crew splits into smaller fractional teams (like 2/3 going to scout, 1/3 staying as backup) to cover the Old Quarter efficiently.", minWords:50},
  empathy:{ scenario:"Hormones and emotions can make people feel things intensely sometimes — a teammate snaps at the group over something small.",
    prompt:"Write how you'd respond with patience, recognizing that big reactions sometimes come from something deeper than the surface issue."},
  logic:{ problems:[
      {q:"3/4 ÷ 1/4 = ?", type:"text", answer:"3"},
      {q:"True or False: dividing by a fraction less than 1 always makes the result smaller than the original number.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:23, month:2, week:5, title:"Angle Relationships",
  flavor:"The Old Quarter's rooftops meet at strange angles — learn to identify and calculate them.",
  math:{ skill:"Complementary, supplementary, and vertical angles",
    problems:[
      {q:"Two angles are complementary and one is 35°. What is the other?", type:"text", answer:"55"},
      {q:"Two angles are supplementary and one is 110°. What is the other?", type:"text", answer:"70"},
      {q:"If two lines cross and one angle is 50°, what is its vertical (opposite) angle?", type:"text", answer:"50"}
    ]},
  science:{ topic:"Sound: Wavelength, Frequency & Pitch",
    fact:"Pitch depends on frequency (waves per second) — higher frequency means higher pitch. Volume depends on amplitude (the size of the wave).",
    problems:[
      {q:"A higher frequency sound has a:", type:"mc", choices:["Higher pitch","Lower pitch","Louder volume always"], answer:"Higher pitch"},
      {q:"What determines how loud a sound is?", type:"mc", choices:["Amplitude","Frequency","Color"], answer:"Amplitude"}
    ]},
  writing:{ prompt:"Write a scene where your character climbs across the Old Quarter's rooftops, navigating sharp angles between buildings, while listening for the pitch of a guard's whistle getting closer.", minWords:55},
  empathy:{ scenario:"Two teammates see the same plan from completely opposite 'angles' (perspectives) and can't agree on the approach.",
    prompt:"Write how you'd help them find the angle they actually agree on, even if small, to build from there."},
  logic:{ problems:[
      {q:"Two complementary angles: if one is 3 times the other, and they sum to 90°, what is the smaller angle?", type:"text", answer:"22.5"},
      {q:"If two angles are supplementary and equal, what is each angle?", type:"text", answer:"90"}
    ]}
},
{
  id:24, month:2, week:5, title:"Unit Rates & Speed",
  flavor:"Timing a getaway means knowing exactly how fast you need to move.",
  math:{ skill:"Unit rates, speed = distance/time",
    problems:[
      {q:"A getaway car travels 120 miles in 3 hours. What is its speed (mph)?", type:"text", answer:"40"},
      {q:"If speed is 15 mph for 4 hours, how far is traveled?", type:"text", answer:"60"},
      {q:"If a trip is 90 miles at 30 mph, how many hours does it take?", type:"text", answer:"3"}
    ]},
  science:{ topic:"Chemical Bonding Basics",
    fact:"Atoms bond by sharing or transferring electrons. Ionic bonds transfer electrons (like salt); covalent bonds share electrons (like water).",
    problems:[
      {q:"Table salt (NaCl) is held together by what kind of bond?", type:"mc", choices:["Ionic bond","Covalent bond","No bond"], answer:"Ionic bond"},
      {q:"Water (H2O) molecules are held together by what kind of bond?", type:"mc", choices:["Covalent bond","Ionic bond"], answer:"Covalent bond"}
    ]},
  writing:{ prompt:"Write a high-speed getaway scene where your crew calculates exactly how fast they need to move to escape before the alarm-response team arrives.", minWords:55},
  empathy:{ scenario:"Your crew is rushing to finish a task quickly, and the speed is causing people to be short and snippy with each other.",
    prompt:"Write how you'd help the team stay kind to each other even when moving fast under pressure."},
  logic:{ problems:[
      {q:"If two runners' speeds combine to close a 100m gap at 20m/s combined, how many seconds until they meet?", type:"text", answer:"5"},
      {q:"True or False: ionic bonds involve transferring electrons, while covalent bonds involve sharing them.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:25, month:2, week:5, title:"Boss Trial: Week 5 Showdown",
  flavor:"Fractions, angles, and rates collide as your crew faces the Old Quarter's first real guardian.",
  math:{ skill:"Mixed review",
    problems:[
      {q:"1/4 + 1/3 = ?", type:"text", answer:"7/12"},
      {q:"Two supplementary angles: one is 65°. The other?", type:"text", answer:"115"},
      {q:"A car goes 200 miles in 4 hours. Speed?", type:"text", answer:"50"},
      {q:"2/3 × 1/2 = ?", type:"text", answer:"1/3"}
    ]},
  science:{ topic:"Week 5 Science Review",
    fact:"This week: biomes, the endocrine system, sound wave properties, and chemical bonding.",
    problems:[
      {q:"What controls mood and growth through chemical messengers?", type:"mc", choices:["The endocrine system","The skeletal system","The rock cycle"], answer:"The endocrine system"},
      {q:"What kind of bond shares electrons between atoms?", type:"mc", choices:["Covalent bond","Ionic bond"], answer:"Covalent bond"}
    ]},
  writing:{ prompt:"Write the next saga chapter: your crew faces the Old Quarter's first real challenge — a guardian who tests their fraction and angle skills before letting them pass.", minWords:65},
  empathy:{ scenario:"Your crew's first big test in this new district didn't go perfectly, and some teammates feel discouraged.",
    prompt:"Write a message reframing a setback as useful information for next time, not a failure."},
  logic:{ problems:[
      {q:"The guardian's puzzle: two vertical angles sum to 140°. What is each angle? (vertical angles are equal)", type:"text", answer:"70"},
      {q:"Riddle: What has hands but cannot clap?", type:"mc", choices:["A clock","A glove","A robot"], answer:"A clock"}
    ]}
},

// ===================== WEEK 6 =====================
{
  id:26, month:2, week:6, title:"Multi-Step Equations",
  flavor:"The deeper into the Old Quarter you go, the more complex the locks become.",
  math:{ skill:"Multi-step equations with combining like terms",
    problems:[
      {q:"2x + 3x + 5 = 25. What is x?", type:"text", answer:"4"},
      {q:"4(x + 2) = 24. What is x?", type:"text", answer:"4"},
      {q:"3x − 2x + 7 = 15. What is x?", type:"text", answer:"8"}
    ]},
  science:{ topic:"The Immune System",
    fact:"Your immune system defends your body against germs using white blood cells, which recognize and attack invaders like bacteria and viruses.",
    problems:[
      {q:"What type of blood cell fights off infections?", type:"mc", choices:["White blood cells","Red blood cells","Platelets only"], answer:"White blood cells"},
      {q:"A fever is often a sign that your immune system is:", type:"mc", choices:["Fighting an infection","Failing completely","Sleeping"], answer:"Fighting an infection"}
    ]},
  writing:{ prompt:"Write a scene where your crew's plan needs multiple layered steps (like a multi-step equation) to bypass the Old Quarter's most complex security system.", minWords:55},
  empathy:{ scenario:"Just like your immune system defends your body, a good teammate defends others from unfair treatment, even when it's uncomfortable.",
    prompt:"Write about a time you (or someone you admire) stood up to defend someone else, even when it was hard."},
  logic:{ problems:[
      {q:"5x − 3x + 4 = 14. What is x?", type:"text", answer:"5"},
      {q:"True or False: white blood cells are part of how your body fights disease.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:27, month:2, week:6, title:"Scientific Notation (Intro)",
  flavor:"The handler's files use a strange shorthand for huge numbers — scientific notation.",
  math:{ skill:"Intro to scientific notation",
    problems:[
      {q:"Write 4,500 in scientific notation (a × 10^b form).", type:"text", answer:"4.5x10^3"},
      {q:"Write 6.2 × 10² as a standard number.", type:"text", answer:"620"},
      {q:"Write 90,000 in scientific notation.", type:"text", answer:"9x10^4"}
    ]},
  science:{ topic:"Scale of the Universe",
    fact:"Astronomers use scientific notation because space distances are enormous — light from the Sun takes about 8 minutes to reach Earth, and the nearest star (besides the Sun) is over 4 light-years away.",
    problems:[
      {q:"About how many minutes does sunlight take to reach Earth?", type:"text", answer:"8"},
      {q:"Scientists use scientific notation in astronomy mainly because:", type:"mc", choices:["Space distances are extremely large numbers","It looks more impressive","Regular numbers don't exist in space"], answer:"Space distances are extremely large numbers"}
    ]},
  writing:{ prompt:"Write a scene where your handler shares a classified file using strange shorthand numbers (scientific notation) describing the enormous wealth hidden in the target's vault.", minWords:50},
  empathy:{ scenario:"A problem at school or with friends feels 'astronomically' huge and overwhelming to a teammate.",
    prompt:"Write how breaking a huge overwhelming problem into smaller pieces (like reading scientific notation step by step) could help them feel less stuck."},
  logic:{ problems:[
      {q:"Write 3.1 × 10³ as a standard number.", type:"text", answer:"3100"},
      {q:"Which number is larger: 5×10² or 5×10³?", type:"mc", choices:["5×10³","5×10²","Equal"], answer:"5×10³"}
    ]}
},
{
  id:28, month:2, week:6, title:"Independent & Dependent Events",
  flavor:"Will the guard's schedule affect your plan, or are the events truly independent?",
  math:{ skill:"Independent vs dependent probability events",
    problems:[
      {q:"Flipping a coin twice — are the two flips independent or dependent events?", type:"mc", choices:["Independent","Dependent"], answer:"Independent"},
      {q:"Drawing 2 cards from a deck WITHOUT replacing the first — are these independent or dependent?", type:"mc", choices:["Dependent","Independent"], answer:"Dependent"},
      {q:"If P(A)=1/2 and P(B)=1/3 and they're independent, what is P(A and B)?", type:"text", answer:"1/6"}
    ]},
  science:{ topic:"Human Impact on Ecosystems",
    fact:"Human activities like pollution, deforestation, and overfishing can disrupt ecosystems, sometimes in ways that take decades to reverse.",
    problems:[
      {q:"Cutting down large areas of forest is called:", type:"mc", choices:["Deforestation","Conservation","Erosion"], answer:"Deforestation"},
      {q:"Removing too many fish from the ocean is an example of:", type:"mc", choices:["Overfishing","Sustainability","Recycling"], answer:"Overfishing"}
    ]},
  writing:{ prompt:"Write a planning scene where your crew debates whether two security measures are truly 'independent' of each other, or if triggering one will affect the other.", minWords:50},
  empathy:{ scenario:"A teammate's bad mood today seems totally unrelated (independent) to anything the team did, but others are taking it personally anyway.",
    prompt:"Write how you'd help the team recognize that not everything is about them — sometimes people's moods are 'independent events.'"},
  logic:{ problems:[
      {q:"If you draw a card, replace it, then draw again — is the second draw dependent on the first?", type:"mc", choices:["No, independent","Yes, dependent"], answer:"No, independent"},
      {q:"True or False: human impact on ecosystems can sometimes take decades to fully reverse.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:29, month:2, week:6, title:"Histograms & Data Display",
  flavor:"The handler hands you a histogram of guard movement — read it carefully.",
  math:{ skill:"Reading & interpreting histograms",
    problems:[
      {q:"A histogram shows guard sightings: 6-7pm=3, 7-8pm=8, 8-9pm=2. Which hour has the most sightings?", type:"mc", choices:["7-8pm","6-7pm","8-9pm"], answer:"7-8pm"},
      {q:"Using the same data, what is the total number of sightings across all 3 hours?", type:"text", answer:"13"},
      {q:"Which hour would be safest (fewest sightings) to move?", type:"mc", choices:["8-9pm","7-8pm","6-7pm"], answer:"8-9pm"}
    ]},
  science:{ topic:"Sustainability & Renewable Resources",
    fact:"Sustainability means using resources in a way that doesn't run them out for future generations. Renewable resources (solar, wind, water) replenish naturally; nonrenewable ones (oil, coal) don't.",
    problems:[
      {q:"Which is a renewable resource?", type:"mc", choices:["Solar energy","Coal","Oil"], answer:"Solar energy"},
      {q:"Sustainability is mainly about:", type:"mc", choices:["Using resources responsibly for the future","Using as much as possible right now","Ignoring resource limits"], answer:"Using resources responsibly for the future"}
    ]},
  writing:{ prompt:"Write a planning scene where your crew studies a histogram of the target's security patterns to find the safest window for the operation.", minWords:50},
  empathy:{ scenario:"Like sustainable resource use, sustainable friendships require give-and-take over time, not using up someone's energy without giving back.",
    prompt:"Write about what 'sustainable' friendship or teamwork looks like to you — how do you make sure relationships last and stay healthy?"},
  logic:{ problems:[
      {q:"A histogram shows 5,9,3,7 sightings across 4 hours. What's the busiest hour's count?", type:"text", answer:"9"},
      {q:"True or False: nonrenewable resources can be replenished quickly once used up.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:30, month:2, week:6, title:"Boss Trial: Week 6 Showdown",
  flavor:"Multi-step equations, scientific notation, probability, and data all converge in this trial!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"3x + 4 = 19. What is x?", type:"text", answer:"5"},
      {q:"Write 7,200 in scientific notation.", type:"text", answer:"7.2x10^3"},
      {q:"Two independent events: P(A)=1/2, P(B)=1/4. P(A and B)?", type:"text", answer:"1/8"},
      {q:"A histogram shows hours with 4,6,2 sightings. Total?", type:"text", answer:"12"}
    ]},
  science:{ topic:"Week 6 Science Review",
    fact:"This week: the immune system, scientific notation in astronomy, human impact on ecosystems, and sustainability.",
    problems:[
      {q:"What cells defend your body against germs?", type:"mc", choices:["White blood cells","Red blood cells","Skin cells only"], answer:"White blood cells"},
      {q:"Solar and wind power are examples of:", type:"mc", choices:["Renewable resources","Nonrenewable resources"], answer:"Renewable resources"}
    ]},
  writing:{ prompt:"Write the saga's next chapter: your crew uses a security histogram and a multi-step vault code to pull off their cleanest operation yet in the Old Quarter.", minWords:65},
  empathy:{ scenario:"Six weeks into the summer, your crew has handled real conflict, real wins, and real growth.",
    prompt:"Write about how your communication with your team has changed since Week 1 — be specific about what's different."},
  logic:{ problems:[
      {q:"The guardian's final lock: 2(x+3) = 22. What is x?", type:"text", answer:"8"},
      {q:"Riddle: What can you keep after giving it to someone else?", type:"mc", choices:["Your word/promise","A coin","A gift"], answer:"Your word/promise"}
    ]}
},

// ===================== WEEK 7 =====================
{
  id:31, month:2, week:7, title:"Triangle Geometry",
  flavor:"The Old Quarter's bridges are built from triangles — the strongest shape in engineering.",
  math:{ skill:"Triangle angle sum & classification",
    problems:[
      {q:"A triangle has angles 50° and 60°. What is the third angle?", type:"text", answer:"70"},
      {q:"A triangle with all angles less than 90° is called:", type:"mc", choices:["Acute","Obtuse","Right"], answer:"Acute"},
      {q:"A triangle with one 90° angle is called:", type:"mc", choices:["Right","Acute","Equilateral"], answer:"Right"}
    ]},
  science:{ topic:"Structural Engineering & Forces",
    fact:"Triangles distribute force evenly across all three sides, making them resistant to bending — that's why bridges, towers, and roof trusses use triangle shapes.",
    problems:[
      {q:"Why are triangles used in bridge construction?", type:"mc", choices:["They distribute force evenly and resist bending","They are the cheapest shape","They look more decorative"], answer:"They distribute force evenly and resist bending"},
      {q:"A roof truss made of triangles helps a roof:", type:"mc", choices:["Stay structurally stable","Change shape easily","Absorb sound"], answer:"Stay structurally stable"}
    ]},
  writing:{ prompt:"Write a scene where your crew crosses a crumbling triangle-truss bridge in the Old Quarter, with the structure groaning under their weight.", minWords:55},
  empathy:{ scenario:"Like a triangle truss, a strong team distributes pressure across everyone instead of it all falling on one person.",
    prompt:"Write about how your crew could better 'distribute the load' when one teammate is overwhelmed."},
  logic:{ problems:[
      {q:"A triangle has angles in ratio 1:2:3 (summing to 180°). What is the smallest angle?", type:"text", answer:"30"},
      {q:"Can a triangle have two right angles?", type:"mc", choices:["No","Yes"], answer:"No"}
    ]}
},
{
  id:32, month:2, week:7, title:"Slope: Rise Over Run",
  flavor:"Climbing the Old Quarter's steep rooftops requires understanding slope.",
  math:{ skill:"Intro to slope (rise/run)",
    problems:[
      {q:"A roof rises 6 feet over a run of 12 feet. What is the slope (rise/run, simplified)?", type:"text", answer:"1/2"},
      {q:"If slope = rise/run and rise=8, run=4, what is the slope?", type:"text", answer:"2"},
      {q:"A ramp has slope 1/3. If the run is 9, what is the rise?", type:"text", answer:"3"}
    ]},
  science:{ topic:"Topographic Maps & Elevation",
    fact:"Topographic maps use contour lines to show elevation. Lines close together mean a steep slope; lines far apart mean a gentle slope.",
    problems:[
      {q:"On a topographic map, contour lines close together indicate:", type:"mc", choices:["A steep slope","A flat area","Water only"], answer:"A steep slope"},
      {q:"Contour lines connect points of equal:", type:"mc", choices:["Elevation","Temperature","Rainfall"], answer:"Elevation"}
    ]},
  writing:{ prompt:"Write a scene where your character studies a topographic-style sketch of the Old Quarter's rooftops to find the gentlest slope for a safe climb.", minWords:50},
  empathy:{ scenario:"Personal growth, like slope, isn't always steep and fast — sometimes it's a gentle, steady climb.",
    prompt:"Write about a skill where your own progress has felt like a 'gentle slope' rather than a sudden jump, and why that's still valuable."},
  logic:{ problems:[
      {q:"A line rises 10 over a run of 5. What's the slope?", type:"text", answer:"2"},
      {q:"True or False: a slope of 0 means the line is perfectly flat (horizontal).", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:33, month:2, week:7, title:"Debate Etiquette & Spotting Fallacies",
  flavor:"The crew's planning meetings sometimes turn into debates — learn to argue fairly and spot bad logic.",
  math:{ skill:"Logical reasoning in arguments",
    problems:[
      {q:"If someone says 'everyone agrees with me, so I must be right' — what's wrong with that reasoning? (Choose the best description)", type:"mc", choices:["Popularity doesn't prove something is true","It's actually solid logic","Nothing is wrong with it"], answer:"Popularity doesn't prove something is true"},
      {q:"A strong argument should be based mainly on:", type:"mc", choices:["Evidence and sound reasoning","Who is loudest","Who talks the longest"], answer:"Evidence and sound reasoning"}
    ]},
  science:{ topic:"Peer Review in Science",
    fact:"Before scientific findings are accepted, other scientists review the work (peer review) to check for errors, bias, or weak evidence — a built-in fairness check.",
    problems:[
      {q:"Why do scientists have other scientists review their work before publishing?", type:"mc", choices:["To check for errors or bias","Because it's required for fun","To make the paper longer"], answer:"To check for errors or bias"},
      {q:"Peer review helps ensure conclusions are based on:", type:"mc", choices:["Solid evidence","Personal opinion","Popularity"], answer:"Solid evidence"}
    ]},
  writing:{ prompt:"Write a debate scene between two crew members who disagree about the best approach to a mission. Make sure both sides use real evidence and reasoning, not insults or assumptions.", minWords:60},
  empathy:{ scenario:"A disagreement in your crew's planning meeting starts to turn personal instead of staying about the actual plan.",
    prompt:"Write how you'd steer the conversation back to respectful, evidence-based debate."},
  logic:{ problems:[
      {q:"Spot the fallacy: 'You can't trust her plan, she's not even that popular.' What's wrong with this reasoning?", type:"mc", choices:["Popularity doesn't determine if a plan is good","Nothing, it's valid","It's a math error"], answer:"Popularity doesn't determine if a plan is good"},
      {q:"True or False: a good debater attacks the argument, not the person.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:34, month:2, week:7, title:"Functions: Input & Output",
  flavor:"The vault's lock is a 'function machine' — every input number produces exactly one output.",
  math:{ skill:"Intro to functions (input/output tables)",
    problems:[
      {q:"A function rule is 'double, then add 1.' What is the output for input 4?", type:"text", answer:"9"},
      {q:"A function rule is f(x) = 3x − 2. What is f(5)?", type:"text", answer:"13"},
      {q:"If f(x) = x + 7 and f(x) = 12, what is x?", type:"text", answer:"5"}
    ]},
  science:{ topic:"Cause and Effect in Systems",
    fact:"Scientific systems often work like functions: a specific input (cause) reliably produces a specific output (effect) — like how adding heat (input) reliably raises temperature (output).",
    problems:[
      {q:"In science, a reliable input-output relationship is often called a:", type:"mc", choices:["Cause and effect relationship","Coincidence","Guess"], answer:"Cause and effect relationship"},
      {q:"If pressing a light switch always turns on the same light, this shows a reliable:", type:"mc", choices:["Cause and effect relationship","Random event","Hypothesis only"], answer:"Cause and effect relationship"}
    ]},
  writing:{ prompt:"Write a scene where your crew discovers the vault's lock works like a function machine — every number they input produces a predictable output, and they must reverse-engineer the rule.", minWords:55},
  empathy:{ scenario:"You've noticed a reliable pattern: whenever you check in kindly with a certain teammate, their mood (output) consistently improves.",
    prompt:"Write about a positive 'cause and effect' pattern you've noticed in how you treat others and how they respond."},
  logic:{ problems:[
      {q:"A function rule: 'triple, then subtract 4.' What is the output for input 3?", type:"text", answer:"5"},
      {q:"True or False: in a true function, one input can produce two different outputs.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:35, month:2, week:7, title:"Boss Trial: Week 7 Showdown",
  flavor:"Triangles, slope, debate logic, and functions collide in the Old Quarter's toughest trial yet!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"A triangle has angles 90° and 35°. Third angle?", type:"text", answer:"55"},
      {q:"Slope with rise 9, run 3?", type:"text", answer:"3"},
      {q:"f(x) = 2x + 1. f(6) = ?", type:"text", answer:"13"},
      {q:"Spot the fallacy: 'My plan is right because I said it loudest.' What's wrong?", type:"mc", choices:["Volume doesn't prove correctness","Nothing is wrong","It's a strong argument"], answer:"Volume doesn't prove correctness"}
    ]},
  science:{ topic:"Week 7 Science Review",
    fact:"This week: structural engineering with triangles, topographic maps, peer review in science, and cause-and-effect systems.",
    problems:[
      {q:"Why are triangles structurally strong?", type:"mc", choices:["They distribute force evenly","They are lightweight only","They are colorful"], answer:"They distribute force evenly"},
      {q:"What process helps catch errors in scientific research before publishing?", type:"mc", choices:["Peer review","Guessing","Popularity voting"], answer:"Peer review"}
    ]},
  writing:{ prompt:"Write the next saga chapter: your crew debates the safest route across a steep, triangle-trussed bridge, using slope calculations and respectful argument to reach a decision under pressure.", minWords:65},
  empathy:{ scenario:"Seven weeks in, your crew has learned to debate respectfully instead of fighting — but old habits sometimes creep back under stress.",
    prompt:"Write a reminder you'd give your team about staying respectful even during high-stakes disagreements."},
  logic:{ problems:[
      {q:"The guardian's function lock: f(x) = 4x − 3 = 17. What is x?", type:"text", answer:"5"},
      {q:"Riddle: What kind of bridge can never collapse because it isn't physically built?", type:"mc", choices:["A bridge of trust/understanding","A rope bridge","A drawbridge"], answer:"A bridge of trust/understanding"}
    ]}
},

// ===================== WEEK 8 =====================
{
  id:36, month:2, week:8, title:"Negative Number Mastery",
  flavor:"The deepest vault sits below ground level — master operations with negative numbers fully.",
  math:{ skill:"All four operations with integers",
    problems:[
      {q:"-15 + (-8) = ?", type:"text", answer:"-23"},
      {q:"-12 − (-20) = ?", type:"text", answer:"8"},
      {q:"-9 × -7 = ?", type:"text", answer:"63"},
      {q:"-64 ÷ 8 = ?", type:"text", answer:"-8"}
    ]},
  science:{ topic:"Reproduction & Life Cycles in Plants",
    fact:"Plants reproduce through pollination (often by insects or wind) and seed dispersal, allowing new plants to grow in new locations.",
    problems:[
      {q:"What process often helps plants reproduce, carried out by insects or wind?", type:"mc", choices:["Pollination","Photosynthesis","Respiration"], answer:"Pollination"},
      {q:"Seeds spreading to new locations is called:", type:"mc", choices:["Seed dispersal","Germination only","Evaporation"], answer:"Seed dispersal"}
    ]},
  writing:{ prompt:"Write a tense scene as your crew descends several floors below ground level (using negative numbers for depth) to reach the deepest vault in the Old Quarter.", minWords:55},
  empathy:{ scenario:"A teammate is in a 'negative' headspace today, doubting themselves repeatedly before a hard task.",
    prompt:"Write words of encouragement that could help shift their mindset from negative to more balanced and hopeful."},
  logic:{ problems:[
      {q:"-5 × (-3) + (-2) = ?", type:"text", answer:"13"},
      {q:"True or False: a negative number multiplied by a negative number always gives a positive result.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:37, month:2, week:8, title:"Simple Interest & Financial Literacy",
  flavor:"Even master thieves need to manage their money wisely — learn simple interest.",
  math:{ skill:"Simple interest (I = P×r×t)",
    problems:[
      {q:"If you save $200 at 5% simple annual interest for 1 year, how much interest do you earn? (I=P×r×t)", type:"text", answer:"10"},
      {q:"If you save $500 at 4% for 2 years, how much interest is earned?", type:"text", answer:"40"},
      {q:"If $100 earns $6 interest in 1 year, what is the interest rate?", type:"text", answer:"6%"}
    ]},
  science:{ topic:"Conservation & Resource Management",
    fact:"Conservation means using resources wisely so they last. This applies to money (saving for the future) just as much as it applies to natural resources.",
    problems:[
      {q:"Saving part of your money instead of spending it all is similar to which environmental concept?", type:"mc", choices:["Conservation","Pollution","Erosion"], answer:"Conservation"},
      {q:"Why is planning ahead (saving resources or money) generally wise?", type:"mc", choices:["It helps ensure enough for the future","It has no real benefit","It only matters for adults"], answer:"It helps ensure enough for the future"}
    ]},
  writing:{ prompt:"Write a scene where your crew debates how to wisely save and invest their heist earnings instead of spending it all right away, like a financial conservation plan.", minWords:55},
  empathy:{ scenario:"A teammate spent their whole share of the reward immediately and now feels embarrassed asking for help.",
    prompt:"Write how you'd offer support without judgment, and maybe even some friendly advice for next time."},
  logic:{ problems:[
      {q:"If $300 earns simple interest of $36 over 2 years, what is the annual interest rate?", type:"text", answer:"6%"},
      {q:"True or False: simple interest grows the same dollar amount every year on the original principal.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:38, month:2, week:8, title:"Box Plots & Quartiles (Intro)",
  flavor:"The handler's surveillance data needs a deeper statistical read — box plots and quartiles.",
  math:{ skill:"Intro to box plots, range, and quartiles",
    problems:[
      {q:"Data (sorted): 2,4,6,8,10. What is the median?", type:"text", answer:"6"},
      {q:"Using the same data, what is the range?", type:"text", answer:"8"},
      {q:"In a box plot, what does the line in the middle of the box usually represent?", type:"mc", choices:["The median","The mean","The mode"], answer:"The median"}
    ]},
  science:{ topic:"Volcanoes Deep Dive",
    fact:"Volcanoes form where magma reaches Earth's surface. Some erupt explosively (thick magma, lots of gas); others erupt gently with flowing lava (thin magma).",
    problems:[
      {q:"Thick magma with lots of trapped gas usually produces a:", type:"mc", choices:["Violent, explosive eruption","Calm, gentle eruption","No eruption at all"], answer:"Violent, explosive eruption"},
      {q:"Lava is the term for magma once it:", type:"mc", choices:["Reaches the surface","Cools completely","Turns to ash"], answer:"Reaches the surface"}
    ]},
  writing:{ prompt:"Write a report-style scene where your crew studies a box plot of guard shift-change times to find the ideal infiltration window.", minWords:50},
  empathy:{ scenario:"Just like volcanic pressure builds before an eruption, stress can build up in a teammate before they finally explode emotionally.",
    prompt:"Write how noticing the early signs of someone's rising stress could help you support them before they 'erupt.'"},
  logic:{ problems:[
      {q:"Data (sorted): 1,3,5,7,9,11. What is the median?", type:"text", answer:"6"},
      {q:"True or False: an explosive volcanic eruption is usually linked to thinner, gas-poor magma.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:39, month:2, week:8, title:"Compound Events & Tree Diagrams",
  flavor:"Mapping every possible outcome of tonight's heist requires a tree diagram.",
  math:{ skill:"Tree diagrams & counting outcomes",
    problems:[
      {q:"If you choose 1 of 3 disguises and 1 of 2 entry routes, how many total outcome combinations are there?", type:"text", answer:"6"},
      {q:"A coin is flipped 3 times. How many total possible outcome sequences are there? (2×2×2)", type:"text", answer:"8"},
      {q:"If there are 4 possible getaway cars and 3 possible drivers, how many combinations?", type:"text", answer:"12"}
    ]},
  science:{ topic:"Genetics: Punnett Squares (Intro)",
    fact:"A Punnett square shows possible gene combinations from two parents. If both parents carry one dominant (B) and one recessive (b) gene, offspring could be BB, Bb, Bb, or bb.",
    problems:[
      {q:"In the cross Bb × Bb, how many of the 4 possible outcomes show the dominant trait (BB, Bb, or Bb)?", type:"text", answer:"3"},
      {q:"A Punnett square helps predict:", type:"mc", choices:["Possible gene combinations in offspring","The weather","Rock formation"], answer:"Possible gene combinations in offspring"}
    ]},
  writing:{ prompt:"Write a planning scene where your crew maps out every possible combination of disguise and entry route on a tree diagram, debating which path is safest.", minWords:50},
  empathy:{ scenario:"Just like a Punnett square shows multiple possible outcomes, every conversation has multiple possible directions depending on how you approach it.",
    prompt:"Write two different ways a hard conversation with a friend could go, depending on your tone and word choice — one kinder, one harsher — and which you'd choose."},
  logic:{ problems:[
      {q:"If you pick 1 of 2 colors and 1 of 3 sizes, how many total combinations?", type:"text", answer:"6"},
      {q:"In a Bb × Bb cross, what fraction of outcomes are 'bb' (both recessive)?", type:"text", answer:"1/4"}
    ]}
},
{
  id:40, month:2, week:8, title:"Boss Trial: Case File 2 Finale",
  flavor:"The Old Quarter's Grand Guardian awaits. Combine integers, finance, statistics, and probability to claim victory!",
  math:{ skill:"Month 2 cumulative review",
    problems:[
      {q:"-6 × -4 + 2 = ?", type:"text", answer:"26"},
      {q:"$400 at 3% simple interest for 2 years earns how much interest?", type:"text", answer:"24"},
      {q:"Data: 3,5,7,9. Median?", type:"text", answer:"6"},
      {q:"3 disguises × 2 routes = how many combinations?", type:"text", answer:"6"}
    ]},
  science:{ topic:"Month 2 Science Grand Review",
    fact:"You explored biomes, the endocrine and immune systems, chemical bonding, scientific notation in astronomy, human impact on ecosystems, sustainability, structural engineering, topographic maps, peer review, cause-and-effect, plant reproduction, volcanoes, and genetics with Punnett squares!",
    problems:[
      {q:"What system uses hormones to control growth and mood?", type:"mc", choices:["Endocrine system","Skeletal system","Rock cycle"], answer:"Endocrine system"},
      {q:"A Punnett square is used to predict outcomes in:", type:"mc", choices:["Genetics","Geology","Weather"], answer:"Genetics"}
    ]},
  writing:{ prompt:"Write the grand finale of Case File 2: your crew faces the Old Quarter's Grand Guardian, using integer math, financial strategy, and probability mapping to win. Include a full story arc with a satisfying resolution.", minWords:90},
  empathy:{ scenario:"Case File 2 complete — two months in, your crew has grown through cultural respect, debate skills, and emotional support for each other.",
    prompt:"Write a reflection on the most meaningful moment of teamwork from this entire month, and why it stuck with you."},
  logic:{ problems:[
      {q:"The Grand Guardian's final code: -3x + 9 = -12. What is x?", type:"text", answer:"7"},
      {q:"Final riddle of Case File 2: What can be cracked, made, told, and played, but never physically held?", type:"mc", choices:["A joke","An egg","A code"], answer:"A joke"}
    ]}
},

// ===================== CASE FILE 3 — WEEK 9 =====================
{
  id:41, month:3, week:9, title:"Case File 3: The Mirror Labyrinth",
  flavor:"A bizarre mirrored maze hides the crew's next target — nothing here is quite what it seems.",
  math:{ skill:"Solving multi-step equations with variables on both sides",
    problems:[
      {q:"5x + 2 = 3x + 10. What is x?", type:"text", answer:"4"},
      {q:"4x − 3 = 2x + 5. What is x?", type:"text", answer:"4"},
      {q:"7x = 3x + 16. What is x?", type:"text", answer:"4"}
    ]},
  science:{ topic:"Light: Reflection & Refraction",
    fact:"Light reflects (bounces) off mirrors at predictable angles, and refracts (bends) when passing between materials like air and water, which is why a straw looks 'bent' in a glass.",
    problems:[
      {q:"When light bounces off a mirror, this is called:", type:"mc", choices:["Reflection","Refraction","Absorption"], answer:"Reflection"},
      {q:"A straw looking bent in a glass of water is an example of:", type:"mc", choices:["Refraction","Reflection","Magnetism"], answer:"Refraction"}
    ]},
  writing:{ prompt:"Write the opening scene of Case File 3: your crew enters a labyrinth of mirrors where every reflection seems to shift and lie. Describe the disorienting atmosphere.", minWords:60},
  empathy:{ scenario:"In the Mirror Labyrinth, your character sees a distorted, exaggerated reflection of their own worst fear about themselves.",
    prompt:"Write about a time you saw an unfair, exaggerated version of yourself (through self-doubt or others' words) and how you reminded yourself of the truth."},
  logic:{ problems:[
      {q:"6x − 4 = 2x + 12. What is x?", type:"text", answer:"4"},
      {q:"If a mirror image always shows things reversed left-to-right, would reading text in a mirror look normal or backwards?", type:"mc", choices:["Backwards","Normal"], answer:"Backwards"}
    ]}
},
{
  id:42, month:3, week:9, title:"Inequalities with Multi-Step Reasoning",
  flavor:"The Labyrinth's exits are guarded by riddles written as inequalities.",
  math:{ skill:"Multi-step inequalities",
    problems:[
      {q:"3x + 4 < 19. What is the largest whole number x could be?", type:"text", answer:"4"},
      {q:"2x − 5 ≥ 9. What is the smallest value of x?", type:"text", answer:"7"},
      {q:"5 − x > 1. What is the largest whole number x could be?", type:"text", answer:"3"}
    ]},
  science:{ topic:"Optical Illusions & Perception",
    fact:"Optical illusions trick your brain's pattern-recognition system — your eyes capture accurate data, but your brain's interpretation can be fooled by context and contrast.",
    problems:[
      {q:"Optical illusions trick mainly your:", type:"mc", choices:["Brain's interpretation of what your eyes see","Eyes themselves, which see incorrectly","Ears"], answer:"Brain's interpretation of what your eyes see"},
      {q:"Why do two identical-sized objects sometimes look like different sizes in an illusion?", type:"mc", choices:["Surrounding context tricks your brain's perception","The objects are actually different sizes","Your eyes are broken"], answer:"Surrounding context tricks your brain's perception"}
    ]},
  writing:{ prompt:"Write a scene where your character must solve an inequality riddle carved into a mirror door before time runs out, while an optical illusion in the room makes it hard to focus.", minWords:55},
  empathy:{ scenario:"Sometimes you misjudge a situation (like an optical illusion) because of first impressions, then realize you were wrong once you looked closer.",
    prompt:"Write about a time your first impression of someone turned out to be wrong once you got to know them better."},
  logic:{ problems:[
      {q:"4x + 1 ≤ 21. What is the largest whole number x could be?", type:"text", answer:"5"},
      {q:"True or False: an optical illusion means your eyes are physically malfunctioning.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:43, month:3, week:9, title:"Scale Factor & Similar Figures",
  flavor:"The Labyrinth shrinks and grows — learn how similar figures scale.",
  math:{ skill:"Similar figures & scale factor",
    problems:[
      {q:"Two similar triangles have a scale factor of 2. If the smaller triangle's side is 5, what is the corresponding side on the larger triangle?", type:"text", answer:"10"},
      {q:"A rectangle is 4×6. A similar rectangle has a scale factor of 1.5. What are its new dimensions?", type:"text", answer:"6x9"},
      {q:"If two figures are similar with scale factor 3, and one area is 10, by what factor does area scale? (area scales by scale factor squared)", type:"text", answer:"9"}
    ]},
  science:{ topic:"Magnification & Microscopes",
    fact:"Microscopes use lenses to magnify (scale up) tiny objects like cells, letting scientists see details invisible to the naked eye.",
    problems:[
      {q:"What tool uses lenses to magnify tiny objects like cells?", type:"mc", choices:["A microscope","A telescope","A thermometer"], answer:"A microscope"},
      {q:"Magnifying an object means making it appear:", type:"mc", choices:["Larger","Smaller","The same size"], answer:"Larger"}
    ]},
  writing:{ prompt:"Write a scene where a room in the Labyrinth magically scales everything up or down by a fixed factor, and your character must use that pattern to find the safe path.", minWords:55},
  empathy:{ scenario:"A small kind gesture you did for someone got 'scaled up' into something much bigger than you expected — it really impacted them.",
    prompt:"Write about a small act of kindness that had a bigger impact than you expected, either one you gave or received."},
  logic:{ problems:[
      {q:"A model car is built at a scale factor of 1/20. If the real car is 200 inches, how long is the model?", type:"text", answer:"10"},
      {q:"True or False: when two figures are similar, all corresponding angles are equal.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:44, month:3, week:9, title:"Pythagorean Theorem (Intro)",
  flavor:"A hidden triangular passage requires the legendary Pythagorean theorem to measure.",
  math:{ skill:"Intro to the Pythagorean theorem",
    problems:[
      {q:"A right triangle has legs 3 and 4. What is the hypotenuse? (a²+b²=c²)", type:"text", answer:"5"},
      {q:"A right triangle has legs 6 and 8. What is the hypotenuse?", type:"text", answer:"10"},
      {q:"A right triangle has hypotenuse 13 and one leg 5. What is the other leg?", type:"text", answer:"12"}
    ]},
  science:{ topic:"Ancient Engineering & Math",
    fact:"Ancient builders (Egyptian, Greek, and others) used geometric principles like right triangles to construct massive, precisely aligned structures like pyramids, without modern tools.",
    problems:[
      {q:"Ancient builders used geometry mainly to:", type:"mc", choices:["Construct precisely aligned structures","Predict weather","Communicate with animals"], answer:"Construct precisely aligned structures"},
      {q:"A right angle (90°) was historically useful for builders because it helps create:", type:"mc", choices:["Stable, square corners","Curved walls only","Random shapes"], answer:"Stable, square corners"}
    ]},
  writing:{ prompt:"Write a scene where your crew discovers an ancient diagonal passage in the Labyrinth and must use the Pythagorean theorem to calculate its exact length before a hidden trap triggers.", minWords:55},
  empathy:{ scenario:"Like ancient builders relying on time-tested geometric principles, your crew has developed its own 'tested principles' for handling conflict that always seem to work.",
    prompt:"Write about one 'tested principle' (a rule or habit) your friend group or family uses that reliably helps solve problems."},
  logic:{ problems:[
      {q:"A right triangle has legs 9 and 12. What is the hypotenuse?", type:"text", answer:"15"},
      {q:"True or False: the Pythagorean theorem only works for right triangles.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:45, month:3, week:9, title:"Boss Trial: Week 9 Showdown",
  flavor:"Equations, inequalities, scale, and the Pythagorean theorem converge in the Labyrinth's first real trial.",
  math:{ skill:"Mixed review",
    problems:[
      {q:"3x + 5 = x + 13. What is x?", type:"text", answer:"4"},
      {q:"2x − 3 > 7. Smallest whole number x?", type:"text", answer:"6"},
      {q:"A right triangle has legs 5 and 12. Hypotenuse?", type:"text", answer:"13"},
      {q:"Scale factor 4: if a small shape's side is 2, what's the corresponding side on the bigger shape?", type:"text", answer:"8"}
    ]},
  science:{ topic:"Week 9 Science Review",
    fact:"This week: light reflection/refraction, optical illusions, magnification, and ancient geometric engineering.",
    problems:[
      {q:"What do we call light bending when passing between materials?", type:"mc", choices:["Refraction","Reflection","Rotation"], answer:"Refraction"},
      {q:"What tool magnifies tiny objects for scientists?", type:"mc", choices:["A microscope","A barometer","A compass"], answer:"A microscope"}
    ]},
  writing:{ prompt:"Write the next saga chapter: your crew navigates a scaled, mirrored chamber using the Pythagorean theorem to find the one true exit among dozens of illusions.", minWords:65},
  empathy:{ scenario:"Nine weeks in, your crew has learned to question their first impressions and dig deeper before judging a situation (or a person).",
    prompt:"Write about how this summer has changed the way you handle a confusing or frustrating situation before reacting."},
  logic:{ problems:[
      {q:"The Labyrinth's exit code: 4x − 2 = 2x + 10. What is x?", type:"text", answer:"6"},
      {q:"Riddle: The deeper you go, the lighter I get. What am I?", type:"mc", choices:["A hole being dug","A mirror","A cave"], answer:"A hole being dug"}
    ]}
},

// ===================== WEEK 10 =====================
{
  id:46, month:3, week:10, title:"Graphing Linear Equations",
  flavor:"The Labyrinth's map is really a graph — learn to plot and read linear equations.",
  math:{ skill:"Graphing linear equations using slope-intercept form",
    problems:[
      {q:"In y = 3x + 2, what is the slope?", type:"text", answer:"3"},
      {q:"In y = 3x + 2, what is the y-intercept?", type:"text", answer:"2"},
      {q:"For y = 2x − 1, what is y when x = 3?", type:"text", answer:"5"}
    ]},
  science:{ topic:"Reading Graphs in Science",
    fact:"Scientists use line graphs constantly to show trends over time, like rising temperatures or population growth — the slope of the line shows the rate of change.",
    problems:[
      {q:"On a graph, a steeper line generally means a:", type:"mc", choices:["Faster rate of change","Slower rate of change","No change"], answer:"Faster rate of change"},
      {q:"A flat (horizontal) line on a graph over time means the value is:", type:"mc", choices:["Staying constant","Increasing rapidly","Decreasing rapidly"], answer:"Staying constant"}
    ]},
  writing:{ prompt:"Write a scene where your crew discovers the Labyrinth's walls shift according to a hidden linear equation, and they must graph it to predict the next safe path.", minWords:55},
  empathy:{ scenario:"If you graphed your own confidence over this whole summer, it probably wouldn't be a perfectly straight line — more like ups and downs.",
    prompt:"Write about what your personal 'confidence graph' might look like this summer, with at least one specific high point and one low point."},
  logic:{ problems:[
      {q:"For y = -2x + 5, what is y when x = 2?", type:"text", answer:"1"},
      {q:"True or False: a negative slope means the line goes downward from left to right.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:47, month:3, week:10, title:"Rate of Change & Real-World Graphs",
  flavor:"Tracking the target's movements over time reveals a pattern — if you can read the rate of change.",
  math:{ skill:"Rate of change in real-world contexts",
    problems:[
      {q:"A tank drains from 100 to 70 gallons in 3 hours. What is the rate of change per hour?", type:"text", answer:"-10"},
      {q:"A plant grows from 4cm to 16cm in 4 weeks. What is the average growth rate per week?", type:"text", answer:"3"},
      {q:"If a savings account grows by $15 every month starting at $0, how much after 6 months?", type:"text", answer:"90"}
    ]},
  science:{ topic:"Population Growth & Decline",
    fact:"Ecologists track rate of change in animal populations over time — a rising rate might mean a healthy ecosystem, while a sharp decline could signal danger (disease, habitat loss, etc.).",
    problems:[
      {q:"A sudden sharp decline in an animal population could signal:", type:"mc", choices:["A problem like disease or habitat loss","Definitely nothing important","Guaranteed extinction within a week"], answer:"A problem like disease or habitat loss"},
      {q:"Tracking population rate of change over time helps scientists:", type:"mc", choices:["Spot trends and potential problems early","Predict the weather","Build bridges"], answer:"Spot trends and potential problems early"}
    ]},
  writing:{ prompt:"Write a report-style paragraph analyzing the target's behavior pattern (rate of change) over several days to predict their next move.", minWords:50},
  empathy:{ scenario:"You've noticed a friend's mood has been steadily declining (a negative rate of change) over the past couple of weeks.",
    prompt:"Write how you'd check in on them, using specific observations rather than vague worry."},
  logic:{ problems:[
      {q:"A balloon's height changes from 10m to 40m in 5 seconds. What is the rate of change per second?", type:"text", answer:"6"},
      {q:"True or False: a rate of change can be negative if a quantity is decreasing.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:48, month:3, week:10, title:"Mediation & Conflict Resolution",
  flavor:"Two crew members are at odds, and it's threatening tonight's operation. Time to mediate.",
  math:{ skill:"Weighted averages (intro)",
    problems:[
      {q:"If 3 votes say 'Plan A' and 2 votes say 'Plan B,' which plan has majority support?", type:"mc", choices:["Plan A","Plan B","Tie"], answer:"Plan A"},
      {q:"A crew's average score is 80 across 4 people, but one person's score is unknown. If the other 3 scored 75, 85, 80, what did the 4th person score? (320 total − 240 = 80)", type:"text", answer:"80"}
    ]},
  science:{ topic:"Behavioral Science: Conflict & Cooperation",
    fact:"Studies show that groups who actively listen and look for shared goals resolve conflict faster and stay more cohesive than groups who avoid disagreement entirely or argue aggressively.",
    problems:[
      {q:"According to behavioral science, which approach to conflict tends to work best?", type:"mc", choices:["Active listening and finding shared goals","Avoiding the issue entirely","Arguing as loudly as possible"], answer:"Active listening and finding shared goals"},
      {q:"A 'shared goal' in a disagreement means:", type:"mc", choices:["Something both sides actually want, even if their methods differ","Only one side getting what they want","Ignoring the disagreement"], answer:"Something both sides actually want, even if their methods differ"}
    ]},
  writing:{ prompt:"Write a mediation scene where you help two feuding crew members find their shared goal and resolve their conflict before the mission starts.", minWords:60},
  empathy:{ scenario:"Two of your close friends are fighting, and both are asking you to take their side.",
    prompt:"Write how you could support both friends fairly without choosing sides, and help them find common ground."},
  logic:{ problems:[
      {q:"5 crew members vote: 3 for Plan A, 2 for Plan B. What's the simplest fraction representing Plan A's support?", type:"text", answer:"3/5"},
      {q:"True or False: finding a shared goal can help two disagreeing people cooperate even if they still disagree on details.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:49, month:3, week:10, title:"Surface Area of Cylinders",
  flavor:"A cylindrical safe blocks the Labyrinth's heart — calculate its surface area to find its weak point.",
  math:{ skill:"Surface area of cylinders",
    problems:[
      {q:"A cylinder has radius 3 and height 10. Lateral surface area = 2πrh (π≈3.14). What is it (round to nearest whole)?", type:"text", answer:"188"},
      {q:"A cylinder's two circular ends each have area πr². If r=4, what is the area of ONE end (π≈3.14, round to nearest whole)?", type:"text", answer:"50"},
      {q:"A cylinder has radius 2. What is the area of both circular ends combined? (2×πr², π≈3.14)", type:"text", answer:"25.12"}
    ]},
  science:{ topic:"Pressure & Containers",
    fact:"Pressure is force spread over an area (P = F/A). Cylindrical containers (like tanks and pipes) are common because their round shape distributes internal pressure evenly, resisting bursting.",
    problems:[
      {q:"Why are tanks and pipes often cylindrical?", type:"mc", choices:["The round shape distributes pressure evenly","Cylinders are cheaper to paint","Cylinders are always smaller"], answer:"The round shape distributes pressure evenly"},
      {q:"Pressure is calculated as force divided by:", type:"mc", choices:["Area","Volume only","Time"], answer:"Area"}
    ]},
  writing:{ prompt:"Describe the cylindrical safe at the heart of the Labyrinth — its exact measurements, the pressure-sensitive locks protecting it, and your crew's plan to crack it.", minWords:55},
  empathy:{ scenario:"Pressure (stress) is building on your whole crew right before the final approach to the safe.",
    prompt:"Write how your crew could 'distribute the pressure' evenly so no single person feels overwhelmed by the stakes."},
  logic:{ problems:[
      {q:"A cylinder has radius 5. One circular end's area (π≈3.14, round to nearest whole)?", type:"text", answer:"79"},
      {q:"True or False: pressure increases if the same force is applied over a smaller area.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:50, month:3, week:10, title:"Boss Trial: Week 10 Showdown",
  flavor:"Linear graphs, rate of change, mediation, and cylinder geometry collide in this milestone trial!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"y = 4x − 3. What is y when x = 2?", type:"text", answer:"5"},
      {q:"A pool fills from 0 to 600 gallons in 12 hours. Rate per hour?", type:"text", answer:"50"},
      {q:"A cylinder has radius 2, height 5. Lateral area = 2πrh (π≈3.14). Round to nearest whole.", type:"text", answer:"63"},
      {q:"4 of 6 crew members vote yes. What fraction is that, simplified?", type:"text", answer:"2/3"}
    ]},
  science:{ topic:"Week 10 Science Review",
    fact:"This week: reading scientific graphs, population rate of change, conflict/cooperation science, and pressure in cylindrical containers.",
    problems:[
      {q:"A steep line on a graph over time usually means:", type:"mc", choices:["A fast rate of change","No change","A flat trend"], answer:"A fast rate of change"},
      {q:"What shape distributes internal pressure most evenly in containers?", type:"mc", choices:["Cylinder","Cube","Pyramid"], answer:"Cylinder"}
    ]},
  writing:{ prompt:"Write the saga's next chapter: your crew, now united after resolving their internal conflict, cracks the cylindrical safe using precise geometry under intense pressure.", minWords:65},
  empathy:{ scenario:"Resolving the internal crew conflict this week actually made the team stronger and more honest with each other.",
    prompt:"Write about how working through a disagreement (instead of avoiding it) can actually build more trust than if the conflict never happened."},
  logic:{ problems:[
      {q:"The safe's final code: y = 5x − 7, find x when y = 13.", type:"text", answer:"4"},
      {q:"Riddle: What kind of container is strongest under pressure but holds nothing solid?", type:"mc", choices:["A balloon (holds air/gas)","A box","A jar"], answer:"A balloon (holds air/gas)"}
    ]}
},

// ===================== WEEK 11 =====================
{
  id:51, month:3, week:11, title:"Volume of Cylinders & Cones",
  flavor:"Beyond the safe lies a cone-shaped chamber — expand your volume formulas.",
  math:{ skill:"Volume of cylinders & cones",
    problems:[
      {q:"A cylinder has radius 3, height 7. Volume = πr²h (π≈3.14). Round to nearest whole.", type:"text", answer:"198"},
      {q:"A cone has radius 3, height 7. Volume = (1/3)πr²h. Round to nearest whole. (1/3 of the cylinder above)", type:"text", answer:"66"},
      {q:"A cylinder has radius 2, height 10. What is its volume (π≈3.14, round to nearest whole)?", type:"text", answer:"126"}
    ]},
  science:{ topic:"Volcanic Cones & Landforms",
    fact:"Many volcanoes form cone shapes as layers of lava and ash build up around a central vent over many eruptions.",
    problems:[
      {q:"A classic cone-shaped volcano forms from:", type:"mc", choices:["Layers of lava and ash building up over time","A single instant eruption","Wind erosion only"], answer:"Layers of lava and ash building up over time"},
      {q:"The opening at the top of a volcano is called the:", type:"mc", choices:["Vent or crater","Fault line","Tectonic plate"], answer:"Vent or crater"}
    ]},
  writing:{ prompt:"Write a scene where your crew discovers a cone-shaped chamber resembling a tiny volcano's interior, and must calculate its volume to know how much equipment will fit inside.", minWords:55},
  empathy:{ scenario:"A friend's frustration has been quietly building up in layers, like a volcano, until it finally overflows in a small outburst.",
    prompt:"Write how recognizing the 'building layers' earlier could help you support a friend before they reach their breaking point."},
  logic:{ problems:[
      {q:"A cone has the same radius and height as a cylinder. The cone's volume is what fraction of the cylinder's?", type:"text", answer:"1/3"},
      {q:"True or False: a cone with the same base and height as a cylinder has greater volume than the cylinder.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:52, month:3, week:11, title:"Self-Advocacy & Asking for Help",
  flavor:"A true Hidden Heart knows when to ask the crew for backup — self-advocacy is a real skill.",
  math:{ skill:"Word problems requiring multiple skills combined",
    problems:[
      {q:"A crew member needs 3 extra minutes of help per task, for 5 tasks. Total extra minutes needed?", type:"text", answer:"15"},
      {q:"If asking for help saves a team 20% of their total time on a 60-minute job, how many minutes are saved?", type:"text", answer:"12"}
    ]},
  science:{ topic:"Stress Response: Fight, Flight, or Freeze",
    fact:"When facing stress, the brain can trigger fight, flight, or freeze responses — physical reactions (faster heartbeat, tense muscles) meant to help you respond to danger, even when the 'danger' is just a hard test or tough conversation.",
    problems:[
      {q:"What are the three classic stress responses called?", type:"mc", choices:["Fight, flight, or freeze","Stop, drop, and roll","Read, write, and think"], answer:"Fight, flight, or freeze"},
      {q:"A racing heart before a big presentation is an example of:", type:"mc", choices:["A stress response","A broken heart","A sign of illness"], answer:"A stress response"}
    ]},
  writing:{ prompt:"Write a personal scene where your character finally asks for help instead of struggling alone with a tough part of the mission. How does it feel before and after asking?", minWords:55},
  empathy:{ scenario:"You're struggling with something but feel embarrassed to ask for help, worried others will think less of you.",
    prompt:"Write a script for how you could actually ask a trusted person for help, even though it feels uncomfortable."},
  logic:{ problems:[
      {q:"If asking for help cuts task time from 50 minutes to 35 minutes, what percent of time was saved?", type:"text", answer:"30%"},
      {q:"True or False: asking for help is generally a sign of weakness.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:53, month:3, week:11, title:"Real-World Geometry: Floor Plans",
  flavor:"Reading the target's actual floor plan requires combining area, perimeter, and scale all at once.",
  math:{ skill:"Composite area problems (real floor plans)",
    problems:[
      {q:"A room is shaped like a rectangle (10×8) with a triangular bay window area (base 4, height 3) added on. What's the total area? (rectangle 80 + triangle 6)", type:"text", answer:"86"},
      {q:"A floor plan shows two rooms: 6×5 and 4×3. Combined floor area?", type:"text", answer:"42"}
    ]},
  science:{ topic:"Energy Efficiency in Buildings",
    fact:"Building design affects energy use — good insulation, efficient windows, and smart layouts reduce the energy needed for heating and cooling.",
    problems:[
      {q:"Good insulation in a building mainly helps with:", type:"mc", choices:["Reducing energy needed for heating/cooling","Making the building taller","Improving Wi-Fi signal"], answer:"Reducing energy needed for heating/cooling"},
      {q:"Energy-efficient design is important mainly because it:", type:"mc", choices:["Saves resources and reduces waste","Makes buildings louder","Has no real benefit"], answer:"Saves resources and reduces waste"}
    ]},
  writing:{ prompt:"Write a planning scene where your crew studies the target building's composite floor plan, calculating total area to figure out where a hidden room might be.", minWords:55},
  empathy:{ scenario:"Designing a 'floor plan' for a fair group project means making sure everyone's contribution fits together without overlap or gaps.",
    prompt:"Write how you'd help your group plan out who does what so nothing falls through the cracks and no one is overloaded."},
  logic:{ problems:[
      {q:"A composite shape is a 6×4 rectangle with a 2×2 square cut out. What's the remaining area?", type:"text", answer:"20"},
      {q:"True or False: composite area problems require breaking a shape into simpler parts and adding (or subtracting) their areas.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:54, month:3, week:11, title:"Combining Probability & Statistics",
  flavor:"The handler wants a full risk report — combine probability and statistics into one analysis.",
  math:{ skill:"Probability + statistics combined word problems",
    problems:[
      {q:"Out of 20 past missions, 15 succeeded. What is the experimental probability of success (as a fraction in lowest terms)?", type:"text", answer:"3/4"},
      {q:"If the success rate is 75%, about how many of the next 8 missions would you expect to succeed?", type:"text", answer:"6"}
    ]},
  science:{ topic:"Epidemiology: Tracking Disease Spread",
    fact:"Epidemiologists use statistics and probability to track how diseases spread through populations, helping predict outbreaks and plan responses.",
    problems:[
      {q:"Scientists who study how diseases spread through populations are called:", type:"mc", choices:["Epidemiologists","Geologists","Astronomers"], answer:"Epidemiologists"},
      {q:"Statistics help epidemiologists mainly by:", type:"mc", choices:["Predicting and tracking disease spread patterns","Curing diseases instantly","Replacing doctors entirely"], answer:"Predicting and tracking disease spread patterns"}
    ]},
  writing:{ prompt:"Write a report-style scene where your crew's handler reviews past mission success rates to decide whether tonight's risky plan is worth attempting.", minWords:55},
  empathy:{ scenario:"Based on past patterns, you can predict a teammate will get nervous before a big challenge — but predicting it doesn't mean ignoring their feelings.",
    prompt:"Write how you'd use what you know about a teammate's patterns to support them proactively, without making them feel predictable or judged."},
  logic:{ problems:[
      {q:"If 9 out of 12 past attempts succeeded, what is the success rate as a percent?", type:"text", answer:"75%"},
      {q:"True or False: a higher past success rate guarantees success next time.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:55, month:3, week:11, title:"Boss Trial: Week 11 Showdown",
  flavor:"Volume, self-advocacy, floor plans, and risk statistics converge in this challenging trial.",
  math:{ skill:"Mixed review",
    problems:[
      {q:"A cone has radius 3, height 4. Volume = (1/3)πr²h (π≈3.14). Round to nearest whole.", type:"text", answer:"38"},
      {q:"A composite shape: 5×4 rectangle plus a 2×3 triangle (area=3). Total area?", type:"text", answer:"23"},
      {q:"10 of 16 missions succeeded. Success rate as a percent (rounded)?", type:"text", answer:"63%"},
      {q:"Saving 25% of a 40-minute task saves how many minutes?", type:"text", answer:"10"}
    ]},
  science:{ topic:"Week 11 Science Review",
    fact:"This week: volcanic cone landforms, stress responses, energy-efficient buildings, and epidemiology/statistics in disease tracking.",
    problems:[
      {q:"What are the three classic stress responses?", type:"mc", choices:["Fight, flight, freeze","Eat, sleep, repeat","Run, jump, climb"], answer:"Fight, flight, freeze"},
      {q:"What field uses statistics to track disease spread?", type:"mc", choices:["Epidemiology","Astronomy","Geology"], answer:"Epidemiology"}
    ]},
  writing:{ prompt:"Write the next saga chapter: your crew, supporting a nervous teammate who finally asked for help, uses floor-plan geometry and risk statistics to execute their most careful operation yet.", minWords:65},
  empathy:{ scenario:"Eleven weeks in, your crew has built real habits around asking for help and supporting each other's stress.",
    prompt:"Write a reflection: how has your own comfort with asking for help changed since the beginning of the summer?"},
  logic:{ problems:[
      {q:"The chamber's final code: a cylinder's volume (πr²h, π≈3.14) with r=2, h=5 equals what (round to nearest whole)?", type:"text", answer:"63"},
      {q:"Riddle: What can be given but never received back exactly the same?", type:"mc", choices:["Advice","Money","A gift"], answer:"Advice"}
    ]}
},

// ===================== WEEK 12 =====================
{
  id:56, month:3, week:12, title:"Systems of Equations (Intro)",
  flavor:"Two coded notes, two unknowns — learn to solve a system of equations.",
  math:{ skill:"Intro to systems of equations (substitution, simple cases)",
    problems:[
      {q:"x + y = 10 and x = 4. What is y?", type:"text", answer:"6"},
      {q:"x = 2y and x + y = 12. What is y? (substitute: 2y + y = 12)", type:"text", answer:"4"},
      {q:"x + y = 15 and x − y = 3. What is x? (add the equations: 2x=18)", type:"text", answer:"9"}
    ]},
  science:{ topic:"Balancing Chemical Equations (Intro)",
    fact:"Chemical equations must be balanced — the same number of each type of atom must appear on both sides, since matter can't be created or destroyed in a reaction.",
    problems:[
      {q:"Why must chemical equations be balanced?", type:"mc", choices:["Matter can't be created or destroyed","To make them look neater","Because scientists prefer even numbers"], answer:"Matter can't be created or destroyed"},
      {q:"A balanced equation has equal numbers of each atom on:", type:"mc", choices:["Both sides of the equation","Only the left side","Only the right side"], answer:"Both sides of the equation"}
    ]},
  writing:{ prompt:"Write a scene where your crew intercepts two coded notes from rival thieves, and must solve them together (like a system of equations) to learn the rival's plan.", minWords:55},
  empathy:{ scenario:"Two pieces of information about a teammate's behavior seem to contradict each other, and you need both pieces to understand the full picture (like solving a system).",
    prompt:"Write about why getting the 'full picture' (multiple perspectives) before judging a situation usually leads to better understanding."},
  logic:{ problems:[
      {q:"x + y = 20 and x = 3y. What is y? (substitute: 3y+y=20)", type:"text", answer:"5"},
      {q:"True or False: a system of two equations can sometimes have exactly one solution that satisfies both.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:57, month:3, week:12, title:"Leadership & Delegation",
  flavor:"Tonight, YOU lead the operation — learn to delegate tasks wisely.",
  math:{ skill:"Dividing tasks/resources fairly (ratio-based delegation)",
    problems:[
      {q:"A crew of 12 splits into teams using a 3:2:1 ratio (lookout:infiltration:support). How many people are on the infiltration team? (ratio parts sum to 6, each part = 2 people)", type:"text", answer:"4"},
      {q:"If a 9-person crew splits 2:1 between two tasks, how many are on the larger group?", type:"text", answer:"6"}
    ]},
  science:{ topic:"Organizational Systems in Nature: Ant Colonies",
    fact:"Ant colonies divide labor among workers, soldiers, and a queen — each role supports the whole colony's survival, similar to how a well-run team divides responsibilities.",
    problems:[
      {q:"In an ant colony, dividing different jobs among different ants is called:", type:"mc", choices:["Division of labor","Camouflage","Hibernation"], answer:"Division of labor"},
      {q:"Why is division of labor useful for a colony (or a team)?", type:"mc", choices:["Each member can focus on what they do best","It makes everyone do the exact same job","It slows everything down"], answer:"Each member can focus on what they do best"}
    ]},
  writing:{ prompt:"Write a scene where you, as the crew's leader for the night, delegate tasks to your teammates based on their individual strengths. Explain your reasoning for each assignment.", minWords:60},
  empathy:{ scenario:"As the leader tonight, one teammate feels you gave them an unfair or boring task compared to others.",
    prompt:"Write how you'd listen to their concern and either explain your reasoning or adjust the plan fairly."},
  logic:{ problems:[
      {q:"A 15-person crew splits 4:3:2 across three tasks (ratio sums to 9... adjust to nearest whole: actually use 16-person crew for clean division). If a 18-person crew splits 4:3:2 (parts=2 each), how many are in the largest group?", type:"text", answer:"8"},
      {q:"True or False: good leaders assign tasks based on randomness rather than people's strengths.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:58, month:3, week:12, title:"Exponent Rules",
  flavor:"The vault's final code is hidden in exponent rules — multiply, divide, and simplify powers.",
  math:{ skill:"Exponent rules (product, quotient, power)",
    problems:[
      {q:"x³ × x² = ?", type:"text", answer:"x^5"},
      {q:"x⁶ ÷ x² = ?", type:"text", answer:"x^4"},
      {q:"(x²)³ = ?", type:"text", answer:"x^6"},
      {q:"What is 2³ × 2²?", type:"text", answer:"32"}
    ]},
  science:{ topic:"Exponential Decay: Radioactive Half-Life",
    fact:"Radioactive elements decay at a predictable rate called a half-life — the time it takes for half the material to break down. This follows exponential patterns, just like exponent rules in math.",
    problems:[
      {q:"A half-life is the time it takes for what fraction of a radioactive material to decay?", type:"mc", choices:["Half (1/2)","All of it","A quarter (1/4)"], answer:"Half (1/2)"},
      {q:"If a substance has a half-life of 10 years, how much of the original amount remains after 20 years (2 half-lives)?", type:"mc", choices:["1/4","1/2","All of it"], answer:"1/4"}
    ]},
  writing:{ prompt:"Write a scene where your crew discovers the vault's exponent-based final code, racing against a countdown that doubles in speed every few seconds.", minWords:55},
  empathy:{ scenario:"Trust within your crew has grown exponentially this summer — small consistent actions have compounded into deep team trust.",
    prompt:"Write about how small, repeated positive actions (not one big gesture) built trust between you and someone else over time."},
  logic:{ problems:[
      {q:"x⁴ × x = ?", type:"text", answer:"x^5"},
      {q:"If a substance with half-life of 5 years starts at 100g, how much remains after 15 years (3 half-lives)?", type:"text", answer:"12.5"}
    ]}
},
{
  id:59, month:3, week:12, title:"Real-World Percent Change",
  flavor:"The target's wealth has changed dramatically — calculate the percent increase or decrease.",
  math:{ skill:"Percent increase & decrease",
    problems:[
      {q:"A price goes from $50 to $65. What is the percent increase?", type:"text", answer:"30%"},
      {q:"A price drops from $80 to $60. What is the percent decrease?", type:"text", answer:"25%"},
      {q:"A value increases by 20% from 50. What is the new value?", type:"text", answer:"60"}
    ]},
  science:{ topic:"Species Population Change Over Time",
    fact:"Conservationists track percent change in endangered species populations over years to measure whether recovery programs are working.",
    problems:[
      {q:"If a species population grows by a large percent over several years, that generally suggests:", type:"mc", choices:["Conservation efforts may be working","The species is doomed","Nothing meaningful"], answer:"Conservation efforts may be working"},
      {q:"Why do conservationists track percent change instead of just raw numbers?", type:"mc", choices:["Percent change shows the size of the trend relative to the starting population","Raw numbers are always more useful","Percent is just a tradition with no real benefit"], answer:"Percent change shows the size of the trend relative to the starting population"}
    ]},
  writing:{ prompt:"Write a report-style scene analyzing how much the target's wealth has changed (percent increase) over the past year, and what that means for tonight's heist.", minWords:50},
  empathy:{ scenario:"Looking back, your own confidence has increased by a noticeable percentage since week 1 — but it didn't happen overnight.",
    prompt:"Write about the gradual 'percent increase' in your own confidence this summer, naming specific moments that contributed."},
  logic:{ problems:[
      {q:"A value drops by 40% from 200. What is the new value?", type:"text", answer:"120"},
      {q:"True or False: a 50% increase followed by a 50% decrease always returns you to the original number.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:60, month:3, week:12, title:"Boss Trial: Case File 3 Finale",
  flavor:"The Mirror Labyrinth's Grand Guardian appears! Combine systems of equations, exponents, and percent change to win!",
  math:{ skill:"Month 3 cumulative review",
    problems:[
      {q:"x + y = 14 and x = 2y. What is y? (substitute: 2y+y=14)", type:"text", answer:"4.67"},
      {q:"x⁵ ÷ x² = ?", type:"text", answer:"x^3"},
      {q:"A price rises from $40 to $52. Percent increase?", type:"text", answer:"30%"},
      {q:"A 12-person crew splits 2:1. How many in the larger group?", type:"text", answer:"8"}
    ]},
  science:{ topic:"Month 3 Science Grand Review",
    fact:"You explored light/refraction, optical illusions, magnification, ancient engineering, scientific graphs, population change, conflict/cooperation science, pressure, volcanic cones, stress responses, energy efficiency, epidemiology, balancing equations, ant colony organization, and radioactive half-life!",
    problems:[
      {q:"What do we call light bending between materials?", type:"mc", choices:["Refraction","Reflection","Conduction"], answer:"Refraction"},
      {q:"What term describes the time for half a radioactive substance to decay?", type:"mc", choices:["Half-life","Lifespan","Decay rate only"], answer:"Half-life"}
    ]},
  writing:{ prompt:"Write the grand finale of Case File 3: your crew, now skilled leaders and mediators, defeats the Mirror Labyrinth's Grand Guardian using systems of equations and exponential reasoning. Include a complete story arc with rising tension and resolution.", minWords:90},
  empathy:{ scenario:"Case File 3 complete — three months in, your crew has learned leadership, mediation, self-advocacy, and how small actions compound into trust.",
    prompt:"Write a reflection on how your role within the team has evolved since Case File 1 — are you more of a leader, a supporter, a planner? Be specific."},
  logic:{ problems:[
      {q:"The Grand Guardian's final lock: x³ = 27. What is x?", type:"text", answer:"3"},
      {q:"Final riddle of Case File 3: What reflects without being a mirror, and repeats without being an echo?", type:"mc", choices:["A habit/pattern","A photograph","A shadow"], answer:"A habit/pattern"}
    ]}
},

// ===================== WEEK 13 =====================
{
  id:61, month:3, week:13, title:"Threshold to Case File 4: Linear Equation Word Problems",
  flavor:"At the edge of the final district, the handler hands you increasingly real-world problems to solve.",
  math:{ skill:"Writing & solving linear equations from word problems",
    problems:[
      {q:"A car rental costs $30 plus $0.50 per mile. Write an equation for total cost C based on miles m.", type:"text", answer:"c=30+0.5m"},
      {q:"Using that equation, what is the cost for 40 miles?", type:"text", answer:"50"},
      {q:"A savings account starts at $20 and adds $5 per week. After how many weeks will it reach $65?", type:"text", answer:"9"}
    ]},
  science:{ topic:"Modeling Real-World Systems with Math",
    fact:"Scientists and engineers use mathematical equations to model real systems — from population growth to rocket trajectories — letting them predict outcomes before testing in the real world.",
    problems:[
      {q:"Why do scientists create mathematical models of real systems?", type:"mc", choices:["To predict outcomes before real-world testing","Because math is required by law","To make data more colorful"], answer:"To predict outcomes before real-world testing"},
      {q:"A model that doesn't match real data well should be:", type:"mc", choices:["Revised or improved","Ignored forever","Used anyway without question"], answer:"Revised or improved"}
    ]},
  writing:{ prompt:"Write a scene where your crew uses a real-world cost equation to negotiate a fair price for renting risky equipment for the final district's biggest heist.", minWords:55},
  empathy:{ scenario:"You're starting to think about life after this summer, much like your crew prepares for the final, biggest case file.",
    prompt:"Write a journal entry about one skill from this summer (math, communication, or otherwise) you most want to carry into the school year."},
  logic:{ problems:[
      {q:"A plan costs $10 plus $2 per item. If the total was $26, how many items were bought?", type:"text", answer:"8"},
      {q:"True or False: a linear equation models a relationship where the rate of change stays constant.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:62, month:3, week:13, title:"Inclusivity & Combating Stereotypes",
  flavor:"The final district is the most diverse yet — old assumptions must be left behind.",
  math:{ skill:"Data analysis of fairness (intro to bias in data)",
    problems:[
      {q:"If a survey only asks 5 people out of a city of 50,000, is that sample large enough to represent everyone fairly?", type:"mc", choices:["No, the sample is too small","Yes, definitely","It doesn't matter"], answer:"No, the sample is too small"},
      {q:"If a study only surveys one type of person, the results might be considered:", type:"mc", choices:["Biased or unrepresentative","Perfectly accurate","Irrelevant to math"], answer:"Biased or unrepresentative"}
    ]},
  science:{ topic:"Bias in Scientific Studies",
    fact:"Good scientific studies aim for large, diverse samples to avoid bias. A biased sample (too small or too similar) can lead to incorrect conclusions about a whole population.",
    problems:[
      {q:"Why do scientists try to use large, diverse samples in studies?", type:"mc", choices:["To avoid bias and get more accurate conclusions","To make studies take longer","Because it's required for no real reason"], answer:"To avoid bias and get more accurate conclusions"},
      {q:"A 'biased sample' in research means:", type:"mc", choices:["The group studied doesn't fairly represent the whole population","The scientist made a typo","The data was written in red ink"], answer:"The group studied doesn't fairly represent the whole population"}
    ]},
  writing:{ prompt:"Write a scene where your crew meets allies from the new district who challenge an assumption someone on your team had about them. How does the assumption get corrected?", minWords:55},
  empathy:{ scenario:"You realize you made an unfair assumption about someone based on a stereotype, before getting to know them.",
    prompt:"Write honestly about a time you (or someone you know) had to unlearn an assumption about a group of people, and what changed your mind."},
  logic:{ problems:[
      {q:"If a survey of 1,000 randomly chosen people is more reliable than a survey of 10 friends, why?", type:"text", answer:"open"},
      {q:"True or False: a small, non-random sample can still fairly represent a huge, diverse population.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:63, month:3, week:13, title:"Real-World Unit Conversions",
  flavor:"International contacts use different measurement systems — convert between them fluently.",
  math:{ skill:"Metric & customary unit conversions",
    problems:[
      {q:"How many centimeters are in 2.5 meters?", type:"text", answer:"250"},
      {q:"How many kilograms are in 3,500 grams?", type:"text", answer:"3.5"},
      {q:"If 1 mile ≈ 1.6 km, about how many km is 5 miles?", type:"text", answer:"8"}
    ]},
  science:{ topic:"Why Scientists Use the Metric System",
    fact:"Scientists worldwide use the metric system because it's based on powers of 10, making conversions and international collaboration much easier than mixed customary units.",
    problems:[
      {q:"The metric system is based on powers of:", type:"text", answer:"10"},
      {q:"A major reason scientists use the metric system globally is:", type:"mc", choices:["It makes international collaboration and conversions easier","It's prettier to write","It's only used in space"], answer:"It makes international collaboration and conversions easier"}
    ]},
  writing:{ prompt:"Write a scene where your crew coordinates with an international ally who uses metric units, and a measurement mix-up almost causes a problem during planning.", minWords:50},
  empathy:{ scenario:"An international ally uses different customs and ways of communicating that initially confuse your crew.",
    prompt:"Write about how being open to learning a 'different system' (whether units or customs) made your team's collaboration stronger."},
  logic:{ problems:[
      {q:"How many millimeters are in 4 centimeters?", type:"text", answer:"40"},
      {q:"True or False: 1000 grams equals 1 kilogram.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:64, month:3, week:13, title:"Growth Mindset & Handling Failure",
  flavor:"A mission goes wrong tonight — but every great crew learns the most from failure.",
  math:{ skill:"Analyzing mistakes mathematically (error analysis)",
    problems:[
      {q:"A student solved 3x + 2 = 14 and got x = 5.33 by mistake. What is the correct answer, and where did the likely error happen? (correct x=4)", type:"text", answer:"4"},
      {q:"If a mission's success rate dropped from 80% to 60%, by how many percentage points did it drop?", type:"text", answer:"20"}
    ]},
  science:{ topic:"Failure in the Scientific Process",
    fact:"Failed experiments are a normal, valuable part of science — they rule out wrong hypotheses and often lead researchers toward the right answer through trial and error.",
    problems:[
      {q:"According to real scientific practice, a 'failed' experiment is:", type:"mc", choices:["Still valuable information that rules out wrong ideas","A complete waste of time","Something that should never be mentioned"], answer:"Still valuable information that rules out wrong ideas"},
      {q:"Many major scientific discoveries happened after:", type:"mc", choices:["Multiple failed attempts and adjustments","A single perfect try with no mistakes","Pure luck with no effort"], answer:"Multiple failed attempts and adjustments"}
    ]},
  writing:{ prompt:"Write a scene where tonight's mission fails halfway through, and your crew must decide how to respond — give up, panic, or learn and adapt. Show their growth mindset in action.", minWords:60},
  empathy:{ scenario:"After a real failure, a teammate is being extremely hard on themselves, calling themselves a failure.",
    prompt:"Write what you'd say to help them separate 'I made a mistake' from 'I am a failure' — these are not the same thing."},
  logic:{ problems:[
      {q:"If error analysis shows a mistake was multiplying instead of adding, what is the corrected answer to 3 + 4 (if someone wrongly wrote 12)?", type:"text", answer:"7"},
      {q:"True or False: avoiding all risk of failure is the best way to grow and improve.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:65, month:3, week:13, title:"Boss Trial: Week 13 Showdown — Threshold Guardian",
  flavor:"The Threshold Guardian blocks the path to Case File 4. Prove your mastery of equations, fairness, conversions, and resilience!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"A plan costs $15 plus $3 per hour. Total cost for 6 hours?", type:"text", answer:"33"},
      {q:"How many grams in 2.2 kilograms?", type:"text", answer:"2200"},
      {q:"A success rate fell from 90% to 70%. Point drop?", type:"text", answer:"20"},
      {q:"x + y = 18, x = 3y. What is y? (3y+y=18)", type:"text", answer:"4.5"}
    ]},
  science:{ topic:"Week 13 Science Review",
    fact:"This week: modeling real systems with math, bias in scientific studies, the metric system, and failure in the scientific process.",
    problems:[
      {q:"Why might a small, non-diverse sample lead to biased conclusions?", type:"mc", choices:["It doesn't represent the whole population fairly","It's too expensive","It's against the rules"], answer:"It doesn't represent the whole population fairly"},
      {q:"What number base is the metric system built on?", type:"text", answer:"10"}
    ]},
  writing:{ prompt:"Write the climactic chapter: your crew faces the Threshold Guardian, who tests their resilience after recent failures, fairness toward new allies, and equation-solving skill, all to earn passage to Case File 4.", minWords:70},
  empathy:{ scenario:"You're about to enter the final, biggest chapter of your training, and your crew pauses to recognize how far they've come since Case File 1.",
    prompt:"Write a heartfelt message to your crew about what you've appreciated most about growing together this summer so far."},
  logic:{ problems:[
      {q:"The Threshold Guardian's shield needs 2x² = 50. What is x (positive value)?", type:"text", answer:"5"},
      {q:"Riddle: What can you not give away without first having it, yet many give it without ever truly owning it (like advice)?", type:"mc", choices:["Advice","Money","A gift"], answer:"Advice"}
    ]}
},

// ===================== CASE FILE 4 — WEEK 14 =====================
{
  id:66, month:4, week:14, title:"Case File 4: The Final Heist",
  flavor:"This is it — the last district, the biggest target, and the crew's final test before graduation.",
  math:{ skill:"Solving equations with fractions and decimals together",
    problems:[
      {q:"0.5x + 3 = 10. What is x?", type:"text", answer:"14"},
      {q:"x/4 + 2 = 9. What is x?", type:"text", answer:"28"},
      {q:"1.5x − 2 = 7. What is x?", type:"text", answer:"6"}
    ]},
  science:{ topic:"Final Frontier: Black Holes & Deep Space",
    fact:"Black holes form when massive stars collapse, creating gravity so strong that nothing — not even light — can escape. They show how extreme physics can be in deep space.",
    problems:[
      {q:"What makes a black hole so extreme that nothing can escape it?", type:"mc", choices:["Extremely strong gravity","Extremely bright light","Extreme cold"], answer:"Extremely strong gravity"},
      {q:"Black holes are thought to form from:", type:"mc", choices:["Collapsing massive stars","Comets colliding","Ocean currents"], answer:"Collapsing massive stars"}
    ]},
  writing:{ prompt:"Write the opening scene of Case File 4: your crew learns about the final, most dangerous target of the summer — one rumored to have power as inescapable as a black hole's gravity.", minWords:60},
  empathy:{ scenario:"Facing the biggest challenge of the summer, your crew feels a mix of confidence from their growth and fear of the unknown.",
    prompt:"Write honestly about both feelings — confidence and fear — as your crew prepares for their final case, and how they balance each other."},
  logic:{ problems:[
      {q:"x/3 − 1 = 5. What is x?", type:"text", answer:"18"},
      {q:"True or False: light can escape a black hole if it moves fast enough.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:67, month:4, week:14, title:"Compound Interest (Intro)",
  flavor:"The target's fortune has grown using compound interest — understand how money multiplies over time.",
  math:{ skill:"Intro to compound interest (basic, year by year)",
    problems:[
      {q:"$100 grows by 10% in year 1. What is the new amount?", type:"text", answer:"110"},
      {q:"That $110 grows by another 10% in year 2. What is the new amount (round to nearest whole)?", type:"text", answer:"121"},
      {q:"Compare: $100 growing by simple 10%/year for 2 years (=$120) vs compound 10%/year for 2 years (=$121). Which is more?", type:"mc", choices:["Compound interest ($121)","Simple interest ($120)","Equal"], answer:"Compound interest ($121)"}
    ]},
  science:{ topic:"Exponential Growth: Population & Resources",
    fact:"Just like compound interest, populations can grow exponentially — each generation builds on the last, which is why population growth can speed up dramatically over time if unchecked.",
    problems:[
      {q:"Exponential growth means each new generation's growth is based on:", type:"mc", choices:["The current (already grown) population size","A fixed number that never changes","Nothing at all, it's random"], answer:"The current (already grown) population size"},
      {q:"Why can exponential growth eventually become a problem for limited resources?", type:"mc", choices:["Growth speeds up while resources stay limited","Resources also grow exponentially to match","It never actually becomes a problem"], answer:"Growth speeds up while resources stay limited"}
    ]},
  writing:{ prompt:"Write a scene where your crew discovers exactly how the target's fortune compounded over decades into an almost unbelievable sum, and what that means about the target's true power.", minWords:55},
  empathy:{ scenario:"Like compound interest, your crew's trust and skill have 'compounded' over the summer — small daily efforts added up to something much bigger.",
    prompt:"Write about a small daily habit (in math, communication, or anything else) that 'compounded' into a much bigger improvement by the end of the summer."},
  logic:{ problems:[
      {q:"$200 compounds at 5% for 2 years. Year 1: $210. Year 2 (5% of $210, round to nearest whole)?", type:"text", answer:"220.5"},
      {q:"True or False: compound interest grows faster over time than simple interest at the same rate.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:68, month:4, week:14, title:"Public Speaking & Confidence",
  flavor:"Tonight, you must brief the entire crew on the final plan — speak with confidence and clarity.",
  math:{ skill:"Timing & pacing calculations for a speech",
    problems:[
      {q:"A 5-minute briefing needs to cover 10 key points evenly. How many seconds per point? (5min=300sec)", type:"text", answer:"30"},
      {q:"If you speak at 120 words per minute, how many words fit in a 3-minute briefing?", type:"text", answer:"360"}
    ]},
  science:{ topic:"How Anxiety Affects the Body (and How to Manage It)",
    fact:"Public speaking anxiety triggers the same stress response as physical danger — but slow breathing and preparation can calm the nervous system and improve performance.",
    problems:[
      {q:"What can help calm the nervous system before a stressful speech?", type:"mc", choices:["Slow, deep breathing and preparation","Avoiding all practice","Ignoring the feeling completely"], answer:"Slow, deep breathing and preparation"},
      {q:"Public speaking anxiety triggers a response similar to:", type:"mc", choices:["The body's stress/danger response","Complete relaxation","No physical response at all"], answer:"The body's stress/danger response"}
    ]},
  writing:{ prompt:"Write the speech your character delivers to brief the entire crew on the final heist plan — confident, clear, and inspiring, even though they're nervous inside.", minWords:65},
  empathy:{ scenario:"A teammate is terrified to speak in front of the group, even though they have a great idea to share.",
    prompt:"Write how you could create a safe, encouraging space for them to share their idea, even if it's just to you first."},
  logic:{ problems:[
      {q:"A 4-minute speech needs 8 equal sections. How many seconds per section? (4min=240sec)", type:"text", answer:"30"},
      {q:"True or False: feeling nervous before speaking means you're not prepared enough.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:69, month:4, week:14, title:"Combining Geometry & Algebra",
  flavor:"The final vault's lock requires solving for an unknown side length using both algebra and geometry.",
  math:{ skill:"Algebraic geometry problems",
    problems:[
      {q:"A rectangle's length is (x+3) and width is 4. If its area is 28, what is x?", type:"text", answer:"4"},
      {q:"A triangle's base is x and height is 6. If its area is 24 (Area = 1/2×base×height), what is x?", type:"text", answer:"8"},
      {q:"A square has a perimeter of 4x and x=5. What is the perimeter?", type:"text", answer:"20"}
    ]},
  science:{ topic:"Engineering Trade-offs",
    fact:"Real engineers constantly balance trade-offs — a stronger material might be heavier, a faster design might be less safe. Good engineering finds the best balance for the goal.",
    problems:[
      {q:"An engineering 'trade-off' means:", type:"mc", choices:["Gaining one advantage often means giving up another","Getting every advantage with no downside","Avoiding all decisions"], answer:"Gaining one advantage often means giving up another"},
      {q:"Why might engineers choose a slightly weaker material for a project?", type:"mc", choices:["It might be lighter, cheaper, or easier to work with","Weaker materials are always better","There's no reason, it's random"], answer:"It might be lighter, cheaper, or easier to work with"}
    ]},
  writing:{ prompt:"Write a scene where your crew must solve an algebraic geometry puzzle etched into the final vault, weighing speed against accuracy as the clock ticks down.", minWords:55},
  empathy:{ scenario:"Your crew must make a trade-off decision: a safer plan that takes longer, or a riskier plan that's faster.",
    prompt:"Write the discussion your crew has weighing this trade-off, including at least two different viewpoints."},
  logic:{ problems:[
      {q:"A rectangle's area is 45, with length (x+2) and width 5. What is x?", type:"text", answer:"7"},
      {q:"True or False: in engineering, choosing one material/approach over another usually involves weighing pros and cons.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:70, month:4, week:14, title:"Boss Trial: Week 14 Showdown",
  flavor:"Fraction equations, compound interest, public speaking, and algebraic geometry collide in this trial!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"0.5x + 4 = 12. What is x?", type:"text", answer:"16"},
      {q:"$150 grows by 10% in one year. New amount?", type:"text", answer:"165"},
      {q:"A rectangle has area 36, width 4. What is the length?", type:"text", answer:"9"},
      {q:"A 6-minute speech needs 12 equal sections. Seconds per section?", type:"text", answer:"30"}
    ]},
  science:{ topic:"Week 14 Science Review",
    fact:"This week: black holes, exponential growth in populations, anxiety and the nervous system, and engineering trade-offs.",
    problems:[
      {q:"What makes a black hole's gravity so extreme?", type:"mc", choices:["A massive collapsed star","A very bright star","Cold temperatures"], answer:"A massive collapsed star"},
      {q:"What helps calm pre-speech anxiety?", type:"mc", choices:["Slow breathing and preparation","Ignoring it completely","Avoiding speaking forever"], answer:"Slow breathing and preparation"}
    ]},
  writing:{ prompt:"Write the saga's next chapter: your crew, now confident public speakers and skilled strategists, solves the algebraic vault puzzle together under extreme pressure.", minWords:65},
  empathy:{ scenario:"Your crew is now in the final stretch, and everyone's individual growth this summer is becoming obvious to the whole team.",
    prompt:"Write about how you've grown as a public communicator (speaking up, sharing ideas) since the very first week."},
  logic:{ problems:[
      {q:"The vault's algebra-geometry lock: a square has area 64. What is its side length?", type:"text", answer:"8"},
      {q:"Riddle: What gets sharper the more you use it, even though it's not a blade?", type:"mc", choices:["Your mind/skill","A pencil","A knife"], answer:"Your mind/skill"}
    ]}
},

// ===================== WEEK 15 =====================
{
  id:71, month:4, week:15, title:"Direct & Inverse Variation (Intro)",
  flavor:"Some quantities grow together; others grow apart. Learn direct and inverse variation.",
  math:{ skill:"Intro to direct & inverse variation",
    problems:[
      {q:"If y varies directly with x and y=10 when x=2, what is y when x=5? (constant ratio: 10/2=5, so y=5×5)", type:"text", answer:"25"},
      {q:"If y varies inversely with x and y=4 when x=3 (xy=12), what is y when x=6?", type:"text", answer:"2"},
      {q:"More workers on a job (direct or inverse with time to finish)? If 4 workers take 6 hours, how long would 8 workers take (inverse variation, same total work)?", type:"text", answer:"3"}
    ]},
  science:{ topic:"Gas Laws (Intro): Pressure, Volume & Temperature",
    fact:"Gas behavior follows predictable patterns: when volume decreases, pressure increases (inverse relationship), if temperature stays constant — this is part of Boyle's Law.",
    problems:[
      {q:"According to Boyle's Law, if you decrease a gas's volume (same temperature), its pressure will:", type:"mc", choices:["Increase","Decrease","Stay exactly the same"], answer:"Increase"},
      {q:"Boyle's Law describes a relationship between pressure and:", type:"mc", choices:["Volume","Color","Mass only"], answer:"Volume"}
    ]},
  writing:{ prompt:"Write a tense scene where your crew must understand a gas-pressure trap (inverse relationship between volume and pressure) to avoid triggering an alarm while squeezing through a shrinking space.", minWords:55},
  empathy:{ scenario:"In a friendship, sometimes effort and connection vary directly (more effort, closer bond) and sometimes inversely (more one person pulls away, the more the other tries too hard).",
    prompt:"Write about a relationship pattern (direct or inverse) you've noticed in your own friendships, and whether it felt healthy or not."},
  logic:{ problems:[
      {q:"If y varies directly with x and y=18 when x=3, what is y when x=7?", type:"text", answer:"42"},
      {q:"True or False: in an inverse variation, as one variable increases, the other decreases.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:72, month:4, week:15, title:"Healthy Boundaries & Saying No",
  flavor:"The handler asks the crew to take on one more risky job than planned — sometimes the right move is to say no.",
  math:{ skill:"Cost-benefit calculations",
    problems:[
      {q:"A risky extra job pays $200 but has a 40% chance of failure (losing $100 in gear). What's the expected value? (0.6×200 + 0.4×(-100))", type:"text", answer:"80"},
      {q:"If the safe job pays $150 with no risk, which has a higher expected value: the risky job (80) or the safe job (150)?", type:"mc", choices:["The safe job","The risky job","Equal"], answer:"The safe job"}
    ]},
  science:{ topic:"Risk Assessment in Real Engineering & Medicine",
    fact:"Engineers and doctors constantly calculate risk versus benefit before taking action — a treatment or design is only chosen if its expected benefits clearly outweigh the risks.",
    problems:[
      {q:"Before approving a new medical treatment, professionals weigh:", type:"mc", choices:["Risks versus benefits","Only the cost","Nothing, they guess"], answer:"Risks versus benefits"},
      {q:"A good risk assessment considers:", type:"mc", choices:["Both the probability and size of potential harm/benefit","Only the worst-case scenario","Only the best-case scenario"], answer:"Both the probability and size of potential harm/benefit"}
    ]},
  writing:{ prompt:"Write a scene where your character has to say no to the handler's request for one more risky job, explaining their reasoning clearly and respectfully.", minWords:55},
  empathy:{ scenario:"A friend keeps asking you for favors that take up a lot of your time and energy, and you're starting to feel overwhelmed.",
    prompt:"Write a respectful but firm way you could set a boundary with this friend without ending the friendship."},
  logic:{ problems:[
      {q:"A job pays $300 with 50% success and 50% chance of losing $50. Expected value? (0.5×300 + 0.5×(-50))", type:"text", answer:"125"},
      {q:"True or False: saying no to something risky is always the 'weak' choice.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:73, month:4, week:15, title:"Literary Analysis: Character Motivation",
  flavor:"Understanding the target's true motivation is the key to predicting their next move.",
  math:{ skill:"Statistics capstone: analyzing patterns of behavior",
    problems:[
      {q:"Over 10 observed days, the target left home early 7 times. What fraction of days was that?", type:"text", answer:"7/10"},
      {q:"What percent of days did the target NOT leave early (using the data above)?", type:"text", answer:"30%"}
    ]},
  science:{ topic:"Behavioral Patterns & Prediction",
    fact:"Scientists who study behavior (psychologists, ethologists) often use observed patterns over time to predict future actions — though predictions are probabilities, not certainties.",
    problems:[
      {q:"Why can't behavioral predictions ever be 100% certain?", type:"mc", choices:["Behavior involves probability, not certainty","Behavior never follows any pattern","Predictions are always wrong"], answer:"Behavior involves probability, not certainty"},
      {q:"Observing patterns over time helps researchers:", type:"mc", choices:["Make more informed predictions","Guarantee future outcomes","Control other people's choices"], answer:"Make more informed predictions"}
    ]},
  writing:{ prompt:"Write a literary-analysis style paragraph examining your story's antagonist (the target): what do they truly want deep down, and how does that motivation explain their actions?", minWords:60},
  empathy:{ scenario:"Someone who has been unkind to your crew might be acting that way because of their own fears or insecurities, not pure cruelty.",
    prompt:"Write about how understanding someone's underlying motivation (without excusing bad behavior) can change how you respond to them."},
  logic:{ problems:[
      {q:"If a pattern holds 80% of the time, about how many out of 20 future instances would you predict follow the pattern?", type:"text", answer:"16"},
      {q:"True or False: understanding someone's motivation means you must excuse everything they do.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:74, month:4, week:15, title:"Combining All Geometry Skills",
  flavor:"The final approach requires every geometry skill your crew has learned this summer.",
  math:{ skill:"Comprehensive geometry review",
    problems:[
      {q:"A cylinder has volume 150 and base area 25. What is its height?", type:"text", answer:"6"},
      {q:"A right triangle has legs 8 and 15. What is the hypotenuse?", type:"text", answer:"17"},
      {q:"Two similar rectangles have a scale factor of 3. If the smaller one's area is 10, what is the larger one's area? (area scales by factor²)", type:"text", answer:"90"}
    ]},
  science:{ topic:"Architecture of Iconic Structures",
    fact:"Famous structures (domes, arches, skyscrapers) rely on geometric principles — arches distribute weight outward and down, domes distribute it evenly in all directions.",
    problems:[
      {q:"An arch shape is structurally useful because it:", type:"mc", choices:["Distributes weight outward and down efficiently","Is purely decorative with no function","Makes buildings weaker"], answer:"Distributes weight outward and down efficiently"},
      {q:"A dome shape distributes weight:", type:"mc", choices:["Evenly in all directions","Only straight down","Only sideways"], answer:"Evenly in all directions"}
    ]},
  writing:{ prompt:"Describe the final target's headquarters — an architectural marvel combining domes, arches, and precise geometry — and your crew's plan to navigate its structure.", minWords:60},
  empathy:{ scenario:"Like an arch distributing weight evenly, your crew has learned to distribute emotional support evenly so no one carries all the stress alone.",
    prompt:"Write about how your crew supports each other under pressure now, compared to how chaotic it might have been back in Week 1."},
  logic:{ problems:[
      {q:"A cone's volume is 1/3 that of a cylinder with the same base and height. If the cylinder's volume is 90, what's the cone's volume?", type:"text", answer:"30"},
      {q:"True or False: domes and arches both work by spreading force across a curved structure.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:75, month:4, week:15, title:"Boss Trial: Week 15 Showdown",
  flavor:"Variation, boundaries, character analysis, and full geometry mastery converge in this Guardian trial!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"y varies directly with x. y=12 when x=4. What is y when x=6?", type:"text", answer:"18"},
      {q:"A cylinder has volume 200 and base area 20. Height?", type:"text", answer:"10"},
      {q:"A job pays $100 with 70% success, 30% chance of losing $50. Expected value?", type:"text", answer:"55"},
      {q:"A right triangle has legs 7 and 24. Hypotenuse?", type:"text", answer:"25"}
    ]},
  science:{ topic:"Week 15 Science Review",
    fact:"This week: gas laws (Boyle's Law), risk assessment in engineering/medicine, behavioral prediction, and architecture.",
    problems:[
      {q:"According to Boyle's Law, decreasing volume (same temp) causes pressure to:", type:"mc", choices:["Increase","Decrease","Stay the same"], answer:"Increase"},
      {q:"Why can't behavior predictions be 100% guaranteed?", type:"mc", choices:["Behavior involves probability, not certainty","People never follow patterns","Predictions are pointless"], answer:"Behavior involves probability, not certainty"}
    ]},
  writing:{ prompt:"Write the next-to-final saga chapter: your crew, now masters of geometry, boundaries, and understanding people's motivations, approaches the final headquarters with a complete, confident plan.", minWords:70},
  empathy:{ scenario:"Fifteen weeks in, your crew has learned that saying no, understanding others' motivations, and distributing support are all part of real teamwork.",
    prompt:"Write about which empathy/communication skill from this whole summer you think will matter most to you in school this fall, and why."},
  logic:{ problems:[
      {q:"The headquarters' final geometric lock: a dome's cross-section is a circle with radius 6. Area (π≈3.14, round to nearest whole)?", type:"text", answer:"113"},
      {q:"Riddle: What structure holds itself up by constantly trying to fall (an arch's design principle)?", type:"mc", choices:["An arch","A wall","A floor"], answer:"An arch"}
    ]}
},

// ===================== WEEK 16 =====================
{
  id:76, month:4, week:16, title:"Final Stretch: Combining Algebra & Statistics",
  flavor:"The final approach begins. Today: combine algebra and statistics into one comprehensive challenge.",
  math:{ skill:"Algebra + statistics combined problems",
    problems:[
      {q:"If the mean of x, 8, and 12 is 10, what is x? (sum must be 30)", type:"text", answer:"10"},
      {q:"Solve: 2x + 6 = 3x − 4. What is x?", type:"text", answer:"10"},
      {q:"A data set's range is 15 and the minimum is 8. What is the maximum?", type:"text", answer:"23"}
    ]},
  science:{ topic:"Final Frontier: Exoplanets & the Search for Life",
    fact:"Astronomers have discovered thousands of exoplanets (planets outside our solar system) by studying patterns in starlight, searching for ones that might support life.",
    problems:[
      {q:"What is an exoplanet?", type:"mc", choices:["A planet outside our solar system","A moon of Earth","A type of comet"], answer:"A planet outside our solar system"},
      {q:"Scientists search for exoplanets partly by studying patterns in:", type:"mc", choices:["Starlight","Ocean currents","Volcanic ash"], answer:"Starlight"}
    ]},
  writing:{ prompt:"Write a story about your crew's final mission taking an unexpected cosmic turn — discovering the target has been searching for something as vast as proof of life beyond Earth.", minWords:60},
  empathy:{ scenario:"Thinking about something as vast as the search for life on other planets can make personal problems feel both tiny and strangely comforting.",
    prompt:"Write about how thinking about something much bigger than yourself (space, history, nature) changes your perspective on a problem you're facing."},
  logic:{ problems:[
      {q:"If mean of x, 5, 9, 12 is 9, what is x? (sum=36, others sum to 26)", type:"text", answer:"10"},
      {q:"True or False: scientists have confirmed life exists on at least one exoplanet.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:77, month:4, week:16, title:"Final Stretch: The Ultimate Word Problem",
  flavor:"The handler's final word problems combine every math skill from the entire summer.",
  math:{ skill:"Comprehensive multi-skill word problems",
    problems:[
      {q:"A crew of 8 splits a $960 reward using a 3:2:3 ratio across three roles. How much does the largest group (the '3' parts) get total combined? (8 ratio parts... use direct dollar split: total parts=8, each part=$120, '3' parts=$360 each group, but two groups share '3' — just calc one '3' group: $360)", type:"text", answer:"360"},
      {q:"A heist takes a base 2 hours, plus 15 extra minutes per locked door. If there are 4 doors, what's the total time in minutes?", type:"text", answer:"180"}
    ]},
  science:{ topic:"Final Review: Interconnected Systems",
    fact:"Just like in science, where ecosystems, weather, and geology all interact, every part of this summer's math and science connects — algebra describes patterns, geometry describes shapes, and statistics describes the real world's data.",
    problems:[
      {q:"Name one connection between two different math topics you learned this summer (e.g., algebra and geometry).", type:"text", answer:"open"},
      {q:"Why is it useful that math topics build on and connect to each other?", type:"mc", choices:["Mastering one helps you understand others more easily","They are all completely unrelated","It isn't useful at all"], answer:"Mastering one helps you understand others more easily"}
    ]},
  writing:{ prompt:"Write a reflective essay: what is the hardest multi-step problem (math, or in life) you've solved this entire summer, and how did breaking it into smaller steps help?", minWords:65},
  empathy:{ scenario:"A huge, complicated final group project requires breaking a big goal into smaller jobs for different teammates, just like a complex word problem.",
    prompt:"Write how you'd divide a big final task fairly among your crew based on everyone's individual strengths."},
  logic:{ problems:[
      {q:"A heist takes a base 90 minutes plus 10 minutes per guard. If there are 5 guards, total time?", type:"text", answer:"140"},
      {q:"True or False: breaking a hard problem into smaller steps usually makes it easier to solve correctly.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:78, month:4, week:16, title:"Mentorship: Helping Younger Recruits",
  flavor:"A group of younger recruits looks up to your crew for guidance before their own first missions.",
  math:{ skill:"Teaching/explaining math concepts (review through teaching)",
    problems:[
      {q:"Explain in your own words: why does order of operations matter when solving 3 + 4 × 2?", type:"text", answer:"open"},
      {q:"A younger recruit solved 2x = 10 and got x = 20. What mistake did they likely make, and what's the correct answer?", type:"text", answer:"5"}
    ]},
  science:{ topic:"Teaching as a Tool for Learning",
    fact:"Research shows that teaching a concept to someone else is one of the most effective ways to deepen your own understanding — it's called the 'protégé effect.'",
    problems:[
      {q:"The 'protégé effect' refers to the idea that:", type:"mc", choices:["Teaching others deepens your own understanding","Only teachers can learn effectively","Learning alone is always best"], answer:"Teaching others deepens your own understanding"},
      {q:"Why might explaining a concept out loud reveal gaps in your own knowledge?", type:"mc", choices:["It forces you to organize your thinking clearly","It doesn't reveal anything","Only writing reveals gaps, not speaking"], answer:"It forces you to organize your thinking clearly"}
    ]},
  writing:{ prompt:"Write a mentorship scene where your character teaches a nervous younger recruit one key lesson (math, planning, or emotional) they wish someone had told them on day one.", minWords:60},
  empathy:{ scenario:"A younger recruit makes the exact same mistake you made earlier this summer, and you remember how it felt to mess up.",
    prompt:"Write how you'd mentor them through it with patience, using your own past mistake to help (not embarrass) them."},
  logic:{ problems:[
      {q:"A younger recruit solved 3x + 1 = 10 and got x = 3.67. What's the correct answer?", type:"text", answer:"3"},
      {q:"True or False: good mentors share their own past mistakes to help others learn.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:79, month:4, week:16, title:"Final Stretch: Geometry & Engineering Capstone",
  flavor:"The final headquarters' last defense is a geometric-engineering marvel — solve it completely.",
  math:{ skill:"Capstone geometry & engineering problem",
    problems:[
      {q:"A support beam (hypotenuse) needs to span a right triangle gap with legs 9 and 12. How long must the beam be?", type:"text", answer:"15"},
      {q:"A cylindrical support column has radius 4 and height 20. Volume (π≈3.14, round to nearest whole)?", type:"text", answer:"1005"},
      {q:"A scale model of the headquarters uses 1:50. If the model is 12cm tall, how tall is the real building (in cm)?", type:"text", answer:"600"}
    ]},
  science:{ topic:"Final Engineering Capstone: Designing Under Constraints",
    fact:"Real engineers must design within constraints — limited budget, materials, time, or space — which often makes for more creative, efficient solutions than having unlimited resources.",
    problems:[
      {q:"Why can engineering constraints (limits) sometimes lead to MORE creative solutions?", type:"mc", choices:["Limits force engineers to think more efficiently and creatively","Limits make engineering impossible","Limits have no effect on creativity"], answer:"Limits force engineers to think more efficiently and creatively"},
      {q:"A 'constraint' in engineering design refers to:", type:"mc", choices:["A limit or restriction the design must work within","An optional suggestion","A type of tool"], answer:"A limit or restriction the design must work within"}
    ]},
  writing:{ prompt:"Write a scene where your crew solves the headquarters' final geometric-engineering challenge under a strict time constraint, combining everything they've learned about shapes, structures, and pressure.", minWords:65},
  empathy:{ scenario:"Your crew has limited time and resources for the final mission, much like an engineer working under tight constraints.",
    prompt:"Write about how working under real limits (time, resources) this summer pushed your team to be more creative and efficient together."},
  logic:{ problems:[
      {q:"A support beam spans a right triangle gap with legs 5 and 12. Beam length?", type:"text", answer:"13"},
      {q:"True or False: unlimited resources always lead to the best, most creative engineering solutions.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:80, month:4, week:16, title:"Boss Trial: Week 16 Showdown",
  flavor:"Comprehensive word problems, mentorship, and engineering capstones collide in this powerful trial!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"Solve: 3x − 5 = 2x + 3. What is x?", type:"text", answer:"8"},
      {q:"A right triangle has legs 6 and 8. Hypotenuse?", type:"text", answer:"10"},
      {q:"A scale model at 1:25 is 8cm. Real size (cm)?", type:"text", answer:"200"},
      {q:"Mean of 4 numbers is 15, three are 10, 18, 20. Fourth number? (sum=60, others sum to 48)", type:"text", answer:"12"}
    ]},
  science:{ topic:"Week 16 Science Review",
    fact:"This week: exoplanets, interconnected math/science systems, the protégé effect (learning by teaching), and engineering under constraints.",
    problems:[
      {q:"What do scientists study to find exoplanets?", type:"mc", choices:["Patterns in starlight","Ocean tides","Tree rings"], answer:"Patterns in starlight"},
      {q:"What is the 'protégé effect'?", type:"mc", choices:["Teaching others deepens your own learning","Only experts can teach","Learning happens fastest alone"], answer:"Teaching others deepens your own learning"}
    ]},
  writing:{ prompt:"Write the second-to-last saga chapter: your crew, now confident mentors and master engineers, completes the headquarters' final structural challenge with time to spare.", minWords:70},
  empathy:{ scenario:"With one week of training left, your crew reflects on how mentoring younger recruits has changed how they see their own growth.",
    prompt:"Write about how teaching or mentoring someone else (even briefly) this summer changed how you saw your own skills."},
  logic:{ problems:[
      {q:"The headquarters' final structural lock needs a beam of length 17 spanning legs of 8 and what other length? (8²+b²=17²)", type:"text", answer:"15"},
      {q:"Riddle: What building has no rooms but holds everything you've learned this summer?", type:"mc", choices:["Your mind","A library","A vault"], answer:"Your mind"}
    ]}
},

// ===================== WEEK 17 (FINAL WEEK) =====================
{
  id:81, month:4, week:17, title:"Final Week: Math Grand Review I",
  flavor:"The final week has arrived. Today: a grand review of ratios, percent, and proportional reasoning.",
  math:{ skill:"Ratios, percent, proportions review",
    problems:[
      {q:"What is 35% of 80?", type:"text", answer:"28"},
      {q:"If 5 scouts cover 15 blocks, how many blocks can 8 scouts cover at the same rate?", type:"text", answer:"24"},
      {q:"A price increases from $60 to $75. What is the percent increase?", type:"text", answer:"25%"},
      {q:"Simplify the ratio 18:24 to lowest terms.", type:"text", answer:"3:4"}
    ]},
  science:{ topic:"Final Science Capstone: Design Your Own Investigation",
    fact:"You now understand the full scientific process: question, hypothesis, variables, testing, data, and conclusion. Real scientists use this process for every discovery, big or small.",
    problems:[
      {q:"What should come right after forming a hypothesis?", type:"mc", choices:["Testing it with a controlled experiment","Publishing it as proven fact","Ignoring it"], answer:"Testing it with a controlled experiment"},
      {q:"Name one science topic from this summer you'd want to investigate further on your own.", type:"text", answer:"open"}
    ]},
  writing:{ prompt:"Write a personal essay: what is the single most interesting thing you learned this summer across any subject, and how did it change the way you think about that topic?", minWords:70},
  empathy:{ scenario:"You're about to graduate from this stage of training, and want to thank someone who helped you grow this summer.",
    prompt:"Write a heartfelt thank-you message to a teacher, friend, or family member who supported your growth this summer."},
  logic:{ problems:[
      {q:"What is 60% of 250?", type:"text", answer:"150"},
      {q:"A ratio of 4:5 — if the second number is 20, what is the first?", type:"text", answer:"16"}
    ]}
},
{
  id:82, month:4, week:17, title:"Final Week: Math Grand Review II",
  flavor:"Today: a grand review of algebra, geometry, and integers.",
  math:{ skill:"Algebra, geometry, integers review",
    problems:[
      {q:"Solve: 4x − 7 = 21. What is x?", type:"text", answer:"7"},
      {q:"A right triangle has legs 9 and 12. Hypotenuse?", type:"text", answer:"15"},
      {q:"-8 × -5 + 3 = ?", type:"text", answer:"43"},
      {q:"A cylinder has radius 3, height 5. Volume (π≈3.14, round to nearest whole)?", type:"text", answer:"141"}
    ]},
  science:{ topic:"Final Science Capstone: Teach What You Know",
    fact:"One of the best ways to truly learn something is to teach it to someone else — explaining ideas in your own words strengthens your own understanding (the protégé effect).",
    problems:[
      {q:"Why does teaching something help you understand it better?", type:"mc", choices:["It forces you to organize and clarify your own thinking","It doesn't actually help at all","Only natural-born teachers benefit from this"], answer:"It forces you to organize and clarify your own thinking"},
      {q:"Pick one math or science topic from this summer you could teach a friend in 2 minutes. Name it.", type:"text", answer:"open"}
    ]},
  writing:{ prompt:"Write a 'teaching' paragraph explaining one math or science concept from this summer to an imaginary younger recruit, as clearly and simply as you can.", minWords:60},
  empathy:{ scenario:"A younger sibling or friend wants you to teach them something you learned this summer.",
    prompt:"Write how you'd patiently explain a tricky concept to someone younger than you, step by step, checking that they understand."},
  logic:{ problems:[
      {q:"Solve: 5x + 3 = 28. What is x?", type:"text", answer:"5"},
      {q:"True or False: explaining a concept out loud can reveal gaps in your own understanding.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:83, month:4, week:17, title:"Final Week: Empathy & Communication Capstone",
  flavor:"The Hidden Hearts are remembered not just for clever heists, but for character.",
  math:{ skill:"Statistics capstone: summarizing your own growth data",
    problems:[
      {q:"Your quest scores this summer: started at 55%, ended at 92%. How many percentage points did you improve?", type:"text", answer:"37"},
      {q:"If you completed 85 operations total this summer at 5 per week, how many weeks did that take?", type:"text", answer:"17"}
    ]},
  science:{ topic:"Final Science Capstone: How Science Connects to Everyday Life",
    fact:"Math and science connect to nearly everything — cooking, sports, music, art, and friendships all involve patterns, cause and effect, and problem-solving.",
    problems:[
      {q:"What personal quality most drives scientific discovery and learning in general?", type:"mc", choices:["Curiosity","Luck only","Memorizing facts without understanding"], answer:"Curiosity"},
      {q:"Name one everyday activity where math or science secretly shows up.", type:"text", answer:"open"}
    ]},
  writing:{ prompt:"Write a full personal reflection: how have you grown in empathy and communication specifically over these 4 months? Give at least 2 concrete examples (leadership, mediation, self-advocacy, mentorship, or anything else).", minWords:75},
  empathy:{ scenario:"You've practiced empathy and communication skills all summer — leadership, self-advocacy, boundaries, debate, mentorship, and inclusivity.",
    prompt:"Write about the single empathy/communication skill you're most proud of improving, and how you plan to use it at school in the fall."},
  logic:{ problems:[
      {q:"If you practiced 45 minutes a day, 5 days a week, for 17 weeks, about how many total hours is that? (45×5×17÷60)", type:"text", answer:"63.75"},
      {q:"Riddle: What grows stronger the more it is shared, but weaker the more it's hoarded?", type:"mc", choices:["Kindness","Money","A secret"], answer:"Kindness"}
    ]}
},
{
  id:84, month:4, week:17, title:"Final Week: The Last Trial Before the Grand Finale",
  flavor:"Tomorrow you face the final target — the biggest challenge of your entire summer. Prepare fully.",
  math:{ skill:"Final comprehensive math review",
    problems:[
      {q:"Solve: 3(x − 2) = 2x + 1. What is x?", type:"text", answer:"7"},
      {q:"What is 5³?", type:"text", answer:"125"},
      {q:"A cone has radius 3, height 8. Volume = (1/3)πr²h (π≈3.14). Round to nearest whole.", type:"text", answer:"75"},
      {q:"y varies directly with x. y=15 when x=5. What is y when x=9?", type:"text", answer:"27"}
    ]},
  science:{ topic:"Final Review: Everything Is Connected",
    fact:"From atoms to ecosystems to galaxies, science shows that everything is connected through patterns, energy, forces, and cause-and-effect relationships.",
    problems:[
      {q:"Name one connection between two different science topics you learned this summer (e.g., energy and motion, or genetics and ecosystems).", type:"text", answer:"open"},
      {q:"What's one science fact from this summer you want to remember forever?", type:"text", answer:"open"}
    ]},
  writing:{ prompt:"Write the penultimate chapter of your saga: your crew spends the night before the final operation reflecting on their entire journey. What do they remember? What scares them? What gives them courage?", minWords:80},
  empathy:{ scenario:"The night before a huge challenge, fear and excitement can feel almost identical in your body.",
    prompt:"Write about how you tell the difference between fear that's holding you back and excitement that's pushing you forward, using something specific from this summer."},
  logic:{ problems:[
      {q:"The final target's vault has 4 layers, each needing double the effort of the last, starting at 6. Total effort needed? (6+12+24+48)", type:"text", answer:"90"},
      {q:"Final riddle before the grand finale: What is easy to get into but hard to get out of, and isn't a trap?", type:"mc", choices:["A habit","A maze","A pool"], answer:"A habit"}
    ]}
},
{
  id:85, month:4, week:17, title:"GRAND FINALE: The Final Heist & Graduation",
  flavor:"This is it — the last operation of your entire summer with the Hidden Hearts. Everything you've learned, all at once. Good luck.",
  math:{ skill:"Ultimate cumulative review",
    problems:[
      {q:"Solve: 4x + 7 = 2x + 19. What is x?", type:"text", answer:"6"},
      {q:"A right triangle has legs 10 and 24. Hypotenuse?", type:"text", answer:"26"},
      {q:"-7 × -8 = ?", type:"text", answer:"56"},
      {q:"A cylinder has radius 5, height 10. Volume (π≈3.14, round to nearest whole)?", type:"text", answer:"785"},
      {q:"What is 45% of 220?", type:"text", answer:"99"}
    ]},
  science:{ topic:"Graduation Science Showcase",
    fact:"Congratulations — you've explored cells, genetics, geology, weather, physics, chemistry, astronomy, the human body, engineering, and the scientific method this summer. Real scientists keep learning their whole lives, just like you will.",
    problems:[
      {q:"Of everything you studied this summer, which topic was your favorite?", type:"text", answer:"open"},
      {q:"True or False: even after 'graduating,' real scientists (and master strategists) never stop learning.", type:"mc", choices:["True","False"], answer:"True"}
    ]},
  writing:{ prompt:"Write the grand finale of your entire 4-month saga: your crew pulls off the final heist and graduates as full members of the Hidden Hearts. Tell the complete story of the final operation and the celebration afterward. Make it epic!", minWords:100},
  empathy:{ scenario:"Graduation day has arrived. Your crew — who started as strangers 4 months ago — now stands together as a true team, ready for whatever comes next (including 6th grade).",
    prompt:"Write your graduation speech to your crew: what do you want to tell them about what you've learned together, and what you hope for each of them going into the new school year?"},
  logic:{ problems:[
      {q:"The final boss's vault has 100 total defense points and you deal 14 points of damage per turn. How many turns to break through (round up)?", type:"text", answer:"8"},
      {q:"Final riddle of the whole saga: I am not alive, but I grow; I don't have lungs, but I need air; I don't have a mouth, but water kills me. What am I?", type:"mc", choices:["Fire","A plant","A robot"], answer:"Fire"}
    ]}
}
];
