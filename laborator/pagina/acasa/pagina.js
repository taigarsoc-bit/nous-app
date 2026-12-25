/* ---------- acasă: căsuța, butoanele și legăturile cu restul paginii ---------- */
const hIn = { imgs: [], video: null };
/* de la câte secunde în sus un video e film, nu clip */
const H_LONG = 240;
/* prima vizită: `out` spune ce primești; `fara`, ce primești fără Claude */
const H_TRY = [
  {
    ce: "Pune o reclamă",
    t: "Rucsac premium de oraș, acum la −40%! Doar azi. Cel mai bun de pe piață. Comandă de pe site.",
    out: "Primești varianta mai puternică, gata de copiat, și vezi ce face creierul cu amândouă.",
    fara: "Vezi ce trece și ce nu, numărat din text.",
  },
  {
    ce: "Pune textul unui clip",
    t: "Salut, azi vă arăt de ce cade frunza toamna. Pomul se pregătește de iarnă. Taie legătura cu frunza, ca să-și păstreze apa. Tu ai văzut vreodată locul acela?",
    out: "Primești clipul cadru cu cadru, cu primele secunde refăcute.",
    fara: "Vezi ce reguli numărate din text nu trec.",
  },
  {
    ce: "Întreabă ceva",
    t: "De ce lasă oamenii coșul plin și pleacă?",
    out: "Primești răspunsul pe scurt, cu legea din spate și ce ai de făcut.",
    fara: "Primești legile care vorbesc despre asta, cu studiile lor.",
  },
];
const hNote = (t) => {
  $("#hNote").textContent = t || "";
};
/* butonul e portocaliu doar când are ce trimite; căsuța crește cu textul */
function hFit() {
  const e = $("#hText");
  e.style.height = "auto";
  e.style.height = `${Math.min(e.scrollHeight + 2, Math.round(innerHeight * 0.42))}px`;
  $("#hSend").classList.toggle("idle", !(e.value.trim() || hIn.imgs.length || hIn.video));
}
const hCalm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const hToTop = () => {
  if (scrollY > 0) scrollTo({ top: 0, behavior: hCalm() ? "auto" : "smooth" });
};

/* ---------- poze și video ---------- */
function hThumbs() {
  const out = (what, name) => hBtn(`data-h-out="${what}" aria-label="Scoate ${name}"`, "Scoate");
  $("#hThumbs").innerHTML =
    hIn.imgs
      .map(
        (x, i) =>
          `<figure><img src="${esc(x.url)}" alt="Poza ${i + 1}">${out(i, `poza ${i + 1}`)}</figure>`,
      )
      .join("") +
    (hIn.video
      ? `<figure><video src="${esc(hIn.video.url)}#t=0.5" muted playsinline preload="metadata" aria-label="Videoul pus de tine"></video>${out("video", "videoul")}</figure>`
      : "");
  hFit();
}
/* ce scrie în căsuța goală: pe telefon, după primul mesaj, un singur rând, ca să încapă și răspunsul */
const hHint = () =>
  hBlind || FARA()
    ? "Întreabă ceva sau pune un text."
    : H.talk?.mesaje.length && hPhone()
      ? "Pune altceva sau întreabă…"
      : "Pune aici orice: un text, o poză, un link, un clip, o ofertă, o idee. Întreabă ceva sau cere-mi un text.";
/* cât ține videoul; bad = browserul nu-l poate deschide */
const hVideo = (file) =>
  new Promise((done) => {
    const url = URL.createObjectURL(file),
      v = document.createElement("video"),
      end = (dur) => {
        clearTimeout(late);
        v.onloadedmetadata = v.onerror = null;
        v.removeAttribute("src");
        done({ file, url, name: file.name || "video", long: dur >= H_LONG, bad: dur < 0 });
      },
      late = setTimeout(() => end(0), 6000);
    v.preload = "metadata";
    v.onloadedmetadata = () => end(isFinite(v.duration) ? v.duration : 0);
    v.onerror = () => end(-1);
    v.src = url;
  });
