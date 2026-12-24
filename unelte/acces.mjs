// Omul dă linkul agentului și atât. Aici agentul află singur dacă poate urca, cine e omul pe GitHub, pe ce lucrează și,
// dacă lipsește ceva, exact ce să-i spună: un singur lucru, cu mesajul gata scris.
import { spawnSync } from "node:child_process";
import { git, raspunsul, setare } from "./git.mjs";

// Întoarce null dacă nu s-a putut: gh lipsește, nu e conectat sau GitHub zice nu.
const gh = (...args) => {
  const run = spawnSync("gh", ["api", ...args], { encoding: "utf8", timeout: 15_000 });
  return run.status === 0 ? run.stdout.trim() : null;
};

// Întreabă GitHub dacă se poate scrie și se oprește înainte de trimitere: nu apare nimic în repo.
export function poateUrca(dir) {
  const { ok, err } = git(
    dir,
    ["push", "--dry-run", "--quiet", "origin", "HEAD:refs/heads/lucru/proba-de-acces"],
    { poatePica: true },
  );
  return ok ? "ok" : raspunsul(err);
}

// Numele de pe GitHub al omului, dacă se poate afla fără să fie întrebat.
export function contul(dir) {
  const stiut = setare(dir, "nous.cont");
  if (stiut) return stiut;
  let cont = gh("user", "--jq", ".login") ?? "";
  if (!cont && /^(?:ssh:\/\/)?git@github\.com/.test(setare(dir, "remote.origin.url"))) {
    const salut = spawnSync("ssh", ["-T", "-o", "BatchMode=yes", "git@github.com"], {
      encoding: "utf8",
      timeout: 15_000,
    });
    cont = /^Hi ([\w-]+)!/m.exec(`${salut.stdout}${salut.stderr}`)?.[1] ?? "";
  }
  if (!/^[\w-]{1,39}$/.test(cont)) return null;
  setare(dir, "nous.cont", cont);
  return cont;
}

// Al cui e repo-ul. Contul vine de la GitHub, deci nimeni nu trece drept stăpân din greșeală; dacă nu se poate afla, e „nu”.
export const eStapanul = (config, cont) =>
  !!cont && !!config.repo && cont.toLowerCase() === config.repo.split("/")[0].toLowerCase();

// Stăpânul repo-ului lucrează pe clipuri și filme, celălalt pe reclame. Întoarce primul lui segment sau null.
export function segmentulLui(config, cont) {
  if (!cont || !config.repo) return null;
  const om = eStapanul(config, cont) ? 1 : 2;
  return Object.keys(config.segmente).find((name) => config.segmente[name].om === om) ?? null;
}

// Invitația primită se acceptă de aici, ca omul să nu aibă ce căuta prin email. Întoarce „fara” (n-a primit niciuna),
// „acceptata” sau „asteapta” (există, dar de aici nu se poate: o apasă omul).
function invitatia(repo) {
  const id = gh(
    "user/repository_invitations",
    "--jq",
    `.[] | select((.repository.full_name | ascii_downcase) == "${repo.toLowerCase()}") | .id`,
  )?.split("\n")[0];
  if (!/^\d+$/.test(id ?? "")) return "fara";
  return gh("--method", "PATCH", `user/repository_invitations/${id}`) === null
    ? "asteapta"
    : "acceptata";
}

// Ce lipsește ca munca lui să ajungă la celălalt, spus agentului. null = nu lipsește nimic.
export function ceLipseste(cum, repo, cont, invitat = false) {
  const pagina = `https://github.com/${repo}`;
  const intre =
    "Până atunci lucrați normal: ce învață Nous rămâne în dosarul ăsta și urcă singur după aceea. Data viitoare intri tot în el, nu iei altă copie. Într-o sesiune din cloud, ține sesiunea deschisă până se rezolvă, altfel se pierde.";
  if (cum === "interzis" && invitat)
    return `Omul tău a fost adăugat, mai trebuie doar să apese o dată. Spune-i: „Deschide ${pagina}/invitations și apasă Accept invitation.” Apoi rulează din nou npm run inceput.
    ${intre}`;
  if (cum === "interzis")
    return `Omul tău poate lucra deja, dar GitHub nu-l lasă încă să scrie. O singură dată, spune-i: „Trimite-i celui care ți-a dat linkul mesajul ăsta:”
      Adaugă-mă la Nous. Pe GitHub sunt ${cont ?? "[numele lui de pe GitHub; află-l tu din contul cu care e conectat]"}: ${pagina}/settings/access
    După ce e adăugat, rulează din nou npm run inceput: invitația o accepți tu. Dacă nu se poate de aici, o apasă el: ${pagina}/invitations
    ${intre}`;
  if (cum === "neconectat")
    return `Nu ești conectat la contul de GitHub al omului tău. Pornește tu conectarea, nu-i da comenzi: gh auth login --web --git-protocol https, apoi gh auth setup-git. Spune-i doar codul și pagina unde îl scrie (https://github.com/login/device). Dacă nu ai gh, instalează-l. Apoi rulează din nou npm run inceput.
    ${intre}`;
  if (cum === "nelegat")
    return `Ești într-o sesiune din cloud, iar repo-ul nu e legat de ea cu drept de scriere. Leagă-l tu: unealta add_repo, cu access „push”. Dacă nu merge, spune-i omului să deschidă o dată https://claude.ai/connect-github și să apese pe conectare, apoi încearcă din nou.
    ${intre}`;
  return null;
}

// O dată ce a mers, nu se mai întreabă la fiecare sesiune: urcarea spune singură dacă se schimbă ceva.
export function accesul(dir, config, spune) {
  if (!config.repo || setare(dir, "nous.acces") === "da") return;
  let cum = poateUrca(dir);
  const invitat = cum === "interzis" ? invitatia(config.repo) : "fara";
  if (invitat === "acceptata") {
    cum = poateUrca(dir);
    if (cum === "ok")
      spune(
        "\nAm acceptat invitația pe GitHub. De acum, ce învață Nous aici ajunge și la celălalt.",
      );
  }
  if (cum === "ok") setare(dir, "nous.acces", "da");
  const lipsa = ceLipseste(cum, config.repo, contul(dir), invitat !== "fara");
  if (lipsa) spune(`\nCA SĂ AJUNGĂ ȘI LA CELĂLALT CE ÎNVEȚI\n  - ${lipsa}`);
}
