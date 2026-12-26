/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — Calm Spaced Repetition (Max 5 Cards Per Batch)
   Postpone without losing · Never overwhelm with hundreds of pending cards
   ========================================================================== */
window.SSC_REVISION = (function () {
  "use strict";

  const BATCH_LIMIT = 5;
  let filterType = "ALL";
  let flipped = false;
  let activeCardId = null;

  function getBatchDone() {
    const st = window.SSC_STORE.get();
    const today = window.SSC_STORE.todayStr();
    if (!st.revSession || st.revSession.date !== today) {
      st.revSession = { date: today, done: 0 };
      window.SSC_STORE.save();
    }
    return st.revSession.done || 0;
  }

  function setBatchDone(val) {
    const st = window.SSC_STORE.get();
    st.revSession = { date: window.SSC_STORE.todayStr(), done: Math.max(0, val) };
    window.SSC_STORE.save();
  }

  function speakText(text) {
    try {
      if (typeof window.speechSynthesis !== "undefined" && text) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(text));
        u.lang = "en-IN";
        u.rate = 0.92;
        window.speechSynthesis.speak(u);
      }
    } catch { /* Graceful fallback if audio unavailable */ }
  }

  function findQuestionById(qid) {
    const parts = window.SSC_BANK_PARTS || {};
    for (const arr of Object.values(parts)) {
      if (Array.isArray(arr)) {
        const found = arr.find((q) => q.id === qid);
        if (found) return found;
      }
    }
    return null;
  }

  function buildDeck() {
    const cards = [];
    (window.SSC_FORMULAS || []).forEach((f) => {
      cards.push({
        id: "srs-" + f.id,
        category: "Formula",
        tag: `${f.subject} · ${f.category}`,
        prompt: f.title,
        answer: f.formula,
        extra: f.example + (f.trap ? `\nWatch out: ${f.trap}` : "")
      });
    });
    (window.SSC_VOCAB || []).forEach((v) => {
      cards.push({
        id: "srs-" + v.id,
        category: "Vocab",
        tag: v.type,
        prompt: v.word,
        answer: v.meaning,
        extra: v.example + (v.syn && v.syn !== "—" ? `\nSimilar: ${v.syn}` : "")
      });
    });
    ((window.SSC_GK_CA || {}).staticCapsules || []).forEach((cap, idx) => {
      cap.facts.slice(0, 2).forEach((fact, j) => {
        const parts = fact.split(":");
        cards.push({
          id: `srs-gk-${idx}-${j}`,
          category: "GK",
          tag: cap.category,
          prompt: parts.length > 1 ? `Remember: ${parts[0]}` : cap.title,
          answer: parts.length > 1 ? parts.slice(1).join(":").trim() : fact,
          extra: cap.title
        });
      });
    });
    const st = window.SSC_STORE.get();
    Object.entries(st.attempts || {}).forEach(([qid, att]) => {
      if (!att.correct) {
        const q = findQuestionById(qid);
        if (q) {
          cards.push({
            id: "srs-wrong-" + qid,
            category: "Wrong",
            tag: `${q.s} · ${q.topic || "Review"}`,
            prompt: q.q,
            answer: q.opts[q.ans],
            extra: q.exp || "Review the explanation carefully and retry."
          });
        }
      }
    });
    Object.keys(st.bookmarks || {}).forEach((qid) => {
      const q = findQuestionById(qid);
      if (q) {
        cards.push({
          id: "srs-bm-" + qid,
          category: "Saved",
          tag: `${q.s} · Bookmarked`,
          prompt: q.q,
          answer: q.opts[q.ans],
          extra: q.exp || ""
        });
      }
    });
    return cards;
  }

  function schedule(cardId, quality) {
    const st = window.SSC_STORE.get();
    const cur = st.srs[cardId] || { reps: 0, interval: 0, ease: 2.5, due: 0 };
    if (quality === 1) {
      cur.reps = 0; cur.interval = 0; cur.due = Date.now() + 60 * 1000;
    } else if (quality === 0) {
      // Postpone until tomorrow without resetting progress
      cur.due = Date.now() + 86400000;
    } else {
      cur.reps += 1;
      if (cur.reps === 1) cur.interval = quality === 4 ? 4 : quality === 3 ? 1 : 0.5;
      else if (cur.reps === 2) cur.interval = quality === 4 ? 8 : quality === 3 ? 4 : 2;
      else cur.interval = Math.max(1, Math.round(cur.interval * cur.ease * (quality === 4 ? 1.3 : quality === 2 ? 0.8 : 1)));
      cur.ease = Math.max(1.3, +(cur.ease + (0.1 - (4 - quality) * 0.08)).toFixed(2));
      cur.due = Date.now() + cur.interval * 86400000;
    }
    st.srs[cardId] = cur;
    window.SSC_STORE.save();
  }

  function dueCount() {
    const st = window.SSC_STORE.get();
    const now = Date.now();
    return buildDeck().filter((c) => !st.srs[c.id] || st.srs[c.id].due <= now).length;
  }

  function render(root) {
    const st = window.SSC_STORE.get();
    const now = Date.now();
    const all = buildDeck();
    const filtered = all.filter((c) => filterType === "ALL" || c.category === filterType);
    const dueList = filtered.filter((c) => !st.srs[c.id] || st.srs[c.id].due <= now);
    const batchDoneCount = getBatchDone();
    const batchComplete = batchDoneCount >= BATCH_LIMIT;

    let card = !batchComplete ? (dueList.find((c) => c.id === activeCardId) || dueList[0] || null) : null;
    if (card) activeCardId = card.id;

    root.innerHTML = `
      <div class="view-header">
        <div>
          <h1>Revision — Small Batch</h1>
          <p class="view-sub">Review just ${BATCH_LIMIT} cards at a time. Progress saves automatically across reloads. You can postpone any card without penalty.</p>
        </div>
        <span class="chip chip-primary">Batch: ${Math.min(batchDoneCount, BATCH_LIMIT)} / ${BATCH_LIMIT}</span>
      </div>

      <div class="tab-bar" id="srsTabs">
        ${["ALL", "Formula", "Vocab", "GK", "Wrong", "Saved"].map((t) => `<button class="tab-btn ${filterType === t ? "active" : ""}" data-t="${t}">${t === "ALL" ? "Mix" : t === "Wrong" ? "Missed Qs" : t === "Saved" ? "Bookmarks" : t}</button>`).join("")}
      </div>

      ${batchComplete ? `
        <div class="card" style="text-align:center;padding:36px;">
          <h2>Nice work — ${BATCH_LIMIT} cards done!</h2>
          <p class="view-sub" style="margin:8px auto 18px;">Short revision sessions stick better in memory. You can stop here or do one more calm set.</p>
          <div class="row" style="justify-content:center;">
            <button class="btn btn-primary" id="srsMoreBtn" type="button">Do 5 More Cards</button>
            <button class="btn" id="srsHomeBtn" type="button">Back to Home</button>
          </div>
        </div>
      ` : card ? `
        <div class="flashcard" id="srsCard" role="button" tabindex="0" aria-label="Show answer">
          <div class="row" style="margin-bottom:12px;">
            <span class="chip chip-primary">${card.category}</span>
            <span class="chip">${card.tag}</span>
          </div>
          <div class="flashcard-prompt">${card.prompt}</div>
          ${flipped ? `
            <div class="flashcard-ans">
              <div style="font-size:1.1rem;font-weight:700;color:var(--primary);margin-bottom:8px;">${card.answer}</div>
              <div style="font-size:13px;color:var(--text-muted);white-space:pre-line;">${card.extra}</div>
            </div>
          ` : `<div style="margin-top:18px;font-size:12.5px;color:var(--text-faint);">Tap card to see the answer</div>`}
        </div>

        <div class="row" style="justify-content:center;margin-top:16px;">
          ${!flipped ? `
            <button class="btn btn-primary" id="srsRevealBtn" type="button">Show Answer</button>
            <button class="btn btn-ghost" id="srsPostponeBtn" type="button">Postpone to Tomorrow</button>
          ` : `
            <button class="btn btn-danger" data-q="1" type="button">Forgot</button>
            <button class="btn" data-q="2" type="button">A bit hard</button>
            <button class="btn btn-primary" data-q="3" type="button">Good</button>
            <button class="btn btn-secondary" data-q="4" type="button">Easy</button>
          `}
        </div>
      ` : `
        <div class="card" style="text-align:center;padding:36px;">
          <h2>All caught up for now!</h2>
          <p class="view-sub" style="margin:8px auto 16px;">Every card in this category is scheduled for later.</p>
          <button class="btn btn-primary" id="srsResetFilter" type="button">Review Again</button>
        </div>
      `}
    `;

    root.querySelectorAll("#srsTabs .tab-btn").forEach((b) => {
      b.onclick = () => { filterType = b.dataset.t; flipped = false; activeCardId = null; setBatchDone(0); render(root); };
    });
    const cardEl = root.querySelector("#srsCard");
    if (cardEl) cardEl.onclick = () => { flipped = !flipped; render(root); };
    const revBtn = root.querySelector("#srsRevealBtn");
    if (revBtn) revBtn.onclick = () => { flipped = true; render(root); };
    const postBtn = root.querySelector("#srsPostponeBtn");
    if (postBtn && card) {
      postBtn.onclick = () => { schedule(card.id, 0); flipped = false; activeCardId = null; setBatchDone(getBatchDone() + 1); window.SSC_NAV.updateBadges(); render(root); };
    }
    root.querySelectorAll("[data-q]").forEach((btn) => {
      btn.onclick = () => { schedule(card.id, Number(btn.dataset.q)); flipped = false; activeCardId = null; setBatchDone(getBatchDone() + 1); window.SSC_NAV.updateBadges(); render(root); };
    });
    const more = root.querySelector("#srsMoreBtn");
    if (more) more.onclick = () => { setBatchDone(0); render(root); };
    const home = root.querySelector("#srsHomeBtn");
    if (home) home.onclick = () => window.SSC_NAV.go("dashboard");
    const rst = root.querySelector("#srsResetFilter");
    if (rst) {
      rst.onclick = () => {
        const s = window.SSC_STORE.get();
        filtered.forEach((c) => { delete s.srs[c.id]; });
        window.SSC_STORE.save();
        flipped = false; setBatchDone(0); render(root);
      };
    }
  }

  return { render, buildDeck, dueCount, speakText };
})();
