/* ---------- pregătit de publicare ---------- */
/* Sub un text sau pe o fișă: omul bifează unde îl pune și ce e în el, iar pagina îi spune ce scrie, ce buton pornește și ce
   oprește. Fără AI: fiecare rând vine dintr-un lucru „la zi”, cu pagina și ziua în care a fost citit. */
const PUB_RETELE = [
  ["facebook", "Facebook"],
  ["instagram", "Instagram"],
  ["tiktok", "TikTok"],
  ["youtube", "YouTube"],
  ["linkedin", "LinkedIn"],
  ["pinterest", "Pinterest"],
];
/* [cheia, ce bifează omul, doar unde e sunet] */
const PUB_ESTE = [
  ["ai", "O imagine sau o scenă făcută cu AI, care pare adevărată"],
  ["om", "Un om făcut cu AI"],
  ["clona", "Vocea mea, clonată", true],
  ["voce", "O voce făcută cu AI, alta decât a mea", true],
  ["platit", "Am primit bani, produse sau comision pentru ea"],
  ["marfa", "Îmi arăt produsul sau firma"],
  ["muzica", "Are muzică", true],
  ["concurs", "E un concurs cu premiu"],
  ["reclama", "Dau bani ca să apară"],
];
const PUB_AI = ["ai", "om", "clona", "voce"];
/* { la: ce trebuie bifat, unde: rețelele ([] = oriunde), fa: ce faci, scrii: vorbele gata de copiat, zi: de unde știm } */
const PUB_REGULI = [
  {
    la: ["ai"],
    fa: "Scrie pe imagine sau pe clip, unde nu acoperă butoanele, cât ține cadrul acela:",
    scrii: "Imagine creată cu AI",
    zi: "eticheta-ai-unde-sta",
  },
  {
    la: ["om"],
    fa: "Scrie din primul cadru. „L-am încercat” îl spune doar un client adevărat:",
    scrii: "Personaj creat cu AI",
    zi: "eticheta-ai-film-sau-reclama",
  },
  {
    la: ["voce", "clona"],
    fa: "Scrie pe ecran de la început, iar la un material doar cu sunet spune-o:",
    scrii: "Această voce este generată cu AI",
    zi: "eticheta-ai-unde-sta",
  },
  {
    la: ["voce"],
    fa: "Dacă seamănă cu vocea unui om anume, îți trebuie acordul lui scris.",
    zi: "eticheta-ai-ce-cere-legea",
  },
  {
    la: ["platit"],
    fa: "Pune-l primul în text, iar în clip pe ecran, din prima secundă:",
    scrii: "Publicitate",
    zi: "creatorul-si-eticheta-publicitate",
  },
  {
    la: ["platit"],
    unde: PUB_RETELE.map(([k]) => k),
    fa: "Pornește și butonul de parteneriat plătit al rețelei.",
    zi: "dsa-butonul-comercial-si-tintirea",
    toate: true,
  },
  {
    la: PUB_AI,
    unde: ["instagram"],
    fa: "Pornește eticheta AI. Fără ea, Meta poate să n-o mai recomande celor care nu te urmăresc.",
    zi: "meta-eticheta-ai",
  },
  {
    la: PUB_AI,
    unde: ["facebook"],
    fa: "Pornește eticheta AI. Dacă postezi printr-un program, pune-o de mână îndată ce apare postarea.",
    zi: "eticheta-ai-din-programator",
  },
  {
    la: PUB_AI,
    unde: ["tiktok"],
    fa: "Bifează că e conținut făcut cu AI, înainte să postezi.",
    zi: "eticheta-ai-pe-fiecare-retea",
  },
  {
    la: ["ai", "om", "voce"],
    unde: ["youtube"],
    fa: "La întrebarea „AI use”, răspunde „Yes”.",
    zi: "youtube-eticheta-ai",
  },
  {
    la: ["clona"],
    fara: ["ai", "om", "voce"],
    unde: ["youtube"],
    fa: "La întrebarea „AI use” poți lăsa „No”: aici vocea ta clonată nu trebuie declarată.",
    zi: "youtube-eticheta-ai",
  },
  {
    la: PUB_AI,
    unde: ["linkedin"],
    fa: "Nu peste tot e un buton: scrie chiar în postare că imaginea sau vocea e făcută cu AI.",
    zi: "linkedin-eticheta-ai",
  },
  {
    la: ["ai"],
    unde: ["pinterest"],
    fa: "Lasă AI-ul la fundal: culoarea, mărimea și materialul produsului rămân cele adevărate.",
    zi: "pinterest-ai-care-minte-produsul",
  },
  {
    la: ["marfa"],
    unde: ["tiktok"],
    fa: "Pornește opțiunea de conținut promoțional: îți ține clipul în joc.",
    zi: "tiktok-reclama-nedeclarata",
  },
  {
    la: ["marfa"],
    unde: ["pinterest"],
    fa: "Spune în descriere că vinzi:",
    scrii: "Produsul meu, de vânzare",
    zi: "pinterest-spune-ca-vinzi",
  },
  {
    la: ["muzica"],
    unde: ["youtube"],
    fa: "La un clip de firmă, ia muzica din „YouTube Audio Library” sau pune una pentru care ai drept.",
    zi: "shorts-muzica-doar-personala",
  },
  {
    la: ["muzica"],
    unde: ["facebook", "instagram"],
    fa: "La un clip care vinde, ia piesa din „Sound Collection”, de la Meta. Cele la modă și muzica din CapCut nu sunt pentru asta.",
    zi: "muzica-pentru-firme-pe-meta",
    toate: true,
  },
  {
    la: ["muzica"],
    unde: ["tiktok"],
    fa: "La un clip care vinde, ia sunetul din biblioteca pentru firme („Commercial Music Library”), nu din piesele la modă.",
    zi: "muzica-pentru-firme-pe-tiktok",
  },
  {
    la: ["concurs"],
    unde: ["facebook", "instagram"],
    fa: "Nu cere distribuire sau etichetarea prietenilor: cere un răspuns și premiază-l pe cel mai bun. În regulament scrie că Meta nu organizează concursul.",
    zi: "concurs-pe-facebook-fara-distribuie",
    toate: true,
  },
  {
    la: ["concurs"],
    fa: "Dacă tragi câștigătorul la sorți, regulamentul se autentifică întâi la notar, iar la sfârșit spui cine a câștigat.",
    zi: "tombola-cu-regulament-la-notar",
  },
  {
    la: ["reclama"],
    unde: ["facebook", "instagram"],
    fa: "Înainte să pornești, deschide lista de îmbunătățiri automate și oprește ce atinge produsul, prețul sau promisiunea.",
    zi: "meta-schimba-singur-reclama",
    toate: true,
  },
  {
    la: ["reclama"],
    fa: "Verifică-ți din timp firma la platformă: un cont neverificat poate rămâne cu reclamele oprite.",
    zi: "verificarea-firmei-la-reclame",
  },
];
/* mesajele, paginile și reclamele din căutare nu se publică pe o rețea */
const PUB_NU =
  /\b(?:whats ?app|sms|e ?mail|mesaj|newsletter|grup(?:ul)? (?:de|cu)|afis|pliant|discurs|meniu|nume|slogan|invitati\w*)\b/;
