/* ---------- calibration ---------- */
function latestCal() {
  return (
    S.calib
      .filter((c) => isObj(c) && c.pers === PERS_VERSION)
      .slice()
      .sort((a, b) => String(b.at).localeCompare(String(a.at)))[0] || null
  );
}
async function runCalibration(progress) {
  if (!S.sample || !S.db) throw new Error("Claude sau baza de date nu sunt disponibile");
  const pool = statRows().filter((c) => isObj(c.sheet) && c.s1);
  const pers = PERS.filter((p, i) => i % 5 === 0);
  const res = {};
  const tot = Math.ceil(pool.length / 3);
  for (let i = 0; i < pool.length; i += 3) {
    const grp = pool.slice(i, i + 3);
    progress(`cererea ${i / 3 + 1} din ${tot}`);
    try {
      const r = await S.sample.json(panelPrompt(grp, pers), {
        modelTier: "default",
        ...(S.noCache ? { cache: false } : {}),
      });
      for (const c of Array.isArray(r?.clips) ? r.clips : []) {
        const g = grp.find((x) => x.slug === c?.slug);
        if (g && Array.isArray(c.p)) res[g.slug] = curveFrom(c.p.filter(isObj), g.dur);
      }
    } catch (err) {
      if (err.code === "rate_limited") {
        progress("ai atins limita; ce s-a strâns se păstrează");
        break;
      }
    }
  }
  const keys = Object.keys(res);
  if (keys.length < 6) {
    progress(`prea puține clipuri au primit răspuns (${keys.length})`);
    return null;
  }
  const real = (k) => {
    const c = pool.find((x) => x.slug === k),
      L = d7(c);
    return {
      r2: fnum(L.r2) ?? fnum(L.r3),
      r10: fnum(L.r10),
      r30: fnum(L.r30),
      words: sheetVal(c, "words") ?? fnum(c.words),
    };
  };
  const out = {};
  for (const m of ["r2", "r10", "r30"]) {
    const s = spearP(
      keys.map((k) => res[k][m]),
      keys.map((k) => real(k)[m]),
    );
    const base = spear(
      keys.map((k) => {
        const w = real(k).words;
        return w == null ? null : -w;
      }),
      keys.map((k) => real(k)[m]),
    );
    out[m] = { rho: s.rho, n: s.n, p: s.p, lengthRho: base.rho };
  }
  const doc = {
    at: new Date().toISOString(),
    date: today(),
    pers: PERS_VERSION,
    clips: keys.map((k) => ({
      slug: k,
      pred: { r2: res[k].r2, r10: res[k].r10, r30: res[k].r30 },
      real: real(k),
    })),
    res: out,
    personas: pers.length,
    model: "default",
  };
  try {
    await S.db.collection("calibration").add(doc);
  } catch (err) {
    S.calibUnsaved = doc;
    renderCal();
    throw new Error("rezultatul nu s-a salvat, deci nu intră în nicio decizie");
  }
  S.calibUnsaved = null;
  S.calib = S.calib.concat([doc]);
  renderCal();
  return doc;
}
$("#bCal").addEventListener("click", async () => {
  const b = $("#bCal"),
    note = $("#calNote");
  if (!S.sample || !S.db) return;
  b.disabled = true;
  try {
    const d = await runCalibration((m) => {
      note.textContent = m;
    });
    if (d) note.textContent = "Proba e gata și salvată.";
  } catch (err) {
    note.textContent = err.message || "";
  }
  b.disabled = false;
});
function renderCal() {
  const unsaved = !!S.calibUnsaved;
  const c = S.calibUnsaved || latestCal();
  if (!c) {
    $("#calOut").innerHTML =
      '<p class="small">Proba nu s-a făcut încă. Până atunci, ce spun ele nu intră în nicio hotărâre.</p>';
    return;
  }
  const R = isObj(c.res) ? c.res : {},
    lab = { r2: "rămași la 2 s (3 s unde lipsește)", r10: "rămași la 10 s", r30: "rămași la 30 s" };
  const verdict = (m) => {
    const r = isObj(R[m]) ? R[m] : {};
    if (r.rho == null) return ["prea puține date", "tag"];
    if (r.p != null && r.p >= 0.05) return ["ghicește ca la întâmplare", "tag bad"];
    if (calOk(r)) return ["ghicește destul de bine", "tag ok"];
    return ["mai bine ca la întâmplare, dar nu destul", "tag semn"];
  };
  $("#calOut").innerHTML =
    `<div class="card">${unsaved ? '<p class="honest"><b>Rezultat nesalvat:</b> nu intră în nicio hotărâre. Fă proba din nou.</p>' : ""}<p class="small">Făcută pe ${esc(c.date)}, pe ${esc(Array.isArray(c.clips) ? c.clips.length : "—")} clipuri, cu ${esc(c.personas)} ${de(c.personas)}personaje la fiecare. „Cât seamănă” merge de la 0 (ca la întâmplare) la 1 (aceeași ordine). Ca să conteze, trebuie cel puțin 0,45 pe 20 de clipuri sau 0,36 pe 30, și mai mult decât dacă te-ai uita doar la lungimea clipului.</p>
 <div class="scroll"><table class="stack"><thead><tr><th>Ce ghicește</th><th>Cât seamănă</th><th>Clipuri</th><th>Cât de des ar ieși din întâmplare</th><th>Doar după lungime</th><th>Concluzia</th></tr></thead><tbody>${Object.keys(
   lab,
 )
   .map((m) => {
     const r = isObj(R[m]) ? R[m] : {},
       v = verdict(m);
     return `<tr><td>${lab[m]}</td><td class="n">${n2(r.rho)}</td><td class="n">${esc(r.n)}</td><td class="n">${pfmt(r.p)}</td><td class="n">${n2(r.lengthRho)}</td><td><span class="${v[1]}">${v[0]}</span></td></tr>`;
   })
   .join("")}</tbody></table></div>
 <p>${Object.keys(lab).some((m) => verdict(m)[0] === "ghicește destul de bine") ? "Personajele ghicesc ordinea unor clipuri vechi mai bine ca la întâmplare. Tot nu e o măsurătoare: le verificăm din nou pe clipurile noi, cu cifrele lor adevărate." : "<b>Nu te lua după ele.</b> Nu ghicesc destul de bine ordinea clipurilor vechi. Le arătăm doar ca joc, nu intră în nicio hotărâre."}</p>
 <details><summary>Clip cu clip: ghicit și real</summary><div class="scroll"><table class="stack"><thead><tr><th>Clip</th><th>2 s ghicit / real</th><th>10 s ghicit / real</th><th>30 s ghicit / real</th></tr></thead><tbody>${(Array.isArray(c.clips) ? c.clips : []).map((x) => `<tr><td>${esc(x.slug)}</td><td class="n">${pct(x.pred.r2)} / ${pct(x.real.r2)}</td><td class="n">${pct(x.pred.r10)} / ${pct(x.real.r10)}</td><td class="n">${pct(x.pred.r30)} / ${pct(x.real.r30)}</td></tr>`).join("")}</tbody></table></div></details></div>`;
}
function renderPersonas() {
  const g = {};
  PERS.forEach((p) => {
    g[p.place] = (g[p.place] || 0) + 1;
  });
  const s = {};
  PERS.forEach((p) => {
    s[p.style] = (s[p.style] || 0) + 1;
  });
  $("#personas").innerHTML =
    `<p>100 de personaje inventate, aceleași la fiecare rulare. Locuri: ${Object.entries(g)
      .map(([k, v]) => esc(k) + " " + v)
      .join(", ")}. Felul: ${Object.entries(s)
      .map(([k, v]) => esc(k) + " " + v)
      .join(
        ", ",
      )}.</p><details><summary>Toate personajele</summary>${PERS.map((p) => `<div class="persona"><b>${p.id}</b><span>${esc(p.age)}</span><span>${esc(p.place)} · ${esc(p.style)} · ${esc(p.interest)}</span></div>`).join("")}</details>`;
}

