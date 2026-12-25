/* ---------- „Ce știi să faci?” ---------- */
/* Chatul știe peste douăzeci de lucruri, iar omul n-are de unde să le ghicească. Aici stau toate, cu vorbele cu care se cer: pe
   prima pagină, deasupra exemplelor, și ca răspuns la „ce știi să faci?”, fără Claude. O atingere pune cererea în căsuță, dar n-o
   trimite: omul schimbă întâi ce e al lui.
     fel      treaba din registru; dacă nu e în pagină, rândul dispare. Fără ea, răspunde chatul obișnuit
     cere     cererea, cu vorbele unui om
     lipeste  ce mai pune el după două puncte */
const STIE = [
  {
    grup: "Scriu și îndrept",
    ce: [
      { cere: "Scrie-mi o postare pentru brutăria mea: pâine cu maia, 14 lei" },
      { cere: "Fă-l mai tare", lipeste: "textul tău" },
      { cere: "Ce răspund la recenzia asta?", lipeste: "recenzia" },
      { cere: "Un client vrea banii înapoi. Ce îi răspund?" },
      { cere: "Dă-mi nume pentru un magazin de săpunuri făcute în casă" },
      { cere: "Fă-mi un anunț de angajare: caut vânzătoare, 3.200 de lei în mână" },
      { fel: "retele", cere: "Fă-l și pentru TikTok și LinkedIn", lipeste: "textul tău" },
    ],
  },
  {
    grup: "Idei și planuri",
    ce: [
      { cere: "Dă-mi idei de clipuri pentru florăria mea" },
      { fel: "plan", cere: "Fă-mi un plan de postări pe două săptămâni pentru cofetăria mea" },
      {
        fel: "campanie",
        cere: "Fă-mi o campanie: vând lumânări de ceară, 45 de lei, am 300 de lei de reclamă",
      },
    ],
  },
  {
    grup: "Clipuri",
    ce: [
      {
        fel: "harta",
        cere: "Unde se plictisesc oamenii în clipul ăsta?",
        lipeste: "textul clipului",
      },
      {
        fel: "taieturi",
        cere: "Scoate-mi clipuri din vorbirea asta",
        lipeste: "vorbirea întreagă",
      },
      { fel: "filmare", cere: "Fă-mi foaia de filmare", lipeste: "textul clipului" },
      { fel: "mut", cere: "Fă-mi un clip fără vorbe pentru florăria mea" },
      {
        fel: "cereri",
        cere: "Fă-mi cererea pentru o imagine cu AI: o cană albă pe o masă de lemn, dimineața",
      },
    ],
  },
  {
    grup: "Cifre și bani",
    ce: [
      { fel: "cifre", cere: "Clipul a făcut 12.000 de vizualizări, de obicei fac 800. E bine?" },
      { fel: "carnet", cere: "Am postat ieri clipul cu ușa, mă aștept la 5.000" },
      { fel: "socoteala", cere: "Vând cu 45 de lei, mă costă 14, vreau să dau 20% reducere" },
      { fel: "drum", cere: "Am avut 1.200 de vizite, 40 de coșuri și 2 comenzi. Unde îi pierd?" },
      {
        fel: "legatura",
        cere: "Se potrivește reclama cu pagina?",
        lipeste: "reclama, apoi textul paginii",
      },
      { fel: "vizite", cere: "Mi-au scăzut vizitele din Google de la 1.200 la 300. De ce?" },
    ],
  },
  {
    grup: "Magazin și clienți",
    ce: [
      { fel: "mesaje", cere: "Fă-mi mesajele magazinului" },
      {
        fel: "asistent",
        cere: "Scrie-mi instrucțiunile pentru robotul care le răspunde clienților",
      },
      { fel: "aivede", cere: "Cum fac să mă recomande ChatGPT? Am o pensiune la munte" },
      {
        fel: "roboti",
        cere: "Îl lasă site-ul meu pe ChatGPT să intre?",
        lipeste: "ce scrie la adresa site-ului tău, cu /robots.txt la sfârșit",
      },
    ],
  },
  {
    grup: "Probe cu oameni adevărați",
    ce: [
      { fel: "proba", cere: "Arată-l la trei oameni", lipeste: "textul tău" },
      { fel: "proba", cere: "Cum aflu dacă oferta mea îmi aduce bani?" },
    ],
  },
];
/* ce poate face pagina acum: fără Claude rămân doar treburile care merg și fără el */
const stieAcum = () =>
  STIE.map((g) => ({
    ...g,
    ce: g.ce.filter(({ fel }) =>
      fel ? H_TREBI.has(fel) && (S.sample || H_TREBI.get(fel).fara) : S.sample,
    ),
  })).filter((g) => g.ce.length);
