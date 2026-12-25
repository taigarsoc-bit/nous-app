/* ---------- fraze repetate și punctele din buclă ---------- */
function ngrams(lines, k = 6) {
  const sig = (Array.isArray(labCfg().signature) ? labCfg().signature : [])
    .filter((x) => typeof x === "string" && x.trim())
    .map(norm);
  const o = new Set();
  for (const l of lines) {
    if (sig.some((x) => norm(l).includes(x))) continue;
    const w = norm(l)
      .split(/\s+/)
      .map((x) => x.replace(/^[,.!?;:„”"]+|[,.!?;:„”"]+$/g, ""));
    for (let i = 0; i + k <= w.length; i++) o.add(w.slice(i, i + k).join(" "));
  }
  return o;
}
const loopActive = (l) => isObj(l) && !/^(scos|renunțat|abandonat)/.test(String(l.status || ""));
/* Punctele din buclă care se pot verifica singure au în bază un câmp check:
   {what:'cuvinte'|'fara-bara'|'adresare'|'fata', min, max, durMin, durMax, label, kinds:[felul clipului], quiet} */
function loopChecks(chk, dur, sheet, kind) {
  const s1 = norm(chk.sents[0] || ""),
    o = [];
  for (const l of (S.loop || [])
    .filter(loopActive)
    .sort((a, b) => (fnum(a.order) || 0) - (fnum(b.order) || 0))) {
    const c = isObj(l.check) ? l.check : null;
    if (!c) continue;
    if (
      Array.isArray(c.kinds) &&
      c.kinds.length &&
      !c.kinds.some((k) => String(kind || "").startsWith(k))
    )
      continue;
    const w = typeof l.text === "string" ? l.text.split(/\s+/) : [];
    const name = `${w.length ? w.slice(0, 8).join(" ") + (w.length > 8 ? "…" : "") : "Punctul " + l.id} · verificat automat: ${c.label || c.what}`;
    let ok = null,
      detail = "";
    const lo = fnum(c.min),
      hi = fnum(c.max),
      dl = fnum(c.durMin),
      dh = fnum(c.durMax);
    if (c.what === "cuvinte") {
      ok =
        (lo == null || chk.total >= lo) &&
        (hi == null || chk.total <= hi) &&
        (!dur || ((dl == null || dur >= dl) && (dh == null || dur <= dh)));
      detail = `${chk.total} cuvinte${dur && (dl != null || dh != null) ? ", " + Math.round(dur) + " s" : ""}`;
    } else if (c.what === "fara-bara" && sheet && sheet.progress_bar != null) {
      ok = !sheet.progress_bar;
      detail = sheet.progress_bar_why || "";
    } else if (c.what === "adresare") {
      ok = /(știai|știi|ești|\btu | tău| tăi| tale| ta(?![a-zăâîșț]))/.test(s1);
      detail = chk.sents[0] || "";
    } else if (c.what === "fata" && sheet && sheet.F1_face0 != null) {
      ok = sheet.F1_face0 === 1;
    }
    if (ok != null)
      o.push({ id: String(l.id), name, ok, detail, ...(c.quiet ? { quiet: true } : {}) });
  }
  return o;
}
/* ce puncte din buclă a aplicat clipul; cele „quiet” se țin minte, dar nu se arată la rezultat */
function applyLoop(ctx) {
  const all = loopChecks(ctx.chk, ctx.dur, ctx.doc.sheet || null, ctx.doc.kind);
  ctx.A.nextClip = all.filter((x) => !x.quiet);
  if (all.length) ctx.doc.applied = all.filter((x) => x.ok).map((x) => x.id);
}

/* ---------- filtrele din datele autorului (aceleași ca în verificare.py) ---------- */
const sheetVal = (c, k) => (isObj(c.sheet) ? fnum(c.sheet[k]) : null);
const eq1 = (k) => (c) => {
    const v = sheetVal(c, k);
    return v == null ? null : v === 1;
  },
  gt0 = (k) => (c) => {
    const v = sheetVal(c, k);
    return v == null ? null : v > 0;
  },
  ge1 = (k) => (c) => {
    const v = sheetVal(c, k);
    return v == null ? null : v >= 1;
  };