/* pozele le judecă doar Claude; cât timp nu se știe dacă e aici, căsuța le primește */
let hBlind = false;
async function hTake(files) {
  if (hBlind || FARA()) return hNote("Pozele și videoul le judecă Claude: merg pe claude.ai.");
  const no = new Set();
  for (const f of files) {
    if (/^video\//.test(f.type)) {
      if (hIn.video) URL.revokeObjectURL(hIn.video.url);
      hNote("Se deschide videoul…");
      hIn.video = await hVideo(f);
      if (hIn.video.bad)
        no.add(
          "Videoul ăsta nu se poate deschide aici: îl poți trimite, dar judec doar ce scrii lângă el. De pe iPhone, salvează-l întâi ca MP4.",
        );
      continue;
    }
    const ok =
      /^image\/(?:jpeg|png|webp)$/.test(f.type) &&
      (await createImageBitmap(f).then(
        (bm) => (bm.close?.(), true),
        () => false,
      ));
    if (!ok)
      no.add(
        `${f.name ? `„${cut(f.name, 40)}”` : "Poza"} nu se poate citi: pune un JPG, PNG sau WebP.`,
      );
    else if (hIn.imgs.length >= R_PICS) no.add(`Încap cel mult ${R_PICS} poze.`);
    else hIn.imgs.push({ blob: f, url: URL.createObjectURL(f) });
  }
  hThumbs();
  hNote([...no].join(" "));
}
/* Ce a pus omul se întoarce în căsuță când mai lipsește ceva. Ce a scris între timp nu se pierde. */
function hGiveBack(t) {
  const had = H.files.get(t.n),
    box = $("#hText");
  if (!box.value.trim()) box.value = t.om;
  if (had?.video && !hIn.video)
    hIn.video = { ...had.video, url: URL.createObjectURL(had.video.file) };
  if (had?.imgs?.length && !hIn.imgs.length)
    hIn.imgs = had.imgs.map((x) => ({ blob: x.blob, url: URL.createObjectURL(x.blob) }));
  hThumbs();
}

/* ---------- trimiterea ---------- */
function hGo() {
  const box = $("#hText"),
    text = box.value.trim(),
    { imgs, video } = hIn;
  if (!text && !imgs.length && !video) {
    hNote("Pune întâi ceva: un text, o poză sau o întrebare.");
    return box.focus();
  }
  if (text.length > 200000)
    return hNote("Textul e prea lung pentru o singură dată. Împarte-l în două.");
  Object.assign(hIn, { imgs: [], video: null });
  box.value = "";
  hNote("");
  hThumbs();
  /* pe telefon, tastatura ar acoperi răspunsul */
  if (matchMedia("(pointer: coarse)").matches) box.blur();
  hToTop();
  /* dacă se strică ceva chiar la trimitere, ce a scris omul nu se pierde */
  hSend(text, { imgs, video }).catch((err) => {
    console.error(err);
    if (!box.value.trim()) box.value = text;
    if (!hIn.imgs.length && !hIn.video) Object.assign(hIn, { imgs, video });
    hThumbs();
    hNote("Nu s-a trimis. Textul e tot aici: mai apasă o dată pe „Trimite”.");
  });
}
/* Enter trimite o întrebare, ca în orice chat. La un text de verificat face rând nou: altfel primul rând ar porni singur o
   analiză întreagă. Ctrl și Enter trimit orice. */
function hKey(e) {
  if (e.key !== "Enter" || e.isComposing || e.shiftKey) return;
  /* după „fă-l mai tare:” vine textul, pe rândul următor */
  const ask =
    matchMedia("(pointer: fine)").matches &&
    !hIn.video &&
    !/:\s*$/.test(e.target.value) &&
    hSigns(e.target.value, { pics: hIn.imgs.length, card: true })?.fel === "intrebare";
  if (e.ctrlKey || e.metaKey || ask) {
    e.preventDefault();
    hGo();
  }
}

