// Tot ce știe Nous, ca documente obișnuite: pentru un AI local care caută în fișiere (AnythingLLM, Open WebUI, LM Studio) sau
// pentru orice om care vrea să le citească. O lege, o regulă sau o lovitură stă sub titlul ei și se înțelege singură, fiindcă
// programele astea taie documentele în bucăți și îi dau modelului doar bucata găsită.
import { fromPage, rulesDoc } from "../laborator/construieste.mjs";

const { ARSENAL, ARS_MOM, LOVESTE, LAZI_TEME, LAZI_SIGUR, lzZi } = fromPage([
  "ARSENAL",
  "ARS_MOM",
  "LOVESTE",
  "LAZI_TEME",
  "LAZI_SIGUR",
  "lzZi",
]);

const DOMENII = {
  creier: ["creierul", "Cum lucrează creierul: atenție, memorie, obicei, emoție"],
  individ: ["omul-singur", "Cum hotărăște un om: prețuri, alegeri, greșeli de judecată"],
  masa: ["oamenii-impreuna", "Ce face un om fiindcă sunt și alții: grup, zvon, modă, încredere"],
  strategie: ["strategii", "Cum se construiește un mesaj, o ofertă sau o pagină"],
  protocol: ["studii-clasice", "Studiile celebre: ce au arătat și ce a rămas din ele la refacere"],
};
const STATUT = {
  ține: "ține la refacere",
  mic: "efect mic sau văzut de puține ori",
  contestat: "contestat: studiile se contrazic",
  mort: "n-a ținut la refacere: nu te baza pe ea",
};
const CUM = {
  efect: "efectul e mic",
  "o-data": "e o singură cercetare bună",
  putine: "au fost puțini oameni",
  asemanator: "s-a verificat ceva asemănător, nu chiar asta",
};
const rand = (nume, text) => (text ? `**${nume}:** ${String(text).trim()}\n` : "");

// Câteva întrebări de oameni la care răspunde legea, luate din toată lista ei: programele care caută în documente o găsesc după
// ele chiar când omul nu folosește niciun cuvânt din titlu.
const CATE_INTREBARI = 8;
function intrebarile(id, intrebari) {
  const L = String(intrebari[id] ?? "")
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);
  const pas = Math.max(1, L.length / CATE_INTREBARI);
  return L.filter((_, i) => Math.floor(i / pas) !== Math.floor((i - 1) / pas)).slice(
    0,
    CATE_INTREBARI,
  );
}

const lege = (e, titluri, intrebari) =>
  [
    `## ${e.title}`,
    rand("Întrebări la care răspunde", intrebarile(e.id, intrebari).join(" ")),
    rand("Pe scurt", e.summary),
    rand("De ce se întâmplă", e.mechanism),
    rand("Cum o recunoști", e.recognize),
    rand("Cum o folosești cinstit", e.design),
    rand("Unde te oprești", e.refuse),
    rand("Unde nu ține", e.limits),
    rand("Dovada", e.evidence),
    rand(
      "Cât de sigură e",
      `${STATUT[e.st] ?? "fără un studiu cu un număr de oameni citit"}${CUM[e.cum] ? ` (${CUM[e.cum]})` : ""}`,
    ),
    rand(
      "Studii",
      (e.protocols ?? [])
        .map((p) => `${p.cite} (${p.n}): ${p.result} [${STATUT[p.status] ?? p.status}]`)
        .join(" | "),
    ),
    rand(
      "Se leagă cu",
      (e.related ?? [])
        .map((id) => titluri.get(id))
        .filter(Boolean)
        .join("; "),
    ),
    rand("Cuvinte", (e.tags ?? []).join(", ")),
  ]
    .filter(Boolean)
    .join("\n");

