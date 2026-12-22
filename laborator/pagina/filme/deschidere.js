/* ---------- deschiderea și finalul: trei variante, un om care alege orb, varianta finală ---------- */
/* Restul filmului se îmbunătățește pe bucăți, doar cu schimbări. Începutul și ultimele propoziții hotărăsc filmul, deci se scriu
   din nou, întregi, dar numai din ce e deja în el. Ce iese stă în analysis.open: deschiderea la vedere, finalul în „end”. */
const OPEN_F = [
  { max: 110, many: "deschideri", one: "deschidere", name: "deschiderea" },
  { max: 60, many: "finaluri", one: "final", name: "finalul" },
];

/* ---------- unde se termină deschiderea și unde începe finalul ---------- */
/* Într-un interviu se scriu din nou doar vorbele celui care pune întrebările; ale celorlalți sunt ale lor. În rest, doar ale
   povestitorului. */
const hostF = (F) => {
  if (!F.dialog) return null;
  const q = new Map();
  F.sents.forEach((s, i) => {
    if (F.by[i] && /\?/.test(s)) q.set(F.by[i], (q.get(F.by[i]) || 0) + 1);
  });
  const L = [...q].sort((a, b) => b[1] - a[1]);
  return L.length && L[0][1] > (L[1]?.[1] || 0) ? L[0][0] : undefined;
};
/* Se poate înlocui bucata a–b dintr-odată? Nu, dacă trece peste un titlu de capitol sau peste vorbele altcuiva, dacă rupe un citat
   sau dacă lasă în urmă o propoziție care anunța ceva. */
