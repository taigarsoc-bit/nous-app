// Sfârșitul fiecărei sesiuni: salvează, aduce ce a făcut celălalt între timp, verifică totul și urcă pe GitHub.
//   npm run gata -- "Am adăugat regula despre prețul cu livrare."
//   npm run gata -- --proba              doar spune ce ar urca și unde
//   npm run gata -- --accept RAMURA      omul a zis „da” la o propunere a celuilalt; intră în main
//   npm run gata -- --retrag RAMURA      îți retragi o propunere; o copie rămâne la tine
// Ce e al tău și ce e comun ajunge direct în main. Ce e al celuilalt sau al amândurora pleacă separat, ca propunere, și
// așteaptă „da”-ul lui; restul nu e ținut pe loc. Nu șterge munca nimănui și nu urcă niciodată cu forța.
import { pathToFileURL } from "node:url";
import { TRACKED } from "../laborator/construieste.mjs";
import {
  acelasiOm,
  aduceMain,
  adresa,
  alCui,
  comitDin,
  exista,
  git,
  nesalvate,
  propuneri,
  ramuraDeAcum,
  revino,
  salveaza,
  schimbari,
  setare,
  urca,
} from "./git.mjs";
import { noutati } from "./inceput.mjs";
import { citeste, root } from "./invatat.mjs";
import { deLaCine, identitate, mesajul, strange } from "./istoric.mjs";
import { cautaPrivat, cuvintePrivate, FARA_LISTA } from "./privat.mjs";
import { cate } from "./simplu.mjs";

const SECRETE =
  /(^|\/)(\.env(\..*)?|\.?privat(?![^/]*\.m?js$)[^/]*|[^/]*\.(pem|key|p12|pfx|jks|keystore|ppk))$/i;
const NECONECTAT =
  "Agentul tău nu e conectat la contul tău de GitHub, deci poate citi, dar nu poate urca. Conectează-l o singură dată: în aplicația agentului, la setări, GitHub; sau, în terminal, gh auth login. Apoi rulează din nou aceeași comandă. Munca ta e salvată aici.";
const CHEIE =
  "GitHub a oprit urcarea: vede o cheie sau o parolă în ce urci. Nu a ajuns nimic acolo. Scoate-o din fișier, apoi rulează din nou aceeași comandă. Dacă era adevărată și a mai fost văzută de cineva, schimb-o din contul de unde e.";
const NEINVITAT =
  "GitHub nu te lasă să scrii în repo. Dacă nu ai primit invitația, roagă-l pe cel care îl ține să te invite. Dacă ai primit-o, accept-o din email sau de pe pagina repo-ului, cu același cont cu care e conectat agentul. Apoi rulează din nou. Munca ta e salvată aici.";
const fisiere = (n) => cate(n, "fișier", "fișiere");
const moment = () => new Date().toISOString().slice(0, 19).replace(/\D/g, "");

// Fișiere noi puse unde repo-ul nu are nimic: aproape mereu texte sau poze de lucru, care nu au voie să ajungă la vedere
// din greșeală.
function faraLoc(dir, nume, config) {
  const cunoscute = new Set(git(dir, ["ls-tree", "--name-only", "origin/main"]).out.split("\n"));
  return nume.filter(
    (name) => !cunoscute.has(name.split("/")[0]) && alCui(name, config) === "comun",
  );
}

// Ce nu are voie să ajungă direct în main: ce e de amândoi și ce ține de segmentele celuilalt om.
export const deCerut = (nume, segment, config) =>
  nume
    .map((name) => [name, alCui(name, config)])
    .filter(
      ([, cui]) => cui === "amandoi" || (config.segmente[cui] && !acelasiOm(cui, segment, config)),
    );

// Munca stă mereu pe o ramură a ei, nu pe main și nici între ramuri.
function peRamura({ dir, segment }) {
  if (!["main", ""].includes(ramuraDeAcum(dir))) return;
  const lucru = `lucru/${segment}`;
  git(dir, ["switch", "--quiet", "--create", exista(dir, lucru) ? `${lucru}-${moment()}` : lucru]);
}

