// Cuvintele, aduse la aceeași formă, ca „prețurile din imagini” și „preț în poză” să se recunoască între ele.
import { simplu } from "./simplu.mjs";

// Pe fiecare rând, cuvinte care aici înseamnă același lucru. Fără diacritice. Se pot adăuga oricând altele.
const LA_FEL = `
timer cronometru numaratoare ceas
poza imagine foto fotografie
reducere promotie discount oferta redus ieftin
popularitate popular multime majoritate vandut norme
graba urgenta termen grabeste expira
stoc raritate scarcitate bucati epuizat
recenzie review parere marturie testimonial stele rating
emotie sentiment emotional
amigdala neuromarketing inconstient subconstient reptilian dopamina
like apreciere reactie engagement
cumpara comanda comenzi vinde vand vanzare conversie
livrare transport curier
retur returnare retragere
text litera scris font
marime mare mic urias inaltime dimensiune
titlu headline
reclama anunt publicitate
clip video film
frica teama sperie pericol amenintare
gratuit gratis cadou bonus
rata credit dobanda dobanzi
vedeta celebru influencer creator
sunet muzica subtitrare
buton cerere indemn
cos checkout plata
culoare culori rosu
eco ecologic sustenabil biodegradabil
pret cost tarif
abonament reinnoire
varianta experiment
poveste personaj narativ
gluma umor amuzant
vizualizari distribuire viral
sigiliu certificat insigna
`
  .trim()
  .split("\n")
  .map((line) => line.split(" "));
// Vorbe din mai multe cuvinte, spuse cu unul singur.
const VORBE = [
  [/\bblack friday\b/g, "reducere"],
  [/\b(?:ce fac|cat de multi|cati) altii\b|\baltii (?:au|mai) [a-z]+/g, "popularitate"],
  [/\bdovada sociala\b/g, "popularitate"],
  [/\bapelul? la frica\b/g, "frica"],
  [/\bfara sunet\b/g, "sunet"],
  // „Transport narativ” e despre povești, nu despre curier. În etichetele legii, cele două cuvinte stau invers.
  [/\btransport[a-z]* narativ[a-z]*|\bnarativ transport\b/g, "poveste"],
];
// „Oamenii” sunt în aproape orice lege, deci nu ajută la ales.
const PESTE_TOT = ["oamen", "omul", "lum"];
const FARA_ROST = new Set(
  "care pentru este sunt fie cum cand unde cat cata cati cate din dintr sau mai pot trebuie vreau despre daca asta ala ce de la in pe cu si nu un una unui unei unor o al ale ai alt alta alte sa se te ne va lui ei lor cel cea cei cele prea foarte doar chiar tot toate multe mult ceva orice fiecare anume anumit anumita anumite doi doua fara peste sub prin dupa pana merge bine bun buna rau fac face scriu scrie are avem".split(
    " ",
  ),
);

const TERMINATII =
  /(?:urilor|iilor|urile|ului|ilor|elor|iile|uri|lor|ile|ele|ea|ia|ie|ii|ul|ei|le|a|e|i|u)$/;
export const radacina = (word) => {
  const stem = word.replace(TERMINATII, "");
  return stem.length >= 3 ? stem : word;
};
const GRUPA = new Map(LA_FEL.flatMap((grup) => grup.map((word) => [radacina(word), grup[0]])));
// Și formele neobișnuite își găsesc grupul: „testimoniale” ajunge la „testimonial”.
const vazute = new Map();
function grupa(root) {
  if (!vazute.has(root)) {
    const aproape =
      root.length > 4 &&
      [...GRUPA.keys()].find((other) => other.length > 4 && potrivesc(root, other));
    vazute.set(root, GRUPA.get(root) ?? GRUPA.get(aproape));
  }
  return vazute.get(root);
}

