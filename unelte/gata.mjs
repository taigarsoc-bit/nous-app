// Sfârșitul fiecărei sesiuni: salvează, aduce ce a făcut celălalt între timp, verifică totul și urcă pe GitHub.
//   npm run gata -- "Am adăugat regula despre prețul cu livrare."
// Ce ține de segmentul tău ajunge direct în main. Ce ține de amândoi sau de segmentul celuilalt rămâne pe ramură, cu
// linkul de trimis celuilalt. Nu șterge nimic și nu urcă niciodată cu forța. Cu --proba spune doar ce ar face.
import { pathToFileURL } from "node:url";
import {
  aduceMain,
  adresa,
  alCui,
  exista,
  FARA_PROGRAME,
  fisiereFataDeMain,
  git,
  nesalvate,
  ramuraDeAcum,
} from "./git.mjs";
import { citeste, root } from "./invatat.mjs";
import { cautaPrivat, cuvintePrivate } from "./privat.mjs";

const SECRETE = /(^|\/)(\.env(\..*)?|\.privat|.*\.(pem|key|p12))$/;

// Fișiere noi puse unde repo-ul nu are nimic: aproape mereu texte sau poze de lucru, care nu au voie să ajungă la vedere
// din greșeală.
function faraLoc(dir, fisiere) {
  const cunoscute = new Set(git(dir, ["ls-tree", "--name-only", "origin/main"]).out.split("\n"));
  return fisiere.filter((name) => !cunoscute.has(name.split("/")[0]));
}

// Ce are voie să ajungă direct în main: segmentul meu și ce e comun. Restul cere OK-ul celuilalt.
export function deCerut(fisiere, segment, config) {
  return fisiere
    .map((name) => [name, alCui(name, config)])
    .filter(([, cui]) => cui !== segment && cui !== "comun");
}

