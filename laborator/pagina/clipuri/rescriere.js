/* ---------- scriptul (sau textul) îmbunătățit, la final ---------- */
const genRulesScore = (rules) => {
  const g = (rules || []).filter((r) => isObj(r) && /^g\d/.test(String(r.id)));
  return { pass: g.filter((r) => r.ok).length, total: g.length, judged: g.some((r) => r.judge) };
};
function rewritePrompt(ctx) {
  const A = ctx.A;
  const P = isObj(A.psych) && Array.isArray(A.psych.items) ? A.psych.items.filter(isObj) : [];
  const miss = P.filter((x) => x.v === "nu")
    .map((x) => ({ x, e: atlasById.get(x.id) }))
    .filter((o) => o.e)
    .sort((a, b) => stRank(a.e) - stRank(b.e))
    .slice(0, 12);
  const bad = P.filter((x) => x.v === "da" && x.ok === false)
    .map((x) => ({ x, e: atlasById.get(x.id) }))
    .filter((o) => o.e);
  const words0 = ctx.chk.total;
  const maxW = Math.min(450, Math.max(Math.round(words0 * 1.15), words0 + 10));
  return `Ești editor de scripturi pentru clipuri verticale scurte și pentru texte spuse cu voce, de orice fel. Rescrie textul de mai jos ca să fie cât de bun poate fi, aplicând ce s-a găsit mai jos, în ordinea dovezii: întâi regulile platformelor și legile din studii care țin, apoi practica.
Reguli fără excepție:
- Păstrezi faptele, numele, cifrele, întâmplările și sensul autorului. Nu adaugi fapte noi. Dacă o îmbunătățire ar cere un fapt pe care nu-l ai, scrii [de verificat: ce anume] în locul lui.
- Păstrezi vocea autorului: limba, expresiile lui, persoana (I sau a III-a), tonul. Doar mai clar, mai strâns, mai ușor de spus cu voce.
- Fără salut, prezentare sau „azi vă arăt” la început; fără cereri de like, distribuiri, comentarii, etichete sau vot${Array.isArray(ctx.doc.platforms) && !ctx.doc.platforms.some((p) => p === "facebook" || p === "instagram") ? " (pe TikTok și YouTube o cerere simplă, legată de ceva adevărat, e voie)" : ""}; fără formule de final înainte de ultimele două propoziții.
- Prima propoziție: cel mult 15 cuvinte și îi spune unui străin despre ce e clipul${ctx.doc.keyword ? `; cuvântul „${ctx.doc.keyword}” apare în primele 15 cuvinte, o singură dată, natural` : ""}. Ușor de urmărit cu urechea: în medie cel mult 20 de cuvinte pe propoziție, niciuna peste 30, cel mult 3 numere într-o propoziție.
- Ce promiți la început dai în același text. Măcar un exemplu concret. Fără umplutură. Termenii grei înlocuiți sau explicați pe loc. Afirmațiile despre sănătate, bani, alegeri sau crize spun de unde vin. Dacă sperie, spune și ce poate face omul. Un mit corectat se încheie cu adevărul.
- Lungimea: cel mult ${maxW} de cuvinte (acum are ${words0}); mai scurt e bine dacă nu pierde nimic.
Felul: ${kindLabel(ctx.kind)}${ctx.dur ? `; clipul are acum ${Math.round(ctx.dur)} s` : ""}.
${ctx.seen ? `CE SE VEDE ÎN CLIP (din cadre): ${ctx.seen}\n` : ""}TEXTUL DE ACUM (propozițiile numerotate):
${scriptBlock(ctx.chk.sents)}
REGULI GENERALE CARE AU PICAT:
${
  (A.rules || [])
    .filter((r) => isObj(r) && !r.ok)
    .map((r) => `- ${r.name}${r.detail ? ` (${r.detail})` : ""} [${r.ev || "practică"}]`)
    .join("\n") || "- niciuna"
}
PSIHOLOGIA, legi care s-ar potrivi dar lipsesc (statutul studiilor):
${miss.map((o) => `- ${o.e.title} [${stOf(o.e)[0]}]: ${o.x.cum}`).join("\n") || "- niciuna găsită"}
${bad.length ? `PSIHOLOGIA, folosite într-un fel de evitat:\n${bad.map((o) => `- ${o.e.title}: ${o.x.cum}`).join("\n")}\n` : ""}${invatatPrompt("clip")}SFATURILE:
${
  (A.advice || [])
    .filter(isObj)
    .map((a) => `- ${a.what}${a.rewrite ? ` (propunere: ${a.rewrite})` : ""} [${a.evidence || ""}]`)
    .join("\n") || "- niciunul"
}
Răspunde DOAR cu JSON: {"script":[{"s":"propoziția nouă","din":[1],"schimbat":true,"de_ce":"ce ai schimbat și după ce regulă sau lege, cel mult 15 cuvinte"}],"schimbari":["cel mult 6 schimbări mari, câte o propoziție scurtă"]}
„din” = numerele propozițiilor vechi din care vine propoziția nouă ([] dacă e nouă). Pentru o propoziție lăsată neschimbată: "schimbat":false și "de_ce":"".`;
}
/* Ce aduce o propoziție nouă și nu era în textul omului: cifre, nume, citate, păreri, laude, promisiuni de sănătate. O numără calculatorul; un sens schimbat îl vede doar cine citește. */
function clipBrought(doc, s) {
  const src = [doc.name, doc.keyword, ...(Array.isArray(doc.script) ? doc.script : [])]
      .filter((x) => typeof x === "string")
      .join("\n"),
    x = newInAd({ text: src }, s),
    old = adFlat(src);
  return adBrought({
    ...x,
    health: x.health.filter((t) => !old.includes(adFlat(t).trim())),
    push: [],
    free: [],
    sure: [],
    made: [],
  });
}
async function stepRewrite(ctx) {
  const A = ctx.A;
  if (!S.sample) {
    ctx.st("rewrite", "skip", "Claude nu e disponibil aici");
    return;
  }
  if (rlStop(ctx, "rewrite")) return;
  ctx.st("rewrite", "run", "Claude rescrie textul cu tot ce s-a găsit…");
  try {
    const r = await askJSON(rewritePrompt(ctx), {
      modelTier: "default",
      onText: ({ text }) =>
        setLive(ctx, "rewrite", `Claude rescrie textul… (${text.length} caractere)`),
    });
    /* o propoziție trimisă ca neschimbată, dar care nu e în textul vechi, tot schimbată se arată */
    const asWas = new Set(ctx.chk.sents.map((x) => adFlat(x).trim()));
    const items = (Array.isArray(r?.script) ? r.script : [])
      .filter((x) => isObj(x) && typeof x.s === "string" && x.s.trim())
      .slice(0, 120)
      .map((x) => ({
        s: cut(x.s, 400),
        din: (Array.isArray(x.din) ? x.din : [])
          .map(fnum)
          .filter((v) => v != null)
          .slice(0, 6),
        schimbat: x.schimbat !== false || !asWas.has(adFlat(x.s).trim()),
        de_ce: cut(x.de_ce, 200),
      }));
    if (!items.length) throw { message: "n-a venit niciun text" };
    if (r?.__cut)
      throw { message: "textul nou a venit tăiat la mijloc, deci nu ți-l arăt ca întreg; reia-l" };
    const text = items.map((x) => x.s).join("\n");
    const chk2 = checkScript(text, {
      keyword: ctx.doc.keyword || "",
      platforms: Array.isArray(ctx.doc.platforms) ? ctx.doc.platforms : null,
    });
    const before = genRulesScore(A.rules);
    const afterText = genRulesScore(chk2.res);
    let after = afterText,
      judged = false;
    const fullBefore = (A.rules || []).filter((r) => isObj(r) && r.judge).length === G_JUDGE.length;
    if (fullBefore && !ctx.rl)
      try {
        const j = await askJSON(judgePrompt({ ...ctx, chk: chk2 }), { modelTier: "default" });
        if (isObj(j)) {
          const g = G_JUDGE.map((k) => {
            const v = String(j[k]?.r || "")
              .trim()
              .toUpperCase();
            return v === "DA" || v === "NU" ? v === "DA" : null;
          });
          if (g.every((v) => v != null)) {
            after = {
              pass: afterText.pass + g.filter(Boolean).length,
              total: afterText.total + g.length,
            };
            judged = true;
          }
        }
      } catch (err) {
        rlMark(ctx, err);
      }
    const full = judged && fullBefore;
    const bt = full ? before : genRulesScore((A.rules || []).filter((r) => !r.judge));
    A.rewrite = {
      items,
      changes: (Array.isArray(r?.schimbari) ? r.schimbari : [])
        .filter((x) => typeof x === "string")
        .slice(0, 6)
        .map((x) => cut(x, 240)),
      words: chk2.total,
      wordsBefore: ctx.chk.total,
      before: { pass: bt.pass, total: bt.total },
      after: full ? after : { pass: afterText.pass, total: afterText.total },
      judged: full,
      at: new Date().toISOString(),
    };
    ctx.st(
      "rewrite",
      "ok",
      `${items.filter((x) => x.schimbat).length} din ${items.length} ${de(items.length)}propoziții schimbate; regulile: ${A.rewrite.before.pass} din ${A.rewrite.before.total} înainte, ${A.rewrite.after.pass} din ${A.rewrite.after.total} după`,
    );
  } catch (err) {
    rlMark(ctx, err);
    ctx.st("rewrite", "err", "textul nou n-a venit: " + errMsg(err));
  }
  if (ctx.live) upd("rewrite", secRewrite(ctx.doc, true));
}
function secRewrite(doc, live) {
  const A = isObj(doc.analysis) ? doc.analysis : {};
  const R = isObj(A.rewrite) ? A.rewrite : null;
  if (!R || !Array.isArray(R.items)) return pend(A, "rewrite", live);
  const it = R.items
    .filter((x) => isObj(x) && typeof x.s === "string")
    .map((x) => ({ ...x, din: Array.isArray(x.din) ? x.din : [] }));
  const ch = it.filter((x) => x.schimbat);
  const added = new Map(ch.map((x) => [x, clipBrought(doc, x.s)]).filter(([, L]) => L.length));
  return `<p class="small">Rescris de Claude cu regulile generale, psihologia și sfaturile de mai sus. I-am cerut să-ți păstreze faptele și să scrie [de verificat] unde ar trebui unul nou. Calculatorul caută doar cifre, nume și citate noi, deci citește textul înainte să filmezi. Propozițiile schimbate sunt marcate. Nu e un „10 din 10” garantat: nicio unealtă nu ghicește vizualizările; e varianta cea mai bună după dovezile de aici.</p>
 ${added.size ? `<p class="honest small"><b>${added.size === 1 ? "O propoziție aduce" : `${added.size} ${de(added.size)}propoziții aduc`} ceva ce nu era în textul tău:</b> caută „De verificat” în lista „Propoziție cu propoziție”.</p>` : ""}
 <div class="newscript">${it.map((x) => (x.schimbat ? `<mark>${esc(x.s)}</mark>` : esc(x.s))).join(" ")}</div>
 <div class="row" style="margin:8px 0"><button class="ghost" data-copy-rewrite="${esc(doc.slug)}">Copiază textul nou</button>${S.canEdit ? `<button class="ghost" data-use-rewrite="${esc(doc.slug)}">Analizează textul nou</button>` : ""}<span class="small" data-copy-msg></span></div>
 <p class="small"><b>Regulile generale${R.judged ? "" : " care se pot număra"}:</b> ${esc(R.before?.pass)} din ${esc(R.before?.total)} la textul vechi, ${esc(R.after?.pass)} din ${esc(R.after?.total)} la cel nou. Cuvinte: ${esc(R.wordsBefore)} → ${esc(R.words)}.</p>
 ${Array.isArray(R.changes) && R.changes.length ? `<h4>Ce s-a schimbat</h4><ul>${R.changes.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}
 ${ch.length ? `<details><summary>Propoziție cu propoziție, cu motivul (${ch.length} schimbate)</summary>${ch.map((x) => `<div class="adv"><div class="r">${esc(x.s)}</div>${x.din.length ? `<div class="small">din propoziția ${esc(x.din.join(", "))}${x.din.length === 1 && Array.isArray(doc.script) && doc.script[x.din[0] - 1] ? `: <span class="o">${esc(cut(doc.script[x.din[0] - 1], 220))}</span>` : ""}</div>` : '<div class="small">propoziție nouă</div>'}${x.de_ce ? `<div class="small">${esc(x.de_ce)}</div>` : ""}${added.has(x) ? `<div class="small"><b>De verificat:</b> aduce ${esc(added.get(x).join("; "))}.</div>` : ""}</div>`).join("")}</details>` : ""}
 <details><summary>Textul nou, simplu, de copiat de mână</summary><textarea readonly rows="8" aria-label="Textul nou">${esc(it.map((x) => x.s).join("\n"))}</textarea></details>`;
}
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-copy-rewrite],[data-use-rewrite]");
  if (!b) return;
  const slug = b.dataset.copyRewrite || b.dataset.useRewrite;
  const d =
    (S.oldDoc?.slug === slug ? S.oldDoc : null) ||
    (S.liveDoc?.slug === slug ? S.liveDoc : null) ||
    (S.unsaved?.slug === slug ? S.unsaved : null) ||
    S.clips.find((c) => c.slug === slug);
  const it = d?.analysis?.rewrite?.items;
  if (!Array.isArray(it)) return;
  const text = it
    .filter(isObj)
    .map((x) => x.s)
    .join("\n");
  if (b.dataset.copyRewrite) {
    const m = b.parentElement.querySelector("[data-copy-msg]");
    try {
      await navigator.clipboard.writeText(text);
      if (m) m.textContent = "Copiat.";
    } catch {
      if (m)
        m.textContent =
          "Nu pot copia direct aici; deschide „Textul nou, simplu” de mai jos și copiază-l de acolo.";
    }
    return;
  }
  if (S.running) return;
  setFmt("clip");
  const nb = $("#newBox");
  nb.open = true;
  S.newBoxTouched = true;
  $("#nScript").value = text;
  $("#nTitle").value = (d.name || "") + " (nou)";
  $("#nKind").value = KINDS.some((k) => k[0] === d.kind) ? d.kind : "altul";
  if ($("#nKeyword")) $("#nKeyword").value = d.keyword || "";
  if (Array.isArray(d.platforms))
    document.querySelectorAll("input[name=plat]").forEach((x) => {
      x.checked = d.platforms.includes(x.value);
    });
  $("#nVideo").value = "";
  if ($("#nPosted")) $("#nPosted").checked = false;
  $("#nDay").value = today();
  $("#goNote").textContent =
    "Textul nou e pus în formular, ca ciornă. Apasă „Pornește analiza” ca să-l verifici.";
  nb.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
});
