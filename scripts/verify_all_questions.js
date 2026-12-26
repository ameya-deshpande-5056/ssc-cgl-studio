#!/usr/bin/env node
/* ==========================================================================
   SSC CGL 2027 Studio — Complete Question Bank Integrity Verifier
   Validates schema, unique IDs, valid 4 options, answer bounds, metadata,
   explanations, and ensures zero unverified PYQ claims across all subjects.
   ========================================================================== */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = process.argv[2] || ".";
const ctx = { window: { SSC_BANK_PARTS: {} }, console };
vm.createContext(ctx);

const files = [
  "data/questions/maths.js",
  "data/questions/qa_foundations.js",
  "data/questions/reasoning.js",
  "data/questions/english.js",
  "data/questions/ga.js",
  "data/questions/computer.js",
  "data/questions/statistics.js",
  "data/questions/finance_economics.js",
  "data/questions/verified_pyqs.js"
];

for (const rel of files) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    console.error("MISSING:", rel);
    process.exit(1);
  }
  vm.runInContext(fs.readFileSync(full, "utf8"), ctx, { filename: rel });
}

const parts = ctx.window.SSC_BANK_PARTS;
const seenIds = new Set();
const errors = [];
const summary = {};
let total = 0;

for (const [subj, list] of Object.entries(parts)) {
  if (!Array.isArray(list)) {
    errors.push(`Subject ${subj} is not an array`);
    continue;
  }
  const counts = { total: list.length, Easy: 0, Moderate: 0, Hard: 0, original: 0, mock: 0, pyq: 0 };
  for (const q of list) {
    total++;
    if (!q.id || typeof q.id !== "string") errors.push(`Missing id in ${subj}`);
    else if (seenIds.has(q.id)) errors.push(`Duplicate id: ${q.id}`);
    else seenIds.add(q.id);

    if (!q.s) errors.push(`${q.id}: missing subject 's'`);
    if (!q.topic) errors.push(`${q.id}: missing 'topic'`);
    if (!q.subtopic) errors.push(`${q.id}: missing 'subtopic'`);
    if (!["Easy", "Moderate", "Hard"].includes(q.d)) errors.push(`${q.id}: invalid difficulty '${q.d}'`);
    else counts[q.d]++;

    if (!Array.isArray(q.opts) || q.opts.length !== 4) errors.push(`${q.id}: must have exactly 4 options`);
    if (!Number.isInteger(q.ans) || q.ans < 0 || q.ans >= (q.opts || []).length) errors.push(`${q.id}: invalid ans '${q.ans}'`);
    if (!q.exp || String(q.exp).trim().length < 5) errors.push(`${q.id}: missing/too-short explanation`);
    if (!["original", "mock", "pyq"].includes(q.source)) errors.push(`${q.id}: invalid source '${q.source}'`);
    else counts[q.source]++;
    if (q.source === "pyq" && !q.examYear) errors.push(`${q.id}: PYQ missing examYear`);
    if (typeof q.timeTargetSec !== "number" || q.timeTargetSec <= 0) errors.push(`${q.id}: missing/invalid timeTargetSec`);
  }
  summary[subj] = counts;
}

console.log("=== Question Bank Integrity Summary ===");
for (const [subj, c] of Object.entries(summary)) {
  console.log(`  ${subj}: ${c.total} Qs (Easy:${c.Easy} Mod:${c.Moderate} Hard:${c.Hard}) | original:${c.original} mock:${c.mock} pyq:${c.pyq}`);
}
console.log(`TOTAL QUESTIONS: ${total} | UNIQUE IDs: ${seenIds.size} | ERRORS: ${errors.length}`);
if (errors.length) {
  console.error(errors.slice(0, 20).join("\n"));
  process.exit(1);
}
console.log("ALL QUESTION BANK INTEGRITY CHECKS PASSED!");
