// Chatul Nous, fără pagină: același mesaj pe care l-ai scrie în căsuță, același răspuns. Îl cheamă serverul de pe calculator
// (POST /api/chat), comanda `npm run treaba` și orice program care vrea un plan, o campanie, mesajele unui magazin, un text,
// o socoteală sau un răspuns din legi. Ce gândește e chiar codul paginii (unelte/motor.mjs); aici se pun întrebarea și
// materialele, iar răspunsul se întoarce ca text.
//
// Din alt program de pe calculator, cât e pornit Nous (portul e cel din browser):
//   curl -N http://127.0.0.1:8123/api/chat -H "content-type: application/json" -d "{\"mesaj\":\"vând cu 45, mă costă 14\"}"
// Vine câte un rând JSON la fiecare pas, {"pas":"Scriu trei variante…"}, iar la urmă {"gata":{…}} sau {"error":{…}}.
//
// Ce primește; din tot, doar `mesaj` e obligatoriu:
//   mesaj        ce ai scrie în căsuță: „fă-mi un plan de postări pe două săptămâni pentru florăria mea”
//   fisiere      [{ nume, text }]: materialul lung (o vorbire, o pagină, un script)
//   inainte      ce s-a vorbit deja: ce a întors chatul la „mesajul”, unul după altul, sau [{ rol: "om" | "nous", text }]
//   despre_mine  ce știe Nous numai despre omul ăsta: ["la noi nu cerem nimic la sfârșitul clipului"]; nespus, serverul
//                ia ce ține minte pagina
//   imagini      cel mult 4, ca data:image/…, doar dacă modelul vede
//   fel          ce vrei, dacă știi: plan, campanie, harta, taieturi… sau ce e materialul: clip, film, reclama-text…
//   cui, unde    la un text nou: cine îl citește și unde îi apare
//   pas          tot acolo: ce să facă după ce îl citește
//   despre       la idei: ce face omul
//   tot          true: un material trece și prin toate legile, sfaturile și oamenii simulați, ca în pagină; altfel, doar prin ce
//                duce la varianta nouă, ca la /api/trece
// `fel`, `cui`, `unde`, `pas` și `despre` scutesc câte o întrebare pentru model.
//
// Un AI de pe calculator poate lucra și o oră. Cine nu mai vrea să aștepte închide legătura: lucrul se oprește și vine rândul
// celorlalți. Nimic din ce s-a cerut nu se scrie pe disc.
//
// Ce întoarce:
//   fel, inteles ce a înțeles: "plan", „un plan de postări”
//   stare        "gata"; "cere", când mai lipsește ceva de la om; "oprit" sau "gresit"
//   text         tot răspunsul, ca în pagină, în Markdown
//   texte        doar textele gata de copiat
//   de_completat ce lipsește din ele, de la „[de completat: …]”
//   de_verificat ce a prins calculatorul: fapte pe care omul nu le-a spus, ce n-a mers
//   legi         pe ce se sprijină, cu cât de sigură e fiecare
//   mesajul      mesajul întreg, pentru programe; pus la `inainte`, discuția merge mai departe
import { analiza, eroare } from "./trece.mjs";

/* ---------- din ce arată pagina, text ---------- */
const SEMNE = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", nbsp: " " };
const curat = (s) => s.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, k) => SEMNE[k]);
const SINGURE = new Set("br img input hr rect".split(" "));
/* butoanele, căsuțele și desenele n-au ce căuta într-un text; ce e de completat se spune separat */
const FARA = new Set("button input select textarea form svg img canvas style script".split(" "));
const FARA_CLASA = /\b(?:goluri|chips|jobs)\b/;
const BLOC = new Set(
  "div section article p ul ol li dl dt dd h1 h2 h3 h4 h5 table details summary pre blockquote".split(
    " ",
  ),
);
const are = (n, clasa) => ` ${n.clasa} `.includes(` ${clasa} `);
const cauta = (n, da) => (n.copii ?? []).some((x) => da(x) || cauta(x, da));
const gataDeCopiat = (n) => are(n, "newtext") || n.tag === "pre";

