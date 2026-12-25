// Stă singură, fiindcă simplu.mjs intră și în pagină, iar acolo nu există `process`.
/** Cum se cheamă o unealtă: din repo, `npm run legi --`; prin plugin, din dosarul altui proiect, `sh …/nous.sh legi`. */
export const comanda = (nume) =>
  process.env.NOUS_SH ? `${process.env.NOUS_SH} ${nume}` : `npm run ${nume} --`;
