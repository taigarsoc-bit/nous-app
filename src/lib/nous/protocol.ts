export function hasCountedN(n: string) {
  const text = n
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
  return !/(nu e un studiu|nu e un experiment|nu un experiment|nu un singur n|nu un singur esantion|recenzie, nu|eseu, nu|manual de meserie|istorie, nu|istorie de meserie|analogie, nu|interviuri cu|instrument clinic|cadru de design|cadru matematic|cadru teoretic|cadru, nu|nu e in dosar)/.test(
    text,
  );
}
