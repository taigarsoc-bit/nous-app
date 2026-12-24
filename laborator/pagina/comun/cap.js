/* ---------- ce se întâmplă în capul omului: legea, clipa și cum ajungi la el ---------- */
/* Partea de pe fișă pe care omul o citește cu plăcere. Cine vede primul materialul (poza, textul, cadrele, scriptul) povestește
   ce pățește cel care dă peste el, clipă cu clipă; cine scrie varianta finală spune cum câștigă fiecare clipă pierdută. Pagina
   verifică: dovada chiar e în material, legea ține și a măsurat chiar ce spune pasul, nu se vorbește de bucăți de creier. */

/* id: [ce face în capul omului, pe înțeles; din ce s-a aflat; la ce clipe are voie]. O lege stă doar la clipa pe care studiile ei
   chiar au măsurat-o: privirile și clicurile la „oprește”, memoria la „rămâne”, faptele și banii la „face pasul”. */
const CAP_LEGI = {
  "marime-si-centru": [
    "ochiul merge întâi la ce e mare și la ce stă spre mijloc, mai ales când are puțini vecini",
    "priviri",
    "opreste",
  ],
  "text-mediu": [
    "scrisul prea mic nu se citește în fugă, iar cel uriaș acoperă poza",
    "clicuri",
    "opreste pricepe",
  ],
  "ecoul-interogarii": [
    "titlul care are chiar vorbele căutate e apăsat ceva mai des",
    "clicuri",
    "opreste",
  ],
  "titlu-simplu": ["titlurile cu vorbe simple sunt deschise ceva mai des", "clicuri", "opreste"],
  "titluri-vagi": [
    "merge cel mai bine titlul care spune despre ce e și lasă pe dinafară un singur lucru",
    "clicuri",
    "opreste",
  ],
  "lectura-continuata": [
    "vorbele simple și frazele scurte îl duc mai des până la capăt",
    "fapte",
    "opreste pricepe",
  ],
  "viteza-bucuriei": ["omul stă cât timp bucuria crește", "priviri", "opreste vrea"],
  "gol-curiozitate": ["când e curios, plătește și așteaptă ca să afle", "fapte", "opreste vrea"],
  "cincizeci-de-milisecunde": [
    "o pagină îi place sau nu dintr-o clipă",
    "păreri",
    "opreste pricepe",
  ],
  "o-privire": [
    "ce pricepe dintr-o clipă îi place pe loc; ce trebuie ghicit, doar când are timp",
    "păreri",
    "pricepe",
  ],
  "semnalizare-vizuala": [
    "un titlu, o culoare sau o săgeată îi arată unde să se uite și îl ajută să priceapă",
    "memorie",
    "pricepe",
  ],
  "incarcare-cognitiva": [
    "când vin prea multe deodată, rămâne puțin din fiecare",
    "memorie",
    "pricepe ramane",
  ],
  "etalon-familiar": [
    "o cifră pusă lângă ceva știut se înțelege și se ține minte",
    "memorie",
    "pricepe ramane",
  ],
  jargon: ["vorbele grele se citesc greu și sunt primite mai rece", "fapte", "pricepe"],
  "blestemul-cunoasterii": [
    "cine știe bine un lucru sare tocmai pașii pe care ceilalți nu-i știu",
    "păreri",
    "pricepe",
  ],
  concret: [
    "ce vezi cu ochii minții rămâne mai bine decât o vorbă largă",
    "memorie",
    "pricepe vrea ramane",
  ],
  "produs-in-mana": [
    "mâna care ține lucrul îl face să-l vrea; o față strânge mai ales aprecieri",
    "păreri",
    "vrea",
  ],
  "emotie-din-produs": [
    "emoția ajută când vine din ce face lucrul, nu dintr-o poveste străină",
    "păreri",
    "vrea",
  ],
  "cuvant-cu-gust": [
    "vorbele pe care le guști, le miroși sau le atingi îl fac să vrea",
    "păreri",
    "vrea crede",
  ],
  "marcaj-artizanal": [
    "„făcut de mână” îl face să-l vrea ceva mai tare, mai ales la cadouri",
    "păreri",
    "vrea",
  ],
  "culise-operationale": [
    "când vede munca din spate, prețuiește mai mult lucrul",
    "păreri",
    "vrea crede",
  ],
  "transport-narativ": [
    "prins într-o poveste, caută mai puține motive să zică nu",
    "păreri",
    "vrea crede",
  ],
  rasturnari: ["poveștile în care lucrurile se întorc plac ceva mai mult", "păreri", "vrea"],
  "pret-taiat": [
    "prețul vechi adevărat, pus lângă cel nou, face oferta să pară mai bună",
    "cumpărături",
    "vrea face",
  ],
  ancorare: ["primul număr văzut trage după el cât i se pare de scump restul", "păreri", "vrea"],
  scarcitate: ["ce e puțin pare mai de preț", "păreri", "vrea"],
  "cernerea-clicurilor": [
    "când îi spui la ce îi folosește, din aceleași clicuri ies mai multe comenzi",
    "cumpărături",
    "vrea face",
  ],
  "eu-nu-noi": [
    "„verific eu” îl mulțumește mai mult decât „verificăm noi”",
    "păreri",
    "vrea crede",
  ],
  "capete-calde": ["vorba caldă ajută la început și la sfârșit, nu la mijloc", "păreri", "vrea"],
  "fluenta-adevar": ["ce se citește ușor e crezut ceva mai ușor", "păreri", "crede"],
  "mai-multe-dovezi": [
    "un fapt care se poate verifica ajută; laudele la rând îl fac să bănuiască ceva",
    "păreri",
    "crede",
  ],
  "cunoastere-persuasiunii": [
    "când simte că vrei să-l convingi, crede mai puțin",
    "păreri",
    "crede",
  ],
  "minus-recunoscut": ["cine spune și minusul e crezut mai ușor", "păreri", "crede"],
  "nota-si-numarul": ["multe păreri atrag, chiar și când nota e slabă", "fapte", "crede"],
  "cere-pasul": ["când îi spui limpede ce să facă, unii fac pe loc", "cumpărături", "face"],
  frictiune: ["ce cere puțin efort se face mai des", "fapte", "face"],
  "taie-randuri": ["când ceri puțin, răspund mai mulți", "fapte", "face"],
  "retur-usor": ["când știe că îl poate da înapoi ușor, cumpără mai des", "cumpărături", "face"],
  "presupunerea-defectului": [
    "la „ce v-a încurcat?” primești mai des răspunsul adevărat",
    "fapte",
    "face",
  ],
  reamintirile: ["o reamintire după o zi-două ajută puțin; în prima oră strică", "fapte", "face"],
  "apel-frica": [
    "un pericol mișcă mai ales când vine cu un gest care chiar ajută",
    "fapte",
    "face",
  ],
  "pozitie-seriala": [
    "începutul și sfârșitul se țin minte, mijlocul mai puțin",
    "memorie",
    "ramane",
  ],
  restorff: ["singurul lucru altfel decât restul se ține minte", "memorie", "ramane"],
  "auto-referinta": ["ține minte mai bine ce se leagă de el", "memorie", "ramane"],
  "anecdota-si-procentul": [
    "o poveste se ține minte mai bine decât o cifră",
    "memorie",
    "pricepe ramane",
  ],
  "ghicitul-prealabil": [
    "ce a încercat să ghicească înainte ține minte mai bine",
    "memorie",
    "ramane",
  ],
  "fraza-dublata": [
    "scrisul de pe ecran ajută vorbele, dar ia din ce se vede",
    "memorie",
    "pricepe ramane",
  ],
  "amanuntul-savuros": [
    "un amănunt frumos, dar pe lângă, ia din idee",
    "memorie",
    "pricepe ramane",
  ],
  "emotie-raspandire": [
    "mai departe pleacă uimirea, furia și ce e folositor; tristețea, mai rar",
    "fapte",
    "ramane",
  ],
  "aproape-de-casa": ["ce e de la noi se trimite mai des", "fapte", "ramane"],
};
/* legile din care se povestește, pe feluri de material */
const CAP_LA = {
  poza: "marime-si-centru text-mediu o-privire semnalizare-vizuala incarcare-cognitiva produs-in-mana emotie-din-produs fluenta-adevar restorff",
  vorbe:
    "titlu-simplu titluri-vagi o-privire lectura-continuata concret etalon-familiar incarcare-cognitiva jargon cuvant-cu-gust emotie-din-produs marcaj-artizanal mai-multe-dovezi cunoastere-persuasiunii minus-recunoscut pozitie-seriala auto-referinta restorff frictiune cere-pasul",
  perete:
    "marime-si-centru o-privire text-mediu concret cuvant-cu-gust etalon-familiar incarcare-cognitiva restorff frictiune pozitie-seriala",
  bani: "pret-taiat scarcitate nota-si-numarul",
  cautare:
    "ecoul-interogarii titlu-simplu concret etalon-familiar cernerea-clicurilor mai-multe-dovezi cunoastere-persuasiunii minus-recunoscut cere-pasul frictiune restorff",
  pagina: "cincizeci-de-milisecunde o-privire produs-in-mana retur-usor nota-si-numarul",
  mesaj:
    "o-privire lectura-continuata taie-randuri frictiune presupunerea-defectului reamintirile eu-nu-noi capete-calde concret auto-referinta pozitie-seriala cunoastere-persuasiunii mai-multe-dovezi jargon cuvant-cu-gust restorff",
  clip: "marime-si-centru viteza-bucuriei gol-curiozitate lectura-continuata o-privire concret etalon-familiar blestemul-cunoasterii incarcare-cognitiva fraza-dublata amanuntul-savuros emotie-din-produs produs-in-mana cuvant-cu-gust transport-narativ rasturnari mai-multe-dovezi cunoastere-persuasiunii ghicitul-prealabil auto-referinta pozitie-seriala anecdota-si-procentul emotie-raspandire aproape-de-casa apel-frica cere-pasul frictiune",
  film: "titluri-vagi gol-curiozitate viteza-bucuriei concret etalon-familiar blestemul-cunoasterii incarcare-cognitiva amanuntul-savuros anecdota-si-procentul transport-narativ rasturnari ghicitul-prealabil auto-referinta pozitie-seriala emotie-raspandire aproape-de-casa apel-frica",
};
const capRank = (id) => (atlasById.has(id) ? stRank(atlasById.get(id)) : 9);
const capLegi = (...unde) =>
  [...new Set(unde.filter(Boolean).flatMap((k) => CAP_LA[k].split(" ")))].filter(
    (id) => CAP_LEGI[id] && capRank(id) <= 1,
  );
