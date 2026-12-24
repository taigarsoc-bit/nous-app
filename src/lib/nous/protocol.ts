function fold(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

export function hasCountedN(n: string) {
  const text = fold(n);
  return !/(nu e un studiu|nu e un experiment|nu un experiment|nu un singur n|nu un singur esantion|nu un esantion de oameni|nu o populatie|nu un singur experiment|nu un singur laborator|nu un singur d|fara un procent unic|recenzie, nu|eseu, nu|manual de meserie|istorie, nu|istorie de meserie|analogie, nu|interviuri cu|instrument clinic|cadru de design|cadru matematic|cadru teoretic|cadru, nu|nu e in dosar)/.test(
    text,
  );
}

export function animalOnly(n: string, result: string) {
  const sample = fold(n);
  const note = fold(result);
  if (/nu e un studiu pe oameni/.test(`${sample} ${note}`)) return true;
  if (
    /nu un esantion de oameni/.test(`${sample} ${note}`) &&
    /(macac|sobolan|maimut|porumb|cain|modele animale)/.test(`${sample} ${note}`)
  ) {
    return true;
  }
  if (!/(macac|sobolan|maimut|porumb|cain|modele animale)/.test(sample)) return false;
  return !/\bla om\b/.test(sample);
}

export function sampleNote(n: string) {
  if (hasCountedN(n)) return n;
  const rest = n.replace(/^nu e un experiment cu N citit aici\.?\s*/i, "").trim();
  return rest || "fără un N citit";
}

/** Studiul după care se judecă legea. `statut` e cel al legii, dacă îl are pe al ei: atunci se arată studiul care îl are pe
    același, ca eticheta și cifrele de lângă ea să spună același lucru. */
export function leadProtocol<T extends { n: string; result: string; status: string }>(
  protocols?: T[],
  statut?: string,
) {
  if (!protocols?.length) return undefined;
  const human = protocols.filter((item) => hasCountedN(item.n) && !animalOnly(item.n, item.result));
  const counted = protocols.filter((item) => hasCountedN(item.n));
  const pick = (list: typeof protocols) =>
    list.find((item) => item.status === statut) ??
    list.find((item) => item.status === "ține") ??
    list.find((item) => item.status === "mort") ??
    list.find((item) => item.status === "mic") ??
    list[0];
  return pick(human) ?? pick(counted) ?? protocols[0];
}

/** Cât de sigură e legea; nimic, dacă n-are un studiu cu oameni numărați. Un singur loc pentru aplicație, pentru pagină,
    pentru cărți și pentru uneltele din repo. */
export function lawStatus<S extends string>(law: {
  protocols?: { n: string; result: string; status: S }[];
  statut?: NoInfer<S>;
}): S | undefined {
  const lead = leadProtocol(law.protocols, law.statut);
  return lead && hasCountedN(lead.n) ? (law.statut ?? lead.status) : undefined;
}

/* O sinteză: acolo se știe și cât mișcă, nu doar că s-a văzut ceva. */
function gathered(item: { cite: string; n: string }) {
  const text = fold(`${item.cite}; ${item.n}`);
  if (/meta-?anali|sintez/.test(text)) return true;
  const many =
    /(\d[\d.]*) (?:de )?(?:(experimente)|studii|comparatii|esantioane|rapoarte|lucrari|teste|marimi de efect|perechi de cereri)\b/g;
  // Un singur articol are uneori 12 experimente; o sinteză are mai multe.
  return [...text.matchAll(many)].some(
    ([, value, experiments]) => Number(value.replace(/\./g, "")) > (experiments ? 15 : 9),
  );
}

/** De ce e „mică” o lege. „Mic” acoperă mai multe lucruri (data/README.md), iar omul trebuie să știe care: mișcă puțin
    („efect”), stă pe o singură cercetare („o-data”), are doar câteva („putine”) sau s-a măsurat ceva asemănător
    („asemanator”). Nimic, la legile cu alt statut. */
export function smallBecause(law: {
  protocols?: { cite: string; n: string; result: string; status: string }[];
  statut?: string;
  cum?: "efect" | "o-data" | "putine" | "asemanator";
}) {
  if (lawStatus(law) !== "mic") return undefined;
  if (law.cum) return law.cum;
  const counted = (law.protocols ?? []).filter((item) => hasCountedN(item.n));
  if (counted.some((item) => item.status !== "contestat" && gathered(item))) return "efect";
  return counted.length === 1 ? "o-data" : "putine";
}

/** Eticheta unui studiu pe ecranele aplicației. „Mic” are două înțelesuri (data/README.md) și le spune pe amândouă. */
export const statusLabel = {
  ține: "Ține",
  mort: "Nu s-a ținut",
  mic: "Efect mic sau nerepetat",
  contestat: "Contestat",
} as const;

/** Aceleași vorbe ca pe pagină (H_CUM din laborator/pagina/acasa/text.js); acasa.test.mjs le compară. */
export const smallWords = {
  efect: "are efect mic",
  "o-data": "am găsit o singură cercetare",
  putine: "am găsit doar câteva cercetări",
  asemanator: "s-a măsurat doar pe ceva asemănător",
} as const;

/** Eticheta unei legi: la „mic” spune și de ce. */
export function lawLabel(law: Parameters<typeof smallBecause>[0]) {
  const small = smallBecause(law);
  const status = lawStatus(law) as keyof typeof statusLabel | undefined;
  return small
    ? smallWords[small].replace(/^./, (letter) => letter.toUpperCase())
    : status && statusLabel[status];
}
