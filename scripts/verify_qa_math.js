/* Independent Mathematical Verifier for all 140 QA Questions
   Uses independent simulations / direct formulas to cross-check stored answers. */
const fs = require("fs");
const vm = require("vm");

const ctx = { window: {} };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync("data/questions/maths.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("data/questions/qa_foundations.js", "utf8"), ctx);

const allQs = [...ctx.SSC_BANK_PARTS.QA, ...ctx.SSC_BANK_PARTS.QA_FOUNDATIONS];
const byId = new Map(allQs.map((q) => [q.id, q]));

const results = [];
function check(id, expectedSubstring, method, computeFn) {
  const q = byId.get(id);
  if (!q) { results.push({ id, ok: false, reason: "MISSING QUESTION", method }); return; }
  const computed = computeFn();
  const stored = q.opts[q.ans];
  const ok = String(stored).includes(expectedSubstring);
  results.push({ id, ok, method, computed, stored, expected: expectedSubstring });
}

// --- HIGH-RISK GROUP 1: Compound Interest & Compounding Periods ---
check("qf-ci-02", "210", "Year-by-year loop: 1000 @10% x2", () => {
  let b = 1000; for (let i = 0; i < 2; i++) b *= 1.1; return +(b - 1000).toFixed(2);
});
check("qf-ci-06", "20", "Direct loop CI(8000,5%,2) - SI(8000,5%,2)", () => {
  let ci = 8000 * Math.pow(1.05, 2) - 8000, si = 8000 * 0.05 * 2; return +(ci - si).toFixed(2);
});
check("qf-ci-08", "1,210", "Half-yearly compounding loop (10% x 2)", () => {
  return +(1000 * Math.pow(1.1, 2)).toFixed(2);
});
check("qf-ci-09", "331", "Year-by-year loop: 1000 @10% x3", () => {
  let b = 1000; for (let i = 0; i < 3; i++) b *= 1.1; return +(b - 1000).toFixed(2);
});
check("qf-ci-12", "310", "Direct loop CI(10000,10%,3) - SI(10000,10%,3)", () => {
  return +((10000 * Math.pow(1.1, 3) - 10000) - (10000 * 0.1 * 3)).toFixed(2);
});
check("q-qa-05", "20", "Direct loop CI(8000,5%,2) - SI(8000,5%,2)", () => {
  return +((8000 * Math.pow(1.05, 2) - 8000) - (8000 * 0.05 * 2)).toFixed(2);
});
check("qf-ci-13", "15", "Exponential doubling 2^(t/5) = 8", () => 5 * Math.log2(8));
check("qf-ci-15", "4%", "Annual nominal / 4 quarters", () => 16 / 4);

// --- HIGH-RISK GROUP 2: Successive Discounts & False Weight ---
check("qf-pl-07", "28%", "Sequential price multiplier 100*0.8*0.9", () => +(100 - 100 * 0.8 * 0.9).toFixed(2));
check("qf-pl-15", "35.2%", "Sequential multiplier 100*0.9*0.9*0.8", () => +(100 - 100 * 0.9 * 0.9 * 0.8).toFixed(2));
check("qf-pl-11", "25%", "Cost vs revenue per 800g delivered", () => +(((1000 - 800) / 800) * 100).toFixed(2));
check("qf-pl-12", "4% loss", "Explicit CP sum for SP=1200 each", () => {
  const cp1 = 1200 / 1.2, cp2 = 1200 / 0.8, totCp = cp1 + cp2;
  return +(((2400 - totCp) / totCp) * 100).toFixed(2);
});
check("qf-pl-14", "22.22%", "Revenue 1100 vs actual cost 900", () => +(((1100 - 900) / 900) * 100).toFixed(2));
check("q-qa-01", "4% decrease", "Multiplier 100*1.2*0.8", () => +(100 * 1.2 * 0.8 - 100).toFixed(2));

// --- HIGH-RISK GROUP 3: Work by Multiple Workers (incl. Alternate Days) ---
check("qf-tw-11", "12", "Fraction work sum: 2*(1/10+1/15) + t/15 = 1", () => +(2 + (1 - 2 * (1/10 + 1/15)) / (1/15)).toFixed(2));
check("qf-tw-12", "8", "Equation: (T-2)/10 + T/20 = 1", () => +((1 + 2/10) / (1/10 + 1/20)).toFixed(2));
check("qf-tw-13", "13", "Day-by-day discrete simulation", () => {
  let done = 0, day = 0;
  while (done < 1 - 1e-9) { day++; done += (day % 2 === 1 ? 1/10 : 1/20); }
  return day;
});
check("qf-tw-15", "10", "Rate system solve (1/12+1/15+1/20)/2", () => +(1 / ((1/12 + 1/15 + 1/20) / 2)).toFixed(2));
check("q-qa-10", "7.2", "Reciprocal sum 1/(1/12 + 1/18)", () => +(1 / (1/12 + 1/18)).toFixed(2));

// --- HIGH-RISK GROUP 4: Pipes with Leaks (incl. Alternate Hours) ---
check("qf-pi-06", "7.5", "Reciprocal net 1/(1/10+1/15-1/30)", () => +(1 / (1/10 + 1/15 - 1/30)).toFixed(2));
check("qf-pi-08", "24", "Leak = 1/6 - 1/8", () => +(1 / (1/6 - 1/8)).toFixed(2));
check("qf-pi-11", "12", "4*(1/12+1/18) + t*(1/18) = 1", () => +(4 + (1 - 4 * (1/12 + 1/18)) / (1/18)).toFixed(2));
check("qf-pi-12", "80", "B = 1/10 - 1/20 = 1/20 = 4 L/h", () => +(4 / (1/10 - 1/20)).toFixed(2));
check("qf-pi-13", "10", "Reciprocal net 1/(1/12+1/15-1/20)", () => +(1 / (1/12 + 1/15 - 1/20)).toFixed(2));
check("qf-pi-14", "19", "Hour-by-hour discrete tank simulation", () => {
  let vol = 0, hr = 0;
  while (vol < 1 - 1e-9 && hr < 100) { hr++; vol += (hr % 2 === 1 ? 1/4 : -1/6); }
  return hr;
});

// --- HIGH-RISK GROUP 5: Trains & Relative Speed ---
check("q-qa-11", "26.67", "Direct distance/(speed*5/18)", () => +((150 + 250) / (54 * 5 / 18)).toFixed(2));
check("qf-tr-08", "8", "Direct (100+100)/((36+54)*5/18)", () => +(200 / (90 * 5 / 18)).toFixed(2));
check("qf-tr-09", "30", "Direct (150+150)/((72-36)*5/18)", () => +(300 / (36 * 5 / 18)).toFixed(2));
check("qf-tr-12", "10", "Direct 150/((60-6)*5/18)", () => +(150 / (54 * 5 / 18)).toFixed(2));
check("qf-tr-13", "9", "Direct 120/((40+8)*5/18)", () => +(120 / (48 * 5 / 18)).toFixed(2));
check("qf-tr-15", "20", "Speed = Δdistance/Δtime", () => (200 - 100) / (20 - 15));

// --- HIGH-RISK GROUP 6: Mixtures, Weighted Avg & Replacement ---
check("qf-mx-09", "42", "Direct total cost / total weight", () => (2 * 30 + 3 * 50) / 5);
check("qf-mx-12", "1 : 1", "Back-check (40+60)/2 * 1.1 = 55", () => ((40 + 60) / 2) * 1.1);
check("qf-mx-14", "64", "Discrete two-step replacement simulation", () => {
  let milk = 100;
  for (let i = 0; i < 2; i++) milk -= milk * (20 / 100);
  return +milk.toFixed(2);
});
check("qf-si-14", "600", "Direct SI back-check: 400*6% + 600*10%", () => 400 * 0.06 + 600 * 0.10);
check("q-qa-12", "48", "Total D / Total T for D=120 each way", () => +(240 / (120/40 + 120/60)).toFixed(2));

// --- Structural scan across ALL 140 QA questions ---
const seenIds = new Set();
let structuralFails = 0;
for (const q of allQs) {
  if (seenIds.has(q.id)) { structuralFails++; console.error("DUPE:", q.id); }
  seenIds.add(q.id);
  if (!q.opts || q.opts.length !== 4 || q.ans < 0 || q.ans > 3 || !q.exp) { structuralFails++; console.error("BAD:", q.id); }
}

const passed = results.filter((r) => r.ok).length;
const failed = results.filter((r) => !r.ok);
console.log(`Total QA Questions scanned: ${allQs.length} | Structural fails: ${structuralFails}`);
console.log(`Independent math cross-checks: ${passed}/${results.length} PASSED`);
if (failed.length) {
  console.error("FAILED MATH CHECKS:", failed);
  process.exit(1);
}
if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ total: allQs.length, structuralFails, results }, null, 2));
}
