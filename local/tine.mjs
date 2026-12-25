// Ce ține minte Nous pe calculatorul omului: un dosar cu fișiere obișnuite, `date/`. Se copiază ca orice dosar, iar alte
// programe le pot citi. Fiecare document e un fișier JSON: date/documente/reclame-sau-altceva/numele-lui.json.
import fs from "node:fs";
import path from "node:path";

const BUN = /^[\w\-.~:@+]{1,200}$/;
// Nume pe care Windows nu le lasă unui fișier, oricare ar fi terminația.
const OPRIT = /^(?:con|prn|aux|nul|com\d|lpt\d)$/i;
const laFisier = (nume) => (OPRIT.test(nume) ? `${nume}~` : encodeURIComponent(nume));
const dinFisier = (nume) => {
  const fara = nume.replace(/~$/, "");
  return OPRIT.test(fara) ? fara : decodeURIComponent(nume);
};
const eObiect = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const peste = (vechi, nou) => {
  const out = { ...vechi };
  for (const [k, v] of Object.entries(nou))
    if (k !== "__proto__") out[k] = eObiect(v) && eObiect(out[k]) ? peste(out[k], v) : v;
  return out;
};
const FELURI = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export function tinutPeDisc(dosar) {
  const documente = path.join(dosar, "documente");
  const poze = path.join(dosar, "poze");
  const bun = (nume) => {
    if (typeof nume !== "string" || !BUN.test(nume) || /^\.+$/.test(nume))
      throw new TypeError("nume greșit");
    return laFisier(nume);
  };
  const fisierul = (drum) => {
    const parti = String(drum).split("/");
    if (parti.length % 2) throw new TypeError("drum greșit");
    return `${path.join(documente, ...parti.map(bun))}.json`;
  };
  // Un fișier scris pe jumătate, la o pană de curent, ar pierde tot documentul: se scrie alături, apoi îi ia locul.
  const scrie = (fisier, continut) => {
    fs.mkdirSync(path.dirname(fisier), { recursive: true });
    const nou = `${fisier}.${process.pid}.nou`;
    fs.writeFileSync(nou, continut);
    fs.renameSync(nou, fisier);
  };
  const citeste = (fisier) => {
    try {
      return JSON.parse(fs.readFileSync(fisier, "utf8"));
    } catch {
      return undefined;
    }
  };
  const lista = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }) : []);
  function* toate(dir = documente, drum = []) {
    for (const x of lista(dir)) {
      if (x.isDirectory()) yield* toate(path.join(dir, x.name), [...drum, dinFisier(x.name)]);
      else if (x.name.endsWith(".json")) {
        const v = citeste(path.join(dir, x.name));
        if (v !== undefined) yield [[...drum, dinFisier(x.name.slice(0, -5))].join("/"), v];
      }
    }
  }
  const pozaDe = (id) => {
    const nume = bun(id);
    return lista(poze).find((x) => x.name.replace(/\.\w+$/, "") === nume)?.name;
  };
  return {
    documente: () => [...toate()],
    document: (drum) => citeste(fisierul(drum)),
    pune(drum, v) {
      if (!eObiect(v)) throw new TypeError("un document e un obiect");
      scrie(fisierul(drum), `${JSON.stringify(v, null, 1)}\n`);
      return v;
    },
    schimba(drum, parte) {
      const vechi = citeste(fisierul(drum));
      if (vechi === undefined) return undefined;
      return this.pune(drum, peste(vechi, parte));
    },
    sterge: (drum) => fs.rmSync(fisierul(drum), { force: true }),
    pozele: () => lista(poze).map(({ name }) => dinFisier(name.replace(/\.\w+$/, ""))),
    poza(id) {
      const nume = pozaDe(id);
      if (!nume) return null;
      const fel = Object.entries(FELURI).find(([, t]) => nume.endsWith(`.${t}`))?.[0];
      return {
        fel: fel ?? "application/octet-stream",
        continut: fs.readFileSync(path.join(poze, nume)),
      };
    },
    punePoza(id, fel, continut) {
      if (!FELURI[fel]) throw new TypeError("nu e o poză");
      scrie(path.join(poze, `${bun(id)}.${FELURI[fel]}`), continut);
    },
  };
}
