/* ---------- filmul lung de YouTube: capitole, minute, reguli numărate din text ---------- */
const FILM_WPM = 145;
const isFilm = (d) => isObj(d) && d.format === "film";
const mmss = (s) => {
  s = Math.max(0, Math.round(s || 0));
  const h = Math.floor(s / 3600),
    m = Math.floor((s % 3600) / 60);
  return (
    (h ? h + ":" + String(m).padStart(2, "0") : String(m)) + ":" + String(s % 60).padStart(2, "0")
  );
};
/* „22:15”, „1:02:10” sau „22” (minute) → secunde */
function parseDur(t) {
  t = String(t ?? "")
    .trim()
    .replace(/\s+/g, "");
  if (!t) return null;
  let m = t.match(/^(\d{1,2}):(\d{1,2}):(\d{1,2})$/);
  if (m) return +m[1] * 3600 + +m[2] * 60 + +m[3];
  m = t.match(/^(\d{1,3}):(\d{1,2})$/);
  if (m) return +m[1] * 60 + +m[2];
  m = t.match(/^(\d{1,3})(?:[.,](\d))?(?:min|minute|m)?$/i);
  return m ? Math.round((+m[1] + (m[2] ? +m[2] / 10 : 0)) * 60) : NaN;
}
const F_LABEL =
  /^(capitolul|capitol|cap\.|partea|episodul|scena|sec[țt]iunea|introducerea?|intro|hook|cârligul|deschiderea?|începutul?|final(?:ul)?|încheierea?|concluzi(?:e|a|i|ile)|outro|epilog(?:ul)?|prolog(?:ul)?)(?![\p{L}])/iu;
const normText = (raw) =>
  String(raw ?? "")
    .normalize("NFC")
    .replace(/ş/g, "ș")
    .replace(/Ş/g, "Ș")
    .replace(/ţ/g, "ț")
    .replace(/Ţ/g, "Ț")
    .replace(/\u00a0/g, " ")
    .replace(/\r\n?/g, "\n");
const keyR = (s) =>
  foldR(s)
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
/* ghilimelele de orice fel: „…”, „…“, “…”, "…", «…», ,,…”, ,,…'' și ‘…’. Întoarce locul fiecărui citat; unul poate ține mai multe propoziții sau paragrafe.
   from = felul de ghilimele, când textul începe în mijlocul unui citat; \u0001 ține locul unui titlu sau al unui nume, iar un citat nu trece peste el */