/* ce ajunge în căsuță, și ce scrie sub ea */
const stiePune = (x) => (x.lipeste ? `${x.cere}${/\?$/.test(x.cere) ? "" : ":"} ` : x.cere);
const stieNota = (x) =>
  x.lipeste
    ? `Pune aici ${x.lipeste}, apoi apasă „Trimite”.`
    : "Schimbă ce e al tău, apoi apasă „Trimite”.";
const stieCare = (at) => {
  const [g, i] = String(at).split(":");
  return STIE[+g]?.ce[+i];
};
const stieHtml = () =>
  stieAcum()
    .map(
      (g) =>
        `<section class="stie"><h4>${esc(g.grup)}</h4>${g.ce
          .map((x) => {
            const at = STIE.findIndex((y) => y.grup === g.grup);
            return hBtn(
              `data-h-cere="${at}:${STIE[at].ce.indexOf(x)}"`,
              `${esc(x.cere)}${x.lipeste ? `<span class="small">și pui ${esc(x.lipeste)}</span>` : ""}`,
              "cere",
            );
          })
          .join("")}</section>`,
    )
    .join("");
const STIE_VREA =
  /^(?:(?:salut|buna|hei|si|dar|deci|ok|nous|spune mi|zi mi) )*(?:ce (?:altceva |anume )?(?:mai )?(?:stii|poti) (?:tu )?(?:sa )?(?:mai )?(?:faci|face)|ce (?:mai )?(?:pot|as putea) sa (?:ti|iti|te) (?:mai )?(?:cer|intreb)|cu ce (?:ma |ne )?(?:mai )?(?:poti (?:sa )?(?:ma )?ajut[ai]|ajuti)|la ce (?:esti|e) bun[a]?|ce functii ai|ajutor|help)(?: (?:tu|nous|aici|pentru mine|acum|exact))*$/;
hTreaba("stie", {
  nume: "vrei să știi ce pot să fac",
  gata: "Lista cu ce poți cere e gata.",
  alege: `când întreabă ce știi să faci sau cu ce îl poți ajuta, fără să ceară ceva anume.`,
  /* aleasă de Claude, ajunge să întrebe ce poate; singură, din vorbe, numai când e limpede */
  vrea: (v, text) => ((v ? /\b(?:stii|poti|ajut\w*)\b/ : STIE_VREA).test(simplu(text)) ? {} : null),
  limpede: (text) => STIE_VREA.test(simplu(text)),
  direct: true,
  fara: true,
  face: () => ({ da: true }),
  arata: () =>
    `<p>Pui aici un text, o poză, un clip sau un link și primești varianta mai puternică. Pe lângă asta, atinge una și schimbă ce e al tău:</p>${stieHtml()}`,
  text: () =>
    `Pun textul tău prin filtre și îl fac mai tare. Mai știu:\n${stieAcum()
      .map((g) => `${g.grup}: ${g.ce.map((x) => `„${x.cere}”`).join("; ")}`)
      .join("\n")}`,
  citeste: (o) => (o?.da ? { da: true } : null),
});