const wholeF = (F, a, b) => {
  const colon = (p) => /:["”“»'’)\]*_]*$/.test(F.sents[p - 1] || "");
  return (
    F.by.slice(a - 1, b).every((x) => x === hostF(F)) &&
    !F.parts.some((p) => p.h != null && p.from > a && p.from <= b) &&
    !F.quotes.some((q) => (q.from < a && q.to >= a) || (q.from <= b && q.to > b)) &&
    !colon(b) &&
    !(a > 1 && colon(a - 1))
  );
};
const wordsInF = (F, a, b) => F.wc.slice(a - 1, b).reduce((s, w) => s + w, 0);
/* până la primul titlu sau, dacă vine târziu, până la un paragraf încheiat, pe la un minut; null = nu e ce schimba */
function openSpanF(F, M) {
  if (F.total < 200) return null;
  const C = F.clock,
    ok = [];
  for (let b = 1; b < F.n && C.end(b) <= 90 && wordsInF(F, 1, b) <= F.total * 0.35; b++)
    if (wholeF(F, 1, b)) ok.push(b);
  /* fără titluri, capitolele împărțite de pagină nu spun nimic; cele din hartă, da */
  const p0 = F.parts.length > 1 && (!F.auto || M?.parts?.length) ? F.parts[0].to : 0,
    b =
      (ok.includes(p0) && p0) ||
      ok.findLast((p) => F.seg[p] !== F.seg[p - 1] && C.end(p) >= 30 && C.end(p) <= 80) ||
      ok.findLast((p) => C.end(p) <= 75);
  return b && wordsInF(F, 1, b) >= 15 ? { a: 1, b } : null;
}
/* capitolul de încheiere, dacă autorul are unul scurt; altfel ultimul paragraf */
const F_LAST = /final|inchei|concluzi|outro|epilog|la revedere/;
function endSpanF(F, from) {
  if (F.total < 200) return null;
  const C = F.clock,
    ok = [];
  for (
    let a = F.n;
    a > from + 1 && C.total - C.at(a) <= 60 && wordsInF(F, a, F.n) <= F.total * 0.25;
    a--
  )
    if (wholeF(F, a, F.n)) ok.push(a);
  const p = F.parts.at(-1),
    para = ok.filter((a) => F.seg[a - 1] !== F.seg[a - 2]),
    a =
      (p.h != null && F_LAST.test(foldR(p.name)) && ok.includes(p.from) && p.from) ||
      para.find((a) => wordsInF(F, a, F.n) >= 12) ||
      para.at(-1) ||
      ok.findLast((a) => wordsInF(F, a, F.n) <= 70);
  return a && wordsInF(F, a, F.n) >= 5 ? { a, b: F.n } : null;
}
/* o bucată din film, așa cum se aude */
const saidF = (F, a, b) =>
  F.sents
    .slice(Math.max(0, a - 1), b)
    .map((s, i) => s + (F.pause[Math.max(0, a - 1) + i] ? " …" : ""))
    .join(" ");

/* ---------- întrebările ---------- */
const openMapF = (ctx) => (isObj(ctx.A.map) ? ctx.A.map : null);
/* filmul, la fel în întrebarea cu variantele și în cea cu varianta finală */
const openFilmF = (ctx) => {
  const M = openMapF(ctx),
    bad = factBad(ctx.A);
  return `FILMUL: ${filmLine(ctx)}.${ctx.doc.keyword ? ` Cuvântul căutat, „${ctx.doc.keyword}”, se aude o dată în deschidere, dacă intră firesc.` : ""}
${M?.q?.t ? `ÎNTREBAREA CARE ȚINE FILMUL: ${M.q.t}\n` : ""}${M?.a?.t ? `RĂSPUNSUL, pe care îl știi doar tu (în deschidere nu-l dai și nu-l lași de ghicit): ${M.a.t}\n` : ""}${M?.miza?.t ? `CE-L PRIVEȘTE PE CEL CARE SE UITĂ: ${M.miza.t}\n` : ""}${bad.length ? `FAPTE LA CARE O SURSĂ SPUNE ALTCEVA (nu le folosești): ${bad.map((x) => `propoziția ${x.p}, „${x.ce}”`).join("; ")}\n` : ""}SCRIPTUL, cu propozițiile numerotate. De aici și doar de aici iei fapte, scene, nume și vorbe:
${filmBlock(ctx.F)}`;
};
/* ce se aude lângă locul în care intră textul nou; într-un interviu, și cine vorbește */
const nearF = (F, r, i) => {
  const [a, b] = i ? [Math.max(1, r.a - 4), r.a - 1] : [r.b + 1, Math.min(F.n, r.b + 2)];
  if (!F.dialog) return saidF(F, a, b);
  return F.sents
    .slice(a - 1, b)
    .map((s, k) => whoTag(F, a + k, !k) + s)
    .join(" ");
};
/* Într-un interviu, textul nou e spus de gazdă, iar celălalt răspunde: un „Bine v-am găsit” nu poate rămâne fără salut. */
const talkF = (F, r, i) => {
  const me = hostF(F),
    next = F.by[r.b];
  if (!me) return "";
  return i
    ? ` Vorbește ${me}, gazda: îi mulțumește omului în câteva cuvinte și abia apoi lasă ultima imagine.`
    : ` Vorbește ${me}, gazda: clipa încordată e o vorbă a invitatului, copiată exact între „ și ”, nu povestită de ${me}.${next && next !== me ? ` Imediat după tine răspunde ${next}, deci închizi cu un salut sau o întrebare de cel mult șase cuvinte, la care răspunsul lui să se potrivească.` : ""}`;
};
const OPEN_RED = `- Nimic din afara scriptului: nici vremea, nici un sunet, nici ce a simțit cineva, dacă nu scrie acolo. Cifrele, numele, datele și locurile, exact cum sunt; nu socotești tu ani sau sume.
- Vorbele oamenilor: cuvânt cu cuvânt, între „ și ”, spuse de același om.
- „poate”, „cam”, „vreo”, „mai bine”, „se povestește”, „spune X” rămân lângă faptul lor, în aceeași propoziție sau în următoarea. Ce e nedovedit în film rămâne nedovedit.
- O scenă adusă din mijloc spune de unde vine, o singură dată și scurt: luna, anul sau „peste treizeci de ani”, cât să nu pară că se întâmplă acum. Nu dai pe față ce se află abia la sfârșit.
- Nu promiți nimic ce filmul nu dă. Fără cereri de like și de abonare: primul și ultimul rând sunt ale filmului.`;
/* ce nu merge acum la bucata asta: regulile picate și sfaturile despre ea */
const openHelpF = (ctx, r, i) => {
  const A = ctx.A,
    here = (p) => p >= r.a && p <= r.b,
    ids = i ? ["y8", "y9", "y27"] : ["y1", "y2", "y11", "y12", "y17", "y20", "y21"],
    word = i ? /final|inchei|sfarsit/ : /deschi|incep|prim(?:ele|ul) (?:secund|minut|propozi)/;
  return (
    (A.rules || [])
      .filter((x) => isObj(x) && !x.ok && (ids.includes(x.id) || (x.at || []).some(here)))
      .map((x) => `${x.name}${x.detail ? `: ${x.detail}` : ""}`)
      .concat(
        (A.advice || [])
          .filter((x) => isObj(x) && (x.sentence ? here(x.sentence) : word.test(foldR(x.what))))
          .map((x) => x.what),
      )
      .map((x) => `- ${x}`)
      .join("\n") || "- nimic anume"
  );
};
const answerIn = (ctx, r) => {
  const p = openMapF(ctx)?.a?.p;
  return p >= r.a && p <= r.b;
};
/* când harta spune că răspunsul filmului e abia în final */
const answerNote = (ctx, r) =>
  answerIn(ctx, r)
    ? " Răspunsul la întrebarea filmului e abia aici. Dacă e un verdict de care omul are nevoie (merită sau nu, da sau nu, cine a fost), îl spui limpede, lângă cifra sau lucrul din film care îl dovedește; „depinde” singur nu-i spune nimic. Dacă e doar o vorbă generală („e greu, dar merită”), o lași deoparte."
    : "";
/* „parts” = ce se scrie: 0 deschiderea, 1 finalul */
function openVarsPrompt(ctx, T, parts) {
  const F = ctx.F,
    [O, E] = [0, 1].map((i) => (parts.includes(i) ? T.spans[i] : null)),
    M = openMapF(ctx),
    /* ce s-a pus în deschidere ca să conteze mai târziu; promisiunile și întrebările se pot spune și altfel */
    set = O
      ? (M?.fire || []).filter(
          (f) => f.pay && f.p <= O.b && !/promis|anunt|intrebare/.test(foldR(f.t)),
        )
      : [];
  return `Scrii ${O && E ? "deschiderea și finalul" : O ? "deschiderea" : "finalul"} unui film lung de YouTube. Un om care ${O ? "tocmai a apăsat pe film" : "a ajuns la capătul filmului"} va auzi ce scrii tu amestecat cu ce a scris autorul, fără să știe care e a cui, și va alege. Scrii ca să te aleagă pe tine, doar cu ce e în film.
${openFilmF(ctx)}

${O ? `DESCHIDEREA DE ACUM: propozițiile ${O.a}–${O.b}, ${wordsInF(F, O.a, O.b)} de cuvinte. O înlocuiești pe toată. După ea se aude: „${nearF(F, O, 0)}”${talkF(F, O, 0)} Omul a apăsat pentru titlu, deci primele două propoziții sunt deja despre ce i-a promis el. Ultima e clipa cea mai încordată; ce mai trebuie știut ca să se lege de ce urmează stă înaintea ei, în treacăt.${set.length ? ` Se folosesc mai târziu și trebuie auzite de aici, în treacăt: ${set.map((f) => f.t).join("; ")}.` : ""}\n` : ""}${E ? `FINALUL DE ACUM: propozițiile ${E.a}–${E.b}, ${wordsInF(F, E.a, E.b)} de cuvinte. Îl înlocuiești pe tot. Chiar înaintea lui se aude: „${nearF(F, E, 1)}” Citește întâi asta: dacă filmul s-a terminat deja acolo, nu-i strica ecoul.${talkF(F, E, 1)}${answerNote(ctx, E)}\n` : ""}
${LOVESTE_F}

${arsenalPrompt(["clip", "text"], ["opreste", "pricepe", "ramane"])}

LINIILE ROȘII
${OPEN_RED}
- Cine e, unde suntem și când se spun în treacăt, într-o jumătate de frază, doar cât să se înțeleagă ce urmează.

CE NU MERGE ACUM (repari prin felul în care scrii, în tăcere, nu adăugând câte o propoziție pentru fiecare; ce scoți înlocuiești cu ceva la fel de tare; dacă o reparație ar înmuia textul, n-o faci)
${[O && `La deschidere:\n${openHelpF(ctx, O, 0)}`, E && `La final:\n${openHelpF(ctx, E, 1)}`].filter(Boolean).join("\n")}
${
  O
    ? `
TREI DESCHIDERI, din locuri diferite ale minții, nu aceeași scenă spusă altfel. ${OPEN_F[0].max} cuvinte e plafonul, nu ținta: cu cât intră mai repede în film, cu atât mai bine.
1. o clipă din film, cea mai încordată, spusă la prezent, ca și cum ai sta lângă omul acela; dacă autorul începe deja așa, aici stă începutul lui, neschimbat, fără ce vine după și îl răcește;
2. viața celui care se uită: ce are și el, în casă, în drum sau în minte, din povestea asta;
3. lucrul care nu se potrivește: un obiect, o vorbă sau un gest din film la care zici „stai, cum adică?”.
`
    : ""
}${
    E
      ? `
TREI FINALURI, de la o propoziție la cel mult ${OPEN_F[1].max} de cuvinte, tot din locuri diferite: o vorbă exactă sau un lucru din film care se întoarce cu alt înțeles; ce vede sau face el mâine; întrebarea cu care adoarme. Apoi o pauză, scrisă „…”, ca să apuce să se așeze ce a auzit. După ea, un singur pas, scurt: alt film de-al autorului, dacă scriptul pomenește unul, spus ca începutul unei povești, nu ca un anunț; altfel, întrebarea lui pentru comentarii, dacă o avea. Dacă nu are nici una, nici alta, te oprești la imagine.
`
      : ""
  }
Răspunde DOAR cu JSON; în texte, vorbele oamenilor stau între „ și ”, niciodată între ghilimele drepte:
{"om":"cine e cel care se uită, ce vrea deja și ce l-ar face să iasă, cel mult 35 de cuvinte",${O ? `"deschideri":[{"ideea":"propoziția pe care omul ar spune-o altcuiva, cel mult 15 cuvinte","lovituri":["1–3 nume din arsenal"],"din":[34,35],"text":"..."}],"tare":"rândul cel mai tare din deschiderea autorului, copiat exact, sau null",` : ""}${E ? `"finaluri":[{"ideea":"...","lovituri":["..."],"din":[68],"text":"..."}],"tare_final":"la fel, din finalul autorului, sau null",` : ""}"scos":["ce ai scos din varianta autorului și cu ce ai înlocuit, cel mult 4 rânduri"]}
„din” = numerele propozițiilor din care vin faptele și vorbele.`;
}
/* cel care alege: unul care tocmai a apăsat, la deschidere; unul ajuns la capăt, la final */
function openOmulPrompt(ctx, T, i, L) {
  const { F, doc } = ctx,
    M = openMapF(ctx),
    r = T.spans[i],
    min = Math.max(1, Math.round(F.clock.total / 60));
  return omulPrompt({
    cine: `Ești cel descris aici: ${T.om || "cineva care se uită seara la filme lungi, dar iese repede dacă nu-l prinde nimic."}`,
    scena: i
      ? `Ai ajuns la capătul filmului „${doc.title}”.${M?.q?.t ? ` Te-ai uitat ca să afli: ${M.q.t}` : ""}${M?.a?.t && !answerIn(ctx, r) ? ` Ai aflat: ${M.a.t}` : ""} Ultimul lucru pe care l-ai auzit: „${nearF(F, r, 1)}” Acum vin ultimele cuvinte.`
      : `E seară, stai cu telefonul în mână. Ți-a apărut pe YouTube filmul „${doc.title}”, de ${min === 1 ? "un minut" : `${min} ${de(min)}minute`}, de pe un canal pe care nu-l urmărești, și tocmai ai apăsat. Degetul e încă pe ecran: dacă primele secunde nu te prind, ieși.`,
    vrea: i ? "te gândești la film și mâine" : "rămâi",
    ce: i ? "ultimele cuvinte ale filmului" : "primele secunde ale filmului, așa cum se aud",
    variante: L,
  });
}
function openFinalPrompt(ctx, T, parts) {
  const F = ctx.F,
    name = (i) => (i ? `varianta ${i}` : "varianta autorului"),
    both = parts.length > 1,
    piece = (i) => {
      const r = T.spans[i],
        V = T.vars[i],
        fix = V.map((v, k) => (v.fix ? `- la varianta ${k + 1}: ${v.fix}` : "")).filter(Boolean);
      return `${i ? "FINALUL" : "DESCHIDEREA"}
[varianta autorului, propozițiile ${r.a}–${r.b}] ${saidF(F, r.a, r.b)}${T.strong[i] ? `\nRândul lui cel mai tare: „${T.strong[i]}”` : ""}
${V.map((v, k) => `[varianta ${k + 1}: ${v.idea}] ${v.t}`).join("\n")}
${i ? "Chiar înaintea lui" : "După ea"} se aude: „${nearF(F, r, i)}”${talkF(F, r, i)}
CE A ZIS OMUL:
${omulSaid(T.o[i], name)}${fix.length ? `\nDE REPARAT:\n${fix.join("\n")}` : ""}`;
    },
    form = `"text":"...","ideea":"propoziția pe care omul ar spune-o altcuiva, cel mult 15 cuvinte","lovituri":["1–3 nume din arsenal"],"din":[34,35],"schimbat":["ce e altfel decât la autor, cel mult 4 rânduri scurte"]`;
  return `Duci la capăt ${parts.map((i) => OPEN_F[i].name).join(" și ")} unui film lung de YouTube. Un om care nu știa ce e a cui a ascultat variantele amestecate și a ales. Pleci de la ce a ales el, nu de la ce ți-ar plăcea ție.
${openFilmF(ctx)}

${parts.map(piece).join("\n\n")}

CUM FACI VARIANTA FINALĂ${both ? ", la fiecare din cele două" : ""}
- Pornești de la câștigătoare. Ce l-a oprit și ce l-a făcut să vrea din ea rămâne cuvânt cu cuvânt. Dacă l-a oprit un rând din alta, îl iei doar dacă vorbește despre același lucru: cine aude o singură dată se încurcă la o primă propoziție despre altceva.
- Rândul cel mai tare al autorului rămâne în text sau e bătut de ceva și mai tare.
- Ce merită furat intră doar dacă intră firesc, în locul a ceva mai slab și din aceeași scenă. Nu lipești două variante una de alta: a doua scenă, al treilea nume și al treilea an rămân afară.
- Locul moale îl ascuți: mai scurt, mai concret. Vorbele omului îți arată unde, nu sunt de copiat: vocea rămâne a autorului. Dacă nu poți decât să adaugi, îl tai. Deschiderea se termină în clipa cea mai încordată: ce vine după ea se taie sau, dacă trebuie știut, trece înaintea ei.
- Unde nu crede o vorbă umflată, pui în loc faptul din script pe care nu-l poate contrazice nimeni sau o scoți. Un amănunt adevărat, care se vede, rămâne, chiar dacă lui i s-a părut de film.
- Ce a întrebat și filmul nu spune merge la „lipsesc”, nu în text.
- Dacă iese mai lungă, mai prudentă sau ca o listă, întorci câștigătoarea neschimbată.
- Dacă a câștigat a autorului, rămâne ea, cu vorbele lui; repari doar ce l-a pierdut pe om.
- ${parts.map((i) => `${i ? "Finalul" : "Deschiderea"} are cel mult ${OPEN_F[i].max} ${de(OPEN_F[i].max)}cuvinte.`).join(" ")} Citește cu voce tare, ca unul care aude prima dată: unde te împiedici, nu știi cine face sau auzi o greșeală de limbă, repari.${parts.includes(1) ? `\n- Dacă scriptul pomenește alt film de-al autorului, ultima propoziție trimite la el, chiar dacă omului nu i-a plăcut: fără ea, cine a ajuns la capăt pleacă. O faci să-i placă: ca începutul unei povești, nu ca un anunț, iar înaintea ei lași o pauză, scrisă „…”, cât să se așeze ce a auzit.${answerNote(ctx, T.spans[1])}` : ""}

LINIILE ROȘII
${OPEN_RED}

${arsenalPrompt(["clip", "text"], ["opreste", "pricepe", "ramane"])}

Răspunde DOAR cu JSON; în texte, vorbele oamenilor stau între „ și ”, niciodată între ghilimele drepte:
{${parts.map((i) => `"${OPEN_F[i].one}":{${form}}`).join(",")},"lipsesc":["cel mult 3 fapte pe care autorul le-ar putea adăuga și ar face filmul și mai tare, câte 8 cuvinte"],"cap":[]}
${CAP_ASK}`;
}

/* ---------- ce s-a întors ---------- */
/* textul curat: fără eticheta celui care vorbește, fără steluțe; paragrafele rămân */
const proseF = (t) =>
  typeof t === "string"
    ? latinF(t)
        .replace(/\*\*|__/g, "")
        .replace(/^\s*(?:\[[^\]]{1,30}\]|(?:povestitorul|naratorul|voce)\s*:)\s*/i, "")
        .replace(/[^\S\n]+/g, " ")
        .replace(/ ?\n ?/g, "\n")
        .replace(/\n{2,}/g, "\n\n")
        .trim()
    : "";
