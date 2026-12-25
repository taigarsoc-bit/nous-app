/* ---------- despre tine: ce știe Nous numai despre omul din fața lui ---------- */
/* Gustul, hotărârile și cifrele cuiva nu intră în creierul comun, pe care îl poate citi oricine. Stau în baza paginii, în partea
   care e numai a lui (data/users/<el>/), nici cine lucrează cu el nu le vede, și ajung doar în întrebările puse pentru el.
   Un rând = { t: ce știm, tema, unde: la ce fel de material folosește, mereu: true când ține la orice cerere, data }. */
S.eu = { cale: "", L: [], arata: null };
const EU_CATE = 200;
const euRow = (x) => {
  const t = isObj(x) ? hStr(x.t, 600).trim() : "";
  return t
    ? {
        t,
        tema: hStr(x.tema, 60),
        unde: (Array.isArray(x.unde) ? x.unde : [])
          .filter((u) => typeof u === "string")
          .slice(0, 12),
        ...(x.mereu === true ? { mereu: true } : {}),
        ...(typeof x.data === "string" ? { data: x.data.slice(0, 30) } : {}),
      }
    : null;
};
const euPune = (d) =>
  void (S.eu.L = (Array.isArray(d?.randuri) ? d.randuri : [])
    .map(euRow)
    .filter(Boolean)
    .slice(0, EU_CATE));
/* Cele care țin mereu la felul ăsta de material, apoi cele care vorbesc despre ce întreabă. „Clip” sau „postare” apar în
   aproape orice rând, deci nu aleg nimic. */
const EU_COMUN =
  /\b(?:clip|video|film|postar|reclam|text|poz[ae]\b|imagin|fa mi|scrie mi|vreau|ajuta)\w*/g;
function euFor(ask, unde = [], k = 8) {
  const on = (x) => x.unde.some((u) => unde.includes(u)),
    /* la o întrebare nu se știe încă pentru ce material e, deci țin mereu doar cele despre orice */
    all = S.eu.L.filter((x) => x.mereu && (!x.unde.length || on(x))).slice(0, k),
    rest = S.eu.L.filter((x) => !all.includes(x) && (!unde.length || !x.unde.length || on(x)));
  return [
    ...all,
    ...hMatch(
      simplu(ask).replace(EU_COMUN, " "),
      rest,
      (x) => [x.t, x.tema.replace(/[-:]/g, " ")],
      Math.max(3, k - all.length),
    ),
  ];
}
function euPrompt(ask, unde = [], k = 8) {
  const L = euFor(ask, unde, k);
  return L.length
    ? `DESPRE OMUL ĂSTA, spus sau hotărât de el. Ții cont în tăcere: hotărârea lui bate un sfat general, iar dacă un sfat de-al tău ar călca-o, îi spui într-o propoziție. Cifrele lui le pomenești doar când întreabă de ale lui și niciodată într-un text pe care îl citesc alții:\n${L.map((x) => `- ${hSafe(x.t)}`).join("\n")}\n`
    : "";
}
/* ---------- păstrarea ---------- */
async function euStart() {
  const id = await S.user?.id?.().catch(() => "");
  if (!id || !S.db) return;
  S.eu.cale = `data/users/${id}/despre-mine`;
  S.db.doc(S.eu.cale).onSnapshot(
    (s) => {
      euPune(s.exists ? s.data() : null);
      S.eu.arata?.();
    },
    () => {
      /* o bază mai veche nu are partea asta: pagina merge la fel, doar că nu ține minte nimic privat */
      S.eu.cale = "";
    },
  );
}
/* Se citește din nou înainte de scris: ce s-a pus de pe alt ecran nu se pierde. Două apăsări una după alta se scriu pe rând, iar o
   bază care tace nu ține butonul blocat (carPeRand). */
const euScrie = (change) =>
  carPeRand(async () => {
    if (!S.eu.cale) throw { message: "aici nu am unde să țin ceva numai pentru tine" };
    const ref = S.db.doc(S.eu.cale),
      now = await ref.get(),
      had = (now.exists && Array.isArray(now.data().randuri) ? now.data().randuri : [])
        .map(euRow)
        .filter(Boolean),
      randuri = change(had).slice(-EU_CATE);
    await ref.set({ randuri, data: new Date().toISOString() });
    euPune({ randuri });
    S.eu.arata?.();
  });
const euAdauga = (t, more = {}) =>
  euScrie((L) => [
    ...L.filter((x) => simplu(x.t) !== simplu(t)),
    euRow({ t, ...more, data: new Date().toISOString() }),
  ]);
const euScoate = (t) => euScrie((L) => L.filter((x) => x.t !== t));
/* „Despre tine”, la „Ce a învățat”: ce știe, cu ce poți scoate */
function euHtml() {
  const L = S.eu.L;
  if (!S.eu.cale) return "";
  return `<section class="lnbox"><h3>Despre tine${L.length ? ` <span class="small">(${L.length})</span>` : ""}</h3><p class="small">Le vezi numai tu. Nous ține cont de ele când îți răspunde și când scrie pentru tine.</p>${
    L.length
      ? `<ul>${[...L]
          .reverse()
          .map(
            (x) =>
              `<li class="ln"><div>${esc(x.t)}</div>${S.canEdit ? `<div class="row"><button type="button" class="ghost" data-eu="${esc(x.t)}">Nu mai e așa, scoate</button></div>` : ""}</li>`,
          )
          .join("")}</ul>`
      : "<p>Încă nimic. Spune-i lui Nous, acasă: „Ține minte: la noi nu cerem nimic la sfârșitul clipului”, apoi alege „Doar pentru mine”.</p>"
  }</section>`;
}
