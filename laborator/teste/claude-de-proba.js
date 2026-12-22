// window.claude de probă: o bază de date în memorie și răspunsuri inventate, ca pagina să poată fi testată fără Claude.
// Un test poate pune un răspuns al lui cu window.__ANSWER(cerere) și poate face o scriere să pice cu window.__NOSAVE(cale, date).
{
  const Q = new URLSearchParams(location.search),
    MODE = Q.get("sm") || "ok",
    DB = (window.__DB = window.__DB || {});
  const clone = (v) => JSON.parse(JSON.stringify(v)),
    subs = [],
    wait = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__CALLS = [];
  window.__PROMPTS = [];
  window.__WRITES = [];
  window.__ASSETS = {};
  window.__resume = false;
  window.__LIVE = 0;
  window.__MAXLIVE = 0;
  const one = (c, i) => ({
    id: i,
    exists: !!DB[c]?.[i],
    data: () => (DB[c]?.[i] ? clone(DB[c][i]) : undefined),
    metadata: { fromCache: false },
  });
  const all = (c) => ({
    docs: Object.keys(DB[c] || {}).map((i) => one(c, i)),
    metadata: { fromCache: false },
  });
  const fire = (c) =>
    subs
      .filter((s) => s.c === c)
      .forEach((s) => setTimeout(() => s.cb(s.i ? one(c, s.i) : all(c)), 5));
  const write = (path, v) => {
    if (window.__NOSAVE?.(path, v)) throw { code: "unavailable", message: "fără net" };
  };
  const doc = (path) => {
    const [c, i] = path.split("/");
    return {
      get: async () => one(c, i),
      set: async (v) => {
        write(path, v);
        if (new Blob([JSON.stringify(v)]).size > 262144)
          throw { code: "too_large", message: "document prea mare" };
        (DB[c] ??= {})[i] = clone(v);
        window.__WRITES.push("set " + path);
        fire(c);
      },
      update: async (v) => {
        write(path, v);
        if (!DB[c]?.[i]) throw { code: "not_found", message: "nu există" };
        Object.assign(DB[c][i], clone(v));
        window.__WRITES.push("update " + path);
        fire(c);
      },
      onSnapshot: (cb) => {
        subs.push({ c, i, cb });
        setTimeout(() => cb(one(c, i)), 10);
        return () => {};
      },
    };
  };
  const collection = (c) => ({
    onSnapshot: (cb) => {
      subs.push({ c, cb });
      setTimeout(() => cb(all(c)), 10);
      return () => {};
    },
    get: async () => all(c),
    add: async (v) => {
      const i = "x" + Object.keys(DB[c] || {}).length;
      await doc(c + "/" + i).set(v);
      return { id: i };
    },
  });
  const lines = (a) => a.map((x) => JSON.stringify(x)).join("\n");
  const chapters = (p) => {
    const o = [];
    for (const l of p.split("\n")) {
      const h = l.match(/^== Capitolul (\d+): (.*) \(/);
      if (h) {
        o.push({ c: +h[1], n: h[2], s: [] });
        continue;
      }
      const s = l.match(/^(\d+)\. (.*)$/);
      if (s && o.length) o.at(-1).s.push([+s[1], s[2]]);
    }
    return o;
  };
  const numbered = (p) => [...p.matchAll(/^(\d+)\. (.*)$/gm)].map((m) => [+m[1], m[2]]);
  const answer = (p, o) => {
    if (p.includes("Fă-i HARTA")) {
      if (MODE === "mapfail" && !window.__resume) throw { code: "upstream_error", message: "x" };
      const nums = numbered(p),
        last = nums.at(-1)[0],
        ch = chapters(p);
      const cap = ch.length
        ? ch.map((c, i) => ({
            c: c.c,
            nume: c.n.charAt(0) + c.n.slice(1).toLowerCase(),
            despre: "ce aflăm în capitolul " + c.c,
            om: i % 4 === 3 ? null : "un om anume",
            concret: "un caiet",
            ramane: i === 2 ? null : "cine a văzut ultimul",
            fel: i === 2 ? "nimic" : i % 2 ? "întrebare" : "urmare",
          }))
        : [0, 1, 2, 3].map((i) => ({
            de_la: 1 + Math.floor((last * i) / 4),
            pana_la: Math.floor((last * (i + 1)) / 4),
            nume: "De ce partea " + (i + 1) + "?",
            despre: "partea " + (i + 1),
            om: "un om",
            concret: "un obiect",
            ramane: "ce urmează",
            fel: "urmare",
          }));
      return {
        intrebare: { text: "Unde s-a dus lacul?", p: 5 },
        raspuns: { text: "Sub sat, într-o peșteră.", p: Math.round(last * 0.8) },
        miza: { text: "apa din fântâna ta", p: 9 },
        capitole: cap,
        fire: [
          { ce: "caietul", p: 12, platit: 60 },
          { ce: "felinarul", p: 30, platit: null },
        ],
        ghiceste: [{ p: 20, cinstit: true, de_ce: "e printre variante" }],
        taie: [
          { de_la: 25, pana_la: 27, de_ce: "recapitulare" },
          { de_la: 26, pana_la: 28, de_ce: "se suprapune, trebuie ignorată" },
        ],
        ...(o.images ? { vazut: "Un ponton pe nămol, apoi hărți." } : {}),
      };
    }
    if (p.startsWith("Ești un cititor atent de scripturi pentru filme")) {
      if (MODE === "judgefail" && !window.__resume) throw { code: "upstream_error", message: "x" };
      const r = {};
      ["y20", "y21", "y22", "y23", "y24", "y25", "y26", "y27"].forEach(
        (k, i) => (r[k] = { r: i % 4 === 3 ? "NU" : "DA", p: 2 + i, de_ce: "motiv de probă" }),
      );
      return r;
    }
    if (p.includes("Treci prin FIECARE lege")) {
      const ids = p
        .slice(p.indexOf("LEGILE ("))
        .split("\n")
        .slice(1)
        .map((l) => l.split(" | ")[0].trim())
        .filter((x) => /^[a-z0-9-]+$/.test(x));
      window.__PSY = (window.__PSY || 0) + 1;
      if (MODE === "rate" && window.__PSY === 2 && !window.__resume)
        throw { code: "rate_limited", message: "limită" };
      const t = lines(
        ids.map((id, i) =>
          i % 3 === 0
            ? { id, v: "da", p: 4, s: null, cum: "deschide o întrebare", ok: i % 9 !== 0 }
            : i % 3 === 1
              ? { id, v: "nu", p: 14, s: null, cum: "pune un nume înaintea cifrei", ok: true }
              : { id, v: "na", p: null, s: null, cum: "", ok: true },
        ),
      );
      if (MODE === "psyfail" && window.__PSY === 2 && !window.__resume)
        throw { code: "upstream_error", message: "x", text: t.slice(0, 900) };
      return t;
    }
    if (p.startsWith("Ești documentarist")) {
      if (MODE === "factsfail" && !window.__resume) throw { code: "upstream_error", message: "x" };
      return lines(
        numbered(p)
          .filter(([, s]) => /\d/.test(s))
          .slice(0, 14)
          .map(([n, s], i) => ({
            p: n,
            ce: s.slice(0, 80),
            fel: "cifră",
            spus: i % 3 ? "sigur" : "atribuit",
            risc: ["mare", "mediu", "mic"][i % 3 === 2 ? 2 : i % 2],
            cauta: "arhiva primăriei",
            cum: i % 2 ? "după primărie, …" : null,
          })),
      );
    }
    if (p.startsWith("Verifică pe internet")) {
      if (MODE === "webfail") throw { code: "upstream_error", message: "x" };
      const n = (p.match(/^\d+\. /gm) || []).length;
      return {
        text: lines(
          Array.from({ length: n }, (_, i) => ({
            i: i + 1,
            v: ["confirmat", "difera", "negasit", "confirmat"][i % 4],
            spune: "sursa spune altceva <b>x</b>",
            url:
              i % 4 === 3
                ? "https://inventat.example/nu-e-in-cautare"
                : "https://arhiva.example/pagina-" + (i + 1),
            sursa: "Arhiva",
          })),
        ),
        sources: Array.from({ length: n }, (_, i) => ({
          url: "https://arhiva.example/pagina-" + (i + 1) + "/",
          title: "Pagina " + (i + 1),
        })),
      };
    }
    if (p.includes("ÎMBUNĂTĂȚEȘTI bucata")) {
      window.__REW = (window.__REW || 0) + 1;
      if (MODE === "rewfail" && !window.__resume) throw { code: "upstream_error", message: "x" };
      if (MODE === "rewpart" && window.__REW === 2 && !window.__resume)
        throw { code: "upstream_error", message: "x", text: "" };
      const [a, b] = p
        .match(/BUCATA, propozițiile (\d+)–(\d+)/)
        .slice(1)
        .map(Number);
      const S = new Map(numbered(p));
      return lines([
        {
          op: "schimba",
          de_la: a + 1,
          pana_la: a + 1,
          text: "Barca pleacă noaptea.",
          de_ce: "mai scurt",
        },
        { op: "schimba", de_la: a + 1, pana_la: a + 2, text: "Se suprapune.", de_ce: "x" },
        { op: "taie", de_la: a + 24, pana_la: a + 25, de_ce: "recapitulare" },
        { op: "adauga", dupa: a + 30, text: "Și cine păzea barca?", de_ce: "lasă o întrebare" },
        {
          op: "schimba",
          de_la: a + 33,
          pana_la: a + 33,
          text: "Au fost 987654 de bărci.",
          de_ce: "cifră inventată",
        },
        {
          op: "schimba",
          de_la: a + 35,
          pana_la: a + 35,
          text: "Atunci vine Gheorghiescu și semnează.",
          de_ce: "nume inventat",
        },
        {
          op: "schimba",
          de_la: a + 36,
          pana_la: a + 36,
          text: S.get(a + 36) || "x",
          de_ce: "la fel, trebuie ignorată",
        },
        { op: "schimba", de_la: b + 50, pana_la: b + 50, text: "În afara bucății.", de_ce: "x" },
      ]);
    }
    if (p.startsWith("Ești redactor de fapte")) {
      if (MODE === "checkfail" && !window.__resume) throw { code: "upstream_error", message: "x" };
      const n = (p.match(/^\d+\. \[/gm) || []).length;
      const verdict = (i) => (i === 1 ? "altfel" : i === 2 ? "nesigur" : "la fel");
      return lines(
        Array.from({ length: n }, (_, i) => ({
          i: i + 1,
          v: verdict(i),
          de_ce: i === 1 ? "spune alt loc" : null,
        })),
      );
    }
    if (p.startsWith("Ești editor de titluri și coperte")) {
      if (MODE === "packfail" && !window.__resume) throw { code: "upstream_error", message: "x" };
      return {
        titluri: [
          {
            t: "Unde a dispărut lacul",
            fel: "care stârnește curiozitatea",
            p: 210,
            de_ce: "spune întrebarea mare",
          },
          { t: "LACUL CARE A DISPĂRUT!!!", fel: "de căutat", p: 3, de_ce: "cuvântul căutat" },
          { t: "Trei rânduri dintr-un caiet", fel: "scurt", p: null, de_ce: "cifra" },
        ],
        coperti: [
          { cu: 1, text: "A PLECAT", imagine: "un ponton pe nămol", de_ce: "un singur lucru" },
          { cu: 2, text: "unde e toată apa noastră azi", imagine: "o fântână", de_ce: "x" },
          { cu: 3, text: "gol", imagine: "un felinar", de_ce: "y" },
        ],
        titlul_tau: { ok: true, de_ce: "e exact" },
        coperta_ta: o.images
          ? {
              ok: false,
              scrie: "A PLECAT",
              telefon: "se vede doar pontonul",
              de_ce: "scrisul e prea mic",
            }
          : null,
        descriere: "Un lac a plecat într-o noapte.",
      };
    }
    if (p.includes("simulator de public")) {
      if (p.includes("CLIPURI:")) {
        const ids = [...p.matchAll(/^(p\d+):/gm)].map((m) => m[1]);
        return {
          clips: [...p.matchAll(/Clip „([^”]+)”/g)].map((m) => ({
            slug: m[1],
            p: ids.map((id, i) => ({ id, leave: i % 3 ? 2 + i : null, why: "test" })),
          })),
        };
      }
      if (MODE === "panelfail" && p.includes("p41:") && !window.__resume)
        throw { code: "invalid_json", message: "x", text: "nu e json" };
      const ids = [...p.matchAll(/^(p\d+):/gm)].map((m) => m[1]);
      return {
        p: ids.map((id, i) => ({
          id,
          click: i % 3 === 0,
          leave: i % 3 === 0 ? (i % 2 ? null : 0.3 + i) : null,
          why: i % 3 ? "nu cunosc canalul" : "s-a lungit",
        })),
      };
    }
    if (p.includes("Spune ce să îmbunătățească autorul")) {
      if (MODE === "advfail" && !window.__resume)
        throw { code: "invalid_json", message: "x", text: "nimic" };
      return {
        advice: [
          {
            rank: 1,
            what: "Repară cifra",
            evidence: "fapt contrazis",
            sentence: 3,
            original: "x",
            rewrite: "y",
            why: "z",
          },
          {
            rank: 2,
            what: "Pune numele",
            evidence: "studiu care ține: O singură față",
            sentence: 40,
            original: "a",
            rewrite: "b",
            why: "c",
          },
          {
            rank: 3,
            what: "Taie recapitularea",
            evidence: "practică, fără dovadă",
            sentence: null,
            original: null,
            rewrite: null,
            why: "d",
          },
          {
            rank: 4,
            what: "Titlul e lung",
            evidence: "regulă de platformă (YouTube)",
            sentence: null,
            original: null,
            rewrite: null,
            why: "e",
          },
        ],
      };
    }
    // clipurile scurte
    if (p.startsWith("Completezi fișa"))
      return {
        F1_face0: o.images ? 1 : null,
        F2_addr_you: 1,
        F2_relev_s1: "tu",
        F3_gap_s1: "mister",
        F7_twists: 1,
        F17_final_q_viewer: 1,
        seen: o.images ? "Un om vorbește la cameră." : null,
        why: {},
      };
    if (p.startsWith("Ești un cititor atent de scripturi pentru clipuri"))
      return Object.fromEntries(
        ["g2", "g5", "g6", "g7", "g8", "g11", "g12", "g13"].map((k, i) => [
          k,
          { r: i ? "DA" : "NU", p: 1, de_ce: "motiv de probă" },
        ]),
      );
    if (p.includes("Rescrie textul de mai jos"))
      return {
        script: [
          { s: "Știi de ce cade frunza?", din: [1], schimbat: false, de_ce: "" },
          { s: "Pomul își păstrează apa.", din: [2, 3], schimbat: true, de_ce: "mai scurt" },
        ],
        schimbari: ["Am strâns explicația."],
      };
    if (p.includes("editor de scripturi pentru clipuri"))
      return {
        advice: [
          {
            rank: 1,
            what: "Scurtează",
            evidence: "practică, fără dovadă",
            sentence: 1,
            second: null,
            original: "x",
            rewrite: "y",
            why: "z",
          },
        ],
      };
    return {};
  };
  const call = async (p, o = {}, json) => {
    window.__LIVE++;
    window.__MAXLIVE = Math.max(window.__MAXLIVE, window.__LIVE);
    await wait(+Q.get("ms") || 30);
    try {
      window.__CALLS.push({
        json,
        head: p.slice(0, 60),
        imgs: o.images ? o.images.length : 0,
        web: !!o.webSearch,
        bytes: new Blob([p]).size,
      });
      window.__PROMPTS.push(p);
      if (window.__LIMIT) throw { code: "rate_limited", message: "limită" };
      if (o.images && MODE === "noimg") throw { code: "images_unavailable", message: "nu" };
      const r = (await window.__ANSWER?.(p)) ?? answer(p, o);
      if (json) return r;
      const v = typeof r === "string" ? { text: r, truncated: false } : r;
      if (o.onText) o.onText({ text: v.text, delta: v.text });
      return v;
    } finally {
      window.__LIVE--;
    }
  };
  const sample = (p, o) => call(p, o, false);
  sample.json = (p, o) => call(p, o, true);
  sample.limits = async () => ({
    maxPromptBytes: 262144,
    ...(MODE === "noimg2"
      ? {}
      : { images: { maxCount: 4, maxInputBytes: 5e6, mediaTypes: ["image/jpeg"] } }),
    ...(MODE === "noweb" ? {} : { webSearch: true }),
  });
  const assets = {
    upload: async (b) => {
      const id = "a" + Object.keys(window.__ASSETS).length;
      window.__ASSETS[id] = b;
      return { id, url: "/_blob/" + id };
    },
  };
  const has = {
    db: MODE === "nodb" ? null : { doc, collection },
    user: { canEdit: async () => MODE !== "viewer" },
    sample: MODE === "nosample" ? null : sample,
    assets,
  };
  window.claude = { use: async (n) => has[n] ?? null };
  const real = window.fetch.bind(window);
  window.fetch = (u, ...a) => {
    const m = String(u).match(/\/_blob\/([^/?#]+)/),
      b = m && window.__ASSETS[m[1]];
    return b ? Promise.resolve(new Response(b)) : real(u, ...a);
  };
}
