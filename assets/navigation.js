/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — Calm Navigation, Focus Mode & Safe Calculator
   Primary Nav: Home · Learn · Practice · Mock Tests · Revision · Progress
   ========================================================================== */
window.SSC_NAV = (function () {
  "use strict";

  let currentView = "dashboard";
  let onViewChange = null;
  let cmdActiveIdx = 0;
  let cmdItems = [];

  // Optional Focus Mode gentle session timer
  let focusActive = false;
  let focusSecLeft = 0;
  let focusPaused = false;
  let focusTimerId = null;

  const VIEW_LABELS = [
    { id: "dashboard", label: "Home", kind: "Main" },
    { id: "learn", label: "Learn (Simple 10-Step Lessons)", kind: "Main" },
    { id: "practice", label: "Practice (Short Bounded Sets)", kind: "Main" },
    { id: "exam", label: "Mock Tests (CBT Simulator)", kind: "Main" },
    { id: "revision", label: "Revision (Small Flashcard Batch)", kind: "Main" },
    { id: "analytics", label: "Progress & Settings", kind: "Main" },
    { id: "atlas", label: "Full Syllabus Atlas", kind: "Explore" },
    { id: "visual_lab", label: "Interactive Visual Labs", kind: "Explore" },
    { id: "speed_math", label: "Speed Math Sprint", kind: "Explore" },
    { id: "formulas", label: "Formula & Rules Library", kind: "Explore" },
    { id: "vocab", label: "English Vocabulary Vault", kind: "Explore" },
    { id: "gk_ca", label: "GK & Current Affairs", kind: "Explore" },
    { id: "graph", label: "Concept Knowledge Graph", kind: "Explore" },
    { id: "dest", label: "DEST Typing Practice", kind: "Explore" },
    { id: "trends", label: "PYQ Trends & Time Guide", kind: "Explore" }
  ];

  // Map secondary views to their parent primary nav highlight
  const PARENT_TAB = {
    atlas: "learn",
    visual_lab: "learn",
    formulas: "learn",
    vocab: "learn",
    gk_ca: "learn",
    graph: "learn",
    speed_math: "practice",
    dest: "exam",
    trends: "analytics"
  };

  function safeEvalMath(raw) {
    const src = String(raw || "").replace(/\s+/g, "").replace(/π/g, String(Math.PI));
    if (!src) return 0;
    let pos = 0;
    const peek = () => src[pos];
    const consume = () => src[pos++];
    function parseExpr() {
      let v = parseTerm();
      while (peek() === "+" || peek() === "-") { const op = consume(); const r = parseTerm(); v = op === "+" ? v + r : v - r; }
      return v;
    }
    function parseTerm() {
      let v = parsePow();
      while (peek() === "*" || peek() === "/") { const op = consume(); const r = parsePow(); v = op === "*" ? v * r : v / r; }
      return v;
    }
    function parsePow() {
      const b = parseUnary();
      if (peek() === "^") { consume(); return Math.pow(b, parsePow()); }
      return b;
    }
    function parseUnary() {
      if (peek() === "-") { consume(); return -parseUnary(); }
      if (peek() === "+") { consume(); return parseUnary(); }
      return parsePrimary();
    }
    function parsePrimary() {
      if (peek() === "(") { consume(); const v = parseExpr(); if (peek() !== ")") throw new Error("Missing ')'"); consume(); return v; }
      if (src.slice(pos, pos + 5) === "sqrt(") { pos += 5; const v = parseExpr(); if (peek() !== ")") throw new Error("Missing ')'"); consume(); return Math.sqrt(v); }
      const m = src.slice(pos).match(/^(?:\d+\.?\d*|\.\d+)/);
      if (m) { pos += m[0].length; return parseFloat(m[0]); }
      throw new Error("Invalid syntax");
    }
    const res = parseExpr();
    if (pos !== src.length || !Number.isFinite(res)) throw new Error("Invalid expression");
    return +res.toFixed(8);
  }

  function applyPrefs() {
    const st = window.SSC_STORE.get();
    const prefs = st.prefs || {};
    const html = document.documentElement;
    html.classList.toggle("dark", st.theme === "dark");
    html.classList.remove("font-lg", "font-xl", "read-focused", "read-comfortable", "read-wide");
    if (prefs.fontSize === "lg") html.classList.add("font-lg");
    if (prefs.fontSize === "xl") html.classList.add("font-xl");
    html.classList.add(`read-${prefs.readingWidth || "comfortable"}`);
    html.classList.toggle("reduced-motion", !!prefs.reducedMotion);
    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) themeBtn.textContent = st.theme === "dark" ? "Light Mode" : "Dark Mode";
  }

  function stopFocusTimer() {
    if (focusTimerId) { clearInterval(focusTimerId); focusTimerId = null; }
  }

  function updateFocusBar() {
    const bar = document.getElementById("focusTopBar");
    const td = document.getElementById("focusTimerDisplay");
    const tp = document.getElementById("focusTimerPause");
    if (!bar) return;
    bar.hidden = !focusActive;
    if (td && tp) {
      if (focusSecLeft > 0) {
        td.hidden = false;
        tp.hidden = false;
        const m = Math.floor(focusSecLeft / 60), s = focusSecLeft % 60;
        td.textContent = `${m}:${String(s).padStart(2, "0")}`;
        tp.textContent = focusPaused ? "Resume" : "Pause";
      } else {
        td.hidden = true;
        tp.hidden = true;
      }
    }
  }

  function setFocusMode(on, minutes = 0) {
    focusActive = !!on;
    document.documentElement.classList.toggle("focus-mode", focusActive);
    stopFocusTimer();
    focusPaused = false;
    focusSecLeft = on && minutes > 0 ? minutes * 60 : 0;
    if (focusSecLeft > 0) {
      focusTimerId = setInterval(() => {
        if (!focusActive || focusPaused) return;
        focusSecLeft = Math.max(0, focusSecLeft - 1);
        updateFocusBar();
        if (focusSecLeft === 0) {
          stopFocusTimer();
          const td = document.getElementById("focusTimerDisplay");
          if (td) { td.hidden = false; td.textContent = "Time for a gentle break"; }
        }
      }, 1000);
    }
    updateFocusBar();
  }

  function setDrawer(open) {
    const rail = document.getElementById("navRail");
    const bd = document.getElementById("navBackdrop");
    if (rail) rail.classList.toggle("open", open);
    if (bd) bd.hidden = !open;
  }

  function go(viewId) {
    if (window.SSC_VISUAL_LAB) window.SSC_VISUAL_LAB.stopMathTimer();
    currentView = viewId;
    const highlight = PARENT_TAB[viewId] || viewId;
    document.querySelectorAll("#mainNav .nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === highlight);
    });
    setDrawer(false);
    window.scrollTo({ top: 0, behavior: "instant" });
    if (onViewChange) onViewChange(viewId);
    updateBadges();
  }

  function updateBadges() {
    const setTxt = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
    const due = window.SSC_REVISION ? window.SSC_REVISION.dueCount() : 0;
    // Cap badge visually at "5" batch size so it never overwhelms the learner
    setTxt("navRevBadge", due > 0 ? String(Math.min(5, due)) : "0");
  }

  function buildCmdIndex() {
    const items = [];
    VIEW_LABELS.forEach((v) => items.push({ label: v.label, sub: v.kind, kind: v.kind, run: () => go(v.id) }));
    (window.SSC_LESSONS || []).forEach((l) => {
      items.push({ label: l.title, sub: `${l.subject} · Plain-English 10-Step Lesson`, kind: "Lesson", run: () => window.SSC_APP && window.SSC_APP.openLesson(l.id) });
    });
    Object.values(window.SSC_TOPICS_PARTS || {}).flat().forEach((t) => {
      items.push({ label: t.title, sub: `${t.subject} · ${t.summary.slice(0, 48)}`, kind: "Atlas", run: () => window.SSC_APP && window.SSC_APP.openTopic(t.id) });
    });
    (window.SSC_FORMULAS || []).forEach((f) => {
      items.push({ label: f.title, sub: `${f.subject} · ${f.formula.slice(0, 42)}`, kind: "Rule", run: () => go("formulas") });
    });
    (window.SSC_VOCAB || []).forEach((v) => {
      items.push({ label: v.word, sub: `${v.type} · ${v.meaning.slice(0, 42)}`, kind: "Vocab", run: () => go("vocab") });
    });
    return items;
  }

  function openCmd() {
    const pal = document.getElementById("cmdPalette");
    const inp = document.getElementById("cmdInput");
    if (!pal || !inp) return;
    pal.hidden = false;
    inp.value = "";
    cmdActiveIdx = 0;
    renderCmdResults("");
    setTimeout(() => inp.focus(), 10);
  }

  function closeCmd() {
    const pal = document.getElementById("cmdPalette");
    if (pal) pal.hidden = true;
  }

  function renderCmdResults(q) {
    const resEl = document.getElementById("cmdResults");
    if (!resEl) return;
    const term = q.trim().toLowerCase();
    const all = buildCmdIndex();
    cmdItems = term ? all.filter((it) => (it.label + " " + it.sub + " " + it.kind).toLowerCase().includes(term)).slice(0, 20) : all.slice(0, 12);
    cmdActiveIdx = Math.min(cmdActiveIdx, Math.max(0, cmdItems.length - 1));
    resEl.innerHTML = cmdItems.length
      ? cmdItems.map((it, i) => `
          <button class="cmd-item ${i === cmdActiveIdx ? "active" : ""}" data-ci="${i}" type="button">
            <span><strong>${it.label}</strong><br/><span style="font-size:11.5px;opacity:0.78;">${it.sub}</span></span>
            <span class="chip">${it.kind}</span>
          </button>`).join("")
      : `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:13px;">No matches found.</div>`;
    resEl.querySelectorAll("[data-ci]").forEach((b) => {
      b.onclick = () => { const it = cmdItems[Number(b.dataset.ci)]; closeCmd(); if (it) it.run(); };
    });
  }

  function init(handler) {
    onViewChange = handler;
    applyPrefs();

    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.onclick = () => {
        const st = window.SSC_STORE.get();
        st.theme = st.theme === "dark" ? "light" : "dark";
        window.SSC_STORE.save();
        applyPrefs();
      };
    }

    document.querySelectorAll("#mainNav .nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => go(btn.dataset.view));
    });

    const railCont = document.getElementById("railContinueBtn");
    if (railCont) {
      railCont.onclick = () => {
        const st = window.SSC_STORE.get();
        if (window.SSC_APP) window.SSC_APP.openLesson(st.currentLessonId || "les-qa-pct");
      };
    }

    const fBtn = document.getElementById("focusToggleBtn");
    const mfBtn = document.getElementById("mobileFocusBtn");
    const fExit = document.getElementById("focusExitBtn");
    const fPause = document.getElementById("focusTimerPause");
    if (fBtn) fBtn.onclick = () => setFocusMode(!focusActive, window.SSC_STORE.get().prefs.sessionMin || 10);
    if (mfBtn) mfBtn.onclick = () => setFocusMode(!focusActive, window.SSC_STORE.get().prefs.sessionMin || 10);
    if (fExit) fExit.onclick = () => setFocusMode(false);
    if (fPause) fPause.onclick = () => { focusPaused = !focusPaused; updateFocusBar(); };

    const mm = document.getElementById("mobileMenuBtn");
    const bd = document.getElementById("navBackdrop");
    if (mm) mm.onclick = () => setDrawer(true);
    if (bd) bd.onclick = () => setDrawer(false);

    const hb = document.getElementById("healthCheckBtn");
    if (hb) hb.onclick = () => window.SSC_MONITOR && window.SSC_MONITOR.openHealthModal();

    const cmdOpen = document.getElementById("cmdOpenBtn");
    const cmdClose = document.getElementById("cmdCloseBtn");
    const cmdPal = document.getElementById("cmdPalette");
    const cmdInp = document.getElementById("cmdInput");
    if (cmdOpen) cmdOpen.onclick = openCmd;
    if (cmdClose) cmdClose.onclick = closeCmd;
    if (cmdPal) cmdPal.addEventListener("click", (e) => { if (e.target === cmdPal) closeCmd(); });
    if (cmdInp) {
      cmdInp.addEventListener("input", () => { cmdActiveIdx = 0; renderCmdResults(cmdInp.value); });
      cmdInp.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") { e.preventDefault(); cmdActiveIdx = Math.min(cmdItems.length - 1, cmdActiveIdx + 1); renderCmdResults(cmdInp.value); }
        else if (e.key === "ArrowUp") { e.preventDefault(); cmdActiveIdx = Math.max(0, cmdActiveIdx - 1); renderCmdResults(cmdInp.value); }
        else if (e.key === "Enter" && cmdItems[cmdActiveIdx]) { e.preventDefault(); const it = cmdItems[cmdActiveIdx]; closeCmd(); it.run(); }
        else if (e.key === "Escape") closeCmd();
      });
    }

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmd(); }
      else if (e.key === "Escape") closeCmd();
    });

    const calcW = document.getElementById("calcWidget");
    const calcT = document.getElementById("calcToggle");
    const calcC = document.getElementById("calcClose");
    const calcI = document.getElementById("calcInput");
    const calcO = document.getElementById("calcOut");
    if (calcT && calcW) calcT.onclick = () => { calcW.hidden = !calcW.hidden; };
    if (calcC && calcW) calcC.onclick = () => { calcW.hidden = true; };
    const evalCalc = () => {
      if (!calcI || !calcO) return;
      try { calcO.textContent = String(safeEvalMath(calcI.value)); }
      catch { calcO.textContent = "Error"; }
    };
    if (calcI) calcI.addEventListener("keydown", (e) => { if (e.key === "Enter") evalCalc(); });
    document.querySelectorAll(".calc-key").forEach((k) => {
      k.onclick = () => {
        if (!calcI) return;
        const v = k.dataset.k;
        if (v === "CLR") { calcI.value = ""; if (calcO) calcO.textContent = "0"; }
        else if (v === "EQ") evalCalc();
        else { calcI.value += v; calcI.focus(); }
      };
    });

    const prog = document.getElementById("readProgress");
    const topBtn = document.getElementById("backToTop");
    window.addEventListener("scroll", () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (prog) prog.style.width = h > 0 ? `${Math.min(100, (window.scrollY / h) * 100)}%` : "0%";
      if (topBtn) topBtn.hidden = window.scrollY < 320;
    }, { passive: true });
    if (topBtn) topBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

    updateBadges();
  }

  return { init, go, updateBadges, safeEvalMath, applyPrefs, setFocusMode, getCurrentView: () => currentView };
})();
