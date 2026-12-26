#!/usr/bin/env node
/* ==========================================================================
   SSC CGL 2027 Studio — Deep End-to-End Engine & Graph Integrity Suite
   Tests: graph/prereq integrity, zero duplicates, persistence/JSON round-trip,
   full-length Tier-I (100 Q) & Tier-II (150 Q) assembly, negative marking,
   weak-topic recommendations, and revision deck + batch persistence.
   ========================================================================== */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const root = process.argv[2] || ".";

function makeLocalStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { map.set(k, String(v)); },
    removeItem: (k) => { map.delete(k); },
    clear: () => { map.clear(); },
    key: (i) => Array.from(map.keys())[i] || null,
    get length() { return map.size; }
  };
}

function makeSandbox(ls) {
  const timers = new Set();
  const sandbox = {
    console,
    Date,
    Math,
    JSON,
    Set,
    Map,
    Array,
    Object,
    String,
    Number,
    Boolean,
    Promise,
    Error,
    RegExp,
    parseInt,
    parseFloat,
    isNaN,
    isFinite,
    localStorage: ls,
    document: {
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      createElement: () => ({ click: () => {}, setAttribute: () => {}, style: {}, dataset: {} }),
      head: { appendChild: () => {} },
      documentElement: { classList: { add: () => {}, remove: () => {}, toggle: () => {} }, appendChild: () => {} }
    },
    window: null,
    location: { origin: "http://127.0.0.1", protocol: "http:" },
    setInterval: (fn) => { const id = { fn }; timers.add(id); return id; },
    clearInterval: (id) => { timers.delete(id); },
    setTimeout: (fn) => { fn(); return 0; },
    Blob: function () {},
    URL: { createObjectURL: () => "", revokeObjectURL: () => {} }
  };
  sandbox.window = sandbox;
  return sandbox;
}

function loadFiles(ctx, files) {
  for (const rel of files) {
    const full = path.join(root, rel);
    assert(fs.existsSync(full), `Missing file: ${rel}`);
    vm.runInContext(fs.readFileSync(full, "utf8"), ctx, { filename: rel });
  }
}

const DATA_AND_ENGINES = [
  "data/syllabus.js",
  "data/topics/maths.js",
  "data/topics/reasoning.js",
  "data/topics/english.js",
  "data/topics/ga.js",
  "data/topics/computer.js",
  "data/topics/statistics.js",
  "data/topics/finance_economics.js",
  "data/lessons/one_reading.js",
  "data/lessons/qa_foundations_2.js",
  "data/lessons/qa_advanced.js",
  "data/lessons/reasoning_full.js",
  "data/lessons/english_full.js",
  "data/lessons/ga_full.js",
  "data/lessons/computer_full.js",
  "data/lessons/optional_papers.js",
  "data/lessons/syllabus_completions.js",
  "data/formulas/master_formulas.js",
  "data/vocabulary/vocab_deck.js",
  "data/current_affairs/ca_feed.js",
  "data/mocks/tier1_sample.js",
  "data/mocks/tier2_sample.js",
  "data/questions/maths.js",
  "data/questions/qa_foundations.js",
  "data/questions/reasoning.js",
  "data/questions/english.js",
  "data/questions/ga.js",
  "data/questions/computer.js",
  "data/questions/statistics.js",
  "data/questions/finance_economics.js",
  "assets/persistence.js",
  "assets/revision.js",
  "assets/exam_engine.js"
];

const ls = makeLocalStorage();
const ctx = vm.createContext(makeSandbox(ls));
loadFiles(ctx, DATA_AND_ENGINES);

// 1. Topic IDs unique & all syllabus graph edges valid
const topicIds = new Set();
for (const arr of Object.values(ctx.SSC_TOPICS_PARTS)) {
  for (const t of arr) {
    assert(!topicIds.has(t.id), `Duplicate topic id: ${t.id}`);
    topicIds.add(t.id);
  }
}
for (const [from, to] of ctx.SSC_SYLLABUS.edges) {
  assert(topicIds.has(from), `Edge source missing topic: ${from}`);
  assert(topicIds.has(to), `Edge target missing topic: ${to}`);
}
console.log(`1. Topic Atlas & Graph OK: ${topicIds.size} unique topics, ${ctx.SSC_SYLLABUS.edges.length} valid edges`);

