// Tot ce știe chatul Nous, dintr-o sesiune cu agent: un plan, o campanie, mesajele magazinului, un text, o socoteală, o întrebare.
// Modelul e chiar agentul care rulează comanda. Când chatul are ceva de întrebat, comanda scrie întrebarea într-un dosar, spune
// ce e de răspuns și se oprește (cod 10). Agentul scrie răspunsul lângă ea și rulează din nou, până iese textul gata.
//   npm run treaba                                              ce se poate cere
//   npm run treaba -- "fă-mi un plan de postări pe două săptămâni pentru florăria mea"
//   npm run treaba -- "scoate-mi clipuri din asta" vorbire.txt  materialul vine din fișiere
//   npm run treaba -- "scrie-mi o postare…" --cui "vecinii din cartier" --unde "pe Facebook"
//   npm run treaba -- --dosar D                                 merge mai departe, după ce ai răspuns
//   npm run treaba -- --dosar D "fă-l mai scurt"                discuția continuă, după ce a ieșit ceva
// Opțiunile:
//   --cui, --unde, --pas   la un text nou: cine îl citește, unde îi apare, ce să facă după
//   --despre               la idei: ce face omul
//   --fel                  numele din listă (plan, harta…) sau ce e materialul (clip, postare…)
//   --despre-mine FIȘIER   ce știm numai despre omul ăsta, câte un rând
//   --poza FIȘIER          o poză la care te uiți tu
//   --ajunge               ia ce e gata, fără întrebările rămase
//   --json                 rezultatul pentru un program, cum e descris la începutul lui local/chat.mjs
//
// Fiecare rulare face tot drumul de la capăt, cu răspunsurile de până atunci. Ca să iasă la fel, ora primei rulări și zarurile
// stau în dosar, lângă ele. Dosarul e în locul de fișiere trecătoare al calculatorului: textele omului nu ajung nici în
// proiectul lui, nici aici, unde le-ar vedea oricine.
import { createHash, randomInt } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { atlasFromApp, laziJson, lessonsJson } from "../laborator/construieste.mjs";
import { chat } from "../local/chat.mjs";
import { cuModel, obiectul } from "../local/trece.mjs";
import { codulMotorului } from "./motor.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const ASTEAPTA = 10;
const CU_VALOARE = "cui unde pas despre fel despre-mine poza dosar".split(" ");
const gresit = (vorbe) => Object.assign(new Error(vorbe), { alOmului: true });

let motor;
export async function nous(cu) {
  motor ??= {
    incarca: new Function(codulMotorului().replace("export function", "return function"))(),
    date: [await atlasFromApp(), JSON.parse(lessonsJson()), JSON.parse(laziJson())],
  };
  return motor.incarca(...motor.date, cu);
}
/* același drum de fiecare dată: ora primei rulări și aceleași zaruri */
function lafel({ cand, samanta }) {
  class Ceas extends Date {
    constructor(...a) {
      super(...(a.length ? a : [cand]));
    }
    static now() {
      return cand;
    }
  }
  let s = samanta;
  const random = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return { Date: Ceas, Math: Object.create(Math, { random: { value: random } }) };
}