const Q_CLOSE = {
  "„": "”“\"''",
  ",,": "”“\"''",
  "“": '”"“',
  "”": '”"',
  '"': '"”',
  "«": "»",
  "''": "''",
  "‘": "’",
};
function quoteSpans(t, from) {
  /* apostroful ține și loc de ghilimele („a zis: 'Nu mai avem lac.'”), dar mai des e doar o literă lipsă („da' nu”) */
  t = t.replace(/(:\s*|^|[\s(])'(\p{Lu}[^'\n]{6,}?)'(?![\p{L}\d'])/gu, (m, a, s) =>
    a.includes(":") || /[.!?…,]$/.test(s) ? `${a}‘${s}’` : m,
  );
  const spans = [],
    st = from ? [{ k: from, a: 0 }] : [];
  /* închiderea a fost uitată: e citat măcar până la capătul propoziției */
  const lost = (end) => {
    const x = t.slice(st[0].a, end),
      m = x.match(/^[\s\S]*?[.!?…]+["”“»'’)\]]*(?=\s|$)/);
    if (st[0].k !== "‘") spans.push([st[0].a, st[0].a + (m ? m[0] : x.trimEnd()).length]);
    st.length = 0;
  };
  for (const m of t.matchAll(/,,|''|[„“”"«»‘’\u0001]|\n[ \t]*\n/g)) {
    const c = m[0],
      i = m.index;
    if (c === "\u0001") {
      if (st.length) lost(i);
      continue;
    }
    if (c[0] === "\n") {
      if (!st.length) continue;
      const k = st[0].k,
        rest = t.slice(i + c.length, i + 1500).trimStart(),
        next = rest.match(/,,|''|[„“”"«»‘’\u0001]/);
      /* un citat pe mai multe paragrafe: fiecare începe cu ghilimele sau se închid abia la ultimul */
      if (rest.startsWith(k)) {
        spans.push([st[0].a, i]);
        st.length = 0;
      } else if (!next || !Q_CLOSE[k].includes(next[0]) || !/\S$/.test(rest.slice(0, next.index)))
        lost(i);
      continue;
    }
    const before = t[i - 1] ?? " ",
      after = t[i + c.length] ?? " ";
    const opens =
      (!/[\p{L}\p{N}.!?…,;)%]/u.test(before) && /[\p{L}\p{N}„“«"'‘(\[…*_–—-]/u.test(after)) ||
      (!st.length &&
        c === '"' &&
        /^\s\s$/.test(before + after) &&
        /^[^\n"]+ "/.test(t.slice(i + 1)));
    const at = opens ? -1 : st.findLastIndex((x) => Q_CLOSE[x.k].includes(c));
    if (at >= 0) {
      if (!at) spans.push([st[0].a, i + c.length]);
      st.length = at;
    } else if (Q_CLOSE[c] && (opens || c === "„" || c === "«")) st.push({ k: c, a: i });
  }
  const open = st.length ? { k: st[0].k, a: st[0].a } : null;
  if (open) lost(t.length);
  return { spans, open };
}
/* ce se aude dintr-o bucată a textului */
const heardF = (F, a, b) => {
  let t = "";
  for (let i = a; i < b; i++) if (!F.hid[i]) t += F.raw[i];
  return t.replace(/\s+/g, " ").trim();
};
/* propozițiile unui rând, ca la clipuri, cu două deosebiri: un citat lung se împarte și el (altfel pare o singură propoziție de 50 de cuvinte), iar „Unde e apa?” a întrebat Toma rămâne una singură */
function splitFilm(l) {
  const q = l.replace(/[„«]/g, '"'),
    o = [];
  let at = 0;
  for (const s of splitLine(q)) {
    const a = q.indexOf(s, at);
    if (a < 0) continue;
    at = a + s.length;
    const p = o.at(-1),
      todo = p && s.match(/^\[de verificat[^\]]*\]\s*/i);
    if (p && /^\p{Ll}/u.test(s) && /[!?…]["”“»'’]+$/.test(q.slice(p[0], p[1]))) p[1] = at;
    else if (todo) {
      /* marcajul ține de ce s-a spus înaintea lui */
      p[1] = a + todo[0].trimEnd().length;
      if (/[\p{L}\p{N}]/u.test(s.slice(todo[0].length))) o.push([a + todo[0].length, at]);
    } else o.push([a, at]);
  }
  return o;
}
/* prenume des întâlnite: după ele știu că „Vasile: …” e un om care vorbește și că „Maria” nu era în script */
const F_NAMES = new Map(
  "Adela Adi Adina Adrian Adriana Agata Alex Alexandra Alexandru Alin Alina Amalia Ana Anastasia Anca Andra Andreea Andrei Angela Anghel Anton Antonia Aurel Aurelia Aurelian Aurora Axinte Beatrice Bianca Bogdan Călin Camelia Carla Carmen Carol Cătălin Cătălina Cecilia Cezar Ciprian Clara Claudia Claudiu Codrin Constantin Corina Cornel Cornelia Cosmin Costel Costică Costin Cristi Cristian Cristina Dan Dana Daniel Daniela Daria Darius David Delia Denis Denisa Diana Dinu Doina Domnica Dora Dorel Dorin Dorina Doru Dragoș Dumitru Ecaterina Eduard Elena Elisabeta Eliza Emanuel Emil Emilia Eugen Eugenia Eva Felicia Felix Filip Flavia Flaviu Floarea Florea Florentina Florian Florica Florin Gabi Gabriel Gabriela George Georgeta Georgiana Gheorghe Ghiță Gică Gigi Gina Grigore Haralambie Horațiu Horia Iacob Iancu Ileana Ilie Ilinca Ioan Ioana Ion Ionel Ionuț Iosif Irina Iulia Iulian Iuliana Iustin Larisa Laura Laurențiu Lavinia Lenuța Leon Leonard Letiția Lia Lidia Ligia Liliana Liviu Livia Loredana Luca Lucia Lucian Ludovic Luiza Luminița Mădălina Magda Magdalena Manole Mara Marcel Marcela Margareta Maria Marian Mariana Marilena Marin Marina Marius Marta Matei Matilda Mihaela Mihai Mihail Mihnea Mioara Mircea Mirela Miron Miruna Mitică Monica Nadia Natalia Neculai Nelu Nicoleta Nicolae Nicu Nicușor Nina Oana Octavian Olga Olimpia Otilia Ovidiu Paraschiva Paul Paula Pavel Petre Petrică Petru Petronela Rada Radu Raluca Ramona Rareș Raul Răzvan Rebeca Remus Robert Rodica Romeo Roxana Ruxandra Sabin Sabina Sanda Sandu Sebastian Sergiu Silvia Silviu Simion Simona Smaranda Sofia Sonia Sorin Sorina Stan Ștefan Ștefania Stela Stelian Tatiana Teodor Teodora Tiberiu Titu Toader Toma Traian Tudor Valentin Valentina Valeria Valeriu Vasile Vasilica Vera Veronica Victor Victoria Viorel Viorica Virgil Virginia Vlad Vladimir Zamfir Zamfira Zoe"
    .split(" ")
    .map((n) => [foldR(n), norm(n)]),
);
/* etichete întregi, din rădăcini cu terminațiile lor, fără diacritice: „vecin”, „vecina”, „vecinii”. Doar cu terminațiile astea, ca „Drumul” să nu fie „Dr.”, iar „Copilăria” un copil */
const labelRe = (roots, whole) =>
  new RegExp(
    `^(?:un |o )?(?:(?:${roots.replace(/ /g, "|")})(?:a|e|ea|ei|ele|elor|i|ii|ile|ilor|l|le|lui|o|u|ul|ule|ului|uri|urile)?|${whole})(?: .*)?$`,
  );
/* cine poate avea o replică fără să aibă nume: „Vecina: …”, „Vorbitor 1: …” */
const F_ROLE = labelRe(
  "vorbitor speaker invitat gazd moderator moderatoar reporter reporterit jurnalist ziarist prezentator prezentatoar intervievat interlocutor participant martor vecin primar viceprimar preot parint medic doctor doctorit asistent profesor profesoar invatator invatatoar elev student politist procuror avocat judecator judecatoar sofer pescar cioban paznic inginer geolog cercetator cercetatoar director directoar patron patroan sef angajat client vanzator vanzatoar pacient bunic bunicut mam matus unchi nepot nepoat frat colonel maior capitan locotenent sergent comandant soldat ministr presedint regin actor actrit regizor antrenor jucator jucatoar arbitr barbat femei fetit copil baiat baiet batran domn doamn domnisoar localnic locuitor locatar taran taranc satean satenc saten trecator trecatoar calator calatoar strain prieten coleg scriitor scriitoar muncitor muncitoar marinar pilot hangi morar fermier apicultor padurar portar turist agent candidat deputat inculpat acuzat arestat arheolog psiholog psiholoag bucatar mester multim",
  "(?:general|mecanic|istoric|operator|specialist)(?:ul|ului)|(?:persoana|personaj|personajul|voce|vocea|host|player)(?= \\d)|om|omul|oamenii|fata|copii|copiii|fiul|fiica|ghidul|sora|surorile|sotul|sotia|sotie|sotii|tata|tatal|tati|tataie|mamaie|tanarul|tanara|tinerii|regele|cineva|toti|amandoi|toata lumea|dl|dna|dr|prof|nea|nenea|tanti",
);
/* etichete care nu sunt oameni: „Baterie: …”, „Preț: …” */
const F_THING = labelRe(
  "bateri ecran pret camer procesor procesoar memori stocar design culoar culor material motor motoar consum garanti plus minus avantaj dezavantaj verdict scor total durat locati localitat oras judet regiun adres telefon telefoan email site program bilet traseu trasee distant transport sfat avertisment definiti cauz efect simptom tratament metod ipotez dovad dovez argument variant optiun surs link subiect perioad numar numer varst inaltim timp porti calori unelt obiectiv buget benefici risc situati context drum profil profit dimensiun greutat marim lungim latim vitez puter autonomi confort miros cazar plaj problem soluti concluzi exempl rezultat ingredient tax impozit salari credit venit cheltuiel economi fapt teori etap",
  "cost|costul|costuri|costurile|data|date|datele|ora|ore|orele|orar|orarul|loc|locul|locuri|tara|tari|vreme|vremea|important|tema|teme|anul|anii|nume|numele|morala|gust|gustul|dobanda|rata|rate|ratele|bani|banii|piese|pasi|pasii|[a-z]{2,}(?:[iucrp]tie|[iucrp]tii|atie|atii|ime|imi|tate|tati|(?<!to)are|ere|ire|ment|mente|aj|aje|ism|ura)",
);
const F_SAYS_END =
  /(?:^| )(?:a|au|am|e|este|era|spun|spune|spunea|spus|zic|zice|zicea|zis|scrie|scria|scris|striga|strigat|intreba|intrebat|raspunde|raspuns|adauga)$/;
/* cine vorbește: „Mihai: …”, „**Mihai:** …”, „Vorbitor 1: …”, „Ion Popescu, apicultor: …”. Numele se păstrează lângă propoziții.
   Cine vorbește o singură dată se socotește dacă se vede că e om: are un prenume știut sau un rol, ori restul e deja o discuție. Naratorul se socotește doar când mai vorbește cineva */
const F_WHO =
  /^(?:[-–—•>]\s+)?(?:[\[(]?\d{1,2}:\d{2}(?::\d{2})?[\])]?\s*[-–—]?\s*)?([*_]{1,3})?\s*(\p{Lu}[\p{L}.'’-]*(?:\s+[\p{L}.'’-]+){0,3}?(?:[\s_#]*\d{1,2})?)\s*\1?\s*(?:,\s*[^,:.!?„“”"*_]{2,40}?)?\s*(?:\([^)]{1,60}\))?\s*\1?\s*:\s*\1?\s*(.*)$/u;
/* numele stă la începutul rândului, înaintea primelor două puncte; un rând lung sau umplut cu spații nici nu se mai încearcă */
const whoLine = (l) => {
  const c = l ? l.indexOf(":", /^\W*\d{1,2}:\d{2}(?::\d{2})?/.exec(l)?.[0].length) : -1;
  return c > 0 && c < 140 && !/\s{3}/.test(l.slice(0, c)) ? l.match(F_WHO) : null;
};
/* un rol sau un prenume știut: „Vecina”, „Maria”, „Maria de la pod” */
const isWhoF = (n) =>
  F_ROLE.test(keyR(n)) ||
  [n.split(/\s+/)[0], n.split(/\s+/).at(-1)].some((w) => F_NAMES.has(keyR(w)));
function filmSpeakers(L) {
  const at = new Map(),
    cnt = new Map(),
    talk = new Map(),
    add = (m, k) => m.set(k, (m.get(k) || 0) + 1);
  const link = (w) => /^(?:cu|din|de|la|lui|al|ai|pe|un|o)$/.test(foldR(w || ""));
  /* „MIHAI” sau „**Ion**”, singur pe rând, deasupra vorbelor lui: un nume revine, un titlu nu */
  const solo = L.map((l, i) => {
      const m =
        l &&
        L[i + 1] &&
        l.match(/^([*_]{1,3})?(\p{Lu}[\p{L}.'’-]*(?:\s\p{Lu}[\p{L}.'’-]*){0,2}(?: \d{1,2})?)\1?$/u);
      return m && (m[1] || m[2] === m[2].toUpperCase()) && !F_STAGE.test(foldR(m[2]))
        ? [m[0], m[1], m[2], ""]
        : null;
    }),
    times = new Map();
  for (const m of solo) if (m) add(times, keyR(m[2]));
  const back = (m) => times.get(keyR(m[2])) > 1,
    play = solo.some((m) => m && back(m) && isWhoF(m[2]));
  L.forEach((l, i) => {
    /* „MIHAI – Bună.”: cu linie, doar dacă numele e scris cu majuscule și revine */
    const dash =
        l && l.match(/^([*_]{1,3})?(\p{Lu}{2,}(?:[\s-]\p{Lu}{2,}){0,2})\1?\s+[–—-]\s+(.+)$/u),
      m =
        whoLine(l) ||
        dash ||
        (play && solo[i] && (back(solo[i]) || isWhoF(solo[i][2])) ? solo[i] : null);
    if (!m) return;
    const [, bold = "", n0, rest] = m,
      name = n0.replace(/\s+/g, " "),
      k = keyR(name),
      W = name.split(" ");
    if (!k || CONTENT_LABELS.has(k) || NOTE_LABELS.has(k) || F_LABEL.test(name)) return;
    if (F_STEP.test(name) || F_SAYS_END.test(k)) return;
    const role = F_ROLE.test(k),
      sure = isWhoF(name);
    if (!role && (/\d$/.test(k) || (!sure && F_THING.test(k)))) return;
    /* „Baterie: ține o zi” e o etichetă, nu un om: cine vorbește începe cu literă mare */
    const big = !rest || /^[„“«"'(\[…–—*_-]*\s*\p{Lu}/u.test(rest);
    add(cnt, k);
    if (big) add(talk, k);
    const len = l.length - rest.length;
    at.set(i, {
      k,
      name,
      len,
      /* „**Mihai: Bună.**”, cu tot rândul îngroșat */
      tail:
        bold && rest.endsWith(bold) && l.slice(0, len).split(bold).length === 2 ? bold.length : 0,
      vo: VOICE_LABELS.has(k),
      big,
      sure,
      /* „Maria de la pod: Eu am văzut.” e o replică; „Toma strigă: …” și „Ana: povestea unui pod” nu sunt */
      line:
        (big || sure) &&
        m !== dash &&
        (!rest || /[.!?…]/.test(rest)) &&
        W.slice(1).every((w, j) => /^[\p{Lu}\d]/u.test(w) || link(w) || link(W[j])),
    });
  });
  const often = (x) => cnt.get(x.k) >= 2 && (x.sure || (talk.get(x.k) || 0) >= cnt.get(x.k) * 0.6),
    names = (f) => new Set([...at.values()].filter(f).map((x) => x.k)).size,
    real = names((x) => !x.vo && often(x)),
    once = names((x) => !x.vo && !often(x) && x.line && x.sure),
    chat = real >= 2 || (real === 1 && once > 0);
  for (const [i, x] of [...at])
    if (!x.vo && !often(x) && !(chat ? x.line || x.sure : x.line && x.sure && x.big)) at.delete(i);
  if (!names((x) => !x.vo)) at.clear();
  /* numele singur pe rând nu e încă un rând de vorbe */
  const rows = L.filter((l, i) => l && at.get(i)?.len !== l.length).length;
  return {
    at,
    dialog: names(() => true) >= 2 && at.size >= Math.max(2, rows / (names(often) >= 2 ? 3 : 2)),
  };
}
/* titlurile de capitol: rânduri cu majuscule, cu #, cu „Capitolul…”, „Pasul 1…”, numerotate, cu timp în față sau rânduri scurte, singure între două rânduri goale */
const F_STEP =
  /^(pasul|ziua|etapa|locul|numărul|nr\.?|regula|greșeala|motivul|metoda|exercițiul|rețeta|proba|runda|sfatul|lecția|modulul|nivelul|faza|actul|anul|luna|săptămâna|oprirea|povestea|cazul|indiciul|secretul|mitul|întrebarea|ideea|trucul)\s+(?:\d{1,3}|[ivxlc]{1,6}|unu|doi|trei|patru|cinci|șase|șapte|opt|nouă|zece|întâi|a\s+\p{L}+a|al\s+\p{L}+lea)(?![\p{L}\d])/iu;
const F_NOHEAD =
  /^(și|dar|iar|însă|deci|doar|numai|până|nici|atunci|apoi|așa|nu|da|ei bine|pentru că|fiindcă)(?![\p{L}])/iu;
/* cum începe o indicație de scenă sau de imagine: „(râde)”, „*(Muzică tensionată)*”, „Video: cadru larg” */
const F_STAGE =
  /^(?:rade|razand|rasete?|zambe[a-z]*|zambind|ofte[a-z]*|oftand|plang(?:e|ea|and)|sopt[a-z]*|susot[a-z]*|striga(?:nd|t|te)?|tip(?:a|and)|tuse[a-z]*|tusind|respira[a-z]*|inspira|expira|tace|tacere|liniste|pauz[a-z]*|ironic|sarcastic|in soapta|pe un ton|ton [a-z]+|voce|din off|off|vo|muzic[a-z]*|melodi[a-z]*|sunet[a-z]*|zgomot[a-z]*|aplauz[a-z]*|aplauda|se aud[a-z]*|efecte? sonor[a-z]*|sfx|jingle|cadru|cadre|cadrele|imagin(?:e|ea|i|ile)|prim[ -]?plan[a-z]*|plan(?:uri)? (?:larg|mediu|general|apropiat|detaliu|strans)[a-z]*|zoom[a-z]*|drona|drone|fade[a-z]*|cut to|taietura|tranziti[a-z]*|montaj[a-z]*|b[ -]?roll|pe ecran|text pe ecran|pe fundal|fundal[a-z]*|animati[a-z]*|grafic[a-z]*|filmar[a-z]*|filmat[a-z]*|timelapse|slow motion|ecran negru|insert[a-z]*)(?![a-z])/;
/* gesturile, doar între paranteze: „(arată spre mal)”; „Ecran: se întoarce cu totul” e altceva */
const F_MOVE =
  /^(?:gest|clipeste|arata (?:spre|catre|cu degetul|la camera)|face cu (?:ochiul|mana)|(?:da|ridica) din (?:cap|umeri|mana|maini)|ridica (?:mana|tonul|vocea)|bate din palme|priveste (?:in|spre|la)|se (?:uita (?:in|spre|la)|ridica|opreste|apleaca|intoarce|aseaza))(?![a-z])/;
function filmHeads(L, skip = new Map(), isTitle = () => false) {
  const ne = L.filter(Boolean),
    wc = (a) => a.reduce((s, l) => s + words(l).length, 0);
  const low = (l) => l.replace(/[^\p{L}]/gu, "");
  const caps = (l) => {
    const a = low(l);
    return a.length >= 3 && a === a.toUpperCase() && a !== a.toLowerCase();
  };
  /* titlurile cu majuscule sunt puține, ca rânduri sau ca vorbe; altfel tot textul e scris cu majuscule */
  const up = ne.filter(caps),
    capOk = up.length <= ne.length * 0.4 || wc(up) <= wc(ne) * 0.25;
  const long = ne.filter((l) => words(l).length >= 8);
  const punct = long.length
    ? long.filter((l) => /[.!?…:;]["”“»'’)\]]*$/.test(l)).length / long.length
    : 0;
  const endP = (l) => /[.!…,;]["”“»'’)\]]*$/.test(l);
  const out = [],
    soft = [],
    first = L.findIndex(Boolean);
  const times = ne.filter((l) => /^[\[(]?\d{1,2}(?::\d{2}){1,2}[\])]?(\s|[-–—:|])/.test(l)).length;
  /* „CAIETUL” lipit de paragraful lui e titlu doar dacă și celelalte titluri sunt lipite */
  const tight =
    capOk &&
    L.filter(
      (l, i) =>
        l &&
        caps(l) &&
        words(l).length >= 2 &&
        !L[i - 1] &&
        L[i + 1] &&
        !caps(L[i + 1]) &&
        !endP(l),
    ).length >= 2;
  L.forEach((l0, i) => {
    if (!l0 || skip.has(i)) return;
    /* semnele de markdown nu fac parte din titlu: „## **Capitolul 1: …**” */
    const bare = (t) => t.replace(/^(\*\*\*|\*\*|__)((?:(?!\1).)+)\1:?$/, "$2").trim(),
      md = l0.match(/^(?:\*\*|__)?\s*#{1,6}\s+(\S.*)$/),
      l1 = md ? md[1].replace(/\s+#+$/, "").replace(/^([^*_]*)(\*\*|__)$/, "$1") : l0;
    let l = bare(l1);
    const bold = !md && l !== l0,
      /* „**HOOK:** Un sat…” se citește ca „HOOK: Un sat…” */
      tag = l.match(/^(\*\*|__)([^*_:]{2,60})(?::\1|\1:)\s*(.*)$/);
    if (tag) l = `${tag[2]}: ${tag[3]}`;
    const br = l.match(/^\[([^\[\]]+)\]$/);
    if (br && (F_LABEL.test(br[1].trim()) || F_STEP.test(br[1].trim()))) l = br[1].trim();
    const ital = /^([*_])(?![\s*_])[^*_]*[^\s*_]\1$/.test(l);
    if (!md) l = l.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, "");
    const l2 = l;
    l = l.replace(/^[-–—=~*•_]{1,5}\s*(\S.*?)\s*[-–—=~*•_]{1,5}$/, "$1").trim();
    const deco = !md && !bold && !br && l !== l2;
    const prev = i === 0 || !L[i - 1],
      next = i === L.length - 1 || !L[i + 1];
    const n = words(l).length;
    /* „**Narator:**” singur pe rând spune cine citește, nu cum se cheamă capitolul */
    if (!n || (/:$/.test(l) && VOICE_LABELS.has(keyR(l)))) return;
    let m,
      h = null,
      rest = "",
      kind = "";
    if (md) [h, kind] = [l.replace(/\*\*|__/g, ""), "md"];
    else if (
      (m = l.match(
        /^[\[(]?(\d{1,2}(?::\d{2}){1,2})(?:\s*[-–—]\s*\d{1,2}(?::\d{2}){1,2})?([\])]?\s*[-–—:|]?\s+|[\])]\s*)(.+)$/,
      )) &&
      (times >= 2 || /[\])\-–—:|]/.test(m[2])) &&
      words(m[3]).length <= 11 &&
      !endP(m[3]) &&
      (prev || next)
    )
      [h, kind] = [m[3], "time"];
    else if (
      (m = l.match(
        /^((?:hook|intro(?:ducere)?|deschidere[a]?|final(?:ul)?|încheiere[a]?|outro|epilog|prolog|(?:capitolul|capitol|partea|episodul|scena|secțiunea)\s+[\p{L}\d]+))\s*[:–—-]\s*(.+)$/iu,
      ))
    ) {
      if (words(m[2]).length > 8 || endP(m[2])) {
        h = m[1];
        rest = m[2];
        kind = "label";
      } else {
        h = l;
        kind = "label";
      }
    } else if (
      (F_LABEL.test(l) || F_STEP.test(l)) &&
      n <= 12 &&
      !endP(l) &&
      (prev || next || /:$/.test(l))
    )
      [h, kind] = [l, "label"];
    else if (
      caps(l) &&
      capOk &&
      n <= 14 &&
      (!endP(l) || (i === first && next && /!$/.test(l))) &&
      (n >= 2
        ? prev ||
          next ||
          (n <= 10 &&
            (i === 0 ||
              /[.!?…]["”“»'’)\]]*$/.test(L[i - 1]) ||
              (i - 1 === first && caps(L[i - 1]))) &&
            !caps(L[i + 1] || ""))
        : prev && (next || tight) && low(l).length >= 4)
    )
      [h, kind] = [l, "caps"];
    else if (/^\d{1,2}[.)]\s+\p{Lu}/u.test(l) && n <= 11 && !endP(l) && prev && next)
      [h, kind] = [l.replace(/^\d{1,2}[.)]\s+/, ""), "num"];
    else if ((bold || deco) && !tag && n <= 12 && !endP(l) && (prev || next))
      [h, kind] = [l, "bold"];
    else if (
      prev &&
      next &&
      n <= 9 &&
      !/[.!?…,;:]["”“»'’)\]]*$/.test(l) &&
      /^[\p{Lu}\d„«"]/u.test(l) &&
      !/^[^:]{1,25}:/.test(l) &&
      punct >= 0.7 &&
      !F_NOHEAD.test(l) &&
      L.slice(i + 1).some(Boolean)
    )
      [h, kind] = [l, "plain"];
    else if (
      prev &&
      next &&
      n <= 10 &&
      (n >= 2 ? /[?:]$/ : /:$/).test(l.replace(/["”“»'’)\]]+$/, "")) &&
      /^[\p{Lu}\d„«"]/u.test(l) &&
      !F_NOHEAD.test(l) &&
      L.slice(i + 1).some(Boolean)
    ) {
      soft.push({ i, h: l.replace(/\s*:$/, "").trim(), rest: "", kind: "soft" });
      return;
    }
    if (h)
      out.push({
        i,
        /* „INTRO – 0:00–0:45” se numește „INTRO” */
        h: h
          .replace(/\s*:$/, "")
          .replace(/(?<=\S)\s*[–—-]?\s*[[(]?\d{1,2}:\d{2}\s*[-–—]\s*\d{1,2}:\d{2}[\])]?\s*$/, "")
          .trim(),
        rest,
        kind,
        bold: bold || ital,
        /* o întrebare îngroșată sau un rând cursiv, singure, sunt vorbite */
        said:
          kind === "bold" &&
          (ital || (bold && /\?["”“»'’)\]]*$/.test(l))) &&
          !(i === first && isTitle(l)),
      });
  });
  const heads = () =>
      soft
        .concat(out)
        .map((x) => x.i)
        .sort((a, b) => a - b),
    body = (s, all) => {
      const e = all.find((i) => i > s.i) ?? L.length;
      return L.slice(s.i + 1, e).reduce((a, l) => a + (l ? words(l).length : 0), 0);
    };
  /* … în afară de scriptul care își scrie toate titlurile așa: măcar trei, fiecare cu text sub el */
  if (out.some((o) => o.said)) {
    const rest = out.filter((o) => o.i !== first),
      B = rest.filter((o) => o.bold),
      all = heads();
    const same =
      B.length >= 3 &&
      B.length > rest.length / 2 &&
      rest.filter((o) => o.kind === "md").length < 2 &&
      B.filter((s) => body(s, all) >= 8).length >= B.length * 0.8;
    if (!same) for (const o of out.filter((o) => o.said)) out.splice(out.indexOf(o), 1);
  }
  /* rândurile singure care se termină cu „?” sau „:” sunt titluri doar dacă sunt măcar trei și fiecare are text sub el */
  if (soft.length >= 3) {
    const paras = [];
    let c = 0;
    L.forEach((l, i) => {
      if (!l) {
        if (c) paras.push(c);
        c = 0;
      } else if (!soft.some((s) => s.i === i) && !out.some((o) => o.i === i)) c += words(l).length;
    });
    if (c) paras.push(c);
    const all = heads();
    if (
      paras.length &&
      paras.filter((k) => k <= 12).length <= paras.length / 2 &&
      soft.filter((s) => body(s, all) >= 25).length >= soft.length * 0.8
    )
      out.push(...soft);
    out.sort((a, b) => a.i - b.i);
  }
  return out;
}
/* „Ecran: are 6,7 inci și se vede bine la soare.” se aude, „Ecran: harta județului” e o notă de imagine. „Imagine: …” și cele ca ea se aud doar într-un script pe subiecte; restul din NOTE_LABELS sunt mereu note */
const F_BOTH = new Set("video ecran sunet nota note obs descriere grafica".split(" ")),
  F_PICT = new Set("imagine imagini scena text muzica".split(" "));
const F_SHOT =
  /^(?:apare|se vede|se vad|vedem|camera (?:urca|coboara|trece|se)|harta|logo)(?![a-z])/;
const F_VERB =
  /(?<![a-z])(?:e|este|sunt|era|erau|are|au|am|ai|avea|aveau|fost|se|s|imi|iti|mi|ti|i|l|m|te|il|ne|va|nu|n|pot|poti|poate|trebuie|vrei|vreau|merge|face|costa|tine|iau|ia|da|dau|vine|sta)(?![a-z])|[a-z]{3,}(?:eaza|este|esc|esti|eam|eai|eau)(?![a-z])/;
/* Ce scrie autorul și ce se aude. Fiecare propoziție știe unde stă în textul lui, ca tot ce nu se schimbă (note de imagine, paranteze, nume, semne) să rămână literă cu literă.
   hid: 0 se aude · 1 notă · 2 titlu · 3 numele celui care vorbește · 4 semn de listă, minut */
function parseFilm(raw, opts = {}) {
  const R = normText(raw),
    hid = new Uint8Array(R.length);
  const hide = (a, b, v) => {
    for (let i = a; i < b; i++) if (!hid[i]) hid[i] = v;
  };
  /* skip = ce a fost luat drept notă de imagine, așa cum a scris autorul, iar loud = ce are etichetă de notă, dar se aude: pagina i le arată, ca o greșeală să se vadă */
  const notes = [],
    skip = [],
    loud = [],
    open = [];
  const note = (t, a, b) => {
    notes.push(t.trim());
    skip.push({ a, b, t: R.slice(a, b).trim() });
    hide(a, b, 1);
  };
  let todo = 0;
  const rows = [];
  {
    let a = 0;
    for (const t of R.split("\n")) {
      rows.push({ a, b: a + t.length });
      a += t.length + 1;
    }
  }
  const row0 = (i) => R.lastIndexOf("\n", i - 1) + 1,
    row1 = (i) => (R + "\n").indexOf("\n", i),
    own = (a, b) => !/[^\s#*_>]/.test(R.slice(row0(a), a)) && !/[^\s*_]/.test(R.slice(b, row1(b)));
  for (let i = 0; i < R.length; i++) {
    const c = R[i],
      z = c === "[" ? "]" : c === "{" ? "}" : null;
    if (!z || hid[i]) continue;
    let stop = R.length;
    const g = /\n[ \t]*\n/g;
    g.lastIndex = i;
    const pe = g.exec(R);
    if (pe) stop = pe.index;
    let j = R.indexOf(z, i);
    if (j < 0 || j >= stop || j - i > 700) j = -1;
    if (j < 0) {
      let e = R.indexOf("\n", i);
      if (e < 0) e = R.length;
      open.push(cut(R.slice(i, e).trim(), 60));
      note(R.slice(i + 1, e), i, e);
      i = e;
      continue;
    }
    const t = R.slice(i + 1, j).trim();
    if (/^de verificat/i.test(t)) {
      todo++;
      i = j;
      continue;
    }
    if (own(i, j + 1) && (F_LABEL.test(t) || F_STEP.test(t)) && words(t).length <= 12) {
      i = j;
      continue;
    }
    note(t, i, j + 1);
    i = j;
  }
  /* rândul așa cum se aude, plus locul fiecărei litere în textul autorului */
  const vis = (r) => {
    const p = [];
    let t = "";
    for (let i = r.a; i < r.b; i++)
      if (!hid[i]) {
        t += R[i];
        p.push(i);
      }
    const s = t.length - t.trimStart().length;
    return { t: t.trim(), p: p.slice(s, s + t.trim().length) };
  };
  /* parantezele: „(râde)”, „(pauză lungă)” între propoziții și cele singure pe rând sunt indicații; „la Vadu Mic (azi pustiu)” și „un semnal (sunetul clopotului)” se aud, deci rămân în propoziție */
  for (const m of R.matchAll(/\(([^()]*)\)/g)) {
    const a = m.index,
      b = a + m[0].length,
      t = m[1].trim(),
      n = words(t).length;
    if (!t || hid[a]) continue;
    const l = vis({ a: row0(a), b: a }).t,
      r = vis({ a: b, b: row1(b) }).t,
      alone = !/[\p{L}\p{N}]/u.test(l + r),
      full = /[.!?…]["”“»'’]*$/.test(t),
      between = /(?:^|[.!?…:]["”“»'’)*_]*)$/.test(l) && /^(?:$|[\p{Lu}\d„“«"–—*_-])/u.test(r),
      stage =
        F_MOVE.test(foldR(t)) ||
        (F_STAGE.test(foldR(t)) &&
          (alone ||
            between ||
            !/^(?:\p{L}+(?:ul|ia|ea)|muzica|pauza|tăietura|drona|filmată?)(?!\p{L})/u.test(t)));
    if (
      alone
        ? stage || n <= 3 || (n <= 12 && !full)
        : (stage && n <= 4) || (n <= 2 && /^\p{Ll}/u.test(t) && (between || full))
    ) {
      note(t, a, b);
      if (alone) hide(row0(a), row1(b), 1);
    }
  }
  const label = rows.map((r) => {
    const m = vis(r).t.match(/^(?:[-–—•*>]\s+)?([^:]{1,25}):\s*(.*)$/);
    return m && { k: keyR(m[1]), n: m[1], t: m[2].replace(/^[*_]+\s*/, "") };
  });
  const dot = (t) => /[.!?…]["”“»'’)\]*_]*$/.test(t),
    full = (t) =>
      splitFilm(t)
        .map(([a, b]) => t.slice(a, b))
        .filter((s) => dot(s) && F_VERB.test(foldR(s))).length;
  /* scriptul care își scrie vocea separat („Voce: …”) are imaginea pe rândurile celelalte; cel cu „Baterie: …”, „Preț: …” își numește așa subiectele */
  const voice = label.some((x) => x && VOICE_LABELS.has(x.k)),
    subj = label.filter(
      (x) =>
        x &&
        !NOTE_LABELS.has(x.k) &&
        !CONTENT_LABELS.has(x.k) &&
        !F_SAYS_END.test(x.k) &&
        !F_LABEL.test(x.n) &&
        !F_STEP.test(x.n) &&
        !F_ROLE.test(x.k) &&
        !F_NAMES.has(x.k.split(" ")[0]) &&
        words(x.n).length <= 2 &&
        words(x.t).length >= 2 &&
        (F_THING.test(x.k) || /^[\p{Ll}\d]/u.test(x.t)),
    ),
    topics =
      subj.length > 0 &&
      new Set(subj.concat(label.filter((x) => x && F_BOTH.has(x.k) && full(x.t))).map((x) => x.k))
        .size >= 2,
    dots = subj.filter((x) => dot(x.t)).length > subj.length / 2;
  const spoken = ({ k, t }) => {
    const f = foldR(t),
      n = words(t).length;
    if (!t || voice || F_STAGE.test(f) || F_SHOT.test(f)) return false;
    if (F_PICT.has(k)) return topics && full(t) > 0;
    if (!F_BOTH.has(k)) return false;
    if (topics) return dot(t) || /\d/.test(t) || (!dots && n > 2);
    return (
      full(t) >= 2 || (full(t) === 1 && n >= 8) || /^\d+(?:[.,]\d+)?\s*(?:din|\/)\s*\d/.test(t)
    );
  };
  rows.forEach((r, i) => {
    const t = vis(r).t,
      h = t.replace(/[^\p{L}\p{N}_#\s]/gu, " ").trim(),
      em = t.match(/^>?\s*([*_]{1,3})([^*_]+)\1$/);
    if (h && /^(#(?=[\p{N}_]*\p{L})[\p{L}\p{N}_]+\s*)+$/u.test(h)) {
      skip.push({ a: r.a, b: r.b, t });
      hide(r.a, r.b, 1);
    } else if (
      em &&
      F_STAGE.test(foldR(em[2])) &&
      words(em[2]).length <= (em[1].length > 1 ? 2 : 12)
    )
      note(em[2], r.a, r.b);
    else if (label[i] && NOTE_LABELS.has(label[i].k)) {
      if (spoken(label[i])) loud.push(t);
      else note(label[i].t, r.a, r.b);
    }
  });
  const V = rows.map(vis),
    L = V.map((v) => v.t);
  const R1 = (s) =>
    new Set(
      String(s || "")
        .split(/\s+/)
        .map(rootOf)
        .filter(Boolean),
    );
  const likeT = (s) => {
    const a = R1(s),
      b = R1(opts.title);
    return (
      a.size &&
      b.size &&
      [...a].filter((x) => b.has(x)).length >= Math.max(1, Math.min(a.size, b.size) * 0.6)
    );
  };
  const SPK = filmSpeakers(L),
    H = filmHeads(L, SPK.at, likeT);
  const first = L.findIndex(Boolean);
  let title = null,
    maybe = false;
  const heads = [];
  if (
    first >= 0 &&
    H[0]?.i !== first &&
    !L[first + 1] &&
    words(L[first]).length <= 14 &&
    !/[.…]$/.test(L[first]) &&
    !SPK.at.has(first) &&
    (likeT(L[first]) || (H[0] && H[0].i === L.findIndex((l, i) => i > first && l)))
  )
    H.unshift({ i: first, h: L[first].replace(/\*\*|__/g, ""), rest: "", kind: "title" });
  {
    const k = H[0] && H[0].i === first ? H[0] : null;
    if (k && !k.rest && !["label", "time", "num"].includes(k.kind)) {
      const nx = L.findIndex((l, i) => i > first && l);
      const same = H.length > 1 && H[1].kind === k.kind;
      if (
        H.length === 1 ||
        H[1].i === nx ||
        (likeT(k.h) && !(k.kind === "soft" && same)) ||
        H.slice(1).every((h) => h.kind !== k.kind)
      )
        title = k.h;
      else maybe = true;
    }
  }
  const at = new Map(H.map((h) => [h.i, h]));
  const turns = [],
    marks = [];
  const mark = (a, b, row) => {
    marks.push({ a, b, row });
    hide(a, b, 4);
  };
  rows.forEach((r, i) => {
    const v = V[i];
    if (!v.t) return;
    const sp = SPK.at.get(i);
    if (sp) {
      const e = v.p[v.t.slice(0, sp.len).trimEnd().length - 1] + 1;
      turns.push({ row: i, a: v.p[0], b: e, name: sp.name });
      hide(r.a, e, 3);
      if (sp.tail) mark(v.p[v.t.length - sp.tail], r.b, i);
    } else {
      const h = at.get(i);
      if (h) {
        const k = h.rest ? v.t.lastIndexOf(h.rest) : -1,
          e = k > 0 ? v.p[k] : r.b;
        h.a = r.a;
        h.b = e;
        if (!(i === first && title != null)) heads.push(h);
        hide(r.a, e, 2);
        if (!h.rest) return;
        if (k + h.rest.length < v.t.length) mark(v.p[k + h.rest.length], r.b, i);
      }
    }
    const w = vis(r);
    if (!w.t) return;
    let l = w.t,
      k = 0;
    const lm = l.match(/^([*_]{1,3})?([^:*_]{1,25})\1?\s*:\s*\1?\s*/);
    if (lm && VOICE_LABELS.has(keyR(lm[2]))) {
      k = lm[0].length;
      l = l.slice(k);
    }
    const tm = l.match(
      /^\s*(?:[\[(]\d{1,2}:\d{2}(?::\d{2})?(?:\s*[-–—]\s*\d{1,2}:\d{2}(?::\d{2})?)?[\])]\s*[-–—:]?|\d{1,2}:\d{2}(?::\d{2})?(?:\s*[-–—]\s*\d{1,2}:\d{2}(?::\d{2})?)?(?:\s*[-–—|]|:?(?=\s+\p{Lu})))\s*/u,
    );
    if (tm && tm[0].trim()) {
      k += tm[0].length;
      l = l.slice(tm[0].length);
    }
    for (let q = 0; q < 3; q++) {
      const b = l;
      l = l
        .replace(/^\s*[-–—•*>]\s+/, "")
        .replace(/^\s*\d{1,2}[.)]\s+/, "")
        .replace(/^\s*#\d{1,2}[.):]?\s+/, "")
        .replace(/^\s*\p{Extended_Pictographic}\uFE0F?\s+/u, "")
        .replace(/^\s*#{1,4}\s+/, "");
      k += b.length - l.length;
      if (l === b) break;
    }
    if (k && (k < w.p.length || lm)) mark(w.p[0], w.p[k] ?? w.p.at(-1) + 1, i);
  });
  /* lipirea rândurilor: un rând continuă pe următorul dacă nu se termină cu punct și următorul începe cu literă mică */
  const ends = (l) => /[.!?…]["”“»'’)\]*_]*$/.test(l),
    starts = (l) => /^[*_]*[\p{Lu}\d„«“"'(\-–—]|^,,/u.test(l);
  const sents = [],
    sp = [],
    seg = [],
    pause = [],
    who = [],
    said = [],
    parts = [];
  let cur = { h: null, from: 1, at: 0 },
    twice = 0,
    sg = null,
    k = -1,
    talk = null,
    turn = null;
  const headAt = new Map(heads.map((h) => [h.i, h])),
    turnAt = new Map(turns.map((t) => [t.row, t]));
  const flush = () => {
    if (!sg) return;
    k++;
    let pos = 0;
    for (const [a, b] of splitFilm(sg.t)) {
      if (sents.length && seg.at(-1) === k && /(…|\.\.\.)/.test(sg.t.slice(pos, a)))
        pause[sents.length - 1] = true;
      pos = b;
      sents.push(sg.t.slice(a, b));
      sp.push([sg.p[a], sg.p[b - 1] + 1]);
      seg.push(k);
      pause.push(false);
      who.push(talk);
      said.push(turn);
      talk = null;
    }
    if (/^\s*(…|\.\.\.)/.test(sg.t.slice(pos)) && sents.length && seg.at(-1) === k)
      pause[sents.length - 1] = true;
    sg = null;
  };
  const close = () => {
    cur.to = sents.length;
    if (cur.to >= cur.from) parts.push(cur);
  };
  rows.forEach((r, i) => {
    const h = headAt.get(i),
      t = turnAt.get(i);
    if (h) {
      flush();
      close();
      /* „CAPITOLUL 1” și sub el „CINE A VĂZUT APA?” sunt același titlu */
      const two = cur.row === i - 1 && cur.from > sents.length && !cur.rest;
      if (two) twice++;
      cur = {
        h: h.h,
        from: sents.length + 1,
        at: two ? cur.at : h.a,
        he: h.b,
        row: i,
        rest: h.rest,
      };
      turn = null;
    } else if (at.has(i)) flush();
    if (t) {
      flush();
      talk = t.name;
      turn = t;
      t.from = sents.length + 1;
    }
    const w = vis(r);
    if (!w.t) {
      if (/\S/.test(R.slice(r.a, r.b))) return;
      flush();
      /* într-o poveste, după paragraful lui „Toma: …” vorbește iar povestitorul; într-un interviu, omul poate vorbi mai multe paragrafe */
      if (turn && !SPK.dialog && turn.from <= sents.length) turn = null;
      return;
    }
    let c = "",
      q = [];
    for (let x = 0; x < w.t.length; x++) {
      /* fără spațiu dublu și fără „lac .” acolo unde era o notă */
      const gap = /[.,;:!?]/.test(w.t[x + 1] || "") && w.p[x + 1] - w.p[x] > 1;
      if (/\s/.test(w.t[x]) && (gap || /\s$/.test(c))) continue;
      c += w.t[x];
      q.push(w.p[x]);
    }
    if (sg && (ends(sg.t) || starts(c))) flush();
    if (!sg) sg = { t: c, p: q };
    else {
      sg.t += " " + c;
      sg.p.push(r.a, ...q);
    }
  });
  flush();
  close();
  for (const t of turns) t.to = Math.max(t.from - 1, said.lastIndexOf(t) + 1);
  const n = sents.length;
  /* citatele: unde stau în textul autorului și ce propoziții ating (de la, până la) */
  const quotes = [];
  {
    let t = "";
    for (let i = 0; i < R.length; i++)
      t += !hid[i] || R[i] === "\n" ? R[i] : hid[i] === 1 || hid[i] === 4 ? " " : "\u0001";
    let p = 1;
    for (const [a, b] of quoteSpans(t).spans) {
      while (p <= n && sp[p - 1][1] <= a) p++;
      let to = p;
      while (to < n && sp[to][0] < b) to++;
      if (p <= n && sp[p - 1][0] < b) quotes.push({ a, b, from: p, to });
    }
  }
  /* propozițiile fără ce e între ghilimele */
  const heard = (a, b) => heardF({ raw: R, hid }, a, b);
  const bare = sents.map((s, i) => {
    const Q = quotes.filter((q) => q.from <= i + 1 && q.to >= i + 1);
    if (!Q.length) return s;
    let a = sp[i][0],
      t = "";
    for (const q of Q) {
      if (q.a > a) t += heard(a, q.a) + " ";
      a = Math.max(a, q.b);
    }
    return (t + (a < sp[i][1] ? heard(a, sp[i][1]) : "")).trim();
  });
  const wc = sents.map((s) => words(s).length);
  const total = wc.reduce((a, b) => a + b, 0);
  let auto = false;
  const nHeads = heads.length - twice;
  if ((!nHeads && total >= 350) || (nHeads < 3 && total >= 900)) {
    auto = true;
    parts.length = 0;
    let from = 1,
      acc = 0,
      lim = 150,
      j = 0;
    for (let i = 0; i < n; i++) {
      acc += wc[i];
      const endSeg = i === n - 1 || seg[i + 1] !== seg[i];
      const left = wc.slice(i + 1).reduce((a, b) => a + b, 0);
      if (
        i === n - 1 ||
        (acc >= lim * 0.75 && endSeg && left >= 80) ||
        (acc >= lim * 1.3 && left >= 80)
      ) {
        parts.push({ h: null, from, to: i + 1 });
        j++;
        from = i + 2;
        acc = 0;
        lim = 260;
      }
    }
  }
  parts.forEach((p, i) => {
    p.words = wc.slice(p.from - 1, p.to).reduce((a, b) => a + b, 0);
    p.name = p.h || (i === 0 ? "Deschiderea" : auto ? `Partea ${i + 1}` : "Fără titlu");
  });
  return {
    title,
    maybe,
    parts,
    auto,
    heads: nHeads,
    sents,
    seg,
    pause,
    who,
    wc,
    total,
    n,
    dialog: SPK.dialog,
    notes: notes.filter(Boolean),
    raw: R,
    hid,
    sp,
    turns,
    marks,
    rows,
    open,
    todo,
    /* cine vorbește la fiecare propoziție, citatele și ce rămâne din fiecare propoziție fără ele */
    by: said.map((t) => (t ? t.name : null)),
    quotes,
    bare,
    /* „(din off)” de lângă numele cuiva ține de nume */
    skip: skip
      .filter(
        (x) => ![...skip, ...turns, ...marks].some((y) => y !== x && y.a <= x.a && y.b >= x.b),
      )
      .sort((x, y) => x.a - y.a)
      .map((x) => x.t),
    loud,
  };
}
/* numerele dintr-un text, ca valori: „douăzeci și trei” și „23” sunt același număr, „1.200” și „1200” la fel */
const NUMV = {
  un: 1,
  o: 1,
  unu: 1,
  una: 1,
  doi: 2,
  doua: 2,
  trei: 3,
  patru: 4,
  cinci: 5,
  sase: 6,
  sapte: 7,
  opt: 8,
  noua: 9,
  zece: 10,
  unsprezece: 11,
  doisprezece: 12,
  douasprezece: 12,
  treisprezece: 13,
  paisprezece: 14,
  cincisprezece: 15,
  saisprezece: 16,
  saptesprezece: 17,
  optsprezece: 18,
  nouasprezece: 19,
  douazeci: 20,
  treizeci: 30,
  patruzeci: 40,
  cincizeci: 50,
  saizeci: 60,
  saptezeci: 70,
  optzeci: 80,
  nouazeci: 90,
};
const NUMM = {
  suta: 100,
  sute: 100,
  mie: 1e3,
  mii: 1e3,
  milion: 1e6,
  milioane: 1e6,
  miliard: 1e9,
  miliarde: 1e9,
};
const numTxt = (v) => (Number.isInteger(v) && v >= 1000 && v <= 2100 ? String(v) : n2(v));
const digitVal = (d) =>
  /^\d{1,3}(\.\d{3})+(,\d+)?$/.test(d)
    ? +d.replace(/\./g, "").replace(",", ".")
    : +d.replace(",", ".");
/* „12.05.1998”, „12/05/1998” sau „1998-05-12”: [ziua, luna, anul]; null dacă nu e o dată */
const F_DATE = /(?<![\d.,:/-])(\d{1,4})([./-])(\d{1,2})\2(\d{1,4})(?!\d)/g;
const dateOf = (m) => {
  const [d, l, a] = (m[1].length === 4 ? [m[4], m[3], m[1]] : [m[1], m[3], m[4]]).map(Number);
  return d >= 1 && d <= 31 && l >= 1 && l <= 12 && (a > 999 || m[4].length === 2)
    ? [d, l, a > 999 ? a : a + (a > 30 ? 1900 : 2000)]
    : null;
};
/* textul fără datele scrise cu cifre și cu „10 000” scris dintr-o bucată */
const numText = (t) =>
  String(t)
    .replace(F_DATE, (...m) => (dateOf(m) ? " " : m[0]))
    .replace(/(?<![\d.,])\d{1,3}(?:[ \u202f\u2009]\d{3})+(?!\d)/g, (m) => m.replace(/\D/g, ""));
function numVals(text) {
  /* dintr-o dată scrisă cu cifre rămân ziua și anul, ca din „12 mai 1998”; luna o compară garda separat */
  const out = [...String(text).matchAll(F_DATE)]
    .map(dateOf)
    .filter(Boolean)
    .flatMap(([d, , a]) => [d, a]);
  for (const s of numbersIn(numText(text))) {
    let sum = 0,
      cur = 0,
      any = false;
    for (const w0 of s.replace(/ la sut[ăa]/g, "").split(" ")) {
      const w = foldR(w0).replace(/%$/, "");
      if (/^\d/.test(w)) {
        const b = w.split(/[-–:\/]/).filter(Boolean);
        b.slice(0, -1).forEach((x) => out.push(digitVal(x)));
        if (any && cur >= 1 && cur < 1000 && !sum) out.push(cur);
        cur = (sum ? cur : 0) + digitVal(b.at(-1));
        any = true;
      } else if (NUMV[w] != null) {
        cur += NUMV[w];
        any = true;
      } else if (NUMM[w]) {
        any = true;
        if (NUMM[w] === 100) cur = (cur || 1) * 100;
        else {
          sum += (cur || 1) * NUMM[w];
          cur = 0;
        }
      }
    }
    if (any) out.push(sum + cur);
  }
  return out.filter((v) => Number.isFinite(v)).map((v) => Math.round(v * 1e4) / 1e4);
}
/* minutul fiecărei propoziții: la 145 de cuvinte pe minut, plus o secundă la fiecare „…”; dacă se știe durata, se întinde pe ea */
function filmClock(F, dur) {
  let t = 0;
  const st = [];
  for (let i = 0; i < F.n; i++) {
    st.push(t);
    t += (F.wc[i] * 60) / FILM_WPM + (F.pause[i] ? 1 : 0);
  }
  const est = t;
  const real = fnum(dur) > 0 ? fnum(dur) : null;
  const k = real && est ? real / est : 1;
  const total = real || est;
  return {
    total,
    est,
    real: !!real,
    at: (p) => (p >= 1 && p <= F.n ? st[p - 1] * k : null),
    end: (p) => (p >= F.n ? total : st[p] * k),
    pos: (p) => (total ? (p >= 1 && p <= F.n ? st[p - 1] * k : 0) / total : 0),
    part: (p) => F.parts.findIndex((x) => p >= x.from && p <= x.to),
  };
}
const YT = "YouTube Help (support.google.com/youtube), citit pe 22 dec. 2026";
/* manualul scris de un creator uriaș pentru echipa lui; singura sursă scrisă, cu minute, despre filme lungi */
const F_MANUAL = {
  link: "https://gwern.net/doc/economics/advertising/2024-mrbeast-howtosucceedinmrbeastproduction.pdf",
  citit: "2026-12-25",
};
const Y_META = {
  y1: {
    name: "Începe direct, cu subiectul",
    bad: "Începe cu o introducere, nu cu subiectul",
    ev: "practică",
    src:
      "practica documentaristilor și a creatorilor. YouTube numără separat câți au rămas după primele 30 de secunde („Intro”, " +
      YT +
      ").",
    why: "Primele secunde sunt cele mai scumpe: un salut, o siglă sau „azi vă povestesc” îl lasă pe om să plece.",
    fix: "Taie salutul și prezentarea. Intră direct în întâmplare sau în întrebare.",
  },
  y2: {
    name: "Deschiderea e scurtă (până la primul capitol, cel mult 75 de secunde)",
    bad: "Deschiderea e prea lungă",
    ev: "practică",
    src: "practică; pragul de 75 de secunde e o regulă de mână. Manualul de producție al unui creator uriaș (2024): din 60 de milioane de oameni care au apăsat pe un film, 21 de milioane au plecat în primul minut.",
    ...F_MANUAL,
    why: "De obicei, primul minut pierde cei mai mulți oameni. În el arăți că filmul se ține de titlu, pui întrebarea și pornești.",
    fix: "Scurteaz-o la cel mult 75 de secunde: întrebarea, apoi primul capitol.",
  },
  y3: {
    name: "Are capitole, niciunul peste 4 minute",
    bad: "Lipsesc capitolele sau unul e prea lung",
    ev: "regulă de platformă",
    src:
      YT +
      ", „Tips for video descriptions”: „Use video chapters to help viewers skip to important parts of longer videos.” La „Video Chapters”: primul la 00:00, cel puțin trei, fiecare de cel puțin 10 secunde. Pragul de 4 minute e o regulă de mână.",
    why: "Capitolele arată unde ești în poveste și te obligă să ai un motiv nou la fiecare câteva minute.",
    fix: "Împarte filmul în cel puțin trei capitole, niciunul peste 4 minute.",
  },
  y4: {
    name: "Ușor de urmărit cu urechea (propoziții scurte, fără grămezi de cifre)",
    bad: "E greu de urmărit cu urechea",
    ev: "doar orientativ",
    src: "Cowan, 2001: memoria de lucru ține cam 4 bucăți deodată. Media de 20 de cuvinte vine din ghidul Comisiei Europene „How to write clearly”. Reguli de mână, nu legi.",
    why: "Cine ascultă nu poate da înapoi să recitească; mai multe date și cifre la rând se pierd toate.",
    fix: "Împarte propozițiile lungi în două și nu pune multe cifre la rând.",
  },
  y5: {
    name: "Fără ticuri verbale",
    bad: "Aceeași legătură se aude de prea multe ori",
    ev: "practică",
    src: "practica editorilor; nemăsurat",
    why: "Aceeași legătură spusă de multe ori se aude ca un defect și face capitolele să semene între ele.",
    fix: "Taie legăturile care se repetă. Cele mai multe nu lipsesc nimănui.",
  },
  y6: {
    name: "Fără suspans gol și fără „nu e X, e Y” în lanț",
    bad: "Are suspans gol sau „nu e X, e Y” în lanț",
    ev: "practică",
    src: "practica editorilor. La clipurile scurte ale unui singur om, după primele secunde s-a plecat mai repede la o promisiune goală decât la un fapt spus simplu: un semn. Pe filme lungi, nemăsurat.",
    why: "„Și asta nu e tot” promite fără să spună nimic, iar „nu e X, e Y” repetat sună a text făcut de o mașină.",
    fix: "Spune direct ce urmează, în loc de „și asta nu e tot”.",
  },
  y7: {
    name: "Ritmul se schimbă (nu toate propozițiile sunt la fel)",
    bad: "Propozițiile sunt toate la fel",
    ev: "practică",
    src: "practica editorilor; nemăsurat",
    why: "Un șir lung de propoziții de câteva cuvinte obosește la fel ca un șir de fraze lungi.",
    fix: "Pune din când în când o propoziție scurtă lângă una mai lungă.",
  },
  y8: {
    name: "Fără semne de final înainte de capăt",
    bad: "Sună a final înainte de capăt",
    ev: "practică",
    src: "practică. Manualul de producție al unui creator uriaș (2024): „Nu da niciodată de înțeles că vine finalul, decât ca să crească așteptarea pentru plată” (tradus de noi).",
    ...F_MANUAL,
    why: "O frază care sună a sfârșit îi spune omului că a primit tot.",
    fix: "Scoate fraza care sună a încheiere sau mut-o la sfârșit.",
  },
  y9: {
    name: "Cererile de abonare stau la locul lor",
    bad: "Cererea de abonare vine unde nu trebuie",
    ev: "practică",
    src:
      YT +
      ", „Spam Policy”: „It’s okay to ask viewers to like, comment, or subscribe”, dar nu în schimbul unor premii. Locul și numărul lor sunt practică; la clipurile scurte ale unui singur om, la o cerere pusă în mijlocul poveștii s-a plecat mai repede decât la o frază obișnuită, iar în ultimele secunde diferența aproape a dispărut: un semn.",
    why: "O cerere în primul minut întrerupe exact când omul se hotărăște dacă rămâne.",
    fix: "Las-o o singură dată, după ce ai dat ceva bun, nu în primul minut.",
  },
  y10: {
    name: "Titlul se citește dintr-o privire",
    bad: "Titlul nu se citește dintr-o privire",
    ev: "regulă de platformă",
    src:
      YT +
      ", „Thumbnail & title tips”: „Oamenii pot vedea doar o parte din titlu. Ține-l scurt și pune la început cuvintele cele mai importante… Folosește puțin MAJUSCULELE și emoji” (tradus de noi). Pragul de 70 de caractere e o regulă de mână.",
    why: "Pe telefon se vede doar începutul titlului.",
    fix: "Scurtează-l sub 70 de caractere și pune întâi cuvântul important.",
  },
  y11: {
    name: "Cuvântul căutat e în titlu și în primul minut",
    bad: "Cuvântul căutat lipsește din titlu sau din primul minut",
    ev: "regulă de platformă",
    src:
      YT +
      ", „Tips for video descriptions”: „Alege unul-două cuvinte care spun despre ce e videoul și pune-le la vedere și în descriere, și în titlu” (tradus de noi). Primul minut e practică.",
    why: "Cine a căutat vrea să vadă și să audă repede că a nimerit bine.",
    fix: "Pune-l în titlu și spune-l în primul minut.",
  },
  y12: {
    name: "O întrebare mare, pusă în primul minut",
    bad: "Nu are o întrebare mare la început",
    ev: "practică",
    src: "practica documentarelor. Hsiung și colab., PNAS, 2023: 2.043 de oameni s-au uitat, câte 20–30 de secunde, la desene făcute linie cu linie. Cei mai curioși au ales mai des să continue, iar cine ghicise deja desenul s-a oprit mai des. În atlasul Nous: că ții minte mai bine ce a rămas neterminat (Zeigarnik) n-a ținut la replicare; că omul reia ce i-a fost întrerupt (Ovsiankina) a ținut, dar la sarcini, nu la filme.",
    link: "https://doi.org/10.1073/pnas.2301974120",
    citit: "2026-12-25",
    why: "O singură întrebare, la care omul vrea răspunsul, leagă toate capitolele între ele.",
    fix: "Pune în primul minut o singură întrebare, la care răspunzi spre final.",
  },
  y13: {
    name: "Răspunsul întreg vine târziu (după jumătatea filmului)",
    bad: "Răspunsul întreg vine prea devreme",
    ev: "practică",
    src: "practică; pragul de jumătate e o regulă de mână, nemăsurată pe filme lungi. Înainte era 60%, dar la clipurile scurte cele foarte văzute s-au deosebit de celelalte la jumătate, nu la 60%: un semn slab.",
    why: "După răspuns, omul nu mai are de ce să stea.",
    fix: "Mută răspunsul întreg după jumătate și lasă până acolo indicii și răspunsuri mici. Dacă îl dai devreme, deschide pe loc o întrebare mai mare.",
  },
  y14: {
    name: "Capitolele se termină cu ceva deschis sau cu o urmare",
    bad: "Prea multe capitole doar se închid",
    ev: "practică",
    src: "practică; se cere la trei sferturi dintre capitole, fără ultimul.",
    why: "Un capitol care doar se închide e un loc bun de plecat.",
    fix: "Lasă la capătul fiecărui capitol o întrebare sau o urmare.",
  },
  y15: {
    name: "Ce pui la început e plătit mai târziu",
    bad: "Ceva pus la început e uitat pe drum",
    ev: "practică",
    src: "practica scenariștilor; nemăsurat",
    why: "Un detaliu care se întoarce îl răsplătește pe cel care a fost atent; unul uitat pare o promisiune ruptă.",
    fix: "Întoarce-te la el mai târziu sau scoate-l de la început.",
  },
  y16: {
    name: "În fiecare capitol: un om și ceva concret",
    bad: "Unele capitole nu au un om sau un lucru anume",
    ev: "studiu",
    src: "Sadoski, Goetz și Rodriguez, 2000: pasajele concrete s-au înțeles, au interesat și s-au ținut minte mai bine. Small, Loewenstein și Slovic, 2007: oamenii au dat mai mulți bani pentru o fată anume decât pentru o statistică; la o refacere mare, din 2024, diferența n-a mai apărut, deci partea cu omul e nesigură. Se cere la trei sferturi dintre capitole.",
    why: "Un om, un obiect sau un citat se țin minte mai ușor decât o explicație generală.",
    fix: "Pune în fiecare capitol un om, un obiect sau un citat anume.",
  },
  y17: {
    name: "Omul află repede ce-l privește pe el (primele 2 minute)",
    bad: "Omul nu află la timp ce-l privește pe el",
    ev: "practică",
    src: "practică; pragul de 2 minute e o regulă de mână.",
    why: "„O să plătești și tu” îl aduce pe om în poveste; „o sumă uriașă” nu.",
    fix: "Spune în primele 2 minute ce înseamnă povestea pentru cel care se uită.",
  },
  y18: {
    name: "Fără umplutură (cel mult 5% de tăiat)",
    bad: "Are umplutură",
    ev: "practică",
    src:
      "practica editorilor. Sundararajan și Adesope, 2020: detaliile atrăgătoare, dar fără legătură, au scăzut ce s-a învățat. YouTube numește „dips” locurile unde oamenii sar sau pleacă (" +
      YT +
      ").",
    why: "Fiecare bucată care nu duce povestea mai departe e un motiv de plecare.",
    fix: "Taie bucățile care nu duc povestea mai departe.",
  },
  y19: {
    name: "Întrebările de ghicit sunt cinstite",
    bad: "O întrebare de ghicit nu e cinstită",
    ev: "practică",
    src: "practică",
    why: "Dacă răspunsul nu era printre variante, omul se simte păcălit.",
    fix: "Pune răspunsul adevărat printre variante.",
  },
  y20: {
    name: "Primele 30 de secunde țin promisiunea titlului și a copertei",
    bad: "Primele 30 de secunde nu țin promisiunea titlului",
    ev: "regulă de platformă",
    src:
      YT +
      ", „Measure key moments for audience retention”: rămân mai mulți la început când primele 30 de secunde arată ce promiteau titlul și coperta.",
    why: "Omul a apăsat pentru ce scria pe copertă; dacă nu-l găsește repede, pleacă.",
    fix: "Arată în primele 30 de secunde lucrul din titlu și de pe copertă.",
  },
  y21: {
    name: "Titlul și începutul promit doar ce dă filmul",
    bad: "Titlul sau începutul promit mai mult decât dă filmul",
    ev: "regulă de platformă",
    src:
      YT +
      ", „Thumbnail & title tips”: „Be accurate… If not, viewers may stop watching, which can impact discoverability.” „Spam Policy”: titlul care nu dă ce promite e oprit.",
    why: "Un titlu mai mare decât filmul aduce clickuri și pierde oamenii, iar YouTube se uită la amândouă.",
    fix: "Promite doar ce chiar arăți în film.",
  },
  y22: {
    name: "Cuvinte pe înțelesul oricui",
    bad: "Are un cuvânt pe care nu-l știe oricine",
    ev: "studiu",
    src: G_META.g5.src,
    why: G_META.g5.why,
    fix: G_META.g5.fix,
  },
  y23: {
    name: "Se spune sau se vede de unde știi",
    bad: "Nu se spune de unde știi",
    ev: "practică",
    src: "practica documentariștilor. La clipurile scurte ale unui singur om, la vorba despre metodă („am căutat, am numărat”) s-a plecat mai repede decât la faptul spus simplu: un semn. Pe filme lungi, nemăsurat.",
    why: "„Povestește X” e cinstit și sună mai viu; un lucru spus ca sigur și greșit strică tot filmul.",
    fix: "Lângă faptul important, spune sursa ca pe un om care povestește („paznicul povestește că…”) sau scrie-o pe ecran.",
  },
  y24: {
    name: "Afirmațiile riscante au temei",
    bad: "O afirmație riscantă e spusă ca sigură, fără temei",
    ev: "regulă de platformă",
    src:
      YT +
      ", „Misinformation policies”, „Medical misinformation policy” și „Spam Policy” (câștiguri rapide promise).",
    why: "YouTube poate scoate filmele care dezinformează despre sănătate sau alegeri ori promit câștiguri.",
    fix: G_META.g11.fix,
    stop: true,
  },
  y25: {
    name: "Pericolul vine cu o ieșire",
    bad: "Sperie fără să spună ce poate face omul",
    ev: "studiu",
    src: G_META.g12.src,
    why: G_META.g12.why,
    fix: G_META.g12.fix,
  },
  y26: {
    name: "Mitul corectat se încheie cu adevărul",
    bad: "Mitul rămâne în minte mai tare decât adevărul",
    ev: "studiu",
    src: G_META.g13.src,
    why: G_META.g13.why,
    fix: G_META.g13.fix,
  },
  y27: {
    name: "Finalul lasă ceva în minte, nu rezumă și duce la alt film",
    bad: "Finalul rezumă, nu lasă nimic în minte sau nu duce la alt film",
    ev: "practică",
    src:
      "practică. Manualul de producție al unui creator uriaș (2024): filmul se termină brusc, după o plată bună. E felul lui de lucru, nemăsurat pe alte filme. " +
      YT +
      ", „Add end screens to videos”: ecranul de final se pune pe ultimele 5–20 de secunde.",
    ...F_MANUAL,
    why: "Cine a ajuns la capăt e gata să mai vadă unul; dacă nu-i spui care, pleacă.",
    fix: "Oprește-te pe o imagine, un fapt, un lucru de făcut sau o întrebare care îl privește pe om, fără „deci” și fără rezumat. Peste ea vine ecranul cu alt film.",
  },
  y28: {
    name: "Faptele căutate pe internet nu sunt contrazise",
    bad: "Un fapt e contrazis de o sursă găsită pe internet",
    ev: "practică",
    src: "căutarea făcută de Claude la analiza asta; linkurile sunt la „Faptele de verificat”.",
    why: "O greșeală găsită de un comentator strică încrederea în tot filmul.",
    fix: "Deschide linkul, corectează faptul sau scoate-l.",
  },
};

const F_START = [
  "in filmul de azi",
  "in filmul asta",
  "in filmul acesta",
  "in acest film",
  "in documentarul de azi",
  "in documentarul asta",
  "in acest documentar",
  "buna si bine v am",
  "buna si bine v ati",
  "buna si bine te am",
  "buna si bine te ai",
  "buna si bine ai",
  "buna si bine ati",
  "bine v am regasit",
  "bine te am regasit",
  "bun venit pe canal",
  "bine ai venit pe canal",
  "bine ati venit pe canal",
  "acesta este un film despre",
  "asta e un film despre",
];
const F_TIC = [
  "numai ca",
  "doar ca",
  "si totusi",
  "de fapt",
  "practic",
  "pana la urma",
  "ei bine",
  "cu alte cuvinte",
  "sincer sa fiu",
  "asta inseamna ca",
  "ghici ce",
  "tine minte",
  "gandeste te",
  "imagineaza ti",
  "stai putin",
  "si atunci",
  "mai exact",
  "la un moment dat",
  "in momentul in care",
  "asadar",
  "prin urmare",
  "de asemenea",
  "trebuie sa stii ca",
  "iata",
];
const F_HOLLOW = [
  "asta nu e tot",
  "si nu e tot",
  "dar nu e tot",
  "stai ca nu e tot",
  "nu o sa ti vina sa crezi",
  "n o sa ti vina sa crezi",
  "nu o sa crezi",
  "n o sa crezi",
  "nu ti vine sa crezi ce urmeaza",
  "ce urmeaza o sa te",
  "ce urmeaza te va",
  "urmeaza ceva incredibil",
  "aici devine interesant",
  "aici incepe nebunia",
  "aici se complica totul",
  "stai sa vezi",
  "tine te bine",
  "pregateste te",
  "ramai pana la final",
  "ramaneti pana la final",
  "stai pana la final",
  "stati pana la final",
  "ramai pana la capat",
  "ramaneti pana la capat",
  "uita te pana la final",
  "o sa te socheze",
  "te va soca",
  "va va soca",
  "dar despre asta mai tarziu",
  "despre asta mai incolo",
  "ajungem si acolo",
];
const F_ASK = [
  "sa te abonezi",
  "sa va abonati",
  "un abonament la canal",
  "apasa pe clopotel",
  "apasati pe clopotel",
  "activeaza clopotelul",
  "activati clopotelul",
  "da un subscribe",
  "dati un subscribe",
  "abonarea la canal",
];
const F_END = G9_ANY.concat([
  "multumesc ca ai fost",
  "multumesc ca ati fost",
  "multumim pentru vizionare",
  "va multumim",
  "asta a fost povestea",
  "aceasta a fost povestea",
  "asta a fost filmul",
]);
const emo = (t) => (String(t).match(/\p{Extended_Pictographic}/gu) || []).length;
function titleCheck(t) {
  t = String(t || "").trim();
  if (!t) return { ok: true, na: true, detail: "n-ai scris titlul" };
  const len = [...t].length;
  const W = words(t);
  const cap = W.filter((w) => {
    const a = w.replace(/[^\p{L}]/gu, "");
    return a.length >= 4 && a === a.toUpperCase() && a !== a.toLowerCase();
  });
  const bad = [];
  if (len > 100) bad.push(`are ${len} ${de(len)}caractere, iar YouTube primește cel mult 100`);
  else if (len > 70) bad.push(`are ${len} ${de(len)}caractere: pe telefon se taie`);
  if (cap.length >= 3 && cap.length > W.length * 0.4) bad.push("e scris aproape tot cu majuscule");
  if (emo(t) > 1) bad.push(`are ${emo(t)} emoji`);
  if (/[!?]{2,}/.test(t)) bad.push("are semne puse la rând („!!”)");
  return { ok: !bad.length, detail: bad.join("; ") || `${len} ${de(len)}caractere` };
}
/* opts: {title, keyword, dur} */
function checkFilm(raw, opts = {}) {
  const F = parseFilm(raw, opts);
  const C = filmClock(F, opts.dur);
  const { sents, wc, n, total } = F;
  const res = [];
  const M = C.total / 60;
  const at = (p) => `${mmss(C.at(p))}, propoziția ${p}`;
  const rule = (id, ok, detail, extra) =>
    res.push({
      id,
      name: Y_META[id].name,
      ok: !!ok,
      detail: detail || "",
      ev: Y_META[id].ev,
      src: Y_META[id].src,
      why: Y_META[id].why,
      ...(extra || {}),
    });
  if (!n) return { ...F, clock: C, res };
  /* ticurile, suspansul gol și cererile se caută doar în vorbele autorului, nu în citate */
  const flat = F.bare.map(flatR);
  /* y1 */
  let intro = null;
  if (!F.dialog) {
    intro = introFound(sents[0]) || F_START.find((p) => startsPh(flatR(sents[0]), p)) || null;
    if (!intro && wc[0] <= 3 && sents[1])
      intro = introFound(sents[1]) || F_START.find((p) => startsPh(flatR(sents[1]), p)) || null;
  }
  rule(
    "y1",
    !intro && wc[0] <= 20,
    intro
      ? `începe cu o formulă de introducere („${intro}”)`
      : wc[0] > 20
        ? `prima propoziție are ${wc[0]} ${de(wc[0])}cuvinte; spune-o mai scurt`
        : `prima propoziție are ${wc[0]} ${de(wc[0])}cuvinte`,
  );
  /* y2, y3 */
  const p0 = F.parts[0];
  const t0 = p0 ? C.end(p0.to) : 0;
  if (F.auto || F.parts.length < 2)
    rule(
      "y2",
      true,
      "nu se aplică: nu ai titluri de capitole, deci nu știu unde se termină deschiderea",
      { na: true },
    );
  else if (F.parts[0].h && t0 > 75)
    rule(
      "y2",
      true,
      "nu se aplică: filmul începe direct cu un titlu de capitol, fără o deschidere separată",
      { na: true },
    );
  else rule("y2", t0 <= 75, `${p0.words} ${de(p0.words)}cuvinte, cam ${Math.round(t0)} s`);
  const longP = F.parts
    .map((p, i) => ({ p, i, d: C.end(p.to) - C.at(p.from) }))
    .filter((x) => x.d > 240);
  if (M < 5) rule("y3", true, "nu se aplică: filmul are sub 5 minute", { na: true });
  else if (F.auto || F.heads < 3)
    rule(
      "y3",
      false,
      F.heads
        ? `am găsit ${F.heads === 1 ? "un singur titlu" : F.heads + " titluri"} de capitol; YouTube cere cel puțin trei`
        : "n-am găsit titluri de capitole; pune-le pe rânduri separate, cu un rând gol înainte și după",
    );
  else
    rule(
      "y3",
      !longP.length,
      longP.length
        ? longP
            .slice(0, 3)
            .map((x) => `„${cut(x.p.name, 50)}” ține ${mmss(x.d)}`)
            .join("; ")
        : `${F.parts.length} ${de(F.parts.length)}capitole; cel mai lung ține ${mmss(Math.max(...F.parts.map((p) => C.end(p.to) - C.at(p.from))))}`,
    );
  /* y4 */
  const mean = total / n;
  const longS = wc
    .map((w, i) => [w, i + 1])
    .filter((x) => x[0] > 30)
    .sort((a, b) => b[0] - a[0]);
  const nums = sents.map((s) => numbersIn(s).length);
  const many = nums.map((k, i) => [k, i + 1]).filter((x) => x[0] > 3);
  const pile = [];
  for (let i = 0; i + 2 < n; i++) {
    const k = nums[i] + nums[i + 1] + nums[i + 2];
    if (k > 5 && !(pile.length && i + 1 <= pile.at(-1).p + 2)) pile.push({ p: i + 1, k });
  }
  const tol = Math.floor(n / 150);
  const bad4 =
    mean > 20 ||
    longS.length > tol ||
    (longS[0]?.[0] || 0) > 45 ||
    many.length > tol ||
    pile.length;
  rule(
    "y4",
    !bad4,
    [
      mean > 20 ? `media e ${n2(mean)} cuvinte pe propoziție` : "",
      longS.length
        ? `${longS.length === 1 ? "o propoziție are" : longS.length + " propoziții au"} peste 30 de cuvinte (${longS
            .slice(0, 3)
            .map((x) => `${at(x[1])}: ${x[0]}`)
            .join("; ")}${longS[0][0] > 45 ? "; probabil lipsesc punctele" : ""})`
        : "",
      many.length
        ? `${many.length === 1 ? "o propoziție are" : many.length + " propoziții au"} peste 3 numere (${many
            .slice(0, 3)
            .map((x) => at(x[1]))
            .join("; ")})`
        : "",
      pile.length
        ? `grămezi de cifre: ${pile
            .slice(0, 3)
            .map((x) => `${x.k} numere în 3 propoziții la ${at(x.p)}`)
            .join("; ")}`
        : "",
    ]
      .filter(Boolean)
      .join("; ") +
      (!bad4 && (longS.length || many.length) ? "; una-două într-un film lung nu strică" : "") ||
      `media ${n2(mean)} cuvinte pe propoziție; cea mai lungă are ${Math.max(...wc)}`,
    {
      at: longS
        .map((x) => x[1])
        .concat(
          many.map((x) => x[1]),
          pile.map((x) => x.p),
        )
        .slice(0, 12),
    },
  );
  /* y5 */
  const all = flat.join("|");
  const lim = Math.max(5, Math.round(M / 2.5));
  const tic = F_TIC.map((p) => [p, all.split(flatR(p)).length - 1])
    .filter((x) => x[1] >= lim)
    .sort((a, b) => b[1] - a[1]);
  rule(
    "y5",
    !tic.length,
    tic.length
      ? tic
          .slice(0, 3)
          .map((x) => `„${F_TICN[x[0]] || x[0]}” de ${x[1]} ori`)
          .join("; ")
      : `nicio legătură spusă de ${lim} ori sau mai mult`,
  );
  /* y6 */
  const hol = [];
  flat.forEach((f, i) => {
    const h = F_HOLLOW.find((p) => hasPh(f, p));
    if (h) hol.push([i + 1, h]);
  });
  const nx = [];
  for (let i = 0; i < n; i++) {
    const s = norm(sents[i]),
      b = norm(sents[i + 1] || "");
    const neg = /(^|[\s,;:–—(„"])nu (mai )?(e|este|era|a fost|sunt|erau|au fost)\s+[^,.;:?!]{2,60}/;
    if (
      new RegExp(neg.source + "[,;:–—]\\s*(ci|e|este|era|a fost|sunt|erau)\\s").test(s) ||
      (new RegExp(neg.source + '[.!]?["”]?$').test(s) &&
        wc[i] <= 12 &&
        /^(e|este|era|a fost|sunt|erau|ci)\s/.test(b))
    )
      nx.push(i + 1);
  }
  const nlim = Math.max(3, Math.round(M / 5));
  rule(
    "y6",
    hol.length < 2 && nx.length < nlim,
    [
      hol.length >= 2
        ? `suspans gol de ${hol.length} ori: ${hol
            .slice(0, 4)
            .map((x) => `„${cut(sents[x[0] - 1], 60)}” (${mmss(C.at(x[0]))})`)
            .join("; ")}`
        : "",
      nx.length >= nlim
        ? `„nu e X, e Y” de ${nx.length} ori (${nx
            .slice(0, 4)
            .map((p) => mmss(C.at(p)))
            .join(", ")})`
        : "",
    ]
      .filter(Boolean)
      .join("; ") || (hol.length ? `o singură dată: „${cut(sents[hol[0][0] - 1], 60)}”` : ""),
    {
      at: hol
        .map((x) => x[0])
        .concat(nx)
        .slice(0, 12),
    },
  );
  /* y7 */
  const run = (f) => {
    let b = [0, 0],
      c = 0;
    for (let i = 0; i < n; i++) {
      if (f(wc[i]) && !F.quotes.some((q) => q.to > q.from && q.from <= i + 1 && q.to > i)) {
        c++;
        if (c > b[0]) b = [c, i - c + 2];
      } else c = 0;
    }
    return b;
  };
  const shortR = run((w) => w <= 5),
    longR = run((w) => w >= 22);
  if (F.dialog) rule("y7", true, "nu se aplică: dialog", { na: true });
  else
    rule(
      "y7",
      shortR[0] < 8 && longR[0] < 4,
      shortR[0] >= 8
        ? `${shortR[0]} propoziții la rând au cel mult 5 cuvinte, de la ${at(shortR[1])}`
        : longR[0] >= 4
          ? `${longR[0]} propoziții la rând au peste 21 de cuvinte, de la ${at(longR[1])}`
          : "",
    );
  /* y8 */
  if (n < 20 || F.dialog)
    rule("y8", true, F.dialog ? "nu se aplică: dialog" : "nu se aplică: text scurt", { na: true });
  else {
    let hit = null;
    for (let i = 2; i < n && !hit && C.pos(i + 1) < 0.9; i++) {
      const a =
        F_END.find((p) =>
          /^si cam (atat|asta)$/.test(p) ? flat[i].endsWith(flatR(p)) : hasPh(flat[i], p),
        ) || ["cam atat", "pa", "pa pa"].find((p) => startsPh(flat[i], p));
      if (a) hit = [i + 1, a];
    }
    rule("y8", !hit, hit ? `„${cut(sents[hit[0] - 1], 80)}” (${at(hit[0])})` : "");
  }
  /* y9 */
  let bait = null;
  const ask = [];
  flat.forEach((f, i) => {
    const a1 = G10_A1.find((p) => hasPh(f, p));
    const b =
      G10_B.find((p) => hasPh(f, p)) ||
      G10_U.find((p) => hasPh(f, p)) ||
      F_ASK.find((p) => hasPh(f, p));
    const a2 = b && G10_A2.find((p) => hasPh(f, p));
    if (a1 || a2) bait = bait || `„${cut(sents[i], 80)}”`;
    if (b) ask.push(i + 1);
  });
  const early = ask.find((p) => C.at(p) < 60);
  rule(
    "y9",
    !bait && !early && ask.length <= 2,
    bait
      ? `${bait}: cerere în schimbul a ceva, pe care YouTube o oprește`
      : early
        ? `o cerere încă din primul minut (${at(early)})`
        : ask.length > 2
          ? `${ask.length} cereri de like, comentarii sau abonare în film`
          : ask.length
            ? `${ask.length === 1 ? "o cerere" : "două cereri"}, după primul minut`
            : "nicio cerere",
  );
  /* y10, y11 */
  const T = titleCheck(opts.title);
  rule("y10", T.ok, T.detail, T.na ? { na: true } : null);
  const kw = String(opts.keyword || "").trim();
  const roots = [...new Set(words(kw).map(rootOf).filter(Boolean))];
  if (!kw || !roots.length)
    rule("y11", true, "nu se aplică: n-ai scris cuvântul pe care l-ar căuta cineva", { na: true });
  else {
    const inT = words(opts.title || "")
      .map(rootOf)
      .some((r) => r && roots.some((t) => sameRoot(r, t)));
    let first = null;
    for (let i = 0; i < n && !first; i++)
      if (
        words(sents[i])
          .map(rootOf)
          .some((r) => r && roots.some((t) => sameRoot(r, t)))
      )
        first = i + 1;
    const t1 = first ? C.at(first) : null;
    rule(
      "y11",
      inT && first && t1 <= 60,
      [
        inT ? "" : `„${kw}” nu e în titlu`,
        !first ? `„${kw}” nu se aude deloc în film` : t1 > 60 ? `se aude abia la ${mmss(t1)}` : "",
      ]
        .filter(Boolean)
        .join("; ") || `în titlu și la ${mmss(t1)}`,
    );
  }
  return { ...F, clock: C, res };
}
const F_TICN = {
  "numai ca": "numai că",
  "doar ca": "doar că",
  "si totusi": "și totuși",
  "pana la urma": "până la urmă",
  "asta inseamna ca": "asta înseamnă că",
  "tine minte": "ține minte",
  "gandeste te": "gândește-te",
  "imagineaza ti": "imaginează-ți",
  "stai putin": "stai puțin",
  "si atunci": "și atunci",
  "in momentul in care": "în momentul în care",
  asadar: "așadar",
  "trebuie sa stii ca": "trebuie să știi că",
  iata: "iată",
  "sincer sa fiu": "sincer să fiu",
};

/* Regulile scrisului care lovește (LOVESTE), pentru cineva care tocmai a apăsat pe un film lung. Aici „poate” și „cam” sunt ale
   istoriei, nu ale autorului: nu dispar, doar nu stau primele. */
const LOVESTE_F = `CUM LOVEȘTE UN FILM (asta contează cel mai mult; restul regulilor doar te țin cinstit)
- Omul tocmai a apăsat și are degetul pe ecran. Prima propoziție îl pune lângă cineva, într-o clipă în care ceva nu mai e cum trebuie. Fără salut, fără „în filmul ăsta”, fără vreme și fără istoria locului.
- Scena sau vorba cea mai tare din tot filmul stă în față, chiar dacă e la minutul nouă. O singură scenă și un singur timp. Primele cuvinte sunt fapta, nu data. Când se întâmplă se spune o dată, lipit de ceva care se vede („bate cineva la ușă, într-o noapte de februarie”), nu ca propoziție a ei și nu în mijlocul încordării.
- Rândul cel mai tare al autorului rămâne sau e bătut de ceva și mai tare. Dacă el începe deja în mijlocul întâmplării, primele lui propoziții bune rămân primele, cuvânt cu cuvânt.
- Cine n-a văzut filmul nu știe nume: omul intră prin ce e („o învățătoare”, „paznicul barajului”). O cifră intră doar dacă se simte singură că e mult sau puțin; ziua, ora și anul exact rămân la locul lor în film.
- O tai în clipa cea mai încordată; restul îl vede la locul ei. Cel mai bine se oprește pe o vorbă exactă a cuiva din film, pe un obiect sau pe un gest. După tăietură nu mai vine nimic: nici despre tine, nici despre canal, nici cum „a început totul”. Ce trebuie știut (cine, unde, cât) se strecoară înainte.
- Lucruri care se văd și se aud, nu păreri despre ele: nu „a fost greu”, ci ce a găsit omul dimineața.
- Începi cu ce e sigur. Un „poate”, un „cam” sau un „se povestește” adevărat nu dispare și nu stă primul: vine imediat după, lângă faptul lui.
- Fiecare propoziție îl face să aibă nevoie de următoarea. Cea care doar anunță, enumeră ce urmează sau dă sfaturi se taie.
- O singură întrebare, cea la care răspunde filmul, pusă când îl mănâncă deja s-o afle. Uneori nici nu trebuie pusă: se aude singură. Răspunsul nu-l dai.
- Ce-l privește pe el are nume: cuptorul lui, drumul lui, copilul lui; nu „noi toți”.
- Propozițiile sunt de spus cu voce: una mai lungă, apoi una scurtă. Cea mai scurtă stă unde doare. Omul le aude o singură dată: la fiecare „ea”, „a mea”, „acolo” știe pe loc despre cine și ce vorbești.
- Finalul nu rezumă filmul și nu anunță că se termină („deci”, „asta a fost”, „în încheiere”). Lasă un lucru pe care omul îl vede și mâine (un obiect, un loc, o vorbă din film) și, dacă a venit să învețe ceva, ce face cu lucrul acela. Dacă filmul s-a terminat deja frumos cu o propoziție înainte, câteva cuvinte ajung.
- Vorbești ca autorul, cu vorbele lui, cu „tu” sau cu „voi”, cum zice și el: fără adjective mari, fără „nu e X, e Y”, fără „nu o să-ți vină să crezi”, fără morală.`;