/* legile, puse sub clipa la care au voie: cine răspunde alege întâi clipa, apoi legea */
const capLista = (ids) =>
  Object.entries(ARS_MOM)
    .map(([m, nume]) => {
      const L = ids.filter((id) => CAP_LEGI[id][2].split(" ").includes(m));
      return L.length
        ? `   ${nume} („${m}”): ${L.map((id) => `${id} = ${CAP_LEGI[id][0]}`).join("; ")}`
        : "";
    })
    .filter(Boolean)
    .join("\n");

/* Întrebarea, pusă la primul pas care vede materialul întreg. cum = unde dă omul peste el; clipe = cum se numesc clipele; vezi = ce
   dovadă se cere; cati = câți pași; poza = se spune și locul din imagine; ramas = după cât timp se întreabă ce a rămas. */
const capCere = ({
  ids,
  cum,
  clipe,
  vezi,
  cati,
  poza,
  ramas = "dacă l-ar vedea o singură secundă",
}) => {
  const loc = poza ? ',"i":1,"x":50,"y":40' : "";
  return `"cap": CE SE ÎNTÂMPLĂ ÎN CAPUL LUI. Un om dă peste material ${cum} și nu-l cunoaște pe autor. Întâi te uiți o clipă, ca el, nu ca un specialist; abia apoi scrii ce ți s-a întâmplat, în ordine, în ${cati}. Primul pas e unde ajunge ochiul sau gândul înainte de orice, chiar dacă acolo nu e nimic. Ultimul e de ce rămâne sau de ce pleacă. Fiecare pas:
   {"clipa":"…","moment":"opreste","vezi":"…","ce":"…","fiindca":"…","lege":"…","fa":"…","bine":false${loc}}
   - "clipa": când, 1–4 cuvinte: ${clipe}.
   - "moment": ce se joacă atunci: „opreste”, „pricepe”, „vrea”, „crede”, „face” (pasul) sau „ramane” (în minte).
   - "vezi": de la ce pornește: ${vezi}. Un pas fără dovadă se aruncă.
   - "ce": ce face ochiul sau mintea lui, la prezent, cel mult 14 cuvinte, fără punct la capăt, ca și cum ai sta lângă el: „ochiul cade pe masa goală, nu pe ceas”. Aici intră și ce simte: poftă, grijă, plictiseală, ușurare.
   - "fiindca": de ce tocmai aici, cel mult 12 cuvinte, cu ce e în material: „ceasul e mic și stă în colț”. Se citesc legate, „ce, fiindcă fiindca.”, deci nu începe cu „fiindcă”, „ca” sau „pentru că”.
   - "lege": legea care spune chiar asta, dintre cele de mai jos de la momentul pasului; altă lege la fiecare pas. Dacă niciuna nu se potrivește, alegi alt pas.
   - "fa": ce ar face autorul ca să ajungă la el, un îndemn de cel mult 12 cuvinte: „apropie-te până ceasul ține jumătate din poză”. La un pas bun, ce păstrează.
   - "bine": true dacă la clipa asta materialul lucrează deja pentru autor. Dacă ceva chiar lucrează, măcar un pas o spune.${
     poza
       ? `\n   - "i", "x", "y": a câta imagine și locul la care se uită, la sută din lățime și din înălțime, socotit din colțul din stânga sus: mijlocul e 50 și 50. null toate trei, dacă nu e un loc anume.`
       : ""
   }
   LEGILE, după moment:
${capLista(ids)}
   Vorbești despre ochi, atenție, minte, memorie, poftă, dorință. Nu numești părți din creier, hormoni sau „subconștientul”, nu scrii că se „activează” ceva, nu pui procente și nu spui cât se vinde.
"ramane": ce i-ar rămâne în minte ${ramas}, cu vorbele lui, cel mult 7 cuvinte: „un ceas mic pe o masă mare”.`;
};
const CAP_FORMA = '"cap":[…],"ramane":"…"';