/* ---------- butoanele: fiecare poartă numele faptei lui, data-h-…, cu ce îi trebuie ---------- */
/* o variantă scrisă în chat: numărul mesajului și a câta variantă din el; b = butonul, care poate fi la „Ce aveai înainte” */
function hVariant(at, b) {
  const [n, i] = at.split(":");
  let t = hTurnOf(n);
  for (let e = b; (e = e.parentElement.closest("[data-h-was]"));) t = t?.inainte;
  return { t, v: t && hParts(t.spus).parts.filter((x) => x.v)[+i]?.v };
}
/* Butonul rămâne același, deci cine nu vede ecranul află aici ce s-a ales de răspunsul lui (poate n-a fost primit sau salvat),
   apoi ce îl întreabă acum. */
const hNextAsk = (ref) =>
  hSay(
    [
      fSpus.get(ref),
      fNesalvat.get(ref) && hUp(hDot(fNesalvat.get(ref))),
      hCardOf(ref)?.intreb?.q || "Gata, nu mai am nimic de întrebat.",
    ]
      .filter(Boolean)
      .join(" "),
  );
/* un exemplu sau o cerere din listă, în căsuță; nu șterge ce a scris omul. scrie = mai are de pus ceva el, deci tastatura e bună */
function hPuneCerere(text, note, scrie) {
  const box = $("#hText"),
    own = box.value.trim(),
    known = [...H_TRY.map((x) => x.t), ...STIE.flatMap((g) => g.ce.map((x) => stiePune(x).trim()))];
  if (hIn.imgs.length || hIn.video || (own && !known.includes(own)))
    hNote("Ai deja ceva în căsuță. Trimite-l sau șterge-l, apoi alege de aici.");
  else {
    box.value = text;
    hFit();
    hNote(note);
  }
  /* pe telefon, tastatura ar acoperi butonul „Trimite” */
  if (scrie || matchMedia("(pointer: fine)").matches) {
    box.focus({ preventScroll: true });
    box.setSelectionRange(box.value.length, box.value.length);
  }
  hToTop();
}
const H_DO = {
  hTry: (i) => hPuneCerere(H_TRY[i].t, "Apasă „Trimite” sau schimbă textul cum vrei."),
  hCere(at) {
    const x = stieCare(at);
    if (x) hPuneCerere(stiePune(x), stieNota(x), true);
  },
  hOut(i) {
    const x = i === "video" ? hIn.video : hIn.imgs.splice(+i, 1)[0];
    if (i === "video") hIn.video = null;
    URL.revokeObjectURL(x?.url);
    hThumbs();
    $("#hText").focus({ preventScroll: true });
  },
  hNot(n) {
    H.asks[H.asks.has(+n) ? "delete" : "add"](+n);
    const t = hTurnOf(n);
    if (t) hDrawTurn(t);
  },
  hFel(at) {
    const i = at.indexOf(":"),
      t = hTurnOf(at.slice(0, i)),
      fel = at.slice(i + 1);
    if (!t || !hHas(fel)) return;
    H.asks.delete(t.n);
    hRekind(t, fel);
  },
  hStop(n) {
    const t = hTurnOf(n);
    if (t) hStop(t);
  },
  hAgain(n) {
    const t = hTurnOf(n);
    if (t) hAgain(t);
  },
  /* o întrebare de pe fișă merge în discuție, cu materialul ei */
  hAsk(ask, b) {
    if (/^#./.test(location.hash) && location.hash !== "#acasa") {
      location.hash = "#acasa";
      route();
    }
    hToTop();
    hSend(ask, { fel: "intrebare", despre: b.dataset.hRef || "" });
  },
  /* o treabă pornită dintr-un buton, cu materialul de lângă el */
  hJob(at, b) {
    const i = at.indexOf(":"),
      fel = at.slice(0, i),
      src = hJobSrc(at.slice(i + 1)),
      x = src && H_TREBI.get(fel)?.din?.(src, b);
    if (!x) return;
    hToTop();
    hSend(x.om, { fel: "intrebare", despre: src.despre, job: { fel, want: x.want } });
  },
  /* un buton din ce arată o treabă: rămâne în același mesaj */
  tr: hTreabaApasa,
  pub: pubAlege,
  car: carFa,
  pubCopy: (t, b) => adCopy(b, t, ""),
  /* „Caută cine a mai făcut-o”, sub o idee */
  hCauta(at) {
    hIdeiCauta(at);
  },
  hCopy(ref, b) {
    const c = fEarly(ref) || hCardOf(ref),
      v = c?.noua;
    if (!v) {
      if (c?.varianta) adCopy(b, c.varianta.copie, "");
      return;
    }
    const t =
      b.dataset.ce === "final"
        ? [v.film.inainte, v.film.final].filter(Boolean).join(" ")
        : b.dataset.ce === "tot"
          ? v.tot
          : v.rows
            ? fShown(c).copie
            : v.copie;
    adCopy(
      b,
      t,
      c.stiut.some((x) => /deja pusă/.test(x)) ? " Dacă cea veche e deja pusă, schimb-o." : "",
    );
  },
  /* fișa: altă idee, „nu știu” și poza adusă mai aproape */
  fAlta(ref) {
    fAles.set(ref, (fAles.get(ref) || 0) + 1);
    renderHome();
  },
  fDa(ref) {
    fSend(ref, "plus", "da").then(() => hNextAsk(ref));
  },
  fNu(ref) {
    fSend(ref, "plus", "nu").then(() => hNextAsk(ref));
  },
  fNustiu(ref, b) {
    fSend(ref, b.dataset.k, "", true).then(() => hNextAsk(ref));
  },
  fPoza(ref, b) {
    const img = b.closest(".noua").querySelector(".decupat img"),
      a = Object.assign(document.createElement("a"), {
        href: img.src,
        download: "poza-apropiata.jpg",
      });
    a.click();
  },
  hVcopy(at, b) {
    const { v } = hVariant(at, b),
      gaps = v?.match(/\[de completat[^\]]*\]/g)?.length;
    /* un text trimis cu locurile goale în el face mai rău decât niciunul */
    if (v)
      adCopy(
        b,
        v,
        gaps ? ` Mai ai ${adN(gaps, "un loc de completat", "locuri de completat")}.` : "",
      );
  },
  /* ce n-are omul de completat iese din text, cu propoziția lui; încă o apăsare le aduce înapoi */
  hGolFara(at) {
    const [n, k] = at.split(":"),
      t = hTurnOf(n);
    if (!golPune(t, +k, (x) => (x.fara = !x.fara))) return;
    hSave(t);
    hKeepFocus(() => hDrawTurn(t));
  },
  /* varianta din chat trece prin același filtru ca materialul despre care s-a vorbit */
  hVrun(at, b) {
    const { t, v } = hVariant(at, b),
      c = t?.despre && hCardOf(t.despre),
      same = c && hFmt(c.fel) && !["film", "poza-produs"].includes(c.fel);
    if (!v) return;
    hToTop();
    hSend(v, { fel: same ? c.fel : "", nume: c ? hTitle(c.nume, 60) : "" });
  },
  /* același material, și prin celălalt filtru */
  hAlso(n) {
    const t = hTurnOf(n),
      d = t?.doc && hDocOf(t.doc),
      video = t && H.files.get(t.n)?.video;
    if (!t?.si || !d) return;
    hToTop();
    /* la un clip citit cu vidIQ, omul a pus doar linkul: ce se spune e în analiză */
    hSend(hThin(hWhole(t), t.si) ? hSource0(d) : hWhole(t), {
      fel: t.si,
      nume: t.nume,
      pereche: t.n,
      video: video ? { ...video, url: URL.createObjectURL(video.file) } : null,
    });
  },
  hVq(n) {
    const t = hTurnOf(n),
      box = $("#hText");
    if (!t) return;
    H.vq.add(t.n);
    delete t.vq;
    /* linkul se întorsese în căsuță, ca omul să pună textul lângă el; acum nu mai trebuie */
    if (box.value.trim() === t.om) box.value = "";
    hThumbs();
    hAgain(t);
  },
  /* numărul de lângă o idee deschide legea sau regula ei, chiar sub răspuns */
  hSee(at, b, e) {
    const i = at.indexOf(":"),
      row = document.querySelector(
        `#hT${+at.slice(0, i)} .laws [data-ref="${CSS.escape(at.slice(i + 1))}"]`,
      );
    /* cine vrea legea în altă filă o deschide ca pe orice link */
    if (!row || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    row.open = true;
    row.querySelector("summary").focus({ preventScroll: true });
    /* titlul rămâne la vedere, oricât de lungă ar fi legea */
    row.scrollIntoView({ block: "start", behavior: hCalm() ? "auto" : "smooth" });
  },
  /* un text scurt e, uneori, chiar tot textul */
  hTot(n) {
    const t = hTurnOf(n),
      box = $("#hText");
    if (!t) return;
    t.tot = true;
    if (box.value.trim() === t.om) box.value = "";
    hFit();
    hAgain(t);
  },
  /* un clip fără vorbe se judecă după imagini */
  hTacut(n) {
    const t = hTurnOf(n),
      box = $("#hText");
    if (!t) return;
    if (box.value.trim() === t.om) box.value = "";
    /* videoul se întorsese în căsuță; acum se judecă acesta, deci nu mai așteaptă acolo */
    if (hIn.video && hIn.video.file === H.files.get(t.n)?.video?.file) {
      URL.revokeObjectURL(hIn.video.url);
      hIn.video = null;
      hThumbs();
    }
    hTacut(t);
    hFit();
    hAgain(t);
  },
  hKeep(n, b) {
    const t = hTurnOf(n);
    /* oprit de tot, butonul ar pierde focusul; iar dacă salvarea pică, se mai apasă o dată */
    if (!t || b.ariaDisabled) return;
    b.ariaDisabled = "true";
    hKeepIt(t, true).finally(() => (b.ariaDisabled = null));
  },
  hMine(n, b) {
    const t = hTurnOf(n);
    if (!t || b.ariaDisabled) return;
    b.ariaDisabled = "true";
    hKeepIt(t, true, true).finally(() => (b.ariaDisabled = null));
  },
  eu(t, b) {
    if (b.ariaDisabled) return;
    b.ariaDisabled = "true";
    euScoate(t)
      .then(() => ($("#lnMsg").textContent = "Am scos-o."))
      .catch((err) => {
        b.ariaDisabled = null;
        $("#lnMsg").textContent =
          `Nu s-a scos: ${err?.message || err?.code || "baza nu răspunde"}.`;
      });
  },
  hDrop(n) {
    const t = hTurnOf(n);
    if (t) hKeepIt(t, false);
  },
  hNew() {
    H.fresh = true;
    hSwitch(null);
    $("#hText").focus({ preventScroll: true });
  },
  async hTalk(id) {
    const x = await hKinIn(id);
    if (H.live.size) return;
    if (x) {
      hSwitch(hWake(x));
      const top = $("#hTalk").firstElementChild;
      if (!top) return;
      top.tabIndex = -1;
      top.focus({ preventScroll: true });
    } else hNote("Discuția aceea nu se poate deschide acum. Mai încearcă o dată.");
  },
  /* de la „Ce a trecut” la discuții, cu lista celor vechi deschisă */
  hTalks() {
    location.hash = "#acasa";
    route();
    const old = $("#hBar .talks");
    if (old) old.open = true;
    (old || $("#hTalk")).scrollIntoView({ block: "center" });
    (old?.querySelector("summary") || $("#hText")).focus({ preventScroll: true });
  },
  hOlder() {
    if (H.wait) return;
    H.wait = true;
    hTalkBar();
    hTalksOn(H.sub.n + H_PAGE);
  },
  hMore() {
    H.more += 20;
    hHistory();
  },
  ln(say, b) {
    hDecide(b.dataset.id, say);
  },
};
const H_SEL = Object.keys(H_DO)
  .map((k) => `[data-${k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}]`)
  .join(",");
