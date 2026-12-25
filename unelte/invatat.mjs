// Citește învățăturile (invatat/**/*.md), spune cât de sus poate urca fiecare după dovada ei și găsește
// contrazicerile. Nu scrie nimic. Formatul e explicat în invatat/README.md.
import "./nod.mjs";
import fs from "node:fs";
import path from "node:path";
import { douaProportii, impreuna } from "./cifre.mjs";
import { comune, radacini } from "./cuvinte.mjs";
import { simplu } from "./simplu.mjs";

export const root = path.resolve(import.meta.dirname, "..");

export const VALORI = {
  sens: ["ajuta", "strica", "nu-conteaza", "depinde"],
  la: [
    "oprire",
    "tinere",
    "vizualizari",
    "clic",
    "comanda",
    "raspuns",
    "incredere",
    "distribuire",
    "amintire",
    "intelegere",
    "nu-se-stie",
  ],
  stare: ["ipoteza", "semn", "regula", "retras"],
  dovada: [
    "test-propriu",
    "masuratori",
    "studiu",
    "lege",
    "platforma",
    "carte",
    "practica",
    "combinata",
  ],
  statut: ["tine", "mic", "contestat", "mort"],
  hotarare: ["raman-amandoua", "castiga-prima", "castiga-a-doua", "se-testeaza", "statut-schimbat"],
  cifre: ["publice"],
  importanta: ["1", "2", "3", "4", "5"],
};
const TREAPTA = { ipoteza: 0, semn: 1, regula: 2 };
const ZI = 86400000;
// O învățătură sau o hotărâre; README.md nu e niciuna.
export const eInvatatura = (fisier) => /^invatat\/[^/]+\/.+\.md$/.test(fisier);

export const lista = (text) =>
  String(text ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
export const slug = (text) => simplu(text).replace(/ /g, "-").slice(0, 60).replace(/-$/, "");
const eZi = (text) =>
  /^\d{4}-\d{2}-\d{2}$/.test(text ?? "") && !Number.isNaN(Date.parse(`${text}T00:00:00Z`));
export const zileDeLa = (zi, azi) => Math.round((Date.parse(azi) - Date.parse(zi)) / ZI);

// Un fișier: câmpuri între două rânduri cu ---, apoi textul liber.
export function parse(text) {
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text.replace(/\r\n/g, "\n"));
  if (!match)
    return { gresit: "fișierul trebuie să înceapă cu câmpurile puse între două rânduri cu ---" };
  const campuri = {};
  for (const line of match[1].split("\n")) {
    if (!line.trim()) continue;
    const field = /^([a-z][a-z-]*):(?:\s+(.*))?$/.exec(line);
    if (!field) return { gresit: `rândul „${line}” nu are forma „camp: valoare”` };
    if (field[1] in campuri) return { gresit: `câmpul „${field[1]}” apare de două ori` };
    campuri[field[1]] = (field[2] ?? "").trim();
  }
  return { ...campuri, text: match[2].trim() };
}