// Pasul 1: ce e nesalvat devine un commit pe ramura de lucru. Întoarce false dacă trebuie oprit totul.
function salvarea({ dir, config, mesaj, spune }, proba) {
  const murdare = nesalvate(dir);
  if (!murdare.length) return true;
  const secrete = murdare.filter((name) => SECRETE.test(name));
  if (secrete.length) {
    spune(`Nu salvez: ${secrete.join(", ")} nu are ce căuta în repo.`);
    return false;
  }
  const straine = faraLoc(dir, murdare, config);
  if (straine.length) {
    spune(
      `Nu știu unde vine ${straine.slice(0, 6).join(", ")}. Dacă e de lucru (un text, o poză, o captură), mută-l în lucru/: acolo rămâne doar la tine. Dacă trebuie să ajungă pe GitHub, pune-l în dosarul segmentului tău.`,
    );
    return false;
  }
  if (proba) {
    spune(
      `Aș salva ${fisiere(murdare.length)}: ${murdare.slice(0, 8).join(", ")}${murdare.length > 8 ? "…" : ""}`,
    );
    return true;
  }
  if (!mesaj.trim()) {
    spune('Ai ceva nesalvat. Spune întâi ce ai făcut: npm run gata -- "ce ai făcut"');
    return false;
  }
  salveaza(dir, murdare, mesaj);
  spune(`Salvat: ${fisiere(murdare.length)}.`);
  return true;
}

const listeSchimbate = (dir) => nesalvate(dir).filter((name) => TRACKED.includes(name));

// Pasul 2: noutățile intră peste munca ta. Întoarce null dacă a mers, altfel cum s-a oprit.
async function uneste({ dir, refa, spune }, ref, { mesaj, comanda }) {
  const unit = git(
    dir,
    ["merge", "--quiet", ...(mesaj ? ["--no-ff", "-m", mesaj] : ["--no-edit"]), ref],
    { poatePica: true },
  );
  if (!unit.ok) {
    const nume = git(dir, ["diff", "--name-only", "--diff-filter=U"])
      .out.split("\n")
      .filter(Boolean);
    // Listele făcute de calculator nu se aleg de nimeni: se refac din bucățile lor, care s-au unit bine.
    const doarListe = refa && nume.length && nume.every((name) => TRACKED.includes(name));
    const refacute =
      doarListe &&
      (await refa().then(
        () => true,
        () => false,
      ));
    if (!refacute) {
      git(dir, ["merge", "--abort"], { poatePica: true });
      if (/would be overwritten/.test(unit.err)) {
        spune(
          "Un „npm install” a schimbat programele aplicației, iar pe GitHub sunt altele. Rulează git checkout -- node_modules .vercel package-lock.json, apoi din nou npm run gata. Munca ta e salvată pe ramură.",
        );
        return "oprit";
      }
      spune(
        `Amândoi ați schimbat aceleași locuri: ${nume.join(", ") || unit.err}. Munca ta e salvată pe ramură. Rulează git merge ${ref}, alege după REGULI-COMUNE.md, partea „Când Git spune conflict”, fă git commit, apoi din nou ${comanda}.`,
      );
      return "conflict";
    }
    git(dir, ["add", "--", ...nume]);
    git(dir, ["commit", "--quiet", "--no-edit"]);
  }
  // Dacă pagina e stricată, spune verificarea ce are.
  await refa?.().catch(() => {});
  const liste = refa ? listeSchimbate(dir) : [];
  if (liste.length) salveaza(dir, liste, "Lista de reguli, refăcută după unire.");
  return null;
}

// Partea care nu are nevoie de niciun „da”, pusă singură peste main și verificată singură. Întoarce commitul ei sau null.
async function parteaMea({ dir, mesaj, private_, verifica, refa }, aleMele) {
  const sha = comitDin(dir, "origin/main", aleMele, mesajul(dir, mesaj, private_));
  setare(dir, "nous.ramura", ramuraDeAcum(dir));
  try {
    git(dir, ["switch", "--quiet", "--detach", sha]);
    await refa?.().catch(() => {});
    const liste = refa ? listeSchimbate(dir) : [];
    if (liste.length) {
      git(dir, ["add", "--", ...liste]);
      git(dir, ["commit", "--quiet", "--amend", "--no-edit"]);
    }
    return (await verifica()) ? git(dir, ["rev-parse", "HEAD"]).out : null;
  } finally {
    const liste = listeSchimbate(dir);
    if (liste.length) git(dir, ["checkout", "--quiet", "--", ...liste], { poatePica: true });
    revino(dir);
  }
}

