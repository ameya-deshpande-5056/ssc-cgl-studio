/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — Main Application Orchestrator
   Plain-English 10-Step Lessons · Bounded Practice · Vocab Audio · Atlas · DEST
   ========================================================================== */
window.SSC_APP = (function () {
  "use strict";

  // View state (lessonTurnState & practiceSession persisted in SSC_STORE)
  const _initSt = () => window.SSC_STORE.get();
  let currentLessonId = _initSt().currentLessonId || "les-qa-frac";
  let atlasSubj = "QA";
  let atlasTopicId = "qa-pct";
  let fSubj = "ALL";
  let fSearch = "";
  let fOnlyStar = false;
  let vType = "ALL";
  let vSearch = "";
  let pSubj = (_initSt().practiceSession && _initSt().practiceSession.subj) || "QA";
  let pMode = (_initSt().practiceSession && _initSt().practiceSession.mode) || "quiz";
  let pLimit = (_initSt().practiceSession && typeof _initSt().practiceSession.limit === "number") ? _initSt().practiceSession.limit : 5;
  let pDoneInSet = (_initSt().practiceSession && _initSt().practiceSession.doneInSet) || 0;
  let pDiff = "ALL";
  let pIdx = (_initSt().practiceSession && _initSt().practiceSession.idx) || 0;
  let pDraft = null;
  let bankLoaded = {};
  let bankPromises = {};
  let pctGridVal = 25;

  function savePracticeSession() {
    const st = window.SSC_STORE.get();
    st.practiceSession = { subj: pSubj, mode: pMode, limit: pLimit, doneInSet: pDoneInSet, idx: pIdx };
    window.SSC_STORE.save();
  }

  // DEST typing state
  const DEST_PASSAGES = [
    "Consistency in daily preparation builds both conceptual clarity and examination stamina. Aspirants who revise core arithmetic identities, grammar rules, and high-frequency vocabulary through spaced repetition consistently outperform those who cram at the last moment. Accuracy must always precede speed when negative marking applies.",
    "The Staff Selection Commission conducts the Combined Graduate Level examination in two major tiers to assess quantitative aptitude, logical reasoning, English comprehension, general awareness, and computer proficiency. Smart time budgeting across easy, moderate, and calculative questions ensures maximum net score without panic."
  ];
  let destIdx = 0;
  let destText = "";
  let destStart = null;
  let destFinished = false;

  const SUBJ_TO_FILE = { QA: "maths", RE: "reasoning", EN: "english", GA: "ga", CK: "computer" };

  function allTopics() {
    return Object.values(window.SSC_TOPICS_PARTS || {}).flat();
  }

  function playChime(ok) {
    try {
      const prefs = (window.SSC_STORE.get().prefs) || {};
      if (!prefs.sounds || typeof window.AudioContext === "undefined") return;
      const ctx = new window.AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = ok ? 520 : 280;
      gain.gain.value = 0.05;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => { osc.stop(); ctx.close(); }, 140);
    } catch { /* Silent graceful fallback */ }
  }

  function speakWord(text) {
    try {
      if (typeof window.speechSynthesis === "undefined") return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-IN";
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch { /* Graceful fallback */ }
  }

  function loadBank(code) {
    if (!SUBJ_TO_FILE[code]) return Promise.resolve(false);
    if (window.SSC_BANK_PARTS && Array.isArray(window.SSC_BANK_PARTS[code])) {
      bankLoaded[code] = true;
      return Promise.resolve(true);
    }
    if (bankPromises[code]) return bankPromises[code];
    const loadOne = (src) => new Promise((res) => {
      const sc = document.createElement("script");
      sc.src = src;
      sc.async = true;
      sc.onload = () => res(true);
      sc.onerror = () => res(false);
      document.head.appendChild(sc);
    });
    bankPromises[code] = (async () => {
      const ok = await loadOne(`data/questions/${SUBJ_TO_FILE[code]}.js?v=3`);
      if (code === "QA" && ok) {
        await loadOne("data/questions/qa_foundations.js?v=3");
        if (window.SSC_BANK_PARTS && Array.isArray(window.SSC_BANK_PARTS.QA_FOUNDATIONS)) {
          const seen = new Set(window.SSC_BANK_PARTS.QA.map((q) => q.id));
          window.SSC_BANK_PARTS.QA_FOUNDATIONS.forEach((q) => { if (!seen.has(q.id)) window.SSC_BANK_PARTS.QA.push(q); });
        }
      }
      if (ok) { bankLoaded[code] = true; return true; }
      delete bankPromises[code];
      return false;
    })();
    return bankPromises[code];
  }

  function openLesson(id) {
    currentLessonId = id;
    const st = window.SSC_STORE.get();
    st.currentLessonId = id;
    window.SSC_STORE.save();
    window.SSC_NAV.go("learn");
  }

  function openPracticeSubject(code, limit = 5) {
    pSubj = code;
    pLimit = limit;
    pDoneInSet = 0;
    pIdx = 0;
    pDraft = null;
    savePracticeSession();
    window.SSC_NAV.go("practice");
  }

  function openAtlasSubject(code) {
    atlasSubj = code;
    const list = (window.SSC_TOPICS_PARTS || {})[code] || [];
    if (list.length) atlasTopicId = list[0].id;
    window.SSC_NAV.go("atlas");
  }

  function openTopic(topicId) {
    const t = allTopics().find((x) => x.id === topicId);
    if (t) { atlasSubj = t.subject; atlasTopicId = t.id; }
    window.SSC_NAV.go("atlas");
  }

  const escapeHtml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  // ---- 1. CALM 10-STEP "ONE-READING" LEARN VIEW ----
  function renderLearn(root) {
    const st = window.SSC_STORE.get();
    const prefs = st.prefs || {};
    const lessons = window.SSC_LESSONS || [];
    const lesson = lessons.find((l) => l.id === currentLessonId) || lessons[0];
    if (!lesson) { root.innerHTML = `<div class="card">No lessons loaded.</div>`; return; }

    currentLessonId = lesson.id;
    st.currentLessonId = lesson.id;
    st.lessonTurnState = st.lessonTurnState || {};
    const ts = st.lessonTurnState[lesson.id] = st.lessonTurnState[lesson.id] || { picked: null, simplerPicked: null, harderPicked: null, qt: {} };
    ts.qt = ts.qt || {};
    const isDone = !!st.lessonsDone[lesson.id];

    const fractionHtml = lesson.visual === "fraction_bar" ? `
      <div class="card card-muted stack" style="margin-top:12px;">
        <div class="space-between">
          <strong>Simple Fraction Picture</strong>
          <span class="chip chip-primary">3 out of 4 = 3/4</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;max-width:340px;">
          <div style="height:44px;border-radius:8px;background:var(--primary);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;">1/4</div>
          <div style="height:44px;border-radius:8px;background:var(--primary);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;">1/4</div>
          <div style="height:44px;border-radius:8px;background:var(--primary);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;">1/4</div>
          <div style="height:44px;border-radius:8px;background:var(--surface-mid);border:1px dashed var(--border);color:var(--text-muted);display:flex;align-items:center;justify-content:center;font-weight:600;">1/4</div>
        </div>
        <p style="font-size:12.5px;color:var(--text-muted);margin:0;">3 shaded pieces out of 4 equal pieces = <strong>3/4</strong>. 1 empty piece left = <strong>1/4</strong>.</p>
      </div>` : "";

    const gridHtml = lesson.visual === "pct_grid" ? `
      <div class="card card-muted stack" style="margin-top:12px;">
        <div class="space-between">
          <strong>100-Square Percentage Picture</strong>
          <span class="chip chip-primary" id="pctGridBadge">${pctGridVal} out of 100 = ${pctGridVal}%</span>
        </div>
        <div class="row" style="align-items:flex-start;gap:20px;">
          <div class="pct-grid-100" id="pctGridBox" aria-label="${pctGridVal} squares out of 100 shaded">
            ${Array.from({ length: 100 }, (_, i) => `<div class="pct-cell ${i < pctGridVal ? "filled" : ""}"></div>`).join("")}
          </div>
          <div class="stack" style="flex:1;min-width:180px;">
            <label style="font-size:13px;">Slide to shade squares: <b id="pctGridLabel">${pctGridVal}%</b><br/>
              <input type="range" min="0" max="100" value="${pctGridVal}" id="pctGridSlider" style="width:100%;accent-color:var(--primary);margin-top:6px;">
            </label>
            <div class="row" style="gap:6px;">
              ${[10, 20, 25, 50, 75].map((v) => `<button class="btn btn-sm ${pctGridVal === v ? "btn-primary" : ""}" data-pg="${v}" type="button">${v}%</button>`).join("")}
            </div>
            <p style="font-size:12.5px;color:var(--text-muted);margin:0;" id="pctGridCaption">Every small square is 1%. Shaded squares = ${pctGridVal}%. Unshaded = ${100 - pctGridVal}%.</p>
          </div>
        </div>
      </div>` : "";

    const missingPrereqs = (lesson.prereqs || [])
      .filter((pid) => !st.lessonsDone[pid])
      .map((pid) => lessons.find((x) => x.id === pid))
      .filter(Boolean);

    const workedHtml = Array.isArray(lesson.step4WorkedExamples) && lesson.step4WorkedExamples.length
      ? lesson.step4WorkedExamples.map((ex, i) => `
          <div class="card card-muted stack" style="gap:6px;margin-bottom:10px;">
            <strong>${ex.title || `Example ${i + 1}`}: ${ex.question}</strong>
            <ol style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:4px;">
              ${ex.steps.map((s) => `<li>${s}</li>`).join("")}
            </ol>
            <div class="formula-box"><strong>Answer:</strong> ${ex.answer}</div>
          </div>`).join("")
      : `<h3>${lesson.step4Worked.question}</h3>
         <ol style="margin:0 0 10px;padding-left:20px;display:flex;flex-direction:column;gap:6px;font-size:1rem;">
           ${lesson.step4Worked.steps.map((s) => `<li>${s}</li>`).join("")}
         </ol>
         <div class="formula-box"><strong>Final Answer:</strong> ${lesson.step4Worked.answer}</div>`;

    root.innerHTML = `
      <div class="view-header">
        <div>
          <h1>Learn — Simple Step-by-Step</h1>
          <p class="view-sub">Plain everyday English. One idea at a time. No prior knowledge assumed.</p>
        </div>
        <div class="row">
          <button class="btn btn-sm lesson-mobile-btn" id="lessonDrawerBtn" type="button">Lessons (${lessons.length})</button>
          <button class="btn btn-sm ${isDone ? "btn-primary" : ""}" id="lesMarkDoneBtn" type="button">${isDone ? "✓ Completed" : "Mark Lesson Done"}</button>
        </div>
      </div>

      <div class="lesson-shell">
        ${missingPrereqs.length ? `
          <div class="card card-amber stack" style="gap:8px;">
            <strong>Helpful tip — read these earlier lessons first:</strong>
            <div class="row" style="gap:6px;">
              ${missingPrereqs.map((mp) => `<button class="btn btn-sm btn-secondary" data-lid="${mp.id}" type="button">Start: ${mp.title.split("—")[0].trim()} →</button>`).join("")}
            </div>
          </div>` : ""}
        <!-- Micro-Units Checklist -->
        ${lesson.microUnits ? `
          <div class="card stack" style="gap:8px;">
            <div class="space-between">
              <strong style="font-size:13px;">Small Bite-Sized Units (${lesson.microUnits.filter((u) => st.microUnitsDone[u.id]).length}/${lesson.microUnits.length})</strong>
              <span class="chip">~${lesson.sessionMin} min total</span>
            </div>
            <div class="grid-2" style="gap:6px;">
              ${lesson.microUnits.map((u) => {
                const done = !!st.microUnitsDone[u.id];
                return `<label class="micro-unit-row ${done ? "done" : ""}"><input type="checkbox" data-mu="${u.id}" ${done ? "checked" : ""}><span>${u.title}</span></label>`;
              }).join("")}
            </div>
          </div>` : ""}

        <!-- Step 1: The Idea -->
        <section class="lesson-step-card">
          <span class="lesson-step-num">Step 1 · The Idea</span>
          <h3>${lesson.title}</h3>
          ${lesson.step1Idea.map((line) => `<p>${line}</p>`).join("")}
          ${prefs.showHindi && lesson.hindiNote ? `<div class="hindi-box"><strong>हिन्दी में सरल अर्थ:</strong> ${lesson.hindiNote}</div>` : ""}
          ${fractionHtml}
          ${gridHtml}
        </section>

        <!-- Step 2: Everyday Example -->
        <section class="lesson-step-card">
          <span class="lesson-step-num">Step 2 · Everyday Example</span>
          <h3>See it in real life</h3>
          ${lesson.step2Everyday.map((line) => `<p>${line}</p>`).join("")}
        </section>

        <!-- Step 3: How It Works + Progressive Disclosure -->
        <section class="lesson-step-card">
          <span class="lesson-step-num">Step 3 · How It Works</span>
          <h3>Tiny step-by-step logic</h3>
          ${lesson.step3HowItWorks.map((line) => `<p>${line}</p>`).join("")}
          <div class="stack" style="gap:8px;margin-top:12px;">
            ${lesson.whyDetails ? `<details class="calm-details"><summary>Explain why this works</summary><div class="calm-details-body">${lesson.whyDetails}</div></details>` : ""}
            ${lesson.extraExample ? `<details class="calm-details"><summary>Show another example</summary><div class="calm-details-body">${lesson.extraExample}</div></details>` : ""}
            ${lesson.shortcut ? `<details class="calm-details"><summary>Show the shortcut</summary><div class="calm-details-body">${lesson.shortcut}</div></details>` : ""}
            ${lesson.commonMistake ? `<details class="calm-details"><summary>Common mistakes to avoid</summary><div class="calm-details-body">${lesson.commonMistake}</div></details>` : ""}
          </div>
        </section>

        <!-- Step 4: Worked Example(s) -->
        <section class="lesson-step-card">
          <span class="lesson-step-num">Step 4 · Worked Examples</span>
          ${workedHtml}
        </section>

        <!-- Step 5: Your Turn (Easy Question + Supportive Feedback + Simpler Option) -->
        <section class="lesson-step-card">
          <span class="lesson-step-num">Step 5 · Your Turn (Easy)</span>
          <h3>${lesson.step5YourTurn.q}</h3>
          <div class="stack" style="gap:8px;">
            ${lesson.step5YourTurn.opts.map((opt, i) => {
              let cls = "";
              if (ts.picked !== null) {
                if (i === lesson.step5YourTurn.ans) cls = "correct";
                else if (i === ts.picked) cls = "wrong";
              }
              return `<button class="q-opt ${cls}" data-yt="${i}" type="button"><span class="q-opt-key">${String.fromCharCode(65 + i)}</span><span>${opt}</span></button>`;
            }).join("")}
          </div>
          ${ts.picked !== null ? (
            ts.picked === lesson.step5YourTurn.ans
              ? `<div class="card card-accent" style="margin-top:12px;padding:12px;"><strong style="color:var(--success);">Correct!</strong> ${lesson.step5YourTurn.okWhy}</div>`
              : `<div class="card card-amber" style="margin-top:12px;padding:12px;">
                  <strong>Good try — here is the clear answer:</strong> ${lesson.step5YourTurn.wrongWhy}
                  <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">Concept to remember: <b>${lesson.step5YourTurn.concept}</b></div>
                  ${lesson.step5YourTurn.simplerQ ? `
                    <div style="margin-top:10px;padding-top:10px;border-top:1px dashed var(--border);">
                      <div style="font-weight:600;margin-bottom:6px;">${lesson.step5YourTurn.simplerQ.q}</div>
                      <div class="row" style="gap:6px;">
                        ${lesson.step5YourTurn.simplerQ.opts.map((so, si) => `<button class="btn btn-sm ${ts.simplerPicked === si ? (si === lesson.step5YourTurn.simplerQ.ans ? "btn-primary" : "btn-danger") : ""}" data-simp="${si}" type="button">${so}</button>`).join("")}
                      </div>
                      ${ts.simplerPicked !== null ? `<div style="font-size:12.5px;margin-top:6px;">${lesson.step5YourTurn.simplerQ.why}</div>` : ""}
                    </div>` : ""}
                </div>`
          ) : ""}
        </section>

        <!-- Step 6: A Little Harder -->
        <section class="lesson-step-card">
          <span class="lesson-step-num">Step 6 · A Little Harder</span>
          <h3>${lesson.step6Harder.q}</h3>
          <div class="stack" style="gap:8px;">
            ${lesson.step6Harder.opts.map((opt, i) => {
              let cls = "";
              if (ts.harderPicked !== null) {
                if (i === lesson.step6Harder.ans) cls = "correct";
                else if (i === ts.harderPicked) cls = "wrong";
              }
              return `<button class="q-opt ${cls}" data-hd="${i}" type="button"><span class="q-opt-key">${String.fromCharCode(65 + i)}</span><span>${opt}</span></button>`;
            }).join("")}
          </div>
          ${ts.harderPicked !== null ? `
            <div class="card card-muted" style="margin-top:12px;padding:12px;">
              <strong>${ts.harderPicked === lesson.step6Harder.ans ? "Well done!" : "Here is how to solve it:"}</strong>
              ${ts.harderPicked === lesson.step6Harder.ans ? lesson.step6Harder.okWhy : lesson.step6Harder.wrongWhy}
            </div>` : ""}
        </section>

        <!-- Step 7: SSC CGL Application -->
        <section class="lesson-step-card">
          <span class="lesson-step-num">Step 7 · SSC CGL Application</span>
          <h3>How the exam tests this</h3>
          <p style="white-space:pre-line;">${lesson.step7SscApp}</p>
        </section>

        <!-- Step 8: Remember This -->
        <section class="lesson-step-card">
          <span class="lesson-step-num">Step 8 · Remember This</span>
          <h3>Quick summary</h3>
          <ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px;font-size:1rem;">
            ${lesson.step8Remember.map((r) => `<li>${r}</li>`).join("")}
          </ul>
        </section>

        <!-- Step 9: Quick Test -->
        <section class="lesson-step-card">
          <span class="lesson-step-num">Step 9 · Quick Test (${lesson.step9QuickTest.length} Qs)</span>
          <h3>Check your understanding</h3>
          <div class="stack" style="gap:14px;">
            ${lesson.step9QuickTest.map((tq, qi) => {
              const pk = ts.qt[qi];
              return `<div style="padding-bottom:12px;border-bottom:1px solid var(--border-subtle);">
                <div style="font-weight:600;margin-bottom:8px;">${qi + 1}. ${tq.q}</div>
                <div class="row" style="gap:6px;">
                  ${tq.opts.map((o, oi) => `<button class="btn btn-sm ${pk !== undefined ? (oi === tq.ans ? "btn-primary" : (oi === pk ? "btn-danger" : "")) : ""}" data-qt="${qi}:${oi}" type="button">${o}</button>`).join("")}
                </div>
                ${pk !== undefined ? `<div style="font-size:12.5px;color:var(--text-muted);margin-top:6px;">${tq.exp}</div>` : ""}
              </div>`;
            }).join("")}
          </div>
        </section>

        <!-- Step 10: Next Step -->
        <section class="lesson-step-card card-accent">
          <span class="lesson-step-num">Step 10 · Next Step</span>
          <h3>Ready for what comes next?</h3>
          <p>${lesson.nextReason}</p>
          <div class="row">
            <button class="btn btn-primary" id="lesNextBtn" type="button">Go to Next Lesson →</button>
            <button class="btn" id="lesPracticeBtn" type="button">Practice 5 ${lesson.subject} Qs</button>
          </div>
        </section>

        <!-- Calm Secondary Links for Going Deeper -->
        <div class="card card-muted stack" style="gap:8px;">
          <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:var(--text-faint);">Go Deeper Anytime</div>
          <div class="row" style="gap:8px;">
            <button class="btn btn-sm" data-deep="atlas" type="button">Full Syllabus Atlas</button>
            <button class="btn btn-sm" data-deep="visual_lab" type="button">Visual Labs</button>
            <button class="btn btn-sm" data-deep="formulas" type="button">Formula &amp; Rules</button>
            <button class="btn btn-sm" data-deep="vocab" type="button">English Vocab</button>
            <button class="btn btn-sm" data-deep="gk_ca" type="button">GK &amp; Current</button>
            <button class="btn btn-sm" data-deep="graph" type="button">Knowledge Graph</button>
          </div>
        </div>
      </div>

    `;

    // Render collapsible tree into persistent edge-docked right rail (#lessonRail)
    const rail = document.getElementById("lessonRail");
    if (rail) {
      rail.hidden = false;
      const treeHtml = [
        {
          tierLabel: "Tier-I & II Paper-I (All Posts)",
          subjects: [
            { code: "QA", name: "Quant Aptitude" },
            { code: "RE", name: "Reasoning & GI" },
            { code: "EN", name: "English" },
            { code: "GA", name: "General Awareness" },
            { code: "CK", name: "Computer (Tier-II)" }
          ]
        },
        {
          tierLabel: "Additional Papers (Post-Specific)",
          subjects: [
            { code: "ST", name: "Statistics · JSO Only" },
            { code: "FE", name: "Finance & Econ · AAO Only" }
          ]
        }
      ].map((tier) => {
        const tierHasActive = tier.subjects.some((s) => s.code === lesson.subject);
        return `
          <details class="tree-tier" ${tierHasActive || tier.subjects.some((s) => s.code === "QA") ? "open" : ""}>
            <summary class="tree-tier-summary">
              <span class="tree-chevron" aria-hidden="true"></span>
              <span>${tier.tierLabel}</span>
            </summary>
            <div class="tree-tier-children">
              ${tier.subjects.map((sub) => {
                const grp = lessons.filter((l) => l.subject === sub.code);
                if (!grp.length) return "";
                const doneCnt = grp.filter((l) => st.lessonsDone[l.id]).length;
                const isActiveSub = sub.code === lesson.subject;
                return `
                  <details class="tree-node lesson-sb-group" data-grp="${sub.code}" ${isActiveSub ? "open" : ""}>
                    <summary class="tree-node-summary">
                      <span class="tree-chevron" aria-hidden="true"></span>
                      <span class="tree-node-label">${sub.name}</span>
                      <span class="tree-count tabular">${doneCnt}/${grp.length}</span>
                    </summary>
                    <div class="tree-leaves">
                      ${grp.map((l) => {
                        const shortT = l.title.split("—")[0].trim();
                        const done = !!st.lessonsDone[l.id];
                        const act = l.id === lesson.id;
                        return `<button class="lesson-sb-item tree-leaf ${act ? "active" : ""} ${done ? "done" : ""}" data-lid="${l.id}" data-search="${(sub.code + " " + sub.name + " " + l.title).toLowerCase()}" type="button">
                          <span class="lesson-sb-dot">${done ? "✓" : ""}</span>
                          <span class="lesson-sb-name">${shortT}</span>
                        </button>`;
                      }).join("")}
                    </div>
                  </details>`;
              }).join("")}
            </div>
          </details>`;
      }).join("");

      rail.innerHTML = `
        <div class="lesson-sb-head">
          <div class="space-between">
            <strong>Lessons (${lessons.filter((l) => st.lessonsDone[l.id]).length}/${lessons.length})</strong>
            <button class="btn btn-sm btn-ghost lesson-drawer-close" id="lessonDrawerClose" type="button" aria-label="Close lessons">✕</button>
          </div>
          <input type="text" class="input lesson-sb-filter" id="lessonSbFilter" placeholder="Filter lessons..." autocomplete="off" />
        </div>
        <div class="lesson-sb-list" id="lessonSbList">${treeHtml}</div>
      `;
      const closeDrawer = () => {
        rail.classList.remove("open");
        const bd = document.getElementById("navBackdrop");
        if (bd) bd.hidden = true;
      };
      const drawerCloseBtn = rail.querySelector("#lessonDrawerClose");
      if (drawerCloseBtn) drawerCloseBtn.onclick = closeDrawer;
      const drawerOpenBtn = root.querySelector("#lessonDrawerBtn");
      if (drawerOpenBtn) {
        drawerOpenBtn.onclick = () => {
          rail.classList.add("open");
          const bd = document.getElementById("navBackdrop");
          if (bd) {
            bd.hidden = false;
            bd.onclick = closeDrawer;
          }
        };
      }
      rail.querySelectorAll("[data-lid]").forEach((b) => {
        b.onclick = () => { closeDrawer(); openLesson(b.dataset.lid); };
      });
      const sbFilter = rail.querySelector("#lessonSbFilter");
      if (sbFilter) {
        sbFilter.oninput = (e) => {
          const q = e.target.value.trim().toLowerCase();
          rail.querySelectorAll("#lessonSbList .tree-tier").forEach((tierEl) => {
            let tierVisible = 0;
            tierEl.querySelectorAll(".lesson-sb-group").forEach((grp) => {
              let visible = 0;
              grp.querySelectorAll(".lesson-sb-item").forEach((item) => {
                const match = !q || (item.dataset.search || "").includes(q);
                item.hidden = !match;
                if (match) visible++;
              });
              grp.hidden = visible === 0;
              if (q && visible > 0) grp.open = true;
              if (visible > 0) tierVisible++;
            });
            tierEl.hidden = tierVisible === 0;
            if (q && tierVisible > 0) tierEl.open = true;
          });
        };
      }
    }

    // Bindings
    root.querySelectorAll("[data-lid]").forEach((b) => { b.onclick = () => openLesson(b.dataset.lid); });
    const qtTotal = (lesson.step9QuickTest || []).length;
    const qtRight = (lesson.step9QuickTest || []).filter((tq, qi) => ts.qt[qi] === tq.ans).length;
    const masteryMet = qtTotal === 0 || qtRight >= Math.ceil(qtTotal * 2 / 3);

    root.querySelector("#lesMarkDoneBtn").onclick = () => {
      if (st.lessonsDone[lesson.id]) {
        delete st.lessonsDone[lesson.id];
      } else if (!masteryMet) {
        alert(`Quick check: answer at least ${Math.ceil(qtTotal * 2 / 3)} of ${qtTotal} questions right in Step 9 (Quick Test) before marking this lesson mastered. You currently have ${qtRight}/${qtTotal}.`);
        return;
      } else {
        st.lessonsDone[lesson.id] = true;
      }
      window.SSC_STORE.save();
      renderLearn(root);
    };
    root.querySelectorAll("[data-mu]").forEach((cb) => {
      cb.onchange = () => {
        if (cb.checked) st.microUnitsDone[cb.dataset.mu] = true;
        else delete st.microUnitsDone[cb.dataset.mu];
        window.SSC_STORE.save();
        renderLearn(root);
      };
    });
    const pgSlider = root.querySelector("#pctGridSlider");
    const updatePctGridInPlace = (val) => {
      pctGridVal = val;
      const box = root.querySelector("#pctGridBox");
      if (box && box.children) {
        Array.from(box.children).forEach((cell, i) => cell.classList.toggle("filled", i < val));
      }
      const b = root.querySelector("#pctGridBadge");
      if (b) b.textContent = `${val} out of 100 = ${val}%`;
      const lbl = root.querySelector("#pctGridLabel");
      if (lbl) lbl.textContent = `${val}%`;
      const cap = root.querySelector("#pctGridCaption");
      if (cap) cap.textContent = `Every small square is 1%. Shaded squares = ${val}%. Unshaded = ${100 - val}%.`;
    };
    if (pgSlider) pgSlider.oninput = (e) => updatePctGridInPlace(Number(e.target.value));
    root.querySelectorAll("[data-pg]").forEach((b) => { b.onclick = () => { pctGridVal = Number(b.dataset.pg); if (pgSlider) pgSlider.value = String(pctGridVal); updatePctGridInPlace(pctGridVal); }; });

    root.querySelectorAll("[data-yt]").forEach((b) => {
      b.onclick = () => {
        if (ts.picked !== null) return;
        ts.picked = Number(b.dataset.yt);
        window.SSC_STORE.save();
        playChime(ts.picked === lesson.step5YourTurn.ans);
        renderLearn(root);
      };
    });
    root.querySelectorAll("[data-simp]").forEach((b) => {
      b.onclick = () => { ts.simplerPicked = Number(b.dataset.simp); window.SSC_STORE.save(); renderLearn(root); };
    });
    root.querySelectorAll("[data-hd]").forEach((b) => {
      b.onclick = () => {
        if (ts.harderPicked !== null) return;
        ts.harderPicked = Number(b.dataset.hd);
        window.SSC_STORE.save();
        playChime(ts.harderPicked === lesson.step6Harder.ans);
        renderLearn(root);
      };
    });
    root.querySelectorAll("[data-qt]").forEach((b) => {
      b.onclick = () => {
        const [qi, oi] = b.dataset.qt.split(":").map(Number);
        ts.qt[qi] = oi;
        window.SSC_STORE.save();
        playChime(oi === lesson.step9QuickTest[qi].ans);
        renderLearn(root);
      };
    });
    root.querySelector("#lesNextBtn").onclick = () => {
      st.lessonsDone[lesson.id] = true;
      window.SSC_STORE.save();
      openLesson(lesson.nextLessonId || "les-qa-pct");
    };
    root.querySelector("#lesPracticeBtn").onclick = () => openPracticeSubject(lesson.subject, 5);
    root.querySelectorAll("[data-deep]").forEach((b) => { b.onclick = () => window.SSC_NAV.go(b.dataset.deep); });
  }

  // ---- 2. FULL SYLLABUS ATLAS ----
  function renderAtlas(root) {
    const st = window.SSC_STORE.get();
    const subjs = (window.SSC_SYLLABUS || {}).subjects || [];
    const list = (window.SSC_TOPICS_PARTS || {})[atlasSubj] || [];
    const topic = list.find((t) => t.id === atlasTopicId) || list[0];
    if (topic) atlasTopicId = topic.id;
    const isMastered = topic ? !!st.masteredTopics[topic.id] : false;

    const edges = (window.SSC_SYLLABUS || {}).edges || [];
    const prereqs = topic ? edges.filter((e) => e[1] === topic.id).map((e) => allTopics().find((t) => t.id === e[0])).filter(Boolean) : [];
    const unlocks = topic ? edges.filter((e) => e[0] === topic.id).map((e) => allTopics().find((t) => t.id === e[1])).filter(Boolean) : [];

    root.innerHTML = `
      <div class="view-header">
        <div>
          <h1>Full Syllabus Atlas</h1>
          <p class="view-sub">Complete reference across all 5 subjects. Want a gentler start? Use <strong>Learn</strong> for 10-step plain-English lessons.</p>
        </div>
        <div class="row">
          <button class="btn btn-sm" id="atBackLearn" type="button">← Simple Lessons</button>
          ${topic ? `<button class="btn btn-sm ${isMastered ? "btn-primary" : ""}" id="atMasterBtn" type="button">${isMastered ? "✓ Done" : "Mark Done"}</button>` : ""}
        </div>
      </div>

      <div class="tab-bar" id="atSubjTabs">
        ${subjs.map((s) => `<button class="tab-btn ${atlasSubj === s.code ? "active" : ""}" data-s="${s.code}">${s.short}</button>`).join("")}
      </div>

      <div class="atlas-layout">
        <aside class="atlas-sidebar stack" style="gap:4px;">
          ${list.map((t) => `
            <button class="topic-item ${t.id === atlasTopicId ? "active" : ""}" data-tid="${t.id}" type="button">
              <span>${t.title}</span>
              <span class="topic-done-dot ${st.masteredTopics[t.id] ? "done" : ""}"></span>
            </button>`).join("")}
        </aside>

        ${topic ? `
          <article class="card stack">
            <div class="space-between">
              <div class="row"><span class="chip chip-primary">${topic.subject}</span><span class="chip">${topic.tier}</span></div>
              <button class="btn btn-sm" id="atPracticeBtn" type="button">Practice 5 Qs →</button>
            </div>
            <h2>${topic.title}</h2>
            <p style="color:var(--text-muted);margin:0;">${topic.summary}</p>
            <div class="formula-box"><strong>Core Rule:</strong> ${topic.coreRule}</div>
            ${topic.steps ? `<ol style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:5px;">${topic.steps.map((s) => `<li>${s}</li>`).join("")}</ol>` : ""}
            ${topic.shortcut ? `<details class="calm-details"><summary>Show shortcut</summary><div class="calm-details-body">${topic.shortcut}</div></details>` : ""}
            ${topic.trap ? `<details class="calm-details"><summary>Common mistake</summary><div class="calm-details-body">${topic.trap}</div></details>` : ""}
            ${topic.rightWrong ? `<div class="stack" style="gap:8px;">${topic.rightWrong.map((rw) => `<div class="grid-2" style="gap:8px;"><div style="padding:9px 11px;border-radius:8px;background:var(--error-container);color:var(--error);font-size:12.5px;"><strong>✗ Wrong:</strong> ${rw.wrong}</div><div style="padding:9px 11px;border-radius:8px;background:var(--success-container);color:var(--on-success);font-size:12.5px;"><strong>✓ Right:</strong> ${rw.right}</div></div>`).join("")}</div>` : ""}
            ${topic.facts ? `<ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:5px;">${topic.facts.map((f) => `<li>${f}</li>`).join("")}</ul>` : ""}
            ${topic.workedExample ? `<details class="calm-details" open><summary>Worked example</summary><div class="calm-details-body"><strong>Q:</strong> ${topic.workedExample.q}\n\n${topic.workedExample.solution}</div></details>` : ""}
            ${topic.vizId ? `<div id="atVizMount"></div>` : ""}
            ${(prereqs.length || unlocks.length) ? `<div class="row" style="padding-top:10px;border-top:1px solid var(--border-subtle);">${prereqs.map((p) => `<button class="btn btn-sm" data-goto-tid="${p.id}" type="button">← ${p.title}</button>`).join("")}${unlocks.map((u) => `<button class="btn btn-sm" data-goto-tid="${u.id}" type="button">${u.title} →</button>`).join("")}</div>` : ""}
          </article>` : ""}
      </div>
    `;

    root.querySelector("#atBackLearn").onclick = () => window.SSC_NAV.go("learn");
    root.querySelectorAll("#atSubjTabs .tab-btn").forEach((b) => {
      b.onclick = () => { atlasSubj = b.dataset.s; const l = (window.SSC_TOPICS_PARTS || {})[atlasSubj] || []; if (l.length) atlasTopicId = l[0].id; renderAtlas(root); };
    });
    root.querySelectorAll(".topic-item").forEach((b) => { b.onclick = () => { atlasTopicId = b.dataset.tid; renderAtlas(root); }; });
    root.querySelectorAll("[data-goto-tid]").forEach((b) => { b.onclick = () => openTopic(b.dataset.gotoTid); });
    const mBtn = root.querySelector("#atMasterBtn");
    if (mBtn && topic) mBtn.onclick = () => { window.SSC_STORE.toggleMastered(topic.id); renderAtlas(root); };
    const pBtn = root.querySelector("#atPracticeBtn");
    if (pBtn && topic) pBtn.onclick = () => openPracticeSubject(topic.subject, 5);
    const vm = root.querySelector("#atVizMount");
    if (vm && topic && topic.vizId && window.SSC_VISUAL_LAB) window.SSC_VISUAL_LAB.mount(vm, topic.vizId);
  }

  // ---- 3. KNOWLEDGE GRAPH ----
  function renderGraph(root) {
    const subjs = (window.SSC_SYLLABUS || {}).subjects || [];
    const edges = (window.SSC_SYLLABUS || {}).edges || [];
    const st = window.SSC_STORE.get();
    const pos = {};
    const colX = { QA: 100, RE: 300, EN: 500, GA: 700, CK: 880 };
    const colorMap = Object.fromEntries(subjs.map((s) => [s.code, s.color]));
    subjs.forEach((s) => {
      const list = (window.SSC_TOPICS_PARTS || {})[s.code] || [];
      const gap = list.length > 1 ? 450 / (list.length - 1) : 0;
      list.forEach((t, i) => { pos[t.id] = { x: colX[s.code], y: 72 + (list.length === 1 ? 200 : i * gap), t }; });
    });
    const lines = edges.map(([a, b]) => (!pos[a] || !pos[b]) ? "" : `<line x1="${pos[a].x}" y1="${pos[a].y}" x2="${pos[b].x}" y2="${pos[b].y}" stroke="var(--border)" stroke-width="1.3"/>`).join("");
    const nodes = Object.values(pos).map(({ x, y, t }) => {
      const done = !!st.masteredTopics[t.id];
      const col = colorMap[t.subject] || "var(--primary)";
      return `<g class="kg-node" data-tid="${t.id}" style="cursor:pointer;"><rect x="${x - 68}" y="${y - 12}" width="136" height="24" rx="12" fill="${done ? col : "var(--surface-lowest)"}" stroke="${col}" stroke-width="1.6"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="9.5" font-weight="600" fill="${done ? "#fff" : "var(--text)"}">${t.title.slice(0, 22)}</text></g>`;
    }).join("");
    const headers = subjs.map((s) => `<text x="${colX[s.code]}" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="${s.color}">${s.short}</text>`).join("");
    root.innerHTML = `<div class="view-header"><div><h1>Topic Map (Knowledge Graph)</h1><p class="view-sub">Click any topic to open it. Arrows connect basics to harder topics.</p></div><button class="btn btn-sm" id="kgBack" type="button">← Back to Learn</button></div><div class="card viz-canvas"><svg viewBox="0 0 980 560" class="viz-svg" style="min-width:780px;">${headers}${lines}${nodes}</svg></div>`;
    root.querySelector("#kgBack").onclick = () => window.SSC_NAV.go("learn");
    root.querySelectorAll(".kg-node").forEach((n) => { n.onclick = () => openTopic(n.dataset.tid); });
  }

  // ---- 4. FORMULA & RULES LIBRARY ----
  function renderFormulas(root) {
    const st = window.SSC_STORE.get();
    const list = (window.SSC_FORMULAS || []).filter((f) => {
      if (fSubj !== "ALL" && f.subject !== fSubj) return false;
      if (fOnlyStar && !st.starredFormulas[f.id]) return false;
      if (fSearch && !(f.title + " " + f.formula + " " + f.category + " " + f.example).toLowerCase().includes(fSearch.toLowerCase())) return false;
      return true;
    });
    const qt = window.SSC_QUICK_TABLES || { fractions: [], squaresCubes: [] };
    root.innerHTML = `
      <div class="view-header">
        <div><h1>Formula &amp; Rules Library</h1><p class="view-sub">Star the rules you want to revise right before the exam.</p></div>
        <button class="btn btn-sm" id="fBack" type="button">← Back to Learn</button>
      </div>
      <div class="row" style="margin-bottom:14px;">
        <input class="input" id="fSearchInp" placeholder="Search formulas or rules..." value="${fSearch}" style="flex:1;min-width:200px;" />
        <select class="select" id="fSubjSel">${["ALL", "QA", "RE", "EN", "GA", "CK"].map((s) => `<option value="${s}" ${fSubj === s ? "selected" : ""}>${s === "ALL" ? "All Subjects" : s}</option>`).join("")}</select>
        <button class="btn btn-sm ${fOnlyStar ? "btn-secondary" : ""}" id="fStarFilter" type="button">★ Starred</button>
      </div>
      <div class="grid-2" style="margin-bottom:16px;">
        ${list.map((f) => {
          const starred = !!st.starredFormulas[f.id];
          return `<div class="card stack" style="gap:8px;">
            <div class="space-between"><span class="chip chip-primary">${f.subject} · ${f.category}</span><button class="btn btn-sm ${starred ? "btn-secondary" : "btn-ghost"}" data-star="${f.id}" type="button">${starred ? "★" : "☆"}</button></div>
            <h3>${f.title}</h3>
            <div class="formula-box">${f.formula}</div>
            <div style="font-size:12.5px;color:var(--text-muted);"><strong>Example:</strong> ${f.example}</div>
            ${f.trap ? `<details class="calm-details"><summary>Common mistake</summary><div class="calm-details-body">${f.trap}</div></details>` : ""}
          </div>`;
        }).join("")}
      </div>
      <div class="grid-2">
        <div class="card stack"><h3>Quick Fraction ↔ % Table</h3><div class="grid-4" style="gap:6px;">${qt.fractions.map(([fr, pct]) => `<div class="card card-muted tabular" style="padding:7px;text-align:center;font-family:var(--font-mono);font-size:12px;"><strong>${fr}</strong> = ${pct}</div>`).join("")}</div></div>
        <div class="card stack"><h3>Squares &amp; Cubes (11–30)</h3><div class="table-wrap" style="max-height:240px;overflow-y:auto;"><table class="data-table tabular"><thead><tr><th>n</th><th>n²</th><th>n³</th></tr></thead><tbody>${qt.squaresCubes.map(([n, s, c]) => `<tr><td><b>${n}</b></td><td>${s}</td><td>${c}</td></tr>`).join("")}</tbody></table></div></div>
      </div>
    `;
    root.querySelector("#fBack").onclick = () => window.SSC_NAV.go("learn");
    root.querySelector("#fSearchInp").oninput = (e) => { fSearch = e.target.value; renderFormulas(root); };
    root.querySelector("#fSubjSel").onchange = (e) => { fSubj = e.target.value; renderFormulas(root); };
    root.querySelector("#fStarFilter").onclick = () => { fOnlyStar = !fOnlyStar; renderFormulas(root); };
    root.querySelectorAll("[data-star]").forEach((b) => { b.onclick = () => { window.SSC_STORE.toggleStarFormula(b.dataset.star); renderFormulas(root); }; });
  }

  // ---- 5. ENGLISH VOCABULARY WITH PRONUNCIATION SUPPORT ----
  function renderVocab(root) {
    const prefs = (window.SSC_STORE.get().prefs) || {};
    const all = window.SSC_VOCAB || [];
    const list = all.filter((v) => (vType === "ALL" || v.type === vType) && (!vSearch || (v.word + " " + v.meaning + " " + v.syn).toLowerCase().includes(vSearch.toLowerCase())));
    root.innerHTML = `
      <div class="view-header">
        <div><h1>English Vocabulary</h1><p class="view-sub">Simple meanings and everyday example sentences. Tap Listen to hear the word pronounced.</p></div>
        <div class="row">
          <button class="btn btn-sm" id="vBack" type="button">← Learn</button>
          <button class="btn btn-primary btn-sm" id="goVocabSrs" type="button">Revise 5 Words →</button>
        </div>
      </div>
      <div class="row" style="margin-bottom:14px;">
        <input class="input" id="vSearchInp" placeholder="Search word..." value="${vSearch}" style="flex:1;min-width:200px;" />
        <div class="tab-bar" style="margin:0;">${["ALL", "Idiom", "OWS", "Synonym", "Root", "Confusable"].map((t) => `<button class="tab-btn ${vType === t ? "active" : ""}" data-vt="${t}">${t}</button>`).join("")}</div>
      </div>
      <div class="grid-2">
        ${list.map((v) => `
          <div class="card stack" style="gap:6px;">
            <div class="space-between">
              <strong style="font-family:var(--font-display);font-size:1.15rem;">${v.word}</strong>
              <div class="row" style="gap:6px;">
                ${prefs.pronunciation !== false ? `<button class="btn btn-sm btn-ghost" data-speak="${v.word}" type="button" title="Listen">Listen</button>` : ""}
                <span class="chip chip-primary">${v.type}</span>
              </div>
            </div>
            <div>${v.meaning}</div>
            <div style="font-size:12.5px;color:var(--text-muted);font-style:italic;">"${v.example}"</div>
          </div>`).join("")}
      </div>
    `;
    root.querySelector("#vBack").onclick = () => window.SSC_NAV.go("learn");
    root.querySelector("#goVocabSrs").onclick = () => window.SSC_NAV.go("revision");
    root.querySelector("#vSearchInp").oninput = (e) => { vSearch = e.target.value; renderVocab(root); };
    root.querySelectorAll("[data-vt]").forEach((b) => { b.onclick = () => { vType = b.dataset.vt; renderVocab(root); }; });
    root.querySelectorAll("[data-speak]").forEach((b) => { b.onclick = () => speakWord(b.dataset.speak); });
  }

  // ---- 6. GENERAL AWARENESS & CURRENT AFFAIRS ----
  function renderGkCa(root) {
    const data = window.SSC_GK_CA || { staticCapsules: [], caChecklist: [], notes: "" };
    root.innerHTML = `
      <div class="view-header">
        <div><h1>General Awareness &amp; Current Affairs</h1><p class="view-sub">Short, clean memory capsules instead of giant textbooks.</p></div>
        <button class="btn btn-sm" id="gkBack" type="button">← Back to Learn</button>
      </div>
      <div class="grid-2" style="margin-bottom:16px;">
        ${data.staticCapsules.map((cap) => `<div class="card stack"><div class="space-between"><h3>${cap.title}</h3><span class="chip chip-amber">${cap.category}</span></div><ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:5px;font-size:13.5px;">${cap.facts.map((f) => `<li>${f}</li>`).join("")}</ul></div>`).join("")}
      </div>
      <div class="card stack">
        <h3>Monthly Current Affairs Checklist</h3>
        <p style="font-size:12.5px;color:var(--text-muted);margin:0;">${data.notes}</p>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>Area</th><th>What to note</th></tr></thead><tbody>${data.caChecklist.map((c) => `<tr><td><strong>${c.category}</strong></td><td>${c.prompt}</td></tr>`).join("")}</tbody></table></div>
      </div>
    `;
    root.querySelector("#gkBack").onclick = () => window.SSC_NAV.go("learn");
  }

  // ---- 7. BOUNDED, ADHD-FRIENDLY PRACTICE ARENA ----
  function renderPractice(root) {
    const bank = (window.SSC_BANK_PARTS || {})[pSubj];
    if (!bank) {
    root.innerHTML = `<div class="card" style="padding:36px;text-align:center;"><h2>Loading ${pSubj} questions...</h2><p class="view-sub" style="margin:8px auto;">Fetching only what you need so the app stays fast.</p></div>`;
      loadBank(pSubj).then((ok) => {
        if (window.SSC_NAV.getCurrentView() === "practice") {
          if (ok) renderPractice(root);
          else root.innerHTML = `<div class="card">Could not load questions right now. Run locally via <code>python3 -m http.server</code>.</div>`;
        }
      });
      return;
    }

    const st = window.SSC_STORE.get();
    const list = bank.filter((q) => pDiff === "ALL" || q.d === pDiff);
    const setSize = pLimit > 0 ? Math.min(pLimit, list.length) : list.length;

    if (pLimit > 0 && pDoneInSet >= setSize) {
    root.innerHTML = `
        <div class="card" style="text-align:center;padding:40px;max-width:560px;margin:20px auto;">
          <h2>Set complete — ${setSize} questions done!</h2>
          <p class="view-sub" style="margin:10px auto 18px;">Stopping after a short set keeps your focus fresh. You can take a break or do another set.</p>
          <div class="row" style="justify-content:center;">
            <button class="btn btn-primary" id="pAnotherSet" type="button">Do Another ${setSize} Qs</button>
            <button class="btn" id="pGoHome" type="button">Back to Home</button>
          </div>
        </div>`;
      root.querySelector("#pAnotherSet").onclick = () => { pDoneInSet = 0; pIdx = (pIdx + 1) % list.length; pDraft = null; savePracticeSession(); renderPractice(root); };
      root.querySelector("#pGoHome").onclick = () => window.SSC_NAV.go("dashboard");
      return;
    }

    if (pIdx >= list.length) pIdx = 0;
    const q = list[pIdx];
    const att = q ? st.attempts[q.id] : null;

    root.innerHTML = `
      <div class="view-header">
        <div>
          <h1>Practice — Short Sets</h1>
          <p class="view-sub">One question at a time. Clear explanations after every answer. Stop anytime without losing progress.</p>
        </div>
        <div class="row">
          <button class="btn btn-sm" id="pSpeedBtn" type="button">Speed Math</button>
          <button class="btn btn-sm ${pMode === "quiz" ? "btn-primary" : ""}" data-pm="quiz" type="button">Quiz</button>
          <button class="btn btn-sm ${pMode === "study" ? "btn-primary" : ""}" data-pm="study" type="button">Show Answers</button>
        </div>
      </div>

      <div class="row" style="margin-bottom:14px;">
        <div class="tab-bar" style="margin:0;">
          ${["QA", "RE", "EN", "GA", "CK"].map((s) => `<button class="tab-btn ${pSubj === s ? "active" : ""}" data-ps="${s}">${s}</button>`).join("")}
        </div>
        <select class="select" id="pLimitSel">
          <option value="3" ${pLimit === 3 ? "selected" : ""}>Set of 3 Qs</option>
          <option value="5" ${pLimit === 5 ? "selected" : ""}>Set of 5 Qs</option>
          <option value="0" ${pLimit === 0 ? "selected" : ""}>All (${list.length} Qs)</option>
        </select>
        ${pLimit > 0 ? `<span class="chip chip-primary">${pDoneInSet} / ${setSize} done</span>` : ""}
      </div>

      ${q ? `
        <div class="card stack">
          <div class="space-between">
            <div class="row" style="gap:6px;">
              <span class="chip">${q.d} · Q${pIdx + 1}</span>
              ${q.subtopic ? `<span class="chip chip-primary">${q.subtopic}</span>` : ""}
              ${q.timeTargetSec ? `<span class="chip">~${q.timeTargetSec}s</span>` : ""}
              ${q.source ? `<span class="chip">${q.source === "original" ? "Original" : q.source}</span>` : ""}
            </div>
            <button class="btn btn-sm ${st.bookmarks[q.id] ? "btn-secondary" : "btn-ghost"}" id="pBmBtn" type="button">${st.bookmarks[q.id] ? "★ Saved" : "☆ Save"}</button>
          </div>
          <div style="font-size:1.08rem;font-weight:600;line-height:1.55;">${q.q}</div>
          <div class="stack" style="gap:8px;">
            ${q.opts.map((opt, oi) => {
              let cls = "";
              if (pMode === "study" || att) {
                if (oi === q.ans) cls = "correct";
                else if (att && att.picked === oi && oi !== q.ans) cls = "wrong";
              } else if (pDraft === oi) cls = "selected";
              return `<button class="q-opt ${cls}" data-po="${oi}" type="button"><span class="q-opt-key">${String.fromCharCode(65 + oi)}</span><span>${opt}</span></button>`;
            }).join("")}
          </div>

          ${(pMode === "study" || att) ? `
            <div class="card card-muted" style="padding:14px;">
              <strong style="color:${att && !att.correct ? "var(--text)" : "var(--success)"};">
                ${att && !att.correct ? "Here is the right answer:" : "Correct!"} ${String.fromCharCode(65 + q.ans)} — ${q.opts[q.ans]}
              </strong>
              <p style="margin:6px 0 0;font-size:13.5px;">${q.exp}</p>
              ${att && !att.correct ? `<div style="margin-top:8px;font-size:12.5px;color:var(--text-muted);">Need the basics? <button class="btn btn-sm" id="pGoSimpleLesson" type="button" style="margin-left:6px;">Open Simple Lesson</button></div>` : ""}
            </div>` : ""}

          <div class="space-between" style="padding-top:10px;border-top:1px solid var(--border-subtle);">
            <button class="btn btn-sm" id="pPrevBtn" type="button" ${pIdx === 0 ? "disabled" : ""}>← Previous</button>
            <div class="row">
              ${(pMode === "quiz" && !att) ? `<button class="btn btn-sm btn-primary" id="pCheckBtn" type="button" ${pDraft === null ? "disabled" : ""}>Check Answer</button>` : ""}
              ${att ? `<button class="btn btn-sm btn-ghost" id="pRetryBtn" type="button">Try Again</button>` : ""}
              <button class="btn btn-sm btn-primary" id="pNextBtn" type="button">Next →</button>
            </div>
          </div>
        </div>
      ` : `<div class="card">No questions match this filter.</div>`}
    `;

    root.querySelector("#pSpeedBtn").onclick = () => window.SSC_NAV.go("speed_math");
    root.querySelectorAll("[data-pm]").forEach((b) => { b.onclick = () => { pMode = b.dataset.pm; savePracticeSession(); renderPractice(root); }; });
    root.querySelectorAll("[data-ps]").forEach((b) => { b.onclick = () => { pSubj = b.dataset.ps; pIdx = 0; pDoneInSet = 0; pDraft = null; savePracticeSession(); renderPractice(root); }; });
    root.querySelector("#pLimitSel").onchange = (e) => { pLimit = Number(e.target.value); pDoneInSet = 0; savePracticeSession(); renderPractice(root); };
    const bm = root.querySelector("#pBmBtn");
    if (bm && q) bm.onclick = () => { window.SSC_STORE.toggleBookmark(q.id); renderPractice(root); };
    root.querySelectorAll("[data-po]").forEach((b) => {
      b.onclick = () => { if (pMode === "study" || att) return; pDraft = Number(b.dataset.po); renderPractice(root); };
    });
    const chk = root.querySelector("#pCheckBtn");
    if (chk && q) chk.onclick = () => {
      if (pDraft === null) return;
      const ok = window.SSC_STORE.recordAttempt(q, pDraft);
      playChime(ok);
      pDraft = null;
      if (pLimit > 0) pDoneInSet += 1;
      savePracticeSession();
      window.SSC_NAV.updateBadges();
      renderPractice(root);
    };
    const rty = root.querySelector("#pRetryBtn");
    if (rty && q) rty.onclick = () => { delete st.attempts[q.id]; window.SSC_STORE.save(); renderPractice(root); };
    const gl = root.querySelector("#pGoSimpleLesson");
    if (gl) gl.onclick = () => {
      const map = { QA: "les-qa-pct", RE: "les-re-series", EN: "les-en-sva", GA: "les-ga-rights" };
      openLesson(map[pSubj] || "les-qa-pct");
    };
    root.querySelector("#pPrevBtn").onclick = () => { if (pIdx > 0) { pIdx--; pDraft = null; savePracticeSession(); renderPractice(root); } };
    root.querySelector("#pNextBtn").onclick = () => {
      if (pLimit > 0 && pDoneInSet >= setSize) { renderPractice(root); return; }
      pIdx = (pIdx + 1) % list.length; pDraft = null; savePracticeSession(); renderPractice(root);
    };
  }

  // ---- 8. DEST TYPING PRACTICE ----
  function renderDest(root) {
    const passage = DEST_PASSAGES[destIdx];
    const chars = destText.length;
    let okC = 0, html = "";
    for (let i = 0; i < passage.length; i++) {
      const ch = escapeHtml(passage[i]);
      if (i < chars) {
        if (destText[i] === passage[i]) { okC++; html += `<span class="dest-ok">${ch}</span>`; }
        else html += `<span class="dest-err">${ch}</span>`;
      } else if (i === chars) html += `<span class="dest-cur">${ch}</span>`;
      else html += ch;
    }
    const elM = destStart ? Math.max(1 / 60, (Date.now() - destStart) / 60000) : 0;
    const gW = elM ? Math.round((chars / 5) / elM) : 0;
    const acc = chars ? Math.round((okC / chars) * 100) : 100;
    const nW = Math.round(gW * (acc / 100));

    root.innerHTML = `
      <div class="view-header">
        <div><h1>DEST Typing Practice</h1><p class="view-sub">Focus on accuracy first, speed comes naturally.</p></div>
        <div class="row">
          <button class="btn btn-sm" id="destSwitchBtn" type="button">Switch Text</button>
          <button class="btn btn-sm btn-secondary" id="destResetBtn" type="button">Reset</button>
        </div>
      </div>
      <div class="grid-3" style="margin-bottom:14px;">
        <div class="kpi-card"><div class="kpi-label">Net WPM</div><div class="kpi-val tabular">${nW}</div></div>
        <div class="kpi-card"><div class="kpi-label">Accuracy</div><div class="kpi-val tabular">${acc}%</div></div>
        <div class="kpi-card"><div class="kpi-label">Keys Typed</div><div class="kpi-val tabular">${chars}/${passage.length}</div></div>
      </div>
      <div class="card stack">
        <div class="dest-ref">${html}</div>
        <textarea class="textarea" id="destInput" rows="5" placeholder="Start typing here..." ${destFinished ? "disabled" : ""} style="font-family:var(--font-mono);font-size:14px;width:100%;">${destText}</textarea>
        ${destFinished ? `<div class="card card-accent" style="padding:12px;"><strong>Done!</strong> Net WPM: <b>${nW}</b> · Accuracy: <b>${acc}%</b></div>` : ""}
      </div>
    `;
    root.querySelector("#destSwitchBtn").onclick = () => { destIdx = (destIdx + 1) % DEST_PASSAGES.length; destText = ""; destStart = null; destFinished = false; renderDest(root); };
    root.querySelector("#destResetBtn").onclick = () => { destText = ""; destStart = null; destFinished = false; renderDest(root); };
    const inp = root.querySelector("#destInput");
    if (inp) {
      inp.oninput = () => {
        if (!destStart) destStart = Date.now();
        destText = inp.value;
        if (destText.length >= passage.length && !destFinished) {
          destFinished = true;
          const m = Math.max(1 / 60, (Date.now() - destStart) / 60000);
          let c = 0; for (let i = 0; i < passage.length; i++) if (destText[i] === passage[i]) c++;
          const gw = Math.round((destText.length / 5) / m);
          const ac = Math.round((c / passage.length) * 100);
          const st = window.SSC_STORE.get();
          st.destHistory.unshift({ date: window.SSC_STORE.todayStr(), wpm: gw, netWpm: Math.round(gw * ac / 100), acc: ac, chars: destText.length });
          window.SSC_STORE.save();
        }
        renderDest(root);
        const ri = root.querySelector("#destInput");
        if (ri && !destFinished) { ri.focus(); ri.setSelectionRange(ri.value.length, ri.value.length); }
      };
    }
  }

  function renderView(viewId) {
    const root = document.getElementById("mainView");
    if (!root) return;
    const lr = document.getElementById("lessonRail");
    if (lr && viewId !== "learn") lr.hidden = true;
    if (window.SSC_EXAM && viewId !== "exam") window.SSC_EXAM.stopTimer();
    try {
      switch (viewId) {
        case "dashboard": window.SSC_DASHBOARD.render(root); break;
        case "learn": renderLearn(root); break;
        case "atlas": renderAtlas(root); break;
        case "graph": renderGraph(root); break;
        case "visual_lab": window.SSC_VISUAL_LAB.renderGallery(root); break;
        case "speed_math": window.SSC_VISUAL_LAB.renderSpeedMath(root); break;
        case "formulas": renderFormulas(root); break;
        case "vocab": renderVocab(root); break;
        case "gk_ca": renderGkCa(root); break;
        case "revision": window.SSC_REVISION.render(root); break;
        case "practice": renderPractice(root); break;
        case "exam": window.SSC_EXAM.render(root); break;
        case "dest": renderDest(root); break;
        case "trends": window.SSC_ANALYTICS.renderTrends(root); break;
        case "analytics": window.SSC_ANALYTICS.renderAnalytics(root); break;
        default: window.SSC_DASHBOARD.render(root);
      }
    } catch (err) {
    root.innerHTML = `<div class="card card-amber"><h2>Recovered from a small issue</h2><p>${String(err.message || err)}</p></div>`;
      if (window.SSC_MONITOR) window.SSC_MONITOR.errors.unshift({ ts: new Date().toISOString(), kind: "view", msg: String(err.message || err), src: viewId, line: 0 });
    }
  }

  function init() {
    window.SSC_NAV.init(renderView);
    renderView("dashboard");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  return { openLesson, openPracticeSubject, openAtlasSubject, openTopic, renderView, loadBank };
})();
