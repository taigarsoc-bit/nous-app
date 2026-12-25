// window.claude de probă: o bază de date în memorie și răspunsuri inventate, ca pagina să poată fi testată fără Claude.
// Un test poate pune un răspuns al lui cu window.__ANSWER(cerere) și poate face o scriere să pice cu window.__NOSAVE(cale, date)
// sau s-o întârzie cu window.__INCET milisecunde.
// window.__SLOWGET = câte milisecunde ține o căutare în baza de date; -1 = nu răspunde niciodată.
{
  const Q = new URLSearchParams(location.search),
    MODE = Q.get("sm") || "ok",
    DB = (window.__DB = window.__DB || {});
  /* ca în claude.ai: ce vine din bază nu se poate schimba pe loc */
  const freeze = (v) => {
    if (v && typeof v === "object") Object.values(v).forEach(freeze);
    return Object.freeze(v);
  };
  const clone = (v) => JSON.parse(JSON.stringify(v)),
    subs = [];
  /* ca în claude.ai: un update se unește cu ce era, și înăuntrul obiectelor; listele se înlocuiesc întregi */
  const whole = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  const merge = (was, now) => {
    for (const [k, v] of Object.entries(now))
      was[k] = whole(v) && whole(was[k]) ? merge(was[k], v) : v;
    return was;
  };
  window.__CALLS = [];
  window.__PROMPTS = [];
  window.__TURNS = [];
  window.__WRITES = [];
  window.__ASSETS = {};
  window.__resume = false;
  window.__LIVE = 0;
  window.__MAXLIVE = 0;
  const one = (c, i) => ({
    id: i,
    exists: !!DB[c]?.[i],
    data: () => (DB[c]?.[i] ? freeze(clone(DB[c][i])) : undefined),
    metadata: { fromCache: false },
  });
  /* q = ce se caută, ordinea și câte se cer; un document fără câmpul după care se ordonează vine la urmă */
  const all = (c, q = {}) => {
    const by = (i) => DB[c][i][q.by],
      ids = Object.keys(DB[c] || {}).filter((i) => !q.has || DB[c][i][q.has[0]] === q.has[1]);
    if (q.by)
      ids.sort((a, b) =>
        by(a) == null || by(b) == null
          ? (by(a) == null) - (by(b) == null)
          : (by(a) < by(b) ? -1 : by(a) > by(b) ? 1 : 0) * (q.dir === "desc" ? -1 : 1),
      );
    return {
      docs: ids.slice(0, q.n || ids.length).map((i) => one(c, i)),
      metadata: { fromCache: false },
    };
  };
  const fire = (c) =>
    subs
      .filter((s) => s.c === c)
      .forEach((s) => setTimeout(() => s.cb(s.i ? one(c, s.i) : all(c, s.q)), 5));
  const write = (path, v) => {
    if (window.__NOSAVE?.(path, v)) throw { code: "unavailable", message: "fără net" };
  };
  const doc = (path) => {
    /* „data/users/eu/carnet-2026-01”: documentul e ultima bucată, restul e colecția */
    const at = path.lastIndexOf("/"),
      [c, i] = [path.slice(0, at), path.slice(at + 1)];
    return {
      get: async () => one(c, i),
      set: async (v) => {
        if (window.__INCET) await new Promise((r) => setTimeout(r, window.__INCET));
        if (MODE === "nosave" && c === "ads" && !window.__resume)
          throw { code: "unavailable", message: "baza de date nu răspunde" };
        if (new Blob([JSON.stringify(v)]).size > 262144)
          throw { code: "too_large", message: "document prea mare" };
        write(path, v);
        (DB[c] ??= {})[i] = clone(v);
        window.__WRITES.push("set " + path);
        fire(c);
      },
      update: async (v) => {
        write(path, v);
        if (!DB[c]?.[i]) throw { code: "not_found", message: "nu există" };
        merge(DB[c][i], clone(v));
        window.__WRITES.push("update " + path);
        fire(c);
      },
      delete: async () => {
        write(path);
        if (DB[c]) delete DB[c][i];
        window.__WRITES.push("delete " + path);
        fire(c);
      },
      onSnapshot: (cb) => {
        subs.push({ c, i, cb });
        setTimeout(() => cb(one(c, i)), 10);
        return () => {};
      },
    };
  };
  const collection = (c, q = {}) => ({
    orderBy: (by, dir) => collection(c, { ...q, by, dir }),
    limit: (n) => collection(c, { ...q, n }),
    where: (k, _, v) => collection(c, { ...q, has: [k, v] }),
    onSnapshot: (cb, no) => {
      if (window.__NOREAD?.includes(c)) {
        setTimeout(() => no?.({ code: "permission_denied", message: "nu ai voie" }), 10);
        return () => {};
      }
      const sub = { c, q, cb: (v) => subs.includes(sub) && cb(v) };
      subs.push(sub);
      setTimeout(() => sub.cb(all(c, q)), 10);
      return () => void subs.splice(subs.indexOf(sub) >>> 0, 1);
    },
    get: async () => {
      const ms = window.__SLOWGET || 0;
      if (ms) await new Promise((r) => ms > 0 && setTimeout(r, ms));
      return all(c, q);
    },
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
  /* ce se întâmplă în capul omului, pornind de la un rând care chiar e în material */
  const brain = (row = "", first, last) => ({
    cap: [
      {
        clipa: "prima clipă",
        moment: "opreste",
        vezi: row,
        ce: "aude o întrebare",
        fiindca: "e prima vorbă",
        lege: first,
      },
      {
        clipa: "la sfârșit",
        moment: "ramane",
        vezi: row,
        ce: "uită repede",
        fiindca: "nu vede nimic al lui",
        lege: last,
      },
    ],
    ramane: "o întrebare de la școală",
  });
  const numbered = (p) => [...p.matchAll(/^(\d+)\. (.*)$/gm)].map((m) => [+m[1], m[2]]);
  /* Reclame, produse, poze, pagini și orice altceva: orice întrebare despre ele aduce materialul între <material> și
     </material>. Setul pentru Google are dinadins și rânduri prea lungi, inventate, repetate sau strigate. */
  const G_SET = {
    titluri: [
      "Rucsac de oraș, 20 de litri",
      "Rucsac cu loc de laptop",
      "Laptopul stă separat de haine",
      "Rucsac de oraș de 20 de litri",
      "119 lei, livrarea costă 19 lei, plata la curier",
      "Rucsac de oraș cu un buzunar separat pentru laptopul tău",
      "Peste 5.000 de clienți",
      "Alege culoarea pe site",
      "CUMPĂRĂ ACUM!!!",
      "Pentru drumul la birou",
      "și livrare rapidă",
      "Fermoar <b>dublu</b>",
      "Comandă rucsacul de pe site",
    ],
    descrieri: [
      "Rucsac de oraș de 20 de litri, cu un loc separat pentru laptop. Comandă de pe site.",
      "Costă 119 lei, iar livrarea costă 19 lei. Vezi pe site mărimile în centimetri, pozele cu rucsacul purtat și culorile.",
      "Garantat 10 ani sau banii înapoi, oricând.",
      "Laptopul stă separat de haine și scoți ce ai nevoie fără să golești rucsacul.",
    ],
  };
  const down = (mode) => MODE === mode && !window.__resume;
  /* loviturile numite în întrebare, plus una inventată: pagina o aruncă */
  const hits = (p) => [
    ...[...p.matchAll(/^- \[([a-z0-9-]+)\] .* Moale: /gm)].slice(0, 2).map((m) => m[1]),
    "lovitura-inventata",
  ];
  /* privirea, clipă cu clipă: dovada e din text sau din imagine, iar legea se potrivește clipei */
  const seen = (quote, images) =>
    [
      ["opreste", "marime-si-centru", "ochiul cade pe primul rând", "e cel mai mare", false],
      ["vrea", "concret", "nu vede lucrul cu ochii minții", "vorbele sunt largi", false],
      ["face", "frictiune", "știe ce are de făcut", "pasul e scris la capăt", true],
    ].map(([moment, lege, ce, fiindca, bine], i) => ({
      clipa: ["prima clipă", "apoi", "la capăt"][i],
      moment,
      vezi: images ? "În imagine: rucsacul, mare, în mijloc" : quote,
      ce,
      fiindca,
      lege,
      fa: "pune lucrul în prim-plan",
      bine,
      ...(images ? { i: 1, x: 50, y: 30 + 20 * i } : {}),
    }));
  /* cum începe al doilea loc din care se cer variantele (magazin, mesaj, anunț, poză fără cuvinte) */
  const SECOND = [
    "din ce pățește omul azi, fără lucrul ăsta",
    "din cât de ușor îi e acum",
    "cu faptul care îl face să te creadă",
    "cu ce are numai lucrul ăsta",
  ];
  /* Omul care alege orb: litera variantei care are în ea vorbele cerute. Un test alege altele cu window.__PICK. */
  const PICKS = ["mâinile libere", "au iar unde să se joace"];
  const pickAnswer = (p) => {
    if (down("pickfail")) throw { code: "upstream_error", message: "x" };
    const L = [...p.matchAll(/<varianta litera="([A-F])">\n([^]*?)\n<\/varianta>/g)].map((m) => ({
        lit: m[1],
        t: m[2],
      })),
      want = window.__PICK ? [window.__PICK] : PICKS,
      won = L.find((x) => want.some((w) => x.t.includes(w))) || L[0],
      other = L.find((x) => x !== won);
    return {
      castiga: won.lit,
      cat: "clar",
      oprit: "drumul la birou",
      vreau: { litera: won.lit, ce: "m-am văzut pe drum" },
      fura: [{ litera: other.lit, rand: other.t.split("\n")[0] }],
      moale: "nu știu cât de mare e",
      ai_spune: "încape laptopul și atât",
      nu_cred: [{ litera: other.lit, ce: "sună a reclamă" }],
    };
  };
  const adAnswer = (p, o) => {
    const S = numbered(p.slice(p.lastIndexOf("<material>"), p.lastIndexOf("</material>"))),
      quote = S.length ? S.at(-1)[1].split(" ").slice(0, 8).join(" ") : "";
    if (p.startsWith("Ești de partea celui care a făcut materialul de mai jos")) {
      if (down("lookfail")) throw { code: "upstream_error", message: "x" };
      const ids = [...p.matchAll(/^(r\d+)\. /gm)].map((m) => m[1]);
      const verdict = (id, i) =>
        id === "r27"
          ? { r: "NU", citat: quote, de_ce: "Nu ai scris ce dovadă ai. Scoate laudele." }
          : id === "r31" || id === "r33"
            ? { r: "DA", citat: "nimic", de_ce: "Nu apare așa ceva." }
            : id === "r30"
              ? { r: "NA", citat: "", de_ce: "Nu vorbește de niciun pericol." }
              : id === "r11"
                ? { r: "DA", citat: "vorbe care nu sunt nicăieri în text", de_ce: "Sună bine." }
                : o.images && i % 2
                  ? {
                      r: "DA",
                      citat: "În imagine: rucsacul, mare, în mijloc",
                      de_ce: "Se vede clar.",
                    }
                  : { r: "DA", citat: quote, de_ce: "Scrie limpede." };
      const r = {
        ...(o.images
          ? { vad: "Un rucsac gri pe un birou, lângă un laptop.", oameni: MODE === "people" }
          : {}),
        ...(p.includes('"texte":[…]')
          ? {
              texte:
                MODE === "notext"
                  ? []
                  : [
                      {
                        i: 1,
                        t: "Laptopul are locul lui",
                        rand: "Laptopul are",
                        lat: 60,
                        fg: "#ffffff",
                        bg: "#1a3c5e",
                        main: true,
                      },
                      {
                        i: 1,
                        t: "ofertă valabilă doar online",
                        rand: "ofertă valabilă doar online",
                        lat: 30,
                        fg: "#999",
                        bg: "#aaaaaa",
                      },
                    ],
            }
          : {}),
        ...(p.includes('"citit":"…"')
          ? {
              citit: !p.includes("pentru magazinul lui mic")
                ? "Sâmbătă, la 10, curățăm curtea blocului.\nScrie „vin” până vineri seara."
                : "Rucsac de oraș, 20 de litri.\nCostă 119 lei, livrarea 19 lei.",
            }
          : {}),
        reguli: Object.fromEntries(ids.map((id, i) => [id, verdict(id, i)])),
        cap: seen(quote, o.images),
        ramane: "un rucsac pe un birou",
      };
      const text = JSON.stringify(r);
      if (down("lookcut")) throw { code: "invalid_json", text: text.slice(0, text.length * 0.7) };
      if (MODE === "prose") throw { code: "invalid_json", text: `Sigur, iată:\n${text}\nSpor!` };
      return r;
    }
    if (/^Citești (?:materialul|un material înainte)/.test(p)) {
      if (down("claimsfail")) throw { code: "invalid_json", message: "x", text: "nu e json" };
      return {
        afirmatii: [
          {
            ce: "ține 10 ani",
            p: 1,
            fel: "rezultat",
            dovada_ceruta: "un test de uzură",
            risc: "mare",
            are_dovada: null,
            cum_o_spui: "Garantat 10 ani.",
          },
          {
            ce: "poliester de 600D <b>gros</b>",
            p: 2,
            fel: "din ce e făcut",
            dovada_ceruta: "fișa materialului",
            risc: "mediu",
            are_dovada: "fișa de la furnizor",
            cum_o_spui: null,
          },
          {
            ce: "se vede gri",
            p: null,
            fel: "ce arată imaginea",
            dovada_ceruta: "poza reală",
            risc: "mic",
            are_dovada: null,
            cum_o_spui: null,
          },
          {
            ce: "încape un laptop",
            p: 1,
            fel: "rezultat",
            dovada_ceruta: "mărimea buzunarului",
            risc: "mediu",
            are_dovada: null,
            cum_o_spui: "Are un buzunar pentru laptop.",
          },
        ],
      };
    }
    if (/^Ajuți un (?:magazin mic|om) să-și repare/.test(p)) {
      if (down("advfail")) throw { code: "invalid_json", message: "x", text: "nimic" };
      const law = [...p.matchAll(/^- \[(r\d+)\]/gm)].map((m) => m[1]);
      return {
        advice: [
          {
            dupa: "practica",
            what: "Lasă un rând liber",
            sentence: null,
            original: null,
            rewrite: null,
            why: "Se citește mai ușor.",
          },
          {
            dupa: "p1",
            what: "Scoate „ține 10 ani”",
            sentence: 1,
            original: "x",
            rewrite: "Ține 25 de ani.",
            why: "N-ai dovada.",
          },
          {
            dupa: "studiu-inventat",
            what: "Pune roșu",
            sentence: null,
            original: null,
            rewrite: null,
            why: "Vinde.",
          },
          ...(law.length
            ? [
                {
                  dupa: law[0],
                  what: "Repară întâi legea",
                  sentence: 1,
                  original: S[0]?.[1] || null,
                  rewrite: "Rucsac de oraș, 119 lei.",
                  why: "Omul se simte păcălit.",
                },
              ]
            : []),
        ],
      };
    }
    if (p.startsWith("Ești cel mai bun fotograf de produse")) {
      if (down("adrewfail")) throw { code: "upstream_error", message: "x" };
      return {
        om: "Cineva care merge pe jos la birou și caută un rucsac.",
        pastreaza: ["Fundalul simplu."],
        schimba: ["Pune rucsacul mai aproape.", "Scoate eticheta de pe poză."],
        poze: [
          {
            ce: "rucsacul întreg, din față",
            cum: "Pe o foaie albă, lângă fereastră.",
            de_ce: "Arată ce primește omul.",
          },
          {
            ce: "rucsacul în spatele cuiva",
            cum: "De la doi metri, la nivelul umărului.",
            de_ce: "Arată cât e de mare.",
          },
        ],
        poza: "Cineva merge pe stradă cu rucsacul pe umăr, văzut de aproape.",
        cutie: [20, 25, 80, 90],
        prinde: "Ochiul cade pe rucsac, nu pe masă, și îl vede purtat.",
        lege: "marime-si-centru",
        pasi: [{ pas: 1, nou: "Apropie-te până rucsacul ține jumătate din poză", mana: true }],
        ramane: "un rucsac purtat pe umăr",
        proba: "Ține telefonul la un braț distanță. Vezi din prima ce e?",
      };
    }
    if (p.startsWith("Ești cel mai bun om de reclame pe Google")) {
      if (down("adrewfail")) throw { code: "upstream_error", message: "x" };
      const law = (p.match(/\[(lege:[a-z0-9-]+)\]/) || [])[1] || null;
      return {
        titluri: G_SET.titluri.map((t, i) => ({
          t,
          ideea: i % 3 ? "un fapt despre rucsac" : "ce e și cât e de mare",
          lege: i === 1 ? law : i === 2 ? "lege:nu-exista" : null,
        })),
        descrieri: G_SET.descrieri.map((t) => ({ t, ideea: "ce e și ce face omul", lege: null })),
        fixeaza: [
          { rand: "t1", loc: "titlul 1", de_ce: "Fără el nu se înțelege ce vinzi." },
          { rand: "t6", loc: "titlul 2", de_ce: "Rândul ăsta a fost aruncat." },
          { rand: "d1", loc: "titlul 1", de_ce: "O descriere nu stă în locul unui titlu." },
        ],
        om: "Cineva care caută un rucsac de laptop și nu știe cât costă.",
        lovituri: hits(p),
        testeaza: { ce: "Titlul cu prețul, față de titlul cu laptopul.", de_ce: "Afli ce caută." },
        lipsesc: ["câți ani de garanție", "din ce material e"],
        scos: ["„doar azi”: n-ai confirmat că oferta se termină"],
      };
    }
    if (p.startsWith("Titlurile și descrierile unei reclame din căutarea Google sunt gata"))
      return {
        scurte: ["Buzunar pentru laptop", "Încape în 20 de litri", "Retur în 60 de zile"],
        linkuri: [
          {
            t: "Mărimi și litri",
            d: ["Are 20 de litri", "Laptopul stă separat"],
            pagina: "mărimi",
          },
          { t: "Livrare și plată", d: ["Livrarea costă 19 lei", ""], pagina: "livrare" },
        ],
      };
    if (p.startsWith("Completezi setul de titluri")) {
      if (down("morefail")) throw { code: "upstream_error", message: "x" };
      return {
        titluri: [
          "Vezi pozele rucsacului",
          "Haine și laptop, separat",
          "Încape un laptop de 15 inch",
          "Livrare 19 lei",
        ].map((t) => ({ t, ideea: "încă un fapt", lege: null })),
        descrieri: [],
      };
    }
    /* o minciună despărțită prin virgulă se taie; una în care stă prețul ia cu ea toată varianta */
    const price = (t) =>
      down("badmain")
        ? "119 lei au plătit cei 5.000 de clienți."
        : `${t}${down("badcut") ? ", ca la cei 5.000 de clienți" : ""}.`;
    const writes = /^Ești cel mai bun om de (scris|reclamă) pe care/.exec(p),
      final = !!writes && p.includes("O faci să prindă și mai tare");
    if (writes && !final && SECOND.some((t) => p.includes(t))) {
      if (down("adrewfail")) throw { code: "upstream_error", message: "x" };
      return {
        om: "Cineva care n-are timp de pierdut.",
        variante: [
          writes[1] === "scris"
            ? {
                ideea: "Curtea arată altfel în două ore.",
                titlu: "Frunzele nu pleacă singure",
                text: "Sâmbătă, la 10, curățăm curtea. Mănușile le aducem noi.",
                cerere: "Scrie „vin” aici.",
              }
            : {
                ideea: "Nu mai cauți laptopul printre haine.",
                lovituri: hits(p),
                titlu: "Laptopul nu mai stă printre haine",
                text: `Rucsac de oraș, 20 de litri. ${price("119 lei, livrarea 19 lei")}`,
                cerere: "Comandă de pe site.",
              },
        ],
        scos: [],
      };
    }
    if (writes && !final && writes[1] === "scris") {
      if (down("adrewfail")) throw { code: "upstream_error", message: "x" };
      return {
        om: "Un vecin cu un copil mic, care ar vrea o curte curată, dar are treabă sâmbăta.",
        tare: "sâmbătă la 10 facem curățenie în curte",
        idei: ["copiii în curte", "două ore"],
        variante: [
          {
            ideea: "Sâmbătă strângem frunzele, în două ore.",
            lovituri: hits(p),
            titlu: "Sâmbătă, la 10, curățăm curtea blocului",
            text: "Strângem frunzele și vopsim băncile. Ținem două ore, cu cine vine.\nMănușile le aducem noi.",
            cerere: "Scrie „vin” aici, până vineri seara.",
          },
          {
            ideea: "Copiii au iar unde să se joace.",
            lovituri: [],
            titlu: "Copiii au iar unde să se joace",
            text: "Sâmbătă, la 10, curățăm curtea. Mănușile le aducem noi.",
            cerere: "Scrie „vin” aici.",
          },
          {
            ideea: "Au venit deja mulți.",
            titlu: null,
            text: "Au venit deja 40 de vecini anul trecut. Sâmbătă, la 10, curățăm curtea.",
            cerere: null,
          },
        ],
        scos: ["„cine nu vine nu e om”: îl face pe om de rușine"],
      };
    }
    if (writes && !final) {
      if (down("adrewfail")) throw { code: "upstream_error", message: "x" };
      return {
        om: "Cineva care merge pe jos la birou, cu laptopul în mână.",
        tare: "Ține laptopul separat de haine.",
        idei: ["laptopul în mână", "locul lui"],
        variante: [
          {
            ideea: "Laptopul stă la locul lui, separat de haine.",
            lovituri: hits(p),
            titlu: "Unde stă laptopul tău acum?",
            text: `Rucsac de oraș, 20 de litri. Laptopul stă separat de haine.\n${price("119 lei, livrarea costă 19 lei")}`,
            cerere: "Comandă de pe site.",
          },
          {
            ideea: "Mergi la birou cu mâinile libere.",
            lovituri: hits(p),
            titlu: "Pleci la birou cu mâinile libere",
            text: `Rucsac de oraș, 20 de litri. ${price("119 lei, livrarea 19 lei")}`,
            cerere: "Comandă de pe site.",
          },
          {
            ideea: "Îl poartă deja mulți.",
            titlu: "Îl poartă deja mulți",
            text: "Peste 5.000 de clienți mulțumiți îl poartă zilnic.",
            cerere: "Comandă de pe site.",
          },
        ],
        scos: ["„doar azi”: n-ai confirmat că oferta se termină"],
      };
    }
    if (final) {
      if (down("finalfail")) throw { code: "upstream_error", message: "x" };
      const own = p.includes("A CÂȘTIGAT CHIAR TEXTUL AUTORULUI"),
        any = writes[1] === "scris";
      const r = {
        ...(any
          ? {
              ideea: "Copiii au iar unde să se joace.",
              titlu: "Sâmbătă, la 10, curățăm curtea blocului",
              text: "Copiii au iar unde să se joace. Ținem două ore, cu cine vine.\nMănușile le aducem noi.",
              cerere: "Scrie „vin” aici, până vineri seara.",
            }
          : {
              ideea: "Laptopul are locul lui, iar tu ai mâinile libere.",
              titlu: "Laptopul are locul lui",
              text: "Pleci la birou cu mâinile libere.\nRucsac de oraș, 20 de litri. Laptopul stă separat de haine.\nFermoarul nu lasă apa să intre.\n119 lei, livrarea costă 19 lei. Garanția: [de completat: câte luni].",
              cerere: "Comandă de pe site.",
            }),
        lovituri: hits(p),
        ...(p.includes('"jos":"…"')
          ? { jos: "Husa se scoate și se spală.\nRetur la magazin." }
          : {}),
        schimbat: ["Începe cu drumul la birou, nu cu „premium”."],
        lipsesc: ["ce mărime de laptop încape"],
        ...(p.includes('"text_pe_imagine":"…"')
          ? {
              imagine: any
                ? null
                : {
                    pastreaza: ["Biroul luminos."],
                    schimba: ["Mută textul pe perete."],
                    text_pe_imagine: "Laptopul are locul lui",
                  },
            }
          : {}),
      };
      if (own) r.schimbat = ["Am scos „premium”."];
      if (down("finalbad"))
        r.text = r.text.replace("119 lei,", "119 lei, ca la cei 5.000 de clienți,");
      return r;
    }
    /* fișa: citează primul rând al variantei noi, ca pagina să-l poată găsi în ea */
    if (p.startsWith("Stai lângă cineva care a făcut materialul de mai jos")) {
      if (down("fisafail")) throw { code: "upstream_error", message: "x" };
      const first = (p.split(/\nVARIANTA NOUĂ[^\n]*:\n/)[1] || "").split("\n")[0];
      return {
        prinde: `Citește „${first}” și se vede în ea.`,
        lege: "concret",
        pasi: [
          { pas: 1, nou: `Ochiul cade pe „${first}”`, mana: false },
          { pas: 2, nou: "Pune lângă ea o poză cu lucrul în mână", mana: true },
          null,
        ],
        ramane: "lucrul lui, în mâna cuiva",
        bun: [],
        intreb: { q: "Câți litri are?", rand: "Încap ___ litri.", dupa: first },
        proba: "Umple-l cu sticle de un litru și numără-le.",
      };
    }
    if (p.startsWith("Citești cu ochii celui care ar putea cere dovada")) {
      if (down("extrafail")) throw { code: "upstream_error", message: "x" };
      const n = (p.slice(p.indexOf("RÂNDURILE:")).match(/^\d+\. /gm) || []).length;
      return {
        variante: Array.from({ length: n }, (_, i) => ({
          i: i + 1,
          plus: i
            ? []
            : [
                { ce: "nu lasă apa să intre", de_ce: "n-ai scris că ține la apă" },
                { ce: "vorbe care nu sunt acolo", de_ce: "x" },
              ],
        })),
      };
    }
    if (p.includes("simulator de public")) {
      if (down("adpanelfail") && p.includes("p51:"))
        throw { code: "invalid_json", message: "x", text: "nu e json" };
      const why = ["altcuiva", "neclar", "incredere", "motiv inventat"];
      return {
        p: [...p.matchAll(/^(p\d+):/gm)].map((m, i) => ({
          id: m[1],
          stop: i % 3 === 0,
          click: i % 12 === 0,
          m: why[i % 4],
          why: i % 3 ? "nu caut rucsac" : "încape laptopul",
        })),
      };
    }
  };
  /* Un text cerut în chat: trei variante (la „trei titluri”, mai multe), una cu fapte inventate; omul care alege orb o ia pe cea
     cu întrebare, varianta finală o ascute și lasă un rând strâmb, iar cine o citește cu voce tare îl spune simplu. „Al meu e bun”
     face să câștige textul autorului. */
  const DRAFTS = [
    ["Rucsacul care ține laptopul departe de haine.", "Laptopul stă separat de haine"],
    ["Unde stă laptopul tău când plouă?", "Știi unde stă laptopul tău când plouă?"],
    ["Peste 5.000 de clienți mulțumiți îl poartă.", "Îl poartă deja mulți"],
    ["Ai mâinile libere până la birou.", "Pleci la birou cu mâinile libere"],
    ["Scoți pixul fără să golești rucsacul.", "Scoți ce ai nevoie dintr-o mișcare"],
    ["Încape un pulover și tot se închide.", "Încape și puloverul"],
  ];
  const wroteAnswer = (p) => {
    /* cererile astea pomenesc și ele <material>, iar cine alege orb e întrebat la fel și în filtre: le recunosc înaintea lor */
    if (
      !/^Scrii în locul unui autor|^Faci varianta finală a textului cerut|; unde scrie „de completat”, autorul|^Citești (?:un text scris|\d+ (?:de )?texte scrise) pentru/.test(
        p,
      )
    )
      return undefined;
    const said = (window.__SAY || []).find(([part]) => p.includes(part));
    if (said) return said[1];
    const hits = [...p.matchAll(/^- \[([a-z0-9-]+)\]/gm)].map((m) => m[1]);
    if (p.startsWith("Scrii în locul unui autor")) {
      if (down("draftfail")) throw { code: "upstream_error", message: "x" };
      const n = +/"variante": exact (\d+)/.exec(p)[1],
        has = p.includes("<acum>\n");
      return {
        om: "Om grăbit, care merge pe jos la birou și se teme de ploaie.",
        tare: has ? "Laptopul stă separat de haine." : null,
        variante: DRAFTS.slice(0, n).map(([text, ideea], i) => ({
          ideea,
          lovituri: [hits[i % hits.length], "lovitura-inventata"],
          text: n > 3 ? text : `${text}\n119 lei, livrarea 19 lei.`,
        })),
        scos: /recenzii|mai sunt doar/.test(
          p.slice(p.indexOf("<mesaj>\n"), p.indexOf("\n</mesaj>")),
        )
          ? "În loc de recenzii inventate ai o întrebare la care omul răspunde în gând: rămâi de crezut."
          : null,
      };
    }
    if (p.startsWith("Ești omul de mai jos")) {
      if (down("omfail")) throw { code: "rate_limited", message: "limită" };
      const L = [...p.matchAll(/<varianta litera="([A-Z])">\n([^]*?)\n<\/varianta>/g)],
        by = (part) => L.find((x) => x[2].startsWith(part))?.[1],
        win = by("Al meu e bun") || by("Unde stă laptopul") || "A",
        rest = L.map((x) => x[1]).filter((x) => x !== win);
      return {
        castiga: win,
        cat: "clar",
        oprit: "Unde stă laptopul tău",
        vreau: { litera: win, ce: "m-am văzut în ploaie" },
        fura: [{ litera: rest[0], rand: L.find((x) => x[1] === rest[0])[2].split("\n")[0] }],
        strambe: ["119 lei, livrarea 19 lei."],
        moale: "nu știu cât încape",
        ai_spune: "încape și un pulover",
        nu_cred: [{ litera: rest.at(-1), ce: "sună a reclamă" }],
        ...(p.includes('"ordinea"') ? { ordinea: [win, ...rest] } : {}),
      };
    }
    const T = [...p.matchAll(/<text(?: nume="[^"]+")?>\n([^]*?)\n<\/text>/g)].map((m) => m[1]);
    if (p.startsWith("Faci varianta finală a textului cerut")) {
      if (down("finalfail")) throw { code: "upstream_error", message: "x" };
      const first = /câștigat textul autorului/.test(p) ? T[0] : T.find((x) => /Unde stă/.test(x));
      return /"texte": exact (\d+)/.test(p)
        ? { texte: T.map((text) => ({ text, ideea: "" })) }
        : {
            text: `${first || T[0]}\nUn pulover și el încape.\nAjunge: [de completat: în câte zile].`,
            ideea: "Știi unde stă laptopul tău când plouă?",
          };
    }
    if (down("tellfail")) throw { code: "rate_limited", message: "limită" };
    /* legile loviturii a doua, ca să se vadă că sub rând stă cea aleasă, nu prima */
    const laws = (i) =>
      (/ Legi: ([a-z0-9, -]+)$/.exec(
        p.split("\n").find((l) => l.startsWith(`- [${hits[i]}]`)) || "",
      ) || ["", ""])[1]
        .split(", ")
        .filter(Boolean);
    return {
      strambe: [
        { rand: "Un pulover și el încape.", simplu: "Încape și un pulover." },
        { rand: "un rând care nu e în text", simplu: "Altceva." },
      ],
      in_plus: [],
      lovituri: [hits[1]],
      face: "Se oprește la întrebarea din primul rând și își vede laptopul în ploaie",
      schimbat: ["Începe cu o întrebare."],
      lipsesc: ["câți ani ține", "din ce material e"],
      cap: ["opreste", "vrea", "face"].map((moment, i) => ({
        moment,
        acum: p.includes("<acum>\n") && !i ? "Vede un preț și trece mai departe." : null,
        nou: [
          "Caută răspunsul în gând.",
          "Se vede în ploaie, cu laptopul uscat.",
          "Scrie un cuvânt.",
        ][i],
        lovitura: hits[i],
        lege: laws(i).at(-1) ?? null,
      })),
    };
  };
  /* acasă: ce e, care legi, răspunsul din chat, ce e de ținut minte. `ask` = ultimul mesaj al omului */
  const homeAnswer = (p, o, ask) => {
    const msg = p.slice(p.lastIndexOf("<mesaj>") + 7, p.lastIndexOf("</mesaj>")).trim();
    if (p.startsWith("Ești la intrarea în Nous")) {
      const fel = /împărțite sub \d+ (?:de )?titluri/.test(p)
        ? "film"
        : /−40%|Comandă/.test(msg)
          ? "reclama-text"
          : /frunza/i.test(msg)
            ? "clip"
            : /\?$/.test(msg)
              ? "intrebare"
              : o.images
                ? "poza-produs"
                : "postare";
      return {
        fel,
        nume: { clip: "Frunza toamna", intrebare: "Întrebarea" }[fel] || "Rucsac de oraș",
        ce: /clip|intrebare/.test(fel) || !/rucsac/i.test(msg) ? null : "rucsac de oraș",
        cerere: null,
        felul: fel === "clip" ? "educativ" : null,
      };
    }
    if (/^Nous are \d+ (?:de )?legi din psihologie/.test(p))
      return {
        legi: /coș|livrare|preț|scurt|zis/.test(msg)
          ? ["cost-ascuns", "frictiune", "lege-inventata"]
          : [],
        reguli: /doar azi|am voie/i.test(msg) ? ["r22", "r999"] : [],
        material: /ai zis|mai scurt/.test(msg),
        cap: /în capul/.test(msg),
        ...(/scrie-mi|fă-l|titluri|mai scurtă|începutul/i.test(msg)
          ? {
              scrie: "text",
              cate: /trei titluri/.test(msg) ? 3 : 1,
              ce: /titluri/.test(msg) ? "titluri pentru o postare" : "o postare pentru rucsac",
              cui: "om care merge pe jos la birou",
              unde: "pe Facebook",
              clipa: "deruleaza",
              face: "Să comanzi",
              ...(/:\s*Al meu/.test(msg)
                ? { acum: "mesaj", de_la: "Al meu e", pana_la: "de haine." }
                : {
                    acum: /fă-l|începutul/i.test(msg) ? 1 : /scurtă/.test(msg) ? "material" : null,
                  }),
            }
          : { scrie: null }),
      };
    if (p.startsWith("Ești Nous:")) {
      const ids = [...p.matchAll(/^<lege id="([^"]+)"/gm)].map((m) => m[1]);
      if (/^- \[regula:r22\]/m.test(p))
        return "Doar dacă oferta chiar se termină azi [regula:r22] [regula:r1].\n\nCât de sigur: e în lege.";
      /* „ce face creierul”: pași în ordine, fiecare cu legea lui, ca pe fișă */
      if (p.includes("CE CERE ACUM: ce face creierul"))
        return `După o secundă îi rămâne: „119 lei”.\n\n- **„119 lei”:** ochiul merge aici întâi, fiindcă e cifra cea mai mare [lege:${ids[0]}]. Merge deja, păstrează prețul sus.\n- **„Rucsac de oraș”:** mintea caută la ce îi folosește și nu găsește, fiindcă scrie doar ce e (părerea mea). Ca să ajungă la el: spune ce încape în el.\n- **„livrarea 19 lei”:** aici pleacă, fiindcă suma crește la final [lege:${ids[1] || ids[0]}]. Ca să ajungă la el: scrie totalul, 138 de lei.\n\n[[[Laptopul stă separat de haine.\nRucsac de oraș, 138 de lei cu livrare.]]]\n\nCât de sigur: legile țin, restul e ce văd eu aici.`;
      if (!ids.length)
        return "Nous nu are nicio lege despre asta. Ca practică, întreabă trei clienți.\n\nCât de sigur: e doar o părere.";
      return `Pleacă mai ales când suma crește la final [lege:${ids[0]}]. Livrarea apare târziu, iar omul se simte păcălit.\n\n- Scrie livrarea lângă preț${ids[1] ? ` [lege:${ids[1]}]` : ""}.\n- Arată **totalul** înainte de adresă.\n${/scrie|scurt|variant/i.test(ask) ? "\n[[[Rucsac de oraș, 20 de litri.\nLivrarea: [de completat: câți lei].]]]\n" : ""}\nCât de sigur: studiile sunt făcute pe magazine mari; la tine merită încercat.`;
    }
    if (p.startsWith("Omul îi spune lui Nous"))
      return {
        pe_scurt: "Pozele cu produsul în mână aduc mai multe întrebări decât cele pe fundal alb.",
        segment: "reclame",
        sigur: "semn",
        de_ce: "Ai comparat postări deja publicate.",
        contra: null,
      };
  };
  const answer = (p, o, ask) => {
    if (p.startsWith("Ești omul de mai jos") && /reclame|primul ecran|pe care îl primești/.test(p))
      return pickAnswer(p);
    const ad = p.includes("<material>") ? adAnswer(p, o) : undefined;
    if (ad !== undefined) return ad;
    /* un test poate pune el răspunsul: [ce scrie în cerere, ce răspunde Claude] */
    const said = (window.__SAY || []).find(([part]) => p.includes(part));
    if (said) return said[1];
    const home = homeAnswer(p, o, ask);
    if (home !== undefined) return home;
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
        ...brain(nums[0]?.[1], "gol-curiozitate", "pozitie-seriala"),
        capitole: cap,
        fire: [
          { ce: "caietul", p: 12, platit: 60 },
          { ce: "felinarul", p: 30, platit: null },
        ],
        varfuri: [
          { p: 20, ce: "sub ponton e numai nămol" },
          { p: 34, ce: "plugul cade într-o gaură cât o casă" },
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
    /* Deschiderea și finalul filmului de probă: câte trei variante, dintre care una inventează o cifră; omul o alege pe cea cu
       pontonul și pe cea cu caietul, oricare le-ar fi litera; varianta finală le duce la capăt, iar scena de pe ponton merge mai
       departe la locul ei. */
    if (/^Scrii (?:deschiderea|finalul)[^.]* unui film lung de YouTube/.test(p)) {
      if (down("openfail")) throw { code: "upstream_error", message: "x" };
      const hit = (p.match(/^- \[([a-z0-9-]+)\]/m) || [])[1];
      return {
        om: "Cineva căruia îi plac poveștile cu sate. Iese dacă aude o introducere.",
        tare: "Dimineața, un copil a mers prin mijloc fără să se ude la genunchi.",
        deschideri: [
          {
            ideea: "Un om pune piciorul pe ponton și sub el e numai nămol",
            lovituri: [hit, "lovitura-inventata"],
            din: [18, 19, 20],
            text: "La cinci dimineața, Toma pune piciorul pe ponton. Pontonul se lasă într-o parte. Sub el e numai nămol.\n\nSeara, apa era la locul ei.",
          },
          {
            ideea: "Apa din fântâna ta poate veni dintr-un lac plecat",
            lovituri: [],
            din: [12],
            text: "Dacă ai apă la fântână, povestea asta te privește. Un sat întreg s-a trezit fără lac, într-o dimineață.",
          },
          {
            ideea: "Un lac a înghițit oameni",
            lovituri: [],
            din: [],
            text: "Au dispărut 312 oameni într-o singură noapte. Nimeni nu i-a mai văzut.",
          },
        ],
        finaluri: [
          {
            ideea: "Ai fi scris și tu în caiet?",
            lovituri: [],
            din: [55, 56],
            text: "Caietul lui Toma avea trei rânduri. Tu ce ai fi scris? Data viitoare, un sat care și-a mutat biserica pe roți.",
          },
          {
            ideea: "Mâine te uiți altfel în fântână",
            lovituri: [],
            din: [54],
            text: "Mâine, când ridici găleata din fântână, gândește-te de unde vine.",
          },
          { ideea: "Gol", lovituri: [], din: [], text: "" },
        ],
        scos: ["Descrierea satului: în loc, pontonul."],
      };
    }
    if (p.startsWith("Ești omul de mai jos") && /ale filmului/.test(p)) {
      if (down("omfail")) throw { code: "upstream_error", message: "x" };
      const V = [...p.matchAll(/<varianta litera="(\w)">\n([\s\S]*?)\n<\/varianta>/g)],
        by = (part) => (V.find((v) => v[2].includes(part)) || V[0])[1],
        win = by(MODE === "omulmeu" ? "s-a trezit fără lac. Bărcile" : "Toma pune piciorul"),
        [a, b] = /ultimele cuvinte/.test(p)
          ? [by("Caietul lui Toma"), by("găleata")]
          : [win, by("fără lac, într-o")];
      return {
        castiga: a,
        cat: "clar",
        oprit: "vorba despre nămol",
        vreau: { litera: a, ce: "vreau să aflu unde s-a dus apa" },
        fura: [{ litera: b, rand: "un rând care nu e nicăieri" }],
        moale: "ultima propoziție",
        ai_spune: "și apoi nimic",
        nu_cred: [{ litera: b, ce: "sună a sfat" }],
      };
    }
    if (p.startsWith("Duci la capăt")) {
      if (down("lastfail")) throw { code: "upstream_error", message: "x" };
      const hit = (p.match(/^- \[([a-z0-9-]+)\]/m) || [])[1];
      return {
        deschidere: {
          text: "La cinci dimineața, Toma pune piciorul pe ponton. Pontonul se lasă într-o parte. Sub el e numai nămol. Unde dispare un lac într-o singură noapte?",
          ideea: "Un om calcă pe ponton și sub el nu mai e lac",
          lovituri: [hit],
          din: [18, 19, 20, 9],
          schimbat: ["Începe pe ponton, nu cu satul."],
        },
        final: {
          text: "Tu ce ai fi scris în caietul lui Toma? Data viitoare, un sat care și-a mutat biserica pe roți.",
          ideea: "Ai fi scris și tu în caiet?",
          lovituri: ["lovitura-inventata"],
          din: [55, 56],
          schimbat: ["Întrebarea stă prima."],
        },
        lipsesc: ["ce scria pe coperta caietului <b>exact</b>"],
      };
    }
    if (p.startsWith("Un film de YouTube a primit o deschidere nouă")) {
      if (down("seamfail")) throw { code: "upstream_error", message: "x" };
      return {
        raman: [],
        legatura: "În satul acela, omul se numea Toma și păzea bărcile.",
        reluare: { de_la: 18, pana_la: 20, text: "Așa a ajuns Toma pe pontonul acela." },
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
    if (p.startsWith("Faci titlul și coperta")) {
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
    // clipurile scurte și filmele: cererea a doua de variante și fișa
    if (p.startsWith("Ești cel mai bun om de clipuri scurte")) {
      const one = (ideea, cadru, text) => ({ ideea, cadru, proba: null, text, pe_ecran: [] });
      return {
        variante: [
          one("Frunza nu cade singură.", "O creangă goală.", "Cine a rupt frunza? Pomul."),
          one("Pomul bea mai puțin iarna.", "Un pahar gol.", "Pomul ține apa. Frunza pleacă."),
        ],
      };
    }
    if (p.startsWith("Stai lângă cineva care a făcut clipul"))
      return {
        /* citează doar ce e în varianta nouă, ca un răspuns bun */
        prinde: /VARIANTA NOUĂ[^]*Tragi de o frunză/.test(p)
          ? "La „Tragi de o frunză” îți vezi mâna pe ea."
          : "Își vede mâna pe o frunză.",
        lege: "gol-curiozitate",
        pasi: [{ pas: 1, nou: "se uită după frunza lui", mana: true }],
        ramane: "pomul care strânge apă",
        bun: ["„Un pădurar mi-a arătat asta” îl face să creadă."],
        intreb: null,
        proba: "Arată primele trei secunde cuiva, fără sunet.",
      };
    if (p.startsWith("Stai lângă cineva care a făcut filmul"))
      return {
        prinde: /DESCHIDEREA NOUĂ[^]*pune piciorul pe ponton/.test(p)
          ? "La „pune piciorul pe ponton” calci și tu în gol."
          : "Vede lacul gol și vrea să știe unde s-a dus.",
        lege: "gol-curiozitate",
        pasi: [{ pas: 1, nou: "calcă și el pe ponton, în gol", mana: true }],
        ramane: "lacul dispărut peste noapte",
        bun: [],
        taie: null,
        proba: "Pune primele 30 de secunde cuiva și oprește.",
      };
    if (p.startsWith("Mai jos e descrierea unui clip vertical"))
      return { sentences: ["Știi de ce cade frunza?", "Pomul se pregătește de iarnă."] };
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
        ...brain(numbered(p)[0]?.[1], "gol-curiozitate", "pozitie-seriala"),
      };
    if (p.startsWith("Ești un cititor atent de scripturi pentru clipuri"))
      return {
        ...Object.fromEntries(
          [...p.matchAll(/^(g\d+): /gm)].map(([, k], i) => [
            k,
            { r: i || p.includes("TEXTUL AUTORULUI") ? "DA" : "NU", p: 1, de_ce: "motiv de probă" },
          ]),
        ),
        ...(p.includes("TEXTUL AUTORULUI")
          ? {
              plus: [
                { ce: "Pomul își păstrează apa", de_ce: "n-ai spus că pomul face asta" },
                { ce: "vorbe care nu sunt acolo", de_ce: "x" },
              ],
            }
          : {}),
      };
    /* trei variante; a doua aduce dinadins o cifră pe care n-a scris-o nimeni */
    if (p.startsWith("Scrii clipuri scurte, verticale")) {
      const hit = (p.match(/^- \[([a-z0-9-]+)\]/m) || [])[1],
        one = (ideea, cadru, proba, text, pe_ecran = []) => ({
          ideea,
          lovituri: [hit, "lovitura-inventata"],
          cadru,
          proba,
          text,
          pe_ecran,
        });
      return {
        om: "Cineva care trece prin parc toamna și crede că vântul rupe frunzele.",
        oameni: ["o mamă în parc", "un șofer", "un elev", "o vecină bănuitoare", "un bunic"],
        tare: "Un pădurar mi-a arătat asta.",
        autor: { cadru: "O frunză căzută pe pământ.", proba: null },
        variante: [
          one(
            "Pomul își dă singur frunzele jos, ca să țină apa.",
            "O mână trage ușor de o frunză galbenă.",
            "Locul de unde a căzut frunza, închis.",
            "Tragi de o frunză galbenă și îți rămâne în mână. Zici că e vântul. Pomul i-a dat drumul, ca să-și păstreze apa.",
            ["Toamna, în parc", "Costă 700 de lei"],
          ),
          one(
            "Un pom dă jos mii de frunze.",
            "Un pom gol.",
            null,
            "Pomul ăsta a scăpat de 4.000 de frunze.",
          ),
          one(
            "Frunza cade fiindcă pomul se pregătește de iarnă.",
            "O frunză galbenă, aproape de cameră.",
            null,
            "Știi cine rupe frunza asta? Pomul. Așa își păstrează apa pentru iarnă, iar tu treci pe lângă el.",
          ),
        ],
        scos: ["Nimic din ce ai spus nu s-a pierdut."],
        nelamurit: ["Spui „se pregătește de iarnă”, dar clipul e din ianuarie."],
      };
    }
    /* cei cinci o iau mereu pe cea mai lungă, oricare i-ar fi litera; unul singur crede altfel */
    if (p.startsWith("Ești omul de mai jos, nu un specialist")) {
      const [best, ...rest] = [
          ...p.matchAll(/<varianta litera="(\w)">\n([^]*?)\n<\/varianta>/g),
        ].sort((a, b) => b[2].length - a[2].length),
        order = [best, ...rest].map((x) => x[1]);
      return {
        cinci: [1, 2, 3, 4, 5].map((om) => ({
          om,
          ordine: (om === 4 ? [...order].reverse() : order).join(""),
          fiindca: `Și eu trag de frunze, zice al ${om}-lea.`,
        })),
        castiga: best[1],
        cat: "clar",
        oprit: "mâna care trage de frunză",
        vreau: { litera: best[1], ce: "am vrut să văd cine are dreptate" },
        fura: rest.slice(0, 1).map((x) => ({ litera: x[1], rand: x[2].split("\n").at(-1) })),
        moale: "la mijloc spune prea repede",
        ai_spune: "Pomul le dă jos singur.",
        nu_cred: [{ litera: rest.at(-1)[1], ce: "sună a lecție", cati: 3 }],
      };
    }
    /* ultima mână: un singur loc schimbat, rândul cu apa, și unul care n-are voie să intre */
    if (p.startsWith("Faci varianta de filmat a unui clip")) {
      const n = +(/TEXTUL ALES[^]*?^(\d+)\. [^\n]*apa/m.exec(p) || [])[1],
        hit = (p.match(/^- ([a-z0-9-]+): /m) || [])[1];
      return {
        locuri: [
          { de_la: n, pana_la: n, nou: "Pomul își păstrează apa.", de_ce: "mai scurt" },
          { de_la: 2, pana_la: 2, nou: "Pică 9.000 de frunze pe zi.", de_ce: "o cifră" },
        ],
        ideea: "Pomul își lasă frunzele ca să țină apa.",
        vazut: [
          {
            la: "început",
            ce: "O mână trage ușor de o frunză galbenă.",
            scris: ["Toamna, în parc"],
          },
          { la: "mijloc", ce: "Locul de unde a căzut, de aproape.", scris: [] },
          { la: "altundeva", ce: "Un cadru fără loc." },
        ],
        lovituri: [hit],
        schimbari: ["Am strâns explicația."],
        lipsesc: ["Cum îl cheamă pe pădurar?"],
      };
    }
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
  const call = async (input, o = {}, json) => {
    /* o cerere e un text sau o listă de replici care începe și se termină cu omul */
    const turns = Array.isArray(input) ? input : [{ role: "user", content: input }],
      p = turns.map((t) => t.content).join("\n\n"),
      stopped = { code: "cancelled", message: "oprit" },
      pause = (ms) =>
        new Promise((yes, no) => {
          o.signal?.addEventListener("abort", () => no(stopped), { once: true });
          setTimeout(yes, ms);
        });
    if (
      [turns[0], turns.at(-1)].some((t) => t?.role !== "user") ||
      turns.some((t) => typeof t.content !== "string" || !t.content.trim())
    )
      throw { code: "invalid_request", message: "lista de replici nu e bună" };
    if (o.signal?.aborted) throw stopped;
    window.__LIVE++;
    window.__MAXLIVE = Math.max(window.__MAXLIVE, window.__LIVE);
    try {
      await pause(+Q.get("ms") || 30);
      window.__CALLS.push({
        json,
        head: p.slice(0, 60),
        imgs: o.images ? o.images.length : 0,
        web: !!o.webSearch,
        bytes: new Blob([p]).size,
      });
      window.__PROMPTS.push(p);
      window.__TURNS.push(turns);
      if (window.__LIMIT) throw { code: "rate_limited", message: "limită" };
      if (o.images && MODE === "noimg") throw { code: "images_unavailable", message: "nu" };
      const r =
        (await window.__ANSWER?.(p)) ?? wroteAnswer(p) ?? answer(p, o, turns.at(-1).content);
      if (json) return r;
      const v = typeof r === "string" ? { text: r, truncated: false } : r;
      /* răspunsul din chat vine pe bucăți, ca să se vadă cum se scrie */
      if (o.onText && p.startsWith("Ești Nous:"))
        for (const k of [0.3, 0.6]) {
          o.onText({ text: v.text.slice(0, v.text.length * k), delta: "" });
          await pause(+Q.get("ms") || 30);
        }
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
      : {
          images: {
            maxCount: MODE === "oneimg" ? 1 : 4,
            maxInputBytes: MODE === "smallimg" ? 900 : 5e6,
            mediaTypes: ["image/jpeg"],
          },
        }),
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
    /* window.__USER = cine e omul; fără el, pagina nu are unde să țină ceva numai pentru el */
    user: {
      canEdit: async () => MODE !== "viewer",
      ...(window.__USER ? { id: async () => window.__USER } : {}),
    },
    sample: MODE === "nosample" ? null : sample,
    assets,
    /* vidIQ descrie clipul din prima; fiecare apel costă credite, deci se numără */
    mcp:
      MODE === "vidiq"
        ? {
            callTool: async (server, tool, args) => {
              (window.__MCP ??= []).push([server, tool, args]);
              return {
                payload: "Un om stă lângă un pom și arată o frunză căzută pe pământ. ".repeat(6),
              };
            },
          }
        : null,
  };
  window.claude = { use: async (n) => has[n] ?? null };
  const real = window.fetch.bind(window);
  window.fetch = (u, ...a) => {
    const m = String(u).match(/\/_blob\/([^/?#]+)/),
      b = m && window.__ASSETS[m[1]];
    return b ? Promise.resolve(new Response(b)) : real(u, ...a);
  };
}
