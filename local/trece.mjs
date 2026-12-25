// Trece un material prin tot filtrul Nous, singur, fără pagină: îl cheamă serverul de pe calculator (POST /api/trece) sau
// orice program care face texte pentru oameni. Întoarce varianta mai puternică și de ce prinde. Pentru orice altceva (un plan,
// o campanie, o socoteală, o întrebare) e chatul întreg: chat.mjs, POST /api/chat.
export const eroare = (code, message, text) =>
  Object.assign(new Error(message), { code, ...(text ? { text } : {}) });

/* aceeași citire îngăduitoare ca în pagină: tot textul, un bloc de cod sau de la prima la ultima paranteză */
export function obiectul(text) {
  const bloc = /```(?:json)?\s*([^]*?)```/i.exec(text)?.[1];
  const taie = text.includes("{") ? text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1) : "";
  for (const t of [text, bloc, taie])
    try {
      const v = t?.trim() ? JSON.parse(t) : null;
      if (v && typeof v === "object") return v;
    } catch {
      /* următoarea încercare */
    }
  return null;
}

// Din „întreabă modelul” face unealta pe care o așteaptă pagina. `intreaba({messages, images, tier, obiect}, {signal, onText})`
// întoarce { text, taiat }.
export function cuModel(intreaba, { vede = false, signal, scurt = false } = {}) {
  const una = async (input, o = {}, obiect = false) => {
    const messages = typeof input === "string" ? [{ role: "user", content: input }] : input;
    const { text, taiat } = await intreaba(
      { messages, images: vede ? (o.images ?? []) : [], tier: o.modelTier ?? "default", obiect },
      { signal, onText: o.onText },
    );
    if (!text.trim()) throw eroare("empty_completion", "răspunsul a venit gol");
    return { text, truncated: !!taiat };
  };
  const sample = (input, o) => una(input, o);
  sample.json = async (input, o) => {
    const { text, truncated } = await una(input, o, true);
    const v = truncated ? null : obiectul(text);
    if (!v) throw eroare("invalid_json", "răspunsul n-are forma cerută", text);
    return v;
  };
  sample.limits = async () => ({
    images: vede ? { maxCount: 4, maxInputBytes: 20_000_000 } : null,
    modelTiers: ["quick", "default", "complex"],
    scurt,
  });
  return sample;
}

const text = (v) => (typeof v === "string" ? v.trim() : v == null ? "" : String(v).trim());
const azi = () => new Date().toLocaleDateString("sv-SE");
const inceput = () => ({
  at: new Date().toLocaleString("ro-RO"),
  atISO: new Date().toISOString(),
  version: "general-1",
  state: {},
});

// Ce trimite programul. Numele sunt cele din `npm run filtru`, ca să nu fie două feluri de a spune același lucru.
function docul(P, fel, c) {
  const nume = text(c.nume) || text(c.titlu) || text(c.text).split(/\s+/).slice(0, 7).join(" ");
  const de_baza = { name: nume, day: azi(), source: "local", draft: true, analysis: inceput() };
  if (fel === "film") {
    if (!text(c.titlu)) throw eroare("invalid_request", "la un film spune și titlul („titlu”)");
    return {
      ...de_baza,
      slug: P.filmSlug(c.titlu, azi()),
      format: "film",
      name: c.titlu,
      title: c.titlu,
      kind: text(c.fel_film) || "istorie",
      raw: c.text,
      real: {},
      links: [],
      web: false,
      ...(c.cuvant ? { keyword: c.cuvant } : {}),
    };
  }
  if (fel === "clip")
    return {
      ...de_baza,
      slug: `clip-${P.adSlug(nume) || "fara-nume"}`,
      kind: text(c.fel_clip) || "educational",
      real: {},
      links: [],
      platforms: c.platforme ?? ["tiktok", "instagram", "youtube", "facebook"],
      ...(c.cuvant ? { keyword: c.cuvant } : {}),
    };
  const pret = c.pret ?? {};
  return {
    ...de_baza,
    slug: `ad-${P.adSlug(nume) || "fara-nume"}`,
    format: "ad",
    kind: fel,
    what: text(c.vand) || text(c.ce),
    head: text(c.titlu),
    raw: c.text ?? "",
    then: text(c.pas),
    search: text(c.cauta),
    page: text(c.pagina),
    proof: text(c.dovezi),
    price: Object.fromEntries(
      Object.entries({
        now: pret.acum,
        old: pret.taiat,
        min30: pret.minim30,
        ship: pret.livrare,
        end: pret.pana,
      })
        .filter(([, v]) => v != null && v !== "")
        .map(([k, v]) => [k, String(v)]),
    ),
    confirm: Object.fromEntries((c.adevarat ?? []).map((k) => [k, true])),
    platforms: c.platforme ?? ["meta"],
    images: [],
    pics: c.imagini?.length ?? 0,
    tests: [],
  };
}

