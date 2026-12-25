/* ---------- locurile goale dintr-un text ---------- */
/* Ce îi trebuie cititorului și omul n-a spus stă în text ca „[de completat: câte zile]”. Îl scrie o dată, în căsuța de sub text, și
   intră singur la locul lui, fără AI; ce nu are iese cu tot cu propoziția lui. La o bucată scrisă: t0 = textul cum a ieșit, pus =
   { loc: ce a scris omul }, fara = a scos ce n-are; t e mereu textul de folosit. */
const GOL = "\\[\\s*de completat\\s*:?\\s*([^\\]]*)\\]";
const golE = (t) => new RegExp(GOL, "i").test(t);
const golNume = (x) =>
  cut(
    String(x)
      .trim()
      .replace(/[.:;]+$/, ""),
    80,
  ) || "ce lipsește";
const goluri = (t) =>
  [
    ...new Set([...String(t ?? "").matchAll(new RegExp(GOL, "gi"))].map((m) => golNume(m[1]))),
  ].slice(0, 10);
/* Trei pachete cu „Preț: [de completat: suma]” cer trei sume, nu una singură pusă de trei ori. Când același nume stă la lucruri
   diferite, își ia și numele lucrului: ce scrie înaintea celor două puncte („Limonadă: 15 lei, […]”) sau, dacă rândul e la fel la
   toate, rândul de deasupra. Numărul, adresa sau ziua rămân una: acolo e același răspuns. */
const GOL_ACELASI =
  /\b(?:numar\w*|telefon\w*|link\w*|adres\w*|site\w*|nume\w*|prenume\w*|data|ziua|ora|oras\w*|localitat\w*|magazin\w*|firm\w*|e ?mail\w*|unde|cum (?:comand|suna|te gas|va gas|se)\w*)\b/;
function golDeosebi(text) {
  const L = String(text ?? "").split("\n"),
    toate = L.flatMap((l, i) =>
      [...l.matchAll(new RegExp(GOL, "gi"))].map((m) => ({
        i,
        nume: golNume(m[1]),
        cap: (/^\W*([^:[\]]{2,40}):/.exec(l.slice(0, m.index))?.[1] || "").trim(),
        sus: cut(
          (L.slice(0, i).findLast((x) => x.trim() && !golE(x)) || "").replace(/[\s:.,;–-]+$/, ""),
          40,
        ),
      })),
    ),
    nou = new Map();
  for (const nume of new Set(toate.map((x) => x.nume))) {
    const E = toate.filter((x) => x.nume === nume),
      altele = (k) => E.every((x) => x[k]) && new Set(E.map((x) => x[k])).size === E.length;
    if (E.length < 2 || GOL_ACELASI.test(simplu(nume))) continue;
    const k = altele("cap")
      ? "cap"
      : new Set(E.map((x) => L[x.i].trim())).size === 1 && altele("sus")
        ? "sus"
        : "";
    if (k) for (const x of E) nou.set(`${x.i}:${nume}`, `${nume} (${x[k]})`);
  }
  return nou.size
    ? L.map((l, i) =>
        l.replace(new RegExp(GOL, "gi"), (m, x) => {
          const n = nou.get(`${i}:${golNume(x)}`);
          return n ? `[de completat: ${n}]` : m;
        }),
      ).join("\n")
    : String(text ?? "");
}
/* la „câte capsule pe zi”, un „2” singur devine „2 capsule pe zi” */
function golVal(nume, v) {
  const s = String(v ?? "")
      .replace(/[[\]]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 160),
    what = /^c[âa][țt][ei]\s+(\p{L}+(?:\s+pe\s+\p{L}+)?)/iu.exec(nume)?.[1];
  return what && /^\d{1,5}$/.test(s) && +s > 1 ? `${s} ${de(+s)}${what}` : s;
}
/* Fără locul gol: „200 mg pe capsulă, sub formă de […]” rămâne „200 mg pe capsulă”, „Comandă aici: […]” rămâne „Comandă aici”,
   iar o propoziție care era numai despre el iese. */
