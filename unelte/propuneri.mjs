// Propunerile: ce a schimbat unul în partea comună sau în partea celuilalt și așteaptă un „da”. Tot aici se vede dacă o ramură
// a ajuns în main și ce a rămas pe alte ramuri. O propunere trimisă are și o copie la cel care a făcut-o, până primește răspuns.
import { capul, cuprinde, exista, git, ramuraDeAcum, schimbari } from "./git.mjs";

const PEGITHUB = "refs/remotes/origin/propunere";
const linii = (text) => text.split("\n").filter(Boolean);

// O copie scurtă nu ține toată istoria. Când lipsește locul de unde s-au despărțit două ramuri, se mai aduce din ea.
function despartirea(dir, ref) {
  const loc = () => git(dir, ["merge-base", "origin/main", ref], { poatePica: true }).out;
  for (const cate of [50, 200, 1000]) {
    if (loc() || git(dir, ["rev-parse", "--is-shallow-repository"]).out !== "true") break;
    git(
      dir,
      [
        "fetch",
        "--quiet",
        `--deepen=${cate}`,
        "origin",
        "+refs/heads/main:refs/remotes/origin/main",
      ],
      { poatePica: true },
    );
  }
  return loc() || (exista(dir, `${ref}~1`) ? `${ref}~1` : null);
}

// Dacă schimbările unei ramuri au ajuns deja în main: unite cu tot cu istorie, strânse într-un singur commit sau luate una
// câte una de pe GitHub. Poate au fost primite și apoi schimbate din nou, deci se caută și în istoria lui main.
function eInMain(dir, ref, baza, schimbate) {
  if (cuprinde(dir, ref, "origin/main")) return true;
  const altfel = new Set(schimbari(dir, "origin/main", ref).map(({ name }) => name));
  const ramase = schimbate.filter(({ name }) => altfel.has(name));
  if (!ramase.length) return true;
  const istoria = git(
    dir,
    [
      "log",
      "-m",
      "--first-parent",
      "--format=",
      "--raw",
      "-z",
      "--no-abbrev",
      "--no-renames",
    ].concat(`${baza}..origin/main`),
    { poatePica: true },
  ).out;
  const trecute = new Set(
    [...istoria.matchAll(/:\d{6} (\d{6}) [0-9a-f]+ ([0-9a-f]+) [A-Z]\d*\0([^\0]+)/g)].map(
      ([, mode, sha, name]) => `${mode} ${sha} ${name}`,
    ),
  );
  return ramase.every(({ name, mode, sha }) => trecute.has(`${mode} ${sha} ${name}`));
}

const despre = (dir, ref) => {
  const [zi, subiect] = git(dir, ["log", "-1", "--format=%as%x09%s", ref]).out.split("\t");
  return { zi, subiect };
};

export const aducePropuneri = (dir) =>
  git(dir, ["fetch", "--quiet", "--prune", "origin", `+refs/heads/propunere/*:${PEGITHUB}/*`], {
    poatePica: true,
  }).ok;

// Propunerile de pe GitHub care așteaptă un „da”: ramurile „propunere/SEGMENT-…” care nu au ajuns încă în main.
export function propuneri(dir) {
  aducePropuneri(dir);
  return linii(git(dir, ["for-each-ref", "--format=%(refname:short)", PEGITHUB]).out).flatMap(
    (ref) => {
      const baza = despartirea(dir, ref);
      if (!baza) return [];
      const schimbate = schimbari(dir, baza, ref);
      if (eInMain(dir, ref, baza, schimbate)) return [];
      const ramura = ref.replace(/^origin\//, "");
      return [
        {
          ref,
          ramura,
          ...despre(dir, ref),
          segment: /^propunere\/([a-z]+)-/.exec(ramura)?.[1],
          fisiere: schimbate.map(({ name }) => name),
        },
      ];
    },
  );
}

// Ce am propus eu și a dispărut de pe GitHub. Dacă a intrat în main, copia de aici nu mai trebuie. Dacă nu, celălalt a zis
// „nu”: textul rămâne la mine, pe o ramură „retras/…”. Se spune o singură dată.
export function refuzate(dir) {
  if (!aducePropuneri(dir)) return [];
  return linii(
    git(dir, ["for-each-ref", "--format=%(refname:short)", "refs/heads/propunere"]).out,
  ).flatMap((ramura) => {
    if (exista(dir, `origin/${ramura}`)) return [];
    const baza = despartirea(dir, ramura);
    // Un „da” dat după ce s-a ales între două variante schimbă textul, dar mesajul din main numește ramura.
    const primita =
      baza &&
      (eInMain(dir, ramura, baza, schimbari(dir, baza, ramura)) ||
        git(dir, ["log", "--format=%B", `${baza}..origin/main`]).out.includes(ramura));
    if (primita) {
      git(dir, ["branch", "--quiet", "-D", ramura], { poatePica: true });
      return [];
    }
    return [{ ...despre(dir, ramura), copie: puneDeoparte(dir, ramura, ramura) }];
  });
}

// O propunere care nu mai e propusă nu se pierde: rămâne aici, pe o ramură „retras/…”.
export function puneDeoparte(dir, ramura, ref) {
  const copie = ramura.replace(/^propunere/, "retras");
  git(dir, ["branch", "--quiet", "--force", copie, capul(dir, ref)]);
  git(dir, ["branch", "--quiet", "-D", ramura], { poatePica: true });
  return copie;
}

// Munca de pe alte ramuri ale acestui calculator, care n-a ajuns în main: altfel ar fi uitată acolo.
export function lasate(dir) {
  const acum = ramuraDeAcum(dir);
  return linii(git(dir, ["for-each-ref", "--format=%(refname:short)", "refs/heads"]).out).flatMap(
    (ramura) => {
      if (ramura === acum || /^(?:propunere|retras)\//.test(ramura)) return [];
      const baza = git(dir, ["merge-base", "origin/main", ramura], { poatePica: true }).out;
      const schimbate = baza ? schimbari(dir, baza, ramura) : [];
      if (!schimbate.length || eInMain(dir, ramura, baza, schimbate)) return [];
      return [{ ramura, ...despre(dir, ramura), fisiere: schimbate.map(({ name }) => name) }];
    },
  );
}
