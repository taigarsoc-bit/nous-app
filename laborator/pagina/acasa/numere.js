/* ---------- cifrele din mesaj, socotite aici ---------- */
/* Un AI greșește ușor la socoteli și crede orice diferență care arată bine. Aici numără calculatorul, cu aceleași praguri ca la
   testele din „Pas cu pas”; AI-ul primește concluzia gata și doar o explică. */
const HN_NR =
  "(?<!\\d)(\\d{1,3}(?:[. ]\\d{3})+|\\d+[.,]\\d{1,2}(?=\\s*(?:mii|k|mil(?:ioane)?|m)\\b)|\\d+)(?:\\s*(mii|k|mil(?:ioane)?|m)\\b)?";
const HN_VAZUT =
  "(?:de\\s+)?(?:afi[sș][aă]ri|vizualiz[aă]ri|vizion[aă]ri|views|impresii|vizit(?:e|atori)|oameni|persoane|trimise|mesaje trimise|e-?mailuri trimise|au v[aă]zut(?:-o)?|v[aă]zut[ae]?)";
const HN_FACUT =
  "(?:de\\s+)?(?:clicuri|click-?uri|ap[aă]s[aă]ri|comenzi|cump[aă]r[aă]turi|v[aâ]nz[aă]ri|r[aă]spunsuri|mesaje primite|[iî]nscrieri|program[aă]ri|telefoane|au (?:cump[aă]rat|comandat|ap[aă]sat|r[aă]spuns|sunat|scris))";
const hnNr = (n, k = "") => {
  /* „1,2 mii” are zecimale, „1.200” are mii */
  const x = Number(
    /^\d+[.,]\d{1,2}$/.test(n) ? String(n).replace(",", ".") : String(n).replace(/[. ]/g, ""),
  );
  return Math.round(/^(?:mii|k)$/i.test(k) ? x * 1000 : /^m/i.test(k) ? x * 1e6 : x);
};
const hnRo = (x, z = 0) =>
  x.toLocaleString("ro-RO", { maximumFractionDigits: z, minimumFractionDigits: 0 });
