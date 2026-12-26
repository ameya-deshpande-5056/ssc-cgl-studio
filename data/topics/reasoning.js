/* General Intelligence & Reasoning — Pattern & Visual Atlas */
window.SSC_TOPICS_PARTS = window.SSC_TOPICS_PARTS || {};
window.SSC_TOPICS_PARTS.RE = [
  {
    id: "re-series", subject: "RE", tier: "Tier-I & II", status: "Core", estMin: 25,
    title: "Number & Letter Series",
    summary: "Difference-of-difference, n²±k, n³±k, prime gaps, and alternating series.",
    coreRule: "Always compute first differences; if not obvious, compute second differences immediately.",
    steps: [
      "Check if growth is gradual (+/−) or explosive (×/n²/n³).",
      "For alternating patterns, split odd-positioned and even-positioned terms."
    ],
    shortcut: "Keep 1²–30² and 1³–15³ at fingertips — 70% of SSC series sit within ±1 or ±n of them.",
    trap: "Missing ×n + k patterns when numbers jump steeply.",
    workedExample: {
      q: "Find next term: 2, 6, 12, 20, 30, ?",
      solution: "Differences: +4, +6, +8, +10 → next +12 → 42. (Also n(n+1): 6×7 = 42.)"
    }
  },
  {
    id: "re-coding", subject: "RE", tier: "Tier-I & II", status: "Core", estMin: 20,
    title: "Coding-Decoding & EJOTY",
    summary: "Shift ciphers, opposite-letter pairs (sum = 27), and position-sum coding.",
    coreRule: "E=5, J=10, O=15, T=20, Y=25. Reverse letter index = 27 − forward index.",
    steps: [
      "Write numeric positions below both words to spot shifts immediately.",
      "Check constant shift, +1/+2/+3 progressive shift, reverse-word shift, and opposite pairs."
    ],
    shortcut: "Memorize anchor pairs: AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN.",
    trap: "Forgetting wrap-around (Z + 1 = A, A − 1 = Z).",
    workedExample: {
      q: "If CAT → 24 (3+1+20), what is DOG?",
      solution: "D(4) + O(15) + G(7) = 26."
    }
  },
  {
    id: "re-analogy", subject: "RE", tier: "Tier-I & II", status: "Core", estMin: 20,
    title: "Analogy & Odd One Out",
    summary: "Semantic, numeric, and alphanumeric triad classification.",
    coreRule: "Form a precise relationship sentence for pair A:B before scanning options.",
    steps: [
      "Check squares/cubes/primes/digit-sums in numeric triads.",
      "In word analogies, verify order (e.g., Country:Capital vs Capital:Country)."
    ],
    shortcut: "When stuck on big numbers, test digit-sum and divisibility by 3, 7, 11.",
    trap: "Choosing a reversed pair that swaps cause and effect.",
    workedExample: {
      q: "Odd one out: 27, 64, 125, 144",
      solution: "27(3³), 64(4³), 125(5³) are perfect cubes; 144(12²) is only a square."
    }
  },
  {
    id: "re-syl", subject: "RE", tier: "Tier-I & II", status: "Core", estMin: 25, vizId: "venn_syllogism",
    title: "Syllogism & Logical Deduction",
    summary: "All / Some / No / Some-Not rules, Either-Or conditions, and Possibility cases.",
    coreRule: "A conclusion is DEFINITELY TRUE only if it holds in ALL valid Venn diagrams.",
    steps: [
      "Draw the minimum-overlap Venn diagram first.",
      "Check negative conclusions by trying to draw a counter-example diagram."
    ],
    shortcut: "Either–Or requires: (1) Same two terms, (2) Both individually false, (3) One + and one − (Some+No, Some+Some not, All+Some not).",
    trap: "Treating 'Some A are B' as implying 'Some A are NOT B' (false!).",
    workedExample: {
      q: "All cats are dogs. Some dogs are lions. Conclusion: Some cats are lions?",
      solution: "No direct overlap forced between cats and lions → Does NOT follow definitely."
    }
  },
  {
    id: "re-venn", subject: "RE", tier: "Tier-I & II", status: "Core", estMin: 15, vizId: "venn_syllogism",
    title: "Logical Venn Diagrams",
    summary: "Nested, overlapping, and completely separate (no overlap) set classification.",
    coreRule: "Test inclusion strictly: 'Is every X necessarily a Y?'",
    steps: [
      "Check pairwise relations: (A,B), (B,C), (A,C).",
      "Match against the 10 standard 3-circle topologies."
    ],
    shortcut: "Profession overlaps (Doctor, Father, Singer) usually form 3 intersecting circles.",
    trap: "Confusing 'All Engineers are Graduates' with disjoint circles.",
    workedExample: {
      q: "Represent: Dogs, Pets, Cars.",
      solution: "Dogs and Pets overlap (some dogs are pets); Cars is completely disjoint."
    }
  },
  {
    id: "re-dir", subject: "RE", tier: "Tier-I & II", status: "Core", estMin: 20,
    title: "Direction Sense & Shadows",
    summary: "Compass turns, Pythagoras shortest distance, and morning/evening shadow traps.",
    coreRule: "Morning (East sun) → shadow falls WEST. Evening (West sun) → shadow falls EAST.",
    steps: [
      "Track net displacement: ΔX = East − West, ΔY = North − South.",
      "Shortest distance = √(ΔX² + ΔY²)."
    ],
    shortcut: "4 left or 4 right turns = original direction. Opposite turns cancel out.",
    trap: "Right turn while facing South points WEST (opposite of North's right!).",
    workedExample: {
      q: "A walks 6 km North, then 8 km East. Distance from start?",
      solution: "√(6² + 8²) = √100 = 10 km (North-East)."
    }
  },
  {
    id: "re-seat", subject: "RE", tier: "Tier-I & II", status: "Core", estMin: 25, vizId: "seating_circle",
    title: "Seating Arrangement & Ranking",
    summary: "Linear rows, circular tables (facing centre vs outward), and floor puzzles.",
    coreRule: "Facing Centre: Right = Anti-clockwise, Left = Clockwise. Facing Out: flipped!",
    steps: [
      "Anchor the clue with the MOST fixed connections first.",
      "Keep 'immediate left/right' separate from 'second to the left'."
    ],
    shortcut: "Linear ranking: Total = Left + Right − 1.",
    trap: "Assuming 'between A and B' fixes their order (always test both A–B and B–A).",
    workedExample: {
      q: "Ravi is 14th from the left and 19th from the right in a row. How many people are there?",
      solution: "Total = 14 + 19 − 1 = 32."
    }
  },
  {
    id: "re-clock", subject: "RE", tier: "Tier-I & II", status: "Core", estMin: 20, vizId: "clock_angle",
    title: "Clocks & Calendars",
    summary: "Hand angle formula, mirror time, odd days, and leap century rules.",
    coreRule: "θ = |30H − (11/2)M|  |  Mirror time = 11:60 − actual time.",
    steps: [
      "If θ > 180°, acute angle = 360° − θ.",
      "For calendars, sum odd days: 100 yrs = 5, 200 = 3, 300 = 1, 400 = 0."
    ],
    shortcut: "Hands coincide 11 times in 12 hrs; form 90° exactly 22 times in 12 hrs.",
    trap: "1900 is NOT a leap year (century must be divisible by 400).",
    workedExample: {
      q: "Find the acute angle between clock hands at 4:20.",
      solution: "|30(4) − 5.5(20)| = |120 − 110| = 10°."
    }
  },
  {
    id: "re-mirror", subject: "RE", tier: "Tier-I & II", status: "Core", estMin: 15, vizId: "mirror_water",
    title: "Mirror & Water Images",
    summary: "Vertical vs horizontal reflection symmetry for letters, digits, and shapes.",
    coreRule: "Mirror = Left ↔ Right flip. Water = Top ↔ Bottom flip.",
    steps: [
      "Pick one asymmetric corner/arrow and eliminate options that fail to flip it.",
      "In mirror images, the LAST letter appears FIRST (reversed order)."
    ],
    shortcut: "Mirror-invariant capitals: A, H, I, M, O, T, U, V, W, X, Y.",
    trap: "Forgetting that Water Image does NOT reverse left-to-right order of letters.",
    workedExample: {
      q: "How many times does the letter sequence 'MOT' reverse in a vertical mirror?",
      solution: "Order reverses to 'TOM', and each individual letter stays symmetric."
    }
  },
  {
    id: "re-nonverbal", subject: "RE", tier: "Tier-I & II", status: "Core", estMin: 20,
    title: "Paper Folding, Dice & Embedded Figures",
    summary: "Unfold symmetry, opposite dice faces, and quick corner-matching.",
    coreRule: "Each unfold mirrors the previous punch across the crease line.",
    steps: [
      "For dice with 1 common face, list remaining faces clockwise to pair opposites.",
      "For embedded figures, lock onto a unique diagonal or right-angle junction."
    ],
    shortcut: "Adjacent faces on a dice can NEVER be opposite faces.",
    trap: "Forgetting that paper folded twice multiplies punches by 4.",
    workedExample: {
      q: "Two dice show (1,2,3) and (1,4,5). Which face is opposite 2 (clockwise from 1: 1→2→3 and 1→4→5)?",
      solution: "Matching clockwise order from common face 1 gives 2 ↔ 4, 3 ↔ 5, and 1 ↔ 6."
    }
  },
  {
    id: "re-blood", subject: "RE", tier: "Tier-I & II", status: "Core", estMin: 20,
    title: "Blood Relations",
    summary: "Family tree notation, coded relations (A+B means A is father of B), and pointing-to-a-photo puzzles.",
    coreRule: "Always draw a family tree: Male (+), Female (−), Spouse (=), Same generation (—), Parent above child (↓).",
    steps: [
      "In 'pointing to a person' questions, break the sentence from 'MY' backwards.",
      "Never assume gender from a name alone."
    ],
    shortcut: "Mother's brother = Maternal Uncle; Father's sister = Paternal Aunt.",
    trap: "Confusing 'only son of my father' (myself, if male) with 'son of my only brother' (nephew).",
    workedExample: {
      q: "Pointing to a man, Priya said, 'He is the only son of my mother's husband.' How is he related to Priya?",
      solution: "Mother's husband = Father. Father's only son = Priya's brother."
    }
  },
  {
    id: "re-stat", subject: "RE", tier: "Tier-I & II", status: "Core", estMin: 20,
    title: "Statement, Conclusion & Critical Thinking",
    summary: "Drawing inferences, problem solving, word building, numerical/symbolic operations, emotional & social intelligence, indexing, address/date/city matching, and centre-code classification.",
    subtopics: ["Drawing inferences", "Critical thinking & problem solving", "Word building", "Numerical & symbolic operations", "Emotional & social intelligence", "Indexing, address/date/city matching & roll-number/centre-code classification"],
    coreRule: "Judge ONLY from what is stated — never inject outside beliefs or extreme generalizations.",
    steps: [
      "A valid conclusion follows directly and logically from the statement.",
      "Words like 'only', 'always', 'never' usually make a conclusion too extreme."
    ],
    shortcut: "Ask: 'Could the statement be true while this conclusion is false?' If yes, it does NOT follow.",
    trap: "Confusing personal opinion with a logically valid conclusion.",
    workedExample: {
      q: "Statement: Regular walking improves fitness. Conclusion: Only walking improves fitness. Valid?",
      solution: "No — 'only' is too extreme and not stated."
    }
  }
];