const openVar = (x, F) => ({
  t: proseF(x.text),
  idea: cut(latinF(txtOf(x.ideea) || ""), 140),
  hits: hitsOf(x.lovituri),
  from: [
    ...new Set((Array.isArray(x.din) ? x.din : []).map(numIn).filter((p) => p >= 1 && p <= F.n)),
  ].slice(0, 20),
});
const shortRows = (v, k, n) =>
  (Array.isArray(v) ? v : [])
    .map((x) => cut(txtOf(x) || "", n))
    .filter(Boolean)
    .slice(0, k);
/* textul se sprijină pe faptul ăsta: aceeași cifră și cam aceleași vorbe */
const usesFactF = (t, x) =>
  numVals(x.ce).some((v) => numVals(t).includes(v)) && overlapF(x.ce, t) >= 0.4;
/* răspunsul dat din primele secunde: vorbele lui care nu sunt și în întrebare sau în titlu */
const tellsF = (ctx, t) => {
  const M = openMapF(ctx),
    known = rootsOf(`${M?.q?.t || ""} ${ctx.doc.title || ""}`),
    key = [...rootsOf(M?.a?.t || "")].filter((k) => !known.has(k)),
    said = rootsOf(t);
  return key.length >= 4 && key.filter((k) => said.has(k)).length / key.length >= 0.6;
};
/* de ce nu poate intra textul ăsta în film; null = poate */
function badOpenF(ctx, r, i, t) {
  const F = ctx.F,
    bad = (ctx.openGuard ||= editGuard(F, openMapF(ctx)))({ op: "scrie", a: r.a, b: r.b, t });
  if (bad) return bad;
  if (factBad(ctx.A).some((x) => usesFactF(t, x)))
    return "folosea un fapt la care o sursă spune altceva";
  if (!i && tellsF(ctx, t)) return "dădea răspunsul din primele secunde";
  return null;
}
/* regulile numărate din text care treceau și pe care textul ăsta le strică, spuse cu vorbe */
function brokeF(ctx, r, t) {
  const { doc, F } = ctx,
    o = { title: doc.title, keyword: doc.keyword },
    was = (ctx.openBase ||= new Set(
      checkFilm(doc.raw, o)
        .res.filter((x) => x.ok)
        .map((x) => x.id),
    ));
  return checkFilm(spliceFilm(F, [{ op: "schimba", a: r.a, b: r.b, t }]), o)
    .res.filter((x) => !x.ok && was.has(x.id))
    .map((x) => `${x.name}: ${x.detail}`)
    .join("; ");
}
const sameTextF = (a, b) => flatR(a) === flatR(b);
/* ce a zis omul, cu numele variantelor în loc de litere */
const filmPick = (o, V) => {
  const from = (at) => (at ? V[at - 1]?.idea || `varianta ${at}` : "a ta");
  return {
    win: o.win ? "nou" : "autor",
    how: o.how,
    stop: o.stop,
    ...(o.want
      ? { want: o.want.t, ...(o.want.at === o.win ? {} : { wantFrom: from(o.want.at) }) }
      : {}),
    steal: o.steal.map((x) => ({ from: from(x.at), t: x.t })),
    soft: o.soft,
    say: o.say,
    doubt: o.doubt.map((x) => ({ from: from(x.at), t: x.t })),
    n: V.length + 1,
  };
};
/* Din ce a venit până acum se face ce se salvează. Fără alegere, prima variantă curată e cea principală; fără varianta finală,
   câștigătoarea; dacă a câștigat autorul, textul lui. */