// `scurt` face doar ce duce la varianta nouă; `tot` trece și prin toate legile, sfaturi și oamenii simulați.
const PASI = {
  reclama: async (P, ctx, tot) => {
    if (tot) return P.runAd(ctx);
    P.stepRulesR(ctx);
    if (ctx.pack) await P.stepLookR(ctx);
    await P.stepClaims(ctx);
    await P.stepRewriteR(ctx);
  },
  clip: async (P, ctx, tot) => {
    P.stepRules(ctx);
    await P.stepSheet(ctx);
    await P.stepJudge(ctx);
    P.applyLoop(ctx);
    if (tot) {
      await P.stepPsych(ctx);
      await P.stepAdvice(ctx);
    }
    await P.stepRewrite(ctx);
    if (tot) await P.stepPanel(ctx);
  },
  film: async (P, ctx, tot) => {
    if (tot) return P.runFilm(ctx);
    P.stepRulesF(ctx);
    await Promise.all([P.stepMapF(ctx), P.stepJudgeF(ctx)]);
    await P.stepOpenF(ctx);
    await P.stepPackF(ctx);
  },
};

// P = filtrul încărcat pentru trecerea asta (unelte/motor.mjs); sample = cuModel(…). `spune(pas, stare, vorbe)` anunță pașii.
export async function analiza(P, cerere, sample, { spune, tot = false } = {}) {
  const material = text(cerere?.text);
  if (!material && !cerere?.imagini?.length) throw eroare("invalid_request", "lipsește textul");
  const feluri = ["clip", "film", ...P.R_KINDS.map(([nume]) => nume)];
  const fel = text(cerere.fel) || P.hGuess(material, 0) || "altceva";
  if (!feluri.includes(fel))
    throw eroare("invalid_request", `nu cunosc felul „${fel}”; sunt: ${feluri.join(", ")}`);
  const doc = docul(P, fel, { ...cerere, text: material });
  P.S.sample = sample;
  P.S.noCache = true;
  let ctx;
  if (fel === "clip") {
    const chk = P.checkScript(material, { keyword: doc.keyword, platforms: doc.platforms });
    if (!chk.n) throw eroare("invalid_request", "n-am găsit nicio propoziție în text");
    P.clipPut(doc, chk, material);
    ctx = P.mkCtx(doc, { chk, live: false });
  } else if (fel === "film") {
    if (!P.parseFilm(material).n)
      throw eroare("invalid_request", "n-am găsit nicio propoziție în text");
    ctx = P.mkCtxF(doc, {});
  } else {
    const blobs = (cerere.imagini ?? []).slice(0, 4);
    ctx = P.mkCtxR(doc, {
      pack: blobs.length && (await sample.limits()).images ? { blobs, note: "" } : null,
    });
  }
  ctx.live = false;
  const st = ctx.st;
  ctx.st = (k, s, m) => {
    st(k, s, m);
    spune?.(k, s, doc.analysis.state[k].m);
  };
  await PASI[fel === "clip" || fel === "film" ? fel : "reclama"](P, ctx, tot);
  return { doc, fel };
}
export const trece = async (...cu) => {
  const { doc, fel } = await analiza(...cu);
  return raspuns(cu[0], doc, fel);
};

// Ce primește programul care a cerut: varianta gata de pus, motivul, ce mai știe doar omul și ce n-a mers.
function raspuns(P, doc, fel) {
  const c = P.hCard(doc);
  const lege = (l) => (l ? { id: l.id, titlu: l.t, statut: l.w } : null);
  const v = c.noua;
  return {
    fel,
    nume: c.nume,
    varianta: v?.copie ?? "",
    ...(v?.film?.final ? { final: v.film.final } : {}),
    // A câștigat textul omului: s-au reparat doar locurile slabe.
    a_ramas_textul_tau: !!v?.own,
    alte_variante: (v?.alte ?? []).map((x) => x.copie),
    de_ce_prinde: c.prinde ? { text: c.prinde.t, lege: lege(c.prinde.lege) } : null,
    de_stiut: c.stiut,
    de_facut_de_mana: c.mana,
    intreaba_omul: c.intreb?.q ?? "",
    fisa: P.hCardText(c),
    n_a_mers: Object.entries(doc.analysis.state)
      .filter(([, x]) => x?.s === "err")
      .map(([pas, x]) => ({ pas, de_ce: x.m })),
  };
}
