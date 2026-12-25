// Filtrul, pentru agenți: numără tot ce se poate număra dintr-un text și le dă întrebările la care trebuie să răspundă ei.
//   npm run filtru -- clip text.txt --cuvant "impozit PFA"
//   npm run filtru -- film scenariu.txt --titlu "De ce a dispărut lacul"
//   npm run filtru -- reclama-imagine text.txt --vand "rucsac de oraș, 20 de litri" --pret-acum 119 --pret-taiat 149
//       --pret-minim-30 149 --livrare 19 --pana-la "28 decembrie, ora 23" --adevarat pret,termen --imagine citit.json
//   npm run filtru -- reclama-google titluri.txt --vand "rucsac de oraș" --cauta "rucsac laptop, rucsac de oraș"
//       --pagina "pagina rucsacului: 119 lei, livrare 19 lei, în stoc" --adevarat pagina
//   npm run filtru -- altceva mesaj.txt --ce "mesaj pe WhatsApp pentru vecini" --pas "să vină sâmbătă la 10"
// Felurile: clip, film, reclama-imagine, reclama-text, reclama-google, reclama-video, postare, poza-produs, pagina-produs,
// pagina-acasa, altceva (orice alt material: un mesaj, o ofertă, un meniu, un afiș, un discurs, un nume).
// Textul vine dintr-un fișier sau, cu „-”, de la intrare. --json dă rezultatul pentru calculator.
// Cum se folosește, pas cu pas: reclame/FILTRU.md.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { fromPage } from "../laborator/construieste.mjs";
import { peScurt } from "./inceput.mjs";
import { citeste, deFolosit, locuri } from "./invatat.mjs";
import { comanda } from "./comanda.mjs";

const page = fromPage([
  "checkScript",
  "checkFilm",
  "checkAd",
  "judgeQ",
  "fq",
  "G_META",
  "clipAsks",
  "Y_META",
  "F_JUDGE",
  "R_META",
  "R_JUDGE",
  "R_FOR",
  "R_KINDS",
  "R_CONFIRM",
  "G_MAX",
  "adEv",
  "adQuoted",
  "invatatAlese",
  "rConfirm",
  "rMeta",
  "rPlaces",
]);
export const FELURI = ["clip", "film", ...page.R_KINDS.map(([name]) => name)];
// S-au strâns sute de învățături: ca în pagină, vin doar cele care vorbesc despre materialul ăsta.
function invatatDespre(fel, text, price) {
  const date = citeste();
  return page.invatatAlese(
    ["clip", "film"].includes(fel) ? [fel] : page.rPlaces({ kind: fel, price }),
    text,
    undefined,
    deFolosit(date).map((nota) => ({ ...nota, unde: locuri(nota, date.segmente) })),
  );
}

const GOOGLE = "reclama-google";
const ALTCEVA = "altceva";

const OPTIUNI = {
  cuvant: "cuvântul pe care l-ar căuta cineva (la clip și film)",
  titlu: "titlul (al filmului, al reclamei, al produsului sau subiectul unui mesaj)",
  vand: "ce se vinde și pentru cine",
  ce: "la „altceva”: ce este materialul și pentru cine",
  pas: "la „altceva”: ce ar trebui să facă omul după",
  cauta: "la „reclama-google”: ce cuvinte caută oamenii, despărțite cu virgulă",
  pagina: "la „reclama-google”: ce pagină deschide reclama și ce scrie pe ea (prețul, livrarea)",
  "pret-acum": "prețul de acum",
  "pret-taiat": "prețul tăiat",
  "pret-minim-30": "cel mai mic preț din ultimele 30 de zile dinaintea reducerii",
  livrare: "costul livrării",
  "pana-la": "până când ține oferta",
  adevarat: `ce a confirmat omul: ${Object.keys(page.R_CONFIRM).join(", ")}`,
  dovezi: "ce dovezi are omul pentru ce promite",
  imagine: "fișier JSON cu textele citite de pe imagine; [] dacă pe ea nu scrie nimic",
};

export function argumente(args) {
  const optiuni = {};
  const restul = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--json") optiuni.json = true;
    else if (args[i].startsWith("--")) {
      const nume = args[i].slice(2);
      if (!(nume in OPTIUNI)) throw new Error(`nu cunosc „--${nume}”`);
      if (args[i + 1] === undefined) throw new Error(`după „--${nume}” lipsește valoarea`);
      optiuni[nume] = args[++i];
    } else restul.push(args[i]);
  }
  return { fel: restul[0], fisier: restul[1], ...optiuni };
}

