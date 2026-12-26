/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — Reasoning Complete Plain-English Lessons
   Covers: Coding-Decoding, Analogy, Blood Relations, Direction Sense,
           Ranking & Seating, Syllogisms, Venn Diagrams, Statement & Conclusion,
           Mirror & Water Images, Paper Folding & Dice
   ========================================================================== */
window.SSC_LESSONS = window.SSC_LESSONS || [];
window.SSC_LESSONS.push(
  {
    id: "les-re-coding", subject: "RE", title: "Coding-Decoding & Alphabet EJOTY",
    prereqs: [], shortGoal: "Decode shifted letters and number codes fast using A=1 to Z=26.",
    sessionMin: 12, nextLessonId: "les-re-analogy",
    nextReason: "Next, spot word and number relationships in Analogy & Classification.",
    microUnits: [
      { id: "mu-cd-1", title: "1. EJOTY anchor positions", doneDefault: false },
      { id: "mu-cd-2", title: "2. Shift & opposite-letter codes", doneDefault: false }
    ],
    step1Idea: ["Coding hides a word by shifting each letter forward or backward in the alphabet, or replacing it with its number (A=1, B=2, ..., Z=26)."],
    hindiNote: "EJOTY याद रखें: E=5, J=10, O=15, T=20, Y=25। विपरीत अक्षरों का जोड़ हमेशा 27 होता है।",
    step2Everyday: ["Like a secret friend message where every letter moves +1 forward: CAT becomes DBU."],
    step3HowItWorks: ["Use EJOTY: E=5, J=10, O=15, T=20, Y=25.", "Opposite letters always add to 27 (A+Z = 1+26 = 27, B+Y = 2+25 = 27).", "Write the numbers beneath both words to see the shift immediately."],
    whyDetails: "Our brains compare numbers (+2, −1) much faster than alphabet jumps.",
    extraExample: "DOG = 4 + 15 + 7 = 26.",
    shortcut: "Reverse letter number = 27 − forward number.",
    commonMistake: "Forgetting alphabet wrap-around: Z + 1 = A, A − 1 = Z.",
    step4WorkedExamples: [
      { title: "Example 1 (Constant shift)", question: "If PEN → QFO (+1), what is CUP?", steps: ["C+1=D, U+1=V, P+1=Q."], answer: "DVQ" },
      { title: "Example 2 (Letter sum)", question: "If CAT = 24, find BAT.", steps: ["B(2) + A(1) + T(20) = 23."], answer: "23" },
      { title: "Example 3 (Opposite pair)", question: "Opposite of E (5)?", steps: ["27 − 5 = 22 = V."], answer: "V" }
    ],
    step5YourTurn: {
      q: "What position number is the letter O?", opts: ["12", "14", "15", "16"], ans: 2,
      concept: "EJOTY",
      okWhy: "E=5, J=10, O=15, T=20, Y=25.",
      wrongWhy: "Count EJOTY: E(5), J(10), O(15).",
      simplerQ: { q: "Position of E?", opts: ["4", "5", "6"], ans: 1, why: "A=1, B=2, C=3, D=4, E=5." }
    },
    step6Harder: {
      q: "If A→Z, B→Y, what does CAT become?", opts: ["XZG", "XZF", "WZG", "XZH"], ans: 0,
      concept: "Opposite letters (sum=27)",
      okWhy: "C(3)→24(X), A(1)→26(Z), T(20)→7(G) = XZG.",
      wrongWhy: "Subtract each position from 27: 27−3=24(X), 27−1=26(Z), 27−20=7(G)."
    },
    step7SscApp: "2–4 fast scoring questions in Tier-I and Tier-II Reasoning.",
    step8Remember: ["EJOTY = 5, 10, 15, 20, 25.", "Opposite pair sum = 27."],
    step9QuickTest: [
      { q: "Position of T is:", opts: ["18", "19", "20", "21"], ans: 2, exp: "E=5, J=10, O=15, T=20." },
      { q: "If A=1, B=2, what is DOG?", opts: ["24", "26", "28", "30"], ans: 1, exp: "4+15+7 = 26." },
      { q: "Opposite of A is:", opts: ["Y", "Z", "B", "X"], ans: 1, exp: "1+26=27." }
    ]
  },
  {
    id: "les-re-analogy", subject: "RE", title: "Analogy & Odd One Out (Classification)",
    prereqs: ["les-re-coding"], shortGoal: "Match logical pairs and eliminate the odd item confidently.",
    sessionMin: 10, nextLessonId: "les-re-blood",
    nextReason: "Next, solve family puzzles with Blood Relations.",
    microUnits: [
      { id: "mu-an-1", title: "1. Word relation sentences", doneDefault: false },
      { id: "mu-an-2", title: "2. Number & odd-one-out checks", doneDefault: false }
    ],
    step1Idea: ["Analogy asks: 'A relates to B in the same way C relates to ___?' Odd One Out gives 4 items where 3 share a rule and 1 breaks it."],
    hindiNote: "समानता (Analogy) = A:B जैसा रिश्ता C:? में खोजें। Odd One Out = 4 में से अलग पहचानें।",
    step2Everyday: ["Doctor : Hospital :: Teacher : School (Person : Workplace)."],
    step3HowItWorks: ["Make a short exact sentence for A:B.", "Check order (Worker : Tool is NOT Tool : Worker).", "For numbers check squares, cubes, primes, and digit sums."],
    whyDetails: "A clear sentence stops you from picking loosely related trap options.",
    extraExample: "Odd one out: 8, 27, 64, 49 → 49 is a square (7²); others are cubes.",
    shortcut: "Test cube/square/prime first on numeric questions.",
    commonMistake: "Reversing the pair order.",
    step4WorkedExamples: [
      { title: "Example 1 (Word)", question: "India : New Delhi :: Japan : ?", steps: ["Country : Capital → Tokyo."], answer: "Tokyo" },
      { title: "Example 2 (Number)", question: "4 : 16 :: 7 : ?", steps: ["n : n² → 7² = 49."], answer: "49" },
      { title: "Example 3 (Odd one out)", question: "Odd: Apple, Mango, Potato, Banana.", steps: ["3 are fruits; Potato is a vegetable."], answer: "Potato" }
    ],
    step5YourTurn: {
      q: "Book : Read :: Food : ?", opts: ["Cook", "Eat", "Buy", "Plate"], ans: 1,
      concept: "Object : Action",
      okWhy: "You read a book; you eat food.",
      wrongWhy: "Match the exact action used on the object.",
      simplerQ: { q: "Cow : Milk :: Hen : ?", opts: ["Water", "Egg", "Grass"], ans: 1, why: "A cow gives milk; a hen gives eggs." }
    },
    step6Harder: {
      q: "Odd one out: 27, 64, 125, 144.", opts: ["27", "64", "125", "144"], ans: 3,
      concept: "Cubes vs Square",
      okWhy: "27(3³), 64(4³), 125(5³) are cubes; 144(12²) is only a square.",
      wrongWhy: "Check cube roots: 3³=27, 4³=64, 5³=125. 144 is 12²."
    },
    step7SscApp: "3–5 questions in every Tier-I Reasoning paper.",
    step8Remember: ["Write a precise link sentence.", "Check squares, cubes & primes for numbers."],
    step9QuickTest: [
      { q: "5 : 25 :: 9 : ?", opts: ["18", "36", "81", "90"], ans: 2, exp: "9² = 81." },
      { q: "Odd: 2, 3, 5, 9.", opts: ["2", "3", "5", "9"], ans: 3, exp: "9 is composite; others prime." },
      { q: "Pen : Write :: Knife : ?", opts: ["Sharp", "Cut", "Steel", "Kitchen"], ans: 1, exp: "Tool : Action." }
    ]
  },
  {
    id: "les-re-blood", subject: "RE", title: "Blood Relations — Simple Family Trees",
    prereqs: ["les-re-analogy"], shortGoal: "Solve family relation questions without guessing by drawing a tiny tree.",
    sessionMin: 10, nextLessonId: "les-re-dir",
    nextReason: "Next, track left/right turns with Direction Sense.",
    microUnits: [
      { id: "mu-br-1", title: "1. Drawing + / − symbols", doneDefault: false },
      { id: "mu-br-2", title: "2. Solving 'pointing to' puzzles", doneDefault: false }
    ],
    step1Idea: ["Use simple marks: Male (+), Female (−), Spouse (=), Brother/Sister (—), Parent above child (↓)."],
    hindiNote: "पुरुष के लिए (+), महिला के लिए (−), पति-पत्नी (=), भाई-बहन (—)।",
    step2Everyday: ["My mother's brother is my maternal uncle (mama). My father's sister is my paternal aunt (bua)."],
    step3HowItWorks: ["Break 'pointing to' sentences starting from the word 'MY'.", "Move step by step up or down generations.", "Never assume gender from a name."],
    whyDetails: "A sketch removes memory overload so you can read the final link directly.",
    extraExample: "'Only son of my father' (when speaker is male) = himself!",
    shortcut: "Mother's husband = Father. Father's wife = Mother.",
    commonMistake: "Assuming gender from an unfamiliar name.",
    step4WorkedExamples: [
      { title: "Example 1 (Pointing)", question: "Priya says: 'He is the only son of my mother's husband.' Relation?", steps: ["Mother's husband = Father.", "Father's only son = Priya's Brother."], answer: "Brother" },
      { title: "Example 2 (Tree)", question: "A is brother of B. B is sister of C. C is father of D. A to D?", steps: ["A, B, C are siblings; A is male.", "D's father's brother = Uncle."], answer: "Uncle" },
      { title: "Example 3 (Spouse)", question: "P is married to Q. R is Q's sister. P is brother of S. R is Q's ___.", steps: ["Directly stated: Sister."], answer: "Sister" }
    ],
    step5YourTurn: {
      q: "Your mother's only daughter's brother is your:", opts: ["Father", "Brother", "Uncle", "Cousin"], ans: 1,
      concept: "Work from 'your'",
      okWhy: "Mother's daughter = you (if female) or sister. Her brother = your Brother.",
      wrongWhy: "Break into steps: Mother's only daughter → you/sister → her brother = Brother.",
      simplerQ: { q: "Your father's brother is your:", opts: ["Uncle", "Grandfather", "Brother"], ans: 0, why: "Father's brother = Paternal Uncle." }
    },
    step6Harder: {
      q: "Pointing to a photo, Rahul says 'She is the daughter of my grandfather's only son.' She is Rahul's:", opts: ["Mother", "Aunt", "Sister", "Daughter"], ans: 2,
      concept: "Chain from 'my'",
      okWhy: "Grandfather's only son = Rahul's father. Father's daughter = Rahul's Sister.",
      wrongWhy: "Replace 'grandfather's only son' with 'father'. Father's daughter = Sister."
    },
    step7SscApp: "1–2 guaranteed questions in Tier-I/II.",
    step8Remember: ["Start from 'MY'.", "Never guess gender from a name."],
    step9QuickTest: [
      { q: "Mother's father is:", opts: ["Uncle", "Maternal Grandfather", "Brother", "Cousin"], ans: 1, exp: "Maternal grandfather (nana)." },
      { q: "Brother's wife is:", opts: ["Aunt", "Sister-in-law", "Mother", "Niece"], ans: 1, exp: "Sister-in-law (bhabhi)." },
      { q: "Father's only son's wife for a daughter is:", opts: ["Sister", "Sister-in-law", "Aunt", "Mother"], ans: 1, exp: "Brother's wife = sister-in-law." }
    ]
  },
  {
    id: "les-re-dir", subject: "RE", title: "Direction Sense & Shadows",
    prereqs: [], shortGoal: "Track compass turns, shortest distance, and morning/evening shadows.",
    sessionMin: 10, nextLessonId: "les-re-seat",
    nextReason: "Next, solve linear ranking and circular seating puzzles.",
    microUnits: [
      { id: "mu-dr-1", title: "1. Compass N-S-E-W & turns", doneDefault: false },
      { id: "mu-dr-2", title: "2. Shortest distance & shadow trick", doneDefault: false }
    ],
    step1Idea: ["Draw a cross: North up, South down, East right, West left."],
    hindiNote: "उत्तर ऊपर, दक्षिण नीचे, पूर्व दाएँ, पश्चिम बाएँ। सुबह परछाई पश्चिम में पड़ती है।",
    step2Everyday: ["In the morning the sun is in the East, so your shadow falls behind you to the West."],
    step3HowItWorks: ["Track net East−West (ΔX) and North−South (ΔY).", "Shortest distance = √(ΔX² + ΔY²).", "4 left or 4 right turns bring you back to your starting direction."],
    whyDetails: "Perpendicular paths form a right triangle, so Pythagoras gives the direct line.",
    extraExample: "6 km North + 8 km East = √(36+64) = 10 km.",
    shortcut: "Opposite turns (1 Left + 1 Right) cancel out!",
    commonMistake: "Turning right while facing South points WEST (opposite of facing North).",
    step4WorkedExamples: [
      { title: "Example 1 (Pythagoras)", question: "Walk 3 km North, then 4 km East. Distance from start?", steps: ["√(3² + 4²) = √25 = 5 km."], answer: "5 km" },
      { title: "Example 2 (Turns)", question: "Face North, turn Right, turn Right. Facing?", steps: ["North → East → South."], answer: "South" },
      { title: "Example 3 (Shadow)", question: "Morning walk, shadow falls to your LEFT. Facing?", steps: ["Morning shadow = West. If West is your left, you face North."], answer: "North" }
    ],
    step5YourTurn: {
      q: "You face East and turn Left. Which direction now?", opts: ["North", "South", "East", "West"], ans: 0,
      concept: "Left = anti-clockwise 90°",
      okWhy: "East turned anti-clockwise 90° faces North.",
      wrongWhy: "Imagine facing East (right on paper). Your left hand points UP = North.",
      simplerQ: { q: "Opposite of North is:", opts: ["East", "West", "South"], ans: 2, why: "South is opposite North." }
    },
    step6Harder: {
      q: "Walk 6 km South, then 8 km West. Shortest distance from start?", opts: ["10 km", "12 km", "14 km", "2 km"], ans: 0,
      concept: "6-8-10 triplet",
      okWhy: "√(6² + 8²) = √100 = 10 km.",
      wrongWhy: "Use Pythagoras: √(36 + 64) = 10 km."
    },
    step7SscApp: "1–2 easy scoring questions in Tier-I/II.",
    step8Remember: ["Morning shadow = West; Evening shadow = East.", "Cancel matching Left/Right turns."],
    step9QuickTest: [
      { q: "Evening sun is in the:", opts: ["North", "South", "East", "West"], ans: 3, exp: "Sun sets in the West." },
      { q: "Face South, turn Right →", opts: ["East", "West", "North", "South"], ans: 1, exp: "South's right is West." },
      { q: "12 km N + 5 km E = ?", opts: ["13 km", "15 km", "17 km", "7 km"], ans: 0, exp: "5-12-13 triplet." }
    ]
  },
  {
    id: "les-re-seat", subject: "RE", title: "Ranking & Seating Arrangement",
    prereqs: ["les-re-dir"], shortGoal: "Solve row ranking with Total = L + R − 1 and simple circular tables.",
    sessionMin: 12, nextLessonId: "les-re-syl",
    nextReason: "Next, master logical deductions with Syllogisms.",
    microUnits: [
      { id: "mu-st-1", title: "1. Row ranking formula", doneDefault: false },
      { id: "mu-st-2", title: "2. Circular facing-centre rule", doneDefault: false }
    ],
    step1Idea: ["If Ravi is counted from the left AND from the right, he gets counted twice — so subtract 1 to get the true total."],
    hindiNote: "कुल लोग = बाएँ से स्थान + दाएँ से स्थान − 1।",
    step2Everyday: ["In a queue of 5, the middle person is 3rd from front and 3rd from back: 3 + 3 − 1 = 5."],
    step3HowItWorks: ["Total = Left + Right − 1.", "Facing centre of a circle: Right = anti-clockwise, Left = clockwise.", "Always place the person with the most clues first."],
    whyDetails: "Subtracting 1 removes the double-count of the same person.",
    extraExample: "14th from left, 19th from right → 14 + 19 − 1 = 32 people.",
    shortcut: "Other side position = Total − Given + 1.",
    commonMistake: "Forgetting to subtract 1.",
    step4WorkedExamples: [
      { title: "Example 1 (Total)", question: "10th from left, 15th from right. Total?", steps: ["10 + 15 − 1 = 24."], answer: "24" },
      { title: "Example 2 (Reverse rank)", question: "In 40 students, Amit is 12th from top. From bottom?", steps: ["40 − 12 + 1 = 29th."], answer: "29th" },
      { title: "Example 3 (Circle)", question: "4 friends sit facing centre. N is North, E is East. Who is to N's right?", steps: ["Facing centre, Right = anti-clockwise → West."], answer: "West" }
    ],
    step5YourTurn: {
      q: "Sita is 7th from left and 8th from right. Total students?", opts: ["14", "15", "16", "13"], ans: 0,
      concept: "L + R − 1",
      okWhy: "7 + 8 − 1 = 14.",
      wrongWhy: "Add both positions and subtract 1: 7 + 8 − 1 = 14.",
      simplerQ: { q: "In a row of 3, middle person's rank from left?", opts: ["1st", "2nd", "3rd"], ans: 1, why: "2nd from left and 2nd from right." }
    },
    step6Harder: {
      q: "In a class of 30, Mohan is 11th from the top. His rank from the bottom?", opts: ["19th", "20th", "21st", "18th"], ans: 1,
      concept: "Total − Rank + 1",
      okWhy: "30 − 11 + 1 = 20th.",
      wrongWhy: "30 − 11 = 19 students below him, so he is 20th from bottom."
    },
    step7SscApp: "Regular 1–2 questions in Tier-I/II.",
    step8Remember: ["Total = L + R − 1.", "Facing centre: Right = anti-clockwise."],
    step9QuickTest: [
      { q: "5th from left, 5th from right → total?", opts: ["8", "9", "10", "11"], ans: 1, exp: "5+5−1 = 9." },
      { q: "Total 20, rank 6th from top → from bottom?", opts: ["14th", "15th", "16th", "13th"], ans: 1, exp: "20−6+1 = 15th." },
      { q: "Why subtract 1?", opts: ["Random rule", "Person counted twice", "To add teacher", "None"], ans: 1, exp: "Avoids double counting." }
    ]
  },
  {
    id: "les-re-syl", subject: "RE", title: "Syllogism — Circle Logic Without Guessing",
    prereqs: [], shortGoal: "Test 'All, Some, No' statements strictly using Venn circles.",
    sessionMin: 15, nextLessonId: "les-re-venn",
    nextReason: "Next, represent real-world groups with Venn Diagrams.",
    microUnits: [
      { id: "mu-sy-1", title: "1. Drawing All / Some / No circles", doneDefault: false },
      { id: "mu-sy-2", title: "2. Definite vs possible conclusions", doneDefault: false }
    ],
    step1Idea: ["A conclusion is TRUE only if it MUST be true in EVERY possible circle drawing of the statements."],
    hindiNote: "निष्कर्ष तभी सही है जब वह हर संभव वेन आरेख (diagram) में सही हो।",
    step2Everyday: ["'All dogs are animals' means the Dog circle sits completely INSIDE the Animal circle."],
    step3HowItWorks: ["All A are B → A inside B.", "Some A are B → A overlaps B.", "No A is B → A and B completely separate.", "Never assume outside real-world facts."],
    whyDetails: "Logic checks structure only — even silly sentences follow the same circle rules.",
    extraExample: "All cats are dogs + Some dogs are lions does NOT force cats and lions to touch.",
    shortcut: "If you can draw ONE valid diagram where a conclusion fails, reject it!",
    commonMistake: "Thinking 'Some A are B' guarantees 'Some A are NOT B'. It does not!",
    step4WorkedExamples: [
      { title: "Example 1 (All + All)", question: "All A are B. All B are C. Conclusion: All A are C?", steps: ["A inside B inside C → Yes!"], answer: "Follows" },
      { title: "Example 2 (No forced link)", question: "All A are B. Some B are C. Conclusion: Some A are C?", steps: ["C can touch only the B-outside-A part → Not forced."], answer: "Does NOT follow" },
      { title: "Example 3 (No)", question: "All A are B. No B is C. Conclusion: No A is C?", steps: ["A is inside B and C cannot touch B → A cannot touch C."], answer: "Follows" }
    ],
    step5YourTurn: {
      q: "All apples are fruits. Some fruits are sweet. Must some apples be sweet?", opts: ["Yes, always", "No, not forced", "All apples are sweet", "None"], ans: 1,
      concept: "Minimum overlap",
      okWhy: "The sweet fruits could all be non-apples (e.g. mangoes).",
      wrongWhy: "Draw Sweet overlapping Fruits outside the Apple circle — valid counterexample!",
      simplerQ: { q: "All roses are flowers. Is every rose a flower?", opts: ["Yes", "No", "Maybe"], ans: 0, why: "Rose circle is inside Flower circle." }
    },
    step6Harder: {
      q: "No pen is pencil. All pencils are books. Conclusion: Some books are NOT pens?", opts: ["Follows", "Does NOT follow", "Either-or", "Cannot say"], ans: 0,
      concept: "Negative transfer",
      okWhy: "The pencil part of books cannot touch pens → some books are definitely not pens.",
      wrongWhy: "Pencils are inside books and completely banned from pens."
    },
    step7SscApp: "2–3 tricky questions in Tier-I/II.",
    step8Remember: ["Must hold in ALL valid diagrams.", "Test counterexamples to avoid traps."],
    step9QuickTest: [
      { q: "All X are Y implies:", opts: ["All Y are X", "Some Y are X", "No Y is X", "None"], ans: 1, exp: "X sits inside Y, so that part of Y is X." },
      { q: "No A is B implies:", opts: ["No B is A", "Some A are B", "All B are A", "None"], ans: 0, exp: "Symmetric separation." },
      { q: "Check Syllogisms using:", opts: ["Memory", "Venn diagrams", "Opinions", "Guessing"], ans: 1, exp: "Venn circles show forced vs possible." }
    ]
  },
  {
    id: "les-re-venn", subject: "RE", title: "Logical Venn Diagrams",
    prereqs: ["les-re-syl"], shortGoal: "Classify three groups accurately into nested, overlapping, or separate circles.",
    sessionMin: 10, nextLessonId: "les-re-stat",
    nextReason: "Next, sharpen critical reading with Statement & Conclusion.",
    microUnits: [
      { id: "mu-vn-1", title: "1. Testing 'All / Some / No' pairs", doneDefault: false }
    ],
    step1Idea: ["Check each pair of words: Are ALL of A inside B? Do SOME overlap? Or is there NO overlap?"],
    hindiNote: "तीन शब्दों के बीच 'सभी', 'कुछ' या 'कोई नहीं' का रिश्ता देखें।",
    step2Everyday: ["Dogs, Pets, Cars: some dogs are pets (overlap), and cars are completely separate."],
    step3HowItWorks: ["Test (A,B), (B,C), (A,C) separately.", "Match the exact 3-circle diagram."],
    whyDetails: "Pairwise checking avoids guessing the whole picture at once.",
    extraExample: "India, Asia, World → 3 nested circles (concentric).",
    shortcut: "Profession + hobby + gender usually make 3 intersecting circles.",
    commonMistake: "Making 'Women' and 'Doctors' completely separate instead of overlapping.",
    step4WorkedExamples: [
      { title: "Example 1 (Nested)", question: "Delhi, India, Asia.", steps: ["Delhi ⊂ India ⊂ Asia → 3 concentric circles."], answer: "Nested" },
      { title: "Example 2 (Separate)", question: "Bus, Apple, Chair.", steps: ["No overlap between any pair."], answer: "3 separate" },
      { title: "Example 3 (Partial)", question: "Doctors, Fathers, Singers.", steps: ["Any pair can overlap."], answer: "3 overlapping" }
    ],
    step5YourTurn: {
      q: "Represent: Lions, Animals, Tables.", opts: ["3 nested", "Lions inside Animals, Tables separate", "3 separate", "3 overlapping"], ans: 1,
      concept: "Pairwise check",
      okWhy: "All lions are animals; tables are separate.",
      wrongWhy: "Lions sit inside Animals, and Tables touch neither.",
      simplerQ: { q: "Do 'Cats' and 'Dogs' overlap?", opts: ["Yes", "No"], ans: 1, why: "A cat cannot be a dog." }
    },
    step6Harder: {
      q: "Represent: Mothers, Women, Engineers.", opts: ["Mothers inside Women; Engineers overlaps both", "3 nested", "3 separate", "Mothers separate"], ans: 0,
      concept: "All + Some",
      okWhy: "Every mother is a woman; some mothers and some non-mother women are engineers.",
      wrongWhy: "Mothers ⊂ Women, and Engineers crosses both."
    },
    step7SscApp: "1–2 easy questions in Tier-I.",
    step8Remember: ["Check every pair one by one."],
    step9QuickTest: [
      { q: "Seconds, Minutes, Hours:", opts: ["3 separate", "3 nested", "3 overlapping", "None"], ans: 1, exp: "Nested time units." },
      { q: "Earth, Moon, Sun:", opts: ["3 separate", "3 nested", "2 overlap", "None"], ans: 0, exp: "Distinct bodies." },
      { q: "Men, Brothers, Teachers:", opts: ["Brothers ⊂ Men; Teachers overlaps", "3 separate", "3 nested", "None"], ans: 0, exp: "All brothers are men." }
    ]
  },
  {
    id: "les-re-stat", subject: "RE", title: "Statement, Conclusion & Critical Thinking",
    prereqs: ["les-re-venn"], shortGoal: "Separate strict logical facts from extreme opinions.",
    sessionMin: 10, nextLessonId: "les-re-mirror",
    nextReason: "Now practice visual reasoning with Mirror & Water Images.",
    microUnits: [{ id: "mu-sc-1", title: "1. Spotting extreme words", doneDefault: false }],
    step1Idea: ["Accept the given statement as 100% true — even if unusual. Only accept conclusions directly supported by it."],
    hindiNote: "दिए गए कथन को पूरी तरह सच मानें; केवल वही निष्कर्ष चुनें जो सीधे उसी से निकले।",
    step2Everyday: ["Statement: 'Ravi studied hard and passed.' Valid: 'Hard work helped Ravi pass.' Invalid: 'Ravi is the topper of India.'"],
    step3HowItWorks: ["Watch out for extreme words: ONLY, ALWAYS, NEVER, ALL.", "Ask: 'Could the statement be true while this conclusion is false?'"],
    whyDetails: "Logic requires certainty, not probability or personal belief.",
    extraExample: "'Walking improves health' does NOT prove 'Only walking improves health'.",
    shortcut: "Reject conclusions that add brand-new facts not mentioned in the statement.",
    commonMistake: "Using outside knowledge to approve an unstated conclusion.",
    step4WorkedExamples: [
      { title: "Example 1 (Extreme trap)", question: "S: Solar power reduces bills. C: Everyone must buy solar.", steps: ["'Everyone must' is extreme and unstated."], answer: "Does NOT follow" },
      { title: "Example 2 (Direct)", question: "S: All trains are late today. C: Train X is late today.", steps: ["Directly implied."], answer: "Follows" },
      { title: "Example 3 (Scope)", question: "S: Reading builds vocabulary. C: Reading builds math speed.", steps: ["Unrelated skill."], answer: "Does NOT follow" }
    ],
    step5YourTurn: {
      q: "S: Daily practice improves speed. C: ONLY daily practice improves speed.", opts: ["Follows", "Does NOT follow"], ans: 1,
      concept: "Extreme word 'ONLY'",
      okWhy: "'ONLY' rules out other methods, which the statement never claimed.",
      wrongWhy: "Watch for extreme words like 'ONLY', 'ALL', 'NEVER'.",
      simplerQ: { q: "Which word is usually a red flag in conclusions?", opts: ["May", "Sometimes", "Always"], ans: 2, why: "'Always' leaves zero exceptions." }
    },
    step6Harder: {
      q: "S: City buses are overcrowded at 9 AM. C: City transport should add more 9 AM buses.", opts: ["Strong course of action", "Illogical", "Unrelated", "False"], ans: 0,
      concept: "Practical action",
      okWhy: "Directly addresses the stated crowding problem.",
      wrongWhy: "Adding buses directly solves overcrowding at 9 AM."
    },
    step7SscApp: "Increasingly common in Tier-II Reasoning.",
    step8Remember: ["Stick strictly to the statement.", "Distrust ONLY / ALWAYS / NEVER."],
    step9QuickTest: [
      { q: "Should you add outside facts in Statement-Conclusion?", opts: ["Yes", "No", "Sometimes", "Always"], ans: 1, exp: "Judge only from the given text." },
      { q: "S: Most students passed. C: All students passed.", opts: ["Follows", "Does NOT follow"], ans: 1, exp: "Most ≠ All." },
      { q: "S: No rain today. C: It did not rain today.", opts: ["Follows", "Does NOT follow"], ans: 0, exp: "Direct restatement." }
    ]
  },
  {
    id: "les-re-mirror", subject: "RE", title: "Mirror & Water Images",
    prereqs: [], shortGoal: "Flip letters, digits, and arrows accurately left-right vs top-bottom.",
    sessionMin: 10, nextLessonId: "les-re-paper",
    nextReason: "Finish Reasoning with Paper Folding & Dice!",
    microUnits: [{ id: "mu-mw-1", title: "1. Mirror (L↔R) vs Water (T↔B)", doneDefault: false }],
    step1Idea: ["A vertical mirror flips LEFT ↔ RIGHT. Water below flips TOP ↔ BOTTOM."],
    hindiNote: "दर्पण (Mirror) = बायाँ ↔ दायाँ पलटता है। जल (Water) = ऊपर ↔ नीचे पलटता है।",
    step2Everyday: ["In a bathroom mirror, your right hand waves from the right side facing you — words look backwards!"],
    step3HowItWorks: ["Mirror: order of letters reverses AND each letter flips left-right.", "Water: order stays left-to-right; each letter flips upside-down.", "Symmetric mirror capitals: A, H, I, M, O, T, U, V, W, X, Y."],
    whyDetails: "Reflection mirrors perpendicular to the mirror surface.",
    extraExample: "Clock time 3:00 in mirror → 11:60 − 3:00 = 9:00.",
    shortcut: "Pick ONE asymmetric corner/arrow and eliminate options instantly.",
    commonMistake: "Reversing letter order in a WATER image (water keeps left-to-right order!).",
    step4WorkedExamples: [
      { title: "Example 1 (Order)", question: "Mirror image of 'MOT'?", steps: ["Order reverses to T-O-M; all 3 letters are symmetric."], answer: "TOM" },
      { title: "Example 2 (Clock)", question: "Mirror time of 4:20?", steps: ["11:60 − 4:20 = 7:40."], answer: "7:40" },
      { title: "Example 3 (Water)", question: "Does letter order reverse in water image?", steps: ["No! Water flips top↔bottom only."], answer: "No" }
    ],
    step5YourTurn: {
      q: "Which reflection flips LEFT ↔ RIGHT?", opts: ["Water image", "Vertical mirror", "Rotation", "None"], ans: 1,
      concept: "Mirror vs Water",
      okWhy: "Vertical mirror reverses left and right.",
      wrongWhy: "Mirror = L↔R; Water = T↔B.",
      simplerQ: { q: "Which letter looks identical in a mirror?", opts: ["B", "F", "A"], ans: 2, why: "A is left-right symmetric." }
    },
    step6Harder: {
      q: "A clock shows 8:15. Mirror image time?", opts: ["3:45", "4:45", "3:15", "2:45"], ans: 0,
      concept: "11:60 − Time",
      okWhy: "11:60 − 8:15 = 3:45.",
      wrongWhy: "Subtract hours from 11 and minutes from 60: 11−8=3, 60−15=45 → 3:45."
    },
    step7SscApp: "2–3 very fast non-verbal questions in Tier-I/II.",
    step8Remember: ["Mirror = L↔R + reversed order.", "Water = T↔B + same order.", "Mirror clock = 11:60 − time."],
    step9QuickTest: [
      { q: "Mirror clock of 10:00?", opts: ["1:00", "2:00", "3:00", "11:00"], ans: 1, exp: "12:00 − 10:00 = 2:00." },
      { q: "Mirror-symmetric letter:", opts: ["J", "M", "L", "R"], ans: 1, exp: "M stays M." },
      { q: "Water flips:", opts: ["Left↔Right", "Top↔Bottom", "Diagonal", "None"], ans: 1, exp: "Vertical flip." }
    ]
  },
  {
    id: "les-re-paper", subject: "RE", title: "Paper Folding, Dice & Embedded Figures",
    prereqs: ["les-re-mirror"], shortGoal: "Visualize folded punches, opposite dice faces, and hidden shapes.",
    sessionMin: 12, nextLessonId: "les-en-sva",
    nextReason: "Great work! You have finished Reasoning — continue to English Comprehension.",
    microUnits: [{ id: "mu-pf-1", title: "1. Unfolding multiplies punches", doneDefault: false }, { id: "mu-pf-2", title: "2. Opposite dice faces", doneDefault: false }],
    step1Idea: ["Unfolding paper reverses the last fold like a mirror. On dice, two faces touching each other can NEVER be opposites."],
    hindiNote: "कागज खोलते समय हर मोड़ पर दर्पण छवि बनती है। पासे पर पड़ोसी सतह कभी विपरीत नहीं होती।",
    step2Everyday: ["Fold a paper in half and punch 1 hole — open it and you see 2 mirrored holes."],
    step3HowItWorks: ["Folded twice → 4 layers → 1 punch makes 4 holes.", "Dice with 1 common face: list remaining faces clockwise to pair opposites.", "Standard dice: opposite faces add to 7 (1↔6, 2↔5, 3↔4)."],
    whyDetails: "Each crease acts like a mirror line when unfolded.",
    extraExample: "Dice (1,2,3) and (1,4,5) clockwise from 1 → 2↔4, 3↔5, 1↔6.",
    shortcut: "Eliminate any dice option showing an adjacent face as opposite.",
    commonMistake: "Thinking a hole near the fold moves to the outer edge when unfolded.",
    step4WorkedExamples: [
      { title: "Example 1 (Standard dice)", question: "Opposite of 2 on a standard die?", steps: ["7 − 2 = 5."], answer: "5" },
      { title: "Example 2 (2 folds)", question: "Fold paper into quarters and punch 1 hole. Holes when opened?", steps: ["4 layers × 1 = 4 holes."], answer: "4" },
      { title: "Example 3 (Common face)", question: "1→2→3 and 1→4→5. Opposite of 3?", steps: ["Matching position: 3 ↔ 5."], answer: "5" }
    ],
    step5YourTurn: {
      q: "On a standard die, opposite of 1 is:", opts: ["2", "4", "5", "6"], ans: 3,
      concept: "Standard die sum = 7",
      okWhy: "1 + 6 = 7.",
      wrongWhy: "Standard dice opposites always sum to 7.",
      simplerQ: { q: "A die has how many faces?", opts: ["4", "6", "8"], ans: 1, why: "A cube has 6 faces." }
    },
    step6Harder: {
      q: "Two adjacent faces of 3 are 1 and 2. Which CANNOT be opposite 3?", opts: ["4", "5", "6", "1"], ans: 3,
      concept: "Adjacent ≠ Opposite",
      okWhy: "1 touches 3, so it cannot be opposite 3.",
      wrongWhy: "Adjacent faces never oppose each other."
    },
    step7SscApp: "3–4 quick visual questions in Tier-I/II.",
    step8Remember: ["Each unfold mirrors the punch.", "Adjacent dice faces are never opposite."],
    step9QuickTest: [
      { q: "1 fold + 1 punch = ___ holes.", opts: ["1", "2", "3", "4"], ans: 1, exp: "2 layers." },
      { q: "2 folds + 1 punch = ___ holes.", opts: ["2", "3", "4", "8"], ans: 2, exp: "4 layers." },
      { q: "Standard die opposite of 4?", opts: ["1", "2", "3", "5"], ans: 2, exp: "7−4=3." }
    ]
  }
);