const enumera = (cerut) =>
  cerut
    .map(([name, cui]) => `  - ${name} (${cui === "amandoi" ? "de amândoi" : `segmentul ${cui}`})`)
    .join("\n");

// Urcă pe o ramură ce nu poate intra acum în main. `peste` = commitul din main peste care vine propunerea.
function trimite({ dir, segment, mesaj, private_, spune }, cerut, { peste, direct }) {
  const acum = ramuraDeAcum(dir);
  const noua = `propunere/${segment}-${moment()}`;
  // O propunere stă pe ramura ei. Când main e închis cu totul, ramura de lucru crește de la o sesiune la alta.
  const propus = () =>
    git(dir, ["commit-tree", "HEAD^{tree}", "-p", peste, "-m", mesajul(dir, mesaj, private_)]).out;
  let cum = null;
  const ramura = (direct ? [noua, acum] : [acum, noua]).find((name) => {
    if (!name || name === "main") return false;
    cum = urca(dir, name === noua && direct ? propus() : "HEAD", name);
    return cum === "ok";
  });
  if (!ramura) {
    spune({ neconectat: NECONECTAT, cheie: CHEIE }[cum] ?? NEINVITAT);
    return false;
  }
  setare(dir, "nous.urcat", git(dir, ["rev-parse", "HEAD"]).out);
  const link = adresa(dir) ? `${adresa(dir)}/compare/main...${ramura}?expand=1` : ramura;
  if (!direct) {
    spune(
      `GitHub nu lasă scrierea direct în main, deci munca e pe ramura „${ramura}”. Cere unirea aici: ${link}${cerut.length ? `\nAre nevoie de „da”-ul celuilalt pentru:\n${enumera(cerut)}` : ""}`,
    );
    return true;
  }
  spune(
    `Așteaptă „da”-ul celuilalt:\n${enumera(cerut)}\nTrimite-i linkul: ${link}\nAgentul lui o vede și singur, la npm run inceput. Dacă zice da, intră în main.`,
  );
  if (ramura === noua) {
    // Aici rămâne doar ce e comun; altfel, data viitoare ar fi propusă încă o dată.
    aduceMain(dir);
    git(dir, ["switch", "--quiet", "--no-track", "--force-create", acum, "origin/main"]);
    spune("Până atunci, la tine e varianta din main.");
  }
  return true;
}