function arbore(html) {
  const sus = { tag: "div", clasa: "", copii: [] };
  const drum = [sus];
  for (const [, inchide, tag, atribute, text] of html.matchAll(
    /<(\/?)([a-z][a-z0-9]*)((?:"[^"]*"|[^>"])*)>|([^<]+)/gi,
  )) {
    if (text !== undefined) drum.at(-1).copii.push(curat(text));
    else if (inchide) {
      const i = drum.findLastIndex((n) => n.tag === tag);
      if (i > 0) drum.length = i;
    } else {
      const ia = (nume) => new RegExp(`\\s${nume}="([^"]*)"`).exec(atribute)?.[1] ?? "";
      const nod = {
        tag,
        clasa: ia("class"),
        href: curat(ia("href")),
        ascuns: /\s(?:hidden(?:[\s=]|$)|aria-hidden="true")/.test(atribute),
        copii: [],
      };
      drum.at(-1).copii.push(nod);
      if (!SINGURE.has(tag)) drum.push(nod);
    }
  }
  return sus;
}
const sare = (n) =>
  n.ascuns ||
  (FARA.has(n.tag) && !are(n, "ref")) ||
  FARA_CLASA.test(n.clasa) ||
  (n.tag === "label" && cauta(n, (x) => FARA.has(x.tag)));

/* un text de copiat rămâne literă cu literă */
const intreg = (n) =>
  n.copii
    .map((x) =>
      typeof x === "string"
        ? x
        : x.tag === "br"
          ? "\n"
          : sare(x)
            ? ""
            : BLOC.has(x.tag)
              ? `${intreg(x)}\n\n`
              : intreg(x),
    )
    .join("");
