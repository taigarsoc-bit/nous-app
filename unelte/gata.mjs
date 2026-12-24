// Sfârșitul fiecărei sesiuni: salvează, aduce ce a făcut celălalt între timp, verifică totul și urcă pe GitHub.
//   npm run gata -- "Am adăugat regula despre prețul cu livrare."
//   npm run gata -- --proba              doar spune ce ar urca și unde
//   npm run gata -- --accept RAMURA      omul a zis „da” la o propunere a celuilalt; intră în main
//   npm run gata -- --retrag RAMURA      îți retragi o propunere; o copie rămâne la tine
// Ce e al tău și ce e comun ajunge direct în main. La stăpânul repo-ului, totul: el nu cere „da”-ul nimănui. La celălalt, ce e
// al stăpânului sau al amândurora pleacă separat, ca propunere, și așteaptă „da”-ul lui; restul nu e ținut pe loc. Nu șterge
// munca nimănui și nu urcă niciodată cu forța.
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { TRACKED } from "../laborator/construieste.mjs";
import { contul, eStapanul } from "./acces.mjs";
import {
  acelasiOm,
  aduceMain,
  adresa,
  alCui,
  altRepo,
  capul,
  comitDin,
  cuprinde,
  DE_CE_NU,
  exista,
  git,
  lacat,
  laJumatate,
  nesalvate,
  OCUPAT,
  plec,
  ramuraDeAcum,
  raspunsul,
  renunta,
  revino,
  salveaza,
  schimbari,
  setare,
  urca,
  urcatDeAici,
  deCeNuSUnit,
  doarAdaugate,
} from "./git.mjs";
import { noutati, spuneLasate } from "./inceput.mjs";
import { citeste, root } from "./invatat.mjs";
import { deLaCine, identitate, mesajul, strange } from "./istoric.mjs";
import { cautaPrivat, cuvintePrivate, FARA_LISTA } from "./privat.mjs";
import { propuneri, puneDeoparte } from "./propuneri.mjs";
import { cate } from "./simplu.mjs";

const SECRETE =
  /(^|\/)(\.env(\..*)?|\.?privat(?![^/]*\.m?js$)[^/]*|id_(rsa|dsa|ecdsa|ed25519)|\.(npmrc|netrc|pypirc)|[^/]*\.(pem|key|p12|pfx|jks|keystore|ppk|kdbx))$/i;
const fisiere = (n) => cate(n, "fișier", "fișiere");
const moment = () => new Date().toISOString().slice(0, 19).replace(/\D/g, "");

// Ce nu urcă, oricum ar fi ajuns printre fișiere: chei, un repo pus în altul, texte puse unde repo-ul nu are nimic (aproape
// mereu ciorne sau poze de lucru). `salvate` = sunt deja într-un commit, făcut de mână. Întoarce ce e de spus sau null.
function deOprit({ dir, config }, lista, salvate) {
  const dinNou = salvate
    ? " Apoi rulează din nou: pleacă doar starea de atunci, deci ce ai salvat pe drum nu ajunge pe GitHub."
    : "";
  const secrete = lista.filter(({ name }) => SECRETE.test(name)).map(({ name }) => name);
  if (secrete.length)
    return `Nu ${salvate ? "urc" : "salvez"}: ${secrete.join(", ")} nu are ce căuta în repo.${salvate ? ` Scoate-l din dosar.${dinNou}` : ""}`;
  const repouri = lista.filter(({ mode }) => mode === "160000").map(({ name }) => name);
  if (repouri.length)
    return `Nu urc ${repouri.join(", ")}: e un alt repo, pus în ăsta. Scoate-l cu git rm --cached ${repouri[0]}.${dinNou}`;
  const cunoscute = new Set(
    git(dir, [
      "ls-tree",
      "--name-only",
      exista(dir, "origin/main") ? "origin/main" : "HEAD",
    ]).out.split("\n"),
  );
  const straine = lista
    .map(({ name }) => name)
    .filter((name) => !cunoscute.has(name.split("/")[0]) && alCui(name, config) === "comun");
  return straine.length
    ? `Nu știu unde vine ${straine.slice(0, 6).join(", ")}. Dacă e de lucru (un text, o poză, o captură), mută-l în lucru/: acolo rămâne doar la tine. Dacă trebuie să ajungă pe GitHub, pune-l în dosarul segmentului tău.${dinNou}`
    : null;
}

