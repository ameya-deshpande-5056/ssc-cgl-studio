/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — QA Remaining Syllabus Lessons
   Plain-English 10-Step Beginner Lessons · 3 Worked Examples Each
   Covers: Number System, HCF/LCM, Square Roots, Partnership, Algebra,
           Geometry, Mensuration, Trigonometry, Heights & Distances, DI
   ========================================================================== */
window.SSC_LESSONS = window.SSC_LESSONS || [];
window.SSC_LESSONS.push(
  {
    id: "les-qa-num", subject: "QA", title: "Number System & Divisibility Rules",
    prereqs: [], shortGoal: "Check if big numbers divide cleanly without doing long division.",
    sessionMin: 15, nextLessonId: "les-qa-hcf",
    nextReason: "Next, learn HCF & LCM — splitting and grouping numbers evenly.",
    microUnits: [
      { id: "mu-num-1", title: "1. Even, odd, prime & composite", doneDefault: false },
      { id: "mu-num-2", title: "2. Fast divisibility tricks (2, 3, 4, 5, 8, 9, 11)", doneDefault: false },
      { id: "mu-num-3", title: "3. Unit digit cyclicity", doneDefault: false }
    ],
    step1Idea: [
      "Every counting number belongs to a family: even (÷2), odd (not ÷2), prime (only 2 factors: 1 and itself), or composite (more than 2 factors).",
      "1 is neither prime nor composite. 2 is the only even prime number.",
      "Divisibility rules let you test whether a big number divides evenly in 2 seconds."
    ],
    hindiNote: "अभाज्य संख्या (Prime) के केवल 2 गुणनखंड होते हैं — 1 और वह खुद। 1 न अभाज्य है न भाज्य। 2 एकमात्र सम अभाज्य है।",
    step2Everyday: [
      "You have 126 Laddoos to pack equally into boxes of 9. Instead of dividing, add digits: 1 + 2 + 6 = 9. Since 9 divides by 9, every box packs evenly with 0 left over!"
    ],
    step3HowItWorks: [
      "÷2: last digit is 0, 2, 4, 6, or 8.",
      "÷3 or ÷9: sum of digits is divisible by 3 or 9.",
      "÷4: last 2 digits divide by 4. ÷8: last 3 digits divide by 8.",
      "÷11: (sum of odd-place digits) − (sum of even-place digits) is 0 or a multiple of 11.",
      "For composite divisors like 72, split into coprime factors (8 × 9) — numbers sharing no factor other than 1."
    ],
    whyDetails: "Our number system uses base 10. Since 10 = 9 + 1, every power of 10 leaves remainder 1 when divided by 9 — that is why only the digit sum matters for 9 and 3.",
    extraExample: "Check 4,356 ÷ 11: odd places (4 + 5 = 9), even places (3 + 6 = 9). Difference = 9 − 9 = 0 → Yes, divisible by 11!",
    shortcut: "Unit digit of 7⁴ = 1, 3⁴ = 1, 9² = 1. Divide power by 4 and use the remainder (use 4 if remainder is 0).",
    commonMistake: "Testing 72 as 6 × 12 fails because 6 and 12 share a common factor (6). Always use coprime pairs (8 × 9).",
    step4WorkedExamples: [
      { title: "Example 1 (Divisibility by 9)", question: "Find smallest digit x so 5x72 is divisible by 9.", steps: ["Add known digits: 5 + 7 + 2 = 14.", "Next multiple of 9 after 14 is 18.", "x = 18 − 14 = 4."], answer: "x = 4" },
      { title: "Example 2 (Divisibility by 11)", question: "Is 91,828 divisible by 11?", steps: ["Odd places: 9 + 8 + 8 = 25.", "Even places: 1 + 2 = 3.", "Difference: 25 − 3 = 22 (multiple of 11)."], answer: "Yes" },
      { title: "Example 3 (Unit digit)", question: "Find the unit digit of 7¹³.", steps: ["7 repeats unit digits every 4 powers: 7, 9, 3, 1.", "13 ÷ 4 gives remainder 1.", "7¹ ends in 7."], answer: "7" }
    ],
    step5YourTurn: {
      q: "Which number is divisible by 9?", opts: ["1234", "2345", "3456", "4567"], ans: 2,
      concept: "Sum of digits ÷ 9",
      okWhy: "3 + 4 + 5 + 6 = 18, which divides by 9 cleanly.",
      wrongWhy: "Add all digits of each option. Only 3+4+5+6 = 18 divides by 9.",
      simplerQ: { q: "Easy check: 2 + 7 = ?", opts: ["8", "9", "10"], ans: 1, why: "2 + 7 = 9, so 27 is divisible by 9." }
    },
    step6Harder: {
      q: "For 68x2 to be divisible by 4, how many single digits (0–9) can x be?", opts: ["2", "3", "4", "5"], ans: 3,
      concept: "Last 2 digits ÷ 4",
      okWhy: "x2 must divide by 4: 12, 32, 52, 72, 92 — that is 5 possible digits (1, 3, 5, 7, 9).",
      wrongWhy: "Only check the last two digits: x2. Test x = 0..9: 12, 32, 52, 72, 92 all divide by 4 (5 values)."
    },
    step7SscApp: "SSC CGL asks missing-digit problems with 72, 88, 99, and unit-digit problems in almost every Tier-I paper.",
    step8Remember: ["1 is neither prime nor composite.", "Sum of digits tests 3 and 9.", "Split composite divisors into coprime pairs (72 = 8 × 9, 88 = 8 × 11)."],
    step9QuickTest: [
      { q: "Which is the only even prime number?", opts: ["0", "2", "4", "6"], ans: 1, exp: "2 has only two factors (1 and 2)." },
      { q: "Is 418 divisible by 11?", opts: ["Yes", "No", "Only if doubled", "Cannot say"], ans: 0, exp: "(4 + 8) − 1 = 11, which divides by 11." },
      { q: "Unit digit of 3⁹ is:", opts: ["1", "3", "7", "9"], ans: 1, exp: "9 ÷ 4 leaves remainder 1 → 3¹ = 3." }
    ]
  },
  {
    id: "les-qa-hcf", subject: "QA", title: "HCF & LCM — Grouping & Meeting Times",
    prereqs: ["les-qa-num"], shortGoal: "Understand Highest Common Factor and Least Common Multiple with real examples.",
    sessionMin: 12, nextLessonId: "les-qa-sqrt",
    nextReason: "Next, master Square Roots, Cubes & Surds.",
    microUnits: [
      { id: "mu-hcf-1", title: "1. Factors vs Multiples", doneDefault: false },
      { id: "mu-hcf-2", title: "2. Finding HCF & LCM quickly", doneDefault: false },
      { id: "mu-hcf-3", title: "3. Product rule & bell problems", doneDefault: false }
    ],
    step1Idea: [
      "HCF (Highest Common Factor) is the BIGGEST number that divides two or more numbers evenly.",
      "LCM (Least Common Multiple) is the SMALLEST number that all given numbers divide into evenly."
    ],
    hindiNote: "HCF (म.स.) = सबसे बड़ा साझा भाग देने वाला नंबर। LCM (ल.स.) = सबसे छोटा साझा गुणज।",
    step2Everyday: [
      "Two traffic lights blink every 12 seconds and 18 seconds. They blinked together now. They will blink together again at LCM(12, 18) = 36 seconds!"
    ],
    step3HowItWorks: [
      "Break into prime factors: 12 = 2² × 3¹, 18 = 2¹ × 3².",
      "HCF takes the LOWEST power of each common prime: 2¹ × 3¹ = 6.",
      "LCM takes the HIGHEST power of every prime: 2² × 3² = 36.",
      "For TWO numbers: HCF × LCM = First Number × Second Number."
    ],
    whyDetails: "HCF must fit inside every number, so it only keeps the shared minimum powers. LCM must contain every number, so it keeps the maximum powers.",
    extraExample: "Check 12 and 18: HCF = 6, LCM = 36. 6 × 36 = 216, and 12 × 18 = 216. Exact match!",
    shortcut: "When two numbers share NO factor other than 1 (coprime), HCF = 1 and LCM = their product.",
    commonMistake: "Using HCF × LCM = Product for THREE numbers — that formula only works for TWO numbers.",
    step4WorkedExamples: [
      { title: "Example 1 (HCF)", question: "Find HCF of 24 and 36.", steps: ["24 = 2³ × 3¹.", "36 = 2² × 3².", "Common lowest powers: 2² × 3¹ = 4 × 3 = 12."], answer: "12" },
      { title: "Example 2 (LCM)", question: "Two bells ring every 6 and 8 min. After how many minutes do they ring together?", steps: ["6 = 2 × 3, 8 = 2³.", "Highest powers: 2³ × 3 = 8 × 3 = 24."], answer: "24 minutes" },
      { title: "Example 3 (Missing number)", question: "HCF = 4, LCM = 48, one number is 12. Find the other.", steps: ["4 × 48 = 12 × B.", "192 = 12 × B.", "B = 192 ÷ 12 = 16."], answer: "16" }
    ],
    step5YourTurn: {
      q: "Find LCM of 4 and 6.", opts: ["2", "10", "12", "24"], ans: 2,
      concept: "Smallest common multiple",
      okWhy: "Multiples of 4: 4, 8, 12. Multiples of 6: 6, 12. First match is 12.",
      wrongWhy: "List multiples of 6 (6, 12, 18) and pick the first one divisible by 4: 12.",
      simplerQ: { q: "Which number divides both 4 and 6?", opts: ["2", "4", "6"], ans: 0, why: "4 ÷ 2 = 2 and 6 ÷ 2 = 3." }
    },
    step6Harder: {
      q: "Two numbers are in ratio 3:4 and their HCF is 5. Find their LCM.", opts: ["15", "20", "45", "60"], ans: 3,
      concept: "LCM = HCF × a × b",
      okWhy: "Numbers are 3×5 = 15 and 4×5 = 20. LCM(15, 20) = 60.",
      wrongWhy: "Multiply 3×5=15 and 4×5=20, then take LCM: 5×3×4 = 60."
    },
    step7SscApp: "Bell-ringing, cutting ropes into equal largest pieces (HCF), and product-rule questions appear regularly.",
    step8Remember: ["HCF divides the numbers; LCM is divided by the numbers.", "For 2 numbers only: HCF × LCM = a × b."],
    step9QuickTest: [
      { q: "HCF of 15 and 25 is:", opts: ["3", "5", "15", "75"], ans: 1, exp: "5 is the largest factor of both." },
      { q: "LCM of 8 and 12 is:", opts: ["4", "16", "24", "96"], ans: 2, exp: "24 is the smallest common multiple." },
      { q: "If HCF = 3, LCM = 30, one number is 6, other is:", opts: ["10", "15", "18", "20"], ans: 1, exp: "(3 × 30) ÷ 6 = 15." }
    ]
  },
  {
    id: "les-qa-sqrt", subject: "QA", title: "Square Roots, Cubes & Elementary Surds",
    prereqs: ["les-qa-num"], shortGoal: "Find square roots and simplify basic surds without panic.",
    sessionMin: 12, nextLessonId: "les-qa-alg",
    nextReason: "Next, start Algebra — working with unknown letters like x and y.",
    microUnits: [
      { id: "mu-sq-1", title: "1. Squares & Square Roots", doneDefault: false },
      { id: "mu-sq-2", title: "2. Cubes & Cube Roots", doneDefault: false },
      { id: "mu-sq-3", title: "3. Rationalizing simple surds", doneDefault: false }
    ],
    step1Idea: [
      "Squaring a number means multiplying it by itself: 6² = 6 × 6 = 36.",
      "Square root (√) asks the reverse question: what number times itself gives 36? Answer: 6.",
      "Cube (³) multiplies a number 3 times: 2³ = 2 × 2 × 2 = 8."
    ],
    hindiNote: "वर्ग (Square) = संख्या × खुद। वर्गमूल (√) = उल्टा सवाल। घन (Cube) = 3 बार गुणा।",
    step2Everyday: [
      "A square garden has area 64 square metres. Since 8 × 8 = 64, each side of the garden is √64 = 8 metres long."
    ],
    step3HowItWorks: [
      "Memorize squares 1²–25² and cubes 1³–10³ — they save huge time in SSC.",
      "No perfect square ever ends in 2, 3, 7, or 8.",
      "To remove a root from a denominator (rationalize), multiply top and bottom by its conjugate: 1/(√3 − √2) × (√3 + √2)/(√3 + √2) = √3 + √2."
    ],
    whyDetails: "(a − b)(a + b) = a² − b², which turns square roots into ordinary whole numbers.",
    extraExample: "√2025: ends in 25 so last digit is 5. 20 = 4 × 5 so first digit is 4 → √2025 = 45.",
    shortcut: "Square of any number ending in 5: write n(n+1) followed by 25 (e.g., 35² → 3×4 | 25 = 1225).",
    commonMistake: "Thinking √(9 + 16) = 3 + 4 = 7. Wrong! Add inside first: √25 = 5.",
    step4WorkedExamples: [
      { title: "Example 1 (Square root)", question: "Find √169.", steps: ["13 × 13 = 169."], answer: "13" },
      { title: "Example 2 (Cube root)", question: "Find ∛216.", steps: ["6 × 6 × 6 = 36 × 6 = 216."], answer: "6" },
      { title: "Example 3 (Rationalize)", question: "Simplify 1 / (√5 − 2).", steps: ["Multiply top & bottom by (√5 + 2).", "Bottom: (√5)² − 2² = 5 − 4 = 1.", "Result: √5 + 2."], answer: "√5 + 2" }
    ],
    step5YourTurn: {
      q: "What is √144?", opts: ["10", "11", "12", "14"], ans: 2,
      concept: "Reverse of squaring",
      okWhy: "12 × 12 = 144.",
      wrongWhy: "Test: 11×11=121, 12×12=144.",
      simplerQ: { q: "Easy check: √25 = ?", opts: ["4", "5", "6"], ans: 1, why: "5 × 5 = 25." }
    },
    step6Harder: {
      q: "Simplify √(9 + 16) + √36.", opts: ["11", "13", "15", "9"], ans: 0,
      concept: "Order inside radical",
      okWhy: "√25 + √36 = 5 + 6 = 11.",
      wrongWhy: "Always add inside the root first: 9 + 16 = 25 → √25 = 5. Then 5 + 6 = 11."
    },
    step7SscApp: "Used heavily in Algebra, Geometry (Pythagoras), Mensuration, and Number Series.",
    step8Remember: ["√(a+b) ≠ √a + √b.", "No perfect square ends in 2, 3, 7, or 8."],
    step9QuickTest: [
      { q: "√225 equals:", opts: ["13", "14", "15", "25"], ans: 2, exp: "15 × 15 = 225." },
      { q: "∛27 equals:", opts: ["3", "6", "9", "12"], ans: 0, exp: "3 × 3 × 3 = 27." },
      { q: "35² equals:", opts: ["925", "1025", "1225", "1525"], ans: 2, exp: "3×4 = 12, then 25 → 1225." }
    ]
  },
  {
    id: "les-qa-part", subject: "QA", title: "Partnership Business — Fair Profit Sharing",
    prereqs: ["les-qa-ratio"], shortGoal: "Split business profits fairly using Investment × Time.",
    sessionMin: 10, nextLessonId: "les-qa-avg",
    nextReason: "You already know Ratios — Partnership is just Ratio × Time.",
    microUnits: [
      { id: "mu-pt-1", title: "1. Investment × Time rule", doneDefault: false },
      { id: "mu-pt-2", title: "2. Mid-year joins & withdrawals", doneDefault: false }
    ],
    step1Idea: ["Profit in a business is shared based on two things: how MUCH money you put in, and for how LONG you kept it in."],
    hindiNote: "लाभ का अनुपात = (निवेश × समय) का अनुपात।",
    step2Everyday: ["Ravi puts ₹10,000 for 12 months in a chai stall. Aman puts ₹20,000 for 6 months. Both contribute 1,20,000 rupee-months, so they split profit 50–50!"],
    step3HowItWorks: ["Multiply each partner's Investment × Time (keep all times in months).", "Simplify the ratio.", "Divide total profit in that ratio."],
    whyDetails: "Money kept for 12 months works twice as long as the same money kept for 6 months.",
    extraExample: "Working partner gets fixed salary first; split the remaining profit by ratio.",
    shortcut: "Drop common zeros from rupee amounts before multiplying.",
    commonMistake: "Mixing months and years in the same ratio.",
    step4WorkedExamples: [
      { title: "Example 1 (Basic)", question: "A puts ₹5000, B puts ₹7000 for 1 year. Profit = ₹2400. Find A's share.", steps: ["Same time, so ratio = 5 : 7.", "Total parts = 12.", "A = (5/12) × 2400 = ₹1000."], answer: "₹1000" },
      { title: "Example 2 (Different time)", question: "A puts ₹4000 for 6 mo, B puts ₹3000 for 8 mo. Ratio A:B?", steps: ["A = 4 × 6 = 24.", "B = 3 × 8 = 24.", "Ratio = 1 : 1."], answer: "1 : 1" },
      { title: "Example 3 (Mid-year join)", question: "A starts with ₹10,000. After 6 mo B joins with ₹10,000. End of year profit = ₹3000. B's share?", steps: ["A = 10 × 12 = 120; B = 10 × 6 = 60.", "Ratio = 2 : 1.", "B = (1/3) × 3000 = ₹1000."], answer: "₹1000" }
    ],
    step5YourTurn: {
      q: "A invests ₹2000 for 12 mo, B invests ₹4000 for 6 mo. Profit ratio A:B?", opts: ["1:2", "2:1", "1:1", "1:3"], ans: 2,
      concept: "Investment × Time",
      okWhy: "2×12 = 24 and 4×6 = 24 → 1:1.",
      wrongWhy: "Multiply each money by its months: 2×12=24, 4×6=24 → equal (1:1).",
      simplerQ: { q: "A invests ₹100, B invests ₹300 for same time. Total parts?", opts: ["3", "4", "5"], ans: 1, why: "1 + 3 = 4 parts." }
    },
    step6Harder: {
      q: "A:B profit ratio is 3:2. Total profit is ₹1500. How much more does A get than B?", opts: ["₹200", "₹300", "₹450", "₹600"], ans: 1,
      concept: "Difference of ratio parts",
      okWhy: "Total 5 parts = ₹1500 → 1 part = ₹300. Difference = 3 − 2 = 1 part = ₹300.",
      wrongWhy: "1 part = 1500 ÷ 5 = ₹300. A − B = 3 − 2 = 1 part = ₹300."
    },
    step7SscApp: "Guaranteed 1 easy-to-medium scoring question in Tier-I/II arithmetic.",
    step8Remember: ["Profit ratio = Investment × Time.", "Keep all time units identical (months)."],
    step9QuickTest: [
      { q: "Ratio 2:3, total profit ₹500. Smaller share?", opts: ["₹100", "₹200", "₹250", "₹300"], ans: 1, exp: "(2/5) × 500 = ₹200." },
      { q: "A: ₹1000 for 9 mo, B: ₹3000 for 3 mo. Ratio?", opts: ["1:1", "1:3", "3:1", "2:3"], ans: 0, exp: "9000 : 9000 = 1:1." },
      { q: "A working partner gets ₹200 first from ₹1000 profit. Remaining to split?", opts: ["₹200", "₹800", "₹1000", "₹1200"], ans: 1, exp: "1000 − 200 = ₹800." }
    ]
  },
  {
    id: "les-qa-alg", subject: "QA", title: "Algebra Basics & Reciprocal Identities",
    prereqs: ["les-qa-sqrt"], shortGoal: "Solve simple letter equations and SSC's favorite x + 1/x patterns.",
    sessionMin: 15, nextLessonId: "les-qa-trig",
    nextReason: "Next, learn Trigonometry — using angles and triangle sides.",
    microUnits: [
      { id: "mu-alg-1", title: "1. What x means (mystery box)", doneDefault: false },
      { id: "mu-alg-2", title: "2. Core identities (a+b)², (a−b)², a²−b²", doneDefault: false },
      { id: "mu-alg-3", title: "3. x + 1/x shortcut", doneDefault: false }
    ],
    step1Idea: ["In algebra, a letter like x is just an empty box hiding a number.", "If x + 5 = 12, then x must be 7."],
    hindiNote: "बीजगणित में x एक खाली डिब्बा है जिसमें कोई छुपी हुई संख्या होती है।",
    step2Everyday: ["A masala dosa costs ₹x and a coffee costs ₹20. Together you pay ₹80. So x + 20 = 80 → x = ₹60."],
    step3HowItWorks: [
      "(a + b)² = a² + 2ab + b².",
      "(a − b)² = a² − 2ab + b².",
      "a² − b² = (a + b)(a − b).",
      "From (x + 1/x) = k: square both sides → x² + 2 + 1/x² = k² → x² + 1/x² = k² − 2."
    ],
    whyDetails: "When you multiply x and 1/x, the x cancels out leaving 1 — that is why the middle term is simply 2.",
    extraExample: "If x − 1/x = k, then x² + 1/x² = k² + 2 (sign flips to +!).",
    shortcut: "If x + 1/x = k, then x³ + 1/x³ = k³ − 3k.",
    commonMistake: "Forgetting the middle 2ab term in (a + b)² — it is NOT a² + b².",
    step4WorkedExamples: [
      { title: "Example 1 (Square identity)", question: "If x + 1/x = 4, find x² + 1/x².", steps: ["k = 4.", "k² − 2 = 16 − 2 = 14."], answer: "14" },
      { title: "Example 2 (Cube identity)", question: "If x + 1/x = 3, find x³ + 1/x³.", steps: ["k = 3.", "k³ − 3k = 27 − 9 = 18."], answer: "18" },
      { title: "Example 3 (Difference of squares)", question: "Compute 103 × 97 mentally.", steps: ["(100 + 3)(100 − 3) = 100² − 3².", "10000 − 9 = 9991."], answer: "9991" }
    ],
    step5YourTurn: {
      q: "If x + 1/x = 5, find x² + 1/x².", opts: ["23", "25", "27", "10"], ans: 0,
      concept: "k² − 2",
      okWhy: "5² − 2 = 25 − 2 = 23.",
      wrongWhy: "Square 5 to get 25, then subtract 2 → 23.",
      simplerQ: { q: "Solve x + 4 = 10.", opts: ["4", "6", "14"], ans: 1, why: "10 − 4 = 6." }
    },
    step6Harder: {
      q: "If x − 1/x = 3, find x² + 1/x².", opts: ["7", "9", "11", "13"], ans: 2,
      concept: "k² + 2 for minus",
      okWhy: "3² + 2 = 9 + 2 = 11.",
      wrongWhy: "Because the given sign is MINUS, add 2 instead of subtracting: 9 + 2 = 11."
    },
    step7SscApp: "SSC CGL asks 2–4 Algebra questions in Tier-I and even more in Tier-II. x + 1/x is the #1 repeated pattern.",
    step8Remember: ["x + 1/x = k ⇒ x² + 1/x² = k² − 2, x³ + 1/x³ = k³ − 3k.", "x − 1/x = k ⇒ x² + 1/x² = k² + 2."],
    step9QuickTest: [
      { q: "a² − b² equals:", opts: ["(a−b)²", "(a+b)(a−b)", "a²+b²", "2ab"], ans: 1, exp: "Standard difference of squares identity." },
      { q: "If x + 1/x = 2, x² + 1/x² = ?", opts: ["0", "2", "4", "6"], ans: 1, exp: "2² − 2 = 2 (in fact x = 1!)." },
      { q: "Solve 3x = 21.", opts: ["6", "7", "8", "18"], ans: 1, exp: "21 ÷ 3 = 7." }
    ]
  },
  {
    id: "les-qa-trig", subject: "QA", title: "Trigonometry Basics — Right Triangles & Ratios",
    prereqs: ["les-qa-alg"], shortGoal: "Understand sin, cos, and tan in plain words using right triangles.",
    sessionMin: 15, nextLessonId: "les-qa-heights",
    nextReason: "Now use sin/cos/tan to find real-world heights and distances!",
    microUnits: [
      { id: "mu-tr-1", title: "1. P, B, H of a right triangle", doneDefault: false },
      { id: "mu-tr-2", title: "2. sin, cos, tan values (0°, 30°, 45°, 60°, 90°)", doneDefault: false },
      { id: "mu-tr-3", title: "3. Core identity sin²θ + cos²θ = 1", doneDefault: false }
    ],
    step1Idea: ["Trigonometry simply compares the lengths of two sides of a right-angled triangle (a triangle with one 90° corner)."],
    hindiNote: "त्रिकोणमिति समकोण त्रिभुज की दो भुजाओं के अनुपात को कहते हैं।",
    step2Everyday: ["A ladder leans against a wall forming a right triangle. Height of wall = Perpendicular (P), floor gap = Base (B), ladder length = Hypotenuse (H)."],
    step3HowItWorks: [
      "sin θ = P / H, cos θ = B / H, tan θ = P / B.",
      "Standard values: sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2.",
      "Identities: sin²θ + cos²θ = 1 | sec²θ − tan²θ = 1 | cosec²θ − cot²θ = 1."
    ],
    whyDetails: "By Pythagoras Theorem, P² + B² = H². Dividing by H² gives (P/H)² + (B/H)² = 1, which is sin²θ + cos²θ = 1.",
    extraExample: "Pythagorean triplets (3,4,5), (5,12,13), (8,15,17) let you find the 3rd side instantly.",
    shortcut: "If secθ + tanθ = k, then secθ − tanθ = 1/k.",
    commonMistake: "Confusing tan 30° (1/√3) with tan 60° (√3). Bigger angle = taller side = bigger tan!",
    step4WorkedExamples: [
      { title: "Example 1 (Basic ratio)", question: "In a 3-4-5 right triangle, P = 3, B = 4, H = 5. Find sin θ.", steps: ["sin θ = P / H = 3 / 5."], answer: "3/5" },
      { title: "Example 2 (Standard values)", question: "Find sin²30° + cos²30°.", steps: ["sin 30° = 1/2, cos 30° = √3/2.", "1/4 + 3/4 = 4/4 = 1."], answer: "1" },
      { title: "Example 3 (Conjugate)", question: "If secθ + tanθ = 4, find secθ − tanθ.", steps: ["Use sec²θ − tan²θ = 1.", "(sec+tan)(sec−tan) = 1 → sec−tan = 1/4."], answer: "1/4" }
    ],
    step5YourTurn: {
      q: "What is tan 45°?", opts: ["0", "1/2", "1", "√3"], ans: 2,
      concept: "Equal sides at 45°",
      okWhy: "At 45°, P = B, so tan 45° = P/B = 1.",
      wrongWhy: "At 45° the triangle is isosceles (P = B), so P ÷ B = 1.",
      simplerQ: { q: "In a right triangle, the longest side is called:", opts: ["Base", "Hypotenuse", "Height"], ans: 1, why: "Hypotenuse is opposite the 90° angle." }
    },
    step6Harder: {
      q: "If sin θ = 5/13, find cos θ (acute angle).", opts: ["5/12", "12/13", "8/13", "13/12"], ans: 1,
      concept: "5-12-13 triplet",
      okWhy: "P = 5, H = 13 → B = √(169−25) = 12 → cos θ = 12/13.",
      wrongWhy: "Use Pythagoras: B² = 13² − 5² = 169 − 25 = 144 → B = 12. So cos θ = B/H = 12/13."
    },
    step7SscApp: "2–3 direct questions in Tier-I and high weight in Tier-II Mathematical Abilities.",
    step8Remember: ["sin = P/H, cos = B/H, tan = P/B.", "sin²θ + cos²θ = 1.", "Learn 3-4-5, 5-12-13, 8-15-17 triplets."],
    step9QuickTest: [
      { q: "cos 60° equals:", opts: ["1/2", "1/√2", "√3/2", "1"], ans: 0, exp: "cos 60° = sin 30° = 1/2." },
      { q: "sin²θ + cos²θ = ?", opts: ["0", "1", "2", "tan θ"], ans: 1, exp: "Core trigonometric identity." },
      { q: "If secθ + tanθ = 5, secθ − tanθ = ?", opts: ["1/5", "4", "5", "25"], ans: 0, exp: "Reciprocal pair." }
    ]
  },
  {
    id: "les-qa-heights", subject: "QA", title: "Heights & Distances — Shadows & Towers",
    prereqs: ["les-qa-trig"], shortGoal: "Find heights of towers, trees, and ladders using 30°, 45°, and 60° ratios.",
    sessionMin: 10, nextLessonId: "les-qa-geo",
    nextReason: "Next, dive into Geometry — angles, triangles, and circles.",
    microUnits: [
      { id: "mu-hd-1", title: "1. Angle of elevation & depression", doneDefault: false },
      { id: "mu-hd-2", title: "2. 45° and 30°-60° side ratios", doneDefault: false }
    ],
    step1Idea: ["Look UP at the top of a tower → Angle of Elevation. Look DOWN from a balcony → Angle of Depression. Both equal each other by parallel lines!"],
    hindiNote: "ऊपर देखना = उन्नयन कोण (Elevation)। नीचे देखना = अवनमन कोण (Depression)।",
    step2Everyday: ["When the sun is at 45°, your shadow length equals your exact height!"],
    step3HowItWorks: ["45°–45°–90° triangle sides: 1 : 1 : √2.", "30°–60°–90° triangle sides: 1 (opp 30°) : √3 (opp 60°) : 2 (H)."],
    whyDetails: "Because tan 45° = 1, tan 30° = 1/√3, and tan 60° = √3.",
    extraExample: "Shadow = 10√3 m at 30° elevation → Tower height = 10 m.",
    shortcut: "Draw the right triangle first and label the known ratio unit.",
    commonMistake: "Putting √3 opposite 30° instead of 60°.",
    step4WorkedExamples: [
      { title: "Example 1 (45°)", question: "A pole casts a 15 m shadow at 45° elevation. Pole height?", steps: ["At 45°, Height = Shadow."], answer: "15 m" },
      { title: "Example 2 (60°)", question: "Distance from tower = 10 m, angle = 60°. Height?", steps: ["tan 60° = √3 = Height / 10.", "Height = 10√3 m."], answer: "10√3 m" },
      { title: "Example 3 (Ladder)", question: "A 20 m ladder leans at 30° with ground. Height reached?", steps: ["sin 30° = 1/2 = Height / 20.", "Height = 10 m."], answer: "10 m" }
    ],
    step5YourTurn: {
      q: "If shadow length equals tree height, what is the sun's angle of elevation?", opts: ["30°", "45°", "60°", "90°"], ans: 1,
      concept: "tan θ = 1",
      okWhy: "Height ÷ Shadow = 1 → tan 45° = 1.",
      wrongWhy: "Equal height and shadow means tan θ = 1, which is 45°.",
      simplerQ: { q: "Which angle makes a right triangle?", opts: ["45°", "60°", "90°"], ans: 2, why: "90° is a right angle." }
    },
    step6Harder: {
      q: "A kite flies at height 50 m with string making 30° with ground. String length?", opts: ["50 m", "50√3 m", "100 m", "25 m"], ans: 2,
      concept: "sin 30° = P/H",
      okWhy: "sin 30° = 1/2 = 50/String → String = 100 m.",
      wrongWhy: "In 30-60-90, hypotenuse = 2 × side opposite 30° = 2 × 50 = 100 m."
    },
    step7SscApp: "Almost always 1 quick visual question in Tier-I/II.",
    step8Remember: ["45° ⇒ P = B.", "30° ⇒ H = 2P.", "60° ⇒ P = B√3."],
    step9QuickTest: [
      { q: "Height 12 m at 45° → shadow?", opts: ["6 m", "12 m", "12√3 m", "24 m"], ans: 1, exp: "At 45°, shadow = height = 12 m." },
      { q: "Angle of elevation = Angle of ___.", opts: ["Reflection", "Depression", "Rotation", "None"], ans: 1, exp: "Alternate interior angles." },
      { q: "Side opposite 30° is 7 m. Hypotenuse?", opts: ["7 m", "7√3 m", "14 m", "21 m"], ans: 2, exp: "H = 2 × 7 = 14 m." }
    ]
  },
  {
    id: "les-qa-geo", subject: "QA", title: "Geometry — Lines, Triangles & Circles",
    prereqs: ["les-qa-heights"], shortGoal: "Master angle sums, triangle similarity, circle chords, and polygon angles.",
    sessionMin: 18, nextLessonId: "les-qa-mens",
    nextReason: "Next, turn flat shapes into Area & Volume with Mensuration.",
    microUnits: [
      { id: "mu-geo-1", title: "1. Angles in lines & triangles", doneDefault: false },
      { id: "mu-geo-2", title: "2. Similarity & triangle centres", doneDefault: false },
      { id: "mu-geo-3", title: "3. Circle angles & polygon formula", doneDefault: false }
    ],
    step1Idea: ["Geometry is the visual study of shapes: straight lines, angles, triangles, circles, and polygons."],
    hindiNote: "ज्यामिति में कोण (Angles), त्रिभुज (Triangles) और वृत्त (Circles) के नियम समझे जाते हैं।",
    step2Everyday: ["A pizza slice angle, the triangular roof of a house, and the round wheel of a bicycle all follow exact angle rules."],
    step3HowItWorks: [
      "Angles on a straight line = 180°. Around a point = 360°.",
      "Sum of angles inside ANY triangle = 180°.",
      "Sum of exterior angles of ANY convex polygon = 360°. Each exterior angle of regular n-gon = 360°/n.",
      "In a circle: angle at centre = 2 × angle at circumference on the same arc."
    ],
    whyDetails: "Walking once around any polygon turns you through one full circle = 360°.",
    extraExample: "Centroid divides every median in 2:1 ratio from the vertex.",
    shortcut: "Angle in a semicircle is always 90°.",
    commonMistake: "Thinking interior angle sum of every polygon is 360° — no, EXTERIOR angle sum is 360°.",
    step4WorkedExamples: [
      { title: "Example 1 (Triangle angle)", question: "Two angles of a triangle are 50° and 60°. Find the third.", steps: ["180° − (50° + 60°) = 180° − 110° = 70°."], answer: "70°" },
      { title: "Example 2 (Regular hexagon)", question: "Find each interior angle of a regular hexagon (n = 6).", steps: ["Exterior = 360°/6 = 60°.", "Interior = 180° − 60° = 120°."], answer: "120°" },
      { title: "Example 3 (Circle)", question: "Angle at centre is 100°. Angle at circumference on same arc?", steps: ["Circumference angle = 100° ÷ 2 = 50°."], answer: "50°" }
    ],
    step5YourTurn: {
      q: "Sum of all three angles of a triangle is:", opts: ["90°", "180°", "270°", "360°"], ans: 1,
      concept: "Triangle angle sum",
      okWhy: "Every triangle's angles always add to 180°.",
      wrongWhy: "180° for triangles, 360° for quadrilaterals.",
      simplerQ: { q: "Angles on a straight line add up to:", opts: ["90°", "180°", "360°"], ans: 1, why: "A straight angle is half a circle = 180°." }
    },
    step6Harder: {
      q: "Each exterior angle of a regular polygon is 45°. How many sides does it have?", opts: ["6", "7", "8", "9"], ans: 2,
      concept: "n = 360 / Exterior",
      okWhy: "360 ÷ 45 = 8 sides (octagon).",
      wrongWhy: "Divide 360° by the exterior angle: 360 ÷ 45 = 8."
    },
    step7SscApp: "Major Tier-I and Tier-II section (3–6 questions combining triangles and circles).",
    step8Remember: ["Triangle = 180°.", "Polygon exterior sum = 360°.", "Centre angle = 2 × circumference angle."],
    step9QuickTest: [
      { q: "Angle in a semicircle is:", opts: ["45°", "60°", "90°", "180°"], ans: 2, exp: "Half of 180° = 90°." },
      { q: "Each interior angle of a square is:", opts: ["60°", "90°", "120°", "180°"], ans: 1, exp: "360° ÷ 4 = 90°." },
      { q: "Centroid divides median in ratio:", opts: ["1:1", "2:1", "3:1", "3:2"], ans: 1, exp: "2:1 from the vertex." }
    ]
  },
  {
    id: "les-qa-mens", subject: "QA", title: "Mensuration 2D & 3D — Area & Volume",
    prereqs: ["les-qa-geo"], shortGoal: "Calculate area, perimeter, surface area, and volume cleanly.",
    sessionMin: 18, nextLessonId: "les-qa-di",
    nextReason: "Finish QA with Data Interpretation — reading charts and graphs fast.",
    microUnits: [
      { id: "mu-mn-1", title: "1. 2D area & perimeter", doneDefault: false },
      { id: "mu-mn-2", title: "2. 3D volume (cube, cylinder, cone, sphere)", doneDefault: false },
      { id: "mu-mn-3", title: "3. Melting & recasting rule", doneDefault: false }
    ],
    step1Idea: ["Perimeter is the fence around a shape. Area is the paint inside a flat shape. Volume is the water inside a 3D container."],
    hindiNote: "परिमाप = चारों तरफ का घेरा। क्षेत्रफल = अंदर की जगह। आयतन = 3D बर्तन की क्षमता।",
    step2Everyday: ["Tiles on a room floor = Area. Water inside a tank = Volume. Rope around a park = Perimeter."],
    step3HowItWorks: [
      "Rectangle: Area = l×b, Perimeter = 2(l+b).",
      "Circle (r=7): Circumference = 2πr = 44, Area = πr² = 154 (with π = 22/7).",
      "Cylinder Volume = πr²h. Cone Volume = (1/3)πr²h. Sphere Volume = (4/3)πr³.",
      "When melting one solid into another, VOLUME stays unchanged."
    ],
    whyDetails: "A cone fits exactly 3 times inside a cylinder of the same base and height — so its volume is 1/3 of the cylinder.",
    extraExample: "Solid hemisphere TSA = curved (2πr²) + flat base (πr²) = 3πr².",
    shortcut: "Check divisibility by 11 when π = 22/7 is used!",
    commonMistake: "Forgetting the flat circular base of a solid hemisphere (using 2πr² instead of 3πr²).",
    step4WorkedExamples: [
      { title: "Example 1 (Circle)", question: "Find area of circle of radius 7 cm.", steps: ["πr² = (22/7) × 7 × 7.", "Cancel one 7 → 22 × 7 = 154 cm²."], answer: "154 cm²" },
      { title: "Example 2 (Hemisphere TSA)", question: "Solid hemisphere of radius 7 cm. Find TSA.", steps: ["TSA = 3πr² = 3 × 154 = 462 cm²."], answer: "462 cm²" },
      { title: "Example 3 (Cube)", question: "Volume of cube of side 5 cm?", steps: ["V = a³ = 5 × 5 × 5 = 125 cm³."], answer: "125 cm³" }
    ],
    step5YourTurn: {
      q: "Area of a rectangle 8 m long and 5 m wide?", opts: ["13 m²", "26 m²", "40 m²", "80 m²"], ans: 2,
      concept: "Area = l × b",
      okWhy: "8 × 5 = 40 m².",
      wrongWhy: "Multiply length × breadth: 8 × 5 = 40 m² (26 m is perimeter).",
      simplerQ: { q: "Perimeter of a square of side 4 cm?", opts: ["8 cm", "12 cm", "16 cm"], ans: 2, why: "4 + 4 + 4 + 4 = 16 cm." }
    },
    step6Harder: {
      q: "A cylinder and cone have equal radius and height. Ratio of their volumes?", opts: ["1:3", "3:1", "2:1", "1:2"], ans: 1,
      concept: "Cone = 1/3 Cylinder",
      okWhy: "πr²h : (1/3)πr²h = 3 : 1.",
      wrongWhy: "Cylinder holds 3× as much as a cone of same base & height → 3 : 1."
    },
    step7SscApp: "2–4 questions in Tier-I and major scoring section in Tier-II.",
    step8Remember: ["r=7 ⇒ C=44, Area=154.", "Melting preserves Volume.", "Solid hemisphere TSA = 3πr²."],
    step9QuickTest: [
      { q: "Volume of cube of side 4 cm?", opts: ["16", "32", "48", "64"], ans: 3, exp: "4³ = 64 cm³." },
      { q: "Circumference of circle with r=7 cm?", opts: ["22", "44", "154", "308"], ans: 1, exp: "2 × (22/7) × 7 = 44 cm." },
      { q: "Cone volume is ___ of cylinder volume.", opts: ["1/2", "1/3", "2/3", "1/4"], ans: 1, exp: "(1/3)πr²h." }
    ]
  },
  {
    id: "les-qa-di", subject: "QA", title: "Data Interpretation & Graphs",
    prereqs: ["les-qa-pct"], shortGoal: "Read tables, bar graphs, histograms, and pie charts accurately and quickly.",
    sessionMin: 12, nextLessonId: "les-re-series",
    nextReason: "You have completed the Quantitative Aptitude core path! Move on to Reasoning.",
    microUnits: [
      { id: "mu-di-1", title: "1. Pie chart % ↔ degrees", doneDefault: false },
      { id: "mu-di-2", title: "2. Bar graphs & percentage change", doneDefault: false }
    ],
    step1Idea: ["Data Interpretation (DI) just asks everyday Percentage, Ratio, and Average questions using numbers from a chart or table."],
    hindiNote: "DI का मतलब है टेबल, बार ग्राफ या पाई चार्ट पढ़कर प्रतिशत, अनुपात और औसत निकालना।",
    step2Everyday: ["A monthly family budget pie chart shows 25% on Rent. Since a full circle is 360°, 25% of 360° = 90°."],
    step3HowItWorks: ["Pie chart: 100% = 360° → 1% = 3.6°.", "Percent change = ((New − Old) ÷ Old) × 100.", "Histogram bars touch (continuous ranges); Bar graph bars have gaps."],
    whyDetails: "A full circle has 360 degrees representing 100% of the data.",
    extraExample: "54° in a pie chart = 54 ÷ 3.6 = 15%.",
    shortcut: "10% = 36°, 20% = 72°, 25% = 90°, 50% = 180°.",
    commonMistake: "Dividing by the New value instead of the Old/Initial value for % increase/decrease.",
    step4WorkedExamples: [
      { title: "Example 1 (% to degrees)", question: "Convert 15% into pie chart degrees.", steps: ["15 × 3.6 = 54°."], answer: "54°" },
      { title: "Example 2 (Degrees to %)", question: "72° is what percent of a pie chart?", steps: ["72 ÷ 3.6 = 20%."], answer: "20%" },
      { title: "Example 3 (% growth)", question: "Sales went from 200 to 250. % growth?", steps: ["Increase = 50.", "(50 ÷ 200) × 100 = 25%."], answer: "25%" }
    ],
    step5YourTurn: {
      q: "What central angle represents 25% in a pie chart?", opts: ["45°", "72°", "90°", "108°"], ans: 2,
      concept: "1% = 3.6°",
      okWhy: "25 × 3.6° = 90° (a quarter circle).",
      wrongWhy: "Quarter of 360° = 360 ÷ 4 = 90°.",
      simplerQ: { q: "Half (50%) of a pie chart is how many degrees?", opts: ["90°", "180°", "360°"], ans: 1, why: "Half of 360° = 180°." }
    },
    step6Harder: {
      q: "In a pie chart of total ₹20,000, Education is 18°. How much is spent on Education?", opts: ["₹500", "₹1,000", "₹1,800", "₹2,000"], ans: 1,
      concept: "Degrees → % → Value",
      okWhy: "18° ÷ 3.6° = 5%. 5% of ₹20,000 = ₹1,000.",
      wrongWhy: "18/360 = 1/20. 20,000 ÷ 20 = ₹1,000."
    },
    step7SscApp: "3–5 high-accuracy questions in every Tier-I and Tier-II exam.",
    step8Remember: ["1% = 3.6°.", "Always divide % change by the starting value."],
    step9QuickTest: [
      { q: "10% in a pie chart equals:", opts: ["10°", "36°", "45°", "90°"], ans: 1, exp: "10 × 3.6° = 36°." },
      { q: "108° equals what %?", opts: ["20%", "25%", "30%", "36%"], ans: 2, exp: "108 ÷ 3.6 = 30%." },
      { q: "Increase from 40 to 60 is:", opts: ["20%", "33%", "50%", "60%"], ans: 2, exp: "(20/40) × 100 = 50%." }
    ]
  }
);
