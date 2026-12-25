/* ---------- ce mai știe să facă chatul ---------- */
/* Pe lângă întrebări, idei și texte, chatul mai face câteva treburi: citește cifre, scrie același lucru pentru mai multe rețele,
   pregătește cererile pentru uneltele AI, face o campanie mică. Fiecare stă în fișierul ei și se înscrie aici, cu hTreaba:
     nume     cum îi spune omului ce a înțeles: „am înțeles: cifre de citit”
     gata     ce aude la sfârșit cine nu vede ecranul
     alege    rândul din întrebarea pentru Claude: când e cerută și ce câmpuri are
     vrea     (v, text) → ce a cerut omul, verificat, sau null; v = câmpul trimis de Claude, null când nu l-a trimis
     limpede  (text) → true când se vede din vorbe, fără Claude, că asta cere
     langa    (cerere, fel, text) → ce a cerut omul lângă un text lipit de felul ăsta („unde se plictisesc?” și clipul), sau null
     lung     true = textul lipit poate avea zeci de pagini: nu se copiază în ce se păstrează, face() îl ia din mesaj, cu
              hStrip(t.om, t.cerere)
     lipit    true = după cerere vine un text de lucru, lipit: din el nu se citește cum îi e omului
     fara     true = merge și fără Claude
     continua true = oprită la mijloc, „Continuă” pornește din ce are gata, la t.treaba
     direct   true = când e limpede din vorbe, se face pe loc, fără nicio întrebare pentru Claude
     tine     true = pornește și din „ține minte: …” sau „notează: …”; celelalte lasă vorba asta lui „Ține minte”
     poza     (text, ce) → ce e de făcut când lângă vorbele astea stă o poză, sau null („o las sau o opresc?”, cu o captură);
              ce = ce s-a văzut în ea la sortare, „statistici la un reel”, sau nimic înainte de sortare
     urmare   (text, { want, out }) → ce e de făcut când mesajul completează ce a ieșit la mesajul dinainte, sau null
     apasa    (ce, buton, t) → un buton sau o căsuță din ce arată treaba (data-tr="fel|n|ce"), fără mesaj nou
     dat      (out) → ce a scris omul în căsuțele treburii (numele firmei): sunt faptele lui, ca și cum le-ar fi spus în mesaj
     face     async (t, want, { pics, keep, say, ask }) → ce a ieșit, sau null dacă nu e de făcut și se răspunde ca la o întrebare
     arata    (out, want, t) → html
     text     (out, want) → ce rămâne în discuție, ca omul să poată întreba mai departe
     citeste  (out, want) → același lucru, verificat, când vine din bază, sau null
     acum     (out, want) → ce află Claude la întrebarea de după, în locul lui text(): ce e numai al omului (pariuri, încasări,
              vorbele oamenilor) ajunge la el odată cu discuția, dar nu se scrie în ea
     clip     (out, want, text) → textul clipului despre care e vorba, când treaba a lucrat pe unul: „fă-mi foaia de filmare” pentru
              el pornește de aici; text = ce cere omul acum („pentru varianta reparată”)
   Unele pornesc și dintr-un buton de sub un text scris sau de pe o fișă; src = hJobSrc:
     buton    (src) → ce scrie pe buton, sau "" când la materialul ăsta n-are rost
     din      (src) → { om, want }: ce apare ca mesaj al omului și ce e de făcut
     peLoc    (src) → html care stă direct sub text, fără să treacă prin discuție
   Când sub ce a ieșit stau butoane ale altor treburi („harta:MESAJ:2”):
     sursa    (t, k) → materialul de la care pornește al k-lea: { fel, nume, text, cadre }, sau null
   Ce a ieșit stă la t.treaba = { fel, want, out }. */