document.addEventListener("submit", (e) => {
  const f = e.target.closest?.("form[data-f-pune]");
  if (!f) return;
  e.preventDefault();
  const ref = f.dataset.fPune;
  fSend(ref, f.dataset.k, f.elements.v.value).then(() => hNextAsk(ref));
});
/* cât scrie omul într-o căsuță de sub text, textul de deasupra se umple singur; se salvează când iese din ea */
document.addEventListener("input", (e) => {
  const b = e.target.closest?.("[data-h-gol]");
  if (!b) return;
  const [n, k] = b.dataset.hGol.split(":"),
    x = golPune(hTurnOf(n), +k, (y) => {
      y.pus = { ...y.pus, [b.dataset.loc]: golVal("", b.value) };
    });
  if (x) b.closest(".goluri").previousElementSibling.innerHTML = hGaps(x.t);
});
document.addEventListener("change", (e) => {
  const t = e.target.closest?.("[data-h-gol]") && hTurnOf(e.target.dataset.hGol.split(":")[0]);
  if (t) hSave(t);
});
document.addEventListener("click", (e) => {
  const b = e.target.closest(H_SEL),
    k = b && Object.keys(H_DO).find((x) => b.dataset[x] != null);
  if (k) H_DO[k](b.dataset[k], b, e);
});
/* înaintea butoanelor care există deja: */
document.addEventListener(
  "click",
  (e) => {
    /* „Vezi tot” la un rezultat care n-a ajuns în bază îl aduce înapoi, cu tot cu „încearcă să salvezi din nou” */
    const tick = e.target.closest?.("#v-acasa [data-ad-tick], #histPassed [data-ad-tick]"),
      slug = tick?.dataset.slug || e.target.closest?.("[data-open]")?.dataset.open,
      kept = slug && !S.running && hLoose().find((d) => d.slug === slug);
    if (kept) S.unsaved = kept;
    /* o bifă pusă cât lucrează un filtru s-ar pierde */
    if (tick && S.running) {
      e.preventDefault();
      tick.closest("label").querySelector("[data-wait]")?.remove();
      tick
        .closest("label")
        .insertAdjacentHTML(
          "beforeend",
          '<span class="small" data-wait>După ce termin ce e în lucru.</span>',
        );
    }
  },
  true,
);
/* fișele din listă și mesajele vechi se fac abia când sunt deschise */
document.addEventListener(
  "toggle",
  (e) => {
    const d = e.target,
      say = d.open ? "add" : "delete";
    if (d.matches?.("[data-h-pass]")) {
      H.openPass[say](d.dataset.hPass);
      if (d.open && !d.querySelector(".in2"))
        d.insertAdjacentHTML("beforeend", hPassIn(d.dataset.hPass));
    } else if (d.matches?.("[data-h-old]")) {
      const t = hTurnOf(d.dataset.hOld);
      if (!t) return;
      H.open[say](t.n);
      hDrawTurn(t);
    }
  },
  true,
);

