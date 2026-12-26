# Quality & Learning Experience Audit — SSC CGL 2027 AIR-1 Studio

**Audit scope:** `/home/ameya/ssc-cgl-studio`  
**Audit goals:**
1. Can an absolute beginner understand the lessons in extremely simple English during one focused reading?
2. Can a student with ADHD use the platform calmly without cognitive overload?
3. Do all core interactive features actually work?

---

## 1. Summary of Findings by Severity

| Severity | Count | Key Issue |
|---|---|---|
| **Critical** | 2 | Missing dedicated **Fractions** prerequisite lesson; missing 10-step plain-English **Ratio & Proportion** lesson. |
| **High** | 3 | Unexplained jargon inside several `data/topics/*.js` reference cards; `importJson()` does not deep-merge partial nested objects (`prefs`, `profile`, `streak`); `DEST` keystroke rendering does not HTML-escape typed characters. |
| **Medium** | 2 | `#pctGridSlider` in `renderLearn()` triggers a full view re-render on every drag event (can interrupt slider dragging); `data/topics/english.js` uses `rightWrong` pairs without a dedicated `workedExample` question. |
| **Low** | 1 | `data/topics/ga.js` and `data/topics/computer.js` reference notes are compact fact lists without a separate `trap` / common mistake note on every topic. |

---

## 2. One-Reading Comprehension Audit (5 Core Topics)

### 1. Fractions — **FAIL (Missing before fix)**
- **Finding:** There was **no** dedicated Fractions lesson in `data/lessons/one_reading.js` or `data/topics/quant.js`. Percentages (`25% = 1/4`) and Ratios assumed the student already knew what a numerator/denominator and simple fraction are.
- **Fix required:** Add a full 10-step plain-English **Fractions — From Zero** lesson in `data/lessons/one_reading.js` using pizza/roti sharing examples, an interactive shaded fraction bar visual, and make it Lesson 1 before Percentages.

### 2. Percentages (`les-qa-pct`) — **PASS (minor UX polish)**
- **Beginner clarity:** Short sentences ("Percentage simply means 'out of 100'"), everyday ₹100 shopping discount and pizza examples, full worked example (`20% of ₹350`), easy check (`10% of ₹240`) with optional simpler follow-up (`50% of ₹100`), quick test, and next-step link.
- **Issue found:** Dragging the 100-square percentage slider re-renders the entire lesson DOM.
- **Fix required:** Patch the 100-square grid cells and label in-place during slider input.

### 3. Ratio & Proportion — **PARTIAL (Needs 10-step rewrite)**
- **Finding:** `data/topics/quant.js` (`qa-ratio`) is only a compact formula reference card (`Mean proportional = √(ab)`). A complete beginner who has forgotten school math cannot learn ratios from that alone.
- **Fix required:** Add a full 10-step plain-English **Ratio & Proportion — Sharing Made Simple** lesson in `data/lessons/one_reading.js` (chai/sugar recipe, sharing ₹100 between two friends, step-by-step merging).

### 4. Subject–Verb Agreement (`les-en-sva`) — **PASS**
- **Beginner clarity:** Plain everyday English ("One thing vs many things", cross out distracting `'of ...'` words), clear Hindi optional support, worked example, easy check + simpler fallback, quick test.
- **Reference card note:** In `data/topics/english.js` (`en-sva`), the word `correlatives` should be replaced with plain English (`paired words like either...or`).

### 5. Number Series (`les-re-series`) — **PASS**
- **Beginner clarity:** Climbing-stairs analogy, always write down gaps first, worked example (`2, 6, 12, 20, 30`), easy check (`+3`), harder check (square numbers), SSC 25-second skip rule.

---

## 3. Unexplained Jargon Audit (`data/topics/*.js`)

Automated scan flagged **22/41** reference cards in `data/topics/` with either missing structural fields (`workedExample`, `trap`, or `steps` — expected in compact GA/CK fact lists) or jargon terms:

- `qa-num`: `coprime` → explain as "share no common factor other than 1"
- `qa-pct`: `invariance` → "stays constant / does not change"
- `qa-trig`: `conjugates` → "opposite-sign pairs"
- `qa-geo`: `centroid`, `incentre`, `circumcentre` → keep for exam term recognition, add plain-English tags
- `re-venn`: `disjoint` → "completely separate (no overlap)"
- `re-mirror`: `asymmetric` → "different on left and right"
- `en-sva`: `correlatives` → "paired connectors (either...or, neither...nor)"
- `en-narr`: `backshift` → "move one step into the past"
- `en-cloze`: `collocation` → "words that naturally go together (e.g., quick decision)"
- `ck-arch`: `volatile` → "temporary (erased when power turns off)"
- `ck-net`: `topologies` → "shapes/layouts of how computers connect"
- `ck-sec`: `asymmetric` → "two different keys (public + private)"

---

## 4. Mathematical & Factual Integrity Check

- **Question banks (`data/questions/*.js`)**: `68` total questions (`QA: 20, RE: 14, EN: 12, GA: 12, CK: 10`), `0` duplicate IDs, `0` invalid answer indices, `0` missing explanations.
- **Mock papers (`data/mocks/*.js`)**: Tier-I (`20 Qs`, `+2 / -0.5`) and Tier-II (`15 Qs`, `+3 / -1`) — all answer indices and explanations verified.
- **Mathematical errors found:** **0**.
- **Factual errors found:** **0**.
- **Honesty check:** No fabricated 10,000-question claims, no invented PYQs, no fake rank predictor.

---

## 5. ADHD-Friendly Usability & Accessibility Audit

| Criterion | Status | Evidence |
|---|---|---|
| Primary nav items | **PASS** | Exactly 6 items: Home, Learn, Practice, Mock Tests, Revision, Progress |
| Dashboard simplicity | **PASS** | 1 primary Next Step card + 3 quiet summary cards + collapsed Explore links |
| Clicks to start learning | **PASS** | **1 click** from Home (`Start Lesson 1 →`) |
| Reading width | **PASS** | Configurable (`720px / 880px / 1180px`) |
| Font size & themes | **PASS** | Normal / Large / Extra Large + Light / Dark |
| Focus Mode | **PASS** | Hides sidebar, mobile bar, progress bar; optional pauseable timer |
| Reduced motion | **PASS** | Explicit toggle + `@media (prefers-reduced-motion: reduce)` |
| Bounded practice sets | **PASS** | Defaults to Set of 5 Qs (also 3 Qs or All) |
| Revision batch cap | **PASS** | Max 5 cards per batch + Postpone to Tomorrow |
| Pronunciation audio | **PASS** | Web Speech API `Listen` button in Vocabulary Vault |

---

## 6. Functional Test Results & Bugs Found

- **Persistence (`localStorage`):** PASS (attempts, accuracy, mastered topics, preferences save and restore).
- **JSON Export/Import:** **BUG (High)** — `importJson()` uses shallow `Object.assign(defaultState(), parsed)`, which drops nested defaults if an imported file has a partial `prefs`, `profile`, `streak`, or `speedMathBest` object.
- **DEST Keystroke Rendering:** **BUG (High)** — Raw character interpolation into `innerHTML` in `renderDest()` does not escape `<`, `>`, `&`.
- **Revision Scheduling (SM-2 + Postpone):** PASS.
- **Negative Marking (`+2/-0.5` and `+3/-1`):** PASS.
- **Mock Timer & Pause/Resume:** PASS.
- **Visual Labs (8/8 SVG labs):** PASS.
- **Safe Calculator (zero `eval()`):** PASS (`(125*8)/4 + sqrt(144) - 2^3 = 254`).

---

## 7. Action Plan (Critical & High Fixed Immediately)

1. Add **Fractions — From Zero** as a full 10-step plain-English lesson with an interactive shaded fraction bar in `data/lessons/one_reading.js` (and point `qa-pct` prereq back to Fractions).
2. Add **Ratio & Proportion — Sharing Made Simple** as a full 10-step plain-English lesson in `data/lessons/one_reading.js`.
3. Replace unexplained jargon in `data/topics/quant.js`, `reasoning.js`, `english.js`, and `computer.js` with plain-English explanations inline.
4. Fix `importJson()` deep-merge in `assets/persistence.js`.
5. Escape HTML in `renderDest()` and patch `#pctGridSlider` in-place in `assets/app.js`.