function openPartF(ctx, T, i) {
  const r = T.spans[i],
    V = T.vars[i],
    o = T.o[i],
    f = T.fin[i];
  if (!r || !V.length) return null;
  const old = saidF(ctx.F, r.a, r.b),
    bare = ({ t, idea, hits, from }) => ({ t, idea, hits, from }),
    win = o ? V[o.win - 1] || null : V[0],
    top = f || win;
  return {
    a: r.a,
    b: r.b,
    old,
    main:
      top && !sameTextF(top.t, old)
        ? bare(top)
        : { t: old, idea: top?.idea || "", hits: [], from: [], same: 1 },
    alts: V.filter((v) => v !== win).map(bare),
    ...(win && f && !sameTextF(f.t, win.t) ? { won: bare(win) } : {}),
    ...(T.strong[i] ? { strong: T.strong[i] } : {}),
    ...(o ? { omul: filmPick(o, V) } : {}),
    changed: f?.changed?.length ? f.changed : top && !i ? T.gone : [],
  };
}
function putOpenF(ctx, T) {
  const [O, E] = [0, 1].map((i) => openPartF(ctx, T, i)),
    lack = openNeedF(T);
  if (!O && !E) return;
  ctx.A.open = {
    ...(O || {}),
    ...(E ? { end: E } : {}),
    om: T.om,
    miss: T.miss,
    cap: T.cap,
    refused: T.no.slice(0, 8),
    ...(lack.length ? { lack, todo: T } : {}),
    at: new Date().toISOString(),
  };
}
/* ce mai lipsește, spus cu vorbe: „alegerea la deschidere și la final” */
const openNeedF = (T) => {
  const say = (f, what) => {
    const L = [0, 1].filter((i) => T.spans[i] && f(i)).map((i) => `la ${OPEN_F[i].one}`);
    return L.length ? `${what} ${L.join(" și ")}` : "";
  };
  return [
    say((i) => !T.vars[i].length, "variantele"),
    say((i) => T.vars[i].length && !T.o[i], "alegerea"),
    say((i) => T.o[i] && !T.fin[i], "varianta finală"),
  ].filter(Boolean);
};