function golScoate(t) {
  const has = golE,
    /* legătura dinaintea locului pleacă odată cu el */
    legat = new RegExp(
      `(?:[,:]|\\s+(?:sub formă de|până (?:la|pe|în)|de|la|în|din|pe|cu|pentru))?\\s*${GOL}`,
      "gi",
    ),
    sentence = (s) => {
      if (!has(s)) return s;
      const end = /[.!?…]+$/.exec(s)?.[0] || "",
        parts = s.split(/(?<=[,;])\s+/),
        whole = parts.slice(0, parts.findIndex(has)).join(" "),
        keep = (words(whole).length > 2 ? whole : s.replace(legat, "")).replace(
          /[,;:.!?…\s]+$/,
          "",
        );
      /* ce rămâne trebuie să spună ceva singur: un fapt cu cifră sau un îndemn */
      return words(keep).length > 1 &&
        !has(keep) &&
        (/\d/.test(keep) || /^(?:coman|cump|sun|scri|rezerv|înscri|intr|vino|vezi)/i.test(keep))
        ? keep + (end || (/[.!?…]$/.test(s) ? "." : ""))
        : "";
    };
  return String(t)
    .split("\n")
    .map((l) =>
      has(l)
        ? l
            .split(/(?<=[.!?…])\s+/)
            .map(sentence)
            .filter(Boolean)
            .join(" ") || null
        : l,
    )
    .filter((l) => l !== null)
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
function golUmple(t0, pus = {}, fara = false) {
  const t = String(t0 ?? "").replace(
    new RegExp(GOL, "gi"),
    (m, x) => golVal(golNume(x), pus[golNume(x)]) || m,
  );
  return fara ? golScoate(t) : t;
}
/* rândurile în care a completat ceva, cu vorbele lui: de aici se știe că nu le-a adus Nous */
const golSpus = (x) =>
  Object.values(x.pus || {}).some(Boolean)
    ? String(x.t0)
        .split("\n")
        .filter(golE)
        .map((l) => golUmple(l, x.pus))
        .join("\n")
    : "";
/* ce se păstrează despre completări, verificat, când vine din bază */
function golCitit(x) {
  const t0 = typeof x?.t0 === "string" ? x.t0.slice(0, 6000) : "";
  if (!golE(t0)) return {};
  const pus = Object.fromEntries(
    goluri(t0)
      .map((k) => [k, isObj(x.pus) && typeof x.pus[k] === "string" ? golVal(k, x.pus[k]) : ""])
      .filter(([, v]) => v),
  );
  return { t0, pus, ...(x.fara === true ? { fara: true } : {}) };
}
function golHtml(t, k, x) {
  const L = goluri(x.t0 || x.t);
  if (!L.length) return "";
  const at = `${t.n}:${k}`,
    lipsesc = L.filter((n) => !x.pus?.[n]).length;
  return `<div class="goluri"><p><b>Completează aici</b> și intră singure în text:</p>${L.map(
    (n, i) =>
      `<label for="gol-${esc(at.replace(":", "-"))}-${i}">${esc(hUp(n))}</label><input id="gol-${esc(at.replace(":", "-"))}-${i}" data-h-gol="${esc(at)}" data-loc="${esc(n)}" value="${esc(x.pus?.[n] || "")}" maxlength="160" autocomplete="off">`,
  ).join(
    "",
  )}${lipsesc || x.fara ? hBtn(`data-h-gol-fara="${esc(at)}"`, x.fara ? "Pune locurile înapoi" : "Scoate ce n-am", "ghost") : ""}</div>`;
}
/* schimbă bucata și răspunsul din care se copiază; întoarce bucata, sau null când nu e */
function golPune(t, k, how) {
  const x = t?.scris && hWroteAll(t.scris)[k];
  if (!x || !golE(x.t0 || x.t)) return null;
  x.t0 ||= x.t;
  how(x);
  x.t = golUmple(x.t0, x.pus, x.fara) || x.t0;
  t.spus = hWroteText(t.scris);
  return x;
}
