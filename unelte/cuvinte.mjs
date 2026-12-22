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
