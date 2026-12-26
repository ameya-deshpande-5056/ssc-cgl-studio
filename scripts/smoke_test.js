/* Automated Headless Node Smoke Test for SSC CGL 2027 AIR-1 Studio */
const fs = require("fs");
const vm = require("vm");
const path = require("path");

const root = process.argv[2] || ".";
const stripQ = (r) => r.split("?")[0].split("#")[0];

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const localRefs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
  .map((m) => m[1])
  .filter((r) => !/^https?:\/\//i.test(r) && !r.startsWith("#") && !r.startsWith("data:"));

const missing = localRefs.filter((r) => !fs.existsSync(path.join(root, stripQ(r))));
console.log("Local asset refs:", localRefs.length, "| Missing:", missing.length, missing);
if (missing.length) process.exit(1);

// Ensure ZERO eval() or new Function() in assets/
for (const f of fs.readdirSync(path.join(root, "assets")).filter((x) => x.endsWith(".js"))) {
  const code = fs.readFileSync(path.join(root, "assets", f), "utf8").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
  if (/\beval\s*\(/.test(code) || /\bnew\s+Function\s*\(/.test(code)) {
    console.error("SECURITY ERROR: eval/Function found in", f);
    process.exit(1);
  }
}
console.log("Zero eval() / Function() check: OK");

const mkNode = (tag = "div") => ({
  tagName: tag, dataset: {}, style: {}, className: "", textContent: "", innerHTML: "",
  value: "", checked: false, hidden: false, disabled: false, children: [],
  classList: {
    _s: new Set(),
    toggle(c, f) { if (f === undefined) this._s.has(c) ? this._s.delete(c) : this._s.add(c); else if (f) this._s.add(c); else this._s.delete(c); },
    add(c) { this._s.add(c); }, remove(c) { this._s.delete(c); }, contains(c) { return this._s.has(c); }
  },
  addEventListener(ev, fn) { if (!this._ev) this._ev = {}; this._ev[ev] = fn; },
  setAttribute() {}, setSelectionRange() {}, focus() {}, remove() {},
  appendChild(c) { this.children.push(c); return c; },
  querySelector() { return mkNode("mock"); },
  querySelectorAll() { return []; }
});

const mainView = mkNode("main");
const sandbox = {
  Math, Object, Array, Number, String, Set, Map, JSON, Date, RegExp, Error, console, parseFloat, parseInt, isNaN,
  setTimeout: () => 1, clearTimeout: () => {}, setInterval: () => 1, clearInterval: () => {},
  Promise, Blob, URL: { createObjectURL: () => "", revokeObjectURL: () => {} },
  alert: () => {}, confirm: () => true, scrollTo: () => {},
  addEventListener: () => {},
  location: { href: "http://127.0.0.1/", pathname: "/", reload: () => {} },
  navigator: { userAgent: "node-ci", clipboard: null },
  localStorage: { _d: {}, length: 0, key(i) { return Object.keys(this._d)[i]; }, getItem(k) { return this._d[k] || null; }, setItem(k, v) { this._d[k] = String(v); this.length = Object.keys(this._d).length; }, removeItem(k) { delete this._d[k]; this.length = Object.keys(this._d).length; } }
};
sandbox.window = sandbox;
sandbox.document = {
  readyState: "complete",
  documentElement: mkNode("html"),
  head: mkNode("head"),
  body: mkNode("body"),
  createElement: (t) => mkNode(t),
  getElementById: (id) => (id === "mainView" ? mainView : mkNode(id)),
  addEventListener: () => {},
  querySelector: (s) => (s === "#mainView" ? mainView : mkNode(s)),
  querySelectorAll: () => []
};
vm.createContext(sandbox);

// Load all scripts referenced in index.html
for (const r of localRefs) {
  const clean = stripQ(r);
  if (clean.endsWith(".js")) {
    vm.runInContext(fs.readFileSync(path.join(root, clean), "utf8"), sandbox, { filename: clean });
  }
}

// Load lazy question banks to verify integrity
for (const f of fs.readdirSync(path.join(root, "data/questions")).filter((x) => x.endsWith(".js")).sort()) {
  vm.runInContext(fs.readFileSync(path.join(root, "data/questions", f), "utf8"), sandbox, { filename: "data/questions/" + f });
}

// Verify Monitor Health Checks
const checks = sandbox.SSC_MONITOR.runChecks();
const bad = checks.filter((c) => !c[3]);
console.log(`Health Checks: ${checks.length - bad.length}/${checks.length} OK`);
if (bad.length) { console.error("FAILED CHECKS:", bad); process.exit(1); }

// Verify Visual Labs render inline SVGs
const vizCat = sandbox.SSC_VIZ_CATALOG || [];
const vizBad = [];
for (const v of vizCat) {
  const el = mkNode("div");
  if (!sandbox.SSC_VISUAL_LAB.mount(el, v.id) || !el.innerHTML.includes("<svg")) vizBad.push(v.id);
}
console.log(`Visual Labs: ${vizCat.length - vizBad.length}/${vizCat.length} OK`);
if (vizBad.length) { console.error("BAD VISUAL LABS:", vizBad); process.exit(1); }

// Verify Safe Calculator
const calcRes = sandbox.SSC_NAV.safeEvalMath("(125*8)/4 + sqrt(144) - 2^3");
if (calcRes !== 254) { console.error("CALC MISMATCH:", calcRes); process.exit(1); }
console.log("Safe Math Evaluator: OK ->", calcRes);

// Render every view
const views = ["dashboard", "learn", "atlas", "graph", "visual_lab", "speed_math", "formulas", "vocab", "gk_ca", "revision", "practice", "exam", "dest", "trends", "analytics"];
for (const v of views) {
  mainView.innerHTML = "";
  sandbox.SSC_APP.renderView(v);
  if (mainView.innerHTML.length < 150) {
    console.error("VIEW TOO SHORT / EMPTY:", v);
    process.exit(1);
  }
  console.log("  View OK:", v.padEnd(12), "->", mainView.innerHTML.length, "chars");
}
// Verify plain-English 10-step lessons cover all 4 core subjects
const lessons = sandbox.SSC_LESSONS || [];
const lSubjs = new Set(lessons.map((l) => l.subject));
for (const req of ["QA", "RE", "EN", "GA"]) {
  if (!lSubjs.has(req)) { console.error("MISSING 10-STEP LESSON FOR:", req); process.exit(1); }
}
console.log("10-Step One-Reading Lessons verified:", lessons.length, "(QA, RE, EN, GA all covered)");
console.log("ALL SMOKE TESTS PASSED!");