/* ---------- pasul ---------- */
/* Trei cereri una după alta: variantele, omul (două deodată, pentru deschidere și pentru final), varianta finală. Fiecare cere
   doar ce lipsește, deci o reluare continuă de unde s-a oprit. */
async function stepOpenF(ctx) {
  const { A, F } = ctx;
  if (!S.sample) {
    ctx.st("open", "skip", "Claude nu e disponibil aici");
    return;
  }
  const mine =
      gotF(A, "open") && isObj(A.open.todo) ? JSON.parse(JSON.stringify(A.open.todo)) : null,
    O = openSpanF(F, openMapF(ctx)),
    spans = mine?.spans || [O, endSpanF(F, O?.b || 0)];
  if (!spans[0] && !spans[1]) {
    if (!gotF(A, "open")) delete A.open;
    ctx.st(
      "open",
      "skip",
      F.total < 200
        ? "filmul e prea scurt ca să aibă o deschidere și un final de sine stătătoare"
        : "începe și se termină cu vorbele altcuiva, iar pe acelea nu le rescriu",
    );
    updF(ctx, "open");
    return;
  }
  if (rlStop(ctx, "open")) return;
  const T = mine || {
      spans,
      om: "",
      strong: ["", ""],
      gone: [],
      vars: [[], []],
      o: [null, null],
      fin: [null, null],
      miss: [],
      cap: [],
      no: [],
    },
    need = (f) => (ctx.rl ? [] : [0, 1].filter((i) => T.spans[i] && f(i)));
  let why = "";
  const fail = (err) => {
    why = errMsg(err);
    rlMark(ctx, err);
  };
  const names = (L) => L.map((i) => OPEN_F[i].name).join(" și ");
  let ask = need((i) => !T.vars[i].length);
  if (ask.length) {
    ctx.st("open", "run", `Claude scrie trei variante pentru ${names(ask)}…`);
    try {
      const r = await askJSON(openVarsPrompt(ctx, T, ask), {
        modelTier: "default",
        onText: ({ text }) =>
          setLive(ctx, "open", `Claude scrie variantele… (${text.length} caractere)`),
      });
      if (!isObj(r)) throw { message: "răspuns gol" };
      T.om = cut(txtOf(r.om) || T.om, 320);
      T.gone = shortRows(r.scos, 4, 200);
      for (const i of ask) {
        const span = T.spans[i],
          old = saidF(F, span.a, span.b),
          strong = txtOf(i ? r.tare_final : r.tare);
        if (strong && flatR(old).includes(flatR(strong))) T.strong[i] = cut(strong, 300);
        for (const v of (Array.isArray(r[OPEN_F[i].many]) ? r[OPEN_F[i].many] : [])
          .filter(isObj)
          .slice(0, 3)
          .map((x) => openVar(x, F))) {
          if (!v.t || sameTextF(v.t, old) || T.vars[i].some((x) => sameTextF(x.t, v.t))) continue;
          const bad = badOpenF(ctx, span, i, v.t);
          if (bad) {
            T.no.push({ i, t: cut(v.t, 900), r: bad });
            continue;
          }
          const long =
              words(v.t).length > OPEN_F[i].max * 1.1
                ? `are ${words(v.t).length} de cuvinte, adică prea multe`
                : "",
            fix = [long, brokeF(ctx, span, v.t)].filter(Boolean).join("; ");
          T.vars[i].push(fix ? { ...v, fix } : v);
        }
        if (!T.vars[i].length)
          why = T.no.some((x) => x.i === i)
            ? `fiecare variantă pentru ${OPEN_F[i].name} ${T.no.findLast((x) => x.i === i).r}`
            : r.__cut
              ? CUT_F
              : `n-a venit nicio variantă pentru ${OPEN_F[i].name}`;
      }
    } catch (err) {
      fail(err);
    }
    putOpenF(ctx, T);
    updF(ctx, "open");
  }
  ask = need((i) => T.vars[i].length && !T.o[i]);
  if (ask.length) {
    ctx.st("open", "run", `Un om închipuit alege ${names(ask)}, fără să știe care e a ta…`);
    await Promise.all(
      ask.map(async (i) => {
        const L = amesteca([
          saidF(F, T.spans[i].a, T.spans[i].b),
          ...T.vars[i].map((v) => v.t),
        ]).map(({ lit, at, x }) => ({ lit, at, t: x }));
        try {
          const o = readOmul(
            await askJSON(openOmulPrompt(ctx, T, i, L), { modelTier: "default" }),
            L,
          );
          if (!o) throw { message: "alegerea nu s-a putut citi" };
          T.o[i] = o;
        } catch (err) {
          fail(err);
        }
      }),
    );
    putOpenF(ctx, T);
    updF(ctx, "open");
  }
  ask = need((i) => T.o[i] && !T.fin[i]);
  if (ask.length) {
    ctx.st("open", "run", `Claude duce la capăt ${names(ask)}, după ce a ales omul…`);
    try {
      const r = await askJSON(openFinalPrompt(ctx, T, ask), {
        modelTier: "default",
        onText: ({ text }) =>
          setLive(ctx, "open", `Claude scrie varianta finală… (${text.length} caractere)`),
      });
      let own = 0;
      for (const i of ask) {
        const span = T.spans[i],
          old = saidF(F, span.a, span.b),
          win = T.vars[i][T.o[i].win - 1] || { t: old, idea: "", hits: [], from: [] },
          x = isObj(r?.[OPEN_F[i].one]) ? openVar(r[OPEN_F[i].one], F) : { t: "" };
        if (!x.t) {
          why = r?.__cut ? CUT_F : "varianta finală n-a venit întreagă";
          continue;
        }
        const n = words(x.t).length,
          bad =
            (!sameTextF(x.t, win.t) && badOpenF(ctx, span, i, x.t)) ||
            (n > OPEN_F[i].max * 1.1 && n > words(win.t).length && "ieșise prea lungă") ||
            (!win.fix && brokeF(ctx, span, x.t) && "strica o regulă care trecea");
        if (bad) T.no.push({ i, t: cut(x.t, 900), r: bad });
        else own++;
        T.fin[i] = bad
          ? { ...win }
          : { ...x, changed: shortRows(r[OPEN_F[i].one].schimbat, 4, 200) };
      }
      if (own) {
        T.miss = shortRows(r.lipsesc, 3, 120);
        T.cap = readCap(r.cap);
      }
    } catch (err) {
      fail(err);
    }
  }
  putOpenF(ctx, T);
  const lack = openNeedF(T),
    won = [0, 1]
      .filter((i) => T.o[i])
      .map((i) =>
        T.o[i].win
          ? `${OPEN_F[i].name}: a câștigat una nouă (${T.o[i].how})`
          : `${OPEN_F[i].name}: a câștigat varianta ta`,
      );
  ctx.st(
    "open",
    lack.length ? "err" : "ok",
    lack.length
      ? `${[...won, `lipsește ${lack.join(", ")}`].join("; ")}: ${why || limF(ctx)}, o poți relua`
      : won.join("; "),
  );
  updF(ctx, "open");
}