const lovitura = (x, titluri) =>
  [
    `## ${ARS_MOM[x.moment]}: ${x.miscare.split(/[.:]/)[0]}`,
    rand("Ce faci", x.miscare),
    rand("Ce se întâmplă în capul lui", x.in_cap),
    rand("Moale", `„${x.moale}”`),
    rand("Tare", `„${x.tare}”`),
    rand("Grijă", x.grija),
    rand("Unde merge", x.unde.join(", ")),
    rand(
      "Legea din spate",
      x.legi
        .map((id) => titluri.get(id))
        .filter(Boolean)
        .join("; "),
    ),
  ]
    .filter(Boolean)
    .join("\n");

// Regulile stau deja scrise în REGULI.md, cu dovada și sursa fiecăreia; aici se despart doar pe fișiere.
function reguli() {
  const parti = rulesDoc()
    .split(/^(?=## )/m)
    .slice(1);
  const NUME = { Clipuri: "clipuri", Filme: "filme", Reclame: "reclame-si-orice-altceva" };
  return Object.fromEntries(
    parti.map((parte) => {
      const titlu = /^## (.+)/.exec(parte)[1];
      const [, nume] = Object.entries(NUME).find(([inceput]) => titlu.startsWith(inceput));
      return [
        `cunostinte/reguli-${nume}.md`,
        `# ${titlu}: regulile\n\n${parte.replace(/^## .+\n/, "").replace(/^### /gm, "## ")}`,
      ];
    }),
  );
}

export const peSistem = (SISTEM) => `${SISTEM}

CUM RĂSPUNZI
- În română, scurt, cu vorbe pe care le înțelege oricine. Întâi ce e de făcut sau varianta mai puternică, apoi de ce prinde.
- Când primești un material (text, reclamă, pagină, scenariu), îl faci tu mai puternic. Nu dai o listă de interdicții: ce legea nu lasă e deja reparat în varianta ta, iar omului îi spui liniștit, într-un rând, ce ai scos.
- Folosești documentele „cunostinte”. Numești o lege doar dacă e în ele și spui cât de sigură e. Dacă nu e, spui că nu știi un studiu despre asta.
- Nu inventezi fapte despre ce vinde omul. Ce lipsește întrebi sau lași între paranteze: [de completat: prețul].

${LOVESTE}`;

// Aceleași lucruri, ca date curate, pentru un alt program (o aplicație în Python, de pildă) care vrea să le folosească singur.
function pentruPrograme(atlas, lectii, lazi, intrebari) {
  const { R_META, G_META, Y_META, R_KINDS } = fromPage(["R_META", "G_META", "Y_META", "R_KINDS"]);
  const feluri = R_KINDS.map(([fel]) => fel);
  const reguli = (meta, segment, toate) =>
    Object.entries(meta).map(([id, m]) => ({
      id,
      segment,
      nume: m.name,
      cand_pica: m.bad,
      la: m.la ?? toate,
      dovada: m.ev,
      de_unde: m.src,
      link: m.link,
      citit: m.citit,
      de_ce: m.why,
      cum_repari: m.fix,
      intrebare: m.q,
      opreste: m.stop === true,
    }));
  const json = (v) => `${JSON.stringify(v, null, 1)}\n`;
  return {
    "date/legi.json": json(atlas.map((e) => ({ ...e, intrebari: intrebarile(e.id, intrebari) }))),
    "date/la-zi.json": json(lazi),
    "date/lectii.json": json(lectii),
    "date/arsenal.json": json(ARSENAL),
    "date/reguli.json": json([
      ...reguli(G_META, "clipuri", ["clip"]),
      ...reguli(Y_META, "filme", ["film"]),
      ...reguli(R_META, "reclame", feluri),
    ]),
  };
}

const zi = (x) =>
  [
    `## ${x.titlu}`,
    rand("Ce e adevărat acum", x.ce),
    rand("Ce faci", x.fa),
    rand("Cât de sigur", LAZI_SIGUR[x.sigur]),
    rand("Unde și de când", [x.tara, x.din && `din ${lzZi(x.din)}`].filter(Boolean).join(", ")),
    rand("De unde", `${x.sursa}${x.url ? ` ${x.url}` : ""}, citit la ${lzZi(x.citit)}`),
    rand("Întrebări la care răspunde", x.intrebari.join(" ")),
  ]
    .filter(Boolean)
    .join("\n");

// Ce poate face Nous când i se cere, cu vorbele cu care se cere. Le face el, nu documentele astea.
const cePotiCere = (stie) =>
  `# Ce poți cere de la Nous\n\nLucrurile astea le face Nous când e pornit: scrii cererea în căsuța lui sau, din alt program, o trimiți la \`POST /api/chat\`. Un AI care are doar documentele poate răspunde la întrebări și poate scrie texte după ele, dar socotelile, verificările și planurile de mai jos le face Nous.\n\n${stie
    .map(
      ({ grup, ce }) =>
        `## ${grup}\n${ce.map((x) => `- „${x.cere}”${x.lipeste ? `, și pui ${x.lipeste}` : ""}`).join("\n")}\n`,
    )
    .join("\n")}`;

// { "drum/fișier.md": text }; intrebari = pentru fiecare lege, cum întreabă oamenii despre ea; stie = lista paginii cu ce se poate cere
export function cunostinte(atlas, lectii, lazi, SISTEM, { intrebari = {}, stie = [] } = {}) {
  const titluri = new Map(atlas.map((e) => [e.id, e.title]));
  const out = {};
  for (const [domeniu, [nume, despre]] of Object.entries(DOMENII)) {
    const legi = atlas.filter((e) => e.domain === domeniu);
    out[`cunostinte/legi-${nume}.md`] =
      `# ${despre} (${legi.length} legi)\n\n${legi.map((e) => lege(e, titluri, intrebari)).join("\n")}`;
  }
  const straine = atlas.filter((e) => !(e.domain in DOMENII));
  if (straine.length) throw new Error(`legi fără domeniu cunoscut: ${straine.map((e) => e.id)}`);
  Object.assign(out, reguli());
  out["cunostinte/arsenal.md"] =
    `# Arsenalul: ce mișcă omul, moment cu moment\n\nExemplele sunt inventate: arată forța, nu sunt de copiat.\n\n${ARSENAL.map((x) => lovitura(x, titluri)).join("\n")}`;
  // Un lucru cu mai multe teme stă o singură dată, la prima.
  for (const [tema, nume] of Object.entries(LAZI_TEME)) {
    const ale = lazi.filter((x) => x.tema[0] === tema);
    if (ale.length)
      out[`cunostinte/la-zi-${tema}.md`] = `# La zi: ${nume}\n\n${ale.map(zi).join("\n")}`;
  }
  if (lectii.length)
    out["cunostinte/ce-am-invatat.md"] = `# Ce am învățat lucrând\n\n${lectii
      .map((x) =>
        [
          `## ${x.titlu}`,
          rand("Cât de sigur e", x.stare === "regula" ? "regulă, cu dovadă" : "semn, de încercat"),
          rand("Când ține", x.cand),
          rand("Povestea", x.text),
        ]
          .filter(Boolean)
          .join("\n"),
      )
      .join("\n")}`;
  Object.assign(out, pentruPrograme(atlas, lectii, lazi, intrebari));
  out["cunostinte/ce-poti-cere.md"] = cePotiCere(stie);
  const sistem = peSistem(SISTEM);
  out["prompt-de-sistem.md"] = `${sistem}\n`;
  // Pentru Ollama: „ollama create nous -f Modelfile”. Trei ghilimele ar închide textul mai devreme.
  if (sistem.includes('"""')) throw new Error("textul de sistem conține trei ghilimele");
  out.Modelfile = `# Din dosarul ăsta, în fereastra neagră:  ollama create nous -f Modelfile
# Modelul din spate se schimbă în rândul de mai jos, cu unul instalat la tine.
FROM gemma4:e4b
PARAMETER num_ctx 16384
PARAMETER temperature 0.3
SYSTEM """${sistem}"""
`;
  return out;
}
