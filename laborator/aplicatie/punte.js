/* ---------- puntea din aplicația Nous ---------- */
/* În claude.ai, pagina primește un AI, o bază de date și un loc pentru poze. Aici nu există claude.ai, așa că puntea îi dă
   aceleași unelte: modelul aplicației, prin server, și memoria browserului. Intră doar în varianta din aplicație
   (public/laborator) și în cea de pe calculatorul omului (local/), înaintea paginii; în claude.ai nu ajunge. Formele sunt
   cele descrise acolo, cât folosește pagina din ele. */
(() => {
  if (window.claude) return;
  /* pe calculatorul omului, tot ce face se ține în fișiere, prin serverul lui, nu în browser */
  const PE_DISC = window.nousPeDisc === true;
  const adresa = (cale) => new URL(cale, location.href).href;
  const API = adresa("../api/nous");
  const rau = (code, message, text) => ({ code, message, ...(text ? { text } : {}) });

  /* ----- întrebările către model ----- */
  const POZE = ["image/jpeg", "image/png", "image/webp"];
  const MARE = 750_000;
  const caText = (blob) =>
    new Promise((gata, nu) => {
      const r = new FileReader();
      r.onload = () => gata(String(r.result));
      r.onerror = () => nu(rau("image_rejected", "poza nu se poate citi"));
      r.readAsDataURL(blob);
    });
  /* o cerere către server are loc pentru vreo 4 MB: pozele mari se micșorează aici */
  async function poza(blob) {
    if (POZE.includes(blob.type) && blob.size <= MARE) return caText(blob);
    const img = await createImageBitmap(blob).catch(() => null);
    if (!img) throw rau("image_rejected", "poza nu se poate deschide");
    const panza = document.createElement("canvas"),
      desen = panza.getContext("2d");
    for (const latime of [1600, 1200, 900]) {
      const k = Math.min(1, latime / Math.max(img.width, img.height));
      panza.width = Math.round(img.width * k);
      panza.height = Math.round(img.height * k);
      /* JPG nu are transparență: fără alb dedesubt, fundalul ar ajunge negru */
      desen.fillStyle = "#fff";
      desen.fillRect(0, 0, panza.width, panza.height);
      desen.drawImage(img, 0, 0, panza.width, panza.height);
      const mic = await new Promise((gata) => panza.toBlob(gata, "image/jpeg", 0.82));
      if (mic && (mic.size <= MARE || latime === 900)) return caText(mic);
    }
    throw rau("image_rejected", "poza e prea mare");
  }

  /* Două cereri deodată; restul își așteaptă rândul, iar locul trece direct la următoarea. Cine apasă „Oprește” cât
     așteaptă iese pe loc din rând, nu abia când îi vine rândul. */
  let merg = 0;
  const coada = [];
  const rand = (signal) =>
    new Promise((gata, nu) => {
      if (merg < 2) return gata(merg++);
      coada.push(gata);
      signal?.addEventListener("abort", () => {
        const i = coada.indexOf(gata);
        if (i < 0) return;
        coada.splice(i, 1);
        nu(rau("cancelled", "oprit"));
      });
    });
  const liber = () => (coada.length ? coada.shift()() : merg--);

  async function sample(input, o = {}) {
    const oprit = (text) => rau("cancelled", "oprit", text);
    const messages =
      typeof input === "string"
        ? [{ role: "user", content: input }]
        : input.map(({ role, content }) => ({ role, content }));
    const images = await Promise.all(
      (o.images instanceof Blob ? [o.images] : [...(o.images || [])]).map(poza),
    );
    if (o.signal?.aborted) throw oprit();
    await rand(o.signal);
    let text = "";
    try {
      const r = await fetch(API, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          messages,
          images,
          tier: o.modelTier || "default",
          /* un model mic se rătăcește mai rar când știe de la început că trebuie doar un obiect JSON */
          ...(o.obiect ? { obiect: true } : {}),
        }),
        signal: o.signal,
      });
      if (!r.ok) {
        const { error } = await r.json().catch(() => ({}));
        throw error?.code
          ? rau(error.code, error.message || "")
          : rau("unavailable", "aplicația nu a răspuns");
      }
      let rest = "",
        capat = null;
      const citit = r.body.getReader(),
        litere = new TextDecoder();
      while (true) {
        const { value, done } = await citit.read();
        rest += litere.decode(value, { stream: !done });
        const linii = rest.split("\n");
        rest = done ? "" : linii.pop();
        let delta = "";
        for (const linie of linii.filter((x) => x.trim())) {
          const x = JSON.parse(linie);
          if (x.error) throw rau(x.error.code, x.error.message, text + delta);
          if (x.d) delta += x.d;
          if (x.gata) capat = x;
        }
        if (delta) {
          text += delta;
          if (text.trim()) o.onText?.({ text, delta });
        }
        if (done) break;
      }
      if (!capat) throw rau("upstream_error", "legătura s-a întrerupt", text);
      if (!text.trim()) throw rau("empty_completion", "răspunsul a venit gol");
      return { text, truncated: !!capat.taiat };
    } catch (e) {
      if (o.signal?.aborted) throw oprit(text);
      throw e?.code && typeof e.code === "string"
        ? e
        : PE_DISC
          ? rau(
              "unavailable",
              "Nous s-a oprit; pornește-l din nou cu porneste.cmd, apoi încearcă iar",
              text,
            )
          : rau("upstream_error", "legătura cu aplicația s-a întrerupt", text);
    } finally {
      liber();
    }
  }
  /* aceeași citire îngăduitoare ca în claude.ai: tot textul, un bloc de cod sau de la prima la ultima paranteză */
  function json(text) {
    const bloc = /```(?:json)?\s*([^]*?)```/i.exec(text)?.[1],
      taie = (a, b) =>
        text.includes(a) ? text.slice(text.indexOf(a), text.lastIndexOf(b) + 1) : "",
      prima = text.search(/[[{]/);
    for (const t of [text, bloc, text[prima] === "[" ? taie("[", "]") : taie("{", "}")])
      try {
        if (t?.trim()) return { v: JSON.parse(t) };
      } catch {
        /* următoarea încercare */
      }
    return null;
  }
  sample.json = async (input, o) => {
    const { text, truncated } = await sample(input, { ...o, obiect: true }),
      r = truncated ? null : json(text);
    if (!r) throw rau("invalid_json", "răspunsul n-are forma cerută", text);
    return r.v;
  };
  /* unele modele instalate pe calculator nu văd poze: pagina află de aici și judecă doar textul; toate citesc încet, deci
     primesc doar legile care se potrivesc cu întrebarea, nu toată lista */
  let vede = true,
    scurt = false;
  sample.limits = async () => ({
    maxPromptBytes: 120_000,
    scurt,
    images: vede
      ? { maxCount: 4, maxInputBytes: 20_000_000, mediaTypes: [...POZE, "image/gif"] }
      : null,
    modelTiers: ["quick", "default", "complex"],
  });

  /* ----- memoria din browser, cu forma bazei de date din claude.ai ----- */
  const inghet = (v) => {
    if (v && typeof v === "object" && !Object.isFrozen(v)) {
      Object.values(v).forEach(inghet);
      Object.freeze(v);
    }
    return v;
  };
  const copie = (v) => JSON.parse(JSON.stringify(v));
  const laFel = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
  const eObiect = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  const peste = (vechi, nou) => {
    const out = { ...vechi };
    for (const [k, v] of Object.entries(nou))
      out[k] = eObiect(v) && eObiect(out[k]) ? peste(out[k], v) : v;
    return out;
  };
  const BUN = /^[\w\-.~:@+]{1,200}$/;
  const drum = (p, par) => {
    const s = String(p).split("/");
    if (s.some((x) => !BUN.test(x) || x === "." || x === "..") || (s.length % 2 === 0) !== par)
      throw new TypeError(`drum greșit: ${p}`);
    return s.join("/");
  };

  /* `scrie(p, v, parte)` întoarce documentul așa cum a rămas pe disc; `parte` e doar ce s-a schimbat, la un update. */
  function baza(doc, scrie) {
    const urechi = new Set();
    const SIGUR = { fromCache: false, hasPendingWrites: false };
    const poza1 = (p) => {
      const v = doc.get(p);
      return { id: p.split("/").pop(), exists: v !== undefined, data: () => v, metadata: SIGUR };
    };
    const suna = (p) => {
      for (const u of urechi) if (u.p === p || p.slice(0, p.lastIndexOf("/")) === u.p) u.f();
    };
    const aseaza = (p, v) => {
      if (v === undefined) doc.delete(p);
      else doc.set(p, inghet(v));
      suna(p);
    };
    /* a câta scriere e la fiecare document: una mai veche, terminată mai târziu, nu o acoperă pe cea nouă */
    const ture = new Map();
    async function pune(p, v, parte) {
      const vechi = doc.get(p),
        tura = (ture.get(p) || 0) + 1;
      ture.set(p, tura);
      aseaza(p, v);
      try {
        const ramas = await scrie(p, v, parte);
        if (ture.get(p) === tura && !laFel(doc.get(p), ramas)) aseaza(p, ramas);
      } catch (e) {
        if (ture.get(p) === tura) aseaza(p, vechi);
        throw e?.name === "QuotaExceededError"
          ? rau("quota_exceeded", "browserul nu mai are loc să țină minte")
          : rau(
              "unavailable",
              PE_DISC ? "Nous n-a putut salva; e pornit?" : "browserul n-a putut salva",
            );
      }
    }
    const asculta = (p, f, cb) => {
      const u = { p, f: () => queueMicrotask(() => urechi.has(u) && cb(f())) };
      urechi.add(u);
      u.f();
      return () => urechi.delete(u);
    };
    const corp = (v) => {
      if (!eObiect(v)) throw rau("invalid_argument", "un document e un obiect");
      return copie(v);
    };
    const unul = (p) => ({
      id: p.split("/").pop(),
      path: p,
      get: async () => poza1(p),
      set: async (v) => pune(p, corp(v)),
      update: async (v) => {
        if (!doc.has(p)) throw rau("invalid_argument", "documentul nu există");
        const parte = corp(v);
        await pune(p, peste(doc.get(p), parte), parte);
      },
      delete: async () => pune(p, undefined),
      onSnapshot: (cb) => asculta(p, () => poza1(p), cb),
      collection: (c) => multe(drum(`${p}/${c}`, false)),
    });
    const FEL = {
      "==": (a, b) => a === b,
      "!=": (a, b) => a !== undefined && a !== b,
      "<": (a, b) => a < b,
      "<=": (a, b) => a <= b,
      ">": (a, b) => a > b,
      ">=": (a, b) => a >= b,
      in: (a, b) => b.includes(a),
      "array-contains": (a, b) => Array.isArray(a) && a.includes(b),
    };
    const camp = (v, c) => c.split(".").reduce((x, k) => x?.[k], v);
    function multe(p, pasi = []) {
      const citeste = () => {
        let docs = [...doc.keys()]
          .filter((k) => k.startsWith(`${p}/`) && !k.slice(p.length + 1).includes("/"))
          .sort()
          .map(poza1);
        for (const [f, a, b, c] of pasi)
          if (f === "where") docs = docs.filter((d) => FEL[b](camp(d.data(), a), c));
          else if (f === "limit") docs = docs.slice(0, a);
          else {
            const semn = b === "desc" ? -1 : 1;
            docs = docs
              .filter((d) => camp(d.data(), a) !== undefined)
              .sort((x, y) => {
                const [m, n] = [camp(x.data(), a), camp(y.data(), a)];
                return m < n ? -semn : m > n ? semn : 0;
              });
          }
        return {
          docs,
          size: docs.length,
          empty: !docs.length,
          docChanges: () => [],
          metadata: SIGUR,
        };
      };
      return {
        id: p.split("/").pop(),
        path: p,
        doc: (id) => unul(drum(`${p}/${id}`, true)),
        add: async (v) => {
          const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
          const d = unul(`${p}/${id}`);
          await d.set(v);
          return d;
        },
        where: (a, b, c) => multe(p, [...pasi, ["where", a, b, c]]),
        orderBy: (a, b) => multe(p, [...pasi, ["orderBy", a, b]]),
        limit: (n) => multe(p, [...pasi, ["limit", n]]),
        get: async () => citeste(),
        onSnapshot: (cb) => asculta(p, citeste, cb),
      };
    }
    return {
      db: { doc: (p) => unul(drum(p, true)), collection: (p) => multe(drum(p, false)) },
      aseaza,
    };
  }

  const cere = (r) =>
    new Promise((gata, nu) => {
      r.onsuccess = () => gata(r.result);
      r.onerror = () => nu(r.error);
    });
  /* aceeași memorie, ținută de serverul de pe calculator în dosarul „date” */
  const laDisc = async (method, cale, body, fel = "application/json") => {
    const r = await fetch(adresa(`../api/tine${cale}`), {
      method,
      ...(body === undefined ? {} : { body, headers: { "content-type": fel } }),
    });
    if (!r.ok) throw rau("unavailable", "nu s-a putut salva");
    return r.json();
  };
  const pozaPeDisc = (id) => adresa(`../api/tine/poza?id=${encodeURIComponent(id)}`);
  const disc = {
    async tot(nume) {
      const { documente, poze } = await laDisc("GET", "");
      return nume === "documente" ? documente : poze.map((id) => [id, pozaPeDisc(id)]);
    },
    async una(nume, k) {
      return (await disc.tot(nume)).find(([p]) => p === k)?.[1];
    },
    async pune(nume, k, v, parte) {
      const cine = encodeURIComponent(k);
      if (nume === "poze") return void (await laDisc("PUT", `/poza?id=${cine}`, v, v.type));
      const cale = `/document?p=${cine}`;
      if (v === undefined) return void (await laDisc("DELETE", cale));
      return laDisc(parte ? "PATCH" : "PUT", cale, JSON.stringify(parte || v));
    },
  };
  let deschisa;
  const memoria = () =>
    (deschisa ??= (async () => {
      if (PE_DISC) return disc;
      const cerere = indexedDB.open("nous", 1);
      cerere.onupgradeneeded = () => {
        for (const nume of ["documente", "poze"]) cerere.result.createObjectStore(nume);
      };
      /* pe unele telefoane, browserul nu răspunde niciodată la deschidere, iar pagina ar aștepta la nesfârșit */
      const idb = await Promise.race([
          cere(cerere),
          new Promise((_, nu) => setTimeout(() => nu(rau("unavailable", "nu răspunde")), 5000)),
        ]),
        raft = (nume) => idb.transaction(nume).objectStore(nume);
      return {
        async tot(nume) {
          const r = raft(nume),
            [chei, valori] = await Promise.all([cere(r.getAllKeys()), cere(r.getAll())]);
          return chei.map((k, i) => [k, valori[i]]);
        },
        una: (nume, k) => cere(raft(nume).get(k)),
        /* Scris înseamnă tranzacție încheiată: pe un disc plin, cererea reușește, apoi browserul aruncă tot. O schimbare
           se pune peste ce e atunci pe disc, ca două file care schimbă același document să nu-și șteargă una alteia. */
        pune: (nume, k, v, parte) =>
          new Promise((gata, nu) => {
            const t = idb.transaction(nume, "readwrite"),
              r = t.objectStore(nume);
            t.oncomplete = () => gata(v);
            t.onabort = () => nu(t.error);
            if (v === undefined) r.delete(k);
            else if (!parte) r.put(v, k);
            else
              r.get(k).onsuccess = ({ target }) =>
                target.result ? r.put((v = peste(target.result, parte)), k) : t.abort();
          }),
      };
    })());
  async function deschide() {
    const m = await memoria();
    /* Altă filă spune doar unde a scris; ce a rămas acolo se citește de pe disc, ca ultima scriere să câștige la fel în
       amândouă. Ce vine cât se citește aici așteaptă, altfel fila asta ar rămâne în urmă. */
    let primeste;
    const venite = [];
    if (file) file.onmessage = ({ data }) => (primeste ? primeste(data) : venite.push(data));
    const doc = new Map((await m.tot("documente")).map(([k, v]) => [k, inghet(v)])),
      { db, aseaza } = baza(doc, async (p, v, parte) => {
        const ramas = await m.pune("documente", p, v, parte);
        file?.postMessage({ doc: p });
        return ramas;
      });
    /* pozele se citesc înaintea documentelor care le pomenesc */
    for (const [id, poza] of await m.tot("poze"))
      pozele.set(id, typeof poza === "string" ? poza : URL.createObjectURL(poza));
    primeste = ({ poza, doc: p }) => {
      if (poza) pozele.set(poza[0], URL.createObjectURL(poza[1]));
      else
        m.una("documente", p).then(
          (v) => aseaza(p, v),
          () => {},
        );
    };
    venite.forEach(primeste);
    unde(
      "tine",
      PE_DISC
        ? "Tot ce faci se păstrează în dosarul „date”, lângă Nous."
        : "Discuțiile se păstrează doar pe aparatul ăsta.",
    );
    return db;
  }
  /* Fără memorie pe disc, ca la unele ferestre private, merge tot, dar nimic nu rămâne: omul află de la început. */
  function faraMemorie() {
    document
      .querySelector("#dbState")
      ?.insertAdjacentHTML(
        "beforebegin",
        '<p class="honest" role="status"><b>Browserul nu mă lasă să țin minte nimic.</b> Poate e o fereastră privată. Poți întreba și verifica orice, dar discuțiile, pozele și analizele dispar când închizi sau reîncarci pagina.</p>',
      );
    return baza(new Map(), async (_, v) => v).db;
  }

  /* ----- pozele: stau tot în browser, iar pagina primește o adresă făcută pe loc ----- */
  const pozele = new Map();
  /* aceeași pagină, deschisă în două file; unde browserul nu dă voie, fiecare filă vede doar ce a scris ea */
  let file = null;
  try {
    file = new BroadcastChannel("nous");
  } catch {
    /* pagina merge la fel */
  }
  const assets = {
    async upload(blob) {
      const id = `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
      /* fără memorie pe disc, ca la navigarea privată, poza rămâne cât e pagina deschisă, ca tot restul */
      const m = await memoria().catch(() => null);
      await m?.pune("poze", id, blob).catch(() => {
        throw rau("quota_exceeded", "browserul nu mai are loc pentru poză");
      });
      pozele.set(id, URL.createObjectURL(blob));
      file?.postMessage({ poza: [id, blob] });
      return { id, url: pozele.get(id), sizeBytes: blob.size, contentType: blob.type };
    },
  };

  /* fără model, aplicația răspunde din legi, cu motorul din repo */
  const local = (text) =>
    fetch(adresa("../api/local"), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text }),
    }).then((r) => (r.ok ? r.json() : null));

  const unelte = {
    db: () => deschide().catch(faraMemorie),
    assets: () => assets,
    /* pe aparatul ăsta e un singur om; ce ține Nous numai pentru el stă lângă restul */
    user: () => ({
      id: async () => "eu",
      isOwner: async () => true,
      canEdit: async () => true,
    }),
    /* pagina nu pornește până nu știe dacă are un AI, deci nu-l așteaptă la nesfârșit */
    sample: () =>
      fetch(API, {
        headers: { accept: "application/json" },
        signal: AbortSignal.timeout?.(8000),
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((x) => {
          /* serverul de pe calculator spune ce model răspunde sau de ce nu răspunde niciunul */
          if (x?.cine) unde("cine", x.cine);
          if (!x?.are) return null;
          if (!x.cine) unde("cine", "Ce trimiți citește Grok, AI-ul de la xAI.");
          vede = x.images !== false;
          scurt = x.scurt === true;
          return sample;
        }),
  };
  const luate = {};
  window.claude = {
    use: (nume) => (luate[nume] ??= Promise.resolve(unelte[nume]?.() ?? null).catch(() => null)),
    poza: (id) => pozele.get(id),
    local,
  };

  /* ----- sub căsuță: cine citește ce trimite omul și unde rămâne; numerele de ajutor vin din pagină ----- */
  document
    .querySelector("#hForm")
    ?.insertAdjacentHTML(
      "afterend",
      `<p class="small" id="unde"><span data-unde="cine"></span> <span data-unde="tine"></span></p>`,
    );
  const unde = (care, text) => {
    const e = document.querySelector(`#unde [data-unde=${care}]`);
    if (e) e.textContent = text;
  };

  /* ----- un link vechi al aplicației, cu întrebarea în adresă ----- */
  /* Textul ajunge în căsuță, dar îl trimite omul: altfel orice link lăsat undeva ar cheltui din creditele aplicației. */
  try {
    const link = new URLSearchParams(parent.location.search),
      text = link.get("m") || [link.get("q"), link.get("t")].filter(Boolean).join("\n\n"),
      casuta = document.querySelector("#hText");
    if (text.trim() && casuta) {
      casuta.value = text.slice(0, 12_000);
      document.querySelector("#hNote").textContent =
        "Textul din link e în căsuță. Tu apeși „Trimite”.";
    }
  } catch {
    /* pagina e deschisă în alta, care nu-i arată adresa */
  }

  /* ----- celelalte ecrane ale aplicației, la „Mai multe” ----- */
  if (PE_DISC) return;
  const ECRANE = [
    [
      "creier",
      "Harta creierului",
      "Unde stă fiecare lege, ce se crede greșit și câteva trasee de citit.",
    ],
    ["lab", "Probe pe tine", "Experimente scurte, ca să simți cum lucrează o lege."],
    [
      "strategii",
      "Strategii",
      "Cum se mișcă o alegere: cum o recunoști, cum o folosești cinstit, unde te oprești.",
    ],
    ["caiet", "Caietul", "Notele și legile pe care le-ai păstrat pe aparatul ăsta."],
  ];
  document
    .querySelector("#v-mai-multe .more")
    ?.insertAdjacentHTML(
      "beforeend",
      ECRANE.map(
        ([view, nume, ce]) =>
          `<a href="../?view=${view}" target="_top"><b>${nume}</b><span>${ce}</span></a>`,
      ).join(""),
    );
})();