/* ---------- în textul nou ---------- */
const openPartsF = (A) =>
  [A?.open, A?.open?.end].filter(
    (p) => isObj(p) && isObj(p.main) && typeof p.main.t === "string" && p.a >= 1 && p.b >= p.a,
  );
/* deschiderea și finalul alese, ca schimbări: intră în textul nou înaintea celorlalte */
const openEditsF = (doc) =>
  openPartsF(doc.analysis)
    .filter((p) => !p.main.same)
    .map((p) => ({
      op: "schimba",
      a: p.a,
      b: p.b,
      t: p.main.t,
      w: p.a === 1 ? "deschiderea aleasă" : "finalul ales",
      from: p.main.from,
      open: 1,
      ...(p.main.k ? { k: 1 } : {}),
      ...(p.main.q ? { q: p.main.q } : {}),
      ...(gotF(doc.analysis, "open") ? {} : { o: 1 }),
    }));
/* o schimbare din restul filmului care ar cădea în deschiderea sau în finalul deja alese */
const inOpenF = (p, e) =>
  e.op === "adauga" ? e.a >= p.a - (p.a === 1 ? 1 : 0) && e.a <= p.b : e.a <= p.b && e.b >= p.a;
/* bucățile care se îmbunătățesc: filmul, fără ce e deja ales */
const restF = (doc) => {
  const F = fx(doc),
    P = openPartsF(doc.analysis),
    lo = P.find((p) => p.a === 1)?.b || 0,
    hi = P.find((p) => p.a > 1)?.a || F.n + 1;
  return chunksF(F)
    .map((c) => ({ ...c, from: Math.max(c.from, lo + 1), to: Math.min(c.to, hi - 1) }))
    .filter((c) => c.from <= c.to);
};
/* ce trebuie să știe cel care îmbunătățește o bucată despre deschiderea și finalul alese */
const openNoteF = (ctx, c) => {
  const F = ctx.F;
  return openPartsF(ctx.A)
    .map((p) => {
      const near = p.a === 1 ? c.from === p.b + 1 : c.to === p.a - 1,
        uses = (p.main.from || []).filter((x) => x >= c.from && x <= c.to);
      if (!near && !uses.length) return "";
      return `${p.a === 1 ? "DESCHIDEREA FILMULUI e deja aleasă" : "FINALUL FILMULUI e deja ales"}${near ? (p.a === 1 ? " și se aude chiar înaintea bucății ăsteia" : " și se aude chiar după bucata asta") : ""}: „${p.main.t.replace(/\s+/g, " ")}” ${p.a === 1 ? "N-o atinge și n-o spune a doua oară." : "Nu-l atinge și nu-i lua înainte."}${near && p.a > 1 ? " Ultima propoziție de aici rămâne cum e, dacă e deja puternică." : ""}${uses.length ? ` Folosește propozițiile ${uses.join(", ")} de aici: ele rămân la locul lor, fiindcă aici se aude scena întreagă.` : ""}\n`;
    })
    .join("");
};
/* Textele pe care le citește al doilea Claude: varianta aleasă, celelalte și câștigătoarea dinaintea ultimei mâini. „own” = unde se scrie verdictul. */
const openChecksF = (A) =>
  gotF(A, "open")
    ? openPartsF(A).flatMap((p) =>
        [p.main, p.won, ...(Array.isArray(p.alts) ? p.alts : [])]
          .filter((v) => isObj(v) && !v.same && !v.k && typeof v.t === "string")
          .map((v) => ({ op: "schimba", a: p.a, b: p.b, t: v.t, from: v.from, open: 1, own: v })),
      )
    : [];
/* Dacă varianta aleasă schimba un fapt, îi ia locul cea de dinaintea ultimei mâini, apoi altă variantă curată. Textul autorului
   rămâne când nu mai e niciuna sau când el câștigase. */
function settleOpenF(A) {
  for (const p of openPartsF(A)) {
    p.alts = (Array.isArray(p.alts) ? p.alts : []).filter((v) => isObj(v) && !v.no);
    if (!p.main.no) continue;
    const next =
      p.omul?.win === "autor" ? null : p.alts.find((v) => v.k) || p.alts.find((v) => !v.same);
    p.fell = p.main.no;
    p.back = p.won && !p.won.no ? "castig" : next ? "alta" : "autor";
    p.main = { castig: p.won, alta: next }[p.back] || {
      t: p.old,
      idea: "",
      hits: [],
      from: [],
      same: 1,
    };
    p.alts = p.alts.filter((v) => v !== p.main);
    delete p.won;
    /* ce s-a schimbat și ce se întâmplă în capul omului erau despre textul care a căzut */
    if (p.back !== "castig") {
      p.changed = [];
      A.open.cap = [];
    }
  }
}