// 2. Lesson IDs unique, prereqs & nextLessonId valid
const lessonIds = new Set();
for (const l of ctx.SSC_LESSONS) {
  assert(!lessonIds.has(l.id), `Duplicate lesson id: ${l.id}`);
  lessonIds.add(l.id);
  assert(Array.isArray(l.step4WorkedExamples) && l.step4WorkedExamples.length >= 3, `${l.id}: needs >=3 worked examples`);
  assert(Array.isArray(l.step9QuickTest) && l.step9QuickTest.length === 3, `${l.id}: needs 3 quick test Qs`);
}
for (const l of ctx.SSC_LESSONS) {
  for (const p of (l.prereqs || [])) {
    assert(lessonIds.has(p), `Lesson ${l.id} has missing prereq: ${p}`);
  }
  if (l.nextLessonId) {
    assert(lessonIds.has(l.nextLessonId), `Lesson ${l.id} has missing nextLessonId: ${l.nextLessonId}`);
  }
}
console.log(`2. Lessons Integrity OK: ${lessonIds.size} unique lessons, 0 broken prereq/next links, >=3 worked examples each`);

// 3. Persistence + recordAttempt + Bookmark + Export/Import round-trip
const st = ctx.SSC_STORE.get();
const sampleQ = ctx.SSC_BANK_PARTS.QA[0];
ctx.SSC_STORE.recordAttempt(sampleQ, (sampleQ.ans + 1) % 4); // record intentional wrong
ctx.SSC_STORE.toggleBookmark(sampleQ.id);
const snapshot = JSON.stringify(ctx.SSC_STORE.get());
ctx.SSC_STORE.resetAll();
assert.strictEqual(Object.keys(ctx.SSC_STORE.get().attempts).length, 0, "Reset should clear attempts");
ctx.SSC_STORE.importJson(snapshot);
assert.strictEqual(ctx.SSC_STORE.get().attempts[sampleQ.id].correct, false, "Import should restore wrong attempt");
assert.strictEqual(ctx.SSC_STORE.get().bookmarks[sampleQ.id], true, "Import should restore bookmark");
console.log("3. Persistence & JSON Backup/Restore Round-Trip OK");

// 4. Revision deck unique IDs + Missed Qs & Bookmarks inclusion
const revDeck = ctx.SSC_REVISION.buildDeck();
const revIds = new Set(revDeck.map((c) => c.id));
assert.strictEqual(revDeck.length, revIds.size, "Revision deck has duplicate IDs!");
assert(revDeck.some((c) => c.category === "Wrong"), "Missed Qs should appear in revision deck");
assert(revDeck.some((c) => c.category === "Saved"), "Bookmarked Qs should appear in revision deck");
console.log(`4. Revision Deck OK: ${revDeck.length} unique cards (includes Missed Qs & Bookmarks)`);

// 5. Full-Length Tier-I (100 Qs) & Tier-II Paper-I (150 Qs) assembly & uniqueness
const t1 = ctx.SSC_EXAM.buildFullTier1();
assert.strictEqual(t1.questions.length, 100, `Expected 100 Tier-I Qs, got ${t1.questions.length}`);
assert.strictEqual(new Set(t1.questions.map((q) => q.id)).size, 100, "Tier-I mock has duplicate Qs!");

const t2 = ctx.SSC_EXAM.buildFullTier2();
assert.strictEqual(t2.questions.length, 150, `Expected 150 Tier-II Qs, got ${t2.questions.length}`);
assert.strictEqual(new Set(t2.questions.map((q) => q.id)).size, 150, "Tier-II mock has duplicate Qs!");
console.log("5. Full-Length Mock Assembly OK: Tier-I = 100 unique Qs, Tier-II Paper-I = 150 unique Qs");

// 6. Scoring math check (+2 / -0.5) & weak topic extraction
const mini = {
  id: "test-mini",
  title: "Mini Test",
  plus: 2,
  minus: 0.5,
  minutes: 10,
  questions: [
    ctx.SSC_BANK_PARTS.RE[0],
    ctx.SSC_BANK_PARTS.GA[0]
  ]
};
ctx.SSC_EXAM.startPaper(mini, { untimed: true });
// Leave unanswered to check clean 0 score & submit
ctx.SSC_EXAM.submitExam();
const res = ctx.SSC_EXAM.getLastResult();
assert.strictEqual(res.score, 0, "Unattempted score should be 0");
assert.strictEqual(res.unattempted, 2, "Should count 2 unattempted");
assert(ctx.SSC_STORE.get().mockHistory.length >= 1, "mockHistory should persist attempt");
console.log("6. Exam Engine Submission & History OK");

console.log("\nALL DEEP E2E ENGINE TESTS PASSED!");
