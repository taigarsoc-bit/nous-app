/* ---------- regulile din legile despre oferte, măsurat și mesaje: cine le răspunde și ce scrie când nu e cazul ---------- */
const N_RULES = [
  ["r24", pFree, "nu apare nimic gratuit"],
  ["r37", pRights, "nu apar garanția sau returul"],
  ["r60", pDaily, "nu apare un preț pe zi"],
  ["r61", pTotal, "nu e nimic de adunat"],
  ["r62", pBoast, "prețul nu e lăudat"],
  ["r63", pPeople, "nu apare un procent de oameni"],
  ["r64", pCode, "nu apare un cod de reducere"],
];
function checkMore(T, applies, { rule, na, ask }) {
  for (const [id, find, none] of N_RULES) {
    const v = applies.includes(id) ? find(T) : undefined;
    if (v === null) na(id, none);
    else if (v?.ask) ask(id, v.ask, v.detail);
    else if (v) rule(id, v.ok, v.detail, v.x);
  }
}
