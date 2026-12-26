# Question Bank Integrity & Verification Policy

## Source Classification Rules
Every question in `data/questions/*.js` carries explicit provenance metadata:
- `source: "original"` — written fresh for concept mastery & exam-style practice.
- `source: "mock"` — original mock-test item reserved for full/sectional simulations.
- `source: "pyq"` — **ONLY** allowed when traceable to a verified official SSC question paper with `examYear` and tier recorded.

> **Current verified/traceable public PYQ count:** `14` (stored separately in `data/questions/verified_pyqs.js` — each carries `examYear`, `tier`, `shift`, and public `sourceRef`). Full multi-shift response-sheet archives (thousands of questions) remain hosted on official `ssc.gov.in` portals and public PDF repositories. No question is invented or disguised as a PYQ.

## Metadata Schema
Each question includes:
- `id` (unique across entire repository)
- `s` (subject code: `QA`, `RE`, `EN`, `GA`, `CK`, `ST`, `FE`)
- `topic` & `subtopic`
- `d` (`Easy`, `Moderate`, `Hard`)
- `opts` (array of 4 valid options)
- `ans` (0-indexed integer `0..3`)
- `exp` (complete plain-English explanation)
- `source` (`original` / `mock` / `pyq`)
- `examYear` (`null` for original items)
- `timeTargetSec` (suggested solving time in seconds)

## Independent Verification
- `scripts/verify_qa_math.js` independently cross-checks quantitative calculations.
- `scripts/verify_all_questions.js` scans **every** question file for duplicate IDs, invalid option counts, out-of-range answers, missing explanations, missing metadata, and unverified PYQ claims.
