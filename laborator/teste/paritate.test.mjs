// Pagina și scriptul zilnic (verificare.py) fac aceleași calcule, în două limbaje. Aici se verifică, pe clipuri
// inventate, că dau exact același rezultat. Dacă schimbi una, schimbi și pe cealaltă.
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import path from "node:path";
import { describe, it } from "node:test";
import { fromPage } from "../construieste.mjs";

const at = (name) => path.join(import.meta.dirname, name);

// Numere la întâmplare, dar aceleași la fiecare rulare.
function random(seed) {
  let state = seed;
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return state / 2147483648;
  };
}

const FLAGS = [
  "F1_face0",
  "F2_addr_you",
  "F3_bigname_s1",
  "F4_socialproof_s",
  "F5_promise_s",
  "F9_person_before_number",
  "F12_loss_frame",
  "F13_we",
  "F17_final_q_viewer",
  "F18_next_concrete",
  "F20_requests",
  "F21_follow_ask",
  "F22_honest_no",
  "V1_ciudat",
];
const KINDS = ["explicativ local", "explicativ judet", "poveste", "umor", "promo"];

function lab(seed, count, { fresh = false } = {}) {
  const next = random(seed);
  const pick = (list) => list[Math.floor(next() * list.length)];
  const clips = Array.from({ length: count }, (_, i) => {
    const sheet = { words: Math.round(120 + next() * 260) };
    for (const flag of FLAGS) {
      const value = next();
      // Uneori lipsește, uneori vine ca text: așa arată și răspunsurile adevărate.
      if (value > 0.12) sheet[flag] = value > 0.9 ? "1" : value > 0.5 ? 1 : 0;
    }
    const views = Math.round(10 ** (2.5 + next() * 3));
    const numbers = { fy: views, r2: next(), r10: next() * 0.7, r30: next() * 0.5 };
    const real = {};
    if (next() > 0.15) real.d7 = { ...numbers, age_h: 168 + next() * 90 };
    if (next() > 0.3)
      real.h48 = { ...numbers, fy: Math.round(views * 0.6), age_h: 47 + next() * 9 };
    return {
      slug: `clip-${String(i).padStart(3, "0")}`,
      day: `2026-${String(1 + Math.floor(i / 25)).padStart(2, "0")}-${String(1 + (i % 25)).padStart(2, "0")}`,
      kind: pick(KINDS),
      source: fresh || next() > 0.5 ? "app" : "serie-veche",
      sheet,
      real,
      ...(next() > 0.95 && { noStats: true }),
      ...(next() > 0.4 && {
        analysis: { panel: { pers: "g1", r2: next(), r10: next(), r30: next() } },
      }),
    };
  });
  const items = Object.fromEntries(
    ["judet", "F1_face0", "F2_addr_you", "F9_person_before_number", "F12_loss"].map((key) => [
      key,
      { active: next() > 0.4, dir: next() > 0.5 ? 1 : -1 },
    ]),
  );
  items.words = { active: true, dir: -1 };
  const res = (n) => ({ rho: next() * 0.8 - 0.1, n, p: next() * 0.08, lengthRho: next() * 0.4 });
  return {
    clips,
    weights: { id: "w1", label: "W1", items, rules: {}, panelTrusted: next() > 0.5 },
    calibration: {
      date: "2026-12-01",
      clips: clips.slice(0, 25),
      res: { r2: res(22), r10: res(31), r30: res(18) },
    },
    date: "2026-12-22",
  };
}

const cases = [
  lab(1, 0),
  lab(2, 7),
  lab(3, 14),
  lab(4, 28),
  lab(5, 28, { fresh: true }),
  lab(6, 45, { fresh: true }),
];

// Pe un calculator fără Python, comparația o face verificarea de pe GitHub.
const PYTHON = ["python3", "python"].find((name) =>
  /^Python 3/.test(spawnSync(name, ["--version"], { encoding: "utf8" }).stdout ?? ""),
);

function python(input) {
  return new Promise((resolve, reject) => {
    const child = spawn(PYTHON, ["-I", at("paritate.py"), at("../verificare.py")]);
    let out = "";
    let err = "";
    child.stdout.on("data", (chunk) => (out += chunk));
    child.stderr.on("data", (chunk) => (err += chunk));
    child.on("error", reject);
    child.on("close", (code) => (code ? reject(new Error(err)) : resolve(JSON.parse(out))));
    child.stdin.end(JSON.stringify(input));
  });
}

function page(one) {
  const lib = fromPage(
    ["S", "filterStats", "prospective", "computeProps"],
    ["comun/baza.js", "comun/spectatori.js", "clipuri/text.js", "clipuri/date.js"],
  );
  lib.S.clips = one.clips;
  const stats = lib.filterStats();
  const pros = lib.prospective();
  return JSON.parse(
    JSON.stringify({
      stats,
      props: lib.computeProps(stats, one.weights, one.calibration, one.date, pros),
      pros,
    }),
  );
}

function same(a, b, where) {
  if (typeof a === "number" && typeof b === "number")
    return assert.ok(Math.abs(a - b) < 1e-9, `${where}: ${a} în pagină, ${b} în verificare.py`);
  if (a && b && typeof a === "object" && typeof b === "object") {
    assert.deepEqual(Object.keys(a).sort(), Object.keys(b).sort(), where);
    for (const key of Object.keys(a)) same(a[key], b[key], `${where}.${key}`);
    return;
  }
  assert.deepEqual(a, b, where);
}

describe("pagina și verificare.py dau aceleași cifre", () => {
  const options = { skip: PYTHON ? false : "nu există Python pe calculatorul ăsta" };
  it("pe șase laboratoare inventate, de la gol la 45 de clipuri", options, async () => {
    // Python e mai încet la permutări: câte un proces pentru fiecare laborator, deodată.
    const fromPython = (await Promise.all(cases.map((one) => python([one])))).flat();
    cases.forEach((one, i) => same(page(one), fromPython[i], `laboratorul ${i + 1}`));
    assert.ok(
      cases.some((one) => page(one).props.length),
      "măcar un laborator trebuie să dea o propunere",
    );
  });
  it("scorul regulilor se compară și când lista s-a lungit", options, async () => {
    const reguli = (n, more = []) => ({
      rules: [
        ...Array.from({ length: n }, (_, i) => ({ id: `g${i + 1}`, ok: i > 0 })),
        { id: "R", ok: false },
        ...more,
      ],
    });
    const one = lab(2, 7, { fresh: true });
    one.analize = [
      reguli(14),
      reguli(14, [
        { id: "g15", ok: false },
        { id: "g20", ok: false },
      ]),
      reguli(13),
      {},
    ];
    one.clips = [true, false, true].map((ok, i) => ({
      ...one.clips[i],
      source: "app",
      kind: "educativ",
      noStats: false,
      real: { h48: { fy: 100, age_h: 48 } },
      analysis: { rules: [{ id: "g19", name: "x", ok, ...(i ? {} : { na: true }) }] },
    }));
    const [{ scor, reguli: numar }] = await python([one]);
    assert.deepEqual(scor, [13 / 14, 13 / 14, null, null]);
    assert.deepEqual(numar.g19, [1, 1], "„nu se aplică” nu e nici trecut, nici picat");
  });
});