export async function gata({
  dir = root,
  mesaj = "",
  segment,
  verifica,
  refa = null,
  proba = false,
  accept = null,
  retrag = null,
  spune = console.log,
}) {
  const { config, segmente } = citeste(dir);
  const private_ = cuvintePrivate(dir);
  segment ??= setare(dir, "nous.segment");
  if (!segmente[segment]) {
    spune(
      `Nu știu pe ce segment lucrezi. Rulează întâi: npm run inceput -- ${Object.keys(segmente).join("|")}`,
    );
    return "oprit";
  }
  if (!private_ && !proba) {
    spune(`Încă nu urc nimic: ${FARA_LISTA}. Apoi rulează din nou aceeași comandă.`);
    return "oprit";
  }
  const spus = cautaPrivat(mesaj, private_ ?? []);
  if (spus.length) {
    spune(
      `Mesajul se vede de oricine, iar al tău conține ${spus.join("; ")}. Spune altfel ce ai făcut.`,
    );
    return "oprit";
  }
  revino(dir);
  const adus = aduceMain(dir);
  if (!adus.ok) {
    spune(`Nu ajung la GitHub: ${adus.err}`);
    return "oprit";
  }
  const sesiune = { dir, segment, config, mesaj, private_, verifica, refa, spune };
  if (retrag) return retragerea(sesiune, retrag);
  if (!proba) {
    peRamura(sesiune);
    const cine = identitate(dir, config.segmente[segment].om, private_);
    if (cine) spune(cine);
  }
  if (!salvarea(sesiune, proba)) return "oprit";
  if (proba) return arataCeArUrca(sesiune);

  let acceptata = null;
  const inainte = git(dir, ["rev-parse", "HEAD"]).out;
  if (accept) {
    acceptata = deAcceptat(sesiune, accept);
    if (!acceptata) return "oprit";
    sesiune.mesaj = [`Acceptat: ${acceptata.subiect}`, mesaj.trim()].filter(Boolean).join("\n\n");
    const oprit = await uneste(sesiune, acceptata.ref, {
      mesaj: `Acceptat: ${acceptata.subiect}`,
      comanda: `npm run gata -- --accept ${accept}`,
    });
    if (oprit) return oprit;
  }

  // Trei încercări, pentru cazul în care celălalt urcă exact acum.
  for (let incercare = 1; incercare <= 3; incercare++) {
    noutati(dir, config, spune);
    const oprit = await uneste(sesiune, "origin/main", {
      comanda: accept ? `npm run gata -- --accept ${accept}` : "npm run gata",
    });
    if (oprit) return oprit;
    const schimbate = schimbari(dir, "origin/main", "HEAD");
    if (!schimbate.length) {
      spune("Nimic de urcat: tot ce ai e deja în main.");
      return "nimic";
    }
    if (!(await verifica())) {
      spune(
        `Nu urc nimic până nu se leagă totul. Munca ta e salvată pe ramură.${acceptata ? ` Repară și rulează din nou aceeași comandă; dacă renunți la propunere: git reset --keep ${inainte.slice(0, 12)}` : ""}`,
      );
      return "pica";
    }
    const cerut = deCerut(
      schimbate.map(({ name }) => name).filter((name) => !acceptata?.fisiere.includes(name)),
      segment,
      config,
    );
    const aleMele = schimbate.filter(({ name }) => !cerut.some(([other]) => other === name));
    // Verificarea a citit starea de acum. Ce a fost scris și șters pe drum nu urcă: pleacă un singur commit, cel de acum.
    // Când main e închis, ramura crește din locul în care a rămas pe GitHub.
    const urcat = setare(dir, "nous.urcat");
    const crescuta =
      urcat &&
      exista(dir, urcat) &&
      git(dir, ["merge-base", "--is-ancestor", urcat, "HEAD"], { poatePica: true }).ok &&
      !git(dir, ["merge-base", "--is-ancestor", urcat, "origin/main"], { poatePica: true }).ok;
    let sha = strange(dir, sesiune.mesaj, private_ ?? [], crescuta ? urcat : "origin/main");
    sesiune.mesaj = git(dir, ["log", "-1", "--format=%B", sha]).out;
    const scapat = deLaCine(dir, sha, private_ ?? []);
    if (scapat.length) {
      spune(
        `În istoricul public s-ar vedea ${scapat.join("; ")}. Schimbă cine salvează (git config user.name, git config user.email) și rulează din nou. Munca ta e salvată aici.`,
      );
      return "oprit";
    }
    if (cerut.length) {
      if (aleMele.length)
        spune("\nO parte așteaptă „da”-ul celuilalt. Verific dacă restul merge și fără ea.");
      sha = aleMele.length ? await parteaMea(sesiune, aleMele) : null;
      if (aleMele.length && !sha)
        spune("Partea ta nu se leagă fără ce așteaptă un „da”, deci pleacă împreună.");
    }
    if (!sha)
      return trimite(sesiune, cerut, { peste: "origin/main", direct: true }) ? "cere-ok" : "oprit";

    const cum = urca(dir, sha, "main");
    if (cum === "vechi") {
      spune("Celălalt a urcat ceva chiar acum. Iau noutățile și verific din nou.");
      aduceMain(dir);
      continue;
    }
    if (cum === "neconectat" || cum === "cheie") {
      spune(cum === "cheie" ? CHEIE : NECONECTAT);
      return "oprit";
    }
    if (cum !== "ok") {
      if (!["pazit", "interzis"].includes(cum)) spune(`GitHub a răspuns: ${cum}`);
      return trimite(sesiune, cerut, { direct: false }) ? "cere-ok" : "oprit";
    }
    setare(dir, "nous.vazut", sha);
    spune(
      `Gata: ${fisiere(aleMele.length)} ${aleMele.length === 1 ? "e" : "sunt"} în main, pe GitHub. Celălalt le primește la npm run inceput.`,
    );
    if (acceptata)
      git(dir, ["push", "--quiet", "origin", "--delete", acceptata.ramura], { poatePica: true });
    if (cerut.length)
      return trimite(sesiune, cerut, { peste: sha, direct: true })
        ? "in-main-si-propunere"
        : "oprit";
    aduceMain(dir);
    return "in-main";
  }
  spune("Celălalt urcă întruna. Munca ta e salvată; încearcă din nou peste câteva minute.");
  return "oprit";
}

