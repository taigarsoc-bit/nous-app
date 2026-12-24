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

/** Eticheta de pe ecranele aplicației. „Mic” are două înțelesuri (data/README.md) și le spune pe amândouă. */
export const statusLabel = {
  ține: "Ține",
  mort: "Nu s-a ținut",
  mic: "Efect mic sau nerepetat",
  contestat: "Contestat",
} as const;