// Ce nu are voie să ajungă direct în main: regulile și uneltele amândurora, plus ce ar șterge sau ar înlocui din munca
// celuilalt. Ce doar se adaugă în partea lui (`adaugate`) intră fără nicio întrebare.
export const deCerut = (nume, segment, config, adaugate = new Set()) =>
  nume
    .map((name) => [name, alCui(name, config)])
    .filter(
      ([name, cui]) =>
        cui === "amandoi" ||
        (config.segmente[cui] && !acelasiOm(cui, segment, config) && !adaugate.has(name)),
    );
// Ce ține pe loc urcarea și ce doar se spune. Stăpânul nu așteaptă pe nimeni, dar află dacă a umblat prin ce a scris celălalt.
function impartite({ stapan, segment, config }, nume, adaugate) {
  const cerut = deCerut(nume, segment, config, adaugate);
  return stapan
    ? { cerut: [], aleLui: cerut.filter(([, cui]) => cui !== "amandoi") }
    : { cerut, aleLui: [] };
}
const spuneAleLui = (aleLui, spune) =>
  aleLui.length &&
  spune(
    `Ai schimbat sau ai scos rânduri din partea celuilalt:\n${enumera(aleLui)}\nMunca lui nu se șterge. Agentule, uită-te cu git diff: dacă a dispărut ceva scris de el, pune-l înapoi, combinat cu ce ai făcut acum.`,
  );
// Al cui e fiecare dosar se citește din main: o împărțire schimbată aici nu e valabilă până nu primește „da”.
function impartirea(dir, deAici) {
  const { ok, out } = git(dir, ["show", "origin/main:invatat/segmente.json"], { poatePica: true });
  return ok ? JSON.parse(out) : deAici;
}

// Munca stă mereu pe o ramură a ei, nu pe main și nici între ramuri.
function peRamura({ dir, segment }) {
  const lucru = `lucru/${segment}`;
  git(dir, ["switch", "--quiet", "--create", exista(dir, lucru) ? `${lucru}-${moment()}` : lucru]);
}
const areCeva = (dir) =>
  nesalvate(dir).length > 0 ||
  (exista(dir, "origin/main") && !cuprinde(dir, "HEAD", "origin/main"));