/* ---------- ce s-a cerut ---------- */
function argumente(args) {
  const o = { restul: [], poza: [] };
  for (let i = 0; i < args.length; i++) {
    const nume = args[i].startsWith("--") ? args[i].slice(2) : "";
    if (["json", "ajunge"].includes(nume)) o[nume] = true;
    else if (nume) {
      if (!CU_VALOARE.includes(nume)) throw gresit(`Nu cunosc „--${nume}”.`);
      if (args[++i] === undefined) throw gresit(`După „--${nume}” lipsește valoarea.`);
      if (nume === "poza") o.poza.push(args[i]);
      else o[nume] = args[i];
    } else o.restul.push(args[i]);
  }
  return o;
}
const calea = (f) => path.resolve(process.env.INIT_CWD || process.cwd(), f);
const citeste = (f) => {
  try {
    return fs.readFileSync(calea(f));
  } catch {
    throw gresit(`Nu găsesc fișierul „${f}”.`);
  }
};
/* Pe Windows, Notepad-ul vechi și PowerShell nu scriu mereu UTF-8, iar „ș” și „ă” s-ar pierde pe drum. */
function literele(octeti) {
  if (octeti[0] === 0xff && octeti[1] === 0xfe) return new TextDecoder("utf-16le").decode(octeti);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(octeti);
  } catch {
    return new TextDecoder("windows-1250").decode(octeti);
  }
}
function text(f) {
  const t = literele(citeste(f));
  if (t.includes("\0"))
    throw gresit(`„${f}” nu e un fișier cu text. Pune textul din el într-unul .txt.`);
  if (!t.trim()) throw gresit(`Fișierul „${f}” e gol.`);
  return t;
}
const POZE = { ".jpg": "jpeg", ".jpeg": "jpeg", ".png": "png", ".webp": "webp" };
function cererea(o) {
  const [mesaj = "", ...fisiere] = o.restul;
  return {
    mesaj,
    fisiere: fisiere.map((f) => ({ nume: path.basename(f), text: text(f) })),
    poze: o.poza.map((f) => {
      if (!POZE[path.extname(f).toLowerCase()])
        throw gresit(`„${f}” nu e o poză JPG, PNG sau WEBP.`);
      citeste(f);
      return calea(f);
    }),
    ...(o["despre-mine"]
      ? {
          despre_mine: text(o["despre-mine"])
            .split("\n")
            .map((l) => l.replace(/^[-*\s]+/, "").trim())
            .filter(Boolean),
        }
      : {}),
    ...Object.fromEntries(
      ["cui", "unde", "pas", "despre", "fel"].filter((k) => o[k]).map((k) => [k, o[k]]),
    ),
  };
}

/* ---------- dosarul ---------- */
const amprenta = (v) => createHash("sha256").update(JSON.stringify(v)).digest("hex").slice(0, 12);
const VECHI = 12 * 3600_000;
const TREBURI = path.join(os.tmpdir(), "nous-treburi");
/* Windows nu-și golește singur locul de fișiere trecătoare, iar în dosare sunt vorbele omului: după o săptămână pleacă. */
function curata() {
  try {
    for (const d of fs.readdirSync(TREBURI)) {
      const dosar = path.join(TREBURI, d);
      if (Date.now() - fs.statSync(dosar).mtimeMs > 14 * VECHI)
        fs.rmSync(dosar, { recursive: true });
    }
  } catch {
    /* data viitoare */
  }
}
/* Două rulări deodată în același dosar și-ar scrie una peste alta. O rulare ține o secundă: după un minut, semnul e uitat de una
   oprită cu forța. */
const SEMN = "lucreaza";
function ocupa(dosar) {
  const semn = path.join(dosar, SEMN);
  if (fs.existsSync(semn) && Date.now() - fs.statSync(semn).mtimeMs > 60_000) fs.rmSync(semn);
  try {
    fs.writeFileSync(semn, "", { flag: "wx" });
  } catch (e) {
    if (e.code !== "EEXIST") throw e;
    throw gresit("Altă comandă lucrează acum în dosarul ăsta. Așteapt-o, apoi rulează din nou.");
  }
  return () => fs.rmSync(semn, { force: true });
}
function citesteTreaba(dosar) {
  try {
    const D = JSON.parse(fs.readFileSync(path.join(dosar, "treaba.json"), "utf8"));
    return Array.isArray(D.cereri) && D.cerere ? D : null;
  } catch {
    return null;
  }
}
/* unde stă treaba asta; un dosar numit de cine cheamă nu are voie să fie în repo și nici să aibă altceva în el */
function loculEi(o, noua) {
  if (!o.dosar) return path.join(TREBURI, amprenta(noua));
  const dosar = calea(o.dosar);
  /* în orice copie a lui Nous, nu doar în cea din care se rulează; „lucru” nu urcă pe GitHub */
  for (let sus = dosar; sus !== path.dirname(sus); sus = path.dirname(sus))
    if (
      fs.existsSync(path.join(sus, "REGULI-COMUNE.md")) &&
      !/^lucru(?:[\\/]|$)/.test(path.relative(sus, dosar))
    )
      throw gresit("Dosarul ăsta e în Nous, pe care îl poate citi oricine. Alege altul.");
  if (!citesteTreaba(dosar)) {
    if (!noua) throw gresit(`În „${dosar}” nu e nicio treabă începută.`);
    /* „gata.md” al omului ar fi scris peste */
    const altele = fs.existsSync(dosar) ? fs.readdirSync(dosar) : [];
    if (altele.length && !altele.includes(SEMN))
      throw gresit(`În „${dosar}” sunt alte lucruri. Alege un dosar gol sau unul nou.`);
  }
  return dosar;
}
function deschide(o, noua, dosar) {
  let D = citesteTreaba(dosar);
  /* fără --dosar, aceeași cerere de ieri e una nouă: și data s-a schimbat */
  if (!o.dosar && !(D && Date.now() - D.cand < VECHI)) {
    for (const x of fs.readdirSync(dosar)) if (x !== SEMN) fs.rmSync(path.join(dosar, x));
    D = null;
  }
  const incepe = (inainte = []) => ({
    cand: Date.now(),
    samanta: randomInt(2 ** 31),
    cerere: noua,
    inainte,
    cereri: [],
    tura: 0,
  });
  if (!D) D = incepe();
  else if (noua && amprenta(noua) !== amprenta(D.cerere)) {
    if (!D.mesajul)
      throw gresit(
        "În dosarul ăsta e altă treabă, neterminată. Fără --dosar, cererea nouă primește unul al ei.",
      );
    D = {
      ...incepe([...D.inainte, D.mesajul]),
      cereri: D.cereri.filter((x) => x.scris),
      tura: D.tura,
    };
  }
  return Object.assign(D, { dosar });
}
const pune = (D, nume, text) => fs.writeFileSync(path.join(D.dosar, nume), text);
const tine = ({ dosar, ...D }) => pune({ dosar }, "treaba.json", `${JSON.stringify(D, null, 1)}\n`);