/* ---------- căsuța ---------- */
{
  const form = $("#hForm"),
    media = (list) => [...(list || [])].filter((f) => /^(?:image|video)\//.test(f.type)),
    home = () => !$("#v-acasa").hidden,
    /* alte câmpuri de fișiere de pe pagină își primesc singure pozele */
    ours = (e) =>
      [...(e.dataTransfer?.types || [])].includes("Files") &&
      !e.target.closest?.("input[type=file]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    hGo();
  });
  $("#hText").addEventListener("keydown", hKey);
  $("#hText").addEventListener("input", () => {
    hFit();
    hNote("");
  });
  $("#hFile").addEventListener("change", (e) => {
    const files = [...e.target.files];
    e.target.value = "";
    hTake(files);
  });
  /* o poză lipită oriunde acasă ajunge în căsuță; dintr-o pagină se copiază și text, iar acela rămâne lipit */
  document.addEventListener("paste", (e) => {
    const files = media(e.clipboardData?.files),
      field = e.target.closest?.("input,textarea");
    if (!home() || !files.length || (field && field.id !== "hText")) return;
    if (!e.clipboardData.getData("text/plain")) e.preventDefault();
    hTake(files);
  });
  /* o poză scăpată lângă căsuță ar deschide poza în locul paginii */
  addEventListener("dragover", (e) => {
    if (!ours(e)) return;
    e.preventDefault();
    form.classList.toggle("drop", home());
  });
  addEventListener("dragleave", (e) => {
    if (!e.relatedTarget) form.classList.remove("drop");
  });
  addEventListener("drop", (e) => {
    form.classList.remove("drop");
    if (!ours(e)) return;
    e.preventDefault();
    const files = media(e.dataTransfer.files);
    if (home() && files.length) hTake(files);
  });
  /* pe telefon barele sunt prea subțiri pentru deget; legile se deschid din răspuns */
  $("#hWave svg").addEventListener("click", (e) => {
    const id = e.target.dataset?.law;
    if (id && matchMedia("(hover: hover)").matches) location.hash = "#lege-" + id;
  });
  $("#hFilter").addEventListener("change", () => {
    H.more = 20;
    hHistory();
  });
}
function hTries() {
  $("#hTry").innerHTML = H_TRY.map((x, i) =>
    hBtn(
      `data-h-try="${i}"`,
      `<b>${esc(x.ce)}</b><span class="q">„${esc(x.t)}”</span><span class="small">${esc(FARA() || hBlind ? x.fara : x.out)}</span>`,
      "try",
    ),
  ).join("");
  const stie = stieHtml();
  $("#hStie").hidden = !stie;
  $("#hStie > div").innerHTML = stie;
}
hTries();

