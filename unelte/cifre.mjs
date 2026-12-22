// Statistica de care are nevoie un magazin mic: două variante, câți au văzut și câți au făcut.

// Coada distribuției normale (Abramowitz și Stegun, 7.1.26; eroare sub 0,0000002).
function coada(z) {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const poly =
    t *
    (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  return (poly * Math.exp(-x * x)) / 2;
}

// Testul pentru două proporții, în ambele sensuri, și intervalul de 95% pentru diferența relativă față de B.
export function douaProportii(a, b) {
  const ra = a.vazut ? a.facut / a.vazut : 0;
  const rb = b.vazut ? b.facut / b.vazut : 0;
  const total = (a.facut + b.facut) / (a.vazut + b.vazut || 1);
  const comuna = Math.sqrt(total * (1 - total) * (1 / (a.vazut || 1) + 1 / (b.vazut || 1)));
  const z = comuna ? (ra - rb) / comuna : 0;
  const p = comuna ? Math.min(1, 2 * coada(z)) : 1;
  const separata = Math.sqrt((ra * (1 - ra)) / (a.vazut || 1) + (rb * (1 - rb)) / (b.vazut || 1));
  return {
    ra,
    rb,
    diferenta: ra - rb,
    relativ: rb ? ra / rb - 1 : null,
    interval: rb ? [(ra - rb - 1.96 * separata) / rb, (ra - rb + 1.96 * separata) / rb] : null,
    z,
    p,
  };
}

// Mai multe teste ale aceluiași lucru, puse laolaltă (Stouffer): două teste mici, în aceeași direcție, spun mai mult
// decât fiecare singur.
export function impreuna(teste) {
  const z = teste.reduce((sum, test) => sum + test.z, 0) / Math.sqrt(teste.length || 1);
  return { z, p: Math.min(1, 2 * coada(z)) };
}

// Câți oameni trebuie să vadă fiecare variantă ca să prinzi, de 8 ori din 10, o creștere relativă dată.
export function catiTrebuie(baza, crestere) {
  const p1 = baza;
  const p2 = baza * (1 + crestere);
  const medie = (p1 + p2) / 2;
  const sus =
    1.959964 * Math.sqrt(2 * medie * (1 - medie)) +
    0.841621 * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2));
  return Math.ceil((sus * sus) / (p2 - p1) ** 2);
}
