/* เครื่องรันโค้ดในเบราว์เซอร์: SQL ผ่าน sql.js และ Python ผ่าน Pyodide พร้อมตัวตรวจคำตอบ */
(function () {
  "use strict";
  const SQLJS = "1.10.3";
  const PYODIDE = "314.0.8"; /* Python 3.14, pandas 3.0.2, numpy 2.4, scikit-learn 1.8 */
  let SQL = null, sqlLoading = null, py = null, pyLoading = null;
  const loadedPkgs = new Set();

  const loadScript = (src) => new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = src; s.onload = res; s.onerror = () => rej(new Error("โหลดไม่สำเร็จ: " + src));
    document.head.appendChild(s);
  });

  function ensureSQL() {
    if (SQL) return Promise.resolve(SQL);
    if (sqlLoading) return sqlLoading;
    sqlLoading = loadScript(`https://cdnjs.cloudflare.com/ajax/libs/sql.js/${SQLJS}/sql-wasm.js`)
      .then(() => window.initSqlJs({ locateFile: (f) => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/${SQLJS}/${f}` }))
      .then((s) => (SQL = s))
      .catch((e) => { sqlLoading = null; throw e; });
    return sqlLoading;
  }

  function makeDB() {
    const db = new SQL.Database();
    const T = window.DATASET.tables;
    db.run("BEGIN");
    Object.keys(T).forEach((name) => {
      const t = T[name];
      db.run(`CREATE TABLE ${name} (${t.cols.map((c, i) => `${c} ${t.types[i]}`).join(", ")})`);
      const st = db.prepare(`INSERT INTO ${name} VALUES (${t.cols.map(() => "?").join(",")})`);
      t.rows.forEach((r) => st.run(r));
      st.free();
    });
    db.run("COMMIT");
    return db;
  }

  const norm = (res, ordered) => {
    if (!res || !res.length) return "[]";
    const rows = res[res.length - 1].values.map((r) => JSON.stringify(r.map((v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v))));
    if (!ordered) rows.sort();
    return rows.join("\n");
  };

  /* รัน SQL ของผู้เรียนบนฐานข้อมูลใหม่ทุกครั้ง คำสั่งสร้างตารางจึงไม่กระทบรอบถัดไป */
  async function runSQL(code) {
    await ensureSQL();
    const db = makeDB();
    try { return { res: db.exec(code) }; }
    catch (e) { return { error: e.message }; }
    finally { db.close(); }
  }

  async function checkSQL(code, ex) {
    await ensureSQL();
    const a = makeDB(), b = makeDB();
    try {
      let ra;
      try { ra = a.exec(code); } catch (e) { return { error: e.message }; }
      if (ex.verify) { try { ra = a.exec(ex.verify); } catch (e) { return { ok: false, res: [], note: "ยังไม่มีตารางหรือคอลัมน์ที่โจทย์ต้องการ: " + e.message }; } }
      let rb = b.exec(ex.sol);
      if (ex.verify) rb = b.exec(ex.verify);
      return { ok: norm(ra, ex.ordered) === norm(rb, ex.ordered), res: ra };
    } finally { a.close(); b.close(); }
  }

  async function scalarSQL(q) {
    await ensureSQL();
    const db = makeDB();
    try { const r = db.exec(q); return r.length ? r[0].values[0][0] : null; } finally { db.close(); }
  }

  const HELPER = `
import sys, io, base64
def __r(v):
    import pandas as pd, numpy as np
    if isinstance(v, pd.DataFrame):
        return ('df', [str(c) for c in v.columns], [__r(list(r)) for r in v.itertuples(index=False)])
    if isinstance(v, pd.Series):
        return ('s', [__r(i) for i in v.index], [__r(x) for x in v.tolist()])
    if isinstance(v, np.ndarray):
        return __r(v.tolist())
    if isinstance(v, (list, tuple)):
        return [__r(x) for x in v]
    if isinstance(v, dict):
        return sorted((str(k), __r(x)) for k, x in v.items())
    if isinstance(v, (bool, np.bool_)):
        return bool(v)
    if isinstance(v, np.integer):
        return int(v)
    if isinstance(v, (float, np.floating)):
        f = float(v)
        return 'nan' if f != f else round(f, 2)
    if isinstance(v, (pd.Timestamp, pd.Period)):
        return str(v)
    return v

def __fig():
    global __img
    __img = ''
    if 'matplotlib.pyplot' in sys.modules:
        import matplotlib.pyplot as plt
        if plt.get_fignums():
            buf = io.BytesIO()
            plt.gcf().savefig(buf, format='png', dpi=110, bbox_inches='tight')
            __img = base64.b64encode(buf.getvalue()).decode()
            plt.close('all')

def __run(code):
    g = {'__name__': '__main__'}
    exec(code, g)
    if 'answer' in g:
        print('\\n[answer]')
        print(g['answer'])
    __fig()

def __uo(x):
    if isinstance(x, tuple) and len(x) == 3 and x[0] in ('s', 'df'):
        if x[0] == 's':
            return ('s', sorted(zip(map(str, x[1]), map(str, x[2]))))
        return ('df', x[1], sorted(map(str, x[2])))
    if isinstance(x, list):
        return sorted(map(str, x))
    return x

def __check(user, sol, uo=False):
    g1 = {'__name__': '__main__'}
    exec(user, g1)
    __fig()
    if 'answer' not in g1:
        return 'noanswer'
    g2 = {'__name__': '__main__'}
    exec(sol, g2)
    a, b = __r(g1['answer']), __r(g2['answer'])
    if uo:
        a, b = __uo(a), __uo(b)
    return 'ok' if a == b else 'diff'
`;

  function ensurePy(pkgs) {
    const want = ["pandas"].concat(pkgs || []);
    const base = py ? Promise.resolve(py) : (pyLoading || (pyLoading = loadScript(`https://cdn.jsdelivr.net/pyodide/v${PYODIDE}/full/pyodide.js`)
      .then(() => window.loadPyodide())
      .then(async (p) => {
        await p.loadPackage("pandas"); loadedPkgs.add("pandas");
        Object.keys(window.DATASET.tables).forEach((n) => p.FS.writeFile(`${n}.csv`, window.DATASET.toCSV(n)));
        await p.runPythonAsync("import warnings\nwarnings.filterwarnings('ignore')\nimport pandas as pd\n" + HELPER);
        py = p; return p;
      })
      .catch((e) => { pyLoading = null; throw e; })));
    return base.then(async (p) => {
      const need = want.filter((k) => !loadedPkgs.has(k));
      if (need.length) {
        await p.loadPackage(need);
        need.forEach((k) => loadedPkgs.add(k));
        if (need.includes("matplotlib")) await p.runPythonAsync("import matplotlib\nmatplotlib.use('Agg')");
      }
      return p;
    });
  }

  async function runPy(code, pkgs, setup) {
    const p = await ensurePy(pkgs);
    const out = [];
    p.setStdout({ batched: (s) => out.push(s) });
    p.setStderr({ batched: (s) => out.push(s) });
    let error = null;
    try {
      p.globals.set("__code", (setup ? setup + "\n" : "") + code);
      await p.runPythonAsync("__run(__code)");
    } catch (e) {
      error = String(e.message).split("\n").filter((l) => l.trim()).slice(-4).join("\n");
    }
    const img = error ? "" : p.globals.get("__img");
    return { out: out.join("\n"), error, img };
  }

  async function checkPy(code, ex) {
    const p = await ensurePy(ex.pkgs);
    const out = [];
    p.setStdout({ batched: (s) => out.push(s) });
    p.setStderr({ batched: (s) => out.push(s) });
    try {
      p.globals.set("__u", (ex.setup ? ex.setup + "\n" : "") + code);
      p.globals.set("__s", (ex.setup ? ex.setup + "\n" : "") + ex.sol);
      const r = await p.runPythonAsync(ex.unordered ? "__check(__u, __s, True)" : "__check(__u, __s)");
      return { status: r, out: out.join("\n"), img: p.globals.get("__img") };
    } catch (e) {
      return { status: "error", error: String(e.message).split("\n").filter((l) => l.trim()).slice(-4).join("\n"), out: out.join("\n") };
    }
  }

  window.ENGINE = { pyVersions: async () => { const p = await ensurePy(); return p.runPython("import sys, pandas\nf'Python {sys.version.split()[0]} · pandas {pandas.__version__}'"); }, ensureSQL, makeDB: () => makeDB(), runSQL, checkSQL, scalarSQL, ensurePy, runPy, checkPy, isPyReady: () => !!py };
})();
