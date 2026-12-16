(function () {
  "use strict";
  const C = window.CURRICULUM;
  const DEEP = window.DEEP || {};
  const E = window.ENGINE;
  const $ = (sel, el = document) => el.querySelector(sel);
  const app = $("#app");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const inline = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  const trackById = (id) => C.tracks.find((t) => t.id === id);
  const mod = (id) => {
    const base = C.modules[id], d = DEEP[id] || {};
    return Object.assign({}, base, d, { quiz: base.quiz.concat(d.quiz2 || []) });
  };

  /* ---------- State ---------- */
  const KEY = "ai-data-everything:v1";
  const blank = () => ({ done: {}, quiz: {}, sql: {}, fit: {}, ex: {}, mis: {}, track: null });
  let S = blank();
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* ใช้ค่าเริ่มต้น */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* พื้นที่เต็มหรือโหมดส่วนตัว */ } };
  const trackProgress = (t) => {
    const n = t.modules.filter((m) => S.done[m]).length;
    return { n, total: t.modules.length, pct: Math.round((n / t.modules.length) * 100) };
  };

  /* ---------- Icons ---------- */
  const ICON = {
    da: (c) => `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="22" width="6" height="12" rx="1.5" fill="${c}" opacity=".35"/><rect x="17" y="16" width="6" height="18" rx="1.5" fill="${c}" opacity=".6"/><rect x="28" y="9" width="6" height="25" rx="1.5" fill="${c}"/><path d="M5 17 L20 10 L35 4" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    ds: (c) => `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 33 C 14 30, 22 20, 35 7" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="3 3"/><circle cx="8" cy="29" r="2.5" fill="${c}" opacity=".45"/><circle cx="13" cy="31" r="2.5" fill="${c}" opacity=".45"/><circle cx="17" cy="24" r="2.5" fill="${c}" opacity=".7"/><circle cx="23" cy="22" r="2.5" fill="${c}" opacity=".7"/><circle cx="26" cy="15" r="2.5" fill="${c}"/><circle cx="32" cy="12" r="2.5" fill="${c}"/><circle cx="35" cy="7" r="3.5" fill="none" stroke="${c}" stroke-width="2"/></svg>`,
    de: (c) => `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="7" cy="8" r="3" fill="${c}" opacity=".5"/><circle cx="7" cy="20" r="3" fill="${c}" opacity=".5"/><circle cx="7" cy="32" r="3" fill="${c}" opacity=".5"/><path d="M10 8 C 18 8, 18 20, 25 20 M10 20 H25 M10 32 C 18 32, 18 20, 25 20" stroke="${c}" stroke-width="2" fill="none"/><ellipse cx="31" cy="14" rx="5" ry="2.2" fill="${c}"/><path d="M26 14 V26 C26 27.5 28.2 28.5 31 28.5 C33.8 28.5 36 27.5 36 26 V14" fill="${c}" opacity=".75"/></svg>`
  };

  /* ---------- Shared bits ---------- */
  const toast = (msg) => {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 1800);
  };
  const copy = async (text, msg = "คัดลอก Prompt แล้ว") => {
    try { await navigator.clipboard.writeText(text); toast(msg); }
    catch (e) {
      const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast(msg); } catch (e2) { toast("คัดลอกไม่สำเร็จ ลองเลือกข้อความเอง"); }
      ta.remove();
    }
  };
  const PROMPTS = [];
  const promptCard = (title, text) => {
    const i = PROMPTS.push(text) - 1;
    return `<div class="prompt"><div class="ph"><b>${esc(title)}</b><div class="btn-row">
      <button class="btn btn-sm" data-copy="${i}">คัดลอก</button>
      <a class="btn btn-sm" target="_blank" rel="noopener" href="https://claude.ai/new?q=${encodeURIComponent(text)}">เปิดใน Claude</a>
      <a class="btn btn-sm" target="_blank" rel="noopener" href="https://chatgpt.com/?q=${encodeURIComponent(text)}">เปิดใน ChatGPT</a>
    </div></div><pre>${esc(text)}</pre></div>`;
  };
  const csvButtons = () => `<div class="btn-row">${Object.keys(window.DATASET.tables).map((n) => `<button class="btn btn-sm" data-csv="${n}">${n}.csv</button>`).join("")}</div>`;
  const downloadCSV = (n) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + window.DATASET.toCSV(n)], { type: "text/csv;charset=utf-8" }));
    a.download = `${n}.csv`; a.click();
  };

  /* ---------- Lesson blocks ---------- */
  function blocks(list) {
    return list.map((b) => {
      if (typeof b === "string") return `<p>${inline(b)}</p>`;
      if (b.h) return `<h4>${inline(b.h)}</h4>`;
      if (b.code) return `<pre class="codeblock" data-lang="${esc(b.lang || "")}"><code>${esc(b.code)}</code></pre>`;
      if (b.list) return `<ul>${b.list.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>`;
      if (b.steps) return `<ol>${b.steps.map((x) => `<li>${inline(x)}</li>`).join("")}</ol>`;
      if (b.note) return `<div class="note">${inline(b.note)}</div>`;
      if (b.table) { const [h, ...rows] = b.table; return `<div class="tbl"><table><thead><tr>${h.map((x) => `<th>${inline(x)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((x) => `<td>${inline(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; }
      return "";
    }).join("");
  }

  /* ---------- ที่มา และวิดีโอ (ข้อมูลอยู่ใน sources.js) ---------- */
  const ext = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;
  function sourcesBlock(mid) {
    const own = ((window.SOURCES || {})[mid] || {}).src || [];
    const news = ((window.UPDATES || {}).items || []).filter((x) => x.m === mid && !own.some((o) => o.u === x.u)).map((x) => ({ t: x.t, u: x.u, d: x.d }));
    const rows = own.concat(news);
    if (!rows.length) return "";
    return `<section class="block" id="sources"><h3>ที่มาและเอกสารอ้างอิง</h3><div class="tbl"><table><tbody>${rows.map((r) => `<tr><td>${ext(r.u, r.t)}</td><td class="small muted">${esc(r.d)}</td></tr>`).join("")}</tbody></table></div></section>`;
  }
  function videosBlock(mid) {
    const v = ((window.SOURCES || {})[mid] || {}).vid || [];
    if (!v.length) return "";
    return `<section class="block" id="videos"><h3>วิดีโอสำหรับฝึกทำตาม</h3><div class="tbl"><table><tbody>${v.map((x) => `<tr><td>${ext(x.u, x.t)}<div class="small muted">${esc([x.ch, x.lang, x.len].filter(Boolean).join(" · "))}</div></td><td class="small">${inline(x.d)}</td></tr>`).join("")}</tbody></table></div><p class="small muted" style="margin-top:12px">วิดีโอเปิดใน YouTube เป็นผลงานของแต่ละช่อง หน้าจอหรือคำสั่งในวิดีโออาจเก่ากว่ารุ่นที่สอนในบทนี้ ถ้าไม่ตรงกันให้ยึดบทเรียนและเอกสารทางการ</p></section>`;
  }

  /* ---------- Exercises ---------- */
  const EX = {};
  function exerciseCard(mid, ex, i) {
    const id = `${mid}-${i}`; EX[id] = ex;
    const passed = S.ex[id];
    const kindLabel = { sql: "SQL", py: "Python", num: "ตอบเป็นตัวเลข", cmd: "คำสั่ง" }[ex.kind];
    const head = `<div class="ex-head"><div><span class="chip">${kindLabel}</span> <b>${i + 1}. ${esc(ex.t)}</b></div><span class="status ${passed ? "ok" : "muted"}" id="st-${id}">${passed ? "ผ่านแล้ว" : ex.free ? "ฝึกอิสระ" : ""}</span></div><p class="ex-q">${inline(ex.q)}</p>`;
    if (ex.kind === "num" || ex.kind === "cmd") {
      return `<div class="ex" id="ex-${id}">${head}<div class="ex-inline"><input class="ex-input" id="in-${id}" ${ex.kind === "num" ? 'inputmode="decimal"' : 'spellcheck="false"'} aria-label="คำตอบ" placeholder="${ex.kind === "num" ? "พิมพ์ตัวเลข" : "พิมพ์คำสั่ง"}"><button class="btn btn-primary" data-ex-check="${id}">ตรวจคำตอบ</button>${ex.hint ? `<button class="btn" data-ex-hint="${id}">คำใบ้</button>` : ""}</div><div class="ex-msg" id="msg-${id}"></div></div>`;
    }
    const rows = Math.min(14, Math.max(6, (ex.starter || "").split("\n").length + 2));
    return `<div class="ex" id="ex-${id}">${head}
      <textarea class="editor" id="ed-${id}" rows="${rows}" spellcheck="false" aria-label="โค้ดของคุณ">${esc(ex.starter || "")}</textarea>
      <div class="pg-bar"><button class="btn btn-primary" data-ex-run="${id}">รัน</button>${ex.free ? "" : `<button class="btn" data-ex-check="${id}">ตรวจคำตอบ</button>`}${ex.hint ? `<button class="btn" data-ex-hint="${id}">คำใบ้</button>` : ""}${ex.sol ? `<button class="btn" data-ex-sol="${id}">ดูเฉลย</button>` : ""}<button class="btn" data-ex-ai="${id}">ถาม AI</button></div>
      <div class="ex-msg" id="msg-${id}"></div>
      <div class="result ex-out" id="out-${id}"><div class="empty">${ex.kind === "py" && !E.isPyReady() ? "ครั้งแรกจะโหลด Python ราว 10–20 วินาที" : "ผลลัพธ์จะแสดงที่นี่"}</div></div></div>`;
  }
  const renderTable = (res) => {
    if (!res || !res.length) return `<div class="empty">Query รันสำเร็จ แต่ไม่มีแถวผลลัพธ์</div>`;
    const r = res[res.length - 1];
    const body = r.values.slice(0, 300).map((row) => `<tr>${row.map((v) => `<td class="${typeof v === "number" ? "num" : ""}">${v === null ? '<span class="muted">NULL</span>' : esc(typeof v === "number" && !Number.isInteger(v) ? v.toFixed(2) : v)}</td>`).join("")}</tr>`).join("");
    return `<table><thead><tr>${r.columns.map((c, i) => `<th class="${r.values.length && typeof r.values[0][i] === "number" ? "num" : ""}">${esc(c)}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table>${r.values.length > 300 ? `<div class="muted small" style="padding:8px 12px">แสดง 300 จาก ${r.values.length} แถว</div>` : ""}`;
  };
  const pyOut = (r) => `${r.img ? `<img class="plot" alt="กราฟจากโค้ดของคุณ" src="data:image/png;base64,${r.img}">` : ""}<pre class="console">${esc([r.out, r.error].filter(Boolean).join("\n") || "(ไม่มีผลลัพธ์ ลองใช้ print())")}</pre>`;
  const setMsg = (id, cls, text) => { const m = $("#msg-" + id); if (m) { m.className = "ex-msg " + cls; m.innerHTML = text; } };
  const pass = (id) => {
    if (!S.ex[id]) { S.ex[id] = true; save(); }
    const st = $("#st-" + id); if (st) { st.className = "status ok"; st.textContent = "ผ่านแล้ว"; }
  };

  async function exRun(id) {
    const ex = EX[id], code = $("#ed-" + id).value, out = $("#out-" + id);
    setMsg(id, "muted", ex.kind === "py" && !E.isPyReady() ? "กำลังโหลด Python" : "กำลังรัน");
    try {
      if (ex.kind === "sql") {
        const r = await E.runSQL(code);
        out.innerHTML = r.error ? `<pre class="console">${esc(r.error)}</pre>` : renderTable(r.res);
        setMsg(id, r.error ? "bad" : "muted", r.error ? "SQL มีข้อผิดพลาด อ่านข้อความด้านล่าง" : `${r.res.length ? r.res[r.res.length - 1].values.length : 0} แถว`);
      } else {
        const r = await E.runPy(code, ex.pkgs, ex.setup);
        out.innerHTML = pyOut(r);
        setMsg(id, r.error ? "bad" : "muted", r.error ? "มีข้อผิดพลาด อ่านบรรทัดสุดท้ายของข้อความ" : "รันสำเร็จ");
      }
    } catch (e) { setMsg(id, "bad", "โหลดเครื่องรันไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่"); }
  }
  async function exCheck(id) {
    const ex = EX[id];
    setMsg(id, "muted", "กำลังตรวจ");
    try {
      if (ex.kind === "num") {
        const raw = $("#in-" + id).value.replace(/,/g, "").trim();
        const v = parseFloat(raw);
        const want = ex.sql ? await E.scalarSQL(ex.sql) : ex.val;
        const tol = ex.tol != null ? ex.tol : 0.01;
        if (isNaN(v)) return setMsg(id, "bad", "พิมพ์เป็นตัวเลข เช่น 1234.5");
        if (Math.abs(v - want) <= tol * Math.max(1, Math.abs(want))) { pass(id); setMsg(id, "ok", `ถูกต้อง คำตอบคือ ${Number(want).toLocaleString("th-TH", { maximumFractionDigits: 2 })}`); }
        else setMsg(id, "bad", "ยังไม่ตรง ตรวจเงื่อนไขในโจทย์อีกครั้ง เช่น นับเฉพาะออเดอร์สำเร็จหรือไม่");
        return;
      }
      if (ex.kind === "cmd") {
        const v = $("#in-" + id).value.trim().replace(/\s+/g, " ");
        if (ex.accept.some((p) => new RegExp(p).test(v))) { pass(id); setMsg(id, "ok", `ถูกต้อง ${ex.sol ? "ตัวอย่างคำตอบ: <code>" + esc(ex.sol) + "</code>" : ""}`); }
        else setMsg(id, "bad", "ยังไม่ใช่ ลองดูคำใบ้ หรือทดลองในเทอร์มินัลจริง");
        return;
      }
      const code = $("#ed-" + id).value, out = $("#out-" + id);
      if (ex.kind === "sql") {
        const r = await E.checkSQL(code, ex);
        if (r.error) { out.innerHTML = `<pre class="console">${esc(r.error)}</pre>`; return setMsg(id, "bad", "SQL มีข้อผิดพลาด"); }
        out.innerHTML = renderTable(r.res);
        if (r.ok) { pass(id); setMsg(id, "ok", "ถูกต้อง ผลตรงกับเฉลย"); }
        else setMsg(id, "bad", r.note ? esc(r.note) : "ผลยังไม่ตรงกับเฉลย ตรวจเงื่อนไข จำนวนแถว ลำดับคอลัมน์ และการเรียงลำดับ");
      } else {
        const r = await E.checkPy(code, ex);
        out.innerHTML = pyOut({ out: r.out, error: r.error, img: r.img });
        if (r.status === "ok") { pass(id); setMsg(id, "ok", "ถูกต้อง ค่าใน answer ตรงกับเฉลย"); }
        else if (r.status === "noanswer") setMsg(id, "bad", "โค้ดยังไม่ได้สร้างตัวแปร <code>answer</code> ใส่ผลลัพธ์สุดท้ายไว้ในตัวแปรนี้");
        else if (r.status === "error") setMsg(id, "bad", "โค้ดมีข้อผิดพลาด อ่านบรรทัดสุดท้ายของข้อความ");
        else setMsg(id, "bad", "ค่าใน <code>answer</code> ยังไม่ตรงกับเฉลย ลอง print ออกมาดูแล้วเทียบกับโจทย์");
      }
    } catch (e) { setMsg(id, "bad", "โหลดเครื่องรันไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่"); }
  }
  function exAI(id) {
    const ex = EX[id];
    const T = window.DATASET.tables;
    const schema = Object.keys(T).map((k) => `${k}(${T[k].cols.join(", ")})`).join("\n");
    copy(`ผมกำลังทำแบบฝึก ${ex.kind === "sql" ? "SQL (SQLite)" : "Python"} ข้อนี้\nโจทย์: ${ex.q}\n\nตารางที่มี:\n${schema}\n\nโค้ดของผมตอนนี้:\n${$("#ed-" + id) ? $("#ed-" + id).value : ""}\n\nอย่าเฉลย ช่วยบอกว่าผมคิดถูกทางไหม ถ้าผิดให้ชี้ว่าผิดที่ส่วนไหน และใบ้ขั้นต่อไปเพียงขั้นเดียว`, "คัดลอกคำถามสำหรับ AI แล้ว");
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy],[data-csv],[data-ex-run],[data-ex-check],[data-ex-hint],[data-ex-sol],[data-ex-ai],[data-mis]");
    if (!b) return;
    if (b.dataset.copy) copy(PROMPTS[+b.dataset.copy]);
    else if (b.dataset.csv) downloadCSV(b.dataset.csv);
    else if (b.dataset.exRun) exRun(b.dataset.exRun);
    else if (b.dataset.exCheck) exCheck(b.dataset.exCheck);
    else if (b.dataset.exHint) setMsg(b.dataset.exHint, "muted", "คำใบ้: " + inline(EX[b.dataset.exHint].hint));
    else if (b.dataset.exSol) { const ex = EX[b.dataset.exSol]; const ed = $("#ed-" + b.dataset.exSol); if (ed) { ed.value = ex.sol; setMsg(b.dataset.exSol, "muted", "ใส่เฉลยในช่องโค้ดแล้ว อ่านให้เข้าใจทุกบรรทัด แล้วลองเขียนใหม่เองโดยไม่ดู"); } }
    else if (b.dataset.exAi) exAI(b.dataset.exAi);
    else if (b.dataset.mis) { const [m, i] = b.dataset.mis.split(":"); S.mis[m] = S.mis[m] || {}; S.mis[m][i] = !S.mis[m][i]; save(); b.classList.toggle("done", !!S.mis[m][i]); b.setAttribute("aria-checked", !!S.mis[m][i]); }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && e.target.classList.contains("editor") && e.target.id.startsWith("ed-")) { e.preventDefault(); exRun(e.target.id.slice(3)); }
    if (e.key === "Enter" && e.target.classList.contains("ex-input")) { e.preventDefault(); exCheck(e.target.id.slice(3)); }
  });

  /* ---------- Views ---------- */
  function viewHome() {
    const cards = C.tracks.map((t) => {
      const p = trackProgress(t);
      return `<div class="card track-card">
        <div class="top">${ICON[t.id](t.color)}<div><h3>${t.name}</h3><div class="th">${t.th}</div></div></div>
        <p>${esc(t.pitch)}</p>
        <div class="chips">${t.tools.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>
        <div><div class="meta"><span>${t.modules.length} โมดูล · ${t.months}</span><span class="num">${p.n}/${p.total}</span></div>
        <div class="bar"><i style="width:${p.pct}%;background:${t.color}"></i></div></div>
        <a class="btn ${S.track === t.id ? "btn-primary" : ""}" href="#/track/${t.id}">${p.n ? "เรียนต่อ" : "เริ่มสายนี้"}</a>
      </div>`;
    }).join("");
    const exCount = Object.values(DEEP).reduce((a, d) => a + ((d.lab && d.lab.exercises) || []).length, 0);
    const rows = [["งานแต่ละวัน", "daily"], ["เครื่องมือหลัก", "tools"], ["ระยะเวลาเรียนโดยประมาณ", "months"]];
    const compare = rows.map(([k, f]) => `<tr><td>${k}</td>${C.tracks.map((t) => `<td>${esc(Array.isArray(t[f]) ? t[f].join(", ") : t[f])}</td>`).join("")}</tr>`).join("");
    return `
      <section class="hero">
        <div>
          <h1>เข้าสู่สายงาน Data<br>โดยมี AI เป็นติวเตอร์</h1>
          <p class="lead">เส้นทางเรียน Data Analytics, Data Science และ Data Engineering ตั้งแต่ศูนย์จนมี Portfolio เนื้อหาอัปเดตถึงเครื่องมือรุ่นปี 2026 และมีแบบฝึก ${exCount} ข้อที่รันและตรวจคำตอบได้ในเบราว์เซอร์</p>
          <div class="btn-row"><a class="btn btn-primary" href="#/fit">หาสายที่ใช่ใน 2 นาที</a><a class="btn" href="#/updates">อะไรเปลี่ยนในปี 2026</a></div>
        </div>
        <div class="loop">
          <div class="step"><span class="n">1 เรียน</span><b>อ่านบทเรียนพร้อมตัวอย่าง</b><span>อธิบายแบบคนทำงานจริง มีโค้ดให้ลองทุกหัวข้อ</span></div>
          <div class="step"><span class="n">2 ลงมือ</span><b>ทำแบบฝึกที่ตรวจอัตโนมัติ</b><span>SQL และ Python รันในเบราว์เซอร์ ไม่ต้องติดตั้ง</span></div>
          <div class="step"><span class="n">3 ถาม AI</span><b>ติดตรงไหนให้ AI ใบ้</b><span>Prompt ที่สั่งให้ใบ้ทีละขั้น ไม่เฉลยทันที</span></div>
          <div class="step"><span class="n">4 สร้าง</span><b>ทำโปรเจกต์ใส่ Portfolio</b><span>ทุกโมดูลจบด้วยงานที่เอาไปโชว์ได้</span></div>
        </div>
      </section>
      <section class="section"><h2>เลือกเส้นทาง</h2><div class="grid-3">${cards}</div></section>
      <section class="section"><h2>สามสายต่างกันอย่างไร</h2>
        <div class="card" style="padding:0;overflow-x:auto"><table class="compare"><thead><tr><th></th>${C.tracks.map((t) => `<th><span class="dot" style="background:${t.color}"></span> ${t.name}</th>`).join("")}</tr></thead><tbody>${compare}</tbody></table></div>
        <p class="muted small" style="margin-top:12px">ทั้งสามสายเริ่มจากพื้นฐานร่วม 5 โมดูลเดียวกัน เรียนแล้วนับความคืบหน้าให้ทุกสาย เปลี่ยนใจภายหลังก็ไม่ต้องเรียนซ้ำ</p>
      </section>`;
  }

  function viewFit() {
    const qs = C.fitQuiz.map((q, i) => `<div class="fit-q"><div class="q">${i + 1}. ${esc(q.q)}</div><div class="opts">
      ${q.c.map((c, j) => `<button class="opt ${S.fit[i] === j ? "picked" : ""}" data-fit="${i}:${j}">${esc(c.t)}</button>`).join("")}
    </div></div>`).join("");
    return `<div class="page-head"><div><h2>สายไหนเหมาะกับคุณ</h2><p>ตอบ 7 ข้อตามความรู้สึกจริง ไม่มีถูกผิด ผลจะแสดงด้านล่างทันทีที่ตอบครบ</p></div></div>
      <div>${qs}</div><div class="fit-res" id="fitRes">${fitResult()}</div>`;
  }
  function fitResult() {
    const answered = Object.keys(S.fit).length;
    if (answered < C.fitQuiz.length) return `<div class="surface muted">ตอบแล้ว ${answered} จาก ${C.fitQuiz.length} ข้อ</div>`;
    const score = { da: 0, ds: 0, de: 0 };
    Object.entries(S.fit).forEach(([i, j]) => { const w = C.fitQuiz[i].c[j].w; Object.keys(score).forEach((k) => (score[k] += w[k])); });
    const max = Math.max(...Object.values(score));
    const sum = Object.values(score).reduce((a, b) => a + b, 0);
    const best = trackById(Object.keys(score).find((k) => score[k] === max));
    return `<div class="card"><div class="xs muted">สายที่เข้ากับคุณที่สุด</div><h3 style="margin-top:4px">${best.name} · ${best.th}</h3>
      <p class="muted" style="margin-top:8px">${esc(best.pitch)}</p>
      <div class="fit-bars">${C.tracks.map((t) => `<div class="row"><span>${t.name}</span><div class="bar"><i style="width:${Math.round((score[t.id] / sum) * 100)}%;background:${t.color}"></i></div><span class="num muted">${Math.round((score[t.id] / sum) * 100)}%</span></div>`).join("")}</div>
      <div class="btn-row" style="margin-top:24px"><a class="btn btn-primary" href="#/track/${best.id}" data-pick="${best.id}">เริ่มเรียน ${best.name}</a><button class="btn" data-fit-reset>ทำใหม่</button></div></div>`;
  }

  const TABS = [["learn", "บทเรียน"], ["lab", "ลงมือทำ"], ["ai", "ให้ AI ช่วย"], ["project", "โปรเจกต์"], ["test", "ทดสอบตัวเอง"]];
  function viewTrack(tid, mid, tab) {
    const t = trackById(tid);
    if (!t) return viewHome();
    if (!mid || !t.modules.includes(mid)) mid = t.modules.find((m) => !S.done[m]) || t.modules[0];
    if (!TABS.some((x) => x[0] === tab)) tab = "learn";
    S.track = tid; save();
    const p = trackProgress(t);
    let lastStage = "";
    const list = t.modules.map((id) => {
      const m = C.modules[id];
      const g = m.stage !== lastStage ? `<div class="grp">${m.stage}</div>` : "";
      lastStage = m.stage;
      return `${g}<a href="#/track/${tid}/${id}" class="${id === mid ? "on" : ""}"><span class="check ${S.done[id] ? "done" : ""}">${S.done[id] ? "✓" : ""}</span><span class="t">${esc(m.title)}</span><span class="w num">${m.weeks} สัปดาห์</span></a>`;
    }).join("");
    const m = mod(mid);
    const idx = t.modules.indexOf(mid);
    const prev = t.modules[idx - 1], next = t.modules[idx + 1];
    const exs = (m.lab && m.lab.exercises) || [];
    const exDone = exs.filter((_, i) => S.ex[`${mid}-${i}`]).length;

    let body = "";
    if (tab === "learn") {
      body = `<section class="block"><h3>เรื่องที่จะได้เรียน</h3><div class="chips-wrap">${m.concepts.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</div></section>
        <section class="block"><h3>จบโมดูลแล้วทำได้</h3><ul class="outcomes">${m.outcomes.map((o) => `<li>${esc(o)}</li>`).join("")}</ul></section>
        ${(m.lessons || []).map((l, i) => `<section class="block lesson" id="l${i}"><h3><span class="ln">${i + 1}</span>${esc(l.t)}</h3>${blocks(l.b)}</section>`).join("")}
        ${m.pitfalls ? `<section class="block"><h3>ข้อผิดพลาดที่พบบ่อย</h3><div class="tbl"><table><thead><tr><th>ปัญหา</th><th>ทำไมเกิด และแก้อย่างไร</th></tr></thead><tbody>${m.pitfalls.map((x) => `<tr><td class="pf">${inline(x.t)}</td><td>${inline(x.d)}</td></tr>`).join("")}</tbody></table></div></section>` : ""}
        ${sourcesBlock(mid)}
        <div class="next-cta surface"><div><b>อ่านจบแล้ว ลงมือทำต่อ</b><p class="small muted">${exs.length ? `แบบฝึก ${exs.length} ข้อ ตรวจคำตอบอัตโนมัติ` : "ภารกิจทำบนเครื่องของคุณ"}</p></div><a class="btn btn-primary" href="#/track/${tid}/${mid}/lab">ไปที่ลงมือทำ</a></div>`;
    } else if (tab === "lab") {
      const mis = m.lab && m.lab.mission;
      const need = exs.some((x) => x.kind === "sql" || x.kind === "py" || x.kind === "num");
      body = `${need ? `<div class="surface lab-intro"><div><b>ข้อมูลที่ใช้</b><p class="small muted">ร้านกาแฟออนไลน์สมมติ ปี 2025: customers, products, orders, order_items ดาวน์โหลดไปใช้ใน Excel, Google Sheets หรือ Python บนเครื่องได้</p></div>${csvButtons()}</div>` : ""}
        ${m.lab && m.lab.intro ? `<div class="block">${blocks(m.lab.intro)}</div>` : ""}
        ${exs.length ? `<section class="block"><h3>แบบฝึก <span class="muted small num">ผ่าน ${exDone}/${exs.length}</span></h3>${exs.map((ex, i) => exerciseCard(mid, ex, i)).join("")}</section>` : ""}
        ${mis ? `<section class="block"><h3>ภารกิจบนเครื่องของคุณ: ${esc(mis.t)}</h3>${blocks([{ steps: mis.steps }])}${mis.done ? `<h4 style="margin-top:16px">เช็กว่าทำครบ</h4><div class="mis">${mis.done.map((d, i) => `<button class="mis-item ${S.mis[mid] && S.mis[mid][i] ? "done" : ""}" role="checkbox" aria-checked="${!!(S.mis[mid] && S.mis[mid][i])}" data-mis="${mid}:${i}"><span class="box"></span><span>${inline(d)}</span></button>`).join("")}</div>` : ""}</section>` : ""}
        ${videosBlock(mid)}`;
    } else if (tab === "ai") {
      body = `<section class="block"><p class="muted small" style="margin-bottom:12px">แก้ข้อความใน [วงเล็บ] ให้ตรงกับคุณก่อนส่ง Prompt ทุกตัวตั้งให้ AI สอนและใบ้ ไม่ทำงานแทนคุณ</p>${m.prompts.map((x) => promptCard(x.t, x.p)).join("")}</section>`;
    } else if (tab === "project") {
      body = `<section class="block"><div class="surface project"><div><h4>${esc(m.project.t)}</h4><p class="small" style="margin-top:8px;color:var(--ink-2)">${esc(m.project.d)}</p><p class="out"><b>ส่งมอบ:</b> ${esc(m.project.out)}</p></div>
          <button class="btn" data-copy="${PROMPTS.push(`ผมกำลังทำโปรเจกต์ "${m.project.t}" ในหัวข้อ ${m.title}\nรายละเอียด: ${m.project.d}\nสิ่งที่ต้องส่ง: ${m.project.out}\n\nช่วยเป็นพี่เลี้ยง: แตกงานเป็นขั้นที่ทำเสร็จได้ภายในวันละ 1 ชั่วโมง ถามผมทีละขั้นว่าทำถึงไหน และตรวจงานเมื่อผมส่ง อย่าทำแทนผม`) - 1}">คัดลอก Prompt พี่เลี้ยง</button></div></section>
        <section class="block"><h3>แหล่งเรียนฟรีที่แนะนำ</h3><div class="card" style="padding:0;overflow-x:auto"><table><tbody>${m.resources.map((r) => `<tr><td class="res-k"><span class="chip">${esc(r.k)}</span></td><td><a href="${r.u}" target="_blank" rel="noopener">${esc(r.t)}</a></td></tr>`).join("")}</tbody></table></div></section>`;
    } else {
      const quiz = m.quiz.map((q, qi) => {
        const k = `${mid}:${qi}`, ans = S.quiz[k];
        return `<div class="quiz-q"><div class="q">${qi + 1}. ${esc(q.q)}</div><div class="opts">${q.c.map((c, ci) => {
          let cls = "";
          if (ans !== undefined) { if (ci === q.a) cls = "right"; else if (ci === ans) cls = "wrong"; }
          return `<button class="opt ${cls}" data-quiz="${k}:${ci}">${esc(c)}</button>`;
        }).join("")}</div><div class="explain">${ans !== undefined ? `<b>${ans === q.a ? "ถูกต้อง" : "ยังไม่ใช่"}</b> ${esc(q.e)}` : ""}</div></div>`;
      }).join("");
      body = `<section class="block"><h3>แบบทดสอบ ${m.quiz.length} ข้อ</h3>${quiz}</section>
        ${m.interview ? `<section class="block"><h3>คำถามสัมภาษณ์งานที่เจอบ่อย</h3><p class="muted small" style="margin-bottom:12px">ลองตอบออกเสียงเองก่อน แล้วค่อยเทียบกับแนวคำตอบ</p><div class="tbl"><table><thead><tr><th>คำถาม</th><th>แนวคำตอบที่ดี</th></tr></thead><tbody>${m.interview.map((x) => `<tr><td class="pf">${inline(x.q)}</td><td>${inline(x.a)}</td></tr>`).join("")}</tbody></table></div></section>` : ""}`;
    }

    return `<div class="track-head">${ICON[t.id](t.color)}<div><h2>${t.name}</h2><div class="muted">${t.th} · ${t.months}</div></div>
        <div class="prog"><div class="row"><span>ความคืบหน้า</span><span class="num">${p.n}/${p.total} โมดูล</span></div><div class="bar"><i style="width:${p.pct}%;background:${t.color}"></i></div></div></div>
      <div class="split">
        <nav class="mlist" aria-label="โมดูลในสายนี้">${list}</nav>
        <article class="mod">
          <header class="mod-head"><div class="crumbs">${m.stage} · โมดูล ${idx + 1} จาก ${t.modules.length} · ${m.weeks} สัปดาห์${exs.length ? ` · แบบฝึก ${exs.length} ข้อ` : ""}</div>
            <h2>${esc(m.title)}</h2><p class="sum">${esc(m.summary)}</p></header>
          <nav class="tabs mtabs" aria-label="ส่วนของโมดูล">${TABS.map(([k, l]) => `<a href="#/track/${tid}/${mid}/${k}" class="${k === tab ? "on" : ""}">${l}</a>`).join("")}</nav>
          ${body}
          <footer class="mod-foot">
            <div class="btn-row">${prev ? `<a class="btn" href="#/track/${tid}/${prev}">โมดูลก่อนหน้า</a>` : ""}</div>
            <div class="btn-row"><button class="btn ${S.done[mid] ? "" : "btn-primary"}" data-done="${mid}">${S.done[mid] ? "ทำเครื่องหมายว่ายังไม่จบ" : "จบโมดูลนี้แล้ว"}</button>${next ? `<a class="btn" href="#/track/${tid}/${next}">โมดูลถัดไป</a>` : ""}</div>
          </footer>
        </article>
      </div>`;
  }

  let libGroup = "ทั้งหมด";
  function viewPrompts() {
    const opts = (arr) => arr.map((x) => `<option value="${esc(x[0])}">${esc(x[1])}</option>`).join("");
    const groups = ["ทั้งหมด", ...new Set(C.promptLibrary.map((p) => p.g))];
    const lib = C.promptLibrary.filter((p) => libGroup === "ทั้งหมด" || p.g === libGroup).map((p) => promptCard(p.t, p.p)).join("");
    return `<div class="page-head"><div><h2>คลัง Prompt</h2><p>สร้าง Prompt ติวเตอร์ที่ตรงกับบทเรียนและระดับของคุณ หรือเลือกจากคลังที่ใช้บ่อย กดเปิดใน Claude หรือ ChatGPT ได้ทันที</p></div></div>
      <section class="builder">
        <div class="form card">
          <div class="field"><label for="bTrack">สาย</label><select id="bTrack">${opts(C.tracks.map((t) => [t.id, t.name]))}</select></div>
          <div class="field"><label for="bMod">โมดูล</label><select id="bMod"></select></div>
          <div class="field"><label for="bLevel">ระดับตอนนี้</label><select id="bLevel">${opts([["เพิ่งเริ่ม ไม่มีพื้นฐาน", "เพิ่งเริ่ม"], ["พอรู้พื้นฐาน เคยลองมาบ้าง", "พอรู้พื้นฐาน"], ["ใช้งานได้ อยากลงลึก", "ใช้งานได้แล้ว"]])}</select></div>
          <div class="field"><label for="bMode">อยากให้ AI ทำอะไร</label><select id="bMode">${opts([["teach", "สอนทีละขั้นแล้วถามกลับ"], ["drill", "ออกโจทย์ฝึกพร้อมข้อมูล"], ["review", "ตรวจงานหรือโค้ดของฉัน"], ["project", "เป็นพี่เลี้ยงโปรเจกต์"], ["interview", "ซ้อมสัมภาษณ์งาน"]])}</select></div>
          <div class="field"><label for="bCtx">บอกเพิ่ม (ไม่บังคับ)</label><textarea id="bCtx" placeholder="เช่น ทำงานบัญชี ใช้ Excel ทุกวัน มีเวลาวันละ 30 นาที"></textarea></div>
        </div>
        <div class="out" id="bOut"></div>
      </section>
      <section class="section"><h2>Prompt ที่ใช้บ่อย</h2>
        <div class="lib-filter">${groups.map((g) => `<button class="btn btn-sm ${g === libGroup ? "on" : ""}" data-lib="${esc(g)}">${esc(g)}</button>`).join("")}</div>
        <div class="lib">${lib}</div></section>`;
  }
  function buildPrompt() {
    const t = trackById($("#bTrack").value);
    const modSel = $("#bMod");
    if (modSel.dataset.track !== t.id) {
      modSel.innerHTML = t.modules.map((id) => `<option value="${id}">${esc(C.modules[id].title)}</option>`).join("");
      modSel.dataset.track = t.id;
    }
    const m = C.modules[modSel.value];
    const level = $("#bLevel").value, mode = $("#bMode").value, ctx = $("#bCtx").value.trim();
    const base = `ผมกำลังเรียนสาย ${t.name} โมดูล "${m.title}" ระดับตอนนี้: ${level}${ctx ? `\nเกี่ยวกับผม: ${ctx}` : ""}\nเรื่องในโมดูลนี้: ${m.concepts.join(", ")}\n\n`;
    const body = {
      teach: `ช่วยเป็นติวเตอร์ สอนทีละเรื่องตามลำดับข้างบน แต่ละเรื่องอธิบายสั้น ๆ ด้วยตัวอย่างธุรกิจไทย แล้วถามคำถาม 1 ข้อ รอผมตอบก่อนไปต่อ ถ้าผมตอบผิดให้ใบ้ก่อนเฉลย จบแต่ละช่วงสรุปเป็น 3 บรรทัด ถ้าเครื่องมือที่สอนมีเวอร์ชันใหม่ที่เปลี่ยนวิธีใช้ ให้บอกด้วยว่าเปลี่ยนอย่างไร`,
      drill: `ช่วยออกโจทย์ฝึก 5 ข้อ ยากขึ้นเรื่อย ๆ พร้อมข้อมูลตัวอย่างที่ผมรันได้จริง ให้ทีละข้อ รอคำตอบ ตรวจและอธิบายจุดที่พลาด แล้วค่อยไปข้อต่อไป`,
      review: `ผมจะส่งงานหรือโค้ดให้ดู ช่วยรีวิวแบบ Senior ในสาย ${t.name} บอก 3 จุดที่ควรแก้มากที่สุดพร้อมเหตุผล และ 1 จุดที่ทำดีแล้ว อย่าแก้ให้ทั้งหมด ให้ผมแก้เองก่อน\n\nงานของผม:\n[วางงานหรือโค้ด]`,
      project: `ผมจะทำโปรเจกต์ "${m.project.t}": ${m.project.d}\nสิ่งที่ต้องส่ง: ${m.project.out}\n\nช่วยเป็นพี่เลี้ยง แตกงานเป็นขั้นละไม่เกิน 1 ชั่วโมง ถามทีละขั้นว่าทำถึงไหน และตรวจงานเมื่อผมส่ง อย่าทำแทนผม`,
      interview: `ช่วยสัมภาษณ์ผมตำแหน่ง Junior ${t.name} โดยเน้นเรื่องในโมดูลนี้ ถามทีละข้อ ผสมคำถามแนวคิดกับสถานการณ์จริง ให้คะแนน 1–5 พร้อมเหตุผลทุกข้อ ท้ายสุดสรุปสิ่งที่ต้องทบทวน`
    }[mode];
    $("#bOut").innerHTML = promptCard("Prompt ของคุณ", base + body);
  }

  let pgTab = "sql", sqlIdx = 0;
  function viewPlayground() {
    const T = window.DATASET.tables;
    const schema = Object.keys(T).map((k) => `<div><b>${k}</b> (${T[k].cols.join(", ")}) · <span class="num">${T[k].rows.length}</span> แถว</div>`).join("");
    const tabs = `<div class="tabs" role="tablist"><button role="tab" class="${pgTab === "sql" ? "on" : ""}" data-tab="sql">SQL</button><button role="tab" class="${pgTab === "py" ? "on" : ""}" data-tab="py">Python (pandas)</button></div>`;
    const head = `<div class="page-head"><div><h2>สนามฝึก</h2><p>ข้อมูลร้านกาแฟออนไลน์สมมติ ปี 2025 รันในเบราว์เซอร์ของคุณทั้งหมด ไม่ต้องติดตั้งอะไร</p></div>${csvButtons()}</div>${tabs}`;
    if (pgTab === "sql") {
      const ch = window.SQL_CHALLENGES[sqlIdx];
      const list = window.SQL_CHALLENGES.map((c, i) => `<button class="${i === sqlIdx ? "on" : ""}" data-ch="${i}"><span class="check ${S.sql[i] ? "done" : ""}">${S.sql[i] ? "✓" : ""}</span><span class="t">${esc(c.t)}</span><span class="xs muted">${c.lv}</span></button>`).join("");
      return `${head}<div class="pg"><div><div class="chlist">${list}</div><div class="schema">${schema}</div></div>
        <div><div class="task"><h4>${sqlIdx + 1}. ${esc(ch.t)}</h4><p class="q">${esc(ch.q)}</p></div>
        <textarea class="editor" id="sqlEd" spellcheck="false" aria-label="เขียน SQL">-- เขียน SQL ที่นี่ แล้วกด รัน (Ctrl+Enter)\nSELECT * FROM orders LIMIT 10;</textarea>
        <div class="pg-bar"><button class="btn btn-primary" id="sqlRun">รัน</button><button class="btn" id="sqlCheck">ตรวจคำตอบ</button><button class="btn" id="sqlHint">ถาม AI</button><span class="status" id="sqlStatus"></span></div>
        <div class="result" id="sqlOut"><div class="empty">ผลลัพธ์จะแสดงที่นี่</div></div></div></div>`;
    }
    const snips = window.PY_SNIPPETS.map((s, i) => `<button data-snip="${i}"><span class="check"></span><span class="t">${esc(s.t)}</span><span></span></button>`).join("");
    return `${head}<div class="pg"><div><div class="chlist">${snips}</div><div class="schema">${schema}<div>ไฟล์ CSV: customers.csv, products.csv, orders.csv, order_items.csv</div></div></div>
      <div><div class="task"><h4>Python + pandas</h4><p class="q">รัน Python 3.14 กับ pandas 3 ในเบราว์เซอร์ ครั้งแรกจะโหลดราว 10–20 วินาที <span class="muted" id="pyVer"></span></p></div>
      <textarea class="editor" id="pyEd" spellcheck="false" aria-label="เขียน Python">${esc(window.PY_SNIPPETS[0].code)}</textarea>
      <div class="pg-bar"><button class="btn btn-primary" id="pyRun">รัน</button><button class="btn" id="pyAsk">ให้ AI อธิบายโค้ดนี้</button><span class="status" id="pyStatus"></span></div>
      <div class="result" id="pyOut"><div class="empty">ผลลัพธ์จะแสดงที่นี่</div></div></div></div>`;
  }
  async function sqlRun(check) {
    const st = $("#sqlStatus"), out = $("#sqlOut"), q = $("#sqlEd").value;
    st.className = "status muted"; st.textContent = "กำลังรัน";
    try {
      const ch = window.SQL_CHALLENGES[sqlIdx];
      const r = check ? await E.checkSQL(q, ch) : await E.runSQL(q);
      if (r.error) { out.innerHTML = `<pre class="console">${esc(r.error)}</pre>`; st.className = "status bad"; st.textContent = "SQL มีข้อผิดพลาด"; return; }
      out.innerHTML = renderTable(r.res);
      if (check) {
        st.className = "status " + (r.ok ? "ok" : "bad");
        st.textContent = r.ok ? "ถูกต้อง ผลตรงกับเฉลย" : "ผลยังไม่ตรง ลองตรวจเงื่อนไขและลำดับคอลัมน์";
        if (r.ok && !S.sql[sqlIdx]) { S.sql[sqlIdx] = true; save(); const b = document.querySelector(`[data-ch="${sqlIdx}"] .check`); if (b) { b.classList.add("done"); b.textContent = "✓"; } }
      } else { st.className = "status muted"; st.textContent = `${r.res.length ? r.res[r.res.length - 1].values.length : 0} แถว`; }
    } catch (e) { st.className = "status bad"; st.textContent = "โหลดฐานข้อมูลไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่"; }
  }
  async function pyRun() {
    const st = $("#pyStatus"), out = $("#pyOut");
    st.className = "status muted"; st.textContent = E.isPyReady() ? "กำลังรัน" : "กำลังโหลด Python และ pandas";
    try {
      const r = await E.runPy($("#pyEd").value, ["matplotlib"]);
      out.innerHTML = pyOut(r);
      st.className = "status " + (r.error ? "bad" : "ok"); st.textContent = r.error ? "มีข้อผิดพลาด" : "รันสำเร็จ";
      const pv = $("#pyVer"); if (pv && !pv.textContent) E.pyVersions().then((v) => { pv.textContent = "(" + v + ")"; }).catch(() => {});
    } catch (e) { st.className = "status bad"; st.textContent = "โหลด Python ไม่สำเร็จ"; }
  }

  function viewProjects() {
    const rows = [], seen = new Set();
    C.tracks.forEach((t) => t.modules.forEach((id) => {
      if (seen.has(id)) return; seen.add(id);
      const m = C.modules[id], shared = m.stage === "พื้นฐานร่วม";
      rows.push({ id, t: shared ? null : t, tid: shared ? "da" : t.id, m });
    }));
    const body = rows.map((r) => `<tr><td><span class="dot" style="background:${r.t ? r.t.color : "var(--muted)"}"></span> <span class="small">${r.t ? r.t.name : "พื้นฐานร่วม"}</span></td>
      <td><a href="#/track/${r.tid}/${r.id}/project">${esc(r.m.project.t)}</a></td><td class="small muted">${esc(r.m.project.out)}</td>
      <td><span class="check ${S.done[r.id] ? "done" : ""}">${S.done[r.id] ? "✓" : ""}</span></td></tr>`).join("");
    return `<div class="page-head"><div><h2>โปรเจกต์สำหรับ Portfolio</h2><p>ทุกโมดูลจบด้วยงานที่ส่งมอบได้จริง ทำครบสายจะมีงานโชว์อย่างน้อย 6 ชิ้น เปิดดูรายละเอียดและ Prompt พี่เลี้ยงได้ในหน้าโมดูล</p></div></div>
      <div class="card" style="padding:0;overflow-x:auto"><table><thead><tr><th>สาย</th><th>โปรเจกต์</th><th>สิ่งที่ส่งมอบ</th><th>จบโมดูล</th></tr></thead><tbody>${body}</tbody></table></div>`;
  }

  function viewUpdates() {
    const U = window.UPDATES || { asOf: "", items: [] };
    const groups = ["ทุกสาย", "Data Analytics", "Data Science", "Data Engineering"];
    return `<div class="page-head"><div><h2>อะไรเปลี่ยนในวงการ Data ปี 2026</h2><p>สรุปการเปลี่ยนแปลงของเครื่องมือและบทบาทงานที่ส่งผลต่อสิ่งที่ต้องเรียน ข้อมูลถึง ${esc(U.asOf)} ทุกข้อมีลิงก์ต้นทางให้ตรวจสอบ</p></div></div>
      ${groups.map((g) => {
        const items = U.items.filter((x) => x.g === g);
        if (!items.length) return "";
        return `<section class="section" style="margin-top:32px"><h3 style="margin-bottom:12px">${g}</h3><div class="tbl"><table class="upd"><thead><tr><th>เมื่อไร</th><th>อะไรเปลี่ยน</th><th>กระทบการเรียนอย่างไร</th><th></th></tr></thead><tbody>${items.map((x) => `<tr><td class="num nowrap">${esc(x.d)}</td><td><b>${esc(x.t)}</b><div class="small muted" style="margin-top:4px">${inline(x.w)} <a href="${x.u}" target="_blank" rel="noopener">ต้นทาง</a></div></td><td class="small">${inline(x.impact)}</td><td>${x.m ? `<a class="btn btn-sm" href="#/track/${x.tr || "da"}/${x.m}">เปิดบทเรียน</a>` : ""}</td></tr>`).join("")}</tbody></table></div></section>`;
      }).join("")}`;
  }

  function viewProgress() {
    const doneCount = Object.values(S.done).filter(Boolean).length;
    const totalMods = Object.keys(C.modules).length;
    const qk = Object.keys(S.quiz);
    const qRight = qk.filter((k) => { const [mm, i] = k.split(":"); const q = C.modules[mm] && mod(mm).quiz[i]; return q && q.a === S.quiz[k]; }).length;
    const exTotal = Object.values(DEEP).reduce((a, d) => a + ((d.lab && d.lab.exercises) || []).length, 0);
    const exDone = Object.values(S.ex).filter(Boolean).length;
    const weeksLeft = (t) => t.modules.filter((m) => !S.done[m]).reduce((a, m) => a + C.modules[m].weeks, 0);
    const trackRows = C.tracks.map((t) => { const p = trackProgress(t); return `<tr><td><span class="dot" style="background:${t.color}"></span> ${t.name}</td><td style="width:40%"><div class="bar"><i style="width:${p.pct}%;background:${t.color}"></i></div></td><td class="num">${p.n}/${p.total}</td><td class="num">${weeksLeft(t)}</td><td><a class="btn btn-sm" href="#/track/${t.id}">${p.n ? "เรียนต่อ" : "เริ่ม"}</a></td></tr>`; }).join("");
    return `<div class="page-head"><div><h2>ความคืบหน้าของฉัน</h2><p>บันทึกไว้ในเบราว์เซอร์นี้เท่านั้น ใช้ปุ่มส่งออกเพื่อย้ายไปเครื่องอื่น</p></div>
        <div class="btn-row"><button class="btn" id="exp">ส่งออกไฟล์</button><label class="btn" for="imp">นำเข้าไฟล์</label><input type="file" id="imp" accept="application/json" class="sr-only"><button class="btn" id="rst">ล้างทั้งหมด</button></div></div>
      <div class="grid-4">
        <div class="card stat"><span class="k">โมดูลที่จบ</span><span class="v num">${doneCount}/${totalMods}</span></div>
        <div class="card stat"><span class="k">แบบฝึกที่ผ่าน</span><span class="v num">${exDone}/${exTotal}</span></div>
        <div class="card stat"><span class="k">แบบทดสอบที่ตอบถูก</span><span class="v num">${qRight}/${qk.length}</span></div>
        <div class="card stat"><span class="k">โจทย์สนามฝึกที่ผ่าน</span><span class="v num">${Object.values(S.sql).filter(Boolean).length}/${window.SQL_CHALLENGES.length}</span></div>
      </div>
      <section class="section"><h2>แยกตามสาย</h2><div class="card" style="padding:0;overflow-x:auto"><table><thead><tr><th>สาย</th><th>ความคืบหน้า</th><th class="num">โมดูล</th><th class="num">สัปดาห์ที่เหลือ</th><th></th></tr></thead><tbody>${trackRows}</tbody></table></div></section>`;
  }

  /* ---------- Router ---------- */
  const NAV = [["#/", "หน้าแรก"], ["#/fit", "หาสายที่ใช่"], ["#/track/da", "Analytics"], ["#/track/ds", "Science"], ["#/track/de", "Engineering"], ["#/updates", "อัปเดต 2026"], ["#/prompts", "คลัง Prompt"], ["#/playground", "สนามฝึก"], ["#/projects", "โปรเจกต์"], ["#/progress", "ความคืบหน้า"]];
  function render() {
    const h = location.hash || "#/";
    const parts = h.replace(/^#\/?/, "").split("/");
    PROMPTS.length = 0;
    let html, title = "";
    switch (parts[0]) {
      case "fit": html = viewFit(); title = "หาสายที่ใช่"; break;
      case "track": html = viewTrack(parts[1], parts[2], parts[3]); title = (C.modules[parts[2]] || {}).title || (trackById(parts[1]) || {}).name || ""; break;
      case "updates": html = viewUpdates(); title = "อัปเดต 2026"; break;
      case "prompts": html = viewPrompts(); title = "คลัง Prompt"; break;
      case "playground": html = viewPlayground(); title = "สนามฝึก"; break;
      case "projects": html = viewProjects(); title = "โปรเจกต์"; break;
      case "progress": html = viewProgress(); title = "ความคืบหน้า"; break;
      default: html = viewHome();
    }
    app.innerHTML = html;
    document.title = title ? `${title} · AI Data Everything` : "AI Data Everything · เรียน Data ด้วย AI";
    document.querySelectorAll(".nav a").forEach((a) => {
      const href = a.getAttribute("href");
      a.classList.toggle("on", href === "#/" ? h === "#/" || h === "" : h === href || h.startsWith(href + "/"));
    });
    if (parts[0] === "prompts") buildPrompt();
    if (parts[0] === "playground") bindPlayground();
    if (parts[0] === "progress") bindProgress();
    if (parts[0] === "track" && parts[3] === "lab") E.ensureSQL().catch(() => {});
  }
  function bindPlayground() {
    if (pgTab === "sql") {
      E.ensureSQL().catch(() => {});
      $("#sqlRun").onclick = () => sqlRun(false);
      $("#sqlCheck").onclick = () => sqlRun(true);
      $("#sqlHint").onclick = () => {
        const ch = window.SQL_CHALLENGES[sqlIdx], T = window.DATASET.tables;
        copy(`ผมกำลังฝึก SQL (SQLite) กับตาราง:\n${Object.keys(T).map((k) => `${k}(${T[k].cols.join(", ")})`).join("\n")}\n\nโจทย์: ${ch.q}\n\nQuery ของผมตอนนี้:\n${$("#sqlEd").value}\n\nอย่าเฉลย ให้ใบ้ทีละขั้นว่าควรคิดอย่างไร และถ้า Query ผิดให้บอกว่าผิดตรงส่วนไหน`, "คัดลอกคำถามสำหรับ AI แล้ว");
      };
      $("#sqlEd").addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); sqlRun(false); } });
    } else {
      $("#pyRun").onclick = pyRun;
      $("#pyAsk").onclick = () => copy(`อธิบายโค้ด pandas นี้ทีละบรรทัดให้คนที่เพิ่งเริ่มเข้าใจ บอกว่าแต่ละบรรทัดเทียบกับ SQL ได้อย่างไร และเสนอแบบฝึกต่อยอด 2 ข้อ:\n\n${$("#pyEd").value}`);
      $("#pyEd").addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); pyRun(); } });
    }
  }
  function bindProgress() {
    $("#exp").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: "application/json" }));
      a.download = "ai-data-everything-progress.json"; a.click();
    };
    $("#imp").onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then((txt) => { try { S = Object.assign(blank(), JSON.parse(txt)); save(); render(); toast("นำเข้าความคืบหน้าแล้ว"); } catch (err) { toast("ไฟล์นี้อ่านไม่ได้ ใช้ไฟล์ที่ส่งออกจากเว็บนี้"); } });
    };
    $("#rst").onclick = () => { if (confirm("ล้างความคืบหน้าทั้งหมดในเบราว์เซอร์นี้? ย้อนกลับไม่ได้")) { S = blank(); save(); render(); } };
  }

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-fit],[data-fit-reset],[data-quiz],[data-done],[data-lib],[data-tab],[data-ch],[data-snip],[data-pick]");
    if (!el) return;
    if (el.dataset.fit) { const [i, j] = el.dataset.fit.split(":").map(Number); S.fit[i] = j; save(); el.parentElement.querySelectorAll(".opt").forEach((b, k) => b.classList.toggle("picked", k === j)); $("#fitRes").innerHTML = fitResult(); }
    else if (el.hasAttribute("data-fit-reset")) { S.fit = {}; save(); render(); window.scrollTo(0, 0); }
    else if (el.dataset.quiz) {
      const parts = el.dataset.quiz.split(":"); const ci = +parts.pop(); const k = parts.join(":");
      if (S.quiz[k] !== undefined) return;
      S.quiz[k] = ci; save();
      const [mid, qi] = k.split(":"); const q = mod(mid).quiz[qi];
      const box = el.closest(".quiz-q");
      box.querySelectorAll(".opt").forEach((b, n) => { if (n === q.a) b.classList.add("right"); else if (n === ci) b.classList.add("wrong"); });
      box.querySelector(".explain").innerHTML = `<b>${ci === q.a ? "ถูกต้อง" : "ยังไม่ใช่"}</b> ${esc(q.e)}`;
    }
    else if (el.dataset.done) { const id = el.dataset.done; S.done[id] = !S.done[id]; save(); const y = window.scrollY; render(); window.scrollTo(0, y); toast(S.done[id] ? "บันทึกว่าจบโมดูลแล้ว" : "ยกเลิกเครื่องหมายแล้ว"); }
    else if (el.dataset.lib) { libGroup = el.dataset.lib; const y = window.scrollY; render(); window.scrollTo(0, y); }
    else if (el.dataset.tab) { pgTab = el.dataset.tab; render(); }
    else if (el.dataset.ch) { sqlIdx = +el.dataset.ch; render(); }
    else if (el.dataset.snip) { $("#pyEd").value = window.PY_SNIPPETS[+el.dataset.snip].code; document.querySelectorAll("[data-snip]").forEach((b) => b.classList.toggle("on", b === el)); }
    else if (el.dataset.pick) { S.track = el.dataset.pick; save(); }
  });
  document.addEventListener("change", (e) => { if (e.target.closest(".builder")) buildPrompt(); });
  document.addEventListener("input", (e) => { if (e.target.id === "bCtx") buildPrompt(); });

  $(".nav").innerHTML = NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join("");
  const modKey = () => { const p = location.hash.replace(/^#\/?/, "").split("/"); return p[0] === "track" ? p[1] + "/" + (p[2] || "") : null; };
  let lastMod = modKey();
  window.addEventListener("hashchange", () => {
    const key = modKey();
    const sameModule = key && key === lastMod && key.split("/")[1];
    const y = window.scrollY;
    render();
    lastMod = key;
    if (sameModule) { const tabs = $(".mtabs"); window.scrollTo(0, Math.min(y, tabs ? tabs.getBoundingClientRect().top + window.scrollY - 72 : 0)); }
    else window.scrollTo(0, 0);
  });
  render();
})();
