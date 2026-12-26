/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — Calm, Uncluttered Home Dashboard
   Shows only what matters: Continue Learning · One Next Step · Gentle Session
   ========================================================================== */
window.SSC_DASHBOARD = (function () {
  "use strict";

  function getRecommendation(st, stats) {
    const lessons = window.SSC_LESSONS || [];
    const cur = lessons.find((l) => l.id === st.currentLessonId) || lessons[0];
    const nextUndone = lessons.find((l) => !st.lessonsDone[l.id] && (l.prereqs || []).every((p) => st.lessonsDone[p]))
      || lessons.find((l) => !st.lessonsDone[l.id])
      || cur;

    if (stats.total === 0 && !st.lessonsDone["les-qa-frac"]) {
      return {
        heading: "Start with Fractions — in plain English",
        reason: "No maths background needed. One short 10-minute reading with everyday roti/pizza sharing examples.",
        cta: "Start Lesson 1 →",
        run: () => window.SSC_APP && window.SSC_APP.openLesson("les-qa-frac")
      };
    }

    // Check weak subject if any
    const weak = Object.entries(stats.bySubj).find(([, v]) => v.attempted >= 2 && v.acc < 60);
    if (weak) {
      const names = { QA: "Maths", RE: "Reasoning", EN: "English", GA: "General Awareness", CK: "Computer" };
      return {
        heading: `Take a calm 5-minute check on ${names[weak[0]] || weak[0]}`,
        reason: `You got ${weak[1].correct} of ${weak[1].attempted} right so far. Reviewing basics now makes everything easier later.`,
        cta: `Review ${names[weak[0]] || weak[0]} →`,
        run: () => window.SSC_APP && window.SSC_APP.openPracticeSubject(weak[0], 5)
      };
    }

    if (nextUndone) {
      return {
        heading: `Continue: ${nextUndone.title}`,
        reason: nextUndone.shortGoal,
        cta: "Continue Learning →",
        run: () => window.SSC_APP && window.SSC_APP.openLesson(nextUndone.id)
      };
    }

    return {
      heading: "Practice a short 5-question set",
      reason: "A quick calm practice keeps your mind sharp without any pressure.",
      cta: "Start 5 Questions →",
      run: () => window.SSC_NAV && window.SSC_NAV.go("practice")
    };
  }

  function render(root) {
    const st = window.SSC_STORE.get();
    const stats = window.SSC_STORE.getStats();
    const rec = getRecommendation(st, stats);
    const dueTotal = window.SSC_REVISION ? window.SSC_REVISION.dueCount() : 0;
    const batchDue = Math.min(5, dueTotal);
    const selMin = (st.prefs && st.prefs.sessionMin) || 10;

    root.innerHTML = `
      <div class="view-header">
        <div>
          <h1>Welcome back</h1>
          <p class="view-sub">One small step at a time. You do not need to learn everything today.</p>
        </div>
        <button class="btn btn-sm" id="dashFocusStart" type="button">Start in Focus Mode</button>
      </div>

      <!-- Primary Single Recommended Action -->
      <section class="card card-accent stack" style="margin-bottom:18px;padding:24px;">
        <span class="chip chip-primary" style="align-self:flex-start;">Your Next Step</span>
        <h2 style="font-size:1.45rem;">${rec.heading}</h2>
        <p style="color:var(--text-muted);font-size:1rem;max-width:650px;margin:0;">${rec.reason}</p>
        <div class="row" style="margin-top:6px;">
          <button class="btn btn-primary" id="dashMainCta" type="button">${rec.cta}</button>
          <span style="font-size:12.5px;color:var(--text-faint);">Session length:</span>
          <div class="row" style="gap:5px;">
            ${[5, 10, 15, 25].map((m) => `<button class="btn btn-sm ${selMin === m ? "btn-secondary" : ""}" data-min="${m}" type="button">${m}m</button>`).join("")}
          </div>
        </div>
      </section>

      <!-- Only the 3 Essential Calm Summary Cards -->
      <div class="grid-3" style="margin-bottom:18px;">
        <div class="card stack" style="gap:6px;">
          <div class="kpi-label">Today's Target</div>
          <div style="font-size:1.25rem;font-weight:700;">${selMin} minutes</div>
          <div style="font-size:12.5px;color:var(--text-muted);">Pause anytime. Your progress saves automatically.</div>
        </div>

        <div class="card stack" style="gap:6px;cursor:pointer;" id="dashRevCard">
          <div class="kpi-label">Pending Revision</div>
          <div style="font-size:1.25rem;font-weight:700;">${batchDue > 0 ? `${batchDue} cards ready` : "All caught up"}</div>
          <div style="font-size:12.5px;color:var(--text-muted);">${batchDue > 0 ? "Small calm batch — click to review." : "Nothing urgent to review right now."}</div>
        </div>

        <div class="card stack" style="gap:6px;">
          <div class="kpi-label">Recent Practice</div>
          <div style="font-size:1.25rem;font-weight:700;">${stats.total > 0 ? `${stats.correct} of ${stats.total} right` : "Not started yet"}</div>
          <div style="font-size:12.5px;color:var(--text-muted);">${stats.total > 0 ? `${stats.acc}% accuracy — keep going gently.` : "Start with a 3-question check anytime."}</div>
        </div>
      </div>

      <!-- Quiet Secondary Links -->
      <div class="card card-muted stack" style="gap:10px;">
        <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-faint);">Explore When Ready</div>
        <div class="row" style="gap:8px;">
          <button class="btn btn-sm" data-go="visual_lab" type="button">Visual Labs</button>
          <button class="btn btn-sm" data-go="speed_math" type="button">Speed Math</button>
          <button class="btn btn-sm" data-go="vocab" type="button">English Vocab</button>
          <button class="btn btn-sm" data-go="formulas" type="button">Formula &amp; Rules</button>
          <button class="btn btn-sm" data-go="gk_ca" type="button">GK &amp; Current</button>
          <button class="btn btn-sm" data-go="dest" type="button">DEST Typing</button>
          <button class="btn btn-sm" data-go="analytics" type="button">Settings</button>
        </div>
      </div>
    `;

    root.querySelector("#dashMainCta").onclick = () => rec.run();
    root.querySelector("#dashFocusStart").onclick = () => {
      window.SSC_NAV.setFocusMode(true, selMin);
      rec.run();
    };
    root.querySelector("#dashRevCard").onclick = () => window.SSC_NAV.go("revision");
    root.querySelectorAll("[data-min]").forEach((b) => {
      b.onclick = () => {
        st.prefs.sessionMin = Number(b.dataset.min);
        window.SSC_STORE.save();
        render(root);
      };
    });
    root.querySelectorAll("[data-go]").forEach((b) => {
      b.onclick = () => window.SSC_NAV.go(b.dataset.go);
    });
  }

  return { render };
})();
