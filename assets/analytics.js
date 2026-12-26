/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — Progress, PYQ Trends & Accessibility Settings
   ========================================================================== */
window.SSC_ANALYTICS = (function () {
  "use strict";

  function renderAnalytics(root) {
    const st = window.SSC_STORE.get();
    const prefs = st.prefs || {};
    const stats = window.SSC_STORE.getStats();
    const subjs = (window.SSC_SYLLABUS || {}).subjects || [];

    const barsSvg = subjs.map((s, idx) => {
      const b = stats.bySubj[s.code] || { attempted: 0, correct: 0, acc: 0 };
      const y = 18 + idx * 36;
      const w = Math.max(4, (b.acc / 100) * 260);
      return `<text x="12" y="${y + 16}" font-size="12" font-weight="600" fill="var(--text)">${s.short}</text>
              <rect x="98" y="${y + 3}" width="260" height="18" rx="4" fill="var(--surface-mid)"/>
              <rect x="98" y="${y + 3}" width="${w}" height="18" rx="4" fill="${s.color}"/>
              <text x="368" y="${y + 16}" font-size="12" font-weight="700" fill="var(--text)">${b.acc}% (${b.correct}/${b.attempted})</text>`;
    }).join("");

    root.innerHTML = `
      <div class="view-header">
        <div>
          <h1>Progress &amp; Personal Settings</h1>
          <p class="view-sub">Check how you are doing calmly, export your progress, and adjust reading comfort.</p>
        </div>
        <div class="row">
          <button class="btn btn-sm" id="anTrendsBtn" type="button">PYQ Time Guide</button>
          <button class="btn btn-sm" id="anExportBtn" type="button">Export Backup</button>
          <label class="btn btn-sm" style="cursor:pointer;">Import Backup<input type="file" id="anImportFile" accept=".json" hidden></label>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:16px;">
        <div class="kpi-card"><div class="kpi-label">Questions Answered</div><div class="kpi-val tabular">${stats.total}</div><div class="kpi-sub">${stats.correct} correct</div></div>
        <div class="kpi-card"><div class="kpi-label">Accuracy</div><div class="kpi-val tabular">${stats.acc}%</div><div class="kpi-sub">Slow &amp; steady wins</div></div>
        <div class="kpi-card"><div class="kpi-label">Lessons Completed</div><div class="kpi-val tabular">${Object.keys(st.lessonsDone || {}).length} / ${(window.SSC_LESSONS || []).length}</div><div class="kpi-sub">10-step plain-English lessons</div></div>
      </div>

      <div class="grid-2" style="margin-bottom:16px;">
        <div class="card stack">
          <h3>Reading &amp; Focus Settings</h3>
          <div class="space-between">
            <span>Font Size</span>
            <select class="select" id="prefFont">
              <option value="normal" ${prefs.fontSize === "normal" ? "selected" : ""}>Normal</option>
              <option value="lg" ${prefs.fontSize === "lg" ? "selected" : ""}>Large</option>
              <option value="xl" ${prefs.fontSize === "xl" ? "selected" : ""}>Extra Large</option>
            </select>
          </div>
          <div class="space-between">
            <span>Reading Width</span>
            <select class="select" id="prefWidth">
              <option value="focused" ${prefs.readingWidth === "focused" ? "selected" : ""}>Focused (narrow)</option>
              <option value="comfortable" ${prefs.readingWidth === "comfortable" ? "selected" : ""}>Comfortable</option>
              <option value="wide" ${prefs.readingWidth === "wide" ? "selected" : ""}>Wide</option>
            </select>
          </div>
          <div class="space-between">
            <span>Default Session Length</span>
            <select class="select" id="prefMin">
              ${[5, 10, 15, 25].map((m) => `<option value="${m}" ${Number(prefs.sessionMin) === m ? "selected" : ""}>${m} minutes</option>`).join("")}
            </select>
          </div>
          <label class="micro-unit-row"><input type="checkbox" id="prefMotion" ${prefs.reducedMotion ? "checked" : ""}> Reduce motion / animations</label>
          <label class="micro-unit-row"><input type="checkbox" id="prefHindi" ${prefs.showHindi ? "checked" : ""}> Show optional Hindi explanations in lessons</label>
          <label class="micro-unit-row"><input type="checkbox" id="prefPron" ${prefs.pronunciation !== false ? "checked" : ""}> Enable English pronunciation button (audio)</label>
          <label class="micro-unit-row"><input type="checkbox" id="prefSound" ${prefs.sounds ? "checked" : ""}> Gentle sound feedback on practice answers</label>
          <div style="padding-top:8px;border-top:1px solid var(--border-subtle);">
            <button class="btn btn-sm btn-danger" id="anResetBtn" type="button">Reset All Progress</button>
          </div>
        </div>

        <div class="card stack">
          <h3>Accuracy by Subject</h3>
          <div class="viz-canvas">
            <svg viewBox="0 0 470 205" class="viz-svg" role="img" aria-label="Subject Accuracy Chart">${barsSvg}</svg>
          </div>
          ${st.mockHistory.length ? `
            <h3 style="margin-top:6px;">Recent Mock Tests</h3>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Date</th><th>Score</th><th>Accuracy</th></tr></thead>
                <tbody>
                  ${st.mockHistory.slice(0, 5).map((m) => `<tr><td class="tabular">${m.date}</td><td class="tabular"><b>${m.score}/${m.maxMarks}</b></td><td class="tabular">${m.acc}%</td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          ` : `<p style="font-size:12.5px;color:var(--text-muted);margin:0;">Take a short mock test anytime in <strong>Mock Tests</strong> to see results here.</p>`}
        </div>
      </div>
    `;

    const bindPref = (sel, key, transform = (v) => v) => {
      const el = root.querySelector(sel);
      if (!el) return;
      el.onchange = () => {
        st.prefs[key] = el.type === "checkbox" ? el.checked : transform(el.value);
        window.SSC_STORE.save();
        if (window.SSC_NAV) window.SSC_NAV.applyPrefs();
      };
    };
    bindPref("#prefFont", "fontSize");
    bindPref("#prefWidth", "readingWidth");
    bindPref("#prefMin", "sessionMin", Number);
    bindPref("#prefMotion", "reducedMotion");
    bindPref("#prefHindi", "showHindi");
    bindPref("#prefPron", "pronunciation");
    bindPref("#prefSound", "sounds");

    root.querySelector("#anTrendsBtn").onclick = () => window.SSC_NAV.go("trends");
    root.querySelector("#anExportBtn").onclick = () => window.SSC_STORE.exportJson();
    root.querySelector("#anImportFile").onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try { window.SSC_STORE.importJson(r.result); window.SSC_NAV.applyPrefs(); window.SSC_NAV.updateBadges(); renderAnalytics(root); }
        catch (err) { alert("Could not import backup: " + err.message); }
      };
      r.readAsText(f);
    };
    root.querySelector("#anResetBtn").onclick = () => {
      if (confirm("Reset all saved progress and settings?")) {
        window.SSC_STORE.resetAll();
        window.SSC_NAV.applyPrefs();
        window.SSC_NAV.updateBadges();
        renderAnalytics(root);
      }
    };
  }

  function renderTrends(root) {
    const tr = window.SSC_TRENDS || { tier1Budget: [], topicWeightage: [], twoRoundStrategy: [], disclaimer: "" };
    root.innerHTML = `
      <div class="view-header">
        <div>
          <h1>Exam Pattern &amp; Time Guide</h1>
          <p class="view-sub">Simple guide on where SSC CGL marks come from and how to manage your 60 minutes calmly.</p>
        </div>
        <button class="btn btn-sm" id="trBackBtn" type="button">← Back to Progress</button>
      </div>
      <div class="card card-amber" style="margin-bottom:16px;font-size:12.5px;color:var(--on-secondary-tint);background:var(--secondary-tint);">
        <strong>Honest note:</strong> ${tr.disclaimer}
      </div>
      <div class="card stack" style="margin-bottom:16px;">
        <h3>Tier-I 60-Minute Plan</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Subject</th><th>Qs</th><th>Target Time</th><th>Why</th></tr></thead>
            <tbody>
              ${tr.tier1Budget.map((r) => `<tr><td><strong>${r.subject}</strong></td><td class="tabular">${r.qs}</td><td class="tabular"><b>${r.targetMin} min</b></td><td style="font-size:12.5px;color:var(--text-muted);">${r.priority}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
      <div class="grid-3">
        ${tr.twoRoundStrategy.map((s) => `<div class="card card-accent stack"><h3>${s.round}</h3><div style="font-size:12.5px;font-weight:600;color:var(--primary);">${s.goal}</div><p style="font-size:12.5px;color:var(--text-muted);margin:0;">${s.action}</p></div>`).join("")}
      </div>
    `;
    root.querySelector("#trBackBtn").onclick = () => window.SSC_NAV.go("analytics");
  }

  return { renderAnalytics, renderTrends };
})();
