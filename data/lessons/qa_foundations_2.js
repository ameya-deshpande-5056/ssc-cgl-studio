/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — QA Phase-1 Foundations Part 2 (Lessons 6–13)
   Plain-English 10-Step Lessons · 3 Worked Examples each · Prerequisites enforced
   ========================================================================== */
window.SSC_LESSONS = window.SSC_LESSONS || [];
window.SSC_LESSONS.push(
  /* ---------- 6. PROFIT, LOSS AND DISCOUNT ---------- */
  {
    id: "les-qa-pl",
    subject: "QA",
    title: "Profit, Loss & Discount — Shopkeeper Maths",
    prereqs: ["les-qa-pct"],
    shortGoal: "Understand buying price, selling price, tag price, profit %, loss %, and discount % using everyday shopping.",
    sessionMin: 15,
    nextLessonId: "les-qa-si",
    nextReason: "You now understand shopping maths! Next, learn Simple Interest — how money grows when saved or borrowed.",
    microUnits: [
      { id: "mu-pl-1", title: "1. CP, SP, and MP in plain words", doneDefault: false },
      { id: "mu-pl-2", title: "2. Profit % and Loss %", doneDefault: false },
      { id: "mu-pl-3", title: "3. Discount % on Marked Price", doneDefault: false }
    ],
    step1Idea: [
      "Cost Price (CP) is the money a shopkeeper pays to buy an item.",
      "Selling Price (SP) is the money the customer finally pays.",
      "Marked Price (MP) is the tag price written on the box BEFORE any discount.",
      "If SP > CP, the shopkeeper makes a Profit. If SP < CP, it is a Loss."
    ],
    hindiNote: "CP = खरीद मूल्य, SP = बिक्री मूल्य, MP = लिखा हुआ दाम। SP ज़्यादा हो तो लाभ (Profit), कम हो तो हानि (Loss)।",
    step2Everyday: [
      "A shopkeeper buys a notebook for ₹40 (CP) and sells it for ₹50 (SP). Profit = 50 − 40 = ₹10.",
      "If the box says ₹100 (MP) and there is a 20% off sale, the discount is ₹20 and you pay ₹80 (SP)."
    ],
    step3HowItWorks: [
      "Profit = SP − CP.  Profit% = (Profit ÷ CP) × 100.",
      "Loss = CP − SP.  Loss% = (Loss ÷ CP) × 100.",
      "Discount = MP − SP.  Discount% = (Discount ÷ MP) × 100.",
      "Remember the two bases: Profit/Loss is ALWAYS counted on CP. Discount is ALWAYS counted on MP."
    ],
    whyDetails: "CP is what the shopkeeper actually invested from their pocket, so profit/loss is measured against CP. Discounts are printed on the price tag, so discount is measured against MP.",
    extraExample: "If CP = ₹200 and Profit = 15%, then Profit = (15/100) × 200 = ₹30. So SP = 200 + 30 = ₹230.",
    shortcut: "Direct link when both Discount D% and Profit P% are given:\nCP / MP = (100 − D) / (100 + P).",
    commonMistake: "Calculating Profit% on SP instead of CP, or adding two discounts directly (20% + 10% = 28% off, NOT 30% off!).",
    step4WorkedExamples: [
      {
        title: "Example 1 (Basic Profit %)",
        question: "A pen is bought for ₹40 and sold for ₹50. Find Profit%.",
        steps: ["Profit = SP − CP = 50 − 40 = ₹10.", "Profit% = (Profit ÷ CP) × 100 = (10 ÷ 40) × 100.", "10 ÷ 40 = 1/4. 1/4 × 100 = 25%."],
        answer: "25% profit"
      },
      {
        title: "Example 2 (Discount on Marked Price)",
        question: "A shirt has MP = ₹800 and 15% discount. Find SP.",
        steps: ["Find 15% of 800: 10% of 800 = 80, 5% of 800 = 40.", "Total discount = 80 + 40 = ₹120.", "SP = MP − Discount = 800 − 120 = ₹680."],
        answer: "₹680"
      },
      {
        title: "Example 3 (SSC CP : MP Ratio)",
        question: "A trader gives 10% discount and still earns 20% profit. Find CP : MP.",
        steps: ["Use CP / MP = (100 − D) / (100 + P).", "CP / MP = (100 − 10) / (100 + 20) = 90 / 120.", "Divide both by 30 → 3 : 4."],
        answer: "3 : 4"
      }
    ],
    step5YourTurn: {
      q: "A book is bought for ₹200 and sold for ₹240. What is the profit %?",
      opts: ["15%", "20%", "25%", "40%"],
      ans: 1,
      concept: "Profit% = (Profit ÷ CP) × 100",
      okWhy: "Profit = 240 − 200 = ₹40. (40 ÷ 200) × 100 = 20%.",
      wrongWhy: "Subtract CP from SP: 240 − 200 = 40. Divide by CP (200): 40/200 = 20%.",
      simplerQ: { q: "Easy check: Buy for ₹100, sell for ₹120. Profit in rupees?", opts: ["₹10", "₹20", "₹30"], ans: 1, why: "120 − 100 = ₹20 profit." }
    },
    step6Harder: {
      q: "Two successive discounts of 20% and 10% are equal to one single discount of:",
      opts: ["30%", "28%", "26%", "25%"],
      ans: 1,
      concept: "Successive discounts",
      okWhy: "Start at ₹100. After 20% off → ₹80. Then 10% off ₹80 is ₹8 → ₹72. Total off = 100 − 72 = 28%.",
      wrongWhy: "Never add 20 + 10 directly. Take 20% off ₹100 → ₹80. Then 10% off ₹80 (= ₹8) → ₹72. So single discount = 28%."
    },
    step7SscApp: "SSC CGL frequently tests CP:MP ratios, successive discounts, and dishonest shopkeepers using smaller weights (e.g., 800g instead of 1000g).",
    step8Remember: [
      "Profit/Loss % is always calculated on CP.",
      "Discount % is always calculated on MP.",
      "Successive discounts: d₁ + d₂ − (d₁×d₂)/100.",
      "CP / MP = (100 − D) / (100 + P)."
    ],
    step9QuickTest: [
      { q: "CP = ₹500, Loss = 10%. Find SP.", opts: ["₹450", "₹460", "₹490", "₹550"], ans: 0, exp: "10% of 500 = 50. SP = 500 − 50 = ₹450." },
      { q: "MP = ₹1,000, Discount = 25%. Find SP.", opts: ["₹700", "₹750", "₹800", "₹975"], ans: 1, exp: "25% of 1000 = 250. SP = 1000 − 250 = ₹750." },
      { q: "Buy for ₹80, sell for ₹100. Profit %?", opts: ["20%", "25%", "30%", "15%"], ans: 1, exp: "Profit = 20. (20/80) × 100 = 25%." }
    ]
  },

  /* ---------- 7. SIMPLE INTEREST ---------- */
  {
    id: "les-qa-si",
    subject: "QA",
    title: "Simple Interest — Steady Yearly Growth",
    prereqs: ["les-qa-pct"],
    shortGoal: "Learn how banks pay flat yearly interest on your starting deposit.",
    sessionMin: 12,
    nextLessonId: "les-qa-ci",
    nextReason: "Simple Interest is locked in! Now compare it with Compound Interest, where interest earns extra interest.",
    microUnits: [
      { id: "mu-si-1", title: "1. P, R, T, and Amount explained", doneDefault: false },
      { id: "mu-si-2", title: "2. The SI formula", doneDefault: false },
      { id: "mu-si-3", title: "3. Finding Time or Rate", doneDefault: false }
    ],
    step1Idea: [
      "Principal (P) is the starting money you deposit or borrow.",
      "Rate (R%) is the extra percent charged every year.",
      "Time (T) is how many years you keep the money.",
      "In Simple Interest (SI), you earn the EXACT SAME amount of interest every single year."
    ],
    hindiNote: "साधारण ब्याज (Simple Interest) में हर साल मूल राशि (Principal) पर एक समान ब्याज मिलता है। SI = (P × R × T) ÷ 100।",
    step2Everyday: [
      "You deposit ₹1,000 in a scheme paying 10% Simple Interest per year.",
      "Year 1 interest = ₹100. Year 2 interest = ₹100. Year 3 interest = ₹100.",
      "After 3 years, total interest = ₹300, so your total Amount = 1,000 + 300 = ₹1,300."
    ],
    step3HowItWorks: [
      "SI = (P × R × T) ÷ 100.",
      "Amount (A) = Principal + SI.",
      "Quick trick: Total interest % = R × T. (10% for 3 years = 30% of P!)"
    ],
    whyDetails: "Because SI always uses the original Principal P, the yearly interest never changes — you just multiply 1 year's interest by T years.",
    extraExample: "If T is given in months, divide by 12 to convert into years (6 months = 6/12 = 0.5 years).",
    shortcut: "If money doubles in T years under SI, interest = 100% of P. So R × T = 100 → R = 100 / T.",
    commonMistake: "Forgetting to convert months to years (e.g., plugging 6 instead of 6/12 = 0.5), or confusing Amount with Interest.",
    step4WorkedExamples: [
      {
        title: "Example 1 (Basic SI & Amount)",
        question: "Find SI and Amount on ₹2,000 at 5% p.a. for 3 years.",
        steps: ["Total SI% = R × T = 5 × 3 = 15%.", "SI = 15% of 2000 = (15/100) × 2000 = ₹300.", "Amount = P + SI = 2000 + 300 = ₹2,300."],
        answer: "SI = ₹300, Amount = ₹2,300"
      },
      {
        title: "Example 2 (Time in Months)",
        question: "Find SI on ₹4,000 at 12% p.a. for 6 months.",
        steps: ["Convert 6 months to years: 6 ÷ 12 = 0.5 year.", "SI = (4000 × 12 × 0.5) ÷ 100.", "40 × 6 = ₹240."],
        answer: "₹240"
      },
      {
        title: "Example 3 (Money Doubles)",
        question: "At what SI rate does a sum double in 10 years?",
        steps: ["Doubling means interest earned equals Principal (100% of P).", "Use R × T = 100.", "R × 10 = 100 → R = 10% p.a."],
        answer: "10% per annum"
      }
    ],
    step5YourTurn: {
      q: "Find Simple Interest on ₹1,000 at 8% p.a. for 2 years.",
      opts: ["₹80", "₹120", "₹160", "₹200"],
      ans: 2,
      concept: "SI = (P × R × T) ÷ 100",
      okWhy: "Total SI% = 8 × 2 = 16%. 16% of ₹1,000 = ₹160.",
      wrongWhy: "1 year interest = 8% of 1000 = ₹80. For 2 years: 80 × 2 = ₹160.",
      simplerQ: { q: "Easy check: What is 10% of ₹500 for 1 year?", opts: ["₹25", "₹50", "₹100"], ans: 1, why: "10% of 500 = ₹50." }
    },
    step6Harder: {
      q: "In how many years will ₹500 earn ₹150 as Simple Interest at 10% p.a.?",
      opts: ["2 years", "3 years", "4 years", "5 years"],
      ans: 1,
      concept: "T = (SI × 100) ÷ (P × R)",
      okWhy: "1 year interest = 10% of 500 = ₹50. To earn ₹150 takes 150 ÷ 50 = 3 years.",
      wrongWhy: "First find 1 year's interest: 10% of 500 = ₹50. Divide ₹150 by ₹50 = 3 years."
    },
    step7SscApp: "SSC CGL loves 'a sum becomes 3 times in T years' questions: 3 times means interest is 2P (200% of P), so R × T = 200.",
    step8Remember: [
      "SI = (P × R × T) ÷ 100.",
      "Amount = Principal + SI.",
      "Convert months to years by dividing by 12.",
      "Doubling = 100% interest (R × T = 100)."
    ],
    step9QuickTest: [
      { q: "SI on ₹3,000 at 10% p.a. for 4 years:", opts: ["₹900", "₹1,200", "₹1,500", "₹4,200"], ans: 1, exp: "(3000 × 10 × 4) ÷ 100 = ₹1,200." },
      { q: "Amount after 2 yrs on ₹1,000 at 5% SI:", opts: ["₹100", "₹1,050", "₹1,100", "₹1,102.50"], ans: 2, exp: "SI = 100, Amount = 1000 + 100 = ₹1,100." },
      { q: "Rate at which a sum doubles in 8 years (SI):", opts: ["10%", "12%", "12.5%", "15%"], ans: 2, exp: "R = 100 ÷ 8 = 12.5%." }
    ]
  },

  /* ---------- 8. COMPOUND INTEREST ---------- */
  {
    id: "les-qa-ci",
    subject: "QA",
    title: "Compound Interest — Interest on Interest",
    prereqs: ["les-qa-si"],
    shortGoal: "Understand how interest stacks on top of previous interest, and find CI − SI difference fast.",
    sessionMin: 15,
    nextLessonId: "les-qa-tw",
    nextReason: "Great! Now switch gears to Time & Work — one of the most scoring arithmetic topics.",
    microUnits: [
      { id: "mu-ci-1", title: "1. SI vs CI side by side", doneDefault: false },
      { id: "mu-ci-2", title: "2. Year-by-year growth", doneDefault: false },
      { id: "mu-ci-3", title: "3. The 2-year CI − SI difference", doneDefault: false }
    ],
    step1Idea: [
      "In Compound Interest (CI), each year's interest is added back to your balance.",
      "Next year, you earn interest on the original money PLUS the previous interest.",
      "In Year 1, SI and CI are always equal. From Year 2 onward, CI is bigger!"
    ],
    hindiNote: "चक्रवृद्धि ब्याज (Compound Interest) में 'ब्याज पर भी ब्याज' मिलता है। पहले साल SI और CI हमेशा बराबर होते हैं।",
    step2Everyday: [
      "Start with ₹1,000 at 10% CI.",
      "Year 1: 10% of 1,000 = ₹100. New balance = ₹1,100.",
      "Year 2: 10% of 1,100 = ₹110 (extra ₹10 earned on Year 1's interest!). New balance = ₹1,210."
    ],
    step3HowItWorks: [
      "Amount A = P × (1 + R/100)ᵀ.",
      "Compound Interest CI = A − P.",
      "2-year effective rate trick: 2R + (R² ÷ 100)%. (For 10%: 20 + 1 = 21%!)",
      "2-year gap between CI and SI: D = P × (R/100)²."
    ],
    whyDetails: "In Year 2, the extra money CI earns over SI is literally R% of Year 1's interest: R% of (P × R%) = P × (R/100)².",
    extraExample: "At 10% CI: 2 yrs = 21%, 3 yrs = 33.1%. So ₹10,000 at 10% CI for 3 yrs earns ₹3,310.",
    shortcut: "Half-yearly compounding: halve the rate (R ÷ 2) and double the time (2T).",
    commonMistake: "Thinking Amount is the same as Compound Interest. Always subtract P from A to get CI!",
    step4WorkedExamples: [
      {
        title: "Example 1 (Year-by-Year Method)",
        question: "Find CI on ₹2,000 at 10% p.a. for 2 years.",
        steps: ["Year 1 interest: 10% of 2,000 = ₹200. Balance = ₹2,200.", "Year 2 interest: 10% of 2,200 = ₹220.", "Total CI = 200 + 220 = ₹420."],
        answer: "₹420"
      },
      {
        title: "Example 2 (CI − SI Difference for 2 Years)",
        question: "Find CI − SI on ₹8,000 at 5% p.a. for 2 years.",
        steps: ["Use D = P × (R/100)².", "5/100 = 1/20. Square it: 1/400.", "D = 8,000 ÷ 400 = ₹20."],
        answer: "₹20"
      },
      {
        title: "Example 3 (Half-Yearly Compounding)",
        question: "Find Amount on ₹1,000 at 20% p.a. compounded half-yearly for 1 year.",
        steps: ["Half-yearly → Rate = 20 ÷ 2 = 10% per half-year.", "Time = 1 × 2 = 2 half-years.", "Balance: 1,000 → 1,100 → 1,210."],
        answer: "₹1,210"
      }
    ],
    step5YourTurn: {
      q: "Find Compound Interest on ₹1,000 at 10% p.a. for 2 years.",
      opts: ["₹200", "₹210", "₹220", "₹1,210"],
      ans: 1,
      concept: "Interest on interest",
      okWhy: "Year 1 = ₹100. Balance = ₹1,100. Year 2 = 10% of ₹1,100 = ₹110. Total CI = 100 + 110 = ₹210.",
      wrongWhy: "₹1,210 is the Amount (Principal + CI). Subtract ₹1,000 → CI = ₹210.",
      simplerQ: { q: "Easy check: In Year 1, if SI is ₹100, what is CI?", opts: ["₹90", "₹100", "₹110"], ans: 1, why: "In Year 1, SI and CI are always equal (₹100)." }
    },
    step6Harder: {
      q: "Find CI − SI on ₹10,000 at 10% p.a. for 2 years.",
      opts: ["₹10", "₹100", "₹1,000", "₹210"],
      ans: 1,
      concept: "D = P(R/100)²",
      okWhy: "10% of 10,000 = 1,000 (Year 1). Extra interest on 1,000 in Year 2 = 10% of 1,000 = ₹100.",
      wrongWhy: "D = 10,000 × (10/100)² = 10,000 × 0.01 = ₹100."
    },
    step7SscApp: "SSC CGL tests 2-year/3-year CI−SI differences and half-yearly compounding very frequently.",
    step8Remember: [
      "CI = Year 1 interest + Year 2 interest (on new balance).",
      "Year 1 SI and CI are always equal.",
      "2-year CI − SI = P × (R/100)².",
      "Half-yearly: halve R, double T."
    ],
    step9QuickTest: [
      { q: "10% CI effective rate for 2 years:", opts: ["20%", "21%", "22%", "25%"], ans: 1, exp: "10 + 10 + (10×10)/100 = 21%." },
      { q: "₹1,000 at 10% CI for 1 year gives Amount:", opts: ["₹100", "₹1,010", "₹1,100", "₹1,210"], ans: 2, exp: "1,000 + 100 = ₹1,100." },
      { q: "CI − SI on ₹4,000 at 5% for 2 years:", opts: ["₹5", "₹10", "₹20", "₹40"], ans: 1, exp: "4,000 × (1/400) = ₹10." }
    ]
  },

  /* ---------- 9. TIME AND WORK ---------- */
  {
    id: "les-qa-tw",
    subject: "QA",
    title: "Time & Work — The LCM Unit Method",
    prereqs: ["les-qa-frac"],
    shortGoal: "Solve combined work problems cleanly by turning jobs into simple daily units.",
    sessionMin: 15,
    nextLessonId: "les-qa-pipes",
    nextReason: "Time & Work unlocked! Pipes & Cisterns uses the exact same LCM method — just with empty-pipe subtraction.",
    microUnits: [
      { id: "mu-tw-1", title: "1. Work = Efficiency × Time", doneDefault: false },
      { id: "mu-tw-2", title: "2. Picking Total Work using LCM", doneDefault: false },
      { id: "mu-tw-3", title: "3. Adding efficiencies together", doneDefault: false }
    ],
    step1Idea: [
      "More workers finish a job in LESS time.",
      "Instead of messy fractions like 1/10 + 1/15, pretend the whole job is a clean number of bricks (the LCM of the days).",
      "Efficiency simply means how many bricks a person lays in 1 day."
    ],
    hindiNote: "फ्रैक्शन (1/10 + 1/15) से बचें! कुल काम को दिनों का LCM मान लें। फिर हर दिन के काम (units/day) को जोड़ना बहुत आसान है।",
    step2Everyday: [
      "A paints a wall in 10 days; B paints the same wall in 15 days.",
      "Pretend the wall has 30 bricks (LCM of 10 and 15).",
      "A lays 30 ÷ 10 = 3 bricks/day. B lays 30 ÷ 15 = 2 bricks/day.",
      "Together they lay 3 + 2 = 5 bricks/day → 30 ÷ 5 = 6 days!"
    ],
    step3HowItWorks: [
      "Step A: Find the LCM (smallest common multiple) of the days given. Call it Total Work.",
      "Step B: Find each person's daily speed: Total Work ÷ Their Days.",
      "Step C: Add daily speeds together for combined work.",
      "Step D: Combined Time = Total Work ÷ Combined Speed."
    ],
    whyDetails: "Using LCM removes all fractions completely, turning hard fraction addition into simple whole-number division.",
    extraExample: "A = 12 days, B = 18 days. LCM = 36 units. A = 3/day, B = 2/day. Together = 5/day → 36 ÷ 5 = 7.2 days.",
    shortcut: "For just 2 people (a days & b days): Together = (a × b) ÷ (a + b).",
    commonMistake: "Taking the average of days! If A=10 days and B=15 days, together is 6 days — ALWAYS less than the faster person's time (10 days).",
    step4WorkedExamples: [
      {
        title: "Example 1 (Two Workers Together)",
        question: "A finishes in 6 days, B in 12 days. Together?",
        steps: ["LCM(6, 12) = 12 units.", "A = 12 ÷ 6 = 2/day. B = 12 ÷ 12 = 1/day.", "Combined = 3/day → Time = 12 ÷ 3 = 4 days."],
        answer: "4 days"
      },
      {
        title: "Example 2 (Finding B Alone)",
        question: "A and B together finish in 6 days. A alone takes 10 days. Find B alone.",
        steps: ["LCM(6, 10) = 30 units.", "A + B = 30 ÷ 6 = 5/day. A = 30 ÷ 10 = 3/day.", "B = 5 − 3 = 2/day → B alone = 30 ÷ 2 = 15 days."],
        answer: "15 days"
      },
      {
        title: "Example 3 (Workers × Days)",
        question: "6 men finish a job in 10 days. How many days will 15 men take?",
        steps: ["Total man-days = 6 × 10 = 60 man-days.", "Time for 15 men = 60 ÷ 15 = 4 days."],
        answer: "4 days"
      }
    ],
    step5YourTurn: {
      q: "A finishes a job in 10 days, B in 10 days. Together, how long will they take?",
      opts: ["5 days", "10 days", "20 days", "15 days"],
      ans: 0,
      concept: "Combined speed doubles",
      okWhy: "Total = 10 units. A=1/day, B=1/day. Combined=2/day → 10 ÷ 2 = 5 days.",
      wrongWhy: "With two equal workers, the job finishes in HALF the time: 10 ÷ 2 = 5 days.",
      simplerQ: { q: "Easy check: If 1 person takes 4 hours, 2 identical people take:", opts: ["2 hours", "4 hours", "8 hours"], ans: 0, why: "Double the workers = half the time (2 hours)." }
    },
    step6Harder: {
      q: "A takes 12 days, B takes 24 days. Together they finish in:",
      opts: ["6 days", "8 days", "12 days", "18 days"],
      ans: 1,
      concept: "LCM unit method",
      okWhy: "LCM(12, 24) = 24. A=2/day, B=1/day. Combined=3/day → 24 ÷ 3 = 8 days.",
      wrongWhy: "LCM = 24 units. A=2/day, B=1/day. 24 ÷ (2+1) = 8 days."
    },
    step7SscApp: "Almost every SSC CGL Tier-I & Tier-II paper has 1–2 Time & Work questions (combined, leaving early, or alternate days).",
    step8Remember: [
      "Always take LCM as Total Work.",
      "Speed = Total Work ÷ Days.",
      "Combined Time is ALWAYS less than the fastest worker alone.",
      "M₁ × D₁ = M₂ × D₂ for equal work."
    ],
    step9QuickTest: [
      { q: "A = 15 days, B = 30 days. Together?", opts: ["10 days", "12 days", "15 days", "20 days"], ans: 0, exp: "LCM=30. A=2, B=1 → 30 ÷ 3 = 10 days." },
      { q: "5 workers take 12 days. 10 workers take:", opts: ["4 days", "6 days", "8 days", "24 days"], ans: 1, exp: "60 ÷ 10 = 6 days." },
      { q: "A+B = 4 days, A = 12 days. B alone:", opts: ["5 days", "6 days", "8 days", "16 days"], ans: 1, exp: "LCM=12. A+B=3, A=1 → B=2 → 12÷2 = 6 days." }
    ]
  },

  /* ---------- 10. PIPES AND CISTERNS ---------- */
  {
    id: "les-qa-pipes",
    subject: "QA",
    title: "Pipes & Cisterns — Filling and Draining",
    prereqs: ["les-qa-tw"],
    shortGoal: "Apply the exact Time & Work LCM trick to water tanks, with leaks acting as negative speed.",
    sessionMin: 12,
    nextLessonId: "les-qa-tsd",
    nextReason: "You mastered Work & Pipes! Next, learn Time, Speed & Distance — moving from stationary tanks to moving journeys.",
    microUnits: [
      { id: "mu-pi-1", title: "1. Inlet (+) vs Outlet (−)", doneDefault: false },
      { id: "mu-pi-2", title: "2. Net fill rate per hour", doneDefault: false }
    ],
    step1Idea: [
      "A Cistern is just another word for a water tank.",
      "An inlet pipe fills the tank (+ units per hour).",
      "An outlet pipe or leak empties the tank (− units per hour)."
    ],
    hindiNote: "भरने वाला पाइप = (+) स्पीड, खाली करने वाला पाइप/लीक = (−) स्पीड। बाकी पूरा तरीका Time & Work जैसा ही है।",
    step2Everyday: [
      "If a tap pours 5 buckets/hour into a tank and a leak drains 2 buckets/hour, the tank fills at 5 − 2 = 3 buckets/hour."
    ],
    step3HowItWorks: [
      "Step A: Take LCM of all pipe times as Tank Capacity (litres/units).",
      "Step B: Filling pipes are POSITIVE (+); emptying pipes are NEGATIVE (−).",
      "Step C: Add all rates to get Net Rate. (Guard check: if Net Rate = 0, the tank never changes; if negative, it empties!)",
      "Step D: Time = Capacity ÷ Net Rate."
    ],
    whyDetails: "Filling adds water and draining removes water, so their effects simply cancel out partially when both taps run together.",
    extraExample: "Inlet fills in 10h, Outlet empties in 20h. LCM = 20. Inlet = +2/h, Outlet = −1/h. Net = +1/h → 20 hours to fill.",
    shortcut: "If Inlet fills in a hrs and Leak empties in b hrs (b > a): Fill time = (a × b) ÷ (b − a).",
    commonMistake: "Adding the outlet pipe's rate instead of subtracting it!",
    step4WorkedExamples: [
      {
        title: "Example 1 (One Inlet + One Outlet)",
        question: "Pipe A fills in 6 hrs, Pipe B empties in 12 hrs. Both open together?",
        steps: ["Capacity = LCM(6, 12) = 12 units.", "A = +2/h, B = −1/h.", "Net = 2 − 1 = +1/h → Time = 12 ÷ 1 = 12 hrs."],
        answer: "12 hours"
      },
      {
        title: "Example 2 (Two Inlets + One Leak)",
        question: "A fills in 10h, B fills in 15h, C empties in 30h. Together?",
        steps: ["Capacity = LCM(10, 15, 30) = 30 units.", "A = +3/h, B = +2/h, C = −1/h.", "Net = 3 + 2 − 1 = +4/h → Time = 30 ÷ 4 = 7.5 hrs."],
        answer: "7.5 hours"
      },
      {
        title: "Example 3 (Tank Drains Faster)",
        question: "A full tank can be filled in 10h by A and emptied in 5h by B. If both open on a full tank?",
        steps: ["Capacity = 10 units. A = +1/h, B = −2/h.", "Net = 1 − 2 = −1/h (emptying!).", "Time to empty = 10 ÷ 1 = 10 hours."],
        answer: "Empties in 10 hours"
      }
    ],
    step5YourTurn: {
      q: "Pipe A fills a tank in 4 hrs. Pipe B empties it in 8 hrs. Both open together on an empty tank — time to fill?",
      opts: ["2 hrs", "6 hrs", "8 hrs", "12 hrs"],
      ans: 2,
      concept: "Subtract emptying rate",
      okWhy: "Capacity = 8. A = +2/h, B = −1/h. Net = +1/h → 8 ÷ 1 = 8 hrs.",
      wrongWhy: "Remember B subtracts! Capacity=8, A=+2, B=−1 → Net=+1/h → 8 hours.",
      simplerQ: { q: "Easy check: +4 buckets/h in, −1 bucket/h out. Net per hour?", opts: ["+3", "+5", "−3"], ans: 0, why: "4 − 1 = +3 buckets/h." }
    },
    step6Harder: {
      q: "A fills in 12h, B fills in 12h, C empties in 24h. Time to fill together?",
      opts: ["4 hrs", "6 hrs", "8 hrs", "12 hrs"],
      ans: 2,
      concept: "Multiple inlets with leak",
      okWhy: "LCM=24. A=+2, B=+2, C=−1. Net=+3/h → 24 ÷ 3 = 8 hrs.",
      wrongWhy: "LCM=24. Net = 2 + 2 − 1 = 3/h. 24 ÷ 3 = 8 hours."
    },
    step7SscApp: "Pipes & Cisterns is essentially Time & Work with minus signs. Mastering one automatically solves the other.",
    step8Remember: [
      "Inlet = positive (+), Outlet/Leak = negative (−).",
      "Always take LCM as Tank Capacity.",
      "Net Rate = 0 means tank level stays unchanged (never divide by 0!)."
    ],
    step9QuickTest: [
      { q: "Tap A fills in 5h, leak empties in 10h. Together?", opts: ["5h", "8h", "10h", "15h"], ans: 2, exp: "LCM=10. +2−1 = +1/h → 10h." },
      { q: "Two inlets fill in 6h and 3h. Together (no leak)?", opts: ["2h", "3h", "4.5h", "9h"], ans: 0, exp: "LCM=6. +1+2=+3/h → 2h." },
      { q: "Inlet +3/h, Leak −3/h. If tank is half full?", opts: ["Fills fast", "Empties", "Stays half full", "Overflows"], ans: 2, exp: "Net rate is 0, so level never changes." }
    ]
  },

  /* ---------- 11. TIME, SPEED AND DISTANCE ---------- */
  {
    id: "les-qa-tsd",
    subject: "QA",
    title: "Time, Speed & Distance — Journey Maths",
    prereqs: ["les-qa-frac"],
    shortGoal: "Master Distance = Speed × Time, km/h ↔ m/s conversion, and equal-distance average speed.",
    sessionMin: 15,
    nextLessonId: "les-qa-trains",
    nextReason: "Ready for Trains! Trains simply add train length to the distance you just learned.",
    microUnits: [
      { id: "mu-tsd-1", title: "1. Distance = Speed × Time", doneDefault: false },
      { id: "mu-tsd-2", title: "2. km/h ↔ m/s (5/18 trick)", doneDefault: false },
      { id: "mu-tsd-3", title: "3. Average Speed trap", doneDefault: false }
    ],
    step1Idea: [
      "Speed tells you how far you travel in 1 hour (or 1 second).",
      "Distance = Speed × Time.",
      "Always make sure units match BEFORE multiplying or dividing."
    ],
    hindiNote: "दूरी (Distance) = चाल (Speed) × समय (Time)। km/h से m/s बनाने के लिए 5/18 से गुणा करें।",
    step2Everyday: [
      "A bus travels at 50 km/h. In 3 hours it goes 50 × 3 = 150 km.",
      "Going fast cuts travel time down: double speed = half the time."
    ],
    step3HowItWorks: [
      "Three forms of one formula: D = S × T  |  S = D ÷ T  |  T = D ÷ S.",
      "Unit switch: km/h × (5/18) = m/s.   m/s × (18/5) = km/h.",
      "Average Speed is ALWAYS Total Distance ÷ Total Time.",
      "Only when going and returning the SAME distance: Avg Speed = 2xy ÷ (x + y)."
    ],
    whyDetails: "1 km = 1000 m and 1 hour = 3600 s. So 1000 / 3600 simplifies directly to 5 / 18!",
    extraExample: "36 km/h × 5/18 = 10 m/s.  54 km/h × 5/18 = 15 m/s.  72 km/h × 5/18 = 20 m/s.",
    shortcut: "Memorize multiples of 18 km/h: 18→5 m/s, 36→10, 54→15, 72→20, 90→25.",
    commonMistake: "Taking (40 + 60) ÷ 2 = 50 km/h as average speed for a round trip! You spend MORE time at the slower speed, so average speed is 48 km/h.",
    step4WorkedExamples: [
      {
        title: "Example 1 (Unit Conversion)",
        question: "Convert 72 km/h into m/s.",
        steps: ["Multiply by 5/18: 72 × (5 ÷ 18).", "72 ÷ 18 = 4.", "4 × 5 = 20 m/s."],
        answer: "20 m/s"
      },
      {
        title: "Example 2 (Time Taken)",
        question: "How long does a car at 60 km/h take to cover 210 km?",
        steps: ["T = D ÷ S = 210 ÷ 60.", "21 ÷ 6 = 3.5 hours (3 hours 30 min)."],
        answer: "3.5 hours"
      },
      {
        title: "Example 3 (Round-Trip Average Speed)",
        question: "Go to office at 40 km/h, return same route at 60 km/h. Average speed?",
        steps: ["Same distance → use 2xy ÷ (x + y).", "(2 × 40 × 60) ÷ (40 + 60) = 4,800 ÷ 100 = 48 km/h."],
        answer: "48 km/h"
      }
    ],
    step5YourTurn: {
      q: "Convert 54 km/h into m/s.",
      opts: ["10 m/s", "15 m/s", "20 m/s", "25 m/s"],
      ans: 1,
      concept: "km/h × 5/18 = m/s",
      okWhy: "54 ÷ 18 = 3. Then 3 × 5 = 15 m/s.",
      wrongWhy: "Multiply 54 by 5/18 → (54÷18)×5 = 3×5 = 15 m/s.",
      simplerQ: { q: "Easy check: A car at 40 km/h travels how far in 2 hours?", opts: ["60 km", "80 km", "100 km"], ans: 1, why: "40 × 2 = 80 km." }
    },
    step6Harder: {
      q: "A cyclist goes 100 m in 20 seconds. What is the speed in km/h?",
      opts: ["5 km/h", "12 km/h", "18 km/h", "20 km/h"],
      ans: 2,
      concept: "m/s × 18/5 = km/h",
      okWhy: "Speed = 100 ÷ 20 = 5 m/s. Convert to km/h: 5 × (18/5) = 18 km/h.",
      wrongWhy: "First find m/s: 100÷20 = 5 m/s. Then multiply by 18/5 → 18 km/h."
    },
    step7SscApp: "Watch units carefully in SSC CGL — mixing km/h with metres and seconds is the #1 error trap.",
    step8Remember: [
      "D = S × T (keep units matching!).",
      "km/h × 5/18 = m/s; m/s × 18/5 = km/h.",
      "Round-trip average speed = 2xy ÷ (x + y)."
    ],
    step9QuickTest: [
      { q: "Distance covered at 45 km/h in 4 hours:", opts: ["160 km", "180 km", "200 km", "135 km"], ans: 1, exp: "45 × 4 = 180 km." },
      { q: "36 km/h in m/s:", opts: ["5 m/s", "10 m/s", "12 m/s", "15 m/s"], ans: 1, exp: "36 × 5/18 = 10 m/s." },
      { q: "20 m/s in km/h:", opts: ["54", "60", "72", "90"], ans: 2, exp: "20 × 18/5 = 72 km/h." }
    ]
  },

  /* ---------- 12. TRAINS ---------- */
  {
    id: "les-qa-trains",
    subject: "QA",
    title: "Trains — Length & Relative Speed",
    prereqs: ["les-qa-tsd"],
    shortGoal: "Calculate exact crossing times for poles, platforms, and two moving trains.",
    sessionMin: 12,
    nextLessonId: "les-qa-mix",
    nextReason: "One foundation lesson left! Finish Mixtures & Alligation to complete the 13-lesson arithmetic core.",
    microUnits: [
      { id: "mu-tr-1", title: "1. Train vs Pole vs Platform", doneDefault: false },
      { id: "mu-tr-2", title: "2. Opposite vs Same direction", doneDefault: false }
    ],
    step1Idea: [
      "A train is long, so it must travel its OWN length to fully cross anything.",
      "Crossing a pole or standing man: Distance = Train length.",
      "Crossing a platform or bridge: Distance = Train length + Platform length."
    ],
    hindiNote: "खंभे को पार करना = ट्रेन की लंबाई। प्लेटफॉर्म को पार करना = ट्रेन + प्लेटफॉर्म। विपरीत दिशा में स्पीड जुड़ती है (+), एक ही दिशा में घटती है (−)।",
    step2Everyday: [
      "When you pass a train coming the OTHER way from a window, it zooms past super fast (speeds ADD: S₁ + S₂).",
      "When you slowly overtake a train going the SAME way, it takes much longer (speeds SUBTRACT: |S₁ − S₂|)."
    ],
    step3HowItWorks: [
      "Step A: Convert all speeds to m/s (× 5/18) and all lengths to metres.",
      "Step B: Find total distance (L_train, or L_train + L_platform, or L₁ + L₂).",
      "Step C: Relative speed = S₁ + S₂ (opposite) or |S₁ − S₂| (same direction; must be > 0 to overtake).",
      "Step D: Time = Total Distance ÷ Relative Speed."
    ],
    whyDetails: "When two trains approach from opposite ends, both close the gap every second, so their speeds combine.",
    extraExample: "A 100m train at 36 km/h (10 m/s) crosses a pole in 100 ÷ 10 = 10 seconds.",
    shortcut: "Train lengths ALWAYS ADD (L₁ + L₂), whether moving in the same or opposite direction!",
    commonMistake: "Subtracting train lengths in same-direction problems. Never subtract lengths — only subtract speeds!",
    step4WorkedExamples: [
      {
        title: "Example 1 (Crossing a Pole)",
        question: "A 120m train at 72 km/h crosses a pole. Time taken?",
        steps: ["Speed = 72 × 5/18 = 20 m/s.", "Distance = 120 m.", "Time = 120 ÷ 20 = 6 seconds."],
        answer: "6 seconds"
      },
      {
        title: "Example 2 (Crossing a Platform)",
        question: "A 150m train at 54 km/h crosses a 250m platform. Time?",
        steps: ["Speed = 54 × 5/18 = 15 m/s.", "Distance = 150 + 250 = 400 m.", "Time = 400 ÷ 15 = 26.67 seconds."],
        answer: "26.67 seconds"
      },
      {
        title: "Example 3 (Two Trains Opposite Direction)",
        question: "Two 100m trains move toward each other at 36 km/h and 54 km/h. Time to cross?",
        steps: ["Distance = 100 + 100 = 200 m.", "Relative speed = 36 + 54 = 90 km/h = 90 × 5/18 = 25 m/s.", "Time = 200 ÷ 25 = 8 seconds."],
        answer: "8 seconds"
      }
    ],
    step5YourTurn: {
      q: "A 200m train at 36 km/h crosses a pole. How many seconds does it take?",
      opts: ["10 s", "15 s", "20 s", "25 s"],
      ans: 2,
      concept: "Time = L_train ÷ Speed(m/s)",
      okWhy: "36 km/h = 10 m/s. Time = 200 ÷ 10 = 20 seconds.",
      wrongWhy: "Convert 36 km/h → 10 m/s first. Then 200 ÷ 10 = 20 seconds.",
      simplerQ: { q: "Easy check: A 50m train moves at 10 m/s. Time to pass a pole?", opts: ["5 s", "10 s", "50 s"], ans: 0, why: "50 ÷ 10 = 5 seconds." }
    },
    step6Harder: {
      q: "Two trains of 150m and 150m move in the SAME direction at 72 km/h and 36 km/h. Crossing time?",
      opts: ["10 s", "20 s", "30 s", "45 s"],
      ans: 2,
      concept: "Same direction → add lengths, subtract speeds",
      okWhy: "Distance = 150+150 = 300 m. Speed = 72−36 = 36 km/h = 10 m/s. Time = 300÷10 = 30 s.",
      wrongWhy: "Add lengths (300 m), subtract speeds (36 km/h = 10 m/s). Time = 300 ÷ 10 = 30 s."
    },
    step7SscApp: "Trains appear regularly in SSC CGL Tier-I & Tier-II. Try the interactive Train visualizer in Visual Labs to see relative motion live.",
    step8Remember: [
      "Pole/man: Distance = L_train.",
      "Platform/bridge/train: ALWAYS add lengths.",
      "Opposite direction → S₁ + S₂. Same direction → |S₁ − S₂|."
    ],
    step9QuickTest: [
      { q: "100m train at 18 km/h (5 m/s) crosses a pole in:", opts: ["10 s", "15 s", "20 s", "25 s"], ans: 2, exp: "100 ÷ 5 = 20 s." },
      { q: "120m train crosses 180m bridge at 15 m/s in:", opts: ["12 s", "15 s", "20 s", "25 s"], ans: 2, exp: "(120+180) ÷ 15 = 20 s." },
      { q: "Opposite speeds 40 and 50 km/h give relative speed:", opts: ["10 km/h", "45 km/h", "90 km/h", "25 km/h"], ans: 2, exp: "Opposite → 40 + 50 = 90 km/h." }
    ]
  },

  /* ---------- 13. MIXTURES AND ALLIGATION ---------- */
  {
    id: "les-qa-mix",
    subject: "QA",
    title: "Mixtures & Alligation — The Cross Rule",
    prereqs: ["les-qa-ratio", "les-qa-avg"],
    shortGoal: "Find exact mixing ratios in 10 seconds using the simple Alligation cross diagram.",
    sessionMin: 15,
    nextLessonId: "les-re-series",
    nextReason: "Congratulations! You have finished all 13 Phase-1 Quant foundation lessons. Explore Number Series in Reasoning next!",
    microUnits: [
      { id: "mu-mx-1", title: "1. What is a mixture?", doneDefault: false },
      { id: "mu-mx-2", title: "2. The Alligation Cross Rule", doneDefault: false },
      { id: "mu-mx-3", title: "3. Mean MUST lie in the middle", doneDefault: false }
    ],
    step1Idea: [
      "When you mix a cheap item and a dear (expensive) item, the average price sits somewhere between them.",
      "The Alligation cross rule instantly tells you HOW MUCH of each to mix."
    ],
    hindiNote: "सस्ती और महंगी चीज़ को मिलाने पर औसत दाम हमेशा दोनों के बीच रहता है। अनुपात = (महंगा − औसत) : (औसत − सस्ता)।",
    step2Everyday: [
      "Mix ₹60/kg rice and ₹90/kg rice to sell at ₹72/kg.",
      "Because ₹72 is closer to ₹60 than ₹90, you obviously need MORE of the ₹60 rice."
    ],
    step3HowItWorks: [
      "Write Cheaper (C) on the left, Dearer (D) on the right, Mean (M) in the middle.",
      "Subtract diagonally: left gets (D − M), right gets (M − C).",
      "Ratio Cheaper : Dearer = (D − M) : (M − C).",
      "Boundary rule: M must sit strictly between C and D (otherwise no valid mix exists!)."
    ],
    whyDetails: "If M were outside C and D (say ₹100 from ₹60 and ₹90), no amount of mixing could ever raise the price above ₹90.",
    extraExample: "Milk at 100% + Water at 0% (free!) mixed to get 80% milk: (100−80) : (80−0) = 20 : 80 → Water : Milk = 1 : 4.",
    shortcut: "Put all 3 numbers in the SAME unit (all cost price, or all % milk) before subtracting diagonally.",
    commonMistake: "Mixing Selling Price with Cost Price inside the same cross diagram! Always convert SP to CP first.",
    step4WorkedExamples: [
      {
        title: "Example 1 (Tea Mixing)",
        question: "Mix ₹60/kg and ₹90/kg tea to get ₹72/kg. Find ratio.",
        steps: ["C = 60, D = 90, M = 72.", "Cheap share = D − M = 90 − 72 = 18.", "Dear share = M − C = 72 − 60 = 12.", "Ratio = 18 : 12 = 3 : 2."],
        answer: "3 : 2"
      },
      {
        title: "Example 2 (Milk & Water %)",
        question: "In what ratio should pure milk (100%) and water (0%) be mixed for 75% milk?",
        steps: ["Milk share = 75 − 0 = 75.", "Water share = 100 − 75 = 25.", "Milk : Water = 75 : 25 = 3 : 1."],
        answer: "3 : 1"
      },
      {
        title: "Example 3 (Exact Quantity Needed)",
        question: "Using Example 1 (ratio 3 : 2), if you have 15 kg of ₹60/kg tea, how much ₹90/kg tea is needed?",
        steps: ["3 parts = 15 kg → 1 part = 5 kg.", "Dear tea is 2 parts = 2 × 5 = 10 kg."],
        answer: "10 kg"
      }
    ],
    step5YourTurn: {
      q: "Mix ₹20/kg sugar and ₹40/kg sugar to get ₹25/kg. Ratio of Cheaper : Dearer?",
      opts: ["1 : 3", "3 : 1", "2 : 1", "1 : 2"],
      ans: 1,
      concept: "(D − M) : (M − C)",
      okWhy: "(40 − 25) : (25 − 20) = 15 : 5 = 3 : 1.",
      wrongWhy: "Subtract diagonally: (40−25) = 15, (25−20) = 5. Simplify 15 : 5 = 3 : 1.",
      simplerQ: { q: "Easy check: Mixing ₹20 and ₹40 in equal parts (1:1) gives mean:", opts: ["₹25", "₹30", "₹35"], ans: 1, why: "Exactly halfway between 20 and 40 is ₹30." }
    },
    step6Harder: {
      q: "In what ratio must 20% acid and 50% acid be mixed to get 40% acid?",
      opts: ["1 : 2", "2 : 1", "1 : 3", "3 : 1"],
      ans: 0,
      concept: "Alligation with percentages",
      okWhy: "(50 − 40) : (40 − 20) = 10 : 20 = 1 : 2.",
      wrongWhy: "(50−40)=10 parts of 20% acid, (40−20)=20 parts of 50% acid → 1 : 2."
    },
    step7SscApp: "Alligation is not only for liquids — SSC CGL uses it for class averages, split loans, and partial profit/loss sales too!",
    step8Remember: [
      "Cheaper : Dearer = (D − M) : (M − C).",
      "Mean MUST lie strictly between C and D.",
      "Keep all 3 values in the same unit (all CP or all %)."
    ],
    step9QuickTest: [
      { q: "Mix ₹10 and ₹30 to get ₹20. Ratio?", opts: ["1:1", "1:2", "2:1", "3:1"], ans: 0, exp: "(30−20):(20−10) = 10:10 = 1:1." },
      { q: "Pure milk (100%) + water (0%) for 50% milk:", opts: ["1:2", "1:1", "2:1", "3:1"], ans: 1, exp: "50:50 = 1:1." },
      { q: "Mix ₹50 and ₹80 to get ₹60. Cheaper : Dearer?", opts: ["1:2", "2:1", "3:2", "2:3"], ans: 1, exp: "(80−60):(60−50) = 20:10 = 2:1." }
    ]
  }
);