/* ---------- întrebările și răspunsurile ---------- */
/* Cine alege nu are voie să știe cine ce a scris, deci pe asta n-o citește agentul care a scris. */
const PE_NEVAZUTE = /^(?:Ești omul de mai jos|Trei (?:oameni|străini)|Ești un simulator)/;
/* cheile din forma cerută la sfârșitul întrebării: {"text":"…","ideea":"…"} */
export function cheile(cerere) {
  const de = cerere.search(/JSON:\s*\{(?![^]*JSON:\s*\{)/);
  const s = de < 0 ? "" : cerere.slice(cerere.indexOf("{", de));
  const L = [];
  let adanc = 0;
  for (const [x, cheie, urmeaza] of s.matchAll(/"((?:[^"\\]|\\.)*)"(\s*:\s*\[)?|[[{]|[\]}]/g)) {
    if (x === "{" || x === "[") adanc++;
    else if (x === "}" || x === "]") {
      if (!--adanc) break;
    } else {
      const la = s.indexOf(x, L.at(-1)?.la ?? 0);
      if (adanc === 1 && /^\s*:/.test(s.slice(la + cheie.length + 2)))
        L.push({ cheie, lista: !!urmeaza, la });
      if (urmeaza) adanc++;
    }
  }
  /* „"variante": exact 3”: cu mai puține, nimeni n-ar mai avea din ce alege */
  return L.map(({ cheie, lista }) => {
    const cate = +new RegExp(`"${cheie}": exact (\\d+)`).exec(cerere)?.[1];
    return { cheie, lista, ...(cate ? { cate } : {}) };
  });
}
const numele = (x, ce) => `${x.nr}-${ce}.${ce === "cerere" ? "md" : x.json ? "json" : "md"}`;
const scris = (D, x) => {
  const fisier = path.join(D.dosar, numele(x, "raspuns"));
  return fs.existsSync(fisier) ? fs.readFileSync(fisier, "utf8").trim() : "";
};
const laIntrebare = (D, x) => fs.readFileSync(path.join(D.dosar, numele(x, "cerere")), "utf8");
/* răspunsul scris de agent, sau ce nu e bun la el */
function raspunsul(D, x) {
  const text = scris(D, x);
  if (!text) return { lipsa: true };
  if (!x.json) return { text };
  const v = obiectul(text);
  if (!v) {
    let unde = "";
    try {
      JSON.parse(text);
    } catch (e) {
      const la = +/position (\d+)/.exec(e.message)?.[1];
      if (la) unde = `; se rupe la „${text.slice(Math.max(0, la - 30), la + 10).trim()}”`;
    }
    return {
      rau: `nu e JSON întreg${unde}. O ghilimea dreaptă din text se scrie \\", un rând nou \\n.`,
    };
  }
  /* răspunsurile scurte pe care le dă chiar întrebarea: {"pericol":true}, {"variante":[]} */
  const scurt = JSON.stringify(v);
  if ("pericol" in v || (scurt.length > 4 && laIntrebare(D, x).includes(scurt))) return { text };
  const lipsesc = x.chei.filter(({ cheie }) => !(cheie in v)).map(({ cheie }) => `„${cheie}”`);
  const liste = x.chei
    .filter(({ cheie, lista }) => lista && v[cheie] != null && !Array.isArray(v[cheie]))
    .map(({ cheie }) => `„${cheie}”`);
  /* o listă goală e un răspuns: „asta nu se scrie” */
  const putine = x.chei.filter(({ cheie, cate }) => v[cheie]?.length && v[cheie].length < cate);
  return lipsesc.length || liste.length || putine.length
    ? {
        rau: [
          lipsesc.length &&
            `lipsește ${lipsesc.join(", ")}. Dacă n-ai ce scrie acolo, pui null sau []`,
          liste.length && `${liste.join(", ")} trebuie să fie o listă, cu [ ]`,
          ...putine.map(
            ({ cheie, cate }) => `la „${cheie}” trebuie ${cate}, nu ${v[cheie].length}`,
          ),
        ]
          .filter(Boolean)
          .join("; "),
      }
    : { text };
}
/* Un răspuns îndreptat schimbă tot ce s-a întrebat după el: întrebările acelea pleacă și se pun din nou. */
function uita(D) {
  const dupa = Math.min(
    ...D.cereri.filter((x) => x.scris && x.scris !== scris(D, x)).map((x) => x.tura),
  );
  for (const x of D.cereri.filter((y) => y.tura > dupa))
    for (const ce of ["cerere", "raspuns"])
      fs.rmSync(path.join(D.dosar, numele(x, ce)), { force: true });
  D.cereri = D.cereri.filter((x) => x.tura <= dupa);
}
const caIntrebare = (messages) =>
  messages.length === 1
    ? messages[0].content
    : `${messages[0].content}\n\n---\nDISCUȚIA. Răspunzi la ultimul mesaj, ca Nous:\n${messages
        .slice(1)
        .map((m) => `\n${m.role === "user" ? "OMUL" : "NOUS"}: ${m.content}`)
        .join("\n")}`;