// Pasul 1: ce e nesalvat devine un commit pe ramura de lucru. Întoarce false dacă trebuie oprit totul.
function salvarea(sesiune, proba) {
  const { dir, mesaj, spune } = sesiune;
  const murdare = nesalvate(dir);
  if (!murdare.length) return true;
  // Ce s-a șters de pe disc se salvează ca șters, oricum s-ar numi.
  const oprit = deOprit(
    sesiune,
    murdare.filter((name) => fs.existsSync(path.join(dir, name))).map((name) => ({ name })),
  );
  if (oprit) {
    spune(oprit);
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
async function uneste({ dir, refa, spune }, ref, { mesaj, laConflict }) {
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
      renunta(dir);
      spune(nume.length ? laConflict(nume.join(", ")) : deCeNuSUnit(unit.err));
      return nume.length ? "conflict" : "oprit";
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

// Verificarea citește fișierele de pe disc. Dacă între timp ramura s-a mutat, ce ar urca n-ar mai fi ce s-a verificat.
const MUTAT =
  "Cât am verificat, altcineva a salvat ceva sau a schimbat ramura în dosarul ăsta. Nu urc nimic; munca ta e aici. Rulează din nou.";
class Mutat extends Error {}
async function verificat({ dir, verifica }) {
  const inainte = capul(dir);
  const bine = await verifica();
  if (capul(dir) !== inainte) throw new Mutat(MUTAT);
  return bine ? inainte : null;
}

// Partea care nu are nevoie de niciun „da”, pusă singură peste main și verificată singură. Întoarce commitul ei sau null.
async function parteaMea(sesiune, aleMele, peste) {
  const { dir, mesaj, private_, refa } = sesiune;
  const sha = comitDin(dir, peste, aleMele, mesajul(dir, mesaj, private_, peste));
  plec(dir);
  try {
    git(dir, ["switch", "--quiet", "--detach", sha]);
    await refa?.().catch(() => {});
    const liste = refa ? listeSchimbate(dir) : [];
    if (liste.length) {
      git(dir, ["add", "--", ...liste]);
      git(dir, ["commit", "--quiet", "--amend", "--no-edit"]);
    }
    return await verificat(sesiune);
  } catch (error) {
    // Un commit făcut de mână chiar acum, între ramuri, ar rămâne al nimănui.
    if (error instanceof Mutat && !ramuraDeAcum(dir))
      git(dir, ["branch", `lucru/${sesiune.segment}-${moment()}`, "HEAD"], { poatePica: true });
    throw error;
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
  // Câteva semne la întâmplare: două propuneri trimise în aceeași secundă nu se calcă.
  const noua = `propunere/${segment}-${moment()}-${randomBytes(2).toString("hex")}`;
  // O propunere stă pe ramura ei. Când main e închis cu totul, ramura de lucru crește de la o sesiune la alta.
  const propus = direct
    ? git(dir, [
        "commit-tree",
        "HEAD^{tree}",
        "-p",
        peste,
        "-m",
        mesajul(dir, mesaj, private_, peste),
      ]).out
    : null;
  let cum = null;
  const ramura = (direct ? [noua, acum] : [acum, noua]).find((name) => {
    if (!name || name === "main") return false;
    cum = urca(dir, name === noua && direct ? propus : "HEAD", name);
    return cum === "ok";
  });
  if (!ramura) {
    spune(`${DE_CE_NU[cum] ?? DE_CE_NU.interzis} Munca ta e salvată aici.`);
    return false;
  }
  const link = adresa(dir) ? `${adresa(dir)}/compare/main...${ramura}?expand=1` : ramura;
  if (!direct || ramura !== noua) urcatDeAici(dir, capul(dir));
  if (!direct) {
    spune(
      `GitHub nu lasă scrierea direct în main, deci munca e pe ramura „${ramura}”. Cere unirea aici: ${link}${cerut.length ? `\nAre nevoie de „da”-ul celuilalt pentru:\n${enumera(cerut)}` : ""}`,
    );
    return true;
  }
  spune(
    `Așteaptă „da”-ul celuilalt:\n${enumera(cerut)}\nTrimite-i linkul: ${link}\n${ramura === noua ? "Agentul lui o vede și singur, la npm run inceput. " : ""}Dacă zice da, intră în main.`,
  );
  if (ramura === noua) {
    // O copie rămâne aici până vine răspunsul. Pe ramura de lucru rămâne doar ce e comun; altfel, data viitoare ar fi
    // propusă încă o dată.
    git(dir, ["branch", "--quiet", "--force", noua, propus]);
    aduceMain(dir);
    git(dir, ["switch", "--quiet", "--no-track", "--force-create", acum, "origin/main"]);
    spune("Până atunci, la tine e varianta din main.");
  }
  return true;
}

export async function gata({ dir = root, spune = console.log, ...cerere }) {
  const descuie = lacat(dir);
  if (!descuie) {
    spune(OCUPAT);
    return "ocupat";
  }
  try {
    return await urcarea({ dir, spune, ...cerere });
  } catch (error) {
    if (!(error instanceof Mutat)) throw error;
    spune(error.message);
    return "oprit";
  } finally {
    descuie();
  }
}

async function urcarea({
  dir,
  mesaj = "",
  segment,
  verifica,
  refa = null,
  proba = false,
  accept = null,
  retrag = null,
  spune,
}) {
  const comanda = accept ? `npm run gata -- --accept ${accept}` : "npm run gata";
  const oprit = (text) => {
    spune(text);
    return "oprit";
  };
  const jumatate = proba ? null : laJumatate(dir, comanda);
  if (jumatate) return oprit(jumatate);
  revino(dir);
  // Lista de reguli se face singură din bucăți; altfel verificarea ar pica pentru ceva ce nu e treaba omului.
  if (!proba) await refa?.().catch(() => {});
  const { config: deAici, segmente } = citeste(dir);
  const private_ = cuvintePrivate(dir);
  segment ??= setare(dir, "nous.segment");
  if (!segmente[segment])
    return oprit(
      `Nu știu pe ce segment lucrezi. Rulează întâi: npm run inceput -- ${Object.keys(segmente).join("|")}`,
    );
  if (!private_ && !proba)
    return oprit(`Încă nu urc nimic: ${FARA_LISTA}. Apoi rulează din nou aceeași comandă.`);
  const spus = cautaPrivat(mesaj, private_ ?? []);
  if (spus.length)
    return oprit(
      `Mesajul se vede de oricine, iar al tău conține ${spus.join("; ")}. Spune altfel ce ai făcut.`,
    );
  const adus = aduceMain(dir);
  const config = impartirea(dir, deAici);
  const stapan = eStapanul(config, contul(dir));
  const sesiune = { dir, segment, config, stapan, mesaj, private_, verifica, refa, spune };
  if (!proba && !retrag) {
    // Întâi se salvează, chiar dacă la GitHub nu se ajunge acum.
    if (["main", ""].includes(ramuraDeAcum(dir)) && (accept || areCeva(dir))) peRamura(sesiune);
    const cine = identitate(dir, config.segmente[segment].om, private_);
    if (cine) spune(cine);
  }
  if (!retrag && !salvarea(sesiune, proba)) return "oprit";
  if (proba) return arataCeArUrca(sesiune);
  if (!adus.ok)
    return oprit(
      `${DE_CE_NU[raspunsul(adus.err)] ?? `GitHub a răspuns: ${adus.err}`}${retrag ? "" : " Munca ta e salvată aici."}`,
    );
  const strain = altRepo(dir, config);
  if (strain) return oprit(`${strain}${retrag ? "" : " Munca ta e salvată aici."}`);
  if (retrag) return retragerea(sesiune, retrag);

  const inainte = capul(dir);
  const acceptata = accept ? deAcceptat(sesiune, accept) : null;
  if (accept && !acceptata) return "oprit";
  if (acceptata)
    sesiune.mesaj = [
      `Acceptat: ${acceptata.subiect}`,
      mesaj.trim(),
      `Propunerea: ${acceptata.ramura}`,
    ]
      .filter(Boolean)
      .join("\n\n");

  // Trei încercări, pentru cazul în care celălalt urcă exact acum.
  for (let incercare = 1; incercare <= 3; incercare++) {
    // O propunere care nu se mai potrivește nu rămâne amestecată în munca ta: fiecare încercare pornește de aici.
    if (acceptata && incercare > 1) git(dir, ["reset", "--quiet", "--keep", inainte]);
    // Main-ul de acum. Dacă se mută cât verificăm (celălalt urcă, altă fereastră aduce noutățile), GitHub refuză urcarea,
    // iar noi luăm totul de la capăt: munca lui nu se acoperă niciodată.
    const peste = capul(dir, "origin/main");
    noutati(dir, config, spune);
    const nuMerge =
      (await uneste(sesiune, peste, {
        laConflict: (nume) =>
          `Amândoi ați lucrat în aceleași locuri: ${nume}. Munca ta e salvată pe ramură. Agentule, combină-le tu, nu-l pune pe om să aleagă: git merge origin/main, apoi în fiecare loc păstrezi ce au adăugat amândoi și faci din ele un singur text, mai bun (REGULI-COMUNE.md, partea „Când Git spune conflict”), git add, git commit --no-edit și din nou ${comanda}.`,
      })) ??
      (acceptata &&
        (await uneste(sesiune, acceptata.ref, {
          mesaj: `Acceptat: ${acceptata.subiect}`,
          laConflict: (nume) =>
            `Propunerea nu se mai potrivește cu ce e acum în main: ${nume}. N-am atins nimic din munca ta. Aveți două ieșiri: o aduce el la zi și o trimite din nou; sau alegi tu, dacă omul tău vrea: git merge ${acceptata.ref}, alegi după REGULI-COMUNE.md, partea „Când Git spune conflict”, git commit, apoi din nou ${comanda}. Dacă lași propunerea deoparte, munca ta urcă și fără ea, cu npm run gata.`,
        })));
    if (nuMerge) return nuMerge;
    const schimbate = schimbari(dir, peste, "HEAD");
    if (!schimbate.length) {
      spune("Nimic de urcat: ce e pe ramura asta e deja în main.");
      spuneLasate(dir, spune);
      return "nimic";
    }
    const nepotrivit = deOprit(
      sesiune,
      schimbate.filter(
        ({ name, sters }) => !sters && (SECRETE.test(name) || !acceptata?.fisiere.includes(name)),
      ),
      true,
    );
    if (nepotrivit) return oprit(nepotrivit);
    if (!(await verificat(sesiune))) {
      spune(
        `Nu urc nimic până nu se leagă totul. Munca ta e salvată pe ramură.${acceptata ? ` Repară și rulează din nou aceeași comandă; dacă renunți la propunere: git reset --keep ${inainte.slice(0, 12)}` : ""}`,
      );
      return "pica";
    }
    const { cerut, aleLui } = impartite(
      sesiune,
      schimbate.map(({ name }) => name).filter((name) => !acceptata?.fisiere.includes(name)),
      doarAdaugate(dir, peste, "HEAD"),
    );
    const aleMele = schimbate.filter(({ name }) => !cerut.some(([other]) => other === name));
    // Verificarea a citit starea de acum. Ce a fost scris și șters pe drum nu urcă: pleacă un singur commit, cel de acum.
    // Când main e închis, ramura crește din locul în care a rămas pe GitHub.
    const urcat = urcatDeAici(dir);
    const crescuta =
      urcat &&
      exista(dir, urcat) &&
      cuprinde(dir, urcat, "HEAD") &&
      !cuprinde(dir, urcat, "origin/main");
    let sha = strange(dir, sesiune.mesaj, private_ ?? [], crescuta ? urcat : peste, peste);
    sesiune.mesaj = git(dir, ["log", "-1", "--format=%B", sha]).out;
    const scapat = deLaCine(dir, sha, private_ ?? []);
    if (scapat.length)
      return oprit(
        `În istoricul public s-ar vedea ${scapat.join("; ")}. Schimbă cine salvează (git config user.name, git config user.email) și rulează din nou. Munca ta e salvată aici.`,
      );
    if (cerut.length) {
      if (aleMele.length)
        spune("\nO parte așteaptă „da”-ul celuilalt. Verific dacă restul merge și fără ea.");
      sha = aleMele.length ? await parteaMea(sesiune, aleMele, peste) : null;
      if (aleMele.length && !sha)
        spune("Partea ta nu se leagă fără ce așteaptă un „da”, deci pleacă împreună.");
    }
    if (!sha) return trimite(sesiune, cerut, { peste, direct: true }) ? "cere-ok" : "oprit";

    const cum = urca(dir, sha, "main");
    if (cum === "vechi") {
      spune("Celălalt a urcat ceva chiar acum. Iau noutățile și verific din nou.");
      aduceMain(dir);
      continue;
    }
    if (DE_CE_NU[cum] && cum !== "interzis")
      return oprit(`${DE_CE_NU[cum]} Munca ta e salvată aici.`);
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
    spuneAleLui(aleLui, spune);
    return "in-main";
  }
  return oprit("Celălalt urcă întruna. Munca ta e salvată; încearcă din nou peste câteva minute.");
}

function arataCeArUrca(sesiune) {
  const { dir, spune } = sesiune;
  const salvate = git(dir, ["diff", "--name-only", "--no-renames", "origin/main...HEAD"], {
    poatePica: true,
  }).out.split("\n");
  const nume = [...new Set([...salvate, ...nesalvate(dir)])].filter(Boolean);
  const { cerut, aleLui } = impartite(sesiune, nume, doarAdaugate(dir, "origin/main", "HEAD"));
  const direct = nume.length - cerut.length;
  if (!nume.length) spune("Nimic de urcat.");
  if (direct) spune(`Ar ajunge direct în main: ${fisiere(direct)}.`);
  if (cerut.length) spune(`Ar aștepta „da”-ul celuilalt:\n${enumera(cerut)}`);
  spuneAleLui(aleLui, spune);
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
  const copie = puneDeoparte(dir, ramura, cautata.ref);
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
    if (["ocupat", "oprit", "conflict", "pica"].includes(cum)) process.exitCode = 1;
  } catch (error) {
    console.log(
      `M-am oprit la mijloc: ${error.message}\nNimic nu s-a pierdut: ce ai schimbat e tot aici. Vezi cu git status unde ai rămas, apoi rulează din nou npm run gata.`,
    );
    process.exitCode = 1;
  }
}