function arataCeArUrca({ dir, segment, config, spune }) {
  const salvate = git(dir, ["diff", "--name-only", "--no-renames", "origin/main...HEAD"], {
    poatePica: true,
  }).out.split("\n");
  const nume = [...new Set([...salvate, ...nesalvate(dir)])].filter(Boolean);
  const cerut = deCerut(nume, segment, config);
  const direct = nume.length - cerut.length;
  if (!nume.length) spune("Nimic de urcat.");
  if (direct) spune(`Ar ajunge direct în main: ${fisiere(direct)}.`);
  if (cerut.length) spune(`Ar aștepta „da”-ul celuilalt:\n${enumera(cerut)}`);
  return "proba";
}

function deAcceptat({ dir, segment, config, spune }, ramura) {
  const cautata = propuneri(dir).find((item) => item.ramura === ramura);
  if (!cautata)
    spune(
      `Nu găsesc propunerea „${ramura}”: a intrat deja în main, a fost retrasă sau numele e altul. Vezi lista cu npm run inceput -- ${segment}.`,
    );
  else if (acelasiOm(cautata.segment, segment, config))
    spune("E propunerea ta. „Da”-ul trebuie să vină de la celălalt.");
  else return cautata;
  return null;
}

function retragerea({ dir, segment, config, spune }, ramura) {
  const cautata = propuneri(dir).find((item) => item.ramura === ramura);
  if (!cautata || !acelasiOm(cautata.segment, segment, config)) {
    spune(
      cautata
        ? `„${ramura}” e propunerea celuilalt. Dacă omul tău nu e de acord, îi scrie de ce; o retrage el.`
        : `Nu găsesc propunerea „${ramura}”.`,
    );
    return "oprit";
  }
  const copie = ramura.replace(/^propunere/, "retras");
  git(dir, ["branch", "--force", copie, cautata.ref]);
  const sters = git(dir, ["push", "--quiet", "origin", "--delete", ramura], { poatePica: true });
  spune(
    sters.ok
      ? `Retrasă: „${cautata.subiect}”. O copie e la tine, pe ramura ${copie}; o aduci înapoi cu git merge ${copie}.`
      : `Nu s-a putut retrage: ${sters.err}`,
  );
  return sters.ok ? "retrasa" : "oprit";
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const dupa = (nume) => (args.includes(nume) ? (args[args.indexOf(nume) + 1] ?? "") : null);
  const [accept, retrag] = [dupa("--accept"), dupa("--retrag")];
  const proba = args.includes("--proba");
  const { spune: arata, verificaTot } = await import("./verifica.mjs");
  const { refa: refaPagina } = await import("../laborator/construieste.mjs");
  const refa = () => refaPagina({ spune: () => {} });
  try {
    // Lista de reguli se face singură din bucăți; altfel verificarea ar pica pentru ceva ce nu e treaba omului.
    if (!proba) await refa().catch(() => {});
    const cum = await gata({
      mesaj: args
        .filter((arg) => !arg.startsWith("--") && arg !== accept && arg !== retrag)
        .join(" "),
      proba,
      accept,
      retrag,
      refa,
      verifica: async () => arata(await verificaTot({ scurt: args.includes("--scurt") })),
    });
    if (["oprit", "conflict", "pica"].includes(cum)) process.exitCode = 1;
  } catch (error) {
    console.log(
      `M-am oprit la mijloc: ${error.message}\nNimic nu s-a pierdut: ce ai schimbat e tot aici. Vezi cu git status unde ai rămas, apoi rulează din nou npm run gata.`,
    );
    process.exitCode = 1;
  }
}