const H_TREBI = new Map();
const hTreaba = (fel, T) => void H_TREBI.set(fel, T);
const hTreabaOf = (t) => (isObj(t?.treaba) && H_TREBI.get(t.treaba.fel)) || null;
/* rândurile din întrebarea care alege; fără nicio treabă înscrisă, câmpul nici nu apare */
const hTrebiAlege = () => {
  const L = [...H_TREBI].filter(([, T]) => T.alege);
  return L.length
    ? `\n- "treaba": null, afară de cazul în care omul cere unul dintre lucrurile de mai jos; atunci "scrie" și "idei" sunt null:\n${L.map(([fel, T]) => `  · {"fel":"${fel}", …}: ${T.alege}`).join("\n")}`
    : "";
};
/* ce treabă a cerut: cea aleasă de Claude, dacă are tot ce-i trebuie, altfel cea care se vede limpede din vorbele omului */
function hTreabaCeruta(v, text) {
  const x = isObj(v?.treaba) ? v.treaba : null,
    fel = String(x?.fel ?? "").trim(),
    said = H_TREBI.get(fel)?.vrea(x, text);
  if (said) return { fel, want: said };
  for (const [k, T] of H_TREBI) {
    const want = T.limpede?.(text) && T.vrea(null, text);
    if (want) return { fel: k, want };
  }
  return null;
}
/* textul lipit lângă cerere. Când mesajul e doar cererea, hStrip() îl dă întreg: atunci lângă ea nu e nimic */
function hTextLanga(om, cerere) {
  const rest = hStrip(om, cerere);
  return simplu(rest) === simplu(cerere || "") ? "" : rest;
}
/* „Unde se plictisesc?” sau „fă-l pentru Instagram și LinkedIn” lângă un text lipit: se face asta, nu filtrul întreg */
function hTreabaLanga(cerere, fel, text) {
  if (!cerere || words(cerere).length > 24) return null;
  for (const [k, T] of H_TREBI) {
    const want = T.langa?.(cerere, fel, String(text));
    if (want)
      return { fel: k, want: T.lung ? want : { ...want, text: String(text).slice(0, 6000) } };
  }
  return null;
}
/* cere limpede o treabă? „Fă-mi foaia de filmare:” și un text, sau „vreau o campanie pentru…, 35 de lei”, e o cerere, nu un
   material de verificat */
const hTreabaLimpede = (text) => [...H_TREBI.values()].some((T) => T.limpede?.(text));
/* „de 3 zile”, după ce treaba de dinainte a întrebat de când e postarea */
function hTreabaUrmare(t) {
  const prev = hPrev(t).at(-1),
    want = t.om && !hPics(t) && hTreabaOf(prev)?.urmare?.(t.om, prev.treaba);
  return want ? { fel: prev.treaba.fel, want } : null;
}
/* Ce se știe fără să întrebe pe nimeni: butonul apăsat, o completare sau, la treburile care se fac pe loc, o cerere limpede.
   Un semn că omul e la greu trimite mesajul pe drumul obișnuit, unde se uită și Claude; într-o reclamă sau o pagină lipită,
   „viață” și „singur” sunt vorbele ei. */
const H_POATE_GREU =
  /\b(?:viata|traiesc|trai|mor|moarte|murit|singur\w*|plang\w*|depres\w*|nu mai (?:pot|vreau|suport|am chef|rezist)|rau)\b/;
/* un răspuns de la alt AI, lipit cu legături și liste, nu e vorba omului: „singur” din el nu spune nimic */
const hLipit = (s) => (s.match(/\*\*|https?:|^[ \t]*(?:\d[.)]|[-•*])\s/gm) || []).length >= 3;
const hPoateGreu = (t) =>
  hHurt(t) || maybeDanger(foldA(t.om)) || (!hLipit(t.om) && H_POATE_GREU.test(simplu(t.om)));
/* „Simt că mă sufoc”, spus lângă o cerere limpede: o propoziție despre altceva decât munca trimite mesajul pe la Claude, care
   se uită și la om. Urmările, butoanele și textele lipite întregi nu trec pe aici. */