/* câte la sută: „3 din 100”, „0,4 din 100” */
const hnDin100 = (f, v) => `${hnRo((100 * f) / v, f / v < 0.1 ? 1 : 0)} din 100`;
/* [{ v: câți au văzut, f: câți au făcut }], în ordinea din mesaj */
function hnPerechi(text) {
  const t = String(text ?? ""),
    direct = [
      ...t.matchAll(new RegExp(`${HN_NR}\\s+(?:[\\p{L}-]+\\s+){0,3}?din\\s+${HN_NR}`, "giu")),
    ]
      .map((m) => ({ f: hnNr(m[1], m[2]), v: hnNr(m[3], m[4]) }))
      /* „9 din 10 clienți” e o vorbă, nu o măsurătoare */
      .filter((x) => x.v >= 30 && x.f <= x.v);
  if (direct.length) return direct;
  const all = (what) =>
      [...t.matchAll(new RegExp(`${HN_NR}\\s+${what}`, "giu"))].map((m) => ({
        at: m.index,
        n: hnNr(m[1], m[2]),
      })),
    seen = all(HN_VAZUT),
    did = all(HN_FACUT);
  return seen.length && seen.length === did.length
    ? seen.map((x, i) => ({ v: x.n, f: did[i].n })).filter((x) => x.v >= 30 && x.f <= x.v)
    : [];
}
/* „vizualizări: 1200, 800, 15.000 și 900” sau „am făcut 300, 12 mii, 450 de vizualizări” */
function hnSir(text) {
  const nr =
      "(?<!\\d)(?:\\d{1,3}(?:\\.\\d{3})+|\\d+[.,]\\d{1,2}\\s*(?:mii|k)\\b|\\d+(?:\\s*(?:mii|k)\\b)?)",
    m = new RegExp(`(?:(?:${nr})\\s*(?:,|;|/|[sș]i)\\s*){2,}(?:${nr})`, "iu").exec(
      String(text ?? ""),
    );
  if (!m || !/vizual|vizion|views|afi[sș]/iu.test(text)) return [];
  return [
    ...m[0].matchAll(
      /(\d{1,3}(?:\.\d{3})+|\d+[.,]\d{1,2}(?=\s*(?:mii|k)\b)|\d+)(?:\s*(mii|k)\b)?/giu,
    ),
  ].map((x) => hnNr(x[1], x[2]));
}
const HN_CARE = ["Prima", "A doua"];
function hnDoua([a, b]) {
  const { fel } = abVerdict({ a, b }),
    [x, y] = [a.f / a.v, b.f / b.v],
    best = y > x ? 1 : 0,
    [hi, lo] = best ? [b, a] : [a, b],
    D = douaProportii({ facut: hi.f, vazut: hi.v }, { facut: lo.f, vazut: lo.v }),
    need = lo.f && D.relativ ? catiTrebuie(lo.f / lo.v, D.relativ) : null,
    who = HN_CARE[best];
  return [
    `Prima: ${hnRo(a.f)} din ${hnRo(a.v)}, adică ${hnDin100(a.f, a.v)}. A doua: ${hnRo(b.f)} din ${hnRo(b.v)}, adică ${hnDin100(b.f, b.v)}.`,
    x === y
      ? "Au ieșit la fel."
      : D.relativ == null
        ? `${who} are ceva, cealaltă nimic.`
        : `${who} e cu ${hnRo(100 * D.relativ)}% peste cealaltă. Dacă s-ar repeta, diferența adevărată ar putea fi oriunde între ${hnRo(100 * D.interval[0])}% și ${hnRo(100 * D.interval[1])}%.`,
    {
      regula: `Concluzia: ${who.toLowerCase()} e mai bună, destul de sigur. Merită repetat o dată, pe alt material.`,
      semn: `Concluzia: un semn că ${who.toLowerCase()} e mai bună, nu o dovadă. Poate fi și noroc.`,
      nimic:
        "Concluzia: din cifrele astea nu se poate spune care e mai bună. Diferența poate fi doar noroc.",
      "nu-conteaza": "Concluzia: au mers practic la fel. Schimbarea dintre ele nu contează mult.",
    }[fel],
    fel === "regula" || fel === "nu-conteaza" || !need
      ? ""
      : need > Math.max(a.v, b.v)
        ? `Ca să fii sigur la o diferență așa de mare, trebuie să vadă fiecare variantă cam ${hnRo(Math.ceil(need / 100) * 100)} de oameni.`
        : `Oameni au văzut destui; mai aștepți până fac pasul măcar ${R_PRAG.minim} la fiecare variantă.`,
    "Se compară cinstit doar dacă au fost arătate în aceleași zile, la oameni aleși la întâmplare; altfel contează și ziua, și ora.",
  ];
}
function hnMijloc(L, text) {
  const mid = median(L),
    top = Math.max(...L),
    yt = /youtube|shorts|\byt\b/i.test(text);
  return [
    `${L.length} rezultate: mijlocul e ${hnRo(mid)}, cel mai bun ${hnRo(top)}, adică de ${hnRo(top / mid, 1)} ori peste mijloc.`,
    top >= 3 * mid
      ? "Unul iese mult în față: pe el îl desfaci, că acolo e ceva de repetat. Media tuturor ar minți, fiindcă o trage el în sus."
      : "Niciunul nu iese limpede în față: diferențele de sub două ori sunt cele obișnuite, chiar și la același fel de clip.",
    L.length < 5
      ? "Sunt prea puține ca să tragi o concluzie despre fel; abia de la vreo cinci la fel se vede ceva."
      : yt
        ? top < 3000
          ? "Pe YouTube, când cel mai bun din primele cinci e sub 3.000, aproape niciun canal n-a mai urcat cu același fel de clip (0 din 33 și 6 din 135, în două loturi). Schimbi felul, nu te lași."
          : top > 10000
            ? "Pe YouTube, când unul din primele cinci trece de 10.000, merită să continui cu același fel (20 din 28 de canale au ajuns mai sus)."
            : ""
        : "",
    "Compari doar clipuri de aceeași vârstă, la fel de lungi și de pe aceeași rețea, la 7 zile după postare.",
  ];
}
/* rândurile pentru cine răspunde; "" când mesajul n-are cifre de comparat */
function hSocotit(text) {
  const P = hnPerechi(text),
    L = P.length ? [] : hnSir(text),
    rows =
      P.length === 2
        ? hnDoua(P)
        : P.length === 1
          ? [
              `${hnRo(P[0].f)} din ${hnRo(P[0].v)} înseamnă ${hnDin100(P[0].f, P[0].v)}.`,
              P[0].f < 20
                ? "Sunt puțini cei care au făcut pasul: câțiva în plus sau în minus ar schimba mult cifra."
                : "",
            ]
          : L.length > 2
            ? hnMijloc(L, text)
            : [];
  return rows
    .filter(Boolean)
    .map((x) => `- ${x}`)
    .join("\n");
}