const FILT = {
  judet: {
    label: "Subiect pe o zonă întreagă (nu un singur loc)",
    f: (c) => (c.kind === "explicativ judet" ? true : c.kind === "explicativ local" ? false : null),
  },
  F1_face0: { label: "Față expresivă în cadrul 0", f: eq1("F1_face0") },
  F2_addr_you: { label: "Adresare directă în propoziția 1", f: eq1("F2_addr_you") },
  F3_bigname_s1: { label: "Nume mare în propoziția 1", f: eq1("F3_bigname_s1") },
  F4_socialproof: { label: "Dovadă socială", f: gt0("F4_socialproof_s") },
  F5_promise: { label: "Promisiune", f: gt0("F5_promise_s") },
  F9_person_before_number: {
    label: "Om cu nume înaintea cifrelor",
    f: eq1("F9_person_before_number"),
  },
  F12_loss: { label: "Miza ca pierdere", f: ge1("F12_loss_frame") },
  F13_we: { label: "„Noi” (apartenență la un grup)", f: eq1("F13_we") },
  F17_final_q: { label: "Final cu întrebare despre om", f: ge1("F17_final_q_viewer") },
  F18_next: { label: "Continuare concretă", f: eq1("F18_next_concrete") },
  F20_requests: { label: "Cereri de reacții", f: gt0("F20_requests") },
  F21_follow: { label: "Cere urmărire", f: eq1("F21_follow_ask") },
  F22_honest_no: { label: "Răspuns cinstit „nu”", f: eq1("F22_honest_no") },
  V1_ciudat: { label: "Ceva neobișnuit, văzut în primele 3 secunde", f: eq1("V1_ciudat") },
};
const d7 = (c) => {
  const r = c.real;
  if (!isObj(r)) return null;
  if (isObj(r.d7) && fnum(r.d7.fy) > 0) return r.d7;
  const L = r.latest;
  const a = isObj(L) ? fnum(L.age_h) : null;
  return isObj(L) && a != null && a >= 168 && fnum(L.fy) > 0 ? L : null;
};
const h48 = (c) => {
  const r = c.real;
  if (!isObj(r)) return null;
  const L = r.h48;
  return isObj(L) && fnum(L.fy) > 0 ? L : null;
};
const cmpDS = (a, b) => {
  const da = typeof a.day === "string" ? a.day : "",
    db = typeof b.day === "string" ? b.day : "";
  if (da !== db) return da < db ? -1 : 1;
  const sa = String(a.slug),
    sb = String(b.slug);
  return sa < sb ? -1 : sa > sb ? 1 : 0;
};
function statRows() {
  return S.clips
    .filter((c) => d7(c) && typeof c.kind === "string" && c.kind !== "promo" && c.noStats !== true)
    .sort(cmpDS);
}
const kindGroup = (k) =>
  String(k || "").startsWith("explicativ") ? "explicativ" : String(k || "");
const sameKindRows = (k) => statRows().filter((c) => kindGroup(c.kind) === kindGroup(k)).length;
let statCache = null;
function filterStats() {
  if (statCache) return statCache;
  const rows = statRows();
  const out = {};
  const fy = (r) => fnum(d7(r).fy);
  for (const [k, F] of Object.entries(FILT)) {
    const vals = rows.map(F.f);
    const a = rows.filter((r, i) => vals[i] === true),
      b = rows.filter((r, i) => vals[i] === false);
    out[k] = {
      label: F.label,
      na: a.length,
      nb: b.length,
      unk: rows.length - a.length - b.length,
      ma: median(a.map(fy)),
      mb: median(b.map(fy)),
      p: permP(
        a.map((r) => Math.log10(fy(r))),
        b.map((r) => Math.log10(fy(r))),
      ),
      time: spear(
        vals.map((v) => (v == null ? null : v ? 1 : 0)),
        rows.map((r, i) => i),
      ).rho,
      q: null,
    };
  }
  const ks = Object.keys(out)
    .filter((k) => out[k].p != null)
    .sort((a, b) => out[a].p - out[b].p);
  let mn = 1;
  for (let i = ks.length - 1; i >= 0; i--) {
    mn = Math.min(mn, (out[ks[i]].p * ks.length) / (i + 1));
    out[ks[i]].q = mn;
  }
  const sw = spear(
    rows.map((r) => sheetVal(r, "words") ?? fnum(r.words)),
    rows.map((r) => fnum(d7(r).r10)),
  );
  out.words = {
    label: "Numărul de cuvinte (față de ținerea la 10 s)",
    rho: sw.rho,
    n: sw.n,
    time: spear(
      rows.map((r) => sheetVal(r, "words") ?? fnum(r.words)),
      rows.map((r, i) => i),
    ).rho,
  };
  out._n = rows.length;
  out._m = ks.length;
  statCache = out;
  return out;
}
/* eticheta legăturii dintre lungime și ținere; sub 0,15 nu spune nimic (același prag la care iese din scor) */
function wordsLabel(w) {
  if (!w || w.rho == null) return ["nu se poate ști", "tag"];
  if (Math.abs(w.rho) < 0.15) return ["nimic", "tag"];
  return w.time != null && Math.abs(w.time) >= 0.5
    ? ["semn, se suprapune cu timpul", "tag semn"]
    : ["semn, nu dovadă", "tag semn"];
}
function evidenceLabel(s) {
  if (s.p == null) return ["nu se poate ști", "tag"];
  if (s.time != null && Math.abs(s.time) >= 0.5) return ["se suprapune cu timpul", "tag"];
  if (s.q != null && s.q < 0.1 && Math.min(s.na, s.nb) >= 10) return ["destul de sigur", "tag ok"];
  if (s.p < 0.2) return ["semn, nu dovadă", "tag semn"];
  return ["nimic", "tag"];
}
const MIN_ROWS = 10;
function passes(r) {
  return (
    isObj(r) &&
    r.rho != null &&
    (((fnum(r.n) || 0) >= 30 && r.rho >= 0.36) || ((fnum(r.n) || 0) >= 20 && r.rho >= 0.45))
  );
}
const calOk = (r) =>
  passes(r) && r.p != null && r.p < 0.05 && (r.lengthRho == null || r.rho > r.lengthRho);