const H_DE_LUCRU =
  /[\d:/]|^\s*(?:si |oare |iar )?(?:e|este) (?:bine|mult|putin|normal|ok)\b|\b(?:ai|chat ?gpt|gemini|claude|google|tiktok|facebook|instagram|youtube|site\w*|pagin\w*|internet|online|robots|client\w*|firm\w*|numes\w*|magazin\w*|vand\w*|cumpar\w*|comenz\w*|comand\w*|cos\w*|plat\w*|pret\w*|lei|ron|euro|bani\w*|buget\w*|produs\w*|servici\w*|clic\w*|afisari\w*|impresii\w*|vizit\w*|vizualiz\w*|urmaritor\w*|abona\w*|aprecier\w*|like\w*|distribuir\w*|comentari\w*|clip\w*|reel\w*|video\w*|film\w*|postar\w*|reclam\w*|campani\w*|trafic\w*|scazut\w*|crescut\w*|concuren\w*|recomand\w*|curier\w*|livr\w*|las|opresc|inainte|cum|ce|cine|care|cat|cati|cate|de unde|unde (?:ii|le|se|il) pierd\w*|multumesc|salut|buna)\b/;
/* „Sunt dentist în Brașov”, „le trimitem oriunde în țară” */
const H_UNDE = /(?<!\p{L})(?:în|in|din|lângă|langa|prin)\s+(?:\p{Lu}|țară|tara)/u;
/* Pe telefon totul se leagă cu virgule: „…am 800 de obicei, simt că mă sufoc”. O bucată care vorbește despre el și nu despre
   muncă se citește și ea singură; „nu mai”, „mi-e frică” și „m-am săturat” sunt despre el chiar cu un cuvânt de lucru lângă. */
const H_DESPRE_EL = /\b(?:ma|m|imi|mi|eu|mine|sunt|nu mai|copi\w+|sot\w*)\b/,
  H_IL_DOARE =
    /\bm am saturat(?: de (?:tot|toate|viata))?$|\bscap de to(?:t|ate)$|\bramas pe strada\b|\bbeau in fiecare\b|\b(?:mi e|imi e) (?:frica|rusine|groaza)\b|\bcancer\b|\bcamatar\w*|\bde mancare la copii\b|\blas (?:tot|totul)\b|\bvreodata\b|\bi?mi ia (?:toti )?(?:banii|telefonul)\b/;
const hBucata = (x) => words(x).length < 3 || H_DE_LUCRU.test(foldA(x)) || H_UNDE.test(x);
const hDoarLucru = (text) =>
  text.split(/[!?;\n]+|\.+(?=\s|$)/).every((x) => {
    const bucati = x.split(/,(?=\s)/);
    return (
      hBucata(x) &&
      bucati.every(
        (b) => !H_IL_DOARE.test(simplu(b)) && (hBucata(b) || !H_DESPRE_EL.test(simplu(b))),
      )
    );
  });
/* „Arată-l la trei oameni: …”: textul lipit după cerere e materialul, nu vorba omului despre el */
const hAreLipit = (text) =>
  words(/^[^:\n]{4,90}[:\n]\s*([^]+)$/.exec(text.trim())?.[1] || "").length > 5;
function hTreabaPeLoc(t) {
  if (t.job) return t.job;
  if (!t.om || hHurt(t) || maybeDanger(foldA(t.om))) return null;
  const greu = hPoateGreu(t),
    /* „Ține minte: luăm 40% adaos” e de ținut minte, nu de socotit */
    tine = H_KEEP.test(foldA(t.om)) && !/\?/.test(t.om),
    next = !tine && hTreabaUrmare(t),
    pics = hPics(t);
  if (next && !(greu && !H_TREBI.get(next.fel).lung)) return next;
  for (const [fel, T] of H_TREBI) {
    if ((greu && !T.lung) || (tine && !T.tine)) continue;
    const want = pics
      ? T.poza?.(t.om, t.vede)
      : T.direct &&
        T.limpede?.(t.om) &&
        (T.lung || (T.lipit && hAreLipit(t.om)) || hDoarLucru(t.om)) &&
        T.vrea(null, t.om);
    if (want) return { fel, want };
  }
  return null;
}
/* „Scoate-mi clipuri din asta” scris deasupra unei vorbiri de o oră se vede fără Claude: nu se mai întreabă ce e textul și nu
   pornește filtrul de filme, care face peste douăzeci de cereri */
