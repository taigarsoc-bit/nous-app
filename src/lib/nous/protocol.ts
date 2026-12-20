function fold(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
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
  if (/nu un esantion de oameni/.test(`${sample} ${note}`) && /(macac|sobolan|maimut|porumb|cain|modele animale)/.test(`${sample} ${note}`)) {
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

export function leadProtocol<T extends { n: string; result: string; status: string }>(protocols?: T[]) {
  if (!protocols?.length) return undefined;
  const human = protocols.filter((item) => hasCountedN(item.n) && !animalOnly(item.n, item.result));
  const counted = protocols.filter((item) => hasCountedN(item.n));
  const pick = (list: typeof protocols) =>
    list.find((item) => item.status === "ține") ??
    list.find((item) => item.status === "mort") ??
    list.find((item) => item.status === "mic") ??
    list[0];
  return pick(human) ?? pick(counted) ?? protocols[0];
}