function rand(n) {
  if (typeof n === "string") return n.replace(/\s+/g, " ");
  if (n.tag === "br") return "\n";
  if (sare(n)) return "";
  const t = n.copii.map(rand).join("");
  if (!t.trim()) return t && " ";
  if (are(n, "ref")) return `[${t.trim()}]`;
  if (n.tag === "b") return `**${t.trim()}**${/\s$/.test(t) ? " " : ""}`;
  if (n.tag === "a" && /^https?:/.test(n.href)) return `[${t.trim()}](${n.href})`;
  if (n.tag !== "span") return t;
  /* în pagină, bucățile unui rând stau despărțite din desen: cele mici ajung aici între paranteze, restul, printr-un spațiu */
  return `${LOC}${are(n, "small") && !/^\s*\(/.test(t) ? `(${t.trim()})` : t}${LOC}`;
}
const LOC = "\u2060";
const netezit = (s) =>
  s
    .replace(new RegExp(`${LOC}+(?=[.,;:!?)”])|(?<=[(„])${LOC}+`, "g"), "")
    .replaceAll(LOC, " ")
    .replace(/[ \t\u00a0]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    /* aici nu e nimic de apăsat */
    .replace(
      /; apasă ca să [^:.\n]*|(?:Apasă (?:pe (?:un rând|fiecare rând|asistent)|„Vezi tot”)|Aici bifele)[^.\n]*\. ?/g,
      "",
    )
    .trim();
/* bucățile unui loc din pagină, fiecare despărțită de un rând gol; textele de copiat se strâng în `texte` */
function bucati(n, texte) {
  const out = [];
  let linie = "";
  const pune = (b) => {
    if (netezit(linie)) out.push(netezit(linie));
    linie = "";
    out.push(...b.filter(Boolean));
  };
  for (const x of n.copii) {
    if (typeof x === "string" || (!BLOC.has(x.tag) && !cauta(x, (y) => BLOC.has(y.tag)))) {
      linie += rand(x);
      continue;
    }
    /* „Vezi toată legea” duce la alt ecran */
    if (sare(x) || (x.tag === "p" && x.copii.length === 1 && x.copii[0].href?.startsWith("#")))
      continue;
    if (gataDeCopiat(x)) {
      const t = intreg(x)
        .replace(/\n{3,}/g, "\n\n")
        .trim();
      texte.push(t);
      pune([`\`\`\`\n${t}\n\`\`\``]);
    } else if (/^h\d$/.test(x.tag)) pune([`${"#".repeat(+x.tag[1])} ${netezit(rand(x))}`]);
    else if (x.tag === "summary" || x.tag === "dt")
      pune([`**${netezit(rand(x)).replaceAll("**", "")}**`]);
    else if (x.tag === "ul" || x.tag === "ol") pune([lista(x, texte)]);
    else if (x.tag === "table") pune([tabel(x)]);
    else pune(bucati(x, texte));
  }
  pune([]);
  return out;
}
/* un rând lung, cu titlu sau cu un text de copiat în el, nu stă bine într-o listă: rămâne pe toată lățimea */
function lista(n, texte) {
  const L = n.copii.filter((x) => x.tag === "li");
  const mare = L.some((x) => cauta(x, (y) => gataDeCopiat(y) || /^h\d$/.test(y.tag)));
  return L.map((x, i) => {
    const b = bucati(x, texte);
    const semn = n.tag === "ol" ? `${i + 1}.` : "-";
    /* „1. (1 · 0 s)”: numărul e deja în față */
    if (n.tag === "ol") b[0] = b[0]?.replace(`(${i + 1} · `, "(");
    if (mare)
      return [n.tag === "ol" && b[0]?.startsWith("```") && semn, ...b].filter(Boolean).join("\n\n");
    return `${semn} ${b.join("\n").replace(/\n/g, `\n${" ".repeat(semn.length + 1)}`)}`;
  }).join(mare ? "\n\n" : "\n");
}
function tabel(n) {
  const randuri = [];
  const ia = (x) => {
    if (x.tag === "tr")
      randuri.push(x.copii.filter((c) => c.tag).map((c) => netezit(rand(c)).replace(/\n/g, " ")));
    else x.copii?.forEach(ia);
  };
  ia(n);
  const [cap, ...rest] = randuri.map((r) => `| ${r.join(" | ")} |`);
  return [cap, `|${" --- |".repeat(randuri[0]?.length ?? 0)}`, ...rest].join("\n");
}
export function caText(html) {
  const texte = [];
  const text = bucati(arbore(html), texte).join("\n\n");
  return { text, texte };
}
/* rândurile de atenție ale paginii, câte unul */
function atentie(n) {
  if (typeof n === "string" || sare(n)) return [];
  return are(n, "warn") ? [netezit(rand(n))] : n.copii.flatMap(atentie);
}

/* ---------- discuția ---------- */
/* rândurile de pe Windows, ca în căsuța din pagină */
const sirul = (v, n) => (typeof v === "string" ? v.replace(/\r\n?/g, "\n").trim().slice(0, n) : "");
/* cât încape într-un mesaj al paginii */
export const MULT = 200_000;
/* materialul din fișiere, unul după altul */
const lipitul = ({ fisiere }) =>
  (Array.isArray(fisiere) ? fisiere : [])
    .map((f) => ({ nume: sirul(f?.nume, 120), text: sirul(f?.text, Infinity) }))
    .filter((f) => f.text)
    .map((f, _, L) => (L.length > 1 && f.nume ? `${f.nume}\n${f.text}` : f.text))
    .join("\n\n");
/* cererea, apoi materialul, cum le-ar fi pus omul în căsuță */
const mesajul = (om, lipit) =>
  om && lipit
    ? `${/[?:]$/.test(om) ? om : `${om.replace(/[.!\s]+$/, "")}:`}\n${lipit}`
    : om || lipit;
/* ce s-a vorbit înainte: mesaje întregi, întoarse de chat, sau doar cine ce a zis */
function deDinainte(P, inainte) {
  const L = [];
  const pas = (x) => L.push({ n: L.length + 1, fel: "intrebare", stare: "gata", ...x });
  for (const x of Array.isArray(inainte) ? inainte : []) {
    if (x?.stare) {
      pas({ ...x, n: undefined });
      L.at(-1).n = L.length;
      if (x.document) P.hKeepDoc(x.document);
    } else if (x?.rol === "nous" && L.length) L.at(-1).spus = sirul(x.text, 12_000);
    else if (sirul(x?.text, 1)) pas({ om: sirul(x.text, MULT) });
  }
  P.H.talk = P.hReadTalk({ id: "dinainte", titlu: "Dinainte", mesaje: L.slice(-40) });
}
const documentul = (P, ref = "") => {
  const [col, slug] = ref.split("/");
  return P.S[col]?.find?.((d) => d.slug === slug);
};

// P = Nous încărcat pentru mesajul ăsta (unelte/motor.mjs); sample = cuModel(…) sau null, fără niciun AI.
// `spune(vorbe, gata, din)` anunță pașii. `scurt` = cine cheamă e el însuși un AI bun: ce se vede limpede din vorbe nu se mai
// întreabă.
export async function chat(P, cerere, sample, { spune, scurt = false } = {}) {
  const lipit = lipitul(cerere ?? {});
  const om = mesajul(sirul(cerere?.mesaj, Infinity), lipit);
  const imagini = (cerere?.imagini ?? []).slice(0, 4);
  if (!om && !imagini.length) throw eroare("invalid_request", "lipsește mesajul");
  if (om.length > MULT)
    throw eroare(
      "prompt_too_large",
      "Textul e prea lung pentru o singură dată. Împarte-l în două.",
    );
  const { mesaj = "", fel } = cerere;
  if (fel && !P.hFmt(fel) && !P.H_TREBI.get(fel)?.face && fel !== "intrebare")
    throw eroare("invalid_request", `nu cunosc felul „${fel}”`);
  P.S.sample = sample;
  P.S.noCache = true;
  P.S.imgLim = await sample?.limits();
  P.S.spune = spune;
  P.S.capsReady();
  P.S.car.gata();
  P.S.legiPeScurt = scurt;
  P.euPune({
    randuri: (Array.isArray(cerere.despre_mine) ? cerere.despre_mine : []).map((x) =>
      typeof x === "string" ? { t: x, mereu: true } : x,
    ),
  });
  deDinainte(P, cerere.inainte);
  /* materialul merge prin același filtru ca la /api/trece */
  P.S.filtru = async (t) => {
    const { text } = P.hUnlink(P.hStrip(t.om, t.cerere), P.hFmt(t.fel));
    t.nume ||= P.hNameFrom(text, t.fel);
    const { doc } = await analiza(
      P,
      {
        fel: t.fel,
        text,
        nume: t.nume,
        titlu: t.fel === "film" ? t.nume : "",
        vand: t.ce,
        pas: t.pas,
        cauta: t.cauta,
        pagina: t.pagina,
        fel_clip: t.sub,
        fel_film: t.sub,
        imagini,
      },
      sample,
      { tot: cerere.tot === true, spune: (_, stare, vorbe) => stare === "run" && spune?.(vorbe) },
    );
    P.hKeepDoc(doc);
    P.hTook(t, doc);
  };
  const cu = { imgs: imagini.map((blob) => ({ blob })) };
  /* la un semn că omul e la greu, mesajul ia drumul lui întreg */
  if (!P.faraScurtatura(lipit ? mesaj : om, om)) {
    const job =
      P.treabaNumita(fel, om, mesaj, lipit) ||
      (scurt &&
        sample &&
        !fel &&
        !imagini.length &&
        (P.hTreabaCeruta(null, om) ||
          (lipit && P.hTreabaLanga(mesaj, P.hGuess(lipit, 0) || "clip", lipit))));
    const ales = sample && P.alesDinainte(om, cerere, lipit);
    if (job) Object.assign(cu, { fel: "intrebare", job });
    else if (ales) Object.assign(cu, { fel: "intrebare", ales });
    else if (fel) cu.fel = P.H_TREBI.has(fel) ? "intrebare" : fel;
    /* cine cheamă dintr-o sesiune cere ceva, nu aduce un material în locul cererii: nu se mai întreabă ce e */
    else if (scurt && sample && !lipit && !imagini.length && !P.hSigns(om)) cu.fel = "intrebare";
  }
  return raspunsul(P, await P.hSend(om, cu));
}

function raspunsul(P, t) {
  const html = P.hBody2(t);
  /* la numerele de ajutor nu se adaugă nimic */
  const { text, texte } = t.ajutor && !t.fel ? { text: P.helpNow, texte: [] } : caText(html);
  const [fel, inteles] = P.ceAInteles(t);
  const doc = documentul(P, t.doc);
  const legi = (t.legi ?? []).map((id) => ({ id, ...P.dinCe(id) })).filter((x) => x.titlu);
  return {
    fel,
    inteles,
    stare: t.stare,
    text,
    texte,
    /* la un text cu variante, doar ce lipsește din cel ales */
    de_completat: P.goluri(
      t.scris ? [t.scris.main, ...t.scris.more].map((x) => x.t).join("\n") : text,
    ),
    de_verificat: atentie(arbore(html)),
    legi,
    mesajul: JSON.parse(JSON.stringify({ ...t, ales: undefined, ...(doc && { document: doc }) })),
  };
}
