# Quantitative Aptitude — Syllabus Coverage & Dependency Map (Phase 1)

This map tracks all **13 Phase-1 arithmetic foundation lessons** in prerequisite order.

> **Honesty notice:** This tracks the 13 arithmetic foundation lessons — **not** the entire official SSC CGL Quantitative Aptitude syllabus (which also includes Number System, Algebra, Geometry, Mensuration, Trigonometry, Statistics, and Data Interpretation).
> Three distinct statuses are tracked separately: **Implemented**, **Automatically Verified**, and **Human-Validated**.

---

## 1. Prerequisite Dependency Order

```mermaid
flowchart LR
  FR["1. Fractions"] --> DEC["2. Decimals"]
  FR --> PCT["3. Percentages"]
  DEC --> PCT
  FR --> RAT["4. Ratio & Proportion"]
  RAT --> AVG["5. Averages"]
  PCT --> PL["6. Profit, Loss & Discount"]
  PCT --> SI["7. Simple Interest"]
  SI --> CI["8. Compound Interest"]
  FR --> TW["9. Time & Work"]
  TW --> PC["10. Pipes & Cisterns"]
  FR --> TSD["11. Time, Speed & Distance"]
  TSD --> TR["12. Trains"]
  RAT --> MIX["13. Mixtures & Alligation"]
  AVG --> MIX
```

---

## 2. Phase-1 Foundation Status (Statuses Kept Strictly Separate)

| # | Lesson | ID | Prerequisite(s) | Worked Examples | Original Qs (E/M/H) | Implemented | Auto-Verified | Human-Validated |
|---|---|---|---|---|---|---|---|---|
| 1 | Fractions | `les-qa-frac` | None | **3** | **15** (5/5/5) | Yes | Yes | No |
| 2 | Decimals | `les-qa-dec` | Fractions | **3** | **15** (5/5/5) | Yes | Yes | No |
| 3 | Percentages | `les-qa-pct` | Fractions, Decimals | **3** | **15** (5/5/5) | Yes | Yes | No |
| 4 | Ratio & Proportion | `les-qa-ratio` | Fractions | **3** | **15** (5/5/5) | Yes | Yes | No |
| 5 | Averages | `les-qa-avg` | Ratio | **3** | **15** (5/5/5) | Yes | Yes | No |
| 6 | Profit, Loss & Discount | `les-qa-pl` | Percentages | **3** | **15** (5/5/5) | Yes | Yes | No |
| 7 | Simple Interest | `les-qa-si` | Percentages | **3** | **15** (5/5/5) | Yes | Yes | No |
| 8 | Compound Interest | `les-qa-ci` | Simple Interest | **3** | **15** (5/5/5) | Yes | Yes | No |
| 9 | Time & Work | `les-qa-tw` | Fractions | **3** | **15** (5/5/5) | Yes | Yes | No |
| 10 | Pipes & Cisterns | `les-qa-pipes` | Time & Work | **3** | **15** (5/5/5) | Yes | Yes | No |
| 11 | Time, Speed & Distance | `les-qa-tsd` | Fractions | **3** | **15** (5/5/5) | Yes | Yes | No |
| 12 | Trains | `les-qa-trains` | Time, Speed & Distance | **3** | **15** (5/5/5) | Yes | Yes | No |
| 13 | Mixtures & Alligation | `les-qa-mix` | Ratio, Averages | **3** | **15** (5/5/5) | Yes | Yes | No |

### Totals
- **Implemented:** `13 / 13` plain-English 10-step lessons — **all 13** now have **3 worked examples** and **15 graded original questions** (`5 Easy / 5 Moderate / 5 Hard`).
- **Question Bank Totals (All Original, 0 Claimed PYQs):**
  - `QA`: `215` (`195` in `data/questions/qa_foundations.js` + `20` in `data/questions/maths.js`)
  - `RE`: `14` (`data/questions/reasoning.js`)
  - `EN`: `12` (`data/questions/english.js`)
  - `GA`: `12` (`data/questions/ga.js`)
  - `CK`: `10` (`data/questions/computer.js`)
  - **Grand Total Practice Qs:** **`263`** (all carry full Phase-2 metadata: `topic`, `subtopic`, `d`, `source: "original"`, `examYear: null`, `timeTargetSec`).
- **Human-Validated:** `0 / 13` — real beginner learner testing has not yet been conducted.

---

## 3. Prerequisite Mastery Gating
- Clicking **Mark Lesson Done** now requires answering at least **2 of 3** Step 9 (Quick Test) questions correctly.
- `assets/dashboard.js` recommends the first unfinished lesson whose prerequisites are met.
- `assets/app.js` displays a calm tip banner linking to unmet prerequisites without harshly locking exploration.
