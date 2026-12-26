/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — Runtime Error Boundary & Honest Health Monitor
   Zero external tracking · Local diagnostics only
   ========================================================================== */
(function () {
  "use strict";

  const errors = [];
  const startedAt = new Date().toISOString();

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function recordError(kind, msg, src, line) {
    const entry = {
      ts: new Date().toISOString(),
      kind,
      msg: String(msg || "Unknown error").slice(0, 300),
      src: String(src || "").replace(/^.*\//, ""),
      line: line || 0
    };
    errors.unshift(entry);
    if (errors.length > 25) errors.length = 25;
    showBanner(entry);
    updateBadge();
  }

  function updateBadge() {
    const btn = document.getElementById("healthCheckBtn");
    if (!btn) return;
    if (errors.length === 0) {
      btn.textContent = "Health: OK";
      btn.classList.remove("health-warn");
    } else {
      btn.textContent = `Health: ${errors.length} err`;
      btn.classList.add("health-warn");
    }
  }

  function showBanner(entry) {
    if (document.getElementById("sscErrBanner")) return;
    const bar = document.createElement("div");
    bar.id = "sscErrBanner";
    bar.className = "err-banner";
    bar.setAttribute("role", "alert");
    bar.innerHTML = `
      <span><strong>Recovered from a UI issue:</strong> ${esc(entry.msg.slice(0, 100))}</span>
      <div class="row">
        <button class="btn btn-sm" id="sscDiagBtn" type="button">Diagnostics</button>
        <button class="btn btn-sm btn-ghost" id="sscCloseErrBtn" type="button">✕</button>
      </div>`;
    (document.body || document.documentElement).appendChild(bar);
    const d = document.getElementById("sscDiagBtn");
    const c = document.getElementById("sscCloseErrBtn");
    if (d) d.onclick = () => openHealthModal();
    if (c) c.onclick = () => bar.remove();
  }

  window.addEventListener("error", (ev) => {
    if (ev && ev.target && (ev.target.tagName === "LINK" || ev.target.tagName === "SCRIPT" || ev.target.tagName === "IMG")) {
      const url = ev.target.href || ev.target.src || "";
      if (/fonts\.googleapis|fonts\.gstatic/.test(url)) return;
      if (ev.target.tagName === "SCRIPT" && url && !ev.target.dataset.sscRetried) {
        const isLocal = url.startsWith(location.origin) || !/^https?:\/\//i.test(url);
        if (isLocal) {
          ev.target.dataset.sscRetried = "1";
          const sep = url.includes("?") ? "&" : "?";
          setTimeout(() => {
            const retry = document.createElement("script");
            retry.src = `${url}${sep}retry=1`;
            retry.dataset.sscRetried = "1";
            retry.onload = () => {
              if (window.SSC_NAV) window.SSC_NAV.updateBadges();
              updateBadge();
            };
            (document.head || document.documentElement).appendChild(retry);
          }, 120);
          return;
        }
      }
      if (url) {
        recordError("resource", `Failed to load ${ev.target.tagName.toLowerCase()}: ${url}`, url, 0);
        return;
      }
    }
    recordError("error", ev.message || "Script error", ev.filename, ev.lineno);
  }, true);

  window.addEventListener("unhandledrejection", (ev) => {
    const reason = ev && ev.reason ? (ev.reason.message || String(ev.reason)) : "Unhandled Promise rejection";
    recordError("promise", reason, "", 0);
  });

  function runChecks() {
    const w = window;
    const topicParts = w.SSC_TOPICS_PARTS || {};
    const topicCount = Object.values(topicParts).reduce((a, x) => a + (Array.isArray(x) ? x.length : 0), 0);
    const subjCount = ((w.SSC_SYLLABUS || {}).subjects || []).length;
    const edgeCount = ((w.SSC_SYLLABUS || {}).edges || []).length;
    const formulaCount = (w.SSC_FORMULAS || []).length;
    const vocabCount = (w.SSC_VOCAB || []).length;
    const vizCount = (w.SSC_VIZ_CATALOG || []).length;
    const bankParts = w.SSC_BANK_PARTS || {};
    const bankLoaded = Object.values(bankParts).reduce((a, x) => a + (Array.isArray(x) ? x.length : 0), 0);
    const bankCodes = Object.keys(bankParts);
    const m1 = (w.SSC_MOCK_TIER1 && w.SSC_MOCK_TIER1.questions) ? w.SSC_MOCK_TIER1.questions.length : 0;
    const m2 = (w.SSC_MOCK_TIER2 && w.SSC_MOCK_TIER2.questions) ? w.SSC_MOCK_TIER2.questions.length : 0;
    const caCaps = (w.SSC_GK_CA && w.SSC_GK_CA.staticCapsules) ? w.SSC_GK_CA.staticCapsules.length : 0;

    let lsOk = true, lsKb = "0.0";
    try {
      const k = "__ssc_ls_probe__";
      localStorage.setItem(k, "1");
      localStorage.removeItem(k);
      let bytes = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        bytes += (key.length + (localStorage.getItem(key) || "").length) * 2;
      }
      lsKb = (bytes / 1024).toFixed(1);
    } catch { lsOk = false; }

    const requiredPacks = ["QA", "RE", "EN", "GA", "CK"];
    const missingPacks = requiredPacks.filter((k) => !Array.isArray(topicParts[k]) || topicParts[k].length === 0);
    return [
      ["Syllabus Subjects", `${subjCount} subjects`, "Core Tier-I/II + Optional", subjCount >= 5],
      ["Syllabus Atlas Topics", `${topicCount} topics${missingPacks.length ? ` (missing: ${missingPacks.join(", ")})` : ""}`, "All 5 subject packs", missingPacks.length === 0 && topicCount > 0],
      ["Knowledge Graph Links", `${edgeCount} edges`, "Prerequisite map", edgeCount > 0],
      ["Formula & Rules Library", `${formulaCount} cards`, "Honest live count", formulaCount > 0],
      ["English Vocabulary Vault", `${vocabCount} items`, "SRS-ready", vocabCount > 0],
      ["Static GK Capsules", `${caCaps} capsules`, "CA template active", caCaps > 0],
      ["Interactive Visual Labs", `${vizCount} labs`, "Pure inline SVG", vizCount >= 8],
      ["Practice Bank (Lazy)", bankLoaded ? `${bankLoaded} Qs (${bankCodes.join(", ")})` : "Not yet loaded (lazy)", "Loads per subject", true],
      ["CBT Practice Papers", `Tier-I: ${m1}Q · Tier-II: ${m2}Q`, "Trend-based sample", m1 > 0 && m2 > 0],
      ["Local Auto-Save", lsOk ? `OK (${lsKb} KB used)` : "Unavailable", "localStorage", lsOk],
      ["Runtime Errors", String(errors.length), "Target 0", errors.length === 0]
    ];
  }

  function openHealthModal() {
    const old = document.getElementById("sscHealthModal");
    if (old) old.remove();
    const checks = runChecks();
    const passCnt = checks.filter((c) => c[3]).length;
    const modal = document.createElement("div");
    modal.id = "sscHealthModal";
    modal.className = "modal-backdrop";
    modal.innerHTML = `
      <div class="modal-card" role="dialog" aria-label="Health and Coverage Diagnostics">
        <div class="space-between" style="margin-bottom:12px;">
          <div>
            <h2>Site Health &amp; Honest Coverage Report</h2>
            <div style="font-size:12px;color:var(--text-muted);">${passCnt}/${checks.length} checks healthy · Session started ${esc(startedAt.slice(0, 19).replace("T", " "))} UTC</div>
          </div>
          <button class="btn btn-sm" id="hmClose" type="button">Close</button>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Module</th><th>Actual Loaded</th><th>Status / Note</th><th>Check</th></tr></thead>
            <tbody>
              ${checks.map(([name, val, note, ok]) => `
                <tr>
                  <td><strong>${esc(name)}</strong></td>
                  <td class="tabular" style="font-family:var(--font-mono);font-size:12px;">${esc(val)}</td>
                  <td style="font-size:12px;color:var(--text-muted);">${esc(note)}</td>
                  <td><span class="chip ${ok ? "chip-success" : "chip-error"}">${ok ? "OK" : "ISSUE"}</span></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
        ${errors.length ? `<pre class="code-block" style="margin-top:12px;max-height:150px;">${esc(JSON.stringify(errors, null, 2))}</pre>` : `<p style="margin-top:12px;font-size:12.5px;color:var(--success);font-weight:600;">Zero JavaScript runtime errors recorded in this session.</p>`}
        <div class="row" style="margin-top:14px;">
          <button class="btn btn-sm btn-primary" id="hmCopy" type="button">Copy Report JSON</button>
          <button class="btn btn-sm" id="hmClear" type="button">Clear Errors</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.remove(); });
    document.getElementById("hmClose").onclick = () => modal.remove();
    document.getElementById("hmClear").onclick = () => { errors.length = 0; updateBadge(); modal.remove(); openHealthModal(); };
    document.getElementById("hmCopy").onclick = () => {
      const payload = JSON.stringify({ checks, errors, startedAt }, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(payload).then(() => { document.getElementById("hmCopy").textContent = "Copied ✓"; });
      }
    };
  }

  window.SSC_MONITOR = { errors, runChecks, openHealthModal, updateBadge };
  document.addEventListener("DOMContentLoaded", updateBadge);
})();
