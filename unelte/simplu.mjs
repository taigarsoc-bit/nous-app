// Un text fără diacritice, semne și litere mari, ca să poată fi comparat.
export const simplu = (text) =>
  String(text ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
// 1 fișier, 3 fișiere, 20 de fișiere
export const cate = (n, unu, multe) =>
  n === 1 ? `1 ${unu}` : `${n} ${n % 100 >= 20 || (n && n % 100 === 0) ? "de " : ""}${multe}`;