/* ---------- loop ---------- */
function renderLoop() {
  if (!S.loaded.loop) return;
  const L = S.loop.slice().sort((a, b) => a.order - b.order);
  const cl = S.clips
    .filter((c) => c.applied?.length)
    .sort((a, b) => (a.day || "").localeCompare(b.day || ""));
  $("#loopOut").innerHTML = L.length
    ? `<div class="scroll"><table><thead><tr><th>Punctul</th><th>Starea</th>${cl.map((c) => `<th>${esc(c.name || c.slug)}</th>`).join("")}</tr></thead><tbody>${L.map((l) => `<tr><td><span class="tag">${esc(l.tag)}</span><br>${esc(l.text)}</td><td>${esc(l.status)}</td>${cl.map((c) => `<td>${c.applied.includes(l.id) ? '<span class="tag ok">aplicat</span>' : ""}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
    : '<div class="empty">Bucla e goală.</div>';
  const T = S.tests.slice().sort((a, b) => a.id.localeCompare(b.id));
  $("#testsOut").innerHTML = T.map((t) => {
    const auto = autoTest(t);
    return `<div class="card"><div class="row"><b>${esc(t.id)}</b><span class="tag ${t.status === "confirmată" ? "ok" : t.status === "căzută" ? "bad" : "semn"}">${esc(t.status)}</span><span class="small">se citește: ${esc(t.readOn)}</span></div><p>${esc(t.text)}</p>${auto ? `<p class="small"><b>Din cifrele de până acum:</b> ${esc(auto)}</p>` : ""}
 ${(t.history || []).map((h) => `<div class="small">${esc(h.at)} · ${esc(h.status)}${h.result ? ": " + esc(h.result) : ""}</div>`).join("")}
 ${S.canEdit ? `<form class="tf row" data-id="${esc(t.id)}" style="margin-top:8px"><label for="ts-${esc(t.id)}" class="small" style="margin:0">Rezultat</label><select id="ts-${esc(t.id)}" name="st" style="width:auto"><option>așteaptă</option><option>confirmată</option><option>căzută</option><option>neconcludentă</option></select><input name="res" aria-label="Ce a ieșit" placeholder="ce a ieșit, cu cifre" style="flex:1;min-width:180px"><button class="ghost">Adaugă</button></form>` : ""}</div>`;
  }).join("");
}
document.addEventListener("submit", async (e) => {
  const f = e.target.closest("form.tf");
  if (!f) return;
  e.preventDefault();
  const t = S.tests.find((x) => x.id === f.dataset.id);
  if (!t || !S.db) return;
  const h = (t.history || []).concat([
    { at: today(), status: f.elements.st.value, result: f.elements.res.value.trim() },
  ]);
  try {
    await S.db.doc("tests/" + t.id).update({ status: f.elements.st.value, history: h });
  } catch {}
});
function autoTest(t) {
  const s2 = S.clips.filter((c) => c.source === (t.source || labCfg().testSource || "app"));
  const h = (c) => c.real?.h48;
  if (!s2.some(h)) return null;
  if (t.how === "auto-48h") {
    const a = s2.filter((c) => c.sheet?.F3_bigname_s1 == 1 && h(c)?.fy),
      b = s2.filter((c) => c.sheet?.F3_bigname_s1 != 1 && h(c)?.fy);
    if (!a.length || !b.length) return null;
    const ma = median(a.map((c) => h(c).fy)),
      mb = median(b.map((c) => h(c).fy));
    return `cu nume mare ${fmt(ma)} (${a.length} clipuri), fără ${fmt(mb)} (${b.length}): ${ma > mb ? "semnul e în favoarea ipotezei" : "semnul e împotrivă"}. Semn, nu dovadă.`;
  }
  if (t.how === "auto-hold") {
    const hold = (c) => (h(c)?.r10 && h(c)?.r30 != null ? h(c).r30 / h(c).r10 : null);
    const a = s2
        .filter((c) => c.sheet?.F9_person_before_number == 1)
        .map(hold)
        .filter((x) => x != null),
      b = s2
        .filter((c) => c.sheet?.F9_person_before_number != 1)
        .map(hold)
        .filter((x) => x != null);
    if (!a.length || !b.length) return null;
    return `ținerea 10→30 s: cu om înaintea cifrelor ${pct(median(a))}, fără ${pct(median(b))}. Semn, nu dovadă.`;
  }
  if (t.how === "curba")
    return "Se citește în interiorul clipului, din curba TikTok secundă cu secundă și timpii propozițiilor; aplicația nu le are încă.";
  return null;
}

/* ---------- self-improvement ---------- */
let APPLYING = false;
/* câte clipuri spun ceva despre exact acest lucru (ca key_n din verificare); la reguli pagina nu are calculul, deci ia cifra scrisă de verificare */
function keyN(key, fallback) {
  const st = filterStats();
  if (key === "_panel") return prospective()?.n || 0;
  if (key === "words") return st.words?.n || 0;
  if (String(key).startsWith("rule:")) return fnum(fallback) || 0;
  const s = st[key];
  return isObj(s) && "na" in s ? s.na + s.nb : 0;
}
function liveProps() {
  if (!S.loaded.clips) return null;
  return computeProps(filterStats(), curW(), latestCal(), today(), prospective());
}
function propState(p) {
  if (p.status !== "propusă") return p.status;
  if (
    S.props.some(
      (x) =>
        isObj(x) &&
        x.status === "aplicată automat" &&
        x.key === p.key &&
        x.mode === p.mode &&
        x.basedOn === p.basedOn,
    )
  )
    return "aplicată automat";
  const w = curW();
  if (!w || p.basedOn !== w.id) return "depășită: scorul s-a schimbat de atunci";
  if (String(p.key).startsWith("rule:")) {
    const lr = S.meta.liveRuleProps;
    return !Array.isArray(lr) || lr.includes(p.key + "|" + p.mode)
      ? "propusă"
      : "depășită: verificarea de azi n-a mai găsit dovada";
  }
  const L = liveProps();
  if (!L) return "propusă";
  return L.some((x) => x.k === p.key && x.mode === p.mode)
    ? "propusă"
    : "depășită: azi dovada nu mai e destulă";
}
function renderAuto() {
  const w = curW();
  const cal = latestCal();
  /* ce n-are încă nicio cifră în spate se spune într-un singur rând, nu de paisprezece ori */
  const items = Object.values(isObj(w?.items) ? w.items : {}).filter(isObj),
    blank = items.filter((i) => !i.active && /^nicio (?:dovadă|dată) încă/.test(i.status || "")),
    known = items.filter((i) => !blank.includes(i));
  const sc = isObj(S.meta.selfCheck) ? S.meta.selfCheck : null;
  const L = Array.isArray(S.meta.lessons)
    ? S.meta.lessons.filter((x) => typeof x === "string")
    : [];
  const runs = S.selfchecks
    .filter((x) => isObj(x) && String(x.id).startsWith("run-"))
    .sort((a, b) => String(b.at).localeCompare(String(a.at)));
  const revs = S.selfchecks.filter((x) => isObj(x) && String(x.id).startsWith("review-"));
  const rl = Object.entries(isObj(w?.rules) ? w.rules : {}).filter(([, r]) => isObj(r));
  const ae = document.activeElement && document.activeElement.id === "autoApply";
  if (!ae)
    $("#autoSelf").innerHTML =
      `<div class="card"><h3 style="margin-top:0">Se îmbunătățește singur</h3>${S.canEdit ? `<label class="row" style="margin:6px 0;font-weight:600"><input type="checkbox" id="autoApply" ${S.meta.autoApply ? "checked" : ""} style="width:24px;height:24px"> Aplică singur schimbările care trec pragul de dovadă</label>` : `<p><b>${S.meta.autoApply ? "Pornit" : "Oprit"}</b></p>`}
 <p class="small">În fiecare zi, verificarea pune cifrele reale lângă propriile ei predicții și învață trei lucruri: ce contează la clipurile tale, dacă spectatorii simulați ghicesc și care reguli din script contează. ${S.meta.autoApply ? "Când are destulă dovadă (ținând cont că a comparat multe lucruri deodată), schimbă singură ce intră în scor, într-o versiune nouă, cu etichetă și dată; o poți anula din jurnalul de mai jos." : "Acum doar propune; tu aplici."} După 10 clipuri analizate cu o versiune nouă își verifică singură schimbarea și o anulează dacă semnele n-au mers în direcția bună. Merge doar cât îi permit cifrele: cu un clip pe zi, primele schimbări serioase vin după câteva săptămâni. Nu ghicește și nu inventează.</p>
 <h4>Ce a învățat până acum</h4>${L.length ? `<ul class="lessons">${L.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : '<p class="small">Încă nimic: prima verificare cu cifre noi vine după ce apar cifrele reale ale unui clip analizat aici.</p>'}
 ${sc ? `<p class="small"><b>Cât a ghicit fiecare parte din scor</b>, pe clipurile analizate aici, cu cifre (0 = ca la întâmplare, 1 = perfect): regulile ${sc.rules?.rho != null ? n2(sc.rules.rho) + " pe " + cl(sc.rules.n) : "încă nu se știe"}; semnele din cifrele tale ${sc.evid?.rho != null ? n2(sc.evid.rho) + " pe " + cl(sc.evid.n) : "încă nu se știe"}; spectatorii simulați ${sc.panel?.rho != null ? n2(sc.panel.rho) + " pe " + cl(sc.panel.n) : "încă nu se știe"}.</p>` : ""}
 ${rl.length ? `<h4>Regulile învățate</h4><ul class="lessons">${rl.map(([id, r]) => `<li>${esc(id)}. ${esc(r.name || "")}: <b>${esc(r.status)}</b> (${esc(r.n)} clipuri, ${esc(r.date)})</li>`).join("")}</ul>` : ""}
 ${revs.length ? `<h4>Schimbările pe care și le-a verificat singur</h4><ul class="lessons">${revs.map((x) => `<li>${esc(x.text || "")} Rezultat: <b>${esc(x.result)}</b>.</li>`).join("")}</ul>` : ""}
 ${
   runs.length
     ? `<details><summary>Istoria învățării (${runs.length} verificări)</summary>${runs
         .slice(0, 30)
         .map(
           (x) =>
             `<div class="small">${esc(x.at)} · scorul ${esc(String(x.weights || "").toUpperCase())} · ${esc(x.clipsWith7d)} clipuri cu cifre la 7 zile, ${esc(x.appClipsWith48h)} analizate aici</div>`,
         )
         .join("")}</details>`
     : ""
 }</div>`;
  $("#autoNow").innerHTML =
    `<div class="card"><div class="row"><b>Ce intră acum în scor</b><span class="small">${esc([w?.label, w?.date, w?.title !== w?.label && w?.title].filter(Boolean).join(" · "))}</span></div>${
      w
        ? `${
            known.length
              ? `<div class="scroll"><table class="stack"><thead><tr><th>La ce se uită</th><th>În scor</th><th>Ce se vede</th><th>De unde</th></tr></thead><tbody>${known
                  .map(
                    (i) =>
                      `<tr><td>${esc(i.label)}</td><td>${i.active ? '<span class="tag ok">da</span>' : "nu"}</td><td>${esc(i.status)}</td><td class="small">${esc(i.note || "")}</td></tr>`,
                  )
                  .join("")}</tbody></table></div>`
              : ""
          }${blank.length ? `<p class="small"><b>${known.length ? "Despre restul nu se știe încă" : "Încă nimic nu e dovedit la tine"}:</b> ${esc(blank.map((i) => lowFirst(String(i.label || ""))).join("; "))}. Trebuie mai multe clipuri cu cifrele lor.</p>` : ""}<p class="small">Cei 100 de spectatori simulați ${w.panelTrusted ? "intră în hotărâri" : "nu intră în nicio hotărâre"}${cal ? `. La ultima probă, din ${esc(cal.date)}, ordinea ghicită la 2 secunde a semănat ${n2(cal.res?.r2?.rho)} cu cea adevărată (0 = ca la întâmplare, 1 = la fel)` : ": n-au fost încercați încă pe clipurile tale"}.</p>`
        : '<p class="small">Se încarcă…</p>'
    }
 <p class="small">Verificarea automată programată: ${esc(S.meta.scheduledTask || "nepornită")}${S.meta.lastRun ? `; ultima rulare ${esc(S.meta.lastRun)}` : ""}.</p></div>`;
  const sp = S.props
    .filter(isObj)
    .slice()
    .sort((a, b) => String(b.at).localeCompare(String(a.at)));
  const st = sp.map((p) => ({ p, state: propState(p) }));
  const open = st.filter((x) => x.state === "propusă"),
    done = st.filter((x) => x.state !== "propusă");
  const rv = S.reviews
    .filter(isObj)
    .slice()
    .sort(
      (a, b) =>
        String(b.at).localeCompare(String(a.at)) || String(a.slug).localeCompare(String(b.slug)),
    );
  const dis = APPLYING || !S.loaded.clips ? " disabled" : "";
  $("#autoRuns").innerHTML =
    `<div class="card"><h3 style="margin-top:0">Verificarea automată</h3>${S.meta.lastRun ? `<p class="small">Ultima rulare: ${esc(S.meta.lastRun)}.</p><div class="stream" style="max-height:none">${esc(S.meta.lastRunSummary || "")}</div>` : '<p class="small">N-a rulat încă.</p>'}${(Array.isArray(S.meta.missing) ? S.meta.missing : []).length ? `<p class="small"><b>Lipsesc cifre:</b> ${esc(S.meta.missing.join("; "))}. Le scrii la Istoric, la clipul respectiv.</p>` : ""}
 <h4>Propuneri care așteaptă hotărârea ta</h4>${open.length ? open.map(({ p }) => `<div class="adv"><b>${esc(p.what)}</b><div class="small">${esc(p.ev)} · propus ${esc(p.at)} de ${esc(p.by || "")}, la scorul ${esc(String(p.basedOn || "").toUpperCase())}</div>${S.canEdit ? `<div class="row" style="margin-top:6px"><button class="ghost" data-sapply="${esc(p.id)}"${dis}>Aplică</button><button class="ghost" data-sreject="${esc(p.id)}"${dis}>Respinge</button></div>` : ""}</div>`).join("") : '<p class="small">Niciuna. Verificarea propune ceva doar când are destulă dovadă, ținând cont că a comparat multe lucruri deodată.</p>'}
 ${done.length ? `<details><summary>Propuneri hotărâte sau depășite (${done.length})</summary>${done.map(({ p, state }) => `<div class="adv small"><b>${esc(p.what)}</b> · ${esc(state)}${p.appliedAs ? " ca " + esc(String(p.appliedAs).toUpperCase()) : ""}${p.decidedAt ? " · " + esc(p.decidedAt) : ""}<div>${esc(p.ev)}</div></div>`).join("")}</details>` : ""}
 <h4>Verificările clip cu clip</h4>${
   rv.length
     ? rv
         .slice(0, 30)
         .map(
           (r) =>
             `<div class="adv small"><b>${esc(r.slug)}, ${r.stage === "h48" ? "48 h" : "7 zile"}${(fnum(r.version) || 1) > 1 ? " (cifre corectate)" : ""}</b> · ${esc(r.at)}<div>${esc((Array.isArray(r.lines) ? r.lines : []).join(" "))}</div></div>`,
         )
         .join("")
     : '<p class="small">Niciuna încă. Prima vine după ce apar cifrele de la 48 h ale unui clip analizat aici.</p>'
 }</div>`;
  $("#changelog").innerHTML =
    S.changelog
      .filter(isObj)
      .slice()
      .sort(
        (a, b) =>
          String(b.at).localeCompare(String(a.at)) || String(b.id).localeCompare(String(a.id)),
      )
      .map(
        (c) =>
          `<div class="card"><div class="row"><span class="tag ok">${esc(c.label)}</span><b>${esc(c.at)}</b>${c.auto ? '<span class="tag semn">aplicat automat</span>' : ""}<span class="small">${esc(c.by || "")}</span></div><p>${esc(c.what)}</p><p class="small">Dovada: ${esc(c.evidence)}</p>${c.undoneAt ? `<p class="small"><b>Anulată</b> pe ${esc(c.undoneAt)} (versiunea ${esc(String(c.undoneAs || "").toUpperCase())}).</p>` : Array.isArray(c.changes) && c.changes.length && !c.undoOf && S.canEdit ? `<button class="ghost" data-undo="${esc(c.id)}"${APPLYING ? " disabled" : ""}>Anulează schimbarea</button>` : ""}</div>`,
      )
      .join("") || '<div class="empty">Nicio schimbare încă.</div>';
}
let PROPS = [];
$("#bCheck").addEventListener("click", () => {
  statCache = null;
  const w = curW();
  if (!w) {
    $("#checkNote").textContent = "Scorul nu s-a încărcat. Reîncarcă pagina.";
    return;
  }
  if (!S.loaded.clips) {
    $("#checkNote").textContent = "Clipurile nu s-au încărcat încă; încearcă peste câteva secunde.";
    return;
  }
  const st = filterStats();
  PROPS = st._n >= MIN_ROWS ? computeProps(st, w, latestCal(), today(), prospective()) : [];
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
  const pr = prospective();
  let prosp = "";
  if (pr) {
    prosp = `Panelul simulat (nu oameni reali) pe ${cl(pr.n)} noi: rho ${n2(pr.rho)} între ordinea ghicită și cea reală la 2 s (semn, nu dovadă).`;
  } else
    prosp = `Clipuri noi analizate aici cu panelul de acum și cu cifra reală la 2 s: ${app.length}. Trebuie cel puțin 6 ca să vedem dacă panelul simulat ghicește clipurile noi.`;
  const appH = S.clips.filter((c) => c.source === "app" && isObj(c.analysis) && h48(c));
  const rr =
    appH.length >= 20
      ? ""
      : `Regulile se judecă una câte una abia de la 10 clipuri care o trec și 10 care o pică (acum ${appH.length} clipuri analizate cu cifre).`;
  const adv = appH
    .map((c) => {
      const nx = appH.filter((x) => cmpDS(x, c) > 0).sort(cmpDS)[0];
      if (!nx || !Array.isArray(c.analysis.rules)) return "";
      const fixed = c.analysis.rules
        .filter(
          (r) =>
            !r.ok &&
            (Array.isArray(nx.analysis.rules) ? nx.analysis.rules : []).find((q) => q.id === r.id)
              ?.ok,
        )
        .map((r) => r.id);
      return fixed.length
        ? `<li>${esc(c.slug)} → ${esc(nx.slug)}: au fost reparate regulile ${esc(fixed.join(", "))}; „Pentru tine” la 48 h ${fmt(fnum(h48(c).fy))} → ${fmt(fnum(h48(nx).fy))} (un clip: semn).</li>`
        : "";
    })
    .join("");
  const lawSeen = {},
    oldAll = new Set();
  for (const c of appH) {
    if (isObj(c.analysis.psych) && Array.isArray(c.analysis.psych.items))
      c.analysis.psych.items
        .filter(isObj)
        .forEach((x) => (lawSeen[x.id] ??= new Set()).add(c.slug));
    else oldAll.add(c.slug);
  }
  const lawUse = {};
  for (const c of appH) {
    const ids =
      isObj(c.analysis.psych) && Array.isArray(c.analysis.psych.items)
        ? c.analysis.psych.items.filter((x) => isObj(x) && x.v === "da").map((x) => x.id)
        : Array.isArray(c.analysis.laws)
          ? c.analysis.laws.filter(isObj).map((l) => l.id)
          : [];
    for (const id of ids) (lawUse[id] ??= new Set()).add(c.slug);
  }
  const lawRows = Object.entries(lawUse)
    .map(([id, s]) => {
      const w = appH.filter((c) => s.has(c.slug)),
        wo = appH.filter((c) => !s.has(c.slug) && (oldAll.has(c.slug) || lawSeen[id]?.has(c.slug)));
      return {
        id,
        n: w.length,
        nb: wo.length,
        ma: median(w.map((c) => fnum(h48(c).fy))),
        mb: median(wo.map((c) => fnum(h48(c).fy))),
      };
    })
    .sort((a, b) => b.n - a.n);
  const lawHtml =
    appH.length >= 3 && lawRows.length
      ? `<h4>Legile din atlas în clipurile tale (doar descriere)</h4><p class="small">Sub 10 clipuri pe fiecare parte e doar semn; cu multe legi, câteva par să „meargă” din întâmplare.</p><div class="scroll"><table class="stack"><thead><tr><th>Legea</th><th>Clipuri cu ea / fără</th><th>„Pentru tine” 48 h cu / fără</th></tr></thead><tbody>${lawRows
          .slice(0, 15)
          .map(
            (r) =>
              `<tr><td>${esc(atlasById.get(r.id)?.title || r.id)}</td><td class="n">${r.n} / ${r.nb}</td><td class="n">${fmt(r.ma)} / ${fmt(r.mb)}</td></tr>`,
          )
          .join("")}</tbody></table></div>`
      : "";
  $("#checkNote").textContent =
    st._n >= MIN_ROWS
      ? `Recalculat pe ${st._n} clipuri cu ≥7 zile.`
      : `Doar ${st._n} clipuri cu ≥7 zile: prea puține ca să propun schimbări.`;
  $("#proposals").innerHTML =
    `<div class="card"><p>${esc(prosp)} ${esc(rr)}</p>${lawHtml}${adv ? `<h4>Sfaturile aplicate și ce a urmat</h4><ul>${adv}</ul>` : ""}${PROPS.length ? `<h4>Schimbări propuse azi (cu dovadă)</h4>${PROPS.map((p, i) => `<div class="adv"><b>${esc(p.what)}</b><div class="small">${esc(p.ev)}</div>${S.canEdit ? `<button class="ghost" data-apply="${i}" style="margin-top:6px"${APPLYING ? " disabled" : ""}>Aplică schimbarea</button>` : ""}</div>`).join("")}` : "<p><b>Nicio schimbare.</b> Dovezile nu s-au mișcat destul cât să schimbe ponderile. Asta e un rezultat, nu o greșeală.</p>"}</div>`;
});
const stable = (v) =>
  JSON.stringify(v === undefined ? null : v, (k, x) =>
    isObj(x)
      ? Object.fromEntries(
          Object.keys(x)
            .sort()
            .map((q) => [q, x[q]]),
        )
      : x,
  );
function nextWid() {
  const nums = Object.keys(S.weights).map((k) => +k.replace(/\D/g, "") || 0);
  return "w" + (Math.max(1, ...nums) + 1);
}
async function writeVersion(w, items, rules, panelTrusted, title, log) {
  const nid = nextWid();
  if ((await S.db.doc("weights/" + nid).get()).exists)
    throw new Error("versiunea " + nid + " există deja; reîncarcă pagina");
  const body = { ...w };
  delete body.id;
  Object.assign(body, {
    label: nid.toUpperCase(),
    date: today(),
    title,
    items,
    rules,
    panelTrusted,
    basedOn: w.id,
    by: log.by,
  });
  await S.db.doc("weights/" + nid).set(body);
  await S.db.doc("changelog/c" + today().replace(/-/g, "") + "-" + nid).set({
    at: today(),
    label: nid.toUpperCase(),
    version: nid,
    before: w.id,
    auto: false,
    n_clips: filterStats()._n,
    ...log,
  });
  await S.db.doc("meta/current").update({ weights: nid });
  return nid;
}
async function applyChange(p, by) {
  const w = curW();
  if (!p || !w || !S.db) throw new Error("lipsesc ponderile");
  const items = JSON.parse(JSON.stringify(isObj(w.items) ? w.items : {}));
  const rules = JSON.parse(JSON.stringify(isObj(w.rules) ? w.rules : {}));
  let panelTrusted = !!w.panelTrusted;
  let from = null;
  const key = String(p.k);
  if (key === "_panel") {
    if (panelTrusted === !!p.to) throw new Error("deja așa");
    from = panelTrusted;
    panelTrusted = !!p.to;
  } else if (key.startsWith("rule:")) {
    const rid = key.slice(5);
    from = rules[rid] ?? null;
    if (stable(from) === stable(p.to ?? null)) throw new Error("deja așa");
    if (p.to == null) delete rules[rid];
    else rules[rid] = p.to;
  } else {
    if (!isObj(items[key]) || !isObj(p.to)) throw new Error("propunere fără filtru");
    if (!!items[key].active === !!p.to.active && (items[key].dir ?? null) === (p.to.dir ?? null))
      throw new Error("deja așa");
    from = items[key];
    items[key] = p.to;
  }
  const n = filterStats()._n;
  const kind = key === "_panel" ? "panel" : key.startsWith("rule:") ? "rule" : "filter";
  const nid = await writeVersion(w, items, rules, panelTrusted, p.what, {
    what: p.what,
    evidence: p.ev,
    by,
    changes: [
      {
        key,
        mode: p.mode || "",
        kind,
        from,
        to: p.to ?? null,
        what: p.what,
        ev: p.ev,
        n_clips: n,
        n_key: keyN(key, p.n_key),
      },
    ],
  });
  for (const sp of S.props.filter(
    (x) =>
      isObj(x) &&
      x.status === "propusă" &&
      x.key === key &&
      x.mode === p.mode &&
      x.basedOn === w.id,
  ))
    await S.db
      .doc("proposals/" + sp.id)
      .update({ status: "aplicată", appliedAs: nid, decidedAt: today() });
  return nid;
}
async function undoChange(ce) {
  const w = curW();
  if (!w || !S.db || !isObj(ce) || !Array.isArray(ce.changes)) throw new Error("nu am ce anula");
  const items = JSON.parse(JSON.stringify(isObj(w.items) ? w.items : {}));
  const rules = JSON.parse(JSON.stringify(isObj(w.rules) ? w.rules : {}));
  let panel = !!w.panelTrusted;
  const back = [];
  for (const ch of ce.changes) {
    if (!isObj(ch) || typeof ch.key !== "string") continue;
    if (ch.key === "_panel") {
      if (panel !== !!ch.to) continue;
      panel = !!ch.from;
    } else if (ch.key.startsWith("rule:")) {
      const rid = ch.key.slice(5);
      if (stable(rules[rid] ?? null) !== stable(ch.to ?? null)) continue;
      if (ch.from == null) delete rules[rid];
      else rules[rid] = ch.from;
    } else {
      if (stable(items[ch.key] ?? null) !== stable(ch.to ?? null) || !isObj(ch.from)) continue;
      items[ch.key] = ch.from;
    }
    back.push({
      key: ch.key,
      mode: "undo",
      kind: ch.kind || "filter",
      from: ch.to ?? null,
      to: ch.from ?? null,
      what: "Anulat: " + (ch.what || ch.key),
      ev: "anulat din laborator",
      n_clips: ch.n_clips ?? null,
    });
  }
  if (!back.length) throw new Error("nimic de anulat: între timp s-a schimbat altceva");
  const what = "Anulat: " + String(ce.what || ce.label || "");
  const nid = await writeVersion(w, items, rules, panel, what, {
    what,
    evidence: `anulat din laborator; schimbarea ${ce.label} din ${ce.at}`,
    by: "anulat din laborator",
    undoOf: ce.id,
    changes: back,
  });
  const undoneN = {};
  for (const ch of ce.changes)
    if (isObj(ch) && typeof ch.key === "string") undoneN[ch.key] = keyN(ch.key, ch.n_key);
  await S.db.doc("changelog/" + ce.id).update({ undoneAt: today(), undoneAs: nid, undoneN });
  return nid;
}
async function withLock(fn) {
  if (APPLYING) return;
  APPLYING = true;
  const m = $("#applyMsg");
  m.textContent = "Se salvează…";
  renderAuto();
  document.querySelectorAll("[data-apply],[data-undo]").forEach((x) => (x.disabled = true));
  try {
    m.textContent = await fn();
  } catch (err) {
    m.textContent = "Nu s-a salvat: " + (err?.message || err?.code || "");
  } finally {
    APPLYING = false;
    renderAuto();
    document.querySelectorAll("[data-apply]").forEach((x) => (x.disabled = false));
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-apply]");
  if (!b || !S.db || APPLYING || !S.loaded.clips) return;
  const p = PROPS[+b.dataset.apply];
  withLock(async () => {
    const nid = await applyChange(p, "aplicat din laborator");
    b.textContent = "Aplicat ca " + nid.toUpperCase();
    return "Aplicat ca " + nid.toUpperCase() + ".";
  });
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-undo]");
  if (!b || !S.db || APPLYING || !S.loaded.clips) return;
  const ce = S.changelog.find((x) => x.id === b.dataset.undo);
  if (!ce || ce.undoneAt) return;
  withLock(async () => {
    const nid = await undoChange(ce);
    return "Anulat; ponderile sunt acum " + nid.toUpperCase() + ". Totul rămâne în jurnal.";
  });
});
document.addEventListener("change", async (e) => {
  if (e.target.id !== "autoApply" || !S.db) return;
  const v = e.target.checked;
  try {
    await S.db.doc("meta/current").update({ autoApply: v });
    $("#applyMsg").textContent = v
      ? "Pornit: se îmbunătățește singur, cu dovadă."
      : "Oprit: doar propune.";
    S.meta = { ...S.meta, autoApply: v };
    e.target.blur();
    renderAuto();
  } catch (err) {
    e.target.checked = !v;
    $("#applyMsg").textContent = "Nu s-a salvat: " + (err?.message || "");
  }
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-sapply],[data-sreject]");
  if (!b || !S.db || APPLYING) return;
  if (!S.loaded.clips) return;
  const id = b.dataset.sapply || b.dataset.sreject;
  const p = S.props.find((x) => x.id === id);
  if (!p || propState(p) !== "propusă") return;
  withLock(async () => {
    if (b.dataset.sapply) {
      const nid = await applyChange(
        { k: p.key, mode: p.mode, to: p.to ?? null, what: p.what, ev: p.ev, n_key: p.n_key },
        "propus de verificarea automată, aplicat din laborator",
      );
      if (S.props.find((x) => x.id === id)?.status === "propusă")
        await S.db
          .doc("proposals/" + id)
          .update({ status: "aplicată", appliedAs: nid, decidedAt: today() });
      return "Aplicat ca " + nid.toUpperCase() + ".";
    }
    await S.db
      .doc("proposals/" + id)
      .update({ status: "respinsă", decidedAt: today(), n_key: keyN(p.key, p.n_key) });
    return "Propunerea a fost respinsă și rămâne în istoric.";
  });
});
