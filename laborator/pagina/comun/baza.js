const $ = (s) => document.querySelector(s);
const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
/* Unde stă o poză salvată. În claude.ai are adresa ei; în aplicația Nous stă în browser și îi știe locul puntea. */
const pozaLa = (id) => window.claude?.poza?.(id) || "/_blob/" + encodeURIComponent(id);
const fmt = (n) => (n == null || isNaN(n) ? "—" : Math.round(n).toLocaleString("ro-RO"));
const pct = (x) => (x == null || isNaN(x) ? "—" : Math.round(x * 100) + "%");
/* 0,28 → „28”, pentru „din 100 de oameni” */
const din100 = (x) => (x == null || isNaN(x) ? "—" : String(Math.round(x * 100)));
const today = () => {
  const d = new Date();
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
};
const median = (a) => {
  a = a.filter((x) => x != null && !isNaN(x)).sort((x, y) => x - y);
  if (!a.length) return null;
  const m = a.length >> 1;
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
};
const S = {
  films: [],
  ads: [],
  pick: null,
  db: null,
  sample: null,
  assets: null,
  user: null,
  canEdit: false,
  clips: [],
  loop: [],
  tests: [],
  weights: {},
  meta: {},
  changelog: [],
  calib: [],
  reviews: [],
  props: [],
  selfchecks: [],
  loaded: {},
};

/* ---------- statistics ---------- */
function rank(x) {
  const s = x.map((v, i) => i).sort((a, b) => x[a] - x[b]);
  const r = new Array(x.length);
  let i = 0;
  while (i < s.length) {
    let j = i;
    while (j + 1 < s.length && x[s[j + 1]] === x[s[i]]) j++;
    for (let t = i; t <= j; t++) r[s[t]] = (i + j) / 2 + 1;
    i = j + 1;
  }
  return r;
}
function spear(x, y) {
  const p = x
    .map((a, i) => [a, y[i]])
    .filter(([a, b]) => a != null && b != null && !isNaN(a) && !isNaN(b));
  if (p.length < 6) return { rho: null, n: p.length };
  const rx = rank(p.map((q) => q[0])),
    ry = rank(p.map((q) => q[1]));
  const mx = rx.reduce((a, b) => a + b) / rx.length,
    my = ry.reduce((a, b) => a + b) / ry.length;
  let nu = 0,
    dx = 0,
    dy = 0;
  for (let i = 0; i < rx.length; i++) {
    nu += (rx[i] - mx) * (ry[i] - my);
    dx += (rx[i] - mx) ** 2;
    dy += (ry[i] - my) ** 2;
  }
  return { rho: dx && dy ? nu / Math.sqrt(dx * dy) : null, n: p.length, pairs: p };
}
function rng(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function spearP(x, y, n = 4000) {
  const s = spear(x, y);
  if (s.rho == null) return { ...s, p: null };
  const r = rng(7),
    a = s.pairs.map((q) => q[0]),
    b = s.pairs.map((q) => q[1]);
  let c = 0;
  for (let k = 0; k < n; k++) {
    const bb = b.slice();
    for (let i = bb.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [bb[i], bb[j]] = [bb[j], bb[i]];
    }
    if (spear(a, bb).rho >= s.rho - 1e-12) c++;
  }
  return { ...s, p: c / n };
}
function permP(a, b, n = 4000) {
  if (a.length < 2 || b.length < 2) return null;
  const obs = Math.abs(median(a) - median(b)),
    pool = a.concat(b),
    r = rng(1);
  let c = 0;
  for (let k = 0; k < n; k++) {
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    if (Math.abs(median(pool.slice(0, a.length)) - median(pool.slice(a.length))) >= obs - 1e-12)
      c++;
  }
  return c / n;
}
const n2 = (x) => (x == null ? "—" : (Math.round(x * 100) / 100).toLocaleString("ro-RO"));
const isObj = (o) => !!o && typeof o === "object" && !Array.isArray(o);
const fnum = (v) => {
  if (typeof v === "boolean") return v ? 1 : 0;
  if (typeof v === "number") return isFinite(v) ? v : null;
  if (Array.isArray(v)) return v.length ? fnum(v[0]) : null;
  if (typeof v === "string") {
    const t = v.replace(",", ".");
    return /^\s*-?\d+(\.\d+)?\s*$/.test(t) ? Number(t) : null;
  }
  return null;
};
const pfmt = (p) => (p == null ? "—" : p < 0.005 ? "< 0,005" : n2(p));
const timeText = (t) =>
  t == null
    ? "legătura cu timpul nu se poate calcula"
    : Math.abs(t) < 0.3
      ? `nu se suprapune mult cu timpul (rho ${n2(t)})`
      : `se suprapune parțial cu timpul (rho ${n2(t)})`;

/* ---------- ajutoare folosite peste tot ---------- */
const norm = (s) => s.normalize("NFC").toLowerCase().replace(/ş/g, "ș").replace(/ţ/g, "ț");
const words = (s) =>
  s
    .trim()
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}_]/u.test(w));
const de = (n) => {
  n = Math.trunc(+n || 0);
  return (n % 100 === 0 && n > 0) || n % 100 >= 20 ? "de " : "";
};
const cl = (n) =>
  n == null ? "— clipuri" : ((n = Math.trunc(+n)), n === 1 ? "1 clip" : `${n} ${de(n)}clipuri`);
const foldA = (v) =>
  String(v || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
const cut = (t, n) => {
  t = String(t ?? "")
    .replace(/\s+/g, " ")
    .trim();
  return t.length > n ? t.slice(0, n - 1) + "…" : t;
};

/* setările laboratorului acestuia (meta/current.lab): serii de clipuri, fraze de semnătură, de când se verifică */
const labCfg = () => (isObj(S.meta?.lab) ? S.meta.lab : {});
const seriesOf = (src) =>
  (Array.isArray(labCfg().series) ? labCfg().series : []).find(
    (x) => isObj(x) && x.source === src,
  ) || null;
