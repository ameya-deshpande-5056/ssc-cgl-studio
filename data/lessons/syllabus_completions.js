/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — Exact Syllabus Completion Lessons (7 Lessons)
   Covers remaining specific subtopics from the official Tier-I & Tier-II list:
   1. QA: Linear Equation Graphs, Radians, Basic Stats & Simple Probability
   2. RE: Indexing, Address/Date/City Matching, Word Building, Symbolic Ops & EQ/SQ
   3. EN: Homonyms, Sentence Improvement & Passage Shuffling
   4. GA: India & Its Neighbouring Countries
   5. CK: Windows Explorer, Backup Devices, Hardware Ports, E-mail & E-banking
   6. ST (JSO): Quartiles, Skewness, Exponential Distribution & Estimation
   7. FE (AAO): GAAP, Bank Reconciliation, 1991 LPG Reforms & FRBM Act 2003
   ========================================================================== */
window.SSC_LESSONS = window.SSC_LESSONS || [];
window.SSC_LESSONS.push(
  {
    id: "les-qa-graphs-stats", subject: "QA", title: "Linear Graphs, Radians, Basic Stats & Probability",
    prereqs: ["les-qa-di"], shortGoal: "Read straight-line graphs, convert degrees ↔ radians, find mean/median/mode/SD basics, and compute simple probability.",
    sessionMin: 15, nextLessonId: "les-re-clerical",
    nextReason: "Next, master clerical matching, word building, symbolic operations & EQ/SQ in Reasoning.",
    microUnits: [
      { id: "mu-qgs-1", title: "1. Straight-line graph y = mx + c", doneDefault: false },
      { id: "mu-qgs-2", title: "2. Degrees ↔ Radians (π rad = 180°)", doneDefault: false },
      { id: "mu-qgs-3", title: "3. Simple Probability & Mean/Median/Mode", doneDefault: false }
    ],
    step1Idea: [
      "A linear equation like y = 2x + 3 draws a straight line on a graph sheet.",
      "Radians are just another unit for measuring angles, where π radians = 180°.",
      "Probability measures how likely an event is: (Favourable outcomes) ÷ (Total possible outcomes)."
    ],
    hindiNote: "π रेडियन = 180°। प्रायिकता = (अनुकूल परिणाम) ÷ (कुल संभव परिणाम)।",
    step2Everyday: [
      "Tossing a fair coin has 2 equal sides (Head, Tail). Chance of Head = 1 ÷ 2 = 0.5 (50%).",
      "A pizza cut into 6 equal slices has each slice angle = 360° ÷ 6 = 60° = π/3 radians."
    ],
    step3HowItWorks: [
      "In y = mx + c: m is the slope (steepness) and c is where the line crosses the y-axis.",
      "To convert Degrees → Radians, multiply by π/180. Radians → Degrees, multiply by 180/π.",
      "Mean = Sum ÷ Count. Median = middle value after sorting. Mode = most repeated value.",
      "Simple Probability always lies between 0 (impossible) and 1 (certain)."
    ],
    whyDetails: "Because a full circle has circumference 2πr, a full turn of 360° equals 2π radians — so half a turn (180°) equals π radians.",
    extraExample: "Roll a fair 6-sided die. Chance of getting an even number (2, 4, 6) = 3/6 = 1/2.",
    shortcut: "Keep 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2 at your fingertips.",
    commonMistake: "Forgetting to sort numbers before picking the Median, or thinking probability can be greater than 1.",
    step4WorkedExamples: [
      { title: "Example 1 (Degrees to Radians)", question: "Convert 60° to radians.", steps: ["60 × (π/180).", "60/180 = 1/3.", "Answer = π/3 radians."], answer: "π/3 rad" },
      { title: "Example 2 (Linear graph intercept)", question: "Where does y = 3x + 5 cross the y-axis?", steps: ["At the y-axis, x = 0.", "y = 3(0) + 5 = 5."], answer: "(0, 5)" },
      { title: "Example 3 (Simple probability)", question: "A bag has 3 red and 5 blue balls. Probability of picking a red ball?", steps: ["Total = 3 + 5 = 8 balls.", "Favourable (red) = 3.", "P(red) = 3/8."], answer: "3/8" }
    ],
    step5YourTurn: {
      q: "Convert 90° into radians.", opts: ["π/6", "π/4", "π/3", "π/2"], ans: 3,
      concept: "π rad = 180°",
      okWhy: "90 ÷ 180 = 1/2 → π/2 radians.",
      wrongWhy: "Multiply 90 by π/180 = π/2.",
      simplerQ: { q: "180° equals how many radians?", opts: ["π", "2π", "π/2"], ans: 0, why: "π radians = 180°." }
    },
    step6Harder: {
      q: "Find the Median of: 14, 6, 10, 2, 18.", opts: ["6", "10", "12", "14"], ans: 1,
      concept: "Sort first, then pick middle",
      okWhy: "Sorted: 2, 6, 10, 14, 18. Middle value = 10.",
      wrongWhy: "Always sort ascending first: 2, 6, 10, 14, 18 → middle is 10."
    },
    step7SscApp: "Explicitly listed in Tier-I Trigonometry/DI and Tier-II Paper-I Section-I Part A (Linear graphs, Stats & Probability).",
    step8Remember: ["π rad = 180°.", "y = mx + c meets y-axis at (0, c).", "0 ≤ P(event) ≤ 1."],
    step9QuickTest: [
      { q: "π/4 radians equals:", opts: ["30°", "45°", "60°", "90°"], ans: 1, exp: "180 ÷ 4 = 45°." },
      { q: "Probability of rolling a 4 on a fair 6-sided die:", opts: ["1/2", "1/3", "1/6", "4/6"], ans: 2, exp: "1 favourable outcome out of 6." },
      { q: "Mode of 2, 3, 5, 3, 7, 3:", opts: ["2", "3", "5", "7"], ans: 1, exp: "3 appears most often (3 times)." }
    ]
  },
  {
    id: "les-re-clerical", subject: "RE", title: "Matching, Word Building, Symbolic Ops & EQ/SQ",
    prereqs: ["les-re-paper"], shortGoal: "Handle clerical matching, roll-number coding, BODMAS symbol swaps, and calm EQ/SQ scenarios.",
    sessionMin: 12, nextLessonId: "les-en-homonyms",
    nextReason: "Next, cover Homonyms, Sentence Improvement & Passage Shuffling in English.",
    microUnits: [
      { id: "mu-rc-1", title: "1. Address, date, city & roll-code matching", doneDefault: false },
      { id: "mu-rc-2", title: "2. Word building & BODMAS symbol swap", doneDefault: false },
      { id: "mu-rc-3", title: "3. Emotional & Social Intelligence", doneDefault: false }
    ],
    step1Idea: [
      "Clerical matching tests careful eye-scanning: spotting one tiny wrong digit, spelling, or pin code.",
      "Symbolic operations swap operators (+ means ×, − means ÷) and then apply BODMAS order.",
      "Emotional & Social Intelligence questions reward calm, fair, respectful, teamwork-oriented responses."
    ],
    hindiNote: "BODMAS क्रम याद रखें: ब्रैकेट → ऑफ/घात → भाग → गुणा → जोड़ → घटाव।",
    step2Everyday: [
      "Before sending an online application, you check Name, Roll No., Centre Code, and DOB digit-by-digit — that exact skill is tested here!"
    ],
    step3HowItWorks: [
      "Matching: compare left-to-right in small chunks (Pin code first, then street spelling, then punctuation).",
      "Word building: check that EVERY letter used in the option exists in the source word (and no extra duplicate!).",
      "Symbolic ops: rewrite the whole expression with real symbols FIRST, then solve using BODMAS.",
      "EQ/SQ: avoid angry, selfish, or blaming choices; pick calm listening, fairness, and problem solving."
    ],
    whyDetails: "Scanning backwards or chunking numbers (Pin code → City → Name) catches subtle swapped digits like 110023 vs 110032.",
    extraExample: "From 'TEACHER', can you form 'HEART'? Yes (H, E, A, R, T all exist once). Can you form 'CHEER'? No (needs two E's? Wait: T-E-A-C-H-E-R has two E's — yes! Always count duplicates!).",
    shortcut: "In address matching, eliminate options with a different Pin Code or House No. first.",
    commonMistake: "Forgetting to check letter counts in word building, or computing left-to-right instead of BODMAS.",
    step4WorkedExamples: [
      { title: "Example 1 (Symbolic swap)", question: "If '+' means '×' and '×' means '+', find 4 + 3 × 2.", steps: ["Rewrite: 4 × 3 + 2.", "BODMAS: multiply first → 12 + 2.", "Answer = 14."], answer: "14" },
      { title: "Example 2 (Word building)", question: "Which CANNOT be formed from 'MANGO'? (A) GO (B) MAN (C) NAME (D) NAG", steps: ["MANGO has no letter 'E'.", "NAME needs 'E'."], answer: "NAME" },
      { title: "Example 3 (EQ/SQ)", question: "A teammate makes a mistake delaying your project. Best response?", steps: ["Stay calm, help fix it together, and review steps to prevent repeat."], answer: "Calmly help fix & prevent" }
    ],
    step5YourTurn: {
      q: "If '−' means '÷' and '+' means '×', evaluate: 12 − 3 + 2", opts: ["6", "8", "10", "18"], ans: 1,
      concept: "Rewrite then BODMAS",
      okWhy: "12 ÷ 3 × 2 = 4 × 2 = 8.",
      wrongWhy: "Swap symbols first: 12 ÷ 3 × 2. Solve left-to-right for ÷ and ×: 4 × 2 = 8.",
      simplerQ: { q: "In BODMAS, which comes first?", opts: ["Addition", "Multiplication"], ans: 1, why: "Multiply before Add." }
    },
    step6Harder: {
      q: "Find the EXACT match for: 'Plot 14, Sector-9, Pune 411009'", opts: ["Plot 14, Sector-9, Pune 411090", "Plot 14, Sector-9, Pune 411009", "Plot 41, Sector-9, Pune 411009", "Plot 14, Sector-6, Pune 411009"], ans: 1,
      concept: "Chunked digit scan",
      okWhy: "Only option B matches 14, Sector-9, and 411009 exactly.",
      wrongWhy: "Check Plot no. (14), Sector (9), and Pin (411009) digit by digit."
    },
    step7SscApp: "Directly listed in official Tier-I & Tier-II Reasoning syllabi.",
    step8Remember: ["Rewrite symbols BEFORE applying BODMAS.", "Count repeated letters in word building.", "Check Pin/digits first in matching."],
    step9QuickTest: [
      { q: "10 + 5 × 2 (normal BODMAS) =", opts: ["20", "30", "17", "25"], ans: 0, exp: "5×2 = 10; 10+10 = 20." },
      { q: "Which word CANNOT be made from 'STUDY'?", opts: ["DUST", "DUTY", "STAY", "STY"], ans: 2, exp: "No letter 'A' in STUDY." },
      { q: "Best EQ response to criticism:", opts: ["Shout back", "Listen calmly & reflect", "Ignore team", "Quit"], ans: 1, exp: "Constructive calm reflection." }
    ]
  },
  {
    id: "les-en-homonyms", subject: "EN", title: "Homonyms, Sentence Improvement & Passage Shuffling",
    prereqs: ["les-en-rc"], shortGoal: "Tell sound-alike words apart, sharpen awkward sentences, and arrange full passages.",
    sessionMin: 12, nextLessonId: "les-ga-neighbors",
    nextReason: "Next, master India & its neighbouring countries in General Awareness.",
    microUnits: [
      { id: "mu-eh-1", title: "1. Homonyms & confusing pairs", doneDefault: false },
      { id: "mu-eh-2", title: "2. Current-affairs RC & sentence shuffling", doneDefault: false }
    ],
    step1Idea: [
      "Homonyms are words that sound the same (or look the same) but have different meanings — like 'principal' vs 'principle'."
    ],
    hindiNote: "Homonyms = एक जैसे सुनाई देने वाले शब्द जिनका अर्थ अलग होता है (जैसे principal / principle)।",
    step2Everyday: ["Your school 'principal' is your 'pal' (person). A rule of honesty is a 'principle'."],
    step3HowItWorks: [
      "Pair memory hooks: Stationery (paper — ends in 'er'), Stationary (standing still — 'ar').",
      "Affect (verb = action) vs Effect (noun = result).",
      "In current-affairs RC, stick strictly to what the passage states — never add news you remember from outside!"
    ],
    whyDetails: "Context words around the blank tell you instantly whether a noun, verb, or adjective is needed.",
    extraExample: "Compliment (praise with 'i') vs Complement (completes a pair with 'e').",
    shortcut: "Principal = pal (head person). Stationery = pen/paper (er).",
    commonMistake: "Writing 'effect' as a verb when 'affect' is needed.",
    step4WorkedExamples: [
      { title: "Example 1", question: "The train remained ___ on the platform.", steps: ["Means not moving → stationary."], answer: "stationary" },
      { title: "Example 2", question: "Lack of sleep can ___ focus.", steps: ["Needs a verb → affect."], answer: "affect" },
      { title: "Example 3", question: "She bought notebooks from the ___ shop.", steps: ["Paper/pens → stationery."], answer: "stationery" }
    ],
    step5YourTurn: {
      q: "The school ___ addressed the morning assembly.", opts: ["principle", "principal"], ans: 1,
      concept: "Homonym hook",
      okWhy: "Principal = head of a school (pal).",
      wrongWhy: "Principle = moral rule; Principal = head person.",
      simplerQ: { q: "Which word means 'standing still'?", opts: ["Stationary", "Stationery"], ans: 0, why: "Stationary = not moving." }
    },
    step6Harder: {
      q: "His speech had a positive ___ on the students.", opts: ["affect", "effect"], ans: 1,
      concept: "Noun vs Verb",
      okWhy: "After 'a positive', we need a noun → effect.",
      wrongWhy: "'a positive ___' requires a noun (result) = effect."
    },
    step7SscApp: "Tested directly in Tier-II English Section-II (homonyms, sentence improvement, passage shuffling).",
    step8Remember: ["Principal = pal; Principle = rule.", "Affect = verb; Effect = noun.", "Stationery = paper; Stationary = still."],
    step9QuickTest: [
      { q: "'Compliment' means:", opts: ["Completes", "Praise", "Complaint", "Cost"], ans: 1, exp: "Kind remark." },
      { q: "Homonym pair:", opts: ["Big / Large", "Right / Write", "Run / Walk", "Hot / Cold"], ans: 1, exp: "Sound alike, different meaning." },
      { q: "In current-affairs RC, answer from:", opts: ["Memory", "Passage text only", "Opinions", "News headlines"], ans: 1, exp: "Text-backed answers only." }
    ]
  },
  {
    id: "les-ga-neighbors", subject: "GA", title: "India & Its Neighbouring Countries",
    prereqs: ["les-ga-geo"], shortGoal: "Learn India's land & sea neighbours, border lengths, capitals, and key geographic facts.",
    sessionMin: 12, nextLessonId: "les-ck-internet-os",
    nextReason: "Next, finish Tier-II Computer basics (Explorer, backups, email & e-banking).",
    microUnits: [{ id: "mu-gn-1", title: "1. 7 land neighbours (longest → shortest)", doneDefault: false }, { id: "mu-gn-2", title: "2. Maritime neighbours", doneDefault: false }],
    step1Idea: ["India shares land borders with 7 countries and close sea borders with Sri Lanka and Maldives."],
    hindiNote: "ट्रिक 'बचपन में MBA': बांग्लादेश, चीन, पाकिस्तान, नेपाल, म्यांमार, भूटान, अफगानिस्तान (लंबाई के घटते क्रम में)।",
    step2Everyday: ["Bangladesh shares India's longest land border (4,096 km), not China or Pakistan!"],
    step3HowItWorks: [
      "Mnemonic (longest → shortest): BaChPaN MBA → Bangladesh, China, Pakistan, Nepal, Myanmar, Bhutan, Afghanistan.",
      "Capitals: Dhaka (BD), Beijing (CN), Islamabad (PK), Kathmandu (NP), Naypyidaw (MM), Thimphu (BT), Kabul (AF).",
      "Sea neighbours: Sri Lanka (Palk Strait) and Maldives (Eight Degree Channel)."
    ],
    whyDetails: "Grouping borders in descending order makes both ranking and MCQ elimination easy.",
    extraExample: "Radcliffe Line = India–Pakistan. McMahon Line = India–China (eastern sector). Durand Line = historically drawn between Afghanistan and British India.",
    shortcut: "BaChPaN MBA gives exact border-length ranking.",
    commonMistake: "Guessing China or Pakistan as India's longest border — it is Bangladesh!",
    step4WorkedExamples: [
      { title: "Example 1 (Longest)", question: "Longest land border with India?", steps: ["Bangladesh (~4,096 km)."], answer: "Bangladesh" },
      { title: "Example 2 (Channel)", question: "Channel between Minicoy & Maldives?", steps: ["Eight Degree Channel."], answer: "Eight Degree Channel" },
      { title: "Example 3 (Border line)", question: "India–Pakistan border line?", steps: ["Radcliffe Line (1947)."], answer: "Radcliffe Line" }
    ],
    step5YourTurn: {
      q: "Which country shares the LONGEST land border with India?", opts: ["China", "Pakistan", "Bangladesh", "Nepal"], ans: 2,
      concept: "BaChPaN MBA",
      okWhy: "Bangladesh shares ~4,096 km — longest land border.",
      wrongWhy: "Remember 'BaChPaN MBA': starts with Bangladesh.",
      simplerQ: { q: "Capital of Bhutan:", opts: ["Thimphu", "Kathmandu", "Dhaka"], ans: 0, why: "Thimphu." }
    },
    step6Harder: {
      q: "Which border line separates India and China in the eastern sector?", opts: ["Radcliffe Line", "McMahon Line", "Durand Line", "Palk Strait"], ans: 1,
      concept: "Boundary lines",
      okWhy: "McMahon Line (1914) separates India (Arunachal Pradesh) and Tibet/China.",
      wrongWhy: "Radcliffe = India–Pak; McMahon = India–China."
    },
    step7SscApp: "Explicitly highlighted in both Tier-I and Tier-II General Awareness.",
    step8Remember: ["7 land + 2 sea neighbours.", "BaChPaN MBA = longest to shortest.", "Radcliffe (Pak), McMahon (China)."],
    step9QuickTest: [
      { q: "Shortest land border with India:", opts: ["Bhutan", "Nepal", "Afghanistan", "Myanmar"], ans: 2, exp: "Last letter 'A' in BaChPaN MBA." },
      { q: "Capital of Myanmar:", opts: ["Yangon", "Naypyidaw", "Dhaka", "Thimphu"], ans: 1, exp: "Naypyidaw." },
      { q: "Strait separating India & Sri Lanka:", opts: ["Hormuz", "Palk", "Malacca", "Bering"], ans: 1, exp: "Palk Strait." }
    ]
  },
  {
    id: "les-ck-internet-os", subject: "CK", title: "Windows Explorer, Backup Devices, E-mail & E-banking",
    prereqs: ["les-ck-os"], shortGoal: "Learn everyday computer basics explicitly listed in Tier-II Section-III.",
    sessionMin: 10, nextLessonId: "les-st-advanced",
    nextReason: "Core mandatory syllabus complete! Optional JSO/AAO deep-dive lessons follow.",
    microUnits: [{ id: "mu-cio-1", title: "1. Ports, backups & Explorer", doneDefault: false }, { id: "mu-cio-2", title: "2. E-mail CC vs BCC & safe e-banking", doneDefault: false }],
    step1Idea: ["Backup devices save copies of important files safely (External HDD, SSD, Cloud Drive, USB). E-mail and e-banking let you communicate and pay securely online."],
    hindiNote: "BCC (Blind Carbon Copy) में बाकी लोगों को नहीं दिखता कि यह ईमेल और किसे भेजा गया है।",
    step2Everyday: ["When sending a group email without revealing everyone's address to each other, put recipients in BCC."],
    step3HowItWorks: ["CC = Carbon Copy (visible to all). BCC = Blind Carbon Copy (hidden).", "Windows Explorer shortcut: Win + E.", "Common ports: USB (peripherals), HDMI (audio+video display), Ethernet RJ-45 (wired LAN).", "E-banking safety: check HTTPS, never share OTP/PIN, use 2-factor login."],
    whyDetails: "BCC protects privacy in mass emails by stripping recipient headers before delivery.",
    extraExample: "Win + D shows Desktop; Alt + Tab switches open apps.",
    shortcut: "Win + E = File Explorer; Ctrl + Shift + Esc = Task Manager.",
    commonMistake: "Confusing CC (visible to everyone) with BCC (hidden).",
    step4WorkedExamples: [
      { title: "Example 1", question: "Shortcut to open Windows File Explorer?", steps: ["Win + E."], answer: "Win + E" },
      { title: "Example 2", question: "Port carrying both HD video and audio?", steps: ["HDMI."], answer: "HDMI" },
      { title: "Example 3", question: "Hide recipient emails from each other:", steps: ["Use BCC."], answer: "BCC" }
    ],
    step5YourTurn: {
      q: "Which e-mail field hides recipient addresses from other recipients?", opts: ["To", "CC", "BCC", "Subject"], ans: 2,
      concept: "Email privacy",
      okWhy: "BCC = Blind Carbon Copy.",
      wrongWhy: "CC shows addresses to everyone; BCC keeps them hidden.",
      simplerQ: { q: "Should you ever share your bank OTP?", opts: ["Yes", "Never"], ans: 1, why: "Never share OTP/PIN." }
    },
    step6Harder: {
      q: "Which shortcut opens Windows Task Manager directly?", opts: ["Ctrl + Shift + Esc", "Win + E", "Ctrl + H", "F5"], ans: 0,
      concept: "Windows shortcut",
      okWhy: "Ctrl + Shift + Esc opens Task Manager directly.",
      wrongWhy: "Win + E = Explorer; Ctrl + Shift + Esc = Task Manager."
    },
    step7SscApp: "Matches Tier-II Section-III wording: backup devices, ports, Windows Explorer, e-mail & e-banking.",
    step8Remember: ["Win + E = Explorer.", "HDMI = audio + video.", "BCC hides recipients."],
    step9QuickTest: [
      { q: "RJ-45 port is used for:", opts: ["Display", "Wired Ethernet LAN", "Sound", "Printer ink"], ans: 1, exp: "Network cable." },
      { q: "Alt + Tab does:", opts: ["Close PC", "Switch open windows", "Copy text", "Print"], ans: 1, exp: "Window switcher." },
      { q: "Safer web banking prefix:", opts: ["http://", "https://", "ftp://", "txt://"], ans: 1, exp: "Encrypted connection." }
    ]
  },
  {
    id: "les-st-advanced", subject: "ST", title: "[JSO Only] Quartiles, Skewness, Distributions & Estimation",
    prereqs: ["les-st-core"], shortGoal: "Understand quartiles, skewness/kurtosis, Exponential distribution, and confidence intervals.",
    sessionMin: 15, nextLessonId: "les-fe-accounts-reforms",
    nextReason: "Optional next: AAO Paper-III Accounting, LPG 1991 & FRBM Act.",
    microUnits: [{ id: "mu-sta-1", title: "1. Quartiles, Deciles & Percentiles", doneDefault: false }, { id: "mu-sta-2", title: "2. Skewness, Kurtosis & Estimation", doneDefault: false }],
    step1Idea: ["Just as Median cuts sorted data into 2 halves, Quartiles cut into 4 quarters, Deciles into 10 parts, and Percentiles into 100 parts."],
    hindiNote: "Q2 = D5 = P50 = Median (माध्यिका)। यह हमेशा ठीक बीच में होता है।",
    step2Everyday: ["Scoring at the 90th percentile means you scored higher than about 90% of test takers."],
    step3HowItWorks: ["Q₂ = D₅ = P₅₀ = Median.", "Quartile Deviation (QD) = (Q₃ − Q₁) / 2.", "Skewness checks symmetry (0 = symmetric). Kurtosis checks peakedness (Normal = mesokurtic, β₂ = 3).", "Exponential distribution models waiting time between independent events (memoryless property)."],
    whyDetails: "Point estimation gives a single number (e.g., sample mean); interval estimation gives a plausible range (confidence interval).",
    extraExample: "A 95% confidence interval reflects the method's long-run capture rate across repeated samples.",
    shortcut: "Normal curve: Mean = Median = Mode, Skewness = 0, Kurtosis β₂ = 3.",
    commonMistake: "Thinking higher kurtosis means wider spread — it measures tail heaviness / peakedness.",
    step4WorkedExamples: [
      { title: "Example 1 (QD)", question: "Q₁ = 20, Q₃ = 40. Find Quartile Deviation.", steps: ["(40 − 20) / 2 = 20 / 2 = 10."], answer: "10" },
      { title: "Example 2 (Identity)", question: "P₅₀ equals which quartile?", steps: ["Q₂ (Median)."], answer: "Q₂" },
      { title: "Example 3 (Normal)", question: "Skewness of a Normal distribution?", steps: ["0 (perfectly symmetric)."], answer: "0" }
    ],
    step5YourTurn: {
      q: "Which percentile equals the Median?", opts: ["P₁₀", "P₂₅", "P₅₀", "P₇₅"], ans: 2,
      concept: "Position measures",
      okWhy: "P₅₀ = Q₂ = D₅ = Median.",
      wrongWhy: "Median cuts data in half (50%) → P₅₀.",
      simplerQ: { q: "Quartiles divide sorted data into how many equal parts?", opts: ["2", "4", "10"], ans: 1, why: "Quarter = 4 parts." }
    },
    step6Harder: {
      q: "Which probability distribution has the 'memoryless' property for continuous waiting times?", opts: ["Normal", "Binomial", "Exponential", "Uniform"], ans: 2,
      concept: "Continuous waiting time",
      okWhy: "Exponential distribution models waiting time and is memoryless.",
      wrongWhy: "Exponential is the continuous memoryless waiting-time distribution."
    },
    step7SscApp: "Paper-II Statistics (JSO & Statistical Investigator Gr-II only).",
    step8Remember: ["Q₂ = D₅ = P₅₀ = Median.", "QD = (Q₃ − Q₁) / 2.", "Normal: β₂ = 3, skewness = 0."],
    step9QuickTest: [
      { q: "Q₃ − Q₁ is called:", opts: ["Range", "Interquartile Range", "Variance", "Mode"], ans: 1, exp: "IQR." },
      { q: "Deciles divide data into ___ parts.", opts: ["4", "10", "50", "100"], ans: 1, exp: "Deca = 10." },
      { q: "Skewness of symmetric curve:", opts: ["−1", "0", "1", "3"], ans: 1, exp: "Zero skew." }
    ]
  },
  {
    id: "les-fe-accounts-reforms", subject: "FE", title: "[AAO Only] GAAP, Bank Reconciliation, LPG 1991 & FRBM",
    prereqs: ["les-fe-core"], shortGoal: "Learn capital vs revenue items, bank reconciliation, 1991 reforms, and FRBM Act 2003.",
    sessionMin: 15, nextLessonId: "les-qa-frac",
    nextReason: "You finished the full platform syllabus! Jump to Practice or Full-Length Mock Tests.",
    microUnits: [{ id: "mu-far-1", title: "1. Capital vs Revenue & BRS", doneDefault: false }, { id: "mu-far-2", title: "2. LPG 1991, Payment Banks & FRBM Act", doneDefault: false }],
    step1Idea: ["Capital expenditure buys long-term assets (building, machine). Revenue expenditure covers everyday running costs (rent, salary)."],
    hindiNote: "पूंजीगत व्यय (Capital) लंबे समय के लिए संपत्ति बनाता है; राजस्व व्यय (Revenue) रोज़मर्रा के खर्च के लिए होता है।",
    step2Everyday: ["Buying a delivery van is Capital expenditure; buying petrol for it each week is Revenue expenditure."],
    step3HowItWorks: ["Bank Reconciliation Statement (BRS) explains timing differences between Cash Book and Passbook.", "1991 Reforms (LPG): Liberalization, Privatization, Globalization.", "FRBM Act (2003): Fiscal Responsibility and Budget Management — targets lowering fiscal deficit and government debt."],
    whyDetails: "GAAP (Generally Accepted Accounting Principles) keeps financial statements honest and comparable across companies.",
    extraExample: "RRBs = Regional Rural Banks (rural credit). Payment Banks take small deposits & UPI payments but cannot lend loans directly.",
    shortcut: "Long-term benefit (>1 year) = Capital; current year benefit = Revenue.",
    commonMistake: "Thinking Payment Banks can issue credit cards or give loans — they cannot!",
    step4WorkedExamples: [
      { title: "Example 1 (Cap vs Rev)", question: "Monthly office rent is:", steps: ["Recurring current expense → Revenue."], answer: "Revenue expenditure" },
      { title: "Example 2 (LPG)", question: "What does LPG stand for in 1991 reforms?", steps: ["Liberalization, Privatization, Globalization."], answer: "LPG" },
      { title: "Example 3 (FRBM)", question: "Year of FRBM Act?", steps: ["2003."], answer: "2003" }
    ],
    step5YourTurn: {
      q: "Buying factory machinery for 10 years of use is a:", opts: ["Capital expenditure", "Revenue expenditure", "Loss", "Dividend"], ans: 0,
      concept: "Capital vs Revenue",
      okWhy: "Gives benefit over multiple years → Capital expenditure.",
      wrongWhy: "Long-term assets = Capital; daily running costs = Revenue.",
      simplerQ: { q: "LPG reforms began in India in:", opts: ["1975", "1991", "2003"], ans: 1, why: "1991." }
    },
    step6Harder: {
      q: "Which statement is TRUE about Payment Banks in India?", opts: ["Can lend large corporate loans", "Cannot issue loans or credit cards", "Only for farmers", "Unregulated"], ans: 1,
      concept: "Banking types",
      okWhy: "Payment Banks handle deposits/payments/remittances but cannot lend directly.",
      wrongWhy: "Payment Banks are barred from direct lending and credit cards."
    },
    step7SscApp: "Directly matches Paper-III Finance & Economics (AAO / AAcO posts only).",
    step8Remember: ["Capital = long-term; Revenue = recurring.", "BRS matches Cash Book vs Passbook.", "FRBM Act = 2003."],
    step9QuickTest: [
      { q: "BRS reconciles:", opts: ["Cash Book & Passbook", "Tax & GDP", "Sales & Loss", "None"], ans: 0, exp: "Bank timing differences." },
      { q: "FRBM Act was enacted in:", opts: ["1991", "1999", "2003", "2016"], ans: 2, exp: "Fiscal discipline law, 2003." },
      { q: "GAAP stands for:", opts: ["Generally Accepted Accounting Principles", "Global Audit App", "Govt Annual Plan", "None"], ans: 0, exp: "Accounting standards framework." }
    ]
  }
);
