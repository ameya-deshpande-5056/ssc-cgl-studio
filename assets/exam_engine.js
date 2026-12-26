/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — SSC-Style CBT Examination Simulator (Upgraded)
   5-state palette · Configurable Pattern Year · Time/Q · Weak-Topic Tips
   Timed & Untimed · Sectional / Topic / Custom / Sample / Full-Bank Builder
   ========================================================================== */
window.SSC_EXAM = (function () {
  "use strict";

  let session = null; // active exam session
  let lastResult = null;
  let timerId = null;
  let patternYear = (window.SSC_SYLLABUS && window.SSC_SYLLABUS.meta && window.SSC_SYLLABUS.meta.defaultPatternYear) || "2025";

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function fmtTime(sec) {
    const s0 = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s0 / 60);
    const s = s0 % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function getPatterns() {
    return (window.SSC_SYLLABUS && window.SSC_SYLLABUS.meta && window.SSC_SYLLABUS.meta.examPatterns) || {};
  }

  function getPattern() {
    const all = getPatterns();
    return all[patternYear] || all["2025"] || {
      label: "SSC CGL Baseline Pattern",
      verified: true,
      tier1: { plus: 2, minus: 0.5, minutes: 60 },
      tier2_p1_s1: { plus: 3, minus: 1, minutes: 60 }
    };
  }

  function startPaper(paper, opts) {
    stopTimer();
    const untimed = !!(opts && opts.untimed);
    const qs = paper.questions || [];
    const sections = Array.isArray(paper.sections) && paper.sections.length ? paper.sections : null;
    const initialSecMin = sections ? sections[0].minutes : (paper.minutes || 15);
    const now = Date.now();
    session = {
      paper,
      qs,
      sections,
      activeSecIdx: 0,
      lockedSections: {},
      idx: sections ? sections[0].start : 0,
      untimed,
      timeLeft: untimed ? 0 : Math.max(60, Math.round(initialSecMin * 60)),
      elapsedTotal: 0,
      paused: false,
      answers: {},    // idx -> optIdx
      visited: { [sections ? sections[0].start : 0]: true },
      marked: {},     // idx -> true
      timeSpent: {},  // idx -> seconds
      qEnterTs: now
    };
    lastResult = null;
    timerId = setInterval(() => {
      if (!session || session.paused) return;
      session.elapsedTotal += 1;
      session.timeSpent[session.idx] = (session.timeSpent[session.idx] || 0) + 1;
      if (!session.untimed) {
        session.timeLeft -= 1;
        const tEl = document.getElementById("cbtTimer");
        if (tEl) {
          tEl.textContent = fmtTime(Math.max(0, session.timeLeft));
          tEl.classList.toggle("urgent", session.timeLeft <= 120);
        }
        if (session.timeLeft <= 0) {
          if (session.sections && session.activeSecIdx < session.sections.length - 1) {
            advanceSection();
          } else {
            submitExam();
          }
        }
      } else {
        const tEl = document.getElementById("cbtTimer");
        if (tEl) tEl.textContent = fmtTime(session.elapsedTotal);
      }
    }, 1000);
  }

  function advanceSection() {
    if (!session || !session.sections) return submitExam();
    session.lockedSections[session.activeSecIdx] = true;
    if (session.activeSecIdx >= session.sections.length - 1) return submitExam();
    session.activeSecIdx += 1;
    const sec = session.sections[session.activeSecIdx];
    session.idx = sec.start;
    session.visited[sec.start] = true;
    if (!session.untimed) {
      session.timeLeft = Math.max(60, Math.round(sec.minutes * 60));
    }
    const root = document.getElementById("mainView");
    if (root) render(root);
  }

  function getStatus(i) {
    if (!session) return "not-visited";
    const ans = session.answers[i] !== undefined;
    const mk = !!session.marked[i];
    if (ans && mk) return "answered-marked";
    if (mk) return "marked";
    if (ans) return "answered";
    if (session.visited[i]) return "not-answered";
    return "not-visited";
  }

  const BANK_FILES = {
    QA: "data/questions/maths.js",
    QA_FOUNDATIONS: "data/questions/qa_foundations.js",
    RE: "data/questions/reasoning.js",
    EN: "data/questions/english.js",
    GA: "data/questions/ga.js",
    CK: "data/questions/computer.js",
    ST: "data/questions/statistics.js",
    FE: "data/questions/finance_economics.js",
    PYQ: "data/questions/verified_pyqs.js"
  };

  function ensureBanksLoaded(keys) {
    window.SSC_BANK_PARTS = window.SSC_BANK_PARTS || {};
    const missing = keys.filter((k) => !Array.isArray(window.SSC_BANK_PARTS[k]) || !window.SSC_BANK_PARTS[k].length);
    if (!missing.length || typeof document === "undefined") return Promise.resolve();
    return Promise.all(missing.map((k) => new Promise((resolve) => {
      const src = BANK_FILES[k];
      if (!src) return resolve();
      const s = document.createElement("script");
      s.src = `${src}?v=6`;
      s.onload = () => resolve();
      s.onerror = () => resolve();
      (document.head || document.documentElement).appendChild(s);
    })));
  }

  function sampleFromKeys(keys, count) {
    const parts = window.SSC_BANK_PARTS || {};
    let pool = [];
    keys.forEach((k) => { if (Array.isArray(parts[k])) pool = pool.concat(parts[k]); });
    const shuffled = pool.slice().sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
  }

  function buildFullTier1(opts) {
    const pat = getPattern();
    const scribe = !!(opts && opts.scribe);
    const re = sampleFromKeys(["RE"], 25);
    const ga = sampleFromKeys(["GA"], 25);
    const qa = sampleFromKeys(["QA", "QA_FOUNDATIONS"], 25);
    const en = sampleFromKeys(["EN"], 25);
    const qs = [...re, ...ga, ...qa, ...en];
    const secMin = scribe ? 20 : 15;
    let cursor = 0;
    const sections = [
      { code: "RE", name: "A: Reasoning", start: cursor, end: (cursor += re.length) - 1, minutes: secMin },
      { code: "GA", name: "B: General Awareness", start: cursor, end: (cursor += ga.length) - 1, minutes: secMin },
      { code: "QA", name: "C: Quant Aptitude", start: cursor, end: (cursor += qa.length) - 1, minutes: secMin },
      { code: "EN", name: "D: English", start: cursor, end: (cursor += en.length) - 1, minutes: secMin }
    ];
    return {
      id: `full-tier1-${Date.now()}`,
      title: `Full-Length Tier-I Mock (${qs.length} Qs)`,
      label: `Strict sectional timer: ${secMin} min/subject (no carryover, no going back) · ${patternYear}`,
      plus: pat.tier1.plus,
      minus: pat.tier1.minus,
      minutes: secMin * 4,
      patternYear,
      sections,
      questions: qs
    };
  }

  function buildFullTier2() {
    const pat = getPattern();
    const qa = sampleFromKeys(["QA", "QA_FOUNDATIONS"], 30);
    const re = sampleFromKeys(["RE"], 30);
    const en = sampleFromKeys(["EN"], 45);
    const ga = sampleFromKeys(["GA"], 25);
    const ck = sampleFromKeys(["CK"], 20);
    const qs = [...qa, ...re, ...en, ...ga, ...ck];
    let cursor = 0;
    const sections = [
      { code: "QA", name: "I-A: Math", start: cursor, end: (cursor += qa.length) - 1, minutes: 30 },
      { code: "RE", name: "I-B: Reasoning", start: cursor, end: (cursor += re.length) - 1, minutes: 30 },
      { code: "EN", name: "II-A: English", start: cursor, end: (cursor += en.length) - 1, minutes: 40 },
      { code: "GA", name: "II-B: GA", start: cursor, end: (cursor += ga.length) - 1, minutes: 20 },
      { code: "CK", name: "III: Computer (Qual.)", start: cursor, end: (cursor += ck.length) - 1, minutes: 15, qualifying: true }
    ];
    return {
      id: `full-tier2-${Date.now()}`,
      title: `Full-Length Tier-II Paper-I Mock (${qs.length} Qs)`,
      label: `Strict sectional timers: 30+30+40+20+15 min · Must clear every section separately · ${patternYear}`,
      plus: pat.tier2_p1_s1.plus,
      minus: pat.tier2_p1_s1.minus,
      minutes: 135,
      patternYear,
      sections,
      questions: qs
    };
  }

  function buildFromBank(subjFilter, maxQs, title, plus, minus, minutes, label) {
    const keys = subjFilter === "ALL" ? ["QA", "QA_FOUNDATIONS", "RE", "EN", "GA", "CK"] : (subjFilter === "QA" ? ["QA", "QA_FOUNDATIONS"] : [subjFilter]);
    let shuffled = sampleFromKeys(keys, maxQs);
    if (!shuffled.length) {
      shuffled = ((window.SSC_MOCK_TIER1 && window.SSC_MOCK_TIER1.questions) || []).slice(0, maxQs);
    }
    return {
      id: `custom-${subjFilter}-${Date.now()}`,
      title,
      label: label || "Original Practice Set (NOT an official SSC paper)",
      plus,
      minus,
      minutes,
      patternYear,
      questions: shuffled
    };
  }

  function submitExam() {
    if (!session) return;
    stopTimer();
    const { paper, qs, answers, timeLeft, untimed, elapsedTotal, timeSpent } = session;
    let correct = 0, wrong = 0, unattempted = 0;
    const breakdown = {};
    const topicStats = {};

    qs.forEach((q, i) => {
      const s = q.s || "GEN";
      breakdown[s] = breakdown[s] || { c: 0, w: 0, u: 0, total: 0, sec: 0 };
      breakdown[s].total += 1;
      breakdown[s].sec += timeSpent[i] || 0;

      const tk = q.topic || s;
      topicStats[tk] = topicStats[tk] || { c: 0, w: 0, total: 0 };
      if (answers[i] === undefined) {
        unattempted += 1;
        breakdown[s].u += 1;
      } else if (answers[i] === q.ans) {
        correct += 1;
        breakdown[s].c += 1;
        topicStats[tk].c += 1;
        topicStats[tk].total += 1;
      } else {
        wrong += 1;
        breakdown[s].w += 1;
        topicStats[tk].w += 1;
        topicStats[tk].total += 1;
      }
    });

    const maxMarks = +(qs.length * paper.plus).toFixed(2);
    const score = +(correct * paper.plus - wrong * paper.minus).toFixed(2);
    const attempted = correct + wrong;
    const acc = attempted ? Math.round((correct / attempted) * 100) : 0;
    const secSpent = untimed ? elapsedTotal : Math.max(elapsedTotal, paper.minutes * 60 - Math.max(0, timeLeft));

    const weakTopics = Object.entries(topicStats)
      .filter(([, st]) => st.w > 0)
      .map(([tk, st]) => ({ topic: tk, wrong: st.w, acc: Math.round((st.c / st.total) * 100) }))
      .sort((a, b) => b.wrong - a.wrong || a.acc - b.acc)
      .slice(0, 5);

    lastResult = {
      id: paper.id,
      title: paper.title,
      patternYear: paper.patternYear || patternYear,
      untimed,
      score,
      maxMarks,
      correct,
      wrong,
      unattempted,
      acc,
      sec: secSpent,
      date: new Date().toISOString().slice(0, 10),
      breakdown,
      weakTopics,
      timeSpent,
      qs,
      answers
    };

    const st = window.SSC_STORE.get();
    st.mockHistory.unshift({
      id: lastResult.id,
      title: lastResult.title,
      score,
      maxMarks,
      correct,
      wrong,
      acc,
      sec: secSpent,
      date: lastResult.date,
      patternYear: lastResult.patternYear
    });
    if (st.mockHistory.length > 50) st.mockHistory.length = 50;
    window.SSC_STORE.touchStreak();
    window.SSC_STORE.save();

    session = null;
    const root = document.getElementById("mainView");
    if (root) render(root);
  }

  function renderLobby(root) {
    const t1 = window.SSC_MOCK_TIER1;
    const t2 = window.SSC_MOCK_TIER2;
    const patterns = getPatterns();
    const pat = getPattern();
    const hist = window.SSC_STORE.get().mockHistory || [];

    root.innerHTML = `
      <div class="view-header">
        <div>
          <h1>SSC-Style CBT Exam Simulator</h1>
          <p class="view-sub">Realistic 5-state palette, negative marking, timed/untimed modes, time-per-question tracking, and weak-topic tips. All papers are <strong>original practice simulations</strong> — not official SSC papers.</p>
        </div>
        <span class="chip chip-amber">Original Simulations</span>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="space-between" style="flex-wrap:wrap;gap:10px;">
          <div>
            <strong>Exam Pattern Year</strong>
            <div style="font-size:12px;color:var(--text-muted);">${pat.label} ${pat.verified ? "(Verified baseline)" : "(Provisional — verify 2027 notice when released)"}</div>
          </div>
          <div class="row">
            <select id="patternYearSel" class="input" style="width:auto;">
              ${Object.entries(patterns).map(([yr, p]) => `<option value="${yr}" ${yr === patternYear ? "selected" : ""}>${p.label}</option>`).join("")}
            </select>
            <label class="row" style="font-size:12.5px;cursor:pointer;">
              <input type="checkbox" id="cbtScribeChk" /> Scribe (+5m/sec)
            </label>
            <label class="row" style="font-size:12.5px;cursor:pointer;">
              <input type="checkbox" id="cbtUntimedChk" /> Untimed mode
            </label>
          </div>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:16px;">
        <div class="card card-accent stack">
          <div class="space-between">
            <h3>Full-Length Tier-I Mock</h3>
            <span class="chip chip-primary">100 Qs · 60 min</span>
          </div>
          <p style="font-size:12.5px;color:var(--text-muted);margin:0;">Exact official structure: 25 RE · 25 GA · 25 QA · 25 EN · <strong>+${pat.tier1.plus} / −${pat.tier1.minus}</strong> · Zero repeated questions.</p>
          <div class="row">
            <button class="btn btn-primary" id="startFullT1Btn" type="button">Start Full Tier-I (100 Qs)</button>
          </div>
        </div>

        <div class="card card-amber stack">
          <div class="space-between">
            <h3>Full-Length Tier-II Paper-I</h3>
            <span class="chip chip-amber">150 Qs · 135 min</span>
          </div>
          <p style="font-size:12.5px;color:var(--text-muted);margin:0;">Exact official split: 30 QA · 30 RE · 45 EN · 25 GA · 20 CK · <strong>+${pat.tier2_p1_s1.plus} / −${pat.tier2_p1_s1.minus}</strong>.</p>
          <div class="row">
            <button class="btn btn-secondary" id="startFullT2Btn" type="button">Start Full Tier-II (150 Qs)</button>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card stack">
          <div class="space-between">
            <h3>${t1.title}</h3>
            <span class="chip">+${pat.tier1.plus} / −${pat.tier1.minus}</span>
          </div>
          <p style="font-size:12.5px;color:var(--text-muted);margin:0;">${t1.questions.length} sample Qs · ${t1.minutes} min (quick warm-up, <strong>not</strong> a 100-Q full paper)</p>
          <div class="row">
            <button class="btn btn-sm" id="startT1Btn" type="button">Quick Tier-I Warm-up</button>
          </div>
        </div>

        <div class="card stack">
          <div class="space-between">
            <h3>${t2.title}</h3>
            <span class="chip">+${pat.tier2_p1_s1.plus} / −${pat.tier2_p1_s1.minus}</span>
          </div>
          <p style="font-size:12.5px;color:var(--text-muted);margin:0;">${t2.questions.length} sample Qs · ${t2.minutes} min (quick warm-up, includes Computer Knowledge)</p>
          <div class="row">
            <button class="btn btn-sm" id="startT2Btn" type="button">Quick Tier-II Warm-up</button>
          </div>
        </div>
      </div>

      <div class="card stack" style="margin-top:16px;">
        <h3>Custom &amp; Sectional Practice Builder</h3>
        <p style="font-size:12.5px;color:var(--text-muted);margin:0;">Build a fresh mixed, sectional, or optional-paper practice test right from your original 455-question bank (auto-loads banks on demand).</p>
        <div class="row" style="flex-wrap:wrap;gap:10px;">
          <select id="customSubj" class="input" style="width:auto;">
            <option value="ALL">All Core Subjects (Mixed)</option>
            <option value="QA">Quantitative Aptitude</option>
            <option value="RE">Reasoning &amp; GI</option>
            <option value="EN">English Comprehension</option>
            <option value="GA">General Awareness</option>
            <option value="CK">Computer Knowledge (Tier-II)</option>
            <option value="ST">Statistics (Paper-II, JSO only)</option>
            <option value="FE">Finance &amp; Econ (Paper-III, AAO only)</option>
            <option value="PYQ">Verified 2024 PYQs (14 traceable items)</option>
          </select>
          <select id="customCount" class="input" style="width:auto;">
            <option value="10">10 Questions (10 min)</option>
            <option value="20" selected>20 Questions (18 min)</option>
            <option value="25">25 Questions (20 min)</option>
            <option value="50">50 Questions (35 min)</option>
          </select>
          <button class="btn btn-primary" id="startCustomBtn" type="button">Start Custom Test</button>
        </div>
      </div>

      <div class="card stack" style="margin-top:16px;">
        <h3>Palette State Legend</h3>
        <div class="row" style="gap:14px;flex-wrap:wrap;">
          <span class="row"><button class="pal-btn not-visited" style="width:28px;height:28px;" type="button">1</button><span style="font-size:12px;">Not Visited</span></span>
          <span class="row"><button class="pal-btn not-answered" style="width:28px;height:28px;" type="button">2</button><span style="font-size:12px;">Not Answered</span></span>
          <span class="row"><button class="pal-btn answered" style="width:28px;height:28px;" type="button">3</button><span style="font-size:12px;">Answered</span></span>
          <span class="row"><button class="pal-btn marked" style="width:28px;height:28px;" type="button">4</button><span style="font-size:12px;">Marked for Review</span></span>
          <span class="row"><button class="pal-btn answered-marked" style="width:28px;height:28px;" type="button">5</button><span style="font-size:12px;">Answered &amp; Marked</span></span>
        </div>
      </div>

      ${hist.length ? `
        <div class="card stack" style="margin-top:16px;">
          <h3>Recent CBT Attempts (${hist.length})</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Date</th><th>Paper</th><th>Score</th><th>Accuracy</th><th>Time</th></tr></thead>
              <tbody>
                ${hist.slice(0, 10).map((h) => `
                  <tr>
                    <td class="tabular">${h.date}</td>
                    <td>${h.title}</td>
                    <td class="tabular"><strong>${h.score} / ${h.maxMarks}</strong></td>
                    <td class="tabular">${h.acc}%</td>
                    <td class="tabular">${fmtTime(h.sec)}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      ` : ""}
    `;

    root.querySelector("#patternYearSel").onchange = (e) => { patternYear = e.target.value; render(root); };
    const isUntimed = () => !!root.querySelector("#cbtUntimedChk").checked;
    const isScribe = () => !!root.querySelector("#cbtScribeChk").checked;
    root.querySelector("#startFullT1Btn").onclick = async () => {
      await ensureBanksLoaded(["QA", "QA_FOUNDATIONS", "RE", "EN", "GA"]);
      startPaper(buildFullTier1({ scribe: isScribe() }), { untimed: isUntimed() });
      render(root);
    };
    root.querySelector("#startFullT2Btn").onclick = async () => {
      await ensureBanksLoaded(["QA", "QA_FOUNDATIONS", "RE", "EN", "GA", "CK"]);
      startPaper(buildFullTier2(), { untimed: isUntimed() });
      render(root);
    };
    root.querySelector("#startT1Btn").onclick = () => { startPaper(Object.assign({}, t1, { plus: pat.tier1.plus, minus: pat.tier1.minus, patternYear }), { untimed: isUntimed() }); render(root); };
    root.querySelector("#startT2Btn").onclick = () => { startPaper(Object.assign({}, t2, { plus: pat.tier2_p1_s1.plus, minus: pat.tier2_p1_s1.minus, patternYear }), { untimed: isUntimed() }); render(root); };
    root.querySelector("#startCustomBtn").onclick = async () => {
      const subj = root.querySelector("#customSubj").value;
      const cnt = Number(root.querySelector("#customCount").value);
      const mins = Math.max(8, Math.round(cnt * 0.8));
      const isT2 = subj === "CK";
      const loadKeys = subj === "ALL" ? ["QA", "QA_FOUNDATIONS", "RE", "EN", "GA", "CK"] : (subj === "QA" ? ["QA", "QA_FOUNDATIONS"] : [subj]);
      await ensureBanksLoaded(loadKeys);
      const paper = buildFromBank(
        subj, cnt,
        `Custom ${subj === "ALL" ? "Mixed" : subj} Practice (${cnt} Qs)`,
        isT2 ? pat.tier2_p1_s1.plus : pat.tier1.plus,
        isT2 ? pat.tier2_p1_s1.minus : pat.tier1.minus,
        mins,
        `Generated from original practice bank · Pattern: ${patternYear}`
      );
      startPaper(paper, { untimed: isUntimed() });
      render(root);
    };
  }

  function renderActive(root) {
    const { paper, qs, idx, timeLeft, elapsedTotal, untimed, paused, answers, sections, activeSecIdx } = session;
    const curSec = sections ? sections[activeSecIdx] : null;
    const minIdx = curSec ? curSec.start : 0;
    const maxIdx = curSec ? curSec.end : qs.length - 1;
    const q = qs[idx];
    const picked = answers[idx];
    const counts = { nv: 0, na: 0, a: 0, m: 0, am: 0 };
    for (let i = minIdx; i <= maxIdx; i++) {
      const st = getStatus(i);
      if (st === "not-visited") counts.nv++;
      else if (st === "not-answered") counts.na++;
      else if (st === "answered") counts.a++;
      else if (st === "marked") counts.m++;
      else counts.am++;
    }

    root.innerHTML = `
      <div class="space-between" style="margin-bottom:10px;flex-wrap:wrap;gap:8px;">
        <div>
          <h2 style="font-size:1.15rem;">${paper.title}</h2>
          <div style="font-size:12px;color:var(--text-muted);">${paper.label} · +${paper.plus} / −${paper.minus}${untimed ? " · Untimed" : ""}</div>
        </div>
        <div class="row">
          <span class="timer-pill ${!untimed && timeLeft <= 120 ? "urgent" : ""}" id="cbtTimer">${fmtTime(untimed ? elapsedTotal : Math.max(0, timeLeft))}</span>
          <button class="btn btn-sm" id="cbtPauseBtn" type="button">${paused ? "Resume" : "Pause"}</button>
          ${curSec && activeSecIdx < sections.length - 1 ? `<button class="btn btn-sm btn-secondary" id="cbtFinishSecBtn" type="button">Finish Section →</button>` : ""}
          <button class="btn btn-sm btn-danger" id="cbtSubmitBtn" type="button">Submit Exam</button>
        </div>
      </div>

      ${sections ? `
        <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:12px;">
          ${sections.map((s, si) => {
            const isLocked = !!session.lockedSections[si];
            const isAct = si === activeSecIdx;
            const cls = isAct ? "chip-primary" : (isLocked ? "chip-error" : "");
            const tag = isAct ? "Active" : (isLocked ? "Locked" : `${s.minutes}m`);
            return `<span class="chip ${cls}">${s.name} · ${tag}</span>`;
          }).join("")}
        </div>
      ` : ""}

      ${paused ? `<div class="card" style="text-align:center;padding:40px;"><h2>Exam Paused</h2><p class="view-sub" style="margin:8px auto 14px;">Timer is frozen. Click Resume when ready.</p><button class="btn btn-primary" id="cbtResumeCenter" type="button">Resume</button></div>` : `
      <div class="cbt-layout">
        <div class="card stack">
          <div class="space-between">
            <div class="row">
              <span class="chip chip-primary">Q${idx + 1} of ${qs.length}</span>
              <span class="chip">${q.s}</span>
            </div>
            <span style="font-size:12px;color:var(--text-faint);">Marks: +${paper.plus} / −${paper.minus}</span>
          </div>
          <div style="font-size:15px;font-weight:600;line-height:1.5;padding:4px 0;">${q.q}</div>
          <div class="stack" style="gap:8px;">
            ${q.opts.map((opt, oi) => `
              <button class="q-opt ${picked === oi ? "selected" : ""}" data-oi="${oi}" type="button">
                <span class="q-opt-key">${String.fromCharCode(65 + oi)}</span>
                <span>${opt}</span>
              </button>`).join("")}
          </div>
          <div class="space-between" style="padding-top:10px;border-top:1px solid var(--border-subtle);flex-wrap:wrap;gap:8px;">
            <div class="row">
              <button class="btn btn-sm" id="cbtMarkBtn" type="button">${session.marked[idx] ? "Unmark Review" : "Mark for Review"}</button>
              <button class="btn btn-sm btn-ghost" id="cbtClearBtn" type="button">Clear Response</button>
            </div>
            <div class="row">
              <button class="btn btn-sm" id="cbtPrevBtn" type="button" ${idx <= minIdx ? "disabled" : ""}>← Prev</button>
              <button class="btn btn-sm btn-primary" id="cbtNextBtn" type="button">${idx >= maxIdx ? "Save" : "Save & Next →"}</button>
            </div>
          </div>
        </div>

        <aside class="card stack">
          <h3>${curSec ? curSec.name : "Question Palette"}</h3>
          <div style="font-size:11.5px;color:var(--text-muted);display:flex;flex-wrap:wrap;gap:8px;">
            <span>Ans: <b>${counts.a + counts.am}</b></span>
            <span>Not Ans: <b>${counts.na}</b></span>
            <span>Marked: <b>${counts.m + counts.am}</b></span>
            <span>Left: <b>${counts.nv}</b></span>
          </div>
          <div class="cbt-palette-grid">
            ${qs.slice(minIdx, maxIdx + 1).map((_, off) => {
              const i = minIdx + off;
              return `<button class="pal-btn ${getStatus(i)} ${i === idx ? "current" : ""}" data-pi="${i}" type="button">${i + 1}</button>`;
            }).join("")}
          </div>
        </aside>
      </div>`}
    `;

    root.querySelector("#cbtPauseBtn").onclick = () => { session.paused = !session.paused; render(root); };
    const fsBtn = root.querySelector("#cbtFinishSecBtn");
    if (fsBtn) fsBtn.onclick = () => advanceSection();
    const rc = root.querySelector("#cbtResumeCenter");
    if (rc) rc.onclick = () => { session.paused = false; render(root); };
    root.querySelector("#cbtSubmitBtn").onclick = () => submitExam();

    if (paused) return;

    root.querySelectorAll("[data-oi]").forEach((btn) => {
      btn.onclick = () => { session.answers[idx] = Number(btn.dataset.oi); render(root); };
    });
    root.querySelectorAll("[data-pi]").forEach((btn) => {
      btn.onclick = () => {
        const target = Number(btn.dataset.pi);
        if (target >= minIdx && target <= maxIdx) {
          session.idx = target;
          session.visited[session.idx] = true;
          render(root);
        }
      };
    });
    root.querySelector("#cbtMarkBtn").onclick = () => {
      if (session.marked[idx]) delete session.marked[idx];
      else session.marked[idx] = true;
      render(root);
    };
    root.querySelector("#cbtClearBtn").onclick = () => { delete session.answers[idx]; render(root); };
    root.querySelector("#cbtPrevBtn").onclick = () => {
      if (idx > minIdx) { session.idx -= 1; session.visited[session.idx] = true; render(root); }
    };
    root.querySelector("#cbtNextBtn").onclick = () => {
      if (idx < maxIdx) { session.idx += 1; session.visited[session.idx] = true; }
      render(root);
    };
  }

  function renderResult(root) {
    const r = lastResult;
    root.innerHTML = `
      <div class="view-header">
        <div>
          <h1>Exam Scorecard &amp; Review</h1>
          <p class="view-sub">${r.title} · Pattern: ${r.patternYear} · Completed ${r.date} in ${fmtTime(r.sec)}</p>
        </div>
        <button class="btn btn-primary" id="cbtBackLobby" type="button">Back to Exam Lobby</button>
      </div>

      <div class="grid-4" style="margin-bottom:16px;">
        <div class="kpi-card"><div class="kpi-label">Net Score</div><div class="kpi-val tabular">${r.score} / ${r.maxMarks}</div><div class="kpi-sub">${r.maxMarks ? Math.round((Math.max(0, r.score) / r.maxMarks) * 100) : 0}% of max</div></div>
        <div class="kpi-card"><div class="kpi-label">Accuracy</div><div class="kpi-val tabular">${r.acc}%</div><div class="kpi-sub">${r.correct} correct · ${r.wrong} wrong</div></div>
        <div class="kpi-card"><div class="kpi-label">Unattempted</div><div class="kpi-val tabular">${r.unattempted}</div><div class="kpi-sub">Out of ${r.qs.length} questions</div></div>
        <div class="kpi-card"><div class="kpi-label">Time Spent</div><div class="kpi-val tabular">${fmtTime(r.sec)}</div><div class="kpi-sub">Avg ${r.qs.length ? Math.round(r.sec / r.qs.length) : 0}s / Q</div></div>
      </div>

      ${r.weakTopics && r.weakTopics.length ? `
        <div class="card card-amber stack" style="margin-bottom:16px;">
          <h3>Recommended Topics to Revise Next</h3>
          <div class="row" style="flex-wrap:wrap;gap:8px;">
            ${r.weakTopics.map((w) => `<span class="chip chip-warning">${w.topic}: ${w.wrong} wrong (${w.acc}% acc)</span>`).join("")}
          </div>
        </div>
      ` : ""}

      <div class="card stack" style="margin-bottom:16px;">
        <h3>Section-Wise Breakdown</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Section</th><th>Total</th><th>Correct</th><th>Wrong</th><th>Skipped</th><th>Time</th></tr></thead>
            <tbody>
              ${Object.entries(r.breakdown).map(([s, b]) => `
                <tr><td><strong>${s}</strong></td><td class="tabular">${b.total}</td><td class="tabular" style="color:var(--success);">${b.c}</td><td class="tabular" style="color:var(--error);">${b.w}</td><td class="tabular">${b.u}</td><td class="tabular">${fmtTime(b.sec)}</td></tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card stack">
        <h3>Detailed Solution Review</h3>
        ${r.qs.map((q, i) => {
          const picked = r.answers[i];
          const cls = picked === undefined ? "chip-warning" : (picked === q.ans ? "chip-success" : "chip-error");
          const lbl = picked === undefined ? "Skipped" : (picked === q.ans ? "Correct" : "Wrong");
          return `<div style="padding:10px 0;border-bottom:1px solid var(--border-subtle);">
            <div class="space-between"><strong>Q${i + 1}. ${q.q}</strong><span class="row"><span class="chip">${fmtTime(r.timeSpent[i] || 0)}</span><span class="chip ${cls}">${lbl}</span></span></div>
            <div style="font-size:12.5px;margin-top:4px;color:var(--text-muted);">
              Your Answer: <b>${picked === undefined ? "—" : q.opts[picked]}</b> · Correct: <b style="color:var(--success);">${q.opts[q.ans]}</b>
            </div>
            <div style="font-size:12.5px;margin-top:4px;">${q.exp}</div>
          </div>`;
        }).join("")}
      </div>
    `;
    root.querySelector("#cbtBackLobby").onclick = () => { lastResult = null; render(root); };
  }

  function render(root) {
    if (session) return renderActive(root);
    if (lastResult) return renderResult(root);
    renderLobby(root);
  }

  return {
    render,
    stopTimer,
    buildFromBank,
    buildFullTier1,
    buildFullTier2,
    startPaper,
    advanceSection,
    submitExam,
    getLastResult: () => lastResult
  };
})();
