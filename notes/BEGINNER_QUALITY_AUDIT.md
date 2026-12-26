# Beginner Learning Quality Audit — SSC CGL 2027 AIR-1 Studio

**Application path:** `/home/ameya/ssc-cgl-studio`  
**Audit date:** 2026-12-26  
**Honesty notice:** This audit was performed by inspecting the source code and running automated Node.js verification tests. **No live human beginner learner was tested in this session**, so no human comprehension scores are fabricated or claimed.

---

## 1. Defects Found & Fixes Applied

| ID | Severity | Defect Found | Fix Applied |
|---|---|---|---|
| **D1** | **Critical** | `lessonTurnState` (Step 5 Your Turn, Step 6 Harder, Step 9 Quick Test answers) lived only in memory. Reloading mid-lesson wiped every answer. | Persisted `lessonTurnState` inside `SSC_STORE` (`localStorage`) in [persistence.js](file:///home/ameya/ssc-cgl-studio/assets/persistence.js) and [app.js](file:///home/ameya/ssc-cgl-studio/assets/app.js). |
| **D2** | **Critical** | `practiceSession` (`pSubj`, `pMode`, `pLimit`, `pDoneInSet`, `pIdx`) lived only in memory. Reloading mid-practice reset the learner back to Question 1 (`0/5`). | Persisted `practiceSession` inside `SSC_STORE` with `savePracticeSession()` called on every navigation/answer/filter change. |
| **D3** | **High** | `currentLessonId` in `assets/app.js` initialized to hardcoded `"les-qa-pct"` instead of reading `SSC_STORE.get().currentLessonId`. | Updated to initialize from `st.currentLessonId || "les-qa-frac"`. |
| **D4** | **High** | **Percentages (`les-qa-pct`) Step 7** jumped to `25/125 = 1/5 = 20%` and `100 → 120 → 96` without showing the intermediate arithmetic (`₹100 → ₹125`, `20% of ₹120 = ₹24`). | Rewrote Step 7 to show every intermediate step explicitly. |
| **D5** | **High** | **Number Series (`les-re-series`) Step 6** asked a square-number question (`1, 4, 9, 16, 25, ?`) while squares were only mentioned inside a collapsed `<details>` box. Step 7 also said *"Round 2"* without defining it. | Added Step D explaining squares (`2×2=4, 3×3=9, 4×4=16`) in the main lesson body and reworded Step 7 in plain English. |
| **D6** | **High** | **Subject–Verb Agreement (`les-en-sva`) Step 6** tested `'Each of the students'`, which was only inside a collapsed shortcut box, and Step 7 stated *"almost 1 out of 3 grammar questions"* without verified data. | Moved the `'each / everyone / nobody'` rule into main Step 3 and replaced the unverified fraction with *"one of the most common grammar rules in SSC CGL"*. |
| **D7** | **High** | **Fundamental Rights (`les-ga-rights`)** did not define `"Constitution"` in Step 1, did not explain `"minorities"`, and tested the **44th Amendment (1978)** in Step 6 even though it was hidden inside a collapsed `<details>` box. | Added plain-English definitions for Constitution and minorities, and brought the 44th Amendment (1978) into main Step 3. |

---

## 2. Four One-Reading Lessons — Structural Check

| Lesson | Step 1 Avg Words/Sentence | All Tested Rules Shown in Main Text? | Worked Example Shows Reasoning? | Wrong Answer Feedback Simple? | SSC Application Clear & Honest? |
|---|---|---|---|---|---|
| **Percentages (`les-qa-pct`)** | 10 words | **Yes** (after D4 fix) | **Yes** (`₹350 → 10% = ₹35 → 20% = ₹70`) | **Yes** (+ easier 50% fallback) | **Yes** (after D4 fix) |
| **Number Series (`les-re-series`)** | 13 words | **Yes** (after D5 fix) | **Yes** (`+4, +6, +8, +10 → +12 = 42`) | **Yes** (+ easier +2 fallback) | **Yes** (after D5 fix) |
| **Subject–Verb Agreement (`les-en-sva`)** | 13 words | **Yes** (after D6 fix) | **Yes** (cross out `'of players'`) | **Yes** (+ easier `'The girl is'` fallback) | **Yes** (after D6 fix) |
| **Fundamental Rights (`les-ga-rights`)** | 10 words | **Yes** (after D7 fix) | **Yes** (matches Remedies → Art 32) | **Yes** (+ easier child-labour fallback) | **Yes** |

**Incorrect questions or answers found:** **0** (all answers and explanations verified mathematically/factually).

---

## 3. Five Non-Copied Practice Check Questions Per Lesson (Ready for Human Testing)

> These are written specifically for future testing with a real beginner learner — **not** yet answered by a human participant.

### Percentages
1. What is 10% of ₹600? *(Expected: ₹60)*
2. What is 25% of 120? *(Expected: 30)*
3. A shirt costs ₹400 with a 10% discount. How much do you pay? *(Expected: ₹360)*
4. You score 18 out of 30 marks. What is your percentage? *(Expected: 60%)*
5. ₹200 increases by 10% and then decreases by 10%. What is the final value? *(Expected: ₹198)*

### Number Series
1. 5, 9, 13, 17, ? *(Expected: 21)*
2. 2, 4, 8, 16, ? *(Expected: 32)*
3. 4, 9, 16, 25, 36, ? *(Expected: 49)*
4. 10, 12, 16, 22, 30, ? *(Expected: 40)*
5. 50, 45, 40, 35, ? *(Expected: 30)*

### Subject–Verb Agreement
1. The colour of these walls ___ very bright. (`is / are`) *(Expected: is)*
2. Everyone in the room ___ quiet. (`is / are`) *(Expected: is)*
3. Neither the dog nor the cats ___ hungry. (`was / were`) *(Expected: were)*
4. Each of the players ___ a jersey. (`has / have`) *(Expected: has)*
5. The box of chocolates ___ on the shelf. (`is / are`) *(Expected: is)*

### Fundamental Rights
1. Which Article group covers Right to Freedom? *(Expected: Articles 19–22)*
2. Which right lets a citizen approach the Supreme Court if rights are violated? *(Expected: Constitutional Remedies, Art 32)*
3. Can a shop legally employ a 12-year-old child? *(Expected: No — banned under Art 24)*
4. Is the Right to Property a Fundamental Right today? *(Expected: No — moved to Art 300A in 1978)*
5. Which right lets smaller communities protect their language and culture? *(Expected: Cultural & Educational Rights, Art 29–30)*

---

## 4. Verified Automated Tests vs Remaining Limitations

### Verified by Automated Testing
- **Revision Deck Integrity:** `69` total cards, `69` unique IDs, `0` duplicates.
- **Persistence & Reload:** `lessonTurnState`, `practiceSession`, `currentLessonId`, `microUnitsDone`, `lessonsDone`, `prefs` all persist and restore cleanly via `localStorage` and deep-merge `importJson()`.
- **Accessibility & ADHD-Friendly UI:** 6 primary nav items, Focus Mode toggle, optional pauseable timer, font scaling (`normal / lg / xl`), reading width (`focused / comfortable / wide`), light/dark themes, reduced motion toggle + `@media (prefers-reduced-motion: reduce)`.
- **Security & Syntax:** Zero `eval()`, zero `new Function()`, all JS files pass `node --check`, all 15 views render with 0 missing local assets.

### Remaining Limitations (Honest Disclosure)
1. **No live human beginner test conducted yet** — real comprehension evidence requires observing actual beginners solving the 5 check questions above.
2. **No browser-based visual/viewport screenshot test run** — responsive layout was audited via CSS media queries (`1024px`, `820px`) rather than rendered device screenshots.
3. **`batchDoneCount` in `assets/revision.js`** is still in-memory (resets to `0/5` on reload, though all scheduled `due` dates persist properly).
4. **Resetting progress** clears `localStorage` cleanly, which is intentional; users should export JSON backups before resetting.
