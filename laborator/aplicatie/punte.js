/* ---------- puntea din aplicația Nous ---------- */
/* În claude.ai, pagina primește un AI, o bază de date și un loc pentru poze. Aici nu există claude.ai, așa că puntea îi dă
   aceleași unelte: modelul aplicației, prin server, și memoria browserului. Intră doar în varianta din aplicație
   (public/laborator), înaintea paginii; în claude.ai nu ajunge. Formele sunt cele descrise acolo, cât folosește pagina din
   ele. */
(() => {
  if (window.claude) return;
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
    const panza = document.createElement("canvas");
    for (const latime of [1600, 1200, 900]) {
      const k = Math.min(1, latime / Math.max(img.width, img.height));
      panza.width = Math.round(img.width * k);
      panza.height = Math.round(img.height * k);
      panza.getContext("2d").drawImage(img, 0, 0, panza.width, panza.height);
      const mic = await new Promise((gata) => panza.toBlob(gata, "image/jpeg", 0.82));
      if (mic && (mic.size <= MARE || latime === 900)) return caText(mic);
    }
    throw rau("image_rejected", "poza e prea mare");
  }

  /* două cereri deodată; restul își așteaptă rândul */
  let merg = 0;
  const coada = [];
  const rand = async () => {
    if (merg >= 2) await new Promise((gata) => coada.push(gata));
    merg++;
  };
  const liber = () => {
    merg--;
    coada.shift()?.();
  };

  async function sample(input, o = {}) {
    const oprit = (text) => rau("cancelled", "oprit", text);
    const messages =
      typeof input === "string"
        ? [{ role: "user", content: input }]
        : input.map(({ role, content }) => ({ role, content }));
    const images = await Promise.all(
      (o.images instanceof Blob ? [o.images] : [...(o.images || [])]).map(poza),
    );
    await rand();
    let text = "";
    try {
      if (o.signal?.aborted) throw oprit();
      const r = await fetch(API, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages, images, tier: o.modelTier || "default" }),
        signal: o.signal,
      });
      if (!r.ok) {
        const { error } = await r.json().catch(() => ({}));
        throw rau(error?.code || "unavailable", error?.message || "aplicația nu a răspuns");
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
    const { text, truncated } = await sample(input, o),
      r = truncated ? null : json(text);
    if (!r) throw rau("invalid_json", "răspunsul n-are forma cerută", text);
    return r.v;
  };
  sample.limits = async () => ({
    maxPromptBytes: 120_000,
    images: { maxCount: 4, maxInputBytes: 20_000_000, mediaTypes: [...POZE, "image/gif"] },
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
    async function pune(p, v) {
      const vechi = doc.get(p);
      if (v === undefined) doc.delete(p);
      else doc.set(p, inghet(v));
      suna(p);
      try {
        await scrie(p, v);
      } catch (e) {
        if (vechi === undefined) doc.delete(p);
        else doc.set(p, vechi);
        suna(p);
        throw rau(
          e?.name === "QuotaExceededError" ? "quota_exceeded" : "unavailable",
          "browserul n-a putut salva",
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
        await pune(p, peste(doc.get(p), corp(v)));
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
      /* ce a scris altă filă */
      deAfara(p, v) {
        if (v === undefined) doc.delete(p);
        else doc.set(p, inghet(v));
        suna(p);
      },
    };
  }

  const cere = (r) =>
    new Promise((gata, nu) => {
      r.onsuccess = () => gata(r.result);
      r.onerror = () => nu(r.error);
    });
  let deschisa;
  const memoria = () =>
    (deschisa ??= (async () => {
      const cerere = indexedDB.open("nous", 1);
      cerere.onupgradeneeded = () => {
        for (const nume of ["documente", "poze"]) cerere.result.createObjectStore(nume);
      };
      const idb = await cere(cerere),
        raft = (nume, mod) => idb.transaction(nume, mod).objectStore(nume);
      return {
        async tot(nume) {
          const r = raft(nume, "readonly"),
            [chei, valori] = await Promise.all([cere(r.getAllKeys()), cere(r.getAll())]);
          return chei.map((k, i) => [k, valori[i]]);
        },
        pune: (nume, k, v) =>
          cere(
            v === undefined ? raft(nume, "readwrite").delete(k) : raft(nume, "readwrite").put(v, k),
          ),
      };
    })());
  async function deschide() {
    const m = await memoria(),
      doc = new Map((await m.tot("documente")).map(([k, v]) => [k, inghet(v)])),
      { db, deAfara } = baza(doc, async (p, v) => {
        await m.pune("documente", p, v);
        file?.postMessage({ doc: [p, v] });
      });
    /* pozele se citesc înaintea documentelor care le pomenesc */
    for (const [id, blob] of await m.tot("poze")) pozele.set(id, URL.createObjectURL(blob));
    if (file)
      file.onmessage = ({ data }) => {
        if (data.poza) pozele.set(data.poza[0], URL.createObjectURL(data.poza[1]));
        else deAfara(...data.doc);
      };
    return db;
  }

  /* ----- pozele: stau tot în browser, iar pagina primește o adresă făcută pe loc ----- */
  const pozele = new Map();
  /* aceeași pagină, deschisă în două file */
  const file = "BroadcastChannel" in window ? new BroadcastChannel("nous") : null;
  const assets = {
    async upload(blob) {
      const id = `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
      /* fără memorie pe disc, ca la navigarea privată, poza rămâne cât e pagina deschisă, ca tot restul */
      const m = await memoria().catch(() => null);
      await m?.pune("poze", id, blob).catch(() => {
        throw rau("quota_exceeded", "browserul n-a putut păstra poza");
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
    db: () => deschide().catch(() => baza(new Map(), async () => {}).db),
    assets: () => assets,
    sample: () =>
      fetch(API, { headers: { accept: "application/json" } })
        .then((r) => (r.ok ? r.json() : null))
        .then((x) => (x?.are ? sample : null)),
  };
  const luate = {};
  window.claude = {
    use: (nume) => (luate[nume] ??= Promise.resolve(unelte[nume]?.() ?? null).catch(() => null)),
    poza: (id) => pozele.get(id),
    local,
  };

  /* ----- celelalte ecrane ale aplicației, la „Mai multe” ----- */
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