const pubSunet = (fel) => ["clip", "film", "reclama-video"].includes(fel);
const pubMerge = (src) =>
  !["pagina-produs", "pagina-acasa", "reclama-google"].includes(src.fel) &&
  !PUB_NU.test(simplu(`${src.nume} ${src.unde || ""}`));
/* rândurile potrivite; cele care spun același lucru pentru mai multe rețele stau într-unul singur */
function pubLista(retele, este) {
  const name = new Map(PUB_RETELE);
  return PUB_REGULI.flatMap((r) => {
    if (!r.la.some((k) => este.includes(k)) || r.fara?.some((k) => este.includes(k))) return [];
    if (!r.unde) return [{ ...r, pe: "" }];
    const on = r.unde.filter((k) => retele.includes(k));
    return on.length
      ? [
          {
            ...r,
            pe: r.toate && on.length === retele.length ? "" : hJoin(on.map((k) => name.get(k))),
          },
        ]
      : [];
  });
}
const pubSursa = (id) => {
  const x = laziById.get(id);
  return x && /^https:\/\//.test(x.url || "")
    ? ` <a class="small" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">pagina, citită la ${esc(lzZi(x.citit))}</a>`
    : "";
};
/* ce a bifat omul la fiecare text; se uită la reîncărcare, ca orice listă de pe hol */
S.pub = new Map();
function pubStare(src) {
  if (!S.pub.has(src.at)) {
    const own = lzTeme(`${src.unde || ""} ${src.nume || ""}`);
    S.pub.set(src.at, {
      retele: PUB_RETELE.map(([k]) => k).filter((k) => own.includes(k)),
      este: /^reclama-/.test(src.fel) ? ["reclama"] : [],
      open: false,
    });
  }
  return S.pub.get(src.at);
}
function pubInHtml(at, fel) {
  const P = S.pub.get(at),
    chip = (what, k, label) =>
      `<button type="button" aria-pressed="${P[what].includes(k)}" data-pub="${esc(`${what}|${k}|${fel}|${at}`)}">${esc(label)}</button>`,
    L = P.retele.length ? pubLista(P.retele, P.este) : [],
    row = (r) =>
      `<li>${r.pe ? `<b>${esc(r.pe)}:</b> ` : ""}${esc(r.pe ? lowFirst(r.fa) : r.fa)}${r.scrii ? `<span class="lipsit"><q>${esc(r.scrii)}</q>${hBtn(`data-pub-copy="${esc(r.scrii)}"`, "Copiază", "ghost")}<span class="small" data-copy-msg role="status"></span></span>` : ""}${pubSursa(r.zi)}</li>`;
  return `<p class="k">Unde o pui?</p><div class="chips">${PUB_RETELE.map(([k, n]) => chip("retele", k, n)).join("")}</div>
<p class="k">Ce e în ea?</p><div class="chips">${PUB_ESTE.filter((x) => !x[2] || pubSunet(fel))
    .map(([k, n]) => chip("este", k, n))
    .join("")}</div>
<div role="status">${
    !P.retele.length
      ? '<p class="small">Alege măcar o rețea.</p>'
      : L.length
        ? `<ul class="pub">${L.map(row).join("")}</ul>`
        : "<p><b>Ești gata.</b> Din ce ai bifat, nu e nimic de pus în plus.</p>"
  }</div>`;
}
function pubHtml(src) {
  if (!pubMerge(src)) return "";
  const P = pubStare(src);
  return `<details class="card more1" data-pub-box="${esc(src.at)}"${P.open ? " open" : ""}><summary>Pregătit de publicare</summary><div class="pubin">${pubInHtml(src.at, src.fel)}</div></details>`;
}
function pubAlege(what, b) {
  const [list, k, fel, ...at] = what.split("|"),
    P = S.pub.get(at.join("|"));
  if (!P || !["retele", "este"].includes(list)) return;
  P[list] = P[list].includes(k) ? P[list].filter((x) => x !== k) : [...P[list], k];
  P.open = true;
  const box = b.closest(".pubin");
  hKeepFocus(() => (box.innerHTML = pubInHtml(at.join("|"), fel)));
}
hTreaba("publicare", { peLoc: pubHtml });
