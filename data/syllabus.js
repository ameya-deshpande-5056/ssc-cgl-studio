/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — Complete Syllabus Metadata & Knowledge Graph
   Covers Tier-I (QA, RE, EN, GA), Tier-II Paper-I (all posts),
   Paper-II Statistics (JSO only), and Paper-III Finance & Economics (AAO only).
   Exam patterns are configurable by year. 2027 is provisional until official notification.
   ========================================================================== */
window.SSC_SYLLABUS = {
  meta: {
    examName: "SSC CGL 2027",
    targetDate: "2027-09-15",
    version: "2.0.0",
    officialNotificationNote:
      "Syllabus and exam pattern are based on the latest available official SSC CGL (2024/2025) notification structure. Official SSC CGL 2027 notification must be checked and confirmed upon release.",
    defaultPatternYear: "2025",
    examPatterns: {
      "2024": {
        label: "SSC CGL 2024 Official Pattern",
        verified: true,
        sourceNote: "Based on SSC CGL 2024 official notice",
        tier1: { name: "Tier-I (Qualifying)", totalQs: 100, totalMarks: 200, minutes: 60, plus: 2, minus: 0.5, qualifying: true },
        tier2_p1_s1: { name: "Tier-II Paper-I Section-I (Math + Reasoning)", totalQs: 60, totalMarks: 180, minutes: 60, plus: 3, minus: 1, qualifying: false, sectionCutoffs: true },
        tier2_p1_s2: { name: "Tier-II Paper-I Section-II (English + GA)", totalQs: 70, totalMarks: 210, minutes: 60, plus: 3, minus: 1, qualifying: false, sectionCutoffs: true },
        tier2_p1_s3: { name: "Tier-II Paper-I Section-III (Computer Knowledge)", totalQs: 20, totalMarks: 60, minutes: 15, plus: 3, minus: 1, qualifying: true, sectionCutoffs: true },
        dest: { name: "Tier-II DEST (Data Entry Speed Test)", keyDepressions: 2000, minutes: 15, qualifying: true },
        tier2_p2_stat: { name: "Tier-II Paper-II: Statistics (JSO posts only)", totalQs: 100, totalMarks: 200, minutes: 120, plus: 2, minus: 0.5, qualifying: false, optionalForMost: true },
        tier2_p3_fe: { name: "Tier-II Paper-III: Finance & Economics (AAO posts only)", totalQs: 100, totalMarks: 200, minutes: 120, plus: 2, minus: 0.5, qualifying: false, optionalForMost: true }
      },
      "2025": {
        label: "SSC CGL 2025/2026 Strict Sectional-Timer Pattern",
        verified: true,
        sourceNote: "Includes per-subject sectional timers: Tier-I 15 min/section (20 min scribe); Tier-II 30+30+40+20+15 min",
        tier1: {
          name: "Tier-I (Qualifying)", totalQs: 100, totalMarks: 200, minutes: 60, plus: 2, minus: 0.5, qualifying: true,
          sectionalTimer: true,
          sections: [
            { code: "RE", name: "General Intelligence & Reasoning", qs: 25, minutes: 15, scribeMinutes: 20 },
            { code: "GA", name: "General Awareness", qs: 25, minutes: 15, scribeMinutes: 20 },
            { code: "QA", name: "Quantitative Aptitude", qs: 25, minutes: 15, scribeMinutes: 20 },
            { code: "EN", name: "English Comprehension", qs: 25, minutes: 15, scribeMinutes: 20 }
          ]
        },
        tier2_p1_s1: { name: "Tier-II Paper-I Section-I (Math + Reasoning)", totalQs: 60, totalMarks: 180, minutes: 60, plus: 3, minus: 1, qualifying: false, sectionCutoffs: true },
        tier2_p1_s2: { name: "Tier-II Paper-I Section-II (English + GA)", totalQs: 70, totalMarks: 210, minutes: 60, plus: 3, minus: 1, qualifying: false, sectionCutoffs: true },
        tier2_p1_s3: { name: "Tier-II Paper-I Section-III (Computer Knowledge)", totalQs: 20, totalMarks: 60, minutes: 15, plus: 3, minus: 1, qualifying: true, sectionCutoffs: true },
        tier2_p1_sections: [
          { code: "QA", name: "I-A: Mathematical Abilities", qs: 30, minutes: 30 },
          { code: "RE", name: "I-B: Reasoning & GI", qs: 30, minutes: 30 },
          { code: "EN", name: "II-A: English Language", qs: 45, minutes: 40 },
          { code: "GA", name: "II-B: General Awareness", qs: 25, minutes: 20 },
          { code: "CK", name: "III: Computer Knowledge (Qualifying)", qs: 20, minutes: 15, qualifying: true }
        ],
        dest: { name: "Tier-II DEST (Data Entry Speed Test)", keyDepressions: 2000, minutes: 15, qualifying: true },
        tier2_p2_stat: { name: "Tier-II Paper-II: Statistics (JSO & Stat Inv Gr-II only)", totalQs: 100, totalMarks: 200, minutes: 120, plus: 2, minus: 0.5, qualifying: false, optionalForMost: true },
        tier2_p3_fe: { name: "Tier-II Paper-III: Finance & Economics (AAO / AAcO only)", totalQs: 100, totalMarks: 200, minutes: 120, plus: 2, minus: 0.5, qualifying: false, optionalForMost: true }
      },
      "2027_provisional": {
        label: "SSC CGL 2027 (Provisional — check official notice)",
        verified: false,
        sourceNote: "Mirror of 2025 baseline; update immediately when SSC releases the 2027 notification",
        tier1: { name: "Tier-I (Qualifying)", totalQs: 100, totalMarks: 200, minutes: 60, plus: 2, minus: 0.5, qualifying: true },
        tier2_p1_s1: { name: "Tier-II Paper-I Section-I (Math + Reasoning)", totalQs: 60, totalMarks: 180, minutes: 60, plus: 3, minus: 1, qualifying: false, sectionCutoffs: true },
        tier2_p1_s2: { name: "Tier-II Paper-I Section-II (English + GA)", totalQs: 70, totalMarks: 210, minutes: 60, plus: 3, minus: 1, qualifying: false, sectionCutoffs: true },
        tier2_p1_s3: { name: "Tier-II Paper-I Section-III (Computer Knowledge)", totalQs: 20, totalMarks: 60, minutes: 15, plus: 3, minus: 1, qualifying: true, sectionCutoffs: true },
        dest: { name: "Tier-II DEST (Data Entry Speed Test)", keyDepressions: 2000, minutes: 15, qualifying: true },
        tier2_p2_stat: { name: "Tier-II Paper-II: Statistics (JSO posts only)", totalQs: 100, totalMarks: 200, minutes: 120, plus: 2, minus: 0.5, qualifying: false, optionalForMost: true },
        tier2_p3_fe: { name: "Tier-II Paper-III: Finance & Economics (AAO posts only)", totalQs: 100, totalMarks: 200, minutes: 120, plus: 2, minus: 0.5, qualifying: false, optionalForMost: true }
      }
    },
    tiers: {
      tier1: { name: "Tier-I (Qualifying)", totalQs: 100, totalMarks: 200, minutes: 60, plus: 2, minus: 0.5 },
      tier2_s1: { name: "Tier-II Section-I (Math + Reasoning)", totalQs: 60, totalMarks: 180, minutes: 60, plus: 3, minus: 1 },
      tier2_s2: { name: "Tier-II Section-II (English + GA)", totalQs: 70, totalMarks: 210, minutes: 60, plus: 3, minus: 1 },
      tier2_s3: { name: "Tier-II Section-III (Computer Knowledge)", totalQs: 20, totalMarks: 60, minutes: 15, plus: 3, minus: 1 },
      dest: { name: "Tier-II DEST (Typing Test)", keyDepressions: 2000, minutes: 15, status: "Qualifying" },
      tier2_p2_stat: { name: "Tier-II Paper-II (Statistics — JSO Only)", totalQs: 100, totalMarks: 200, minutes: 120, plus: 2, minus: 0.5 },
      tier2_p3_fe: { name: "Tier-II Paper-III (Finance & Economics — AAO Only)", totalQs: 100, totalMarks: 200, minutes: 120, plus: 2, minus: 0.5 }
    }
  },
  subjects: [
    { code: "QA", name: "Quantitative Aptitude", short: "Quant", tier1Qs: 25, tier2Qs: 30, color: "#0D4A3E", applicablePosts: "All Posts", optionalPaper: false, teachingMode: "Step-by-step calculations, mental shortcuts & trap alerts" },
    { code: "RE", name: "General Intelligence & Reasoning", short: "Reasoning", tier1Qs: 25, tier2Qs: 30, color: "#1D4ED8", applicablePosts: "All Posts", optionalPaper: false, teachingMode: "Pattern rules, visual logic & timed elimination" },
    { code: "EN", name: "English Comprehension", short: "English", tier1Qs: 25, tier2Qs: 45, color: "#9333EA", applicablePosts: "All Posts", optionalPaper: false, teachingMode: "Grammar rules, right vs wrong usage & contextual vocab" },
    { code: "GA", name: "General Awareness", short: "GA / GK", tier1Qs: 25, tier2Qs: 25, color: "#B45309", applicablePosts: "All Posts", optionalPaper: false, teachingMode: "Structured factual capsules & retrieval practice" },
    { code: "CK", name: "Computer Knowledge", short: "Computer", tier1Qs: 0, tier2Qs: 20, color: "#0E7490", applicablePosts: "All Posts (Qualifying; higher cutoff for CPT posts)", optionalPaper: false, teachingMode: "Core theory, shortcuts, networking & security basics" },
    { code: "ST", name: "Statistics (Paper-II)", short: "Statistics", tier1Qs: 0, tier2Qs: 100, color: "#4338CA", applicablePosts: "Junior Statistical Officer (JSO) / Statistical Investigator Gr. II only", optionalPaper: true, teachingMode: "Plain-English probability, inference, sampling & data concepts" },
    { code: "FE", name: "Finance & Economics (Paper-III)", short: "Finance & Econ", tier1Qs: 0, tier2Qs: 100, color: "#BE123C", applicablePosts: "Assistant Audit Officer (AAO) / Assistant Accounts Officer only", optionalPaper: true, teachingMode: "Accounting basics, micro/macro economics & CAG governance" }
  ],
  /* Prerequisite edges for Knowledge Graph: [fromTopicId, toTopicId] */
  edges: [
    ["qa-num", "qa-hcf"],
    ["qa-num", "qa-sqrt"],
    ["qa-num", "qa-pct"],
    ["qa-pct", "qa-pl"],
    ["qa-pct", "qa-si-ci"],
    ["qa-pct", "qa-di"],
    ["qa-ratio", "qa-part"],
    ["qa-ratio", "qa-mix"],
    ["qa-ratio", "qa-tw"],
    ["qa-ratio", "qa-tsd"],
    ["qa-ratio", "qa-avg"],
    ["qa-tw", "qa-tsd"],
    ["qa-sqrt", "qa-alg"],
    ["qa-alg", "qa-trig"],
    ["qa-geo", "qa-mens"],
    ["qa-trig", "qa-geo"],
    ["qa-num", "re-series"],
    ["re-coding", "re-analogy"],
    ["re-dir", "re-seat"],
    ["re-syl", "re-venn"],
    ["re-mirror", "re-nonverbal"],
    ["re-clock", "qa-tsd"],
    ["re-venn", "re-stat"],
    ["en-sva", "en-tense"],
    ["en-tense", "en-voice"],
    ["en-tense", "en-narr"],
    ["en-prep", "en-cloze"],
    ["en-sva", "en-cloze"],
    ["en-tense", "en-rc"],
    ["en-vocab", "en-cloze"],
    ["en-vocab", "en-rc"],
    ["ga-hist", "ga-polity"],
    ["ga-geo", "ga-econ"],
    ["ga-geo", "ga-env"],
    ["ga-hist", "ga-art"],
    ["ga-sci", "ck-arch"],
    ["ck-arch", "ck-os"],
    ["ck-os", "ck-db"],
    ["ck-os", "ck-net"],
    ["ck-net", "ck-sec"],
    ["qa-di", "st-collect"],
    ["st-collect", "st-central"],
    ["st-central", "st-prob"],
    ["st-prob", "st-infer"],
    ["st-central", "st-ts"],
    ["ga-econ", "fe-micro"],
    ["fe-micro", "fe-macro"],
    ["fe-macro", "fe-pub"],
    ["fe-acc", "fe-audit"]
  ]
};