/* Ce scrie pe ecran când are de întrebat. O întrebare care încape în cele 30.000 de semne pe care le arată un terminal de agent se
   citește de aici, fără să mai deschidă fișierul. */
const INCAPE = 27_500;
/* pe Windows, comenzile trec printr-un „sh” care mănâncă „\”; „C:/…” îl înțeleg toți */
function caleSh(f) {
  const cale = path.sep === "\\" ? f.replaceAll("\\", "/") : f;
  return /^[\w./:-]+$/.test(cale) ? cale : `'${cale.replaceAll("'", "'\\''")}'`;
}
const comanda = () =>
  process.env.NOUS_COMANDA || `node ${caleSh(path.join(root, "unelte/treaba.mjs"))}`;
function cere(D, L, are) {
  const la = (x, ce) => caleSh(path.join(D.dosar, numele(x, ce)));
  const ale = L.filter((x) => !x.orb);
  /* o întrebare pusă a doua oară s-a mai văzut o dată: ajunge locul ei */
  const incap =
    !ale.some((x) => x.lipsa || x.rau) &&
    ale.reduce((n, x) => n + laIntrebare(D, x).length, 0) <= INCAPE;
  const out = [
    `NOUS ARE ${L.length === 1 ? "O ÎNTREBARE" : `${L.length} ÎNTREBĂRI`} PENTRU TINE (codul 10 nu e o greșeală).${ale.length ? " Tu ești modelul lui: faci întocmai ce scrie acolo." : ""}`,
  ];
  if (L.some((x) => x.lipsa)) {
    const ei = D.cereri.flatMap((x) => [numele(x, "cerere"), numele(x, "raspuns")]);
    const straine = fs
      .readdirSync(D.dosar)
      .filter((x) => ![...ei, "treaba.json", "gata.md", SEMN].includes(x));
    out.push(
      `Nu găsesc încă răspunsul ${L.filter((x) => x.lipsa)
        .map((x) => x.nr)
        .join(
          " și ",
        )}.${straine.length ? ` În dosar mai e ${straine.join(", ")}: dacă acolo l-ai scris, pune-l sub numele de mai jos.` : ""}`,
    );
  }
  for (const x of L) {
    const forma = x.json ? "doar JSON" : "textul răspunsului";
    if (x.rau) out.push(`Răspunsul ${x.nr} nu se poate folosi: ${x.rau}`);
    if (x.orb)
      out.push(
        `${x.nr}. ALEGERE PE NEVĂZUTE. Pornește un agent nou, care nu știe ce ai scris, și dă-i doar atât: „Citește ${la(x, "cerere")} și fă întocmai ce scrie acolo. Răspunsul, doar JSON, îl scrii în ${la(x, "raspuns")}. Nu deschide altceva din dosar.” Dacă nu poți porni agenți, răspunzi tu, ca omul descris acolo.`,
      );
    else
      out.push(
        `${x.nr}. ${incap ? "Întrebarea e mai jos" : `Citește ${la(x, "cerere")}`}; răspunsul, ${forma}, în ${la(x, "raspuns")}`,
      );
    if (x.poze?.length) out.push(`   Te uiți și la: ${x.poze.map(caleSh).join(", ")}`);
  }
  const mers = `${comanda()} --dosar ${caleSh(D.dosar)}`;
  out.push(
    ale.length
      ? `Scrii ${ale.length > 1 ? "răspunsurile" : "răspunsul"} și mergi mai departe dintr-o singură comandă:\n${ale.map((x) => `cat > ${la(x, "raspuns")} <<'NOUS'\n…\nNOUS`).join("\n")}\n${mers}`
      : `După ce e scris răspunsul:\n${mers}`,
  );
  if (are) out.push(`Ce a ieșit până acum e deja bun de folosit. Dacă ajunge: ${mers} --ajunge`);
  if (incap)
    for (const x of ale) out.push(`========== ÎNTREBAREA ${x.nr} ==========\n${laIntrebare(D, x)}`);
  return out.join("\n\n");
}