function dinDosar(base, folder) {
  const dir = path.join(base, "invatat", folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md") && name !== "README.md")
    .sort()
    .map((name) => ({
      id: name.slice(0, -3),
      fisier: `invatat/${folder}/${name}`,
      segment: folder,
      ...parse(fs.readFileSync(path.join(dir, name), "utf8")),
    }));
}

export function citeste(base = root) {
  const config = JSON.parse(fs.readFileSync(path.join(base, "invatat/segmente.json"), "utf8"));
  const segmente = config.segmente;
  return {
    config,
    segmente,
    invataturi: ["general", ...Object.keys(segmente)].flatMap((name) => dinDosar(base, name)),
    decizii: dinDosar(base, "decizii"),
  };
}

const toateLocurile = (segmente) => Object.values(segmente).flatMap((item) => item.unde);
// Unde e valabilă o învățătură: ce scrie în „unde”, iar dacă nu scrie nimic, tot segmentul ei.
export const locuri = (nota, segmente) => {
  const scrise = lista(nota.unde);
  if (scrise.length) return scrise;
  return segmente[nota.segment]?.unde ?? toateLocurile(segmente);
};

// „A 36 din 1.200 | B 55 din 1.180” → [{ nume: "A", facut: 36, vazut: 1200 }, …]
export function rezultat(text) {
  return [
    ...String(text ?? "").matchAll(/(?:^|\|)\s*([A-Z])\s+([\d.]+)\s+din\s+([\d.]+)\s*(?=\||$)/g),
  ].map(([, nume, facut, vazut]) => ({
    nume,
    facut: Number(facut.replace(/\./g, "")),
    vazut: Number(vazut.replace(/\./g, "")),
  }));
}

// Cât de sus poate sta o învățătură, după dovada ei, și de ce. `toate` = celelalte învățături, pentru testele repetate.
export function plafon(nota, toate = []) {
  const { dovada } = nota;
  if (nota.la === "nu-se-stie")
    return { max: "ipoteza", de: "nu se știe încă la ce ajută: opriri, clicuri, comenzi, altceva" };
  if (dovada === "lege" || dovada === "platforma")
    return { max: "regula", de: "e regula scrisă a cuiva: legea sau platforma" };
  if (dovada === "studiu") {
    if (nota.statut === "tine") return { max: "regula", de: "studiul ține la replicare" };
    if (nota.statut === "mort")
      return nota.sens === "nu-conteaza"
        ? { max: "regula", de: "studiul a căzut: am învățat că nu contează" }
        : { max: "ipoteza", de: "studiul a căzut la replicare" };
    return nota.statut === "mic"
      ? { max: "semn", de: "efectul din studiu e mic" }
      : { max: "ipoteza", de: "studiul e contestat" };
  }
  if (dovada === "carte")
    return {
      max: "semn",
      de: "o carte povestește studii; ca să devină regulă, caută studiul din spate",
    };
  if (dovada === "practica") return { max: "semn", de: "e practică, nu a măsurat-o nimeni" };
  if (dovada === "masuratori")
    return { max: "semn", de: "e o comparație, nu un test: altceva putea face diferența" };
  if (dovada === "combinata") {
    const din = lista(nota.combina).map((id) => toate.find((other) => other.id === id));
    if (din.length < 2 || din.some((other) => !(other?.stare in TREAPTA)))
      return { max: "ipoteza", de: "nu are la „combina” cel puțin două învățături valabile" };
    const slaba = din.sort((a, b) => TREAPTA[a.stare] - TREAPTA[b.stare])[0];
    return {
      max: slaba.stare,
      de: `vine din celelalte, iar „${slaba.titlu}” e doar „${slaba.stare}”`,
    };
  }
  if (dovada === "test-propriu") return plafonTest(nota, toate);
  return { max: "ipoteza", de: "nu are dovadă" };
}

// Pragurile unui test propriu. „Regulă” cere o diferență pe care întâmplarea o dă cel mult o dată la 100 de teste și cel
// puțin 30 de oameni care au făcut lucrul numărat la fiecare variantă; altfel e doar „semn”.
// Sub 20 de rezultate cu totul nu se poate spune nimic, oricât de mare ar părea diferența.
export const PRAG = { regula: 0.01, semn: 0.2, minim: 30, putine: 20, nuConteaza: 0.15 };

const PRIVAT = "privat";

function plafonTest(nota, toate) {
  if (nota.rezultat === PRIVAT)
    return { max: "semn", de: "cifrele testului nu se văd, deci nu le poate verifica nimeni" };
  const variante = rezultat(nota.rezultat);
  if (variante.length !== 2 || variante.some((item) => !item.vazut || item.facut > item.vazut))
    return {
      max: "ipoteza",
      de: "testul nu are cifrele celor două variante („A 36 din 1200 | B 55 din 1180”)",
    };
  const [a, b] = variante;
  const test = douaProportii(a, b);
  const perechi = lista(nota.repeta)
    .map((id) => toate.find((other) => other.id === id))
    .filter((other) => other && other.tema === nota.tema && other.la === nota.la)
    .map((other) => rezultat(other.rezultat))
    .filter((pair) => pair.length === 2);
  const repetate = perechi.map(([x, y]) => douaProportii(x, y));
  const total = repetate.length ? impreuna([test, ...repetate]) : test;
  // Cine se uită la multe diferențe găsește una „mare” și din întâmplare: pragul se împarte la câte s-au comparat.
  const p = Math.min(1, total.p * Math.max(1, Number(nota.comparatii) || 1));
  // Testele repetate se adună și la numărul de oameni, nu doar la siguranță.
  const oameni = (care) => [variante, ...perechi].reduce((sum, pair) => sum + pair[care].facut, 0);
  const cifre = { ...test, p, minim: Math.min(oameni(0), oameni(1)) };
  const arata = total.z > 0 ? "ajuta" : "strica";
  if (nota.sens === "nu-conteaza")
    return test.interval &&
      test.interval[0] > -PRAG.nuConteaza &&
      test.interval[1] < PRAG.nuConteaza
      ? { max: "regula", de: "testul e destul de mare ca să arate că diferența e sub 15%", cifre }
      : {
          max: "ipoteza",
          de: "testul e prea mic ca să spună că nu contează: doar nu se știe",
          cifre,
        };
  if (nota.sens !== arata && total.z !== 0)
    return {
      max: null,
      de: `cifrele arată pe dos: A merge mai ${arata === "ajuta" ? "bine" : "slab"} decât B`,
      cifre,
    };
  if (oameni(0) + oameni(1) < PRAG.putine)
    return {
      max: "ipoteza",
      de: `sunt sub ${PRAG.putine} de rezultate cu totul: prea puține ca să se vadă ceva`,
      cifre,
    };
  if (p <= PRAG.regula && cifre.minim >= PRAG.minim)
    return { max: "regula", de: "diferența e greu de pus pe seama întâmplării", cifre };
  if (p <= PRAG.regula)
    return {
      max: "semn",
      de: `diferența pare adevărată, dar la una dintre variante sunt sub ${PRAG.minim} de oameni care au făcut lucrul numărat`,
      cifre,
    };
  if (p <= PRAG.semn) return { max: "semn", de: "diferența poate fi și întâmplare", cifre };
  return { max: "ipoteza", de: "cu cifrele astea nu se vede nicio diferență", cifre };
}

const activa = (nota) => !nota.gresit && (nota.stare === "semn" || nota.stare === "regula");
// Ce a fost înlocuit de altă învățătură sau a intrat într-una combinată nu se mai folosește singur, chiar dacă fișierul lui a
// rămas neschimbat.
const inlocuite = (invataturi) =>
  new Set(
    invataturi
      .filter(activa)
      .flatMap((nota) => [...lista(nota.inlocuieste), ...lista(nota.combina)]),
  );
// Ce se încearcă încă: cele două părți ale unei hotărâri „se-testeaza” și cele care spun pe dos cu dovezi la fel de bune.
// Până se vede când e adevărată fiecare, niciuna nu e regulă și niciuna nu e semn.
const inTest = (date) =>
  new Set([
    ...(date.decizii ?? [])
      .filter((item) => !item.gresit && item.hotarare === "se-testeaza")
      .flatMap((item) => lista(item.intre)),
    ...deImpacat(date).flatMap(({ a, b }) => [a.id, b.id]),
  ]);
// O lege sau o regulă de platformă nu are excepții: nicio cifră nu te lasă s-o calci.
const scrisa = (nota) => ["lege", "platforma"].includes(nota.dovada) && nota.stare === "regula";
const leaga = (decizie, a, b) => {
  const intre = lista(decizie.intre);
  return !decizie.gresit && intre.includes(a) && intre.includes(b);
};

// Două învățături se contrazic când spun lucruri diferite despre aceeași temă, în același loc, pentru același scop.
// Le despart condițiile („cand”). Dacă numai una are condiție și dovada ei e cel puțin la fel de bună, ea e excepția:
// mai precis bate mai general. Altfel câștigă cea cu starea mai mare, iar la egalitate se face una mai bună din amândouă. Legea și regula
// platformei câștigă mereu, fără excepții și fără hotărâri.
export function contraziceri({ invataturi, decizii = [], segmente }) {
  const trecute = inlocuite(invataturi);
  const active = invataturi.filter((nota) => activa(nota) && !trecute.has(nota.id));
  const found = [];
  active.forEach((a, i) => {
    for (const b of active.slice(i + 1)) {
      if (a.tema !== b.tema || a.la !== b.la || a.sens === b.sens) continue;
      if (a.cand && b.cand && simplu(a.cand) !== simplu(b.cand)) continue;
      const laAmandoua = locuri(a, segmente).filter((loc) => locuri(b, segmente).includes(loc));
      if (!laAmandoua.length) continue;
      if (scrisa(a) !== scrisa(b)) {
        const [castiga, pierde] = scrisa(a) ? [a, b] : [b, a];
        found.push({ a, b, comune: laAmandoua, exceptie: null, castiga, pierde });
        continue;
      }
      if (decizii.some((item) => leaga(item, a.id, b.id))) continue;
      const [precisa, larga] = a.cand ? [a, b] : [b, a];
      const exceptie =
        precisa.cand && !larga.cand && TREAPTA[precisa.stare] >= TREAPTA[larga.stare]
          ? precisa
          : null;
      const tare = TREAPTA[a.stare] >= TREAPTA[b.stare] ? a : b;
      const castiga = !exceptie && TREAPTA[a.stare] !== TREAPTA[b.stare] ? tare : null;
      found.push({ a, b, comune: laAmandoua, exceptie, castiga });
    }
  });
  return found;
}

// Cele care spun pe dos, la fel de sigur: niciuna nu câștigă de la sine.
const deImpacat = (date) =>
  contraziceri(date).filter(({ exceptie, castiga }) => !exceptie && !castiga);

// Ce au învățat amândoi despre același lucru: aceeași temă, același scop, același loc. Oamenii nu aleg și nimic nu se aruncă;
// agentul le combină într-una singură, completă, în care ce a văzut unul se adaugă la ce a văzut celălalt.
export function deCombinat(date) {
  const { invataturi, segmente } = date;
  const trecute = inlocuite(invataturi);
  const active = invataturi.filter(
    (nota) => activa(nota) && !scrisa(nota) && !trecute.has(nota.id),
  );
  const peDos = deImpacat(date).map(({ a, b }) => [a, b, true]);
  const completeaza = (a, b) =>
    a.sens === b.sens
      ? simplu(a.cand ?? "") === simplu(b.cand ?? "") &&
        !lista(a.repeta).includes(b.id) &&
        !lista(b.repeta).includes(a.id)
      : Boolean(a.combina) !== Boolean(b.combina);
  const laFel = active.flatMap((a, i) =>
    active
      .slice(i + 1)
      .filter(
        (b) =>
          a.tema === b.tema &&
          a.la === b.la &&
          completeaza(a, b) &&
          locuri(a, segmente).some((loc) => locuri(b, segmente).includes(loc)),
      )
      .map((b) => [a, b, false]),
  );
  const grupe = new Map();
  for (const [a, b, opuse] of [...peDos, ...laFel]) {
    const cheie = `${a.tema}|${a.la}`;
    const grupa = grupe.get(cheie) ?? { tema: a.tema, la: a.la, note: [], peDos: false };
    grupa.note = [...new Set([...grupa.note, a, b])];
    grupa.peDos ||= opuse;
    grupe.set(cheie, grupa);
  }
  return [...grupe.values()];
}
export const CUM_COMBINI =
  "nu-l pune pe om să aleagă și nu arunca niciuna. Vezi cui, unde și când i s-a întâmplat fiecăruia, caută ce spun studiile și scrie una singură, completă, în care se adaugă una la alta. Pașii: invatat/DA-I-ORICE.md, „Când ați învățat amândoi despre același lucru”";

// Cât de mult seamănă două texte: câte cuvinte cu rost au în comun, din toate. „pret-cu-livrare” și „transport-in-pret”
// seamănă de tot.
const seamana = (a, b) => {
  const [x, y] = [radacini(a), radacini(b)];
  const impartite = comune(x, y).length;
  return impartite / Math.max(1, x.length + y.length - impartite) >= 0.5;
};
// Teme scrise altfel, dar care par același lucru.
export const temeApropiate = (tema, teme) =>
  tema.includes(":")
    ? []
    : teme.filter((other) => other !== tema && !other.includes(":") && seamana(tema, other));

// Două învățături care par despre același lucru, dar au teme diferite: calculatorul nu le poate compara singur.
export const parLaFel = (a, b) =>
  a.tema !== b.tema && (temeApropiate(a.tema, [b.tema]).length > 0 || seamana(a.titlu, b.titlu));

// Dintre ele, cele care par să spună pe dos, la același scop și în același loc.
export function parPeDos({ invataturi, segmente }) {
  const active = invataturi.filter(activa);
  return active.flatMap((a, i) =>
    active
      .slice(i + 1)
      .filter(
        (b) =>
          a.la === b.la &&
          a.sens !== b.sens &&
          !(a.cand && b.cand) &&
          parLaFel(a, b) &&
          locuri(a, segmente).some((loc) => locuri(b, segmente).includes(loc)),
      )
      .map((b) => [a, b]),
  );
}

const CAMPURI = [
  "titlu",
  "tema",
  "sens",
  "la",
  "unde",
  "cand",
  "stare",
  "importanta",
  "dovada",
  "statut",
  "sursa",
  "pagina",
  "citit",
  "variante",
  "rezultat",
  "cifre",
  "comparatii",
  "repeta",
  "combina",
  "data",
  "de-la",
  "inlocuieste",
  "motiv",
];
const CAMPURI_DECIZIE = ["titlu", "tema", "intre", "hotarare", "data", "de-la"];
const PROPRII = ["id", "fisier", "segment", "text", "gresit"];

// Cifrele cuiva, scrise în vorbe: „41 din 2.100”, „37 de comenzi”, „48.300 de vizualizări”, „vânzări de 12.400 de lei”.
const CIFRE_PROPRII =
  /\b\d[\d.]* din \d[\d.]*|\b\d[\d.,]* (?:de )?(?:(?:mii|milioane) de )?(?:comenzi|vanzari|vizualizari|afisari|clicuri|clienti|cumparatori|urmaritori|abonati|vizitatori)\b|(?:vanzari|incasari|profit|venit|buget|cheltuit|cheltuieli)[^.\n]{0,30}?\d[\d.,]* (?:de )?(?:lei|ron|euro|eur)\b/i;
const cifreProprii = (text) =>
  CIFRE_PROPRII.exec(
    text
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replace(/[^\S\n]+/g, " "),
  )?.[0];

// Verifică totul. `cunoscute` = ce legi și ce reguli există: { "lege:ancorare": true, "clip:g3": true, … }. În loc de true,
// „interzis” spune că legea e despre un truc care nu se folosește, iar „obligatoriu”, că regula vine din lege sau de la
// platformă.
// Întoarce { greseli, atentii }: cu greșeli nu se urcă nimic; atențiile sunt de citit.
export function verifica(
  date,
  { cunoscute = null, azi = new Date().toISOString().slice(0, 10) } = {},
) {
  const { invataturi, decizii, segmente } = date;
  const greseli = [];
  const atentii = [];
  const rau = (nota, text) => greseli.push(`${nota.fisier}: ${text}`);
  const teme = [...new Set(invataturi.map((nota) => nota.tema).filter(Boolean))];
  const ids = new Map();
  for (const nota of [...invataturi, ...decizii]) {
    if (ids.has(nota.id)) rau(nota, `are același nume ca ${ids.get(nota.id)}`);
    ids.set(nota.id, nota.fisier);
  }
  const existaTema = (tema) =>
    !cunoscute || !/^(lege|clip|film|reclama):/.test(tema) || tema in cunoscute;

  for (const nota of invataturi) {
    if (nota.gresit) {
      rau(nota, nota.gresit);
      continue;
    }
    for (const camp of Object.keys(nota))
      if (!CAMPURI.includes(camp) && !PROPRII.includes(camp))
        rau(nota, `nu cunosc câmpul „${camp}”`);
    for (const camp of ["titlu", "tema", "sens", "la", "stare", "dovada", "data"])
      if (!nota[camp]) rau(nota, `lipsește „${camp}”`);
    for (const camp of ["sens", "la", "stare", "dovada", "statut", "cifre", "importanta"])
      if (nota[camp] && !VALORI[camp].includes(nota[camp]))
        rau(nota, `„${camp}: ${nota[camp]}” nu se poate; alege din: ${VALORI[camp].join(", ")}`);
    if (nota.data && (!eZi(nota.data) || nota.data > azi))
      rau(nota, `data „${nota.data}” trebuie scrisă AAAA-LL-ZZ și nu poate fi din viitor`);
    if (nota.titlu?.length > 160)
      rau(nota, "titlul e prea lung: o singură propoziție, cel mult 160 de semne");
    if (nota.text.length < 20)
      rau(nota, "spune în text, în două-trei propoziții, ce s-a făcut, ce a ieșit și ce urmează");
    if (nota.text.length > 3000)
      rau(
        nota,
        "textul are peste 3.000 de semne: scrie ideea cu vorbele tale, nu bucăți din cărți",
      );
    if (nota.tema && !/^((lege|clip|film|reclama):[\w-]+|[a-z0-9]+(-[a-z0-9]+)*)$/.test(nota.tema))
      rau(nota, `tema „${nota.tema}” se scrie cu litere mici, fără diacritice, cu liniuțe`);
    if (nota.tema && !existaTema(nota.tema)) rau(nota, `nu există ${nota.tema}`);
    const locuriBune = [...toateLocurile(segmente)];
    for (const loc of lista(nota.unde))
      if (!locuriBune.includes(loc))
        rau(nota, `„unde: ${loc}” nu se poate; alege din: ${locuriBune.join(", ")}`);
    for (const camp of ["inlocuieste", "repeta", "combina"])
      for (const alta of lista(nota[camp]))
        if (!ids.has(alta)) rau(nota, `„${camp}: ${alta}” nu există`);
    if (
      nota.sens === "depinde" &&
      !(/ajut/i.test(nota.cand ?? "") && /stric|nu conteaz/i.test(nota.cand ?? ""))
    )
      rau(
        nota,
        "la „depinde” scrie în „cand” amândouă părțile: „ajută la produse sub 50 de lei; strică peste 500 de lei”",
      );
    if (nota.dovada === "combinata" && !nota.combina)
      rau(nota, "la dovada „combinata” spune în „combina” din ce învățături vine");
    if (nota.combina) {
      const din = invataturi.filter(({ id }) => lista(nota.combina).includes(id));
      if (din.length < 2) rau(nota, "„combina” are nevoie de cel puțin două învățături");
      if (din.some((other) => ![nota.la, "nu-se-stie"].includes(other.la)))
        rau(
          nota,
          `se combină doar ce ajută același lucru, iar una dintre ele nu e despre „${nota.la}”`,
        );
      if (din.some(scrisa))
        rau(nota, "o lege sau o regulă de platformă nu se combină cu o excepție: se respectă");
    }
    for (const veche of invataturi.filter(({ id }) =>
      [...lista(nota.inlocuieste), ...lista(nota.combina)].includes(id),
    ))
      if (
        activa(nota) &&
        ((scrisa(veche) && !scrisa(nota)) || TREAPTA[veche.stare] > TREAPTA[nota.stare])
      )
        rau(
          nota,
          `nu poate înlocui ${veche.fisier}, care are o dovadă mai bună. Mai nou nu înseamnă mai bun`,
        );
    if (["studiu", "lege", "platforma", "carte"].includes(nota.dovada) && !nota.sursa)
      rau(nota, `la dovada „${nota.dovada}” trebuie „sursa”`);
    if (nota.dovada === "studiu" && !nota.statut)
      rau(nota, `la un studiu trebuie „statut”: ${VALORI.statut.join(", ")}`);
    if (nota.dovada === "carte" && !nota.pagina) rau(nota, "la o carte trebuie „pagina”");
    if (nota.dovada === "test-propriu" && nota.la === "vizualizari")
      rau(
        nota,
        "vizualizările nu se pot număra „câți din câți”: la un test numără opriri, clicuri sau comenzi; la o comparație între clipuri, dovada e „masuratori”",
      );
    if (nota.dovada === "test-propriu" && !nota.rezultat)
      rau(
        nota,
        `la un test propriu trebuie „rezultat”: „A 55 din 1180 | B 36 din 1200” sau „${PRIVAT}”, dacă cifrele nu au voie să se vadă`,
      );
    const fel = cunoscute?.[nota.tema];
    if (nota.stare !== "retras" && fel === "interzis" && nota.sens === "ajuta")
      rau(
        nota,
        `${nota.tema} e despre un truc interzis sau necinstit, deci nu se scrie că „ajută”: cine citește l-ar folosi. Scrie varianta cinstită, cu tema ei`,
      );
    if (nota.stare !== "retras" && fel === "obligatoriu" && nota.sens !== "ajuta")
      rau(
        nota,
        `${nota.tema} vine din lege sau de la platformă: se respectă și când nu aduce nimic, deci nu se scrie că „strică” sau că „nu contează”`,
      );
    if (["test-propriu", "masuratori"].includes(nota.dovada) && nota.cifre !== "publice") {
      const cifreScrise = rezultat(nota.rezultat).length > 0;
      const inText = cifreProprii([nota.titlu, nota.variante, nota.cand, nota.text].join("\n"));
      const stari = plafon(nota, invataturi).max === "ipoteza" ? "ipoteza" : "semn";
      if (cifreScrise || inText)
        rau(
          nota,
          `repo-ul poate fi văzut de oricine, deci și cifrele voastre${cifreScrise ? "" : ` („${inText}”)`}. Întreabă-l pe om. Dacă e de acord, adaugă --cifre-publice (în fișier: „cifre: publice”). Dacă nu, ${cifreScrise ? `scrie --rezultat privat și --stare ${stari}: fără cifre la vedere, mai mult nu se poate` : "spune în text doar direcția, fără cifre"}`,
        );
    }
    if (["lege", "platforma"].includes(nota.dovada)) {
      if (!/^https:\/\//.test(nota.sursa ?? ""))
        rau(nota, "la o lege sau o regulă de platformă, sursa e un link https");
      if (!eZi(nota.citit))
        rau(nota, "scrie în „citit” ziua în care ai deschis pagina (AAAA-LL-ZZ)");
      else if (zileDeLa(nota.citit, azi) > 180)
        atentii.push(
          `${nota.fisier}: citită acum ${zileDeLa(nota.citit, azi)} de zile; regulile se schimbă, deschide din nou pagina`,
        );
    }
    if (nota.stare === "retras" && !nota.motiv)
      rau(nota, "o învățătură retrasă spune în „motiv” de ce");
    if (nota.stare in TREAPTA && VALORI.dovada.includes(nota.dovada)) {
      const { max, de } = plafon(nota, invataturi);
      if (max === null) rau(nota, de);
      else if (TREAPTA[nota.stare] > TREAPTA[max])
        rau(nota, `nu poate fi „${nota.stare}”, cel mult „${max}”: ${de}`);
    }
    if (nota.stare === "ipoteza" && zileDeLa(nota.data, azi) > 90)
      atentii.push(
        `${nota.fisier}: e ipoteză de ${zileDeLa(nota.data, azi)} de zile; testeaz-o sau retrage-o`,
      );
    const apropiate = temeApropiate(nota.tema ?? "", teme).filter((other) => other > nota.tema);
    if (apropiate.length)
      atentii.push(
        `temele „${nota.tema}” și „${apropiate.join("”, „")}” par același lucru; folosiți un singur nume`,
      );
  }

  for (const decizie of decizii) {
    if (decizie.gresit) {
      rau(decizie, decizie.gresit);
      continue;
    }
    for (const camp of Object.keys(decizie))
      if (!CAMPURI_DECIZIE.includes(camp) && !PROPRII.includes(camp))
        rau(decizie, `nu cunosc câmpul „${camp}”`);
    for (const camp of ["titlu", "tema", "hotarare", "data"])
      if (!decizie[camp]) rau(decizie, `lipsește „${camp}”`);
    if (decizie.hotarare && !VALORI.hotarare.includes(decizie.hotarare))
      rau(
        decizie,
        `„hotarare: ${decizie.hotarare}” nu se poate; alege din: ${VALORI.hotarare.join(", ")}`,
      );
    if (decizie.data && (!eZi(decizie.data) || decizie.data > azi))
      rau(decizie, `data „${decizie.data}” nu e bună`);
    if (!decizie.text) rau(decizie, "spune în text de ce");
    for (const id of lista(decizie.intre))
      if (!ids.has(id) && !/^(lege|clip|film|reclama):/.test(id))
        rau(decizie, `„intre: ${id}” nu există`);
    if (["castiga-prima", "castiga-a-doua"].includes(decizie.hotarare)) {
      const [prima, aDoua] = lista(decizie.intre);
      const pierde = invataturi.find(
        (nota) => nota.id === (decizie.hotarare === "castiga-prima" ? aDoua : prima),
      );
      if (pierde && activa(pierde))
        rau(
          decizie,
          `a pierdut ${pierde.fisier}, dar e încă „${pierde.stare}”: trece-o la „retras”, cu motiv`,
        );
    }
  }

  const amandoua = (a, b) => `„${a.titlu}” (${a.fisier}) și „${b.titlu}” (${b.fisier})`;
  for (const { a, b, comune: unde, exceptie, castiga, pierde } of contraziceri(date)) {
    if (exceptie) continue;
    if (pierde)
      greseli.push(
        `${pierde.fisier}: SE BATE CU O LEGE sau cu o regulă de platformă, ${castiga.fisier} („${castiga.titlu}”). Acolo nu există excepții, orice cifre ar ieși. Nu o scrie; dacă e deja scrisă, treci-o la „retras”, cu motiv.`,
      );
    else if (castiga)
      atentii.push(
        `${amandoua(a, b)} spun lucruri diferite despre ${a.tema}; câștigă regula: ${castiga.fisier}`,
      );
    else
      atentii.push(
        `DE COMBINAT, la ${unde.join(", ")}: ${amandoua(a, b)} spun pe dos. Până sunt combinate, niciuna nu se folosește ca regulă. Agentule, ${CUM_COMBINI}`,
      );
  }
  for (const [a, b] of parPeDos(date))
    atentii.push(
      `${amandoua(a, b)} par să spună lucruri opuse, dar au teme diferite; dacă e același lucru, dați-le aceeași temă`,
    );
  return { greseli, atentii: [...new Set(atentii)] };
}

// Ce trebuie să știe un agent înainte să lucreze: regulile întâi, apoi semnele.
// Fără segment, le dă pe toate.
export function deFolosit(date, segment) {
  const { invataturi, segmente } = date;
  const locul = segment ? (segmente[segment]?.unde ?? []) : toateLocurile(segmente);
  const scoase = new Set([...inlocuite(invataturi), ...inTest(date)]);
  return invataturi
    .filter((nota) => activa(nota) && !scoase.has(nota.id))
    .filter((nota) => locuri(nota, segmente).some((loc) => locul.includes(loc)))
    .sort(
      (a, b) =>
        TREAPTA[b.stare] - TREAPTA[a.stare] ||
        (Number(b.importanta) || 3) - (Number(a.importanta) || 3) ||
        b.data.localeCompare(a.data),
    );
}

// Ce așteaptă cifre: ideile de încercat și cele care spun pe dos. Ce a fost înlocuit de o variantă mai bună nu mai așteaptă.
export function deTestat(date, segment) {
  const { invataturi, segmente } = date;
  const locul = segment ? (segmente[segment]?.unde ?? []) : toateLocurile(segmente);
  const cu = inTest(date);
  const trecute = inlocuite(invataturi);
  return invataturi.filter(
    (nota) =>
      !nota.gresit &&
      nota.stare !== "retras" &&
      !trecute.has(nota.id) &&
      (nota.stare === "ipoteza" || cu.has(nota.id)) &&
      locuri(nota, segmente).some((loc) => locul.includes(loc)),
  );
}