export function filtreaza(fel, text, o = {}, imagine = null) {
  let res;
  let intrebari;
  let afirmatii = [];
  let randuri = [];
  if (fel === "clip") {
    const check = page.checkScript(text, { keyword: o.cuvant });
    res = check.res;
    // Doar cele care au sens la textul ăsta: despre ce se vede se întreabă dacă începe cu o notă de imagine.
    intrebari = page
      .clipAsks({ chk: check, raw: text })
      .ask.map((id) => [id, page.G_META[id], page.judgeQ(id, check.n)]);
  } else if (fel === "film") {
    const film = page.checkFilm(text, { title: o.titlu, keyword: o.cuvant });
    res = film.res;
    intrebari = page.F_JUDGE.map((id) => [id, page.Y_META[id], page.fq(id, film)]);
  } else {
    const confirmat = (o.adevarat ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const straine = confirmat.filter((item) => !(item in page.R_CONFIRM));
    if (straine.length) throw new Error(`nu cunosc la „--adevarat”: ${straine.join(", ")}`);
    const check = page.checkAd(
      {
        kind: fel,
        what: o.ce ?? o.vand,
        head: o.titlu,
        text,
        then: o.pas,
        search: o.cauta,
        page: o.pagina,
        pics: imagine ? 1 : 0,
        proof: o.dovezi,
        price: {
          now: o["pret-acum"],
          old: o["pret-taiat"],
          min30: o["pret-minim-30"],
          ship: o.livrare,
          end: o["pana-la"],
        },
        confirm: Object.fromEntries(confirmat.map((item) => [item, true])),
      },
      imagine,
    );
    res = check.res;
    afirmatii = check.claims;
    randuri = (check.search?.all ?? []).map((rand) => ({ ...rand, max: page.G_MAX[rand.k] }));
    const regula = (id) => page.rMeta(id, fel);
    // Un mesaj sau un discurs n-are nevoie de imagine: regulile ei apar doar când există una, cu --imagine.
    const faraImagine = fel === ALTCEVA && !imagine;
    // Ce așteaptă doar un „da” de la om nu e lămurit: îl judeci și tu.
    const numarate = new Set(check.res.filter((rule) => !rule.asks).map((rule) => rule.id));
    const care = page
      .R_FOR(fel)
      .filter((id) => page.R_JUDGE.includes(id) && !(faraImagine && page.R_META[id].img))
      // O greșeală sigură, găsită deja prin numărare (două titluri scrise la fel), nu se mai întreabă.
      .filter((id) => !numarate.has(id));
    intrebari = care.map((id) => [id, regula(id), regula(id).q]);
    // Ce se măsoară pe imagine și nu a fost citit încă.
    if (!imagine && !faraImagine)
      for (const id of page
        .R_FOR(fel)
        .filter((name) => page.R_META[name].img && !page.R_JUDGE.includes(name)))
        intrebari.push([
          id,
          regula(id),
          "Citește textele puse pe imagine și dă-le filtrului cu --imagine: o listă JSON de { t: textul, h: înălțimea literei mici în % din lățimea imaginii, fg și bg: culoarea literei și a fundalului, main: true la mesajul principal }.",
        ]);
  }
  // Aceleași explicații ca în pagină, dar aici nu există formular.
  const numarate = res
    .filter((rule) => !rule.na)
    .map((rule) => ({
      ...rule,
      ev: page.adEv(rule, fel),
      // Gol înseamnă că detaliul spune deja ce e de făcut.
      fix: rule.fix || undefined,
      detail: rule.detail.replaceAll(" în formular", ""),
    }));
  // Ce știe doar omul și n-a spus încă sau ce n-a putut fi citit nu e nici trecut, nici picat.
  const deIntrebat = numarate.filter((rule) => rule.asks && !rule.ok);
  const necitite = numarate.filter((rule) => rule.un && !rule.ok);
  const conteaza = numarate.filter(
    (rule) => !deIntrebat.includes(rule) && !necitite.includes(rule),
  );
  return {
    fel,
    trec: conteaza.filter((rule) => rule.ok).length,
    din: conteaza.length,
    opresc: conteaza.filter((rule) => !rule.ok && rule.stop),
    pica: conteaza.filter((rule) => !rule.ok && !rule.stop),
    trecute: conteaza.filter((rule) => rule.ok),
    deIntrebat: deIntrebat.map((rule) => {
      const gasit = page.adQuoted(rule.detail);
      return {
        ...rule,
        detail: page.R_CONFIRM[rule.asks]
          ? `${gasit ? `${gasit}. Întreabă` : "întreabă"} omul dacă e adevărat: „${page.rConfirm(rule.asks, fel)}”. Dacă da, adaugă --adevarat ${rule.asks}`
          : rule.detail,
      };
    }),
    necitite,
    afirmatii,
    randuri,
    intrebari: intrebari.map(([id, meta, q]) => ({
      id,
      nume: meta.name,
      dovada: page.adEv(meta, fel),
      // În pagină, răspunsurile omului au nume cu majuscule; aici sunt opțiunile comenzii.
      intrebare: q
        .replaceAll("DOVEZILE AUTORULUI", "--dovezi")
        .replaceAll("CE VREA AUTORUL", "--pas"),
    })),
    invatat: invatatDespre(
      fel,
      [o.ce ?? o.vand, o.titlu, text].filter(Boolean).join(" "),
      o["pret-acum"] ? { now: o["pret-acum"] } : {},
    ).map((nota) => ({
      stare: nota.stare,
      text: peScurt(nota),
    })),
  };
}

// Ce are agentul de reparat în varianta lui și de ce, spus după felul materialului. Omul nu primește o listă de interdicții:
// primește varianta care lovește, cu toate astea deja reparate.
const DE_CE = {
  [ALTCEVA]: "l-ar păcăli sau l-ar apăsa pe om; dacă se vinde ceva, nici legea nu lasă",
  [GOOGLE]: "legea sau Google nu lasă",
};
const OBISNUIT = "legea sau platforma nu lasă";
const LOVESTE = `CUM ÎL FACI SĂ LOVEASCĂ
  1. ${comanda("arsenal")}: pentru fiecare moment din capul omului, ce îl mișcă, pe scurt; cu „vrea” la sfârșit, momentul întreg.
  2. Trei variante, fiecare cu altă idee și din alt loc al minții, cu tot ce e mai sus deja reparat.
  3. Un agent nou, în locul omului căruia i se adresează, alege orb între ele și cea veche: unelte/skill-nous/agents/omul.md.
  4. Din câștigătoare faci varianta finală, cu ce merită furat de la celelalte, apoi o treci iar prin filtru.
  Omului îi dai varianta gata și un rând despre ce face cu cel care o vede. Ce ai scos îi spui liniștit, într-un rând, nu ca pe
  o interdicție. Legile întregi: ${comanda("legi")} nume nume. Pașii: reclame/FILTRU.md.`;

export function arata(r, log = console.log) {
  const rand = (rule) =>
    `  ${rule.id}. ${rule.name}: ${rule.detail}${rule.fix ? `\n      cum repari: ${rule.fix}` : ""}\n      de ce: ${rule.why}\n      dovada: ${rule.ev}. ${rule.src}${rule.link ? `\n      citit la ${rule.citit}: ${rule.link}` : ""}${rule.legi ? `\n      în atlas: ${process.env.NOUS_SH ? "legi" : comanda("legi")} ${rule.legi.join(" ")}` : ""}`;
  log(`NUMĂRAT DIN TEXT: ${r.trec} din ${r.din} reguli trec`);
  if (r.randuri.length) {
    log("\nTITLURILE ȘI DESCRIERILE, CU SEMNELE NUMĂRATE:");
    for (const { k, i, t, n, max } of r.randuri)
      log(
        `  ${k === "t" ? "titlul" : "descrierea"} ${i}, ${n} din ${max}${n > max ? ` (scoate ${n - max})` : ""}: ${t}`,
      );
  }
  if (r.opresc.length) {
    log(`\nREPARI ÎN VARIANTA TA, ÎNAINTE DE ORICE (${DE_CE[r.fel] ?? OBISNUIT}):`);
    r.opresc.forEach((rule) => log(rand(rule)));
  }
  if (r.pica.length) {
    log("\nREPARI ȘI ASTA:");
    r.pica.forEach((rule) => log(rand(rule)));
  }
  if (r.deIntrebat.length) {
    log("\nDE ÎNTREBAT OMUL:");
    r.deIntrebat.forEach((rule) => log(rand(rule)));
  }
  if (r.necitite.length) {
    log("\nNU S-A PUTUT VERIFICA:");
    r.necitite.forEach((rule) => log(`  ${rule.id}. ${rule.name}: ${rule.detail}`));
  }
  if (r.afirmatii.length)
    log(`\nVORBE CARE CER DOVADĂ: ${r.afirmatii.map((item) => `„${item}”`).join(", ")}`);
  log(
    "\nDE JUDECAT DE TINE, AGENTULE. Răspunde la fiecare cu DA, NU sau NU SE APLICĂ și cu un citat:",
  );
  for (const item of r.intrebari)
    log(`  ${item.id}. ${item.nume} [${item.dovada}]\n      ${item.intrebare}`);
  log("\nCE AM ÎNVĂȚAT PÂNĂ ACUM:");
  if (!r.invatat.length) log("  nimic încă la segmentul ăsta");
  for (const item of r.invatat)
    log(`  [${item.stare === "regula" ? "regulă" : "semn"}] ${item.text}`);
  if (r.fel === GOOGLE)
    log(
      "\nLA GOOGLE, varianta finală e setul întreg: 15 titluri și 4 descrieri. Trece și setul tău prin filtru: numără din nou fiecare rând.",
    );
  log(`\n${LOVESTE}`);
}

// Notepad și Excel salvează uneori textul ca UTF-16, iar o poză sau un document Word nu sunt text deloc. Citite greșit, din ele
// nu iese nicio vorbă oprită, deci aproape toate regulile ar „trece”: mai bine spune că n-a putut citi. Hotărăsc octeții, nu
// semnul „�”: el poate veni dintr-un emoji stricat, copiat de pe o pagină, într-un text altfel bun.
export function caText(octeti) {
  const [a, b] = octeti;
  const fel =
    a === 0xff && b === 0xfe ? "utf-16le" : a === 0xfe && b === 0xff ? "utf-16be" : "utf-8";
  const goale = fel === "utf-8" ? octeti.filter((octet) => octet === 0).length : 0;
  try {
    if (goale * 10 > octeti.length) throw new Error("prea mulți octeți goi");
    return new TextDecoder(fel, { fatal: true }).decode(octeti).replaceAll("\0", "");
  } catch {
    throw new Error(
      "Nu pot citi fișierul ca text. Salvează-l ca text simplu (UTF-8) sau lipește textul.",
    );
  }
}

// npm pornește uneltele din dosarul repo-ului, dar omul scrie numele fișierului față de dosarul în care se află.
function deschide(name) {
  if (name === "-") return caText(fs.readFileSync(0));
  const file = path.resolve(process.env.INIT_CWD ?? ".", name);
  if (!fs.existsSync(file)) throw new Error(`Nu găsesc fișierul ${name} (l-am căutat la ${file}).`);
  return caText(fs.readFileSync(file));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const { fel, fisier, json, imagine, ...o } = argumente(process.argv.slice(2));
    // O poză poate să nu aibă niciun text: ajunge ce s-a citit de pe ea.
    if (!FELURI.includes(fel) || !(fisier || imagine)) {
      console.log(
        `Folosire: ${comanda("filtru")} FEL FIȘIER [opțiuni]\nFeluri: ${FELURI.join(", ")}\n${Object.entries(
          OPTIUNI,
        )
          .map(([name, ce]) => `  --${name}: ${ce}`)
          .join("\n")}`,
      );
      process.exit(1);
    }
    const text = fisier ? deschide(fisier) : "";
    if (!text.trim() && !imagine)
      throw new Error(
        "Nu e niciun text de verificat: fișierul e gol. Pune textul în el sau lipește-l.",
      );
    // Un cuvânt cu o literă pierdută nu seamănă cu nicio vorbă oprită, deci omul trebuie să știe. Pe stderr, ca --json să rămână curat.
    if (/\p{L}\uFFFD|\uFFFD\p{L}/u.test(text))
      console.error(
        "Atenție: în text sunt litere pierdute („�”). Cuvintele cu ele nu s-au putut verifica; scrie-le din nou.",
      );
    const r = filtreaza(fel, text, o, imagine ? JSON.parse(deschide(imagine)) : null);
    if (json) console.log(JSON.stringify(r, null, 1));
    else arata(r);
  } catch (error) {
    console.log(error.message);
    process.exitCode = 1;
  }
}
