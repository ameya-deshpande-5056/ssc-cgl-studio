/* English Comprehension — Grammar Rules & Right/Wrong Usage Atlas */
window.SSC_TOPICS_PARTS = window.SSC_TOPICS_PARTS || {};
window.SSC_TOPICS_PARTS.EN = [
  {
    id: "en-sva", subject: "EN", tier: "Tier-I & II", status: "Core", estMin: 25,
    title: "Subject-Verb Agreement (SVA)",
    summary: "Core SSC error-spotting engine: singular vs plural subjects, distracting middle phrases, and paired connectors (either...or).",
    coreRule: "Match the verb to the TRUE head noun, not the nearest noun in a prepositional phrase.",
    steps: [
      "'As well as / along with / together with' → verb agrees with FIRST subject.",
      "'Either…or / Neither…nor / Not only…but also' → verb agrees with NEAREST subject.",
      "'Each / Everyone / Nobody / One of the + plural noun' → SINGULAR verb."
    ],
    rightWrong: [
      { wrong: "The quality of the apples were poor.", right: "The quality of the apples WAS poor. (Head noun: quality)" },
      { wrong: "Neither the captain nor the players was ready.", right: "Neither the captain nor the players WERE ready." },
      { wrong: "Each of the students have submitted the form.", right: "Each of the students HAS submitted the form." }
    ],
    trap: "Relative pronouns ('one of the boys who ARE...') shift agreement to the plural noun immediately before 'who'."
  },
  {
    id: "en-tense", subject: "EN", tier: "Tier-I & II", status: "Core", estMin: 30,
    title: "Tenses & Conditionals",
    summary: "Past-marker triggers, Past Perfect sequence, and Conditional Types 1–3.",
    coreRule: "Finished past time markers (yesterday, ago, in 1998, last week) take Simple Past (V2), NOT Present Perfect.",
    steps: [
      "Two past actions: earlier action → had + V3; later action → V2.",
      "Type 2 hypothetical: If I WERE you, I WOULD study.",
      "Type 3 regret: If + had + V3 → would have + V3."
    ],
    rightWrong: [
      { wrong: "I have seen him yesterday.", right: "I SAW him yesterday." },
      { wrong: "If he would have worked hard, he would have passed.", right: "If he HAD worked hard, he would have passed." },
      { wrong: "The train left before we reached the station.", right: "The train HAD left before we reached the station." }
    ],
    trap: "Never use 'since' with a duration ('for 5 years', 'since 2020')."
  },
  {
    id: "en-voice", subject: "EN", tier: "Tier-I & II", status: "Core", estMin: 20,
    title: "Active & Passive Voice",
    summary: "Tier-II high-scoring area: preserve tense strictly while flipping subject and object.",
    coreRule: "Passive ALWAYS requires a form of 'BE' + V3 (past participle). Tense NEVER changes!",
    steps: [
      "Simple Present (V1/V5) → is/am/are + V3.",
      "Continuous (is/was + V-ing) → is/was + BEING + V3.",
      "Perfect (has/have/had + V3) → has/have/had + BEEN + V3."
    ],
    rightWrong: [
      { wrong: "The letter is being write by her.", right: "The letter is being WRITTEN by her." },
      { wrong: "She wrote a poem. → A poem has been written by her.", right: "A poem WAS written by her. (Keep Simple Past!)" }
    ],
    trap: "Eliminate options that change tense or drop 'being'/'been'."
  },
  {
    id: "en-narr", subject: "EN", tier: "Tier-I & II", status: "Core", estMin: 25,
    title: "Direct & Indirect Narration",
    summary: "Reporting verb rules, moving tense one step into the past, pronoun SON rule, and time-word shifts.",
    coreRule: "When reporting verb is in Past (said/told), backshift tense one step into the past — EXCEPT universal truths.",
    steps: [
      "Pronoun change (SON): 1st→Subject, 2nd→Object, 3rd→No change.",
      "Time words: now→then, today→that day, tomorrow→the next day, yesterday→the previous day.",
      "Questions become assertive word order (remove do/did inversion)."
    ],
    rightWrong: [
      { wrong: "He asked me where was I going.", right: "He asked me where I was going." },
      { wrong: "The teacher said that the earth moved round the sun.", right: "The teacher said that the earth MOVES round the sun. (Universal truth)" }
    ],
    trap: "'Told' always takes an object ('told me'), never 'told to me'."
  },
  {
    id: "en-prep", subject: "EN", tier: "Tier-I & II", status: "Core", estMin: 25,
    title: "Fixed Prepositions & Phrasal Verbs",
    summary: "High-frequency SSC preposition pairs (prefer to, abstain from, abide by, Senior to).",
    coreRule: "Latin comparatives (senior, junior, superior, inferior, prior, prefer) take 'TO', never 'than'.",
    steps: [
      "Between = 2 entities; Among = 3+ entities.",
      "Beside = next to; Besides = in addition to.",
      "No preposition after: discuss, order, enter (a room), marry (active), comprise."
    ],
    rightWrong: [
      { wrong: "He is senior than me.", right: "He is senior TO me." },
      { wrong: "They discussed about the plan.", right: "They discussed the plan." },
      { wrong: "She abstains with alcohol.", right: "She abstains FROM alcohol." }
    ],
    trap: "Angry WITH a person, Angry AT a thing/situation."
  },
  {
    id: "en-cloze", subject: "EN", tier: "Tier-I & II", status: "Core", estMin: 20,
    title: "Cloze Test Strategy",
    summary: "Tone detection, collocation matching, and grammar elimination.",
    coreRule: "Read the ENTIRE passage once before filling blank #1.",
    steps: [
      "Tag the passage tone (positive / negative / neutral / analytical).",
      "Check what part of speech fits each blank (noun, adj, adv, verb).",
      "Look at words immediately after the blank for fixed prepositions."
    ],
    rightWrong: [
      { wrong: "He made a ___ decision (blindly choosing 'fast' over 'quick').", right: "Collocation: 'quick decision', 'strong coffee', 'heavy rain'." }
    ],
    trap: "Picking an option that fits one sentence locally but contradicts the passage's overall tone."
  },
  {
    id: "en-rc", subject: "EN", tier: "Tier-I & II", status: "Core", estMin: 20,
    title: "Reading Comprehension & Para Jumbles",
    summary: "Shuffling of sentence parts & sentences in a passage, mandatory pairs, pronoun anchoring, and comprehension passages (including current-affairs-based passages).",
    subtopics: ["Shuffling of sentence parts (PQRS)", "Shuffling of sentences in a passage", "Comprehension passages", "Current-affairs-based passages"],
    coreRule: "In PQRS para-jumbles, find the independent opening sentence (introduces full noun before pronouns).",
    steps: [
      "Link Noun → Pronoun chains and Cause → Effect transitions.",
      "Watch chronology markers (initially → later → finally).",
      "In RC, prefer moderate, text-backed options over extreme words (always, never, only)."
    ],
    rightWrong: [
      { wrong: "Starting a para-jumble with 'He / However / Therefore'.", right: "Start with the sentence introducing the main subject cleanly." }
    ],
    trap: "Bringing outside knowledge into RC inference questions."
  },
  {
    id: "en-vocab", subject: "EN", tier: "Tier-I & II", status: "Core", estMin: 25,
    title: "Vocabulary, Idioms, OWS & Spelling",
    summary: "Synonyms, homonyms, antonyms, idioms & phrases, one-word substitutions, root words, and commonly misspelled words.",
    subtopics: ["Synonyms & antonyms", "Homonyms & confusing pairs", "Idioms & phrases", "One-word substitution", "Spellings"],
    coreRule: "Learn words in groups by root (bene = good, mal = bad, chron = time) and context sentence.",
    steps: [
      "Use prefix/root clues when facing an unfamiliar exam word.",
      "For spelling questions, break long words into syllables (ac-com-mo-date, ne-ces-sa-ry)."
    ],
    rightWrong: [
      { wrong: "He was happy because he received a 'malignant' gift.", right: "He was happy because he received a 'benevolent' gift. ('mal' = bad, 'bene' = good)" }
    ],
    trap: "Picking a synonym when the question asks for an ANTONYM (always underline the instruction word)."
  }
];
