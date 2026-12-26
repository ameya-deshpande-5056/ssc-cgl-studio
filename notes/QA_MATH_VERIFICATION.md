# Quantitative Aptitude Mathematical Verification Report (140 Questions)

**Verified files:** `data/questions/quant.js` (`20 Qs`) + `data/questions/qa_foundations.js` (`120 Qs`) = **`140` total original QA questions**  
**Verifier script:** [verify_qa_math.js](file:///home/ameya/ssc-cgl-studio/scripts/verify_qa_math.js)

---

## 1. Summary

| Check | Result |
|---|---|
| Total QA questions scanned | **140 / 140** |
| Structural integrity (4 options, valid `ans`, non-empty `exp`, unique IDs) | **140 / 140 passed (0 failures)** |
| Independent mathematical cross-checks (high-risk groups) | **36 / 36 passed (0 mismatches)** |
| PYQs claimed | **0** (all `source: "original"`, `examYear: null`) |

---

## 2. Independent Solution Methods Used (High-Risk Groups)

1. **Compound Interest & Compounding Periods** (`qf-ci-02`, `qf-ci-06`, `qf-ci-08`, `qf-ci-09`, `qf-ci-12`, `qf-ci-13`, `qf-ci-15`, `q-qa-05`)
   - Method: Year-by-year multiplicative compounding loops, direct `CI − SI` difference, half-yearly loop, and `5 × log₂(8)`.
   - Result: **8 / 8 passed**.
2. **Successive Discounts & False Weight** (`qf-pl-07`, `qf-pl-11`, `qf-pl-12`, `qf-pl-14`, `qf-pl-15`, `q-qa-01`)
   - Method: Sequential price multipliers (`100 × 0.8 × 0.9`, `100 × 0.9 × 0.9 × 0.8`), explicit `CP` sum for same-SP trap (`1200/1.2 + 1200/0.8 = 2500` vs `SP = 2400 → −4%`), revenue-vs-actual-weight ratios.
   - Result: **6 / 6 passed**.
3. **Work by Multiple Workers (incl. Alternate Days)** (`qf-tw-11`, `qf-tw-12`, `qf-tw-13`, `qf-tw-15`, `q-qa-10`)
   - Method: Fraction-rate equations and a **day-by-day discrete simulation** for alternate-day work (`qf-tw-13` → Day `13`).
   - Result: **5 / 5 passed**.
4. **Pipes with Leaks (incl. Alternate Hours)** (`qf-pi-06`, `qf-pi-08`, `qf-pi-11`, `qf-pi-12`, `qf-pi-13`, `qf-pi-14`)
   - Method: Reciprocal net rates and an **hour-by-hour discrete tank simulation** for alternate pipes (`qf-pi-14` → Hour `19`).
   - Result: **6 / 6 passed**.
5. **Trains & Relative Speed** (`q-qa-11`, `qf-tr-08`, `qf-tr-09`, `qf-tr-12`, `qf-tr-13`, `qf-tr-15`)
   - Method: Direct unit-converted `distance / (speed × 5/18)` and `Δdistance / Δtime`.
   - Result: **6 / 6 passed**.
6. **Mixtures, Weighted Average & Replacement** (`qf-mx-09`, `qf-mx-12`, `qf-mx-14`, `qf-si-14`, `q-qa-12`)
   - Method: Direct weighted average cost/weight, back-substitution check for split loan (`400×6% + 600×10% = 84`), discrete two-step replacement loop (`100 → 80 → 64`), and fixed-distance round-trip `Total D / Total T` (`D = 120` each way → `48 km/h`).
   - Result: **5 / 5 passed**.

---

## 3. Honest Scope Note

- The remaining `104` straightforward single-step arithmetic items (e.g., `50 × 3 = 150`, `20% of 1000 = 200`, `10 ÷ 2 = 5`) passed full structural checks; the `36` independent checks specifically targeted all high-risk, multi-step, and trap-prone calculations.
- **Prerequisite mastery gating** (`requiring a minimum score on the lesson test before marking a prerequisite complete`) and **difficulty calibration against real SSC CGL cutoffs** remain planned for the next phase after your live human beginner test on Fractions, Decimals, and Percentages.