function prospective() {
  const app = S.clips.filter(
    (c) =>
      c.source === "app" &&
      isObj(c.analysis) &&
      isObj(c.analysis.panel) &&
      c.analysis.panel.pers === PERS_VERSION &&
      isObj(c.real) &&
      isObj(c.real.h48) &&
      fnum(c.real.h48.r2) != null,
  );
  if (app.length < 6) return null;
  const s = spear(
    app.map((c) => fnum(c.analysis.panel.r2)),
    app.map((c) => fnum(c.real.h48.r2)),
  );
  return { n: s.n, rho: s.rho };
}
function computeProps(st, w, cal, date, pros) {
  const out = [];
  if (!w || st._n < MIN_ROWS) return out;
  const items = isObj(w.items) ? w.items : {};
  const N = st._n;
  for (const [k, s] of Object.entries(st)) {
    if (k === "_n" || k === "_m" || k === "words") continue;
    const i = items[k];
    if (!isObj(i) || i.locked) continue;
    const d = s.ma != null && s.mb != null ? (s.ma > s.mb ? 1 : -1) : null;
    const unk = s.unk ? `, ${s.unk} necunoscute` : "";
    if (i.active && s.p != null && d != null && (s.p > 0.3 || d !== i.dir)) {
      const ev = `la ${date}: mediana ${fmt(s.ma)} cu (${s.na}) față de ${fmt(s.mb)} fără (${s.nb})${unk}, p ${pfmt(s.p)}${d !== i.dir ? "; semnul s-a întors" : ""}; ${cl(N)} cu ≥7 zile`;
      out.push({
        k,
        mode: "off",
        to: { ...i, active: false, status: "slăbit", note: ev, n: N, date },
        what: `Scoate „${s.label}” din scor`,
        ev,
      });
    }
    if (
      !i.active &&
      s.q != null &&
      s.q < 0.1 &&
      Math.min(s.na, s.nb) >= 5 &&
      d != null &&
      Math.abs(s.time ?? 0) < 0.5
    ) {
      const ev = `la ${date}: mediana ${fmt(s.ma)} cu (${s.na}) față de ${fmt(s.mb)} fără (${s.nb})${unk}, p ${pfmt(s.p)}, corectat pentru ${st._m} ${de(st._m)}comparații ${pfmt(s.q)}; ${timeText(s.time)}; ${cl(N)} cu ≥7 zile`;
      out.push({
        k,
        mode: "on",
        to: { ...i, active: true, dir: d, status: "semn", note: ev, n: N, date },
        what: `Pune „${s.label}” în scor (merge cu ${d > 0 ? "mai multe" : "mai puține"} vizualizări; semn, nu dovadă)`,
        ev,
      });
    }
  }
  const ws = st.words,
    wi = items.words;
  if (isObj(wi) && wi.active && ws.rho != null && Math.abs(ws.rho) < 0.15) {
    const ev = `la ${date}: rho cuvinte–ținere la 10 s ${n2(ws.rho)} pe ${cl(ws.n)}`;
    out.push({
      k: "words",
      mode: "off",
      to: { ...wi, active: false, status: "slăbit", note: ev, n: ws.n, date },
      what: "Scoate „text scurt” din scor",
      ev,
    });
  }
  if (cal) {
    const res = isObj(cal.res) ? cal.res : {};
    const badPros = !!pros && pros.n >= 10 && pros.rho != null && pros.rho < 0.2;
    const calAny = ["r2", "r10", "r30"].some((m) => calOk(res[m]));
    const trust = w.panelTrusted
      ? calAny && !badPros
      : calAny &&
        !badPros &&
        (!pros || pros.n < 10 || (pros.n >= 20 && pros.rho != null && pros.rho >= 0.36));
    if (trust !== !!w.panelTrusted) {
      const lab = { r2: "2 s", r10: "10 s", r30: "30 s" };
      const parts = ["r2", "r10", "r30"].map((m) => {
        const r = isObj(res[m]) ? res[m] : {};
        const nn = fnum(r.n);
        return `${lab[m]}: rho ${n2(r.rho)} pe ${nn != null ? cl(nn) : "— clipuri"}, p ${pfmt(r.p)}, ${calOk(r) ? "trece" : "nu trece"}`;
      });
      let ev =
        `calibrarea din ${cal.date}, pe ${cl(Array.isArray(cal.clips) ? cal.clips.length : null)} vechi: ` +
        parts.join("; ");
      if (pros)
        ev +=
          `; pe clipurile noi: rho ${n2(pros.rho)} pe ${cl(pros.n)}` +
          (badPros ? " (sub 0,2, deci nu ghicește)" : "");
      out.push({
        k: "_panel",
        mode: trust ? "on" : "off",
        to: trust,
        what: trust
          ? "Panelul simulat (nu oameni reali) poate intra în decizii"
          : "Panelul simulat (nu oameni reali) iese din decizii",
        ev,
      });
    }
  }
  return out;
}
