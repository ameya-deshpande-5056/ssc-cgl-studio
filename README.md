# SSC CGL 2027 AIR-1 Studio

An open-source, offline-ready, single-page preparation platform for **SSC CGL 2027 (Tier-I & Tier-II)** built with pure HTML, CSS, vanilla ES6 JavaScript, and inline SVG visualizers — **zero build step, zero server, zero paid APIs**.

Inspired by the clean, information-dense engineering architecture of [`gate-da-2027-studio`](https://github.com/pradeep-0918/gate-da-2027-studio) (MIT License), re-engineered from the ground up for **SSC CGL's unique requirements**: foundational arithmetic, mental calculation speed, non-verbal reasoning visualization, vocabulary retention, grammar rules, static GK retrieval, Tier-II Computer Knowledge, and DEST typing practice.

## Core Modules

- **Study Dashboard**: Live coverage counters (auto-computed from real data), exam countdown, daily study streak, subject mastery bars for QA / Reasoning / English / GA / Computer, and quick-launch cards.
- **Complete Syllabus Atlas (`data/syllabus.js` + `data/topics/*.js`)**: Tier-I & Tier-II structured topic atlas with distinct teaching formats per subject:
  - *Quantitative Aptitude*: Step-by-step calculations, mental shortcuts, common traps, worked examples.
  - *Reasoning*: Pattern rules, visual intuition, series/analogy/mirror logic.
  - *English Comprehension*: Grammar rules, right vs wrong examples, contextual usage.
  - *General Awareness*: Structured factual notes & retrieval checkpoints.
  - *Computer Knowledge*: Tier-II core theory, shortcuts, networking & OS basics.
- **Interactive Learning Labs (`assets/visual_lab.js`)**: Pure inline SVG interactive labs covering Percentage-Fraction conversion, Ratio & Mixture Alligation, Time-Speed-Distance (relative motion / trains), Clock Angle geometry, Mirror & Water Image transformer, Seating Arrangement circle, Venn Diagram / Syllogism explorer, Compound vs Simple Interest comparator, and **Speed Math Mental Calculation Trainer** (timed squares, cubes, percentages, multiplication, division).
- **Knowledge Graph**: Interactive SVG prerequisite & cross-topic relationship map across all subjects.
- **Lazy-Loaded Practice Arena (`data/questions/*.js`)**: Filterable by subject, topic, difficulty, and status; supports both *Solved Study Mode* and *Interactive Quiz Mode* with instant step-by-step feedback, bookmarking, and accuracy tracking.
- **SSC-Style CBT Exam Simulator (`assets/exam_engine.js`)**:
  - Real 5-state question palette (Not Visited, Not Answered, Answered, Marked for Review, Answered & Marked).
  - Tier-I & Tier-II marking schemes (`+2 / -0.5` for Tier-I, `+3 / -1` for Tier-II), countdown timer, Pause/Resume, section switching, question paper view, and detailed scorecard with attempt history.
  - Clearly labelled as **trend-based practice sets** — not official SSC papers.
- **Master Formula & Rules Library (`data/formulas/master_formulas.js`)**: Searchable, filterable reference for Quant formulas, fraction-to-percentage tables, Pythagorean triplets, algebra identities, geometry theorems, reasoning rules, and grammar rules with star/pin for exam-eve revision and one-click copy.
- **English Vocabulary Vault (`data/vocabulary/vocab_deck.js`)**: High-frequency idioms, one-word substitutions, synonyms/antonyms, root words, and confusing pairs integrated with spaced repetition.
- **General Awareness & Current Affairs (`data/current_affairs/ca_feed.js`)**: Structured static GK capsules and a clean schema for adding monthly current affairs updates.
- **Spaced Repetition System (`assets/revision.js`)**: Lightweight SM-2 review scheduler (`Again / Hard / Good / Easy`) over formulas, vocabulary, grammar rules, and key GK facts.
- **DEST Typing Practice**: Built-in Tier-II Data Entry Speed Test simulator with live WPM, net WPM, accuracy %, key depressions counter, error highlighting, and printable/copyable summary.
- **PYQ Trend & Difficulty Analysis (`data/pyq/trends.js`)**: Subject-wise weightage, time-budgeting targets, and difficulty distribution framework (clearly tagged as structural guidance rather than fabricated verbatim PYQ claims).
- **Student Profile & Portability (`assets/persistence.js`)**: Automatic `localStorage` persistence with **JSON Export / Import** and reset controls.
- **Command Palette (`Ctrl+K` / `Cmd+K`)**: Instant search across views, syllabus topics, formulas, vocabulary, and interactive labs.
- **Self-Health Diagnostics (`assets/monitor.js`)**: Client-side error boundary and honest runtime audit modal showing exact loaded counts.

## Content Honesty & Status Tracking

This project explicitly avoids fabricated scale claims. Every module tracks its **actual** item count and completion status (`Complete`, `Core`, `Template`) directly inside the UI and Health Diagnostics modal.

- Practice questions, mock sets, vocabulary, and formulas are curated study items designed for concept mastery and speed training — **not** claimed to be 10,000 verified official SSC PYQs.
- Trend benchmarks and time targets are illustrative study guides — **not** official SSC cutoffs or rank predictions.

## Run Locally

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8765/` in any modern browser.

## Run Automated Smoke Tests

```bash
node scripts/smoke_test.js .
```

## Architecture

- Zero build step, pure HTML + CSS + vanilla ES6 JS + inline SVG.
- Modular JS files separated cleanly into UI shell, persistence, navigation, dashboard, visual labs, exam engine, analytics, spaced repetition, and runtime monitor.
- Large subject question banks in `data/questions/` load lazily on demand via dynamic `<script>` tags (`window.SSC_BANK_PARTS`), working seamlessly over `file://`, `localhost`, and GitHub Pages.
- Zero `eval()` anywhere in the codebase.

## License & Attribution

Licensed under the [MIT License](LICENSE). Architectural patterns and UI layout concepts adapted from [`gate-da-2027-studio`](https://github.com/pradeep-0918/gate-da-2027-studio) by `pradeep-0918`.
