/* ---------- reclama, după ce rulează: câți oameni trebuie, ce spun cifrele, învățătura. Doar socoteală, fără Claude ---------- */
/* Pragurile sunt cele din unelte/invatat.mjs; un test le ține la fel, ca pagina și repo-ul să spună același lucru. */
const R_PRAG = { regula: 0.01, semn: 0.2, minim: 30, putine: 20, nuConteaza: 0.15 };
/* ce se poate număra, întâi ce îi folosește unui magazin; [au făcut, fac] */
const R_DID = {
  comanda: ["au comandat", "comandă"],
  clic: ["au apăsat", "apasă"],
  raspuns: ["au răspuns", "răspund"],
  oprire: ["s-au oprit", "se opresc"],
  tinere: ["au rămas", "rămân"],
  distribuire: ["au dat mai departe", "dau mai departe"],
  incredere: ["au avut încredere", "au încredere"],
  intelegere: ["au înțeles", "înțeleg"],
  amintire: ["au ținut minte", "țin minte"],
};
/* ce se numără de obicei la felul ăsta de material; omul poate alege altceva */
const rCount = (kind) => (isAny(kind) ? "raspuns" : isSearch(kind) ? "clic" : "comanda");
const R_GROW = [0.2, 0.3, 0.5, 1];
/* câți trebuie să vadă fiecare variantă ca să prinzi creșterea; null când ar trece de 100 din 100 */
const adNeed = (base, grow) => (base > 0 && base * (1 + grow) < 1 ? catiTrebuie(base, grow) : null);

const adSlug = (t) => flatR(t).trim().replace(/ /g, "-").slice(0, 60).replace(/-$/, "");
const adDay = (d) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d || ""));
  return m
    ? `${+m[3]} ${"ianuarie februarie martie aprilie mai iunie iulie august septembrie octombrie noiembrie decembrie".split(" ")[+m[2] - 1]} ${m[1]}`
    : "";
};

/* t: {ce, a:{n, v, f}, b:{n, v, f}, la, same, from, to}: v = câți au văzut-o, f = câți au făcut lucrul numărat;
   same = arătate în aceleași zile, la oameni împărțiți la întâmplare. Întoarce ce nu e bine sau null. */
function abWrong(t) {
  if (!t.ce) return "Scrie ce ai schimbat între cele două variante.";
  if (!t.a.n || !t.b.n) return "Scrie ce era varianta A și ce era varianta B.";
  for (const [k, x] of [
    ["A", t.a],
    ["B", t.b],
  ]) {
    if (!(x.v > 0)) return `Scrie câți oameni au văzut varianta ${k}.`;
    if (x.f == null)
      return `Scrie câți, dintre cei care au văzut varianta ${k}, au făcut lucrul numărat. Dacă n-a făcut nimeni, scrie 0.`;
    if (x.f > x.v)
      return `La varianta ${k} au făcut mai mulți decât au văzut. Verifică dacă n-ai inversat cifrele.`;
  }
  if (t.from && t.to && t.to < t.from) return "Ziua de sfârșit e înaintea celei de început.";
  return null;
}
/* fel: ce arată cifrele (regula, semn, nimic, nu-conteaza); stare: cât are voie să spună învățătura */
function abVerdict(t) {
  const D = douaProportii({ vazut: t.a.v, facut: t.a.f }, { vazut: t.b.v, facut: t.b.f });
  const few = Math.min(t.a.f, t.b.f),
    small = !!D.interval && D.interval[0] > -R_PRAG.nuConteaza && D.interval[1] < R_PRAG.nuConteaza,
    fel =
      D.p <= R_PRAG.regula && few >= R_PRAG.minim
        ? "regula"
        : small
          ? "nu-conteaza"
          : D.p <= R_PRAG.semn && t.a.f + t.b.f >= R_PRAG.putine
            ? "semn"
            : "nimic";
  /* două variante arătate în zile diferite sunt o comparație, nu un test: cel mult semn */
  const top = t.same ? "regula" : "semn";
  return {
    ...D,
    few,
    small,
    fel,
    best: D.z >= 0 ? "A" : "B",
    sens: fel === "nu-conteaza" ? "nu-conteaza" : D.z >= 0 ? "ajuta" : "strica",
    stare: { regula: top, "nu-conteaza": top, semn: "semn", nimic: "ipoteza" }[fel],
  };
}
/* între cât și cât e, cel mai probabil, diferența adevărată; mai puțin de zero oameni nu există */
function abRange(v) {
  if (!v.interval?.every(Number.isFinite)) return "";
  const [a, b] = v.interval.map((x) => Math.max(-100, Math.round(x * 100)));
  if (a >= 0) return `Cel mai probabil, A aduce cu ${fmt(a)}% până la ${fmt(b)}% mai mult decât B.`;
  if (b <= 0)
    return `Cel mai probabil, A aduce cu ${fmt(-b)}% până la ${fmt(-a)}% mai puțin decât B.`;
  return `Diferența adevărată poate fi oricât între „cu ${fmt(-a)}% mai puțin” și „cu ${fmt(b)}% mai mult” decât B.`;
}
const abRate = (x) => n2((x.f / x.v) * 100);
const abTimes = (p) => {
  const n = Math.max(1, Math.round(p * 100));
  return n === 1 ? "cam o dată la 100 de teste" : `cam de ${n} ${de(n)}ori la 100 de teste`;
};
/* verdictul, cu vorbele unui om */
function abSay(t, v = abVerdict(t)) {
  const did = R_DID[t.la]?.[0] || "au făcut asta";
  const line = `Cu A ${did} ${fmt(t.a.f)} din ${fmt(t.a.v)}, adică ${abRate(t.a)} la 100. Cu B, ${fmt(t.b.f)} din ${fmt(t.b.v)}, adică ${abRate(t.b)} la 100.`;
  const apart = t.same
    ? ""
    : " Nu le-ai arătat în aceleași zile, la oameni împărțiți la întâmplare, deci diferența putea veni și din altceva: ia-o ca pe un semn.";
  if (v.fel === "regula")
    return {
      cap: `Varianta ${v.best} e mai bună`,
      line,
      more: `Din întâmplare, o diferență ca asta apare cel mult o dată la 100 de teste.${v.small ? " E însă mică, sub 15%." : ""}${apart}`,
    };
  if (v.fel === "nu-conteaza")
    return {
      cap: "Nu contează pe care o alegi",
      line,
      more: `Le-au văzut destui oameni ca să se știe: diferența e sub 15%, în orice parte ar fi. Păstreaz-o pe cea mai ușor de făcut.${apart}`,
    };
  if (v.fel === "semn")
    return {
      cap: `Pare mai bună varianta ${v.best}, dar poate fi și întâmplare`,
      line,
      more: `${v.p <= R_PRAG.regula ? `Diferența e mare, dar la una dintre variante ${did} doar ${fmt(v.few)}: sub ${R_PRAG.minim} nu ne bazăm pe ea.` : `Din întâmplare, o diferență ca asta apare ${abTimes(v.p)}.`} Repetă testul înainte să hotărăști.${apart}`,
    };
  const need = adNeed((t.a.f + t.b.f) / (t.a.v + t.b.v), 0.5),
    all = t.a.f + t.b.f;
  if (all < R_PRAG.putine)
    return {
      cap: "Prea puține cifre ca să se vadă ceva",
      line,
      more: `Cu totul, ${did} ${fmt(all)}. Sub ${R_PRAG.putine}, orice diferență poate fi întâmplare. Lasă testul să meargă mai mult sau numără ceva ce se întâmplă mai des.`,
    };
  return {
    cap: "Nu se vede nicio diferență",
    line,
    more: `Nu înseamnă că sunt la fel, ci că n-au văzut-o destui oameni.${need ? ` Ca să prinzi o diferență de 50%, fiecare variantă ar trebui văzută de vreo ${fmt(need)} ${de(need)}oameni.` : ""}`,
  };
}
/* Învățătura, ca fișier pentru invatat/reclame, după invatat/README.md. Cifrele intră doar dacă omul le vrea la vedere;
   fără ele rămâne cel mult semn: nimeni n-o poate verifica. Ziua e cea de la Greenwich, ca la uneltele din repo, altfel după miezul nopții ar fi „din viitor”. */