/* vorbe despre creier pe care niciun studiu de aici nu le-a măsurat */
const CAP_NU =
  /dopamin|serotonin|oxitocin|cortizol|adrenalin|endorfin|hormon|amigdal|hipocamp|cortex|prefrontal|limbic|reptilian|caudat|striat|insul[ăa] (?:cerebral|anterioar)|neuron|sinaps|subcon[sș]tient|se activeaz|activeaz[ăa] (?:o )?(?:zon|part|centr)|emisfer/i;
const capBare = (t, n) =>
  cut(
    String(txtOf(t) || "")
      .replace(/^(?:fiindcă|pentru că|deoarece)\s+/i, "")
      .replace(/[.\s]+$/, ""),
    n,
  );
/* Pașii, citiți cu grijă. ok(vezi) = dovada chiar e în material sau e spusă despre o imagine. O lege străină de clipă nu se
   arată: pasul rămâne, dar fără ea, dacă altfel n-ar mai fi măcar doi. */
function readCapPasi(v, ok) {
  const L = (Array.isArray(v) ? v : [])
      .filter(
        (x) =>
          isObj(x) &&
          ARS_MOM[x.moment] &&
          txtOf(x.ce) &&
          txtOf(x.fiindca) &&
          ok(x.vezi) &&
          !CAP_NU.test(`${x.ce} ${x.fiindca} ${x.fa}`),
      )
      .map((x) => {
        const id = String(x.lege ?? "")
            .replace(/^\[?(?:lege:)?|\]$/g, "")
            .trim(),
          fits =
            Object.hasOwn(CAP_LEGI, id) &&
            CAP_LEGI[id][2].split(" ").includes(x.moment) &&
            capRank(id) <= 1,
          [px, py] = [x.x, x.y].map((n) => fnum(n));
        return {
          at: cut(txtOf(x.clipa) || "", 40),
          m: x.moment,
          see: cut(txtOf(x.vezi) || "", 160),
          what: capBare(x.ce, 150),
          why: capBare(x.fiindca, 130),
          ...(fits ? { law: id } : {}),
          ...(txtOf(x.fa) ? { do: capBare(x.fa, 130) } : {}),
          ...(x.bine === true ? { ok: true } : {}),
          ...(fnum(x.p) >= 1 ? { p: Math.round(fnum(x.p)) } : {}),
          ...(px >= 0 && px <= 100 && py >= 0 && py <= 100 && px != null && py != null
            ? { i: Math.max(1, Math.round(fnum(x.i) || 1)), x: Math.round(px), y: Math.round(py) }
            : {}),
        };
      }),
    sure = L.filter((x) => x.law);
  return (sure.length >= 2 ? sure : L).slice(0, 6);
}
/* cele deja găsite, pentru cine scrie varianta nouă */
const capText = (L, ramane) =>
  Array.isArray(L) && L.length
    ? `CE SE ÎNTÂMPLĂ ACUM ÎN CAPUL LUI:
${L.map((x, i) => `${i + 1}. [${x.ok ? "lucrează deja" : "aici îl pierzi"}] ${x.see ? `${/^„|^În imagine/.test(x.see) ? x.see : `„${x.see}”`}: ` : ""}${x.what}, fiindcă ${x.why}.`).join("\n")}${ramane ? `\nDupă o secundă îi rămâne: „${ramane}”.` : ""}
`
    : "";