/* ---------- pornirea ---------- */
/* boot() o cheamă când se știe ce are pagina: Claude, baza de date, amândouă sau nimic */
/* Cât omul citește pagina, Nous învață ce i-ar cere prima întrebare: câte o bucată, între două atingeri. Sunt mii de
   întrebări-model; luate toate deodată, ar ține telefonul pe loc câteva secunde. Dacă omul întreabă mai repede, restul se
   învață atunci. */
let hInvata = false;
function hDinTimp() {
  if (hInvata) return;
  hInvata = true;
  const amana = (f) =>
      window.requestIdleCallback ? requestIdleCallback(f, { timeout: 500 }) : setTimeout(f, 50),
    pas = () => {
      if (qWarm() || (LAZI.length > 0 && lzElev().elev.step()) || hLegiDinTimp()) amana(pas);
      else hInvata = false;
    };
  setTimeout(() => amana(pas), 700);
}
function hStart() {
  hBlind = !S.sample;
  hDinTimp();
  $("#hFile").parentElement.hidden = hBlind;
  /* fără bază nu se ține minte nimic, deci n-are ce să se adune aici */
  $("#hPast").hidden = !S.db;
  $("#hHome").classList.toggle("solo", !S.db);
  hTries();
  S.capsReady();
  if (!S.db) {
    S.prb.venit = true;
    /* fără bază nu e niciun carnet de așteptat: omul află pe loc că aici nu se păstrează */
    S.car.gata();
    hTalksIn([]);
    return hPassed();
  }
  /* o bază mai veche poate să nu aibă încă locurile astea: pagina merge la fel, doar că nu ține minte */
  const sub = (name, n, take) =>
    S.db
      .collection(name)
      .orderBy("data", "desc")
      .limit(n)
      .onSnapshot(
        (s) => take(s.docs.map((d) => ({ ...d.data(), id: d.id }))),
        () => take([]),
      );
  hTalksOn(H_PAGE);
  S.eu.arata = renderLearned;
  euStart();
  carStart();
  prbStart();
  sub("treceri", 60, (L) => {
    S.passed = L;
    S.loaded.treceri = true;
    renderHome();
  });
  sub("sesiuni", 60, (L) => {
    S.kept = L;
    renderLearned();
  });
}
/* s-au schimbat datele sau legile: ce se vede acasă se face din nou */
function renderHome() {
  hDraw();
  hPassed();
  hWaveDraw();
  renderLearned();
}