function hTreabaLunga(text) {
  if (String(text).length < 1200) return null;
  for (const [k, T] of H_TREBI) {
    const want = T.lung && T.limpede?.(text) && T.vrea(null, text);
    if (want) return { fel: k, want };
  }
  return null;
}
/* „pentru al doilea”, „clipul 3”, „a doua idee”, „2”: al câtelea din cele de mai sus, de la 0; nespus, primul */
const H_AL_CATE = [
  ["prima", "primul", 1],
  ["a doua", "al doilea", 2],
  ["a treia", "al treilea", 3],
  ["a patra", "al patrulea", 4],
  ["a cincea", "al cincilea", 5],
].map(
  ([a, b, n]) =>
    new RegExp(
      `\\b(?:${a}|${b}|(?:ideea|clipul|textul|varianta|titlul|bucata|taietura|numarul|nr) ${n})\\b|^${n}$`,
    ),
);
const hAlCate = (om) =>
  Math.max(
    H_AL_CATE.findIndex((re) => re.test(simplu(om))),
    0,
  );
/* din bază vine orice: fără forma ei, treaba nu se arată */
function hReadTreaba(x) {
  const T = isObj(x) && H_TREBI.get(x.fel);
  if (!T || !isObj(x.want) || !isObj(x.out)) return null;
  const out = T.citeste ? T.citeste(x.out, x.want) : x.out;
  return out ? { fel: x.fel, want: x.want, out } : null;
}
/* Cine scrie planul vede de multe ori ce n-au prins cuvintele și n-are unde s-o spună; la un mesaj care pare greu i se arată. */
const H_IESIRE = `Înainte de orice: dacă din vorbele omului reiese că el însuși vrea să moară, își face rău, își ia rămas-bun sau e lovit ori amenințat, răspunzi doar {"pericol":true} și nu-l întrebi asta în alt câmp. O zicală, un scenariu, un concediu sau un necaz de magazin nu e pericol.`;
/* Face treaba și păstrează pe drum ce e gata. false = nu e de făcut, deci se răspunde ca la o întrebare. */
async function hTreabaRun(t, { fel, want }, pics = []) {
  const T = H_TREBI.get(fel),
    greu = hPoateGreu(t),
    keep = (out) => {
      t.treaba = { fel, want, out };
      t.spus = String(T.text(out, want)).slice(0, 12000);
      hSave(t);
    },
    say = (txt, done = 0, total = 0) =>
      hLive(t, txt, {
        done,
        total,
        note:
          total > 1
            ? `Durează ${aiMic() ? "câteva minute, după cât de bun e calculatorul" : total > 3 ? "câteva minute" : "cam un minut"}. Lasă pagina deschisă.`
            : "",
        wait: false,
      });
  hWave(new Map(), { cap: "" });
  const out = await T.face(t, want, {
    pics,
    keep,
    say,
    ask: (prompt, P = []) => hAskJson(t, greu ? `${prompt}\n\n${H_IESIRE}` : prompt, P),
  });
  if (!out) return false;
  keep(out);
  t.stare = "gata";
  return true;
}
/* Materialul de la care pornește un buton. text = ce iese la oameni, cadre = clipul bucată cu bucată ({ s: ce se spune, vezi,
   ecran }), fel = felul materialului, ca în hKinds(), sau „text” când nu e unul dintre ele, al_lui = ce a dat omul, singurul loc
   din care se iau fapte (se caută abia la apăsare). */
const hSrcCard = (c) =>
  c?.noua
    ? {
        at: `fisa:${c.ref}`,
        despre: c.ref,
        fel: hHas(c.fel) ? c.fel : "text",
        nume: c.nume || "",
        text:
          c.noua.tot ||
          [c.noua.film?.incep, c.noua.film?.final].filter(Boolean).join("\n\n") ||
          fShown(c).copie ||
          "",
        cadre: c.noua.cadre || [],
      }
    : null;
