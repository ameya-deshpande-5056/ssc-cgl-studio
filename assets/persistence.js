/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — Persistent Student Learning Profile
   localStorage auto-save · Streak tracking · JSON Export/Import
   ========================================================================== */
window.SSC_STORE = (function () {
  "use strict";

  const KEY = "ssc_cgl_2027_studio_v1";

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function defaultState() {
    return {
      profile: { name: "Aspirant", dailyTargetQs: 5, targetYear: 2027 },
      theme: "light",
      prefs: {
        fontSize: "normal",       // normal | lg | xl
        readingWidth: "comfortable", // focused | comfortable | wide
        reducedMotion: false,
        sessionMin: 10,           // 5 | 10 | 15 | 25
        sounds: false,
        showHindi: false,
        pronunciation: true
      },
      currentLessonId: "les-qa-frac",
      lessonTurnState: {},        // lessonId -> { picked, simplerPicked, harderPicked, qt: {} }
      practiceSession: { subj: "QA", mode: "quiz", limit: 5, doneInSet: 0, idx: 0 },
      microUnitsDone: {},         // unitId -> true
      lessonsDone: {},            // lessonId -> true
      streak: { count: 0, lastDate: "" },
      masteredTopics: {},         // topicId -> true
      starredFormulas: {},        // formulaId -> true
      bookmarks: {},              // qid -> true
      attempts: {},               // qid -> { subject, topic, picked, correct, ts }
      srs: {},                    // cardId -> { reps, interval, ease, due }
      mockHistory: [],
      speedMathBest: { score: 0, streak: 0, totalAnswered: 0 },
      destHistory: []
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        profile: Object.assign(defaultState().profile, parsed.profile || {}),
        prefs: Object.assign(defaultState().prefs, parsed.prefs || {}),
        streak: Object.assign(defaultState().streak, parsed.streak || {}),
        speedMathBest: Object.assign(defaultState().speedMathBest, parsed.speedMathBest || {})
      });
    } catch {
      return defaultState();
    }
  }

  let state = load();

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* Storage full or disabled */
    }
  }

  function touchStreak() {
    const today = todayStr();
    if (state.streak.lastDate === today) return;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (state.streak.lastDate === yesterday) {
      state.streak.count += 1;
    } else {
      state.streak.count = 1;
    }
    state.streak.lastDate = today;
    save();
  }

  function recordAttempt(q, pickedIdx) {
    const isCorrect = pickedIdx === q.ans;
    state.attempts[q.id] = {
      subject: q.s,
      topic: q.topic || "",
      picked: pickedIdx,
      correct: isCorrect,
      ts: Date.now()
    };
    touchStreak();
    save();
    return isCorrect;
  }

  function toggleMastered(topicId) {
    if (state.masteredTopics[topicId]) delete state.masteredTopics[topicId];
    else state.masteredTopics[topicId] = true;
    touchStreak();
    save();
  }

  function toggleStarFormula(id) {
    if (state.starredFormulas[id]) delete state.starredFormulas[id];
    else state.starredFormulas[id] = true;
    save();
  }

  function toggleBookmark(qid) {
    if (state.bookmarks[qid]) delete state.bookmarks[qid];
    else state.bookmarks[qid] = true;
    save();
  }

  function getStats() {
    const vals = Object.values(state.attempts);
    const total = vals.length;
    const correct = vals.filter((a) => a.correct).length;
    const acc = total ? Math.round((correct / total) * 100) : 0;
    const bySubj = {};
    ["QA", "RE", "EN", "GA", "CK"].forEach((s) => {
      const sub = vals.filter((a) => a.subject === s);
      const sc = sub.filter((a) => a.correct).length;
      bySubj[s] = { attempted: sub.length, correct: sc, acc: sub.length ? Math.round((sc / sub.length) * 100) : 0 };
    });
    return { total, correct, acc, bySubj, masteredCount: Object.keys(state.masteredTopics).length };
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ssc-cgl-2027-progress-${todayStr()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importJson(fileText) {
    const parsed = JSON.parse(fileText);
    if (typeof parsed !== "object" || !parsed || Array.isArray(parsed)) throw new Error("Invalid backup file");
    const base = defaultState();
    state = Object.assign({}, base, parsed, {
      profile: Object.assign({}, base.profile, parsed.profile && typeof parsed.profile === "object" ? parsed.profile : {}),
      prefs: Object.assign({}, base.prefs, parsed.prefs && typeof parsed.prefs === "object" ? parsed.prefs : {}),
      streak: Object.assign({}, base.streak, parsed.streak && typeof parsed.streak === "object" ? parsed.streak : {}),
      speedMathBest: Object.assign({}, base.speedMathBest, parsed.speedMathBest && typeof parsed.speedMathBest === "object" ? parsed.speedMathBest : {}),
      practiceSession: Object.assign({}, base.practiceSession, parsed.practiceSession && typeof parsed.practiceSession === "object" ? parsed.practiceSession : {}),
      lessonTurnState: parsed.lessonTurnState && typeof parsed.lessonTurnState === "object" ? parsed.lessonTurnState : {}
    });
    save();
    return state;
  }

  function resetAll() {
    state = defaultState();
    save();
    return state;
  }

  return {
    get: () => state,
    save,
    touchStreak,
    recordAttempt,
    toggleMastered,
    toggleStarFormula,
    toggleBookmark,
    getStats,
    exportJson,
    importJson,
    resetAll,
    todayStr
  };
})();