export async function gata({
  dir = root,
  mesaj = "",
  segment,
  verifica,
  proba = false,
  spune = console.log,
}) {
  const { config, segmente } = citeste(dir);
  segment ??= git(dir, ["config", "--get", "nous.segment"], { poatePica: true }).out;
  if (!segmente[segment]) {
    spune(
      `Nu știu pe ce segment lucrezi. Rulează întâi: npm run inceput -- ${Object.keys(segmente).join("|")}`,
    );
    return "oprit";
  }
  const adus = aduceMain(dir);
  if (!adus.ok) {
    spune(`Nu ajung la GitHub: ${adus.err}`);
    return "oprit";
  }

  // 1. salvarea
  const murdare = nesalvate(dir);
  if (murdare.length) {
    const secrete = murdare.filter((name) => SECRETE.test(name));
    if (secrete.length) {
      spune(`Nu salvez: ${secrete.join(", ")} nu are ce căuta în repo.`);
      return "oprit";
    }
    const straine = faraLoc(dir, murdare);
    if (straine.length) {
      spune(
        `Nu știu unde vine ${straine.slice(0, 6).join(", ")}. Dacă e de lucru (un text, o poză, o captură), mută-l în lucru/: acolo rămâne doar la tine. Dacă trebuie să ajungă pe GitHub, pune-l în dosarul segmentului tău.`,
      );
      return "oprit";
    }
    if (!mesaj.trim()) {
      spune('Spune ce ai făcut: npm run gata -- "ce ai făcut"');
      return "oprit";
    }
    const ascuns = cautaPrivat(mesaj, cuvintePrivate(dir));
    if (ascuns.length) {
      spune(`Mesajul conține ${ascuns.join("; ")}. Scrie-l fără.`);
      return "oprit";
    }
    if (!git(dir, ["var", "GIT_AUTHOR_IDENT"], { poatePica: true }).ok) {
      spune(
        'Git nu știe cine salvează. O singură dată: git config user.name "numele tău" și git config user.email "adresa ta". Adresa se vede în istoricul public; GitHub îți dă una ascunsă la Settings, Emails.',
      );
      return "oprit";
    }
    if (proba) spune(`Aș salva ${murdare.length} fișiere: ${murdare.slice(0, 8).join(", ")}`);
    else {
      if (["main", ""].includes(ramuraDeAcum(dir))) {
        const ramura = exista(dir, `lucru/${segment}`)
          ? `lucru/${segment}-${new Date().toISOString().slice(0, 16).replace(/\D/g, "")}`
          : `lucru/${segment}`;
        git(dir, ["switch", "--quiet", "--create", ramura]);
      }
      git(dir, ["add", "--all", ...FARA_PROGRAME]);
      if (!murdare.includes("package.json"))
        git(dir, ["reset", "--quiet", "--", "package-lock.json"], { poatePica: true });
      git(dir, ["commit", "--quiet", "--message", mesaj]);
      spune(`Salvat: ${murdare.length} fișiere.`);
    }
  }
  if (proba) {
    const fisiere = [...new Set([...fisiereFataDeMain(dir), ...murdare])];
    const cerut = deCerut(fisiere, segment, config);
    spune(
      cerut.length
        ? `Ar rămâne pe ramură, pentru OK-ul celuilalt: ${cerut.map(([name]) => name).join(", ")}`
        : "Ar ajunge direct în main.",
    );
    return "proba";
  }

  // 2. trei încercări, pentru cazul în care celălalt urcă exact acum
  for (let incercare = 1; incercare <= 3; incercare++) {
    const unit = git(dir, ["merge", "--no-edit", "--quiet", "origin/main"], { poatePica: true });
    if (!unit.ok) {
      const fisiere = git(dir, ["diff", "--name-only", "--diff-filter=U"])
        .out.split("\n")
        .filter(Boolean);
      git(dir, ["merge", "--abort"], { poatePica: true });
      if (/would be overwritten/.test(unit.err)) {
        spune(
          "Un „npm install” a schimbat programele aplicației, iar pe GitHub sunt altele. Rulează git checkout -- node_modules .vercel package-lock.json, apoi din nou npm run gata. Munca ta e salvată pe ramură.",
        );
        return "oprit";
      }
      spune(
        `Celălalt a schimbat aceleași locuri: ${fisiere.join(", ") || unit.err}. Munca ta e salvată pe ramură. Rezolvă după REGULI-COMUNE.md, partea „Când Git spune conflict”, apoi rulează din nou npm run gata.`,
      );
      return "conflict";
    }
    const fisiere = fisiereFataDeMain(dir);
    if (!fisiere.length) {
      spune("Nimic de urcat: tot ce ai e deja în main.");
      return "nimic";
    }
    if (!(await verifica())) {
      spune("Nu urc nimic până nu se leagă totul. Munca ta e salvată pe ramură.");
      return "pica";
    }
    const ramura = ramuraDeAcum(dir);
    const cerut = deCerut(fisiere, segment, config);
    const urcata = git(dir, ["push", "--quiet", "origin", `HEAD:refs/heads/${ramura}`], {
      poatePica: true,
    });
    if (!urcata.ok) {
      spune(
        /403|denied|permission|not found/i.test(urcata.err)
          ? "GitHub nu te lasă să scrii în repo. Roagă-l pe cel care îl ține să te invite, apoi rulează din nou."
          : `Ramura nu s-a putut urca: ${urcata.err}`,
      );
      return "oprit";
    }
    git(dir, ["config", "nous.urcat", git(dir, ["rev-parse", "HEAD"]).out]);
    const link = adresa(dir) && `${adresa(dir)}/compare/main...${ramura}?expand=1`;
    if (cerut.length) {
      spune(
        `Urcat pe ramura „${ramura}”. Nu l-am pus în main, fiindcă ai schimbat ce ține de amândoi sau de celălalt:\n${cerut.map(([name, cui]) => `  - ${name} (${cui === "amandoi" ? "de amândoi" : cui})`).join("\n")}\nTrimite-i celuilalt linkul, ca să spună da: ${link ?? "(repo-ul nu e pe GitHub)"}`,
      );
      return "cere-ok";
    }
    const inMain = git(dir, ["push", "--quiet", "origin", "HEAD:refs/heads/main"], {
      poatePica: true,
    });
    if (inMain.ok) {
      aduceMain(dir);
      git(dir, ["config", "nous.vazut", git(dir, ["rev-parse", "origin/main"]).out]);
      spune(
        `Gata: ${fisiere.length} fișiere sunt în main, pe GitHub. Celălalt le primește la npm run inceput.`,
      );
      return "in-main";
    }
    if (
      !/fetch first|non-fast-forward|rejected/i.test(inMain.err) ||
      /protected|403|denied/i.test(inMain.err)
    ) {
      spune(
        `Ramura „${ramura}” e urcată, dar GitHub nu lasă scrierea direct în main. Cere unirea aici: ${link ?? ramura}`,
      );
      return "cere-ok";
    }
    spune("Celălalt a urcat ceva chiar acum. Iau noutățile și verific din nou.");
    aduceMain(dir);
  }
  spune("Celălalt urcă întruna. Munca ta e pe ramură; încearcă din nou peste câteva minute.");
  return "oprit";
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const { spune: arata, verificaTot } = await import("./verifica.mjs");
  // Lista de reguli și pagina se fac singure din bucăți; altfel verificarea ar pica pentru ceva ce nu e treaba omului.
  if (!args.includes("--proba")) await (await import("../laborator/construieste.mjs")).refa();
  const cum = await gata({
    mesaj: args.filter((arg) => !arg.startsWith("--")).join(" "),
    proba: args.includes("--proba"),
    verifica: async () => arata(await verificaTot({ scurt: args.includes("--scurt") })),
  });
  if (["oprit", "conflict", "pica"].includes(cum)) process.exitCode = 1;
}