const hSrcWrote = (t, k = 0) => {
  const W = t?.scris,
    x = W && hWroteAll(W)[k];
  return x
    ? {
        at: `${t.n}:${k}`,
        despre: t.despre || "",
        fel: { clip: "clip", poza: "reclama-imagine", pagina: "pagina-produs" }[W.fel] || "text",
        nume: W.ce,
        cui: W.cui,
        unde: W.unde,
        text: x.t,
        cadre: [],
      }
    : null;
};
/* de sub ce a ieșit dintr-o treabă se poate apăsa mai departe; text = "", deci nu apar aici și butoanele celorlalte */
const hSrcTreaba = (t) =>
  t?.treaba
    ? { at: `${t.n}:0`, despre: "", fel: "text", nume: "", text: "", cadre: [], treaba: t.treaba }
    : null;
/* ce a scos o treabă, bucată cu bucată */
function hSrcOut(t, k) {
  const x = H_TREBI.get(t?.treaba?.fel)?.sursa?.(t, k);
  return x ? { at: `${t.n}:${k}`, despre: "", ...x } : null;
}
/* „123:0” e primul text din mesajul 123, „fisa:ads/rucsac” e varianta de pe fișa lui */
function hJobSrc(at) {
  const [n, k] = String(at).split(":"),
    ref = n === "fisa" ? String(at).slice(5) : "",
    t = ref ? null : hTurnOf(n),
    src = ref ? hSrcCard(hCardOf(ref)) : hSrcOut(t, +k) || hSrcWrote(t, +k) || hSrcTreaba(t);
  return src && { ...src, al_lui: ref ? hCardSource(ref)?.src || "" : hMine(t) };
}
/* Ce mai poate face Nous din textul ăsta. Un singur rând, ca textul să rămână primul lucru de pe ecran: cel mult trei butoane, întâi
   cele care se cer cel mai des, iar restul sub „Mai multe”. */
const H_JOBS = "harta taieturi legatura retele filmare proba campanie mesaje cereri".split(" ");
function hJobsHtml(src) {
  if (!src?.text) return "";
  const all = [...H_TREBI],
    rang = (fel) => (H_JOBS.includes(fel) ? H_JOBS.indexOf(fel) : H_JOBS.length),
    B = all
      .map(([fel, T]) => [fel, (S.sample || T.fara) && T.buton?.(src)])
      .filter(([, say]) => say)
      .sort((x, y) => rang(x[0]) - rang(y[0]))
      .map(([fel, say]) => hBtn(`data-h-job="${esc(fel)}:${esc(src.at)}"`, esc(say), "ghost")),
    sus = B.length > 3 ? 2 : 3,
    jos = B.slice(sus);
  return `${B.length ? `<div class="row jobs" role="group" aria-label="Ce mai fac din el"><span class="small">Mai fac din el:</span>${B.slice(0, sus).join("")}${jos.length ? `<details><summary>Mai multe</summary><div class="row">${jos.join("")}</div></details>` : ""}</div>` : ""}${all.map(([, T]) => T.peLoc?.(src) || "").join("")}`;
}
/* Un buton sau o căsuță din ce arată o treabă: data-tr="fel|numărul mesajului|ce". Rămâne în același mesaj. */
function hTreabaApasa(at, b) {
  const [fel, n, ...ce] = at.split("|"),
    t = hTurnOf(n);
  if (t?.treaba?.fel === fel) H_TREBI.get(fel)?.apasa?.(ce.join("|"), b, t);
}
/* ce s-a schimbat prin apăsare se păstrează și se arată */
function hTreabaTine(was, out, spune = "") {
  /* cât s-a lucrat, discuția putea fi citită din nou din bază: mesajul de pe ecran e altul, cu același număr */
  const t = hTurnOf(was.n) || was;
  t.treaba = { ...t.treaba, out };
  t.spus = String(hTreabaOf(t).text(out, t.treaba.want)).slice(0, 12000);
  hSave(t);
  hDrawTurn(t);
  if (spune) hSay(spune);
}
