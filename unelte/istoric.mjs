// Istoricul e la fel de public ca fișierele: cine a salvat, ce scrie în mesaje și fiecare variantă de pe drum, nu doar cea
// de la sfârșit. De aceea tot ce urcă uneltele e un singur commit, făcut din starea de acum, deja verificată.
import { capul, cuprinde, git, setare } from "./git.mjs";
import { cautaPrivat } from "./privat.mjs";

const linii = (text) => text.split("\n").filter(Boolean);
const intre = (baza) => `${baza}..HEAD`;

// Un nume sau o adresă adevărată se înlocuiesc cu „om 1” sau „om 2”, doar în copia asta. Cine vrea alt nume și-l pune cu
// adresa ascunsă pe care i-o dă GitHub. Întoarce ce e de spus sau null.
export function identitate(dir, om, private_ = []) {
  const acum = git(dir, ["var", "GIT_AUTHOR_IDENT"], { poatePica: true }).out;
  const [, nume, adresa] = /^(.*) <(.*)> /.exec(acum) ?? [];
  if (
    nume &&
    /noreply|\.invalid$/.test(adresa) &&
    !cautaPrivat(`${nume}\n${adresa}`, private_).length
  )
    return null;
  setare(dir, "user.name", `om ${om}`);
  setare(dir, "user.email", `om${om}@nous.invalid`);
  return `În istoricul public apari ca „om ${om}”, fără numele și adresa ta.`;
}

// Mesajul unui commit făcut din mai multe: ce s-a spus acum, apoi ce scria la fiecare, fără rândurile cu ceva privat.
export function mesajul(dir, mesaj, private_, baza = "origin/main") {
  const curate = (format, ...cum) =>
    linii(git(dir, ["log", ...cum, `--format=${format}`, intre(baza)]).out).filter(
      (line) => !cautaPrivat(line, private_).length,
    );
  const vechi = curate("%s", "--no-merges");
  const titlu = mesaj.trim() || vechi[0] || "Lucru.";
  const restul = [...new Set(vechi)].filter((line) => !titlu.startsWith(line)).slice(0, 20);
  const semnaturi = [...new Set(curate("%(trailers:only,unfold)"))].filter(
    (line) => !titlu.includes(line),
  );
  return [titlu, restul.map((line) => `- ${line}`).join("\n"), semnaturi.join("\n")]
    .filter(Boolean)
    .join("\n\n");
}

// Starea de acum, într-un singur commit peste `baza`. Ramura trece pe el; variantele de pe drum rămân doar la tine. `main` =
// ce e deja unit în ea din main, ca pe GitHub să se vadă doar ce ai schimbat tu.
export function strange(dir, mesaj, private_, baza = "origin/main", main = baza) {
  const drum = linii(git(dir, ["rev-list", intre(baza)]).out);
  if (!drum.length) return git(dir, ["rev-parse", "HEAD"]).out;
  const parinte = git(dir, ["rev-parse", "--verify", "--quiet", "HEAD^"], { poatePica: true }).out;
  const deja = drum.length === 1 && parinte === git(dir, ["rev-parse", `${baza}^{commit}`]).out;
  if (deja && !deLaCine(dir, "HEAD", private_).length) return git(dir, ["rev-parse", "HEAD"]).out;
  const text = mesajul(dir, mesaj, private_, baza);
  const parinti = [baza, ...(cuprinde(dir, main, baza) ? [] : [main])];
  const sha = git(
    dir,
    ["commit-tree", "HEAD^{tree}", ...parinti.flatMap((ref) => ["-p", capul(dir, ref)])].concat(
      "-m",
      text,
    ),
  ).out;
  git(dir, ["reset", "--quiet", "--soft", sha]);
  return sha;
}

// Ce scapă prin autorul și mesajul unui commit.
export const deLaCine = (dir, commit, private_) =>
  cautaPrivat(git(dir, ["log", "-1", "--format=%an%n%ae%n%cn%n%ce%n%B", commit]).out, private_);