/* Loviturile, câte un rând, doar pentru clipele cerute. Exemplele „moale → tare” ale fiecăreia fac întrebarea de cinci ori mai
   lungă, iar textul care iese e mai șters. */
const arsenalScurt = (unde, momente) =>
  Object.entries(ARS_MOM)
    .filter(([m]) => momente.includes(m))
    .map(([m, nume]) => {
      const M = arsFor(unde, [m]);
      return M.length ? `${nume}: ${M.map((x) => `[${x.id}] ${x.miscare}`).join(" ")}` : "";
    })
    .filter(Boolean)
    .join("\n");
/* Fișa: ce spune cine a pus cele două texte alături. Pagina o crede doar cât poate verifica: vorbele dintre ghilimele sunt chiar
   în textul nou (la „bun”, în cel vechi), legea ține, iar întrebarea nu e una pe care o pune oricum pagina. */
const CAP_BANI =
  /\b(?:pret|cost|lei|reducere|redus|livrar|transport|retur|stoc|bucati|pana cand|termen)/;
function readFisa(v, L, now, old) {
  if (!isObj(v)) return null;
  const has = (text, t) =>
      [...String(t).matchAll(/„([^„”]+)”/g)].every((m) => flatR(text).includes(flatR(m[1]).trim())),
    say = (t, n) => {
      const s = txtOf(t);
      return s && !/^null$/i.test(s.trim()) && !CAP_NU.test(s) ? cut(s.trim(), n) : "";
    },
    law = String(v.lege ?? "")
      .replace(/^\[?(?:lege:)?|\]$/g, "")
      .trim(),
    rows = Array.isArray(v.pasi) ? v.pasi.filter(isObj) : [],
    prinde = say(v.prinde, 220),
    q = isObj(v.intreb) ? v.intreb : {},
    ask = say(q.q, 90),
    row = say(q.rand, 160);
  return {
    ...(prinde && has(now, prinde) ? { prinde } : {}),
    ...(Object.hasOwn(CAP_LEGI, law) && capRank(law) <= 1 ? { lege: law } : {}),
    pasi: L.map((_, i) => {
      const x = rows.find((r) => fnum(r.pas) === i + 1),
        t = x ? capBare(say(x.nou, 160), 160) : "";
      return t && (x.mana === true || has(now, t))
        ? { nou: t, ...(x.mana === true ? { mana: true } : {}) }
        : null;
    }),
    ramane: say(v.ramane, 90)
      .replace(/[„”"]/g, "")
      .replace(/[.\s]+$/, ""),
    bun: (Array.isArray(v.bun) ? v.bun : [])
      .map((t) => say(t, 170))
      .filter((t) => t && /„/.test(t) && has(old, t))
      .slice(0, 2),
    ...(ask && /___/.test(row) && !/\d/.test(row) && !CAP_BANI.test(foldKeep(ask))
      ? { intreb: { q: ask, rand: row, dupa: say(q.dupa, 200) } }
      : {}),
    proba: say(v.proba, 170),
  };
}
/* A doua citire mai schimbă textul după ce s-a scris fișa: cade ce cita vorbe care nu mai sunt în el. altul = textul e cu totul altul,
   deci cade și ce nu citează nimic. */
function fisaAcum(f, now, altul = false) {
  if (!isObj(f)) return f;
  const flat = flatR(now),
    has = (t) => flat.includes(flatR(t).trim()),
    ok = (t) => {
      const q = [...String(t ?? "").matchAll(/„([^„”]+)”/g)];
      return q.length ? q.every((m) => has(m[1])) : !altul;
    },
    { prinde, lege, ...rest } = f;
  return {
    ...rest,
    ...(prinde && ok(prinde) ? { prinde, ...(lege ? { lege } : {}) } : {}),
    pasi: (f.pasi || []).map((x) => (x && (x.mana || ok(x.nou)) ? x : null)),
    ramane: altul ? "" : f.ramane,
    ...(f.intreb?.dupa && !has(f.intreb.dupa) ? { intreb: { ...f.intreb, dupa: "" } } : {}),
  };
}
/* Trei pași pe fișă, cel mult: primul (unde ajunge ochiul întâi), apoi cei pe care îi pierdea, apoi restul; în ordinea lor. */
function capAlese(L, n = 3) {
  const all = L.map((x, i) => i),
    pick = [...new Set([0, ...all.filter((i) => !L[i].ok), ...all.slice(-1), ...all])].slice(0, n);
  return { sus: pick.sort((a, b) => a - b), rest: all.filter((i) => !pick.includes(i)) };
}

/* ---------- pe ecran ---------- */
/* Titlul multor legi e deja o propoziție și se explică singur. La cele cu nume scurt sau greu, înțelesul stă înaintea numelui. */
const CAP_GREU =
  "gol-curiozitate viteza-bucuriei lectura-continuata presupunerea-defectului emotie-din-produs";
const capLege = (id) => {
  const e = atlasById.get(id);
  return e
    ? {
        id,
        t: e.title,
        w: hStWord(e.st),
        ...(CAP_LEGI[id] && (e.title.split(/\s+/).length < 5 || CAP_GREU.split(" ").includes(id))
          ? { zi: CAP_LEGI[id][0] }
          : {}),
      }
    : null;
};
/* din ce s-a aflat, spus o singură dată: „priviri, clicuri și ce țin minte oamenii” */
const CAP_DIN = {
  priviri: "priviri",
  clicuri: "clicuri",
  cumpărături: "cumpărături",
  memorie: "ce țin minte oamenii",
  păreri: "ce spun oamenii că simt",
  fapte: "ce fac oamenii",
};
const capDin = (ids) => {
  const L = Object.keys(CAP_DIN)
    .filter((k) => ids.some((id) => CAP_LEGI[id]?.[1] === k))
    .map((k) => CAP_DIN[k]);
  let seen = false;
  const T = L.map((t) => {
    const s = seen ? t.replace(" oamenii", "") : t;
    seen ||= / oamenii/.test(t);
    return s;
  });
  return T.length < 2 ? T.join("") : `${T.slice(0, -1).join(", ")} și ${T.at(-1)}`;
};