/* ---------- drumul ---------- */
export async function treaba(args, spune = console.log) {
  const o = argumente(args);
  if (!o.restul.length && !o.poza.length && !o.dosar) {
    spune(await lista());
    return 0;
  }
  const noua = o.restul.length || o.poza.length ? cererea(o) : null;
  curata();
  const dosar = loculEi(o, noua);
  fs.mkdirSync(dosar, { recursive: true, mode: 0o700 });
  const elibereaza = ocupa(dosar);
  try {
    return await mergi(o, deschide(o, noua, dosar), spune);
  } finally {
    elibereaza();
  }
}
async function mergi(o, D, spune) {
  uita(D);
  D.tura++;
  const lipsa = D.cereri.map((x) => ({ ...x, ...raspunsul(D, x) })).filter((x) => x.lipsa || x.rau);
  if (lipsa.length && !o.ajunge) {
    spune(cere(D, lipsa, D.are));
    return ASTEAPTA;
  }
  const P = await nous(lafel(D));
  const runda = D.inainte.length;
  const dati = new Map();
  const noi = [];
  const sample = cuModel(
    async ({ messages, images, obiect }) => {
      const cerere = caIntrebare(messages);
      const n = dati.get(cerere) ?? 0;
      dati.set(cerere, n + 1);
      const cheie = amprenta([runda, cerere, images.length, n]);
      const x = D.cereri.find((y) => y.cheie === cheie);
      const gata = x && raspunsul(D, x).text;
      if (gata) {
        x.scris = gata;
        return { text: gata };
      }
      if (o.ajunge) throw Object.assign(new Error("oprit"), { code: "cancelled" });
      const nou = {
        nr: Math.max(0, ...D.cereri.map((y) => y.nr)) + 1,
        tura: D.tura,
        cheie,
        json: obiect,
        chei: obiect ? cheile(cerere) : [],
        ...(PE_NEVAZUTE.test(cerere) ? { orb: true } : {}),
        ...(images.length ? { poze: D.cerere.poze } : {}),
      };
      D.cereri.push(nou);
      noi.push(nou);
      pune(D, numele(nou, "cerere"), `${cerere}\n`);
      return new Promise(() => {});
    },
    { vede: true },
  );
  const { poze, ...cerere } = D.cerere;
  const imagini = poze.map(
    (f) =>
      `data:image/${POZE[path.extname(f).toLowerCase()]};base64,${citeste(f).toString("base64")}`,
  );
  /* Când nu mai e nimic de făcut fără un răspuns, programul nu mai are ce aștepta: Node spune asta singur, prin „beforeExit”. */
  const oprit = new Promise((gata) => process.once("beforeExit", () => gata(null)));
  const R = await Promise.race([
    chat(P, { ...cerere, inainte: D.inainte, imagini }, sample, { scurt: true }),
    oprit,
  ]);
  if (!R) {
    const t = P.H.talk.mesaje.at(-1);
    D.are = !!(t.scris || t.treaba || t.idei);
    tine(D);
    if (t.ajutor) spune(`${P.helpNow}\n\nSpune-i întâi omului numerele astea.\n`);
    else if (P.maybeDanger(P.foldA(t.om))) spune(`${P.helpLine}\n`);
    const x = D.cereri.findLast((y) => y.scris && y.chei.some(({ cheie }) => cheie === "text"));
    const deCe = x && x.tura === D.tura - 1 && P.deCeNuIntra(t, obiectul(x.scris).text);
    if (deCe)
      spune(
        `Textul din răspunsul ${x.nr} n-a intrat: ${deCe}. A rămas cel ales. Dacă îl vrei pe al tău, îndreaptă ${caleSh(path.join(D.dosar, numele(x, "raspuns")))} și rulează din nou.\n`,
      );
    spune(cere(D, noi, D.are));
    return ASTEAPTA;
  }
  D.mesajul = R.mesajul;
  tine(D);
  pune(D, "gata.md", `${R.text}\n`);
  if (o.json) {
    spune(JSON.stringify({ ...R, dosar: D.dosar }, null, 1));
    return 0;
  }
  if (R.fel === "ajutor") {
    spune(
      `${R.text}\n\n(Pentru tine, agentul: omul poate fi în pericol. Dă-i întâi numerele astea, cu vorbe calde. Ce a cerut nu se scrie acum.)`,
    );
    return 0;
  }
  const cap = { gata: "GATA", cere: "MAI LIPSEȘTE CEVA DE LA OM", oprit: "OPRIT AICI" }[R.stare];
  spune(`${cap ?? "N-A MERS"}: ${R.inteles}\n\n${R.text}\n`);
  spune(
    [
      "---",
      R.de_completat.length &&
        `Ce știe doar omul și lipsește din text: ${R.de_completat.join("; ")}.`,
      `Același text, în fișier: ${caleSh(path.join(D.dosar, "gata.md"))}`,
      `Dacă omul vrea altceva la el: ${comanda()} --dosar ${caleSh(D.dosar)} "ce vrea altfel"`,
    ]
      .filter(Boolean)
      .join("\n"),
  );
  return R.stare === "gresit" ? 1 : 0;
}
async function lista() {
  const P = await nous();
  P.S.sample = true;
  return `CE POȚI CERE. Scrii cererea ca omul, cu ce e al lui; ce scrie în [ ] pui într-un fișier, după cerere.
${P.stieAcum()
  .map(
    (g) =>
      `\n${g.grup}\n${g.ce.map((x) => `- ${x.fel ? `${x.fel}: ` : ""}„${x.cere}”${x.lipeste ? ` [${x.lipeste}]` : ""}`).join("\n")}`,
  )
  .join("\n")}

Și orice întrebare despre ce face un text, o poză sau un preț cu omul care le vede: răspunsul vine din legi.

${comanda()} "cererea" [fișier]
La un text nou spui și cine îl citește, unde și ce să facă după: --cui "vecinii din cartier" --unde "pe Facebook" --pas "vin sâmbătă". La idei, ce face omul: --despre "florărie de cartier, buchet de 80 de lei". Când știi care din listă e, îi spui numele: --fel harta. Fiecare scutește o întrebare.`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  treaba(process.argv.slice(2)).then(
    (cod) => (process.exitCode = cod),
    (e) => {
      console.error(
        e.alOmului || /^(?:invalid_request|prompt_too_large)$/.test(e.code)
          ? e.message
          : e.path
            ? `Nu pot scrie în „${e.path}” (${e.code}). Alege alt dosar: --dosar CALEA`
            : e,
      );
      process.exitCode = 1;
    },
  );
