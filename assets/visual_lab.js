/* ==========================================================================
   SSC CGL 2027 AIR-1 Studio — Interactive Visual Labs & Speed Math Trainer
   Pure Inline SVG · Offline-Ready · Light & Dark Token Aware · Zero eval()
   ========================================================================== */
window.SSC_VISUAL_LAB = (function () {
  "use strict";

  let activeLabId = "ALL";
  let mathState = {
    mode: "mixed",
    running: false,
    score: 0,
    streak: 0,
    wrong: 0,
    timeLeft: 60,
    timerId: null,
    cur: null,
    feedback: ""
  };

  function svgBox(w, h, inner, label) {
    return `<svg viewBox="0 0 ${w} ${h}" class="viz-svg" role="img" aria-label="${label}">${inner}</svg>`;
  }

  const RENDERERS = {
    pct_fraction: (el) => {
      let a = 20, b = -20;
      const draw = () => {
        const afterA = 100 * (1 + a / 100);
        const afterB = afterA * (1 + b / 100);
        const net = afterB - 100;
        const maxVal = Math.max(120, afterA, afterB);
        const barW = (v) => Math.max(4, (v / maxVal) * 340);
        el.innerHTML = `<div class="viz-canvas">${svgBox(500, 165, `
          <text x="16" y="28" font-size="12" fill="var(--text-muted)">Base (100)</text>
          <rect x="130" y="14" width="${barW(100)}" height="22" rx="4" fill="var(--surface-high)" stroke="var(--border)"/>
          <text x="${138 + barW(100)}" y="29" font-size="12" font-weight="700" fill="var(--text)">100.0</text>
          <text x="16" y="68" font-size="12" fill="var(--text-muted)">After ${a >= 0 ? "+" : ""}${a}%</text>
          <rect x="130" y="54" width="${barW(afterA)}" height="22" rx="4" fill="var(--primary)" opacity="0.82"/>
          <text x="${138 + barW(afterA)}" y="69" font-size="12" font-weight="700" fill="var(--primary)">${afterA.toFixed(1)}</text>
          <text x="16" y="108" font-size="12" fill="var(--text-muted)">After ${b >= 0 ? "+" : ""}${b}%</text>
          <rect x="130" y="94" width="${barW(afterB)}" height="22" rx="4" fill="${net >= 0 ? "var(--success)" : "var(--secondary)"}"/>
          <text x="${138 + barW(afterB)}" y="109" font-size="12" font-weight="700" fill="${net >= 0 ? "var(--success)" : "var(--secondary)"}">${afterB.toFixed(1)}</text>
          <text x="16" y="148" font-size="12.5" font-weight="700" fill="var(--text)">Net Change: ${net >= 0 ? "+" : ""}${net.toFixed(2)}%   |   Formula: a + b + (a×b)/100 = ${a} + (${b}) + (${((a * b) / 100).toFixed(2)})</text>
        `, "Percentage Successive Change Bar")}</div>
        <div class="viz-controls">
          <label>Step 1: <b>${a >= 0 ? "+" : ""}${a}%</b> <input type="range" min="-50" max="60" value="${a}" data-k="a"></label>
          <label>Step 2: <b>${b >= 0 ? "+" : ""}${b}%</b> <input type="range" min="-50" max="60" value="${b}" data-k="b"></label>
        </div>`;
        el.querySelector("[data-k='a']").oninput = (e) => { a = Number(e.target.value); draw(); };
        el.querySelector("[data-k='b']").oninput = (e) => { b = Number(e.target.value); draw(); };
      };
      draw();
    },

    tsd_trains: (el) => {
      let s1 = 54, s2 = 36, l1 = 150, l2 = 250, opp = true;
      const draw = () => {
        const relKmh = opp ? s1 + s2 : Math.max(5, Math.abs(s1 - s2));
        const relMs = relKmh * (5 / 18);
        const dist = l1 + l2;
        const time = dist / relMs;
        el.innerHTML = `<div class="viz-canvas">${svgBox(500, 155, `
          <rect x="20" y="34" width="460" height="4" fill="var(--border)"/>
          <rect x="20" y="88" width="460" height="4" fill="var(--border)"/>
          <rect x="70" y="16" width="120" height="22" rx="5" fill="var(--primary)"/>
          <text x="130" y="31" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">T1: ${l1}m · ${s1} km/h →</text>
          <rect x="${opp ? 280 : 210}" y="70" width="150" height="22" rx="5" fill="var(--secondary)"/>
          <text x="${opp ? 355 : 285}" y="85" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">${opp ? "← " : ""}T2: ${l2}m · ${s2} km/h${opp ? "" : " →"}</text>
          <text x="20" y="122" font-size="12" font-weight="600" fill="var(--text)">Total Distance = ${l1} + ${l2} = ${dist} m  |  Relative Speed = ${relKmh} km/h (${relMs.toFixed(2)} m/s)</text>
          <text x="20" y="142" font-size="13" font-weight="700" fill="var(--primary)">Crossing Time = ${time.toFixed(2)} seconds (${opp ? "Opposite: S₁ + S₂" : "Same: |S₁ − S₂|"})</text>
        `, "Relative Motion Train Crossing")}</div>
        <div class="viz-controls">
          <label>T1: <b>${s1} km/h</b> <input type="range" min="18" max="126" step="9" value="${s1}" data-k="s1"></label>
          <label>T2: <b>${s2} km/h</b> <input type="range" min="18" max="108" step="9" value="${s2}" data-k="s2"></label>
          <button class="btn btn-sm ${opp ? "btn-primary" : ""}" data-k="dir" type="button">${opp ? "Opposite Direction" : "Same Direction"}</button>
        </div>`;
        el.querySelector("[data-k='s1']").oninput = (e) => { s1 = Number(e.target.value); draw(); };
        el.querySelector("[data-k='s2']").oninput = (e) => { s2 = Number(e.target.value); draw(); };
        el.querySelector("[data-k='dir']").onclick = () => { opp = !opp; draw(); };
      };
      draw();
    },

    ci_si_compare: (el) => {
      let rate = 10, years = 4, P = 10000;
      const draw = () => {
        const si = [], ci = [];
        for (let y = 1; y <= years; y++) {
          si.push(P * (rate / 100) * y);
          ci.push(P * (Math.pow(1 + rate / 100, y) - 1));
        }
        const maxI = Math.max(100, ci[ci.length - 1]);
        const bw = 22, gap = 64;
        let bars = "";
        for (let y = 0; y < years; y++) {
          const x = 55 + y * gap;
          const hSi = (si[y] / maxI) * 105;
          const hCi = (ci[y] / maxI) * 105;
          bars += `<rect x="${x}" y="${130 - hSi}" width="${bw}" height="${hSi}" rx="3" fill="var(--outline)"/>
                   <rect x="${x + bw + 3}" y="${130 - hCi}" width="${bw}" height="${hCi}" rx="3" fill="var(--primary)"/>
                   <text x="${x + bw}" y="146" text-anchor="middle" font-size="11" fill="var(--text-muted)">Y${y + 1}</text>`;
        }
        const diff = ci[ci.length - 1] - si[si.length - 1];
        el.innerHTML = `<div class="viz-canvas">${svgBox(500, 175, `
          <line x1="40" y1="130" x2="470" y2="130" stroke="var(--border)" stroke-width="1.2"/>
          ${bars}
          <text x="55" y="166" font-size="12" font-weight="700" fill="var(--text)">Y${years}: SI = ₹${Math.round(si[years - 1]).toLocaleString()} · CI = ₹${Math.round(ci[years - 1]).toLocaleString()} · Gap (CI−SI) = <tspan fill="var(--secondary)">₹${Math.round(diff).toLocaleString()}</tspan></text>
        `, "Compound vs Simple Interest Chart")}</div>
        <div class="viz-controls">
          <label>Rate: <b>${rate}%</b> <input type="range" min="4" max="25" value="${rate}" data-k="r"></label>
          <label>Years: <b>${years}</b> <input type="range" min="2" max="6" value="${years}" data-k="y"></label>
        </div>`;
        el.querySelector("[data-k='r']").oninput = (e) => { rate = Number(e.target.value); draw(); };
        el.querySelector("[data-k='y']").oninput = (e) => { years = Number(e.target.value); draw(); };
      };
      draw();
    },

    alligation_mix: (el) => {
      let c = 20, d = 50, m = 32;
      const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
      const draw = () => {
        m = Math.max(c + 1, Math.min(d - 1, m));
        const rC = d - m, rD = m - c;
        const g = gcd(rC, rD);
        el.innerHTML = `<div class="viz-canvas">${svgBox(500, 155, `
          <rect x="40" y="20" width="90" height="36" rx="8" fill="var(--primary-tint)" stroke="var(--primary)"/>
          <text x="85" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="var(--primary)">Cheap: ₹${c}</text>
          <rect x="370" y="20" width="90" height="36" rx="8" fill="var(--secondary-tint)" stroke="var(--secondary)"/>
          <text x="415" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="var(--secondary)">Dear: ₹${d}</text>
          <line x1="130" y1="45" x2="215" y2="75" stroke="var(--border)" stroke-width="1.6"/>
          <line x1="370" y1="45" x2="285" y2="75" stroke="var(--border)" stroke-width="1.6"/>
          <circle cx="250" cy="78" r="26" fill="var(--surface-lowest)" stroke="var(--primary)" stroke-width="2"/>
          <text x="250" y="82" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">₹${m}</text>
          <line x1="215" y1="88" x2="130" y2="115" stroke="var(--border)" stroke-width="1.6"/>
          <line x1="285" y1="88" x2="370" y2="115" stroke="var(--border)" stroke-width="1.6"/>
          <text x="85" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="var(--primary)">${rC} parts</text>
          <text x="415" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="var(--secondary)">${rD} parts</text>
          <text x="250" y="144" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">Simplified Ratio (Cheap : Dear) = ${rC / g} : ${rD / g}</text>
        `, "Mixture Alligation Cross Diagram")}</div>
        <div class="viz-controls">
          <label>Cheap: <b>₹${c}</b> <input type="range" min="10" max="40" value="${c}" data-k="c"></label>
          <label>Mean: <b>₹${m}</b> <input type="range" min="${c + 1}" max="${d - 1}" value="${m}" data-k="m"></label>
          <label>Dear: <b>₹${d}</b> <input type="range" min="45" max="90" value="${d}" data-k="d"></label>
        </div>`;
        el.querySelector("[data-k='c']").oninput = (e) => { c = Number(e.target.value); if (m <= c) m = c + 1; draw(); };
        el.querySelector("[data-k='m']").oninput = (e) => { m = Number(e.target.value); draw(); };
        el.querySelector("[data-k='d']").oninput = (e) => { d = Number(e.target.value); if (m >= d) m = d - 1; draw(); };
      };
      draw();
    },

    clock_angle: (el) => {
      let h = 3, m = 15;
      const draw = () => {
        const minAng = m * 6;
        const hrAng = (h % 12) * 30 + m * 0.5;
        let diff = Math.abs(hrAng - minAng);
        const acute = diff > 180 ? 360 - diff : diff;
        const reflex = 360 - acute;
        const rad = (deg) => ((deg - 90) * Math.PI) / 180;
        const hx = 110 + 44 * Math.cos(rad(hrAng)), hy = 95 + 44 * Math.sin(rad(hrAng));
        const mx = 110 + 62 * Math.cos(rad(minAng)), my = 95 + 62 * Math.sin(rad(minAng));
        let ticks = "";
        for (let i = 0; i < 12; i++) {
          const a = rad(i * 30);
          ticks += `<line x1="${110 + 68 * Math.cos(a)}" y1="${95 + 68 * Math.sin(a)}" x2="${110 + 75 * Math.cos(a)}" y2="${95 + 75 * Math.sin(a)}" stroke="var(--text-muted)" stroke-width="2"/>`;
        }
        el.innerHTML = `<div class="viz-canvas">${svgBox(500, 190, `
          <circle cx="110" cy="95" r="78" fill="var(--surface-lowest)" stroke="var(--primary)" stroke-width="3"/>
          ${ticks}
          <line x1="110" y1="95" x2="${hx}" y2="${hy}" stroke="var(--primary)" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="110" y1="95" x2="${mx}" y2="${my}" stroke="var(--secondary)" stroke-width="3" stroke-linecap="round"/>
          <circle cx="110" cy="95" r="4.5" fill="var(--text)"/>
          <text x="225" y="55" font-size="14" font-weight="700" fill="var(--primary)">Time: ${h}:${String(m).padStart(2, "0")}</text>
          <text x="225" y="84" font-size="12.5" fill="var(--text)">Hour hand = ${hrAng.toFixed(1)}° | Minute hand = ${minAng.toFixed(1)}°</text>
          <text x="225" y="114" font-size="14" font-weight="700" fill="var(--secondary)">Acute Angle = ${acute.toFixed(1)}°</text>
          <text x="225" y="138" font-size="12" fill="var(--text-muted)">Reflex Angle = ${reflex.toFixed(1)}°</text>
          <text x="225" y="162" font-size="11.5" fill="var(--text-faint)">Formula: |30H − (11/2)M|</text>
        `, "Clock Hand Angle Visualizer")}</div>
        <div class="viz-controls">
          <label>Hour: <b>${h}</b> <input type="range" min="1" max="12" value="${h}" data-k="h"></label>
          <label>Minute: <b>${String(m).padStart(2, "0")}</b> <input type="range" min="0" max="59" value="${m}" data-k="m"></label>
        </div>`;
        el.querySelector("[data-k='h']").oninput = (e) => { h = Number(e.target.value); draw(); };
        el.querySelector("[data-k='m']").oninput = (e) => { m = Number(e.target.value); draw(); };
      };
      draw();
    },

    mirror_water: (el) => {
      let mode = "mirror", glyph = "F";
      const draw = () => {
        const transform = mode === "mirror" ? "translate(370,0) scale(-1,1)" : "translate(0,150) scale(1,-1)";
        el.innerHTML = `<div class="viz-canvas">${svgBox(500, 155, `
          <rect x="45" y="25" width="120" height="100" rx="8" fill="var(--surface-lowest)" stroke="var(--border)"/>
          <text x="105" y="96" text-anchor="middle" font-family="var(--font-mono)" font-size="68" font-weight="700" fill="var(--primary)">${glyph}</text>
          ${mode === "mirror"
            ? `<line x1="250" y1="15" x2="250" y2="140" stroke="var(--secondary)" stroke-width="3" stroke-dasharray="6,4"/>`
            : `<line x1="30" y1="75" x2="470" y2="75" stroke="var(--secondary)" stroke-width="3" stroke-dasharray="6,4"/>`}
          <rect x="335" y="25" width="120" height="100" rx="8" fill="var(--surface-lowest)" stroke="var(--primary)" stroke-dasharray="4,3"/>
          <g transform="${mode === "mirror" ? "translate(790,0) scale(-1,1)" : "translate(0,150) scale(1,-1)"}">
            <text x="395" y="96" text-anchor="middle" font-family="var(--font-mono)" font-size="68" font-weight="700" fill="var(--secondary)">${glyph}</text>
          </g>
          <text x="250" y="149" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-muted)">${mode === "mirror" ? "Vertical Mirror: Left ↔ Right flip (Order also reverses)" : "Horizontal Water: Top ↔ Bottom flip (Order stays same)"}</text>
        `, "Mirror and Water Image Transformer")}</div>
        <div class="viz-controls">
          <button class="btn btn-sm ${mode === "mirror" ? "btn-primary" : ""}" data-m="mirror" type="button">Mirror Image</button>
          <button class="btn btn-sm ${mode === "water" ? "btn-primary" : ""}" data-m="water" type="button">Water Image</button>
          ${["F", "L", "R", "P", "3", "7"].map((g) => `<button class="btn btn-sm ${glyph === g ? "btn-secondary" : ""}" data-g="${g}" type="button">${g}</button>`).join("")}
        </div>`;
        el.querySelectorAll("[data-m]").forEach((b) => { b.onclick = () => { mode = b.dataset.m; draw(); }; });
        el.querySelectorAll("[data-g]").forEach((b) => { b.onclick = () => { glyph = b.dataset.g; draw(); }; });
      };
      draw();
    },

    venn_syllogism: (el) => {
      let rel = "all";
      const info = {
        all: { cx1: 250, r1: 36, cx2: 250, r2: 66, label: "All A are B", note: "Valid reverse: 'Some B are A'. Invalid: 'All B are A'." },
        some: { cx1: 222, r1: 50, cx2: 278, r2: 50, label: "Some A are B", note: "Valid: 'Some B are A'. Invalid: 'Some A are NOT B'." },
        no: { cx1: 185, r1: 48, cx2: 315, r2: 48, label: "No A is B", note: "Valid: 'No B is A' and 'Some A are not B'." }
      };
      const draw = () => {
        const d = info[rel];
        el.innerHTML = `<div class="viz-canvas">${svgBox(500, 170, `
          <circle cx="${d.cx2}" cy="76" r="${d.r2}" fill="var(--secondary-tint)" stroke="var(--secondary)" stroke-width="2.5"/>
          <circle cx="${d.cx1}" cy="76" r="${d.r1}" fill="var(--primary-tint)" fill-opacity="0.82" stroke="var(--primary)" stroke-width="2.5"/>
          <text x="${d.cx1 - (rel === "all" ? 0 : 12)}" y="80" text-anchor="middle" font-size="14" font-weight="700" fill="var(--primary)">A</text>
          <text x="${d.cx2 + (rel === "all" ? 48 : 12)}" y="80" text-anchor="middle" font-size="14" font-weight="700" fill="var(--secondary)">B</text>
          <text x="250" y="158" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">${d.label} — ${d.note}</text>
        `, "Venn Diagram Syllogism Explorer")}</div>
        <div class="viz-controls">
          <button class="btn btn-sm ${rel === "all" ? "btn-primary" : ""}" data-r="all" type="button">All A are B</button>
          <button class="btn btn-sm ${rel === "some" ? "btn-primary" : ""}" data-r="some" type="button">Some A are B</button>
          <button class="btn btn-sm ${rel === "no" ? "btn-primary" : ""}" data-r="no" type="button">No A is B</button>
        </div>`;
        el.querySelectorAll("[data-r]").forEach((b) => { b.onclick = () => { rel = b.dataset.r; draw(); }; });
      };
      draw();
    },

    seating_circle: (el) => {
      let inward = true;
      const draw = () => {
        const names = ["A", "B", "C", "D", "E", "F"];
        const seats = names.map((n, i) => {
          const ang = ((i * 60 - 90) * Math.PI) / 180;
          const x = 160 + 62 * Math.cos(ang), y = 92 + 62 * Math.sin(ang);
          return `<circle cx="${x}" cy="${y}" r="16" fill="${i === 0 ? "var(--primary)" : "var(--surface-lowest)"}" stroke="var(--primary)" stroke-width="2"/>
                  <text x="${x}" y="${y + 4}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${i === 0 ? "#fff" : "var(--text)"}">${n}</text>`;
        }).join("");
        el.innerHTML = `<div class="viz-canvas">${svgBox(500, 185, `
          <circle cx="160" cy="92" r="46" fill="var(--surface-mid)" stroke="var(--border)" stroke-width="2"/>
          <text x="160" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-muted)">${inward ? "INWARD" : "OUTWARD"}</text>
          ${seats}
          <text x="270" y="64" font-size="13" font-weight="700" fill="var(--primary)">Reference Seat: A (top)</text>
          <text x="270" y="92" font-size="12.5" fill="var(--text)">Immediate LEFT of A: <tspan font-weight="700" fill="var(--secondary)">${inward ? "B (clockwise)" : "F (anti-clockwise)"}</tspan></text>
          <text x="270" y="116" font-size="12.5" fill="var(--text)">Immediate RIGHT of A: <tspan font-weight="700" fill="var(--success)">${inward ? "F (anti-clockwise)" : "B (clockwise)"}</tspan></text>
          <text x="270" y="144" font-size="11.5" fill="var(--text-faint)">Opposite to A is always D regardless of facing.</text>
        `, "Circular Seating Arrangement Lab")}</div>
        <div class="viz-controls">
          <button class="btn btn-sm ${inward ? "btn-primary" : ""}" data-in="1" type="button">Facing Centre (Inward)</button>
          <button class="btn btn-sm ${!inward ? "btn-primary" : ""}" data-in="0" type="button">Facing Away (Outward)</button>
        </div>`;
        el.querySelectorAll("[data-in]").forEach((b) => { b.onclick = () => { inward = b.dataset.in === "1"; draw(); }; });
      };
      draw();
    }
  };

  function mount(el, vizId) {
    if (!el || !RENDERERS[vizId]) return false;
    try {
      RENDERERS[vizId](el);
      return true;
    } catch (err) {
      el.innerHTML = `<div class="trap-box">Visualizer failed safely: ${String(err.message || err)}</div>`;
      return false;
    }
  }

  function renderGallery(root) {
    const cat = window.SSC_VIZ_CATALOG || [];
    const filtered = cat.filter((v) => activeLabId === "ALL" || v.subject === activeLabId);

    root.innerHTML = `
      <div class="view-header">
        <div>
          <h1>Interactive Visual Learning Labs</h1>
          <p class="view-sub">Pure inline-SVG simulators built specifically for SSC CGL Quantitative Aptitude &amp; Reasoning. Every lab runs 100% offline.</p>
        </div>
        <span class="chip chip-primary">${cat.length} live labs</span>
      </div>
      <div class="tab-bar" id="vizFilterTabs">
        ${[["ALL", `All (${cat.length})`], ["QA", "Quant Labs"], ["RE", "Reasoning Labs"]].map(([k, lbl]) => `<button class="tab-btn ${activeLabId === k ? "active" : ""}" data-s="${k}">${lbl}</button>`).join("")}
      </div>
      <div class="grid-2" id="vizGrid">
        ${filtered.map((v) => `
          <div class="card stack">
            <div class="space-between">
              <h3>${v.title}</h3>
              <span class="chip ${v.subject === "QA" ? "chip-primary" : "chip-info"}">${v.subject}</span>
            </div>
            <p style="font-size:12.5px;color:var(--text-muted);margin:0;">${v.summary}</p>
            <div class="viz-slot" data-viz="${v.id}"></div>
            <div class="trap-box"><strong>Try this:</strong> ${v.tryThis}</div>
          </div>
        `).join("")}
      </div>
    `;
    root.querySelectorAll("#vizFilterTabs .tab-btn").forEach((b) => {
      b.onclick = () => { activeLabId = b.dataset.s; renderGallery(root); };
    });
    root.querySelectorAll(".viz-slot").forEach((slot) => mount(slot, slot.dataset.viz));
  }

  // ---- Speed Math Mental Calculation Trainer ----
  function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

  function nextQuestion() {
    const mode = mathState.mode;
    const pick = mode === "mixed" ? ["sq", "mul", "pct", "cube", "add"][rand(0, 4)] : mode;
    if (pick === "sq") {
      const n = rand(11, 35);
      return { text: `${n}² = ?`, ans: n * n, hint: "Memorize 1² to 40²" };
    }
    if (pick === "cube") {
      const n = rand(5, 16);
      return { text: `${n}³ = ?`, ans: n * n * n, hint: "Memorize 1³ to 20³" };
    }
    if (pick === "pct") {
      const pcts = [10, 12.5, 20, 25, 30, 40, 50, 75];
      const p = pcts[rand(0, pcts.length - 1)];
      const base = p === 12.5 ? rand(2, 16) * 8 : rand(2, 25) * 4;
      return { text: `${p}% of ${base} = ?`, ans: +(base * p / 100).toFixed(2), hint: "Convert % to fraction first" };
    }
    if (pick === "mul") {
      const a = rand(12, 29), b = rand(11, 19);
      return { text: `${a} × ${b} = ?`, ans: a * b, hint: `Split: ${a}×10 + ${a}×${b - 10}` };
    }
    const a = rand(45, 199), b = rand(38, 195);
    return { text: `${a} + ${b} = ?`, ans: a + b, hint: "Add tens first, then units" };
  }

  function stopMathTimer() {
    if (mathState.timerId) {
      clearInterval(mathState.timerId);
      mathState.timerId = null;
    }
  }

  function renderSpeedMath(root) {
    const st = window.SSC_STORE.get();
    const best = st.speedMathBest || { score: 0, streak: 0, totalAnswered: 0 };

    root.innerHTML = `
      <div class="view-header">
        <div>
          <h1>Speed Math Mental Calculation Trainer</h1>
          <p class="view-sub">Build lightning-fast SSC CGL calculation reflexes. 60-second sprint across squares, cubes, percentages, and rapid arithmetic.</p>
        </div>
        <div class="row">
          <span class="chip chip-primary">Best Score: ${best.score}</span>
          <span class="chip chip-amber">Best Streak: ${best.streak}</span>
        </div>
      </div>

      <div class="card stack" style="max-width:680px;margin:0 auto;">
        <div class="space-between">
          <div class="row">
            <select class="select" id="smMode" ${mathState.running ? "disabled" : ""}>
              <option value="mixed" ${mathState.mode === "mixed" ? "selected" : ""}>Mixed Sprint</option>
              <option value="sq" ${mathState.mode === "sq" ? "selected" : ""}>Squares (11–35)</option>
              <option value="cube" ${mathState.mode === "cube" ? "selected" : ""}>Cubes (5–16)</option>
              <option value="pct" ${mathState.mode === "pct" ? "selected" : ""}>Percentages</option>
              <option value="mul" ${mathState.mode === "mul" ? "selected" : ""}>Multiplication</option>
              <option value="add" ${mathState.mode === "add" ? "selected" : ""}>Rapid Addition</option>
            </select>
          </div>
          <div class="row">
            <span class="timer-pill ${mathState.timeLeft <= 10 && mathState.running ? "urgent" : ""}" id="smTimer">${mathState.timeLeft}s</span>
            <span class="chip chip-success">Score: ${mathState.score}</span>
            <span class="chip">Streak: ${mathState.streak}</span>
          </div>
        </div>

        ${mathState.running && mathState.cur ? `
          <div class="drill-expr">${mathState.cur.text}</div>
          <form id="smForm" class="row" style="justify-content:center;">
            <input type="number" step="any" class="input tabular" id="smInput" placeholder="Type answer & press Enter" style="width:240px;font-size:18px;text-align:center;" autofocus />
            <button class="btn btn-primary" type="submit">Check</button>
            <button class="btn btn-ghost" id="smStopBtn" type="button">Stop</button>
          </form>
          <div style="text-align:center;font-size:12.5px;color:var(--text-muted);">${mathState.feedback || `Hint: ${mathState.cur.hint}`}</div>
        ` : `
          <div class="drill-expr" style="font-size:1.35rem;color:var(--text-muted);">
            ${mathState.feedback || "Press Start Sprint to begin a 60-second mental calculation drill"}
          </div>
          <div class="row" style="justify-content:center;">
            <button class="btn btn-primary" id="smStartBtn" type="button">Start 60s Sprint</button>
          </div>
        `}
      </div>
    `;

    const modeEl = root.querySelector("#smMode");
    if (modeEl) modeEl.onchange = () => { mathState.mode = modeEl.value; };

    const startBtn = root.querySelector("#smStartBtn");
    if (startBtn) {
      startBtn.onclick = () => {
        stopMathTimer();
        mathState = { ...mathState, running: true, score: 0, streak: 0, wrong: 0, timeLeft: 60, cur: nextQuestion(), feedback: "" };
        mathState.timerId = setInterval(() => {
          mathState.timeLeft -= 1;
          const tEl = document.getElementById("smTimer");
          if (tEl) {
            tEl.textContent = `${mathState.timeLeft}s`;
            tEl.classList.toggle("urgent", mathState.timeLeft <= 10);
          }
          if (mathState.timeLeft <= 0) {
            stopMathTimer();
            mathState.running = false;
            const s = window.SSC_STORE.get();
            if (mathState.score > s.speedMathBest.score) s.speedMathBest.score = mathState.score;
            window.SSC_STORE.touchStreak();
            window.SSC_STORE.save();
            mathState.feedback = `Sprint finished! Score: ${mathState.score} correct · ${mathState.wrong} wrong.`;
            renderSpeedMath(root);
          }
        }, 1000);
        renderSpeedMath(root);
        const inp = root.querySelector("#smInput");
        if (inp) inp.focus();
      };
    }

    const stopBtn = root.querySelector("#smStopBtn");
    if (stopBtn) {
      stopBtn.onclick = () => { stopMathTimer(); mathState.running = false; renderSpeedMath(root); };
    }

    const form = root.querySelector("#smForm");
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const val = parseFloat(root.querySelector("#smInput").value);
        if (Number.isNaN(val)) return;
        const ok = Math.abs(val - mathState.cur.ans) < 0.01;
        const s = window.SSC_STORE.get();
        s.speedMathBest.totalAnswered = (s.speedMathBest.totalAnswered || 0) + 1;
        if (ok) {
          mathState.score += 1;
          mathState.streak += 1;
          if (mathState.streak > s.speedMathBest.streak) s.speedMathBest.streak = mathState.streak;
          if (mathState.score > s.speedMathBest.score) s.speedMathBest.score = mathState.score;
          mathState.feedback = `Correct! (${mathState.cur.text.replace("?", mathState.cur.ans)})`;
        } else {
          mathState.wrong += 1;
          mathState.streak = 0;
          mathState.feedback = `Not quite — correct answer was ${mathState.cur.ans}.`;
        }
        window.SSC_STORE.save();
        mathState.cur = nextQuestion();
        renderSpeedMath(root);
        const inp = root.querySelector("#smInput");
        if (inp) inp.focus();
      };
    }
  }

  return { mount, renderGallery, renderSpeedMath, stopMathTimer };
})();