function abLesson(t, kind, { cifre = false, azi = new Date().toISOString().slice(0, 10) } = {}) {
  const v = abVerdict(t),
    one = (s, k) => cut(String(s).replace(/[|\r\n]+/g, " "), k),
    a = one(t.a.n, 42),
    b = one(t.b.n, 42),
    fac = R_DID[t.la]?.[1] || "fac asta",
    stare = v.stare === "regula" && !cifre ? "semn" : v.stare;
  const titlu = {
    regula: `Cu „${a}” ${fac} mai ${v.best === "A" ? "mulți" : "puțini"} oameni decât cu „${b}”`,
    semn: `Cu „${a}” pare că ${fac} mai ${v.best === "A" ? "mulți" : "puțini"} oameni decât cu „${b}”`,
    "nu-conteaza": `„${a}” sau „${b}”: ${fac} cam la fel de mulți oameni`,
    nimic: `De văzut dacă ${fac} mai ${v.best === "A" ? "mulți" : "puțini"} oameni cu „${a}” decât cu „${b}”`,
  }[v.fel];
  const when =
    t.from && t.to && t.from !== t.to
      ? `, între ${adDay(t.from)} și ${adDay(t.to)}`
      : t.from || t.to
        ? `, pe ${adDay(t.from || t.to)}`
        : "";
  const how = t.same
    ? `Le-am arătat în aceleași zile, la oameni împărțiți la întâmplare${when}.`
    : `Nu le-am arătat în aceleași zile${when ? `, ci pe rând${when}` : ""}, deci diferența putea veni și din altceva.`;
  const so = {
    regula: "Din întâmplare, o diferență ca asta apare cel mult o dată la 100 de teste.",
    semn: "Diferența poate fi și întâmplare, deci testul trebuie repetat.",
    "nu-conteaza": "Diferența, în orice parte ar fi, e sub 15%, deci nu merită alt test aici.",
    nimic: "Încă nu se vede nicio diferență: mai trebuie oameni sau o schimbare mai mare.",
  }[v.fel];
  const fields = [
    ["titlu", titlu],
    ["tema", adSlug(t.ce) || "doua-variante"],
    ["sens", v.sens],
    ["la", t.la],
    ["unde", kind],
    ["stare", stare],
    ["dovada", t.same ? "test-propriu" : "masuratori"],
    ["variante", `A = ${one(t.a.n, 160)} | B = ${one(t.b.n, 160)}`],
    ...(cifre
      ? [
          ["rezultat", `A ${t.a.f} din ${t.a.v} | B ${t.b.f} din ${t.b.v}`],
          ["cifre", "publice"],
        ]
      : t.same
        ? [["rezultat", "privat"]]
        : []),
    ["data", azi],
  ];
  return `---\n${fields.map(([k, x]) => `${k}: ${x}`).join("\n")}\n---\n\n${how} ${so}${cifre ? "" : " Cifrele rămân la noi."}\n`;
}
