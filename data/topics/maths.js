/* Quantitative Aptitude — Structured Topic Atlas (Step-by-Step Format) */
window.SSC_TOPICS_PARTS = window.SSC_TOPICS_PARTS || {};
window.SSC_TOPICS_PARTS.QA = [
  {
    id: "qa-num", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 35,
    title: "Number System & Divisibility",
    summary: "Unit digits, factors, remainders, and composite divisibility rules (72, 88, 99).",
    coreRule: "Always split composite divisors into pairs that share no common factor other than 1: 72 = 8×9, 88 = 8×11, 36 = 4×9.",
    steps: [
      "Check last 3 digits for divisibility by 8 (or last 2 digits for 4).",
      "Check sum of digits for 9 (or 3).",
      "For 11, compute |Sum(odd places) − Sum(even places)| = 0 or multiple of 11.",
      "For total factors of N = pᵃ·qᵇ·rᶜ, multiply (a+1)(b+1)(c+1)."
    ],
    shortcut: "Cyclicity of unit digits repeats every 4 powers (aⁿ mod 10 uses n mod 4; if 0 use 4).",
    trap: "Factoring 72 as 6×12 fails because 6 and 12 are NOT coprime.",
    workedExample: {
      q: "If 7-digit number 4x567y2 is divisible by 72, find the minimum value of (x + y) for digits 0–9.",
      solution: "Step 1 (div by 8): Last 3 digits 7y2 must be ÷8 → y = 1 (712), 5 (752), or 9 (792). Choose minimum y = 1.\nStep 2 (div by 9): Sum = 4+x+5+6+7+1+2 = 25+x. Nearest multiple of 9 is 27 → x = 2.\nStep 3: Minimum x + y = 2 + 1 = 3."
    }
  },
  {
    id: "qa-hcf", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 25,
    title: "HCF & LCM",
    summary: "Prime factorization, difference method for HCF, bells/traffic lights, and remainder models.",
    coreRule: "For two numbers a and b: HCF(a,b) × LCM(a,b) = a × b.",
    steps: [
      "Express numbers as prime powers: HCF takes lowest powers; LCM takes highest powers.",
      "For fractions: HCF = HCF(numerators)/LCM(denominators); LCM = LCM(numerators)/HCF(denominators).",
      "Use difference method: HCF always divides (b − a)."
    ],
    shortcut: "Bells ringing together problem: always take LCM of the intervals.",
    trap: "HCF × LCM = product is valid ONLY for two numbers, not three.",
    workedExample: {
      q: "Two numbers are in ratio 3:4 and their HCF is 15. Find their LCM.",
      solution: "Let numbers be 3k and 4k where k = HCF = 15.\nLCM = k × 3 × 4 = 15 × 12 = 180."
    }
  },
  {
    id: "qa-pct", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 40, vizId: "pct_fraction",
    title: "Percentage Foundations",
    summary: "Master fraction equivalents (1/2 to 1/16), successive change, and keeping Price×Quantity constant.",
    coreRule: "Net successive change = a + b + (a×b)/100.",
    steps: [
      "Convert percentages into base fractions immediately (e.g., 16.67% = 1/6, 12.5% = 1/8).",
      "Identify the base ('of' or 'than' denominator) BEFORE setting up the ratio.",
      "For constant product (Expenditure = Price × Qty), invert the ratio."
    ],
    shortcut: "Price +a/b → Consumption −a/(a+b). Price −a/b → Consumption +a/(b−a).",
    trap: "+20% followed by −20% is −4%, NOT 0%.",
    workedExample: {
      q: "Sugar price rises by 25%. By what percentage should a family reduce consumption so expenditure stays unchanged?",
      solution: "25% = +1/4 (Price moves 4 → 5).\nTo keep Expenditure constant, Qty must move 5 → 4.\nReduction = 1/5 = 20%."
    }
  },
  {
    id: "qa-pl", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 35,
    title: "Profit, Loss & Discount",
    summary: "CP–SP–MP chain, successive discounts, false weights, and same-SP traps.",
    coreRule: "CP / MP = (100 − D%) / (100 + P%).",
    steps: [
      "Compute Profit/Loss % on CP; compute Discount % on MP.",
      "For successive discounts d₁ and d₂, effective discount = d₁ + d₂ − (d₁d₂)/100.",
      "For dishonest shopkeeper, compare actual goods paid vs goods delivered."
    ],
    shortcut: "Two articles sold at SAME SP, one at +x% profit and one at −x% loss → always net loss of (x²/100)%.",
    trap: "Don't add successive discounts directly (20% + 10% = 28%, NOT 30%).",
    workedExample: {
      q: "A trader offers 10% discount and still earns 20% profit. What is the ratio of CP to MP?",
      solution: "CP/MP = (100 − 10) / (100 + 20) = 90/120 = 3 : 4."
    }
  },
  {
    id: "qa-si-ci", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 35, vizId: "ci_si_compare",
    title: "Simple & Compound Interest",
    summary: "Tree/ratio method for CI, CI−SI differences, and half-yearly/quarterly compounding.",
    coreRule: "2-year CI−SI difference = P(r/100)².",
    steps: [
      "For half-yearly compounding: halve the rate (r/2), double the time (2t).",
      "For 2 years, effective CI% = 2r + r²/100.",
      "Use the ratio 2:1 (2 yrs), 3:3:1 (3 yrs), 4:6:4:1 (4 yrs) for lightning-fast tree calculations."
    ],
    shortcut: "10% CI for 2 yrs = 21%, for 3 yrs = 33.1%, for 4 yrs = 46.41%.",
    trap: "SI is calculated on original Principal every year; CI compounds on previous Amount.",
    workedExample: {
      q: "Find CI − SI on ₹8,000 at 5% p.a. for 2 years.",
      solution: "D = P(r/100)² = 8000 × (5/100)² = 8000 × (1/400) = ₹20."
    }
  },
  {
    id: "qa-ratio", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 30,
    title: "Ratio & Proportion",
    summary: "Combining ratios, fourth/mean proportional, coins problems, and income–expenditure.",
    coreRule: "Mean proportional of a, b = √(ab) | Third proportional = b²/a | Fourth = bc/a.",
    steps: [
      "Align the common term when merging A:B and B:C into A:B:C.",
      "Use cross-product method for Income − Expenditure = Savings shifts."
    ],
    shortcut: "If A:B = 2:3 and B:C = 4:5, multiply (2×4):(3×4):(3×5) = 8:12:15.",
    trap: "Never add or subtract two ratios before checking if their unit multipliers match.",
    workedExample: {
      q: "Find the mean proportional between 9 and 25.",
      solution: "Mean proportional = √(9 × 25) = 3 × 5 = 15."
    }
  },
  {
    id: "qa-mix", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 25, vizId: "alligation_mix",
    title: "Mixture & Alligation",
    summary: "Weighted averages, alligation cross rule, and repeated replacement formula.",
    coreRule: "Cheaper : Dearer = (D − Mean) : (Mean − C).",
    steps: [
      "Put all 3 quantities in the SAME unit (all % milk, or all cost price per kg).",
      "For replacement: Final Pure = Initial × (1 − x/V)ⁿ."
    ],
    shortcut: "If you draw out 1/k fraction of a vessel n times, remaining pure = ((k−1)/k)ⁿ.",
    trap: "Do not mix CP and SP inside the same alligation diagram.",
    workedExample: {
      q: "In what ratio must tea at ₹60/kg and ₹90/kg be mixed to get a mixture worth ₹72/kg?",
      solution: "(90 − 72) : (72 − 60) = 18 : 12 = 3 : 2."
    }
  },
  {
    id: "qa-avg", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 20,
    title: "Average & Deviation Method",
    summary: "Assumed mean deviation, replacement of members, and batting/bowling averages.",
    coreRule: "New value = Old Avg ± (Change in Avg × Total Count).",
    steps: [
      "Pick a clean assumed mean near the middle of the dataset.",
      "Sum deviations (+ and −), divide by count, and add back to the assumed mean."
    ],
    shortcut: "Average of first n consecutive natural numbers = (n+1)/2; odd numbers = n; even = n+1.",
    trap: "Don't divide by old count when a new person joins (use N + 1).",
    workedExample: {
      q: "The average age of 10 students is 20. If the teacher joins, the average becomes 22. Find the teacher's age.",
      solution: "Teacher = Old Avg + (11 × 2) = 20 + 22 = 42 years."
    }
  },
  {
    id: "qa-tw", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 30,
    title: "Time & Work + Pipes & Cisterns",
    summary: "LCM efficiency method, alternate days work, leaving early, and negative-efficiency leak pipes.",
    coreRule: "Work = Efficiency × Time  |  M₁D₁H₁ / W₁ = M₂D₂H₂ / W₂.",
    steps: [
      "Take LCM of all given days/hours as Total Work.",
      "Find each worker's per-day efficiency (units/day); leaks are negative.",
      "For leaving X days before completion, add X days of their work to Total Work and divide by combined efficiency."
    ],
    shortcut: "For alternate days, group 1 cycle first, then finish the remaining fraction carefully.",
    trap: "If A and B finish in 10 and 15 days, combined is 6 days (NOT 12.5 days).",
    workedExample: {
      q: "A can finish a job in 12 days and B in 18 days. Together how long will they take?",
      solution: "LCM(12, 18) = 36 units. A = 3/day, B = 2/day. Combined = 5/day.\nTime = 36/5 = 7.2 days."
    }
  },
  {
    id: "qa-tsd", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 40, vizId: "tsd_trains",
    title: "Time, Speed, Distance, Trains & Boats",
    summary: "Relative speed, train crossing length, races, circular tracks, and boats/streams.",
    coreRule: "km/h × (5/18) = m/s  |  Opposite dir: S₁ + S₂  |  Same dir: |S₁ − S₂|.",
    steps: [
      "Always unify units (m, s, m/s) or (km, h, km/h) BEFORE dividing.",
      "Train crossing a pole: distance = L_train. Train crossing a platform: distance = L_train + L_platform.",
      "When Distance is constant, Speed ∝ 1/Time."
    ],
    shortcut: "Product of speeds divided by difference × ΔTime gives Distance directly: D = (S₁S₂ / |S₁−S₂|) × Δt.",
    trap: "Forgetting to add lengths of BOTH trains when crossing each other.",
    workedExample: {
      q: "A 150m train at 54 km/h crosses a 250m platform. How long does it take?",
      solution: "Speed = 54 × 5/18 = 15 m/s.\nDistance = 150 + 250 = 400 m.\nTime = 400/15 = 26.67 seconds."
    }
  },
  {
    id: "qa-alg", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 35,
    title: "Algebra & Identities",
    summary: "Reciprocal powers (x + 1/x), cubic identities, surds, graphs of linear equations, and value-putting techniques.",
    subtopics: ["Basic algebraic identities", "Elementary surds", "Reciprocal powers (x + 1/x)", "Graphs of linear equations"],
    coreRule: "x + 1/x = k → x² + 1/x² = k² − 2, x³ + 1/x³ = k³ − 3k.",
    steps: [
      "Check if symmetric expression allows safe value putting (avoid zero denominators).",
      "Recognize disguised quadratic equations by dividing both sides by x."
    ],
    shortcut: "If a² + b² + c² = ab + bc + ca, then necessarily a = b = c.",
    trap: "Check sign when going from x − 1/x = k to x² + 1/x² (it is k² + 2, NOT k² − 2).",
    workedExample: {
      q: "If x + 1/x = 5, find x³ + 1/x³.",
      solution: "x³ + 1/x³ = 5³ − 3(5) = 125 − 15 = 110."
    }
  },
  {
    id: "qa-trig", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 35,
    title: "Trigonometry & Heights/Distances",
    summary: "Standard values, degree/radian conversion, complementary angles, sec–tan/cosec–cot conjugates, and 30°-45°-60° triangles.",
    subtopics: ["Trigonometric ratios", "Degree & radian measures (π rad = 180°)", "Complementary angles", "Standard identities", "Heights & distances"],
    coreRule: "secθ + tanθ = k ⇔ secθ − tanθ = 1/k.",
    steps: [
      "Test θ = 45° for sin/cos/tan identities when options are independent of θ (avoid 0°/90° undefined terms).",
      "For heights & distances, use fixed side ratios: 30-60-90 → 1 : √3 : 2; 45-45-90 → 1 : 1 : √2."
    ],
    shortcut: "Min of a·tan²θ + b·cot²θ = 2√(ab). Min/Max of a·sinθ + b·cosθ = ±√(a²+b²).",
    trap: "Angle of elevation = Angle of depression by alternate interior angles.",
    workedExample: {
      q: "Find the maximum value of 5 sinθ + 12 cosθ.",
      solution: "Max = √(5² + 12²) = √169 = 13 (5-12-13 triplet)."
    }
  },
  {
    id: "qa-geo", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 45,
    title: "Geometry (Triangles, Circles & Polygons)",
    summary: "Similarity, triangle centres (centroid/incentre/circumcentre), circle chords & tangents, polygons.",
    coreRule: "PT² = PA × PB  |  Sum of exterior angles of any convex polygon = 360°.",
    steps: [
      "In similar triangles, ratio of areas = square of ratio of corresponding sides.",
      "Centroid divides median in 2:1 ratio from vertex and creates 6 equal-area triangles.",
      "Angle at centre of circle = 2 × angle at circumference on the same arc."
    ],
    shortcut: "Each exterior angle of regular n-gon = 360°/n; Interior = 180° − Exterior.",
    trap: "Confusing incentre (angle bisectors) with circumcentre (perpendicular bisectors).",
    workedExample: {
      q: "Find each interior angle of a regular octagon (n = 8).",
      solution: "Exterior = 360°/8 = 45° → Interior = 180° − 45° = 135°."
    }
  },
  {
    id: "qa-mens", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 40,
    title: "Mensuration 2D & 3D",
    summary: "Area, perimeter, melting/recasting volume conservation, cylinder/cone/sphere/frustum.",
    coreRule: "When a 3D solid is melted and recast into another, TOTAL VOLUME stays constant.",
    steps: [
      "Check if answers are multiples of 11 (since π = 22/7 introduces a factor of 11!).",
      "For hollow cylinders/hemispheres, track INNER and OUTER radii separately."
    ],
    shortcut: "For a circle of radius 7, C = 44 and Area = 154. Scale linearly for C and quadratically for Area.",
    trap: "Hemisphere TSA = 3πr² (curved 2πr² + flat base πr²).",
    workedExample: {
      q: "Find the total surface area of a solid hemisphere of radius 7 cm (use π = 22/7).",
      solution: "TSA = 3πr² = 3 × (22/7) × 7 × 7 = 3 × 154 = 462 cm²."
    }
  },
  {
    id: "qa-di", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 25,
    title: "Data Interpretation (Tables, Bars & Pie)",
    summary: "Tables, histograms, frequency polygons, bar diagrams, pie charts, plus Tier-II stats (mean/median/mode, SD) and simple probability.",
    subtopics: ["Histogram & frequency polygon", "Bar diagram & pie chart", "Mean, median, mode & standard deviation", "Simple probability"],
    coreRule: "Pie chart: 1% = 3.6°  |  10% = 36°  |  25% = 90°.",
    steps: [
      "Read the question and options FIRST — if options are far apart, round values to 2–3 significant digits.",
      "Compare fractions visually using cross-multiplication rather than full long division."
    ],
    shortcut: "Percent change = (Diff / Initial) × 100. Always check the base year carefully.",
    trap: "Misreading 'percentage points' vs 'percentage increase'.",
    workedExample: {
      q: "What central angle represents 15% in a pie chart?",
      solution: "15 × 3.6° = 54°."
    }
  },
  {
    id: "qa-sqrt", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 25,
    title: "Square Roots, Cubes & Elementary Surds",
    summary: "Estimating perfect square roots, cube roots, rationalizing surds, and simplifying indices.",
    coreRule: "Square root of a number ending in 2, 3, 7, or 8 is never a whole number.",
    steps: [
      "Split digits into pairs from the right to find square roots quickly.",
      "Group digits in threes from the right for cube roots.",
      "Multiply numerator and denominator by the conjugate (a − √b) to rationalize."
    ],
    shortcut: "Last digit of a cube is unique for every digit 0–9 (2↔8, 3↔7, rest same).",
    trap: "√(a² + b²) is NOT equal to a + b.",
    workedExample: {
      q: "Find √2025.",
      solution: "Ends in 25 → unit digit is 5. 20 = 4 × 5 → tens digit is 4. Answer: 45."
    }
  },
  {
    id: "qa-part", subject: "QA", tier: "Tier-I & II", status: "Core", estMin: 20,
    title: "Partnership Business",
    summary: "Profit sharing based on Investment × Time, working vs sleeping partners.",
    coreRule: "Profit Ratio = (Investment₁ × Time₁) : (Investment₂ × Time₂).",
    steps: [
      "Express all partners' time durations in the same unit (months or years).",
      "Pay any fixed salary to a working partner BEFORE splitting the remaining profit."
    ],
    shortcut: "If investments change mid-year, split into segments and add (I × T) for each segment.",
    trap: "Forgetting to subtract working partner's commission before dividing profit.",
    workedExample: {
      q: "A invests ₹4000 for 6 months and B invests ₹3000 for 8 months. Find profit ratio A:B.",
      solution: "A : B = (4000 × 6) : (3000 × 8) = 24000 : 24000 = 1 : 1."
    }
  }
];
