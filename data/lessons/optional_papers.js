/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — Optional Post-Specific Tier-II Paper Lessons
   Paper-II: Statistics (JSO Posts ONLY)
   Paper-III: Finance & Economics (AAO Posts ONLY)
   NOT required for general SSC CGL candidates!
   ========================================================================== */
window.SSC_LESSONS = window.SSC_LESSONS || [];
window.SSC_LESSONS.push(
  {
    id: "les-st-core", subject: "ST", title: "[JSO Only] Statistics — Central Tendency, Variance & Inference",
    prereqs: ["les-qa-di"], shortGoal: "Learn Mean, Median, Mode, Standard Deviation, Probability & Hypothesis errors (Paper-II JSO only).",
    sessionMin: 18, nextLessonId: "les-fe-core",
    nextReason: "Optional next lesson: Finance & Economics (AAO posts only).",
    microUnits: [{ id: "mu-st-core-1", title: "1. Mean, Median & Mode", doneDefault: false }, { id: "mu-st-core-2", title: "2. SD, Correlation & Type I/II errors", doneDefault: false }],
    step1Idea: ["NOTE: Only candidates applying for Junior Statistical Officer (JSO) take Paper-II.", "Mean is the balance average, Median is the middle number (after sorting!), and Mode is the most repeated number."],
    hindiNote: "सूचना: यह पेपर केवल JSO पद के लिए है। Mode ≈ 3 Median − 2 Mean।",
    step2Everyday: ["Salaries: 10k, 12k, 12k, 15k, 100k. Mean jumps high because of 100k, so Median (12k) describes a typical worker better!"],
    step3HowItWorks: ["Empirical link: Mode ≈ 3 Median − 2 Mean.", "Standard Deviation (SD) = √Variance. Adding a constant to every number does NOT change SD.", "Type I error (α): rejecting a TRUE null hypothesis. Type II error (β): failing to reject a FALSE null hypothesis."],
    whyDetails: "Adding 5 to every number shifts the whole dataset together — the spread between points stays identical.",
    extraExample: "Fisher's Ideal Index = √(Laspeyres × Paasche).",
    shortcut: "Correlation r always lies between −1 and +1.",
    commonMistake: "Forgetting to sort numbers before picking the Median.",
    step4WorkedExamples: [
      { title: "Example 1 (Median)", question: "Median of 9, 2, 7, 4, 5?", steps: ["Sort: 2, 4, 5, 7, 9.", "Middle = 5."], answer: "5" },
      { title: "Example 2 (Empirical)", question: "Mean = 10, Median = 12. Estimate Mode.", steps: ["3(12) − 2(10) = 36 − 20 = 16."], answer: "16" },
      { title: "Example 3 (Shift invariance)", question: "SD of a dataset is 4. Add 10 to every value. New SD?", steps: ["Spread does not change → 4."], answer: "4" }
    ],
    step5YourTurn: {
      q: "Which value ALWAYS stays between −1 and +1?", opts: ["Mean", "Variance", "Correlation coefficient (r)", "Median"], ans: 2,
      concept: "Correlation bounds",
      okWhy: "r = −1 (perfect negative) to +1 (perfect positive).",
      wrongWhy: "Only correlation r is bounded strictly inside [−1, +1].",
      simplerQ: { q: "Most frequent number in a dataset is called:", opts: ["Mean", "Median", "Mode"], ans: 2, why: "Mode = most repeated." }
    },
    step6Harder: {
      q: "Rejecting a TRUE null hypothesis is called:", opts: ["Type I error", "Type II error", "Standard error", "Sampling bias"], ans: 0,
      concept: "Hypothesis testing",
      okWhy: "Type I (α) = false positive (rejecting a true H₀).",
      wrongWhy: "Type I rejects a true H₀; Type II fails to reject a false H₀."
    },
    step7SscApp: "Core foundation for Tier-II Paper-II (Statistics — JSO posts only).",
    step8Remember: ["Mode ≈ 3 Median − 2 Mean.", "SD = √Variance.", "Fisher Index = √(L × P)."],
    step9QuickTest: [
      { q: "Variance is 25. Standard Deviation is:", opts: ["5", "12.5", "25", "625"], ans: 0, exp: "√25 = 5." },
      { q: "Poisson distribution has:", opts: ["Mean = Variance", "Mean > SD²", "Variance = 0", "None"], ans: 0, exp: "Both equal λ." },
      { q: "Is Paper-II needed for ALL CGL posts?", opts: ["Yes", "No — JSO posts only"], ans: 1, exp: "Post-specific paper." }
    ]
  },
  {
    id: "les-fe-core", subject: "FE", title: "[AAO Only] Finance & Economics — Accounting, CAG & Macro",
    prereqs: ["les-ga-econ"], shortGoal: "Learn the accounting equation, CAG role, micro & macro basics (Paper-III AAO only).",
    sessionMin: 18, nextLessonId: "les-qa-frac",
    nextReason: "You reached the end of the lesson library! Jump to Practice or Mock Tests.",
    microUnits: [{ id: "mu-fe-core-1", title: "1. Assets = Liabilities + Equity", doneDefault: false }, { id: "mu-fe-core-2", title: "2. CAG, Fiscal & Primary Deficit", doneDefault: false }],
    step1Idea: ["NOTE: Only candidates applying for Assistant Audit/Accounts Officer (AAO) take Paper-III.", "Every business balance sheet follows one rule: Assets = Liabilities + Owner's Equity."],
    hindiNote: "सूचना: यह पेपर केवल AAO पद के लिए है। Assets = Liabilities + Capital।",
    step2Everyday: ["You start a shop with ₹1,00,000 own cash (Equity) + ₹50,000 bank loan (Liability) = ₹1,50,000 total Assets."],
    step3HowItWorks: ["Real Account: Debit what comes in, Credit what goes out.", "CAG (Article 148): appointed by President, 6 yrs or age 65, audits Union & State accounts.", "Primary Deficit = Fiscal Deficit − Interest Payments."],
    whyDetails: "Double-entry bookkeeping ensures every rupee entering an asset comes from either debt or owner capital.",
    extraExample: "Law of Demand: price up → quantity demanded down (movement along curve).",
    shortcut: "Change in price = movement ALONG curve; change in income = SHIFT of curve.",
    commonMistake: "Thinking a balanced Trial Balance proves zero errors.",
    step4WorkedExamples: [
      { title: "Example 1 (Equation)", question: "Liabilities = ₹40k, Equity = ₹60k. Assets?", steps: ["40k + 60k = ₹1,00,000."], answer: "₹1,00,000" },
      { title: "Example 2 (Primary deficit)", question: "Fiscal Deficit = ₹100 cr, Interest = ₹30 cr. Primary Deficit?", steps: ["100 − 30 = ₹70 cr."], answer: "₹70 cr" },
      { title: "Example 3 (CAG)", question: "Which Article establishes CAG?", steps: ["Article 148."], answer: "Article 148" }
    ],
    step5YourTurn: {
      q: "Assets = Liabilities + ___", opts: ["Expenses", "Owner's Equity (Capital)", "Loss", "Tax"], ans: 1,
      concept: "Accounting equation",
      okWhy: "Assets are financed by Liabilities + Capital.",
      wrongWhy: "Remember: Assets = Liabilities + Owner's Equity.",
      simplerQ: { q: "Is Paper-III needed for ALL CGL posts?", opts: ["Yes", "No — AAO posts only"], ans: 1, why: "Only AAO posts." }
    },
    step6Harder: {
      q: "CAG reports are examined by which Parliamentary Committee?", opts: ["Estimates Committee", "Public Accounts Committee (PAC)", "Ethics Committee", "None"], ans: 1,
      concept: "CAG oversight",
      okWhy: "PAC examines CAG audit reports.",
      wrongWhy: "CAG → Public Accounts Committee (PAC)."
    },
    step7SscApp: "Core foundation for Tier-II Paper-III (Finance & Economics — AAO posts only).",
    step8Remember: ["Assets = Liabilities + Equity.", "CAG = Article 148.", "Primary Deficit = Fiscal − Interest."],
    step9QuickTest: [
      { q: "CAG term limit:", opts: ["4 yrs / 62", "5 yrs / 60", "6 yrs / 65", "Life"], ans: 2, exp: "6 years or age 65." },
      { q: "Golden rule for Real Account:", opts: ["Debit what comes in", "Debit expenses", "Debit receiver", "None"], ans: 0, exp: "Debit what comes in, credit what goes out." },
      { q: "Finance Commission Article:", opts: ["148", "280", "324", "368"], ans: 1, exp: "Article 280." }
    ]
  }
);