// Rădăcinile cuvintelor cu rost dintr-un text; cuvintele care înseamnă același lucru dau aceeași rădăcină.
export function radacini(text) {
  let curat = simplu(text);
  for (const [vorba, cuvant] of VORBE) curat = curat.replace(vorba, cuvant);
  return [
    ...new Set(
      curat
        .split(" ")
        .filter((word) => word.length > 2 && !FARA_ROST.has(word))
        .map((word) => {
          const root = radacina(word);
          const grup = grupa(root);
          return grup ? radacina(grup) : root;
        }),
    ),
  ];
}
// „test” și „testez” se potrivesc; „frică” și „fricțiune”, nu.
export function potrivesc(a, b) {
  if (a === b) return true;
  const scurt = Math.min(a.length, b.length);
  if (scurt < 4 || Math.abs(a.length - b.length) > (scurt === 4 ? 2 : 4)) return false;
  return a.startsWith(b) || b.startsWith(a);
}
export const comune = (a, b) => a.filter((x) => b.some((y) => potrivesc(x, y)));

// Cât seamănă fiecare lucru dintr-o listă cu o întrebare, după cuvintele lui, cel mai apropiat întâi. Un cuvânt rar spune mult,
// unul pe care îl au toate spune puțin, iar un text lung nu câștigă doar fiindcă are mai multe cuvinte (socoteala se
// cheamă BM25). `texte(lucru)` dă patru bucăți: titlul, cuvintele cheie, povestea pe scurt și restul. `inPlus`: vorbe pe care
// omul nu le-a scris, dar se înțeleg din ce a scris; cântăresc mai puțin. `bine`: are destule cuvinte din întrebare.
const GREU = [4, 4, 2, 1];
const tabele = new WeakMap();
function* tabelPeBucati(lucruri, texte) {
  const unde = new Map(),
    lungi = [];
  for (const [i, lucru] of lucruri.entries()) {
    const bucati = texte(lucru).map(radacini);
    lungi.push(bucati[2].length + bucati[3].length);
    bucati.forEach((bucata, k) => {
      for (const r of bucata) {
        if (!unde.has(r)) unde.set(r, new Map());
        unde.get(r).set(i, (unde.get(r).get(i) ?? 0) + GREU[k]);
      }
    });
    if (i % 12 === 0) yield;
  }
  const mijloc = lungi.reduce((suma, n) => suma + n, 0) / (lungi.length || 1) || 1;
  return { unde, lungi, mijloc };
}
// Tabelul se face o singură dată. `pregateste` îl face din timp, câte o bucată, și spune dacă mai are: altfel, prima căutare ar
// ține pe loc un telefon.
export function pregateste(lucruri, texte) {
  if (!tabele.has(lucruri)) tabele.set(lucruri, { mers: tabelPeBucati(lucruri, texte) });
  const tabel = tabele.get(lucruri);
  if (tabel.gata) return false;
  const { value, done } = tabel.mers.next();
  if (done) tabel.gata = value;
  return !done;
}
export function seamana(intrebare, lucruri, texte, inPlus = "") {
  const ale = radacini(intrebare).filter((r) => !PESTE_TOT.includes(r)),
    cerute = [...ale, ...radacini(inPlus).filter((r) => !ale.includes(r))],
    puncte = new Map(),
    cate = new Map();
  while (pregateste(lucruri, texte));
  const { unde, lungi, mijloc } = tabele.get(lucruri).gata;
  cerute.forEach((cuvant, j) => {
    const gasit = new Map();
    for (const [r, rand] of unde)
      if (potrivesc(cuvant, r)) for (const [i, n] of rand) gasit.set(i, (gasit.get(i) ?? 0) + n);
    const rar =
      Math.log(1 + (lucruri.length - gasit.size + 0.5) / (gasit.size + 0.5)) *
      (j < ale.length ? 1 : 0.8);
    for (const [i, n] of gasit) {
      const lung = 1.2 * (0.25 + (0.75 * lungi[i]) / mijloc);
      puncte.set(i, (puncte.get(i) ?? 0) + (rar * n * 2.2) / (n + lung));
      cate.set(i, (cate.get(i) ?? 0) + 1);
    }
  });
  // La o întrebare de câteva cuvinte ajunge unul; la una lungă, unul singur s-ar potrivi cu orice.
  const destule = ale.length > 4 ? 2 : 1;
  return [...puncte]
    .map(([i, s]) => ({ lucru: lucruri[i], s, bine: cate.get(i) >= destule }))
    .sort((a, b) => b.s - a.s);
}
