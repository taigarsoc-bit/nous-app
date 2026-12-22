/* ---------- filmul lung de YouTube: capitole, minute, reguli numărate din text ---------- */
const FILM_WPM = 145;
const isFilm = (d) => isObj(d) && d.format === "film";
const mmss = (s) => {
  s = Math.max(0, Math.round(s || 0));
  const h = Math.floor(s / 3600),
    m = Math.floor((s % 3600) / 60);
  return (
    (h ? h + ":" + String(m).padStart(2, "0") : String(m)) + ":" + String(s % 60).padStart(2, "0")
  );
};
/* „22:15”, „1:02:10” sau „22” (minute) → secunde */
function parseDur(t) {
  t = String(t ?? "")
    .trim()
    .replace(/\s+/g, "");
  if (!t) return null;
  let m = t.match(/^(\d{1,2}):(\d{1,2}):(\d{1,2})$/);
  if (m) return +m[1] * 3600 + +m[2] * 60 + +m[3];
  m = t.match(/^(\d{1,3}):(\d{1,2})$/);
  if (m) return +m[1] * 60 + +m[2];
  m = t.match(/^(\d{1,3})(?:[.,](\d))?(?:min|minute|m)?$/i);
  return m ? Math.round((+m[1] + (m[2] ? +m[2] / 10 : 0)) * 60) : NaN;
}
const F_LABEL =
  /^(capitolul|capitol|cap\.|partea|episodul|scena|sec[țt]iunea|introducerea?|intro|hook|cârligul|deschiderea?|începutul?|final(?:ul)?|încheierea?|concluzi(?:e|a|i|ile)|outro|epilog(?:ul)?|prolog(?:ul)?)(?![\p{L}])/iu;
const normText = (raw) =>
  String(raw ?? "")
    .normalize("NFC")
    .replace(/ş/g, "ș")
    .replace(/Ş/g, "Ș")
    .replace(/ţ/g, "ț")
    .replace(/Ţ/g, "Ț")
    .replace(/\u00a0/g, " ")
    .replace(/\r\n?/g, "\n");
const keyR = (s) =>
  foldR(s)
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
/* cine vorbește: „Mihai: …”, măcar de două ori; numele se păstrează lângă propoziții. Naratorul se socotește doar când mai vorbește cineva */
function filmSpeakers(L) {
  const RE = /^(\p{Lu}[\p{L}.'-]*(?:\s+[\p{L}.'-]+){0,2})\s*(?:\([^)]{1,60}\)\s*)?:\s*(.*)$/u;
  const cnt = new Map(),
    at = new Map();
  L.forEach((l, i) => {
    const m = l && l.match(RE);
    if (!m) return;
    const k = keyR(m[1]);
    if (
      !k ||
      CONTENT_LABELS.has(k) ||
      NOTE_LABELS.has(k) ||
      F_LABEL.test(m[1]) ||
      F_STEP.test(m[1])
    )
      return;
    at.set(i, { k, name: m[1], rest: m[2], vo: VOICE_LABELS.has(k) });
    cnt.set(k, (cnt.get(k) || 0) + 1);
  });
  /* „Baterie: ține o zi” e o etichetă, nu un om: cine vorbește începe cu literă mare */
  const talk = new Map();
  for (const x of at.values())
    if (!x.rest || /^[„«"'(\[…–—-]*\s*\p{Lu}/u.test(x.rest))
      talk.set(x.k, (talk.get(x.k) || 0) + 1);
  for (const [i, x] of [...at]) if ((talk.get(x.k) || 0) < cnt.get(x.k) * 0.6) at.delete(i);
  const real = [...at.values()].some((x) => !x.vo && cnt.get(x.k) >= 2);
  for (const [i, x] of [...at]) if (x.vo ? !real : cnt.get(x.k) < 2) at.delete(i);
  const many = new Set([...at.values()].map((x) => x.k)).size >= 2;
  return { at, dialog: many && at.size >= Math.max(2, L.filter(Boolean).length / 3) };
}
/* titlurile de capitol: rânduri cu majuscule, cu #, cu „Capitolul…”, „Pasul 1…”, numerotate, cu timp în față sau rânduri scurte, singure între două rânduri goale */
const F_STEP =
  /^(pasul|ziua|etapa|locul|numărul|nr\.?|regula|greșeala|motivul|metoda|exercițiul|rețeta|proba|runda|sfatul|lecția|modulul|nivelul|faza|actul|anul|luna|săptămâna|oprirea|povestea|cazul|indiciul|secretul|mitul|întrebarea|ideea|trucul)\s+(?:\d{1,3}|[ivxlc]{1,6}|unu|doi|trei|patru|cinci|șase|șapte|opt|nouă|zece|întâi|a\s+\p{L}+a|al\s+\p{L}+lea)(?![\p{L}\d])/iu;
const F_NOHEAD =
  /^(și|dar|iar|însă|deci|doar|numai|până|nici|atunci|apoi|așa|nu|da|ei bine|pentru că|fiindcă)(?![\p{L}])/iu;
function filmHeads(L, skip = new Map()) {
  const ne = L.filter(Boolean);
  const low = (l) => l.replace(/[^\p{L}]/gu, "");
  const caps = (l) => {
    const a = low(l);
    return a.length >= 3 && a === a.toUpperCase() && a !== a.toLowerCase();
  };
  const capShare = ne.length ? ne.filter(caps).length / ne.length : 0;
  const long = ne.filter((l) => words(l).length >= 8);
  const punct = long.length
    ? long.filter((l) => /[.!?…:;]["”“»'’)\]]*$/.test(l)).length / long.length
    : 0;
  const endP = (l) => /[.!…,;]["”“»'’)\]]*$/.test(l);
  const out = [],
    soft = [],
    first = L.findIndex(Boolean);
  const times = ne.filter((l) => /^[\[(]?\d{1,2}(?::\d{2}){1,2}[\])]?(\s|[-–—:|])/.test(l)).length;
  L.forEach((l0, i) => {
    if (!l0 || skip.has(i)) return;
    let l = l0.replace(/^(\*\*|__)(.+)\1:?$/, "$2").trim();
    const bold = l !== l0;
    const br = l.match(/^\[([^\[\]]+)\]$/);
    if (br && (F_LABEL.test(br[1].trim()) || F_STEP.test(br[1].trim()))) l = br[1].trim();
    l = l
      .replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, "")
      .replace(/^[-–—=~*•]{1,5}\s*(\S.*?)\s*[-–—=~*•]{1,5}$/, "$1")
      .trim();
    const deco = !bold && !br && l !== l0;
    const prev = i === 0 || !L[i - 1],
      next = i === L.length - 1 || !L[i + 1];
    const n = words(l).length;
    if (!n) return;
    let m,
      h = null,
      rest = "",
      kind = "";
    if ((m = l.match(/^#{1,4}\s+(.+)$/))) [h, kind] = [m[1].replace(/\s+#+$/, ""), "md"];
    else if (
      (m = l.match(
        /^[\[(]?(\d{1,2}(?::\d{2}){1,2})(?:\s*[-–—]\s*\d{1,2}(?::\d{2}){1,2})?([\])]?\s*[-–—:|]?\s+|[\])]\s*)(.+)$/,
      )) &&
      (times >= 2 || /[\])\-–—:|]/.test(m[2])) &&
      words(m[3]).length <= 11 &&
      !endP(m[3]) &&
      (prev || next)
    )
      [h, kind] = [m[3], "time"];
    else if (
      (m = l.match(
        /^((?:hook|intro(?:ducere)?|deschidere[a]?|final(?:ul)?|încheiere[a]?|outro|epilog|prolog|(?:capitolul|capitol|partea|episodul|scena|secțiunea)\s+[\p{L}\d]+))\s*[:–—-]\s*(.+)$/iu,
      ))
    ) {
      if (words(m[2]).length > 8 || endP(m[2])) {
        h = m[1];
        rest = m[2];
        kind = "label";
      } else {
        h = l;
        kind = "label";
      }
    } else if (
      (F_LABEL.test(l) || F_STEP.test(l)) &&
      n <= 12 &&
      !endP(l) &&
      (prev || next || /:$/.test(l))
    )
      [h, kind] = [l, "label"];
    else if (
      caps(l) &&
      capShare <= 0.4 &&
      n <= 14 &&
      (!endP(l) || (i === first && next && /!$/.test(l))) &&
      (n >= 2
        ? prev ||
          next ||
          (n <= 10 &&
            (i === 0 ||
              /[.!?…]["”“»'’)\]]*$/.test(L[i - 1]) ||
              (i - 1 === first && caps(L[i - 1]))) &&
            !caps(L[i + 1] || ""))
        : prev && next && low(l).length >= 4)
    )
      [h, kind] = [l, "caps"];
    else if (/^\d{1,2}[.)]\s+\p{Lu}/u.test(l) && n <= 11 && !endP(l) && prev && next)
      [h, kind] = [l.replace(/^\d{1,2}[.)]\s+/, ""), "num"];
    else if ((bold || deco) && n <= 12 && !endP(l) && (prev || next)) [h, kind] = [l, "bold"];
    else if (
      prev &&
      next &&
      n <= 9 &&
      !/[.!?…,;:]["”“»'’)\]]*$/.test(l) &&
      /^[\p{Lu}\d„«"]/u.test(l) &&
      !/^[^:]{1,25}:/.test(l) &&
      punct >= 0.7 &&
      !F_NOHEAD.test(l) &&
      L.slice(i + 1).some(Boolean)
    )
      [h, kind] = [l, "plain"];
    else if (
      prev &&
      next &&
      n <= 10 &&
      (n >= 2 ? /[?:]$/ : /:$/).test(l.replace(/["”“»'’)\]]+$/, "")) &&
      /^[\p{Lu}\d„«"]/u.test(l) &&
      !F_NOHEAD.test(l) &&
      L.slice(i + 1).some(Boolean)
    ) {
      soft.push({ i, h: l.replace(/\s*:$/, "").trim(), rest: "", kind: "soft" });
      return;
    }
    if (h) out.push({ i, h: h.replace(/\s*:$/, "").trim(), rest, kind });
  });
  /* rândurile singure care se termină cu „?” sau „:” sunt titluri doar dacă sunt măcar trei și fiecare are text sub el */
  if (soft.length >= 3) {
    const paras = [];
    let c = 0;
    L.forEach((l, i) => {
      if (!l) {
        if (c) paras.push(c);
        c = 0;
      } else if (!soft.some((s) => s.i === i) && !out.some((o) => o.i === i)) c += words(l).length;
    });
    if (c) paras.push(c);
    const all = soft
      .concat(out)
      .map((x) => x.i)
      .sort((a, b) => a - b);
    const body = (s) => {
      const e = all.find((i) => i > s.i) ?? L.length;
      return L.slice(s.i + 1, e).reduce((a, l) => a + (l ? words(l).length : 0), 0);
    };
    if (
      paras.length &&
      paras.filter((k) => k <= 12).length <= paras.length / 2 &&
      soft.filter((s) => body(s) >= 25).length >= soft.length * 0.8
    )
      out.push(...soft);
    out.sort((a, b) => a.i - b.i);
  }
  return out;
}
/* Ce scrie autorul și ce se aude. Fiecare propoziție știe unde stă în textul lui, ca tot ce nu se schimbă (note de imagine, paranteze, nume, semne) să rămână literă cu literă.
   hid: 0 se aude · 1 notă · 2 titlu · 3 numele celui care vorbește · 4 semn de listă, minut */
function parseFilm(raw, opts = {}) {
  const R = normText(raw),
    hid = new Uint8Array(R.length);
  const hide = (a, b, v) => {
    for (let i = a; i < b; i++) if (!hid[i]) hid[i] = v;
  };
  const notes = [],
    open = [];
  let todo = 0;
  const rows = [];
  {
    let a = 0;
    for (const t of R.split("\n")) {
      rows.push({ a, b: a + t.length });
      a += t.length + 1;
    }
  }
  const own = (a, b) =>
    !/\S/.test(R.slice(R.lastIndexOf("\n", a - 1) + 1, a)) &&
    !/[^\s\n]/.test(R.slice(b, (R + "\n").indexOf("\n", b)));
  for (let i = 0; i < R.length; i++) {
    const c = R[i],
      z = c === "[" ? "]" : c === "{" ? "}" : null;
    if (!z || hid[i]) continue;
    let stop = R.length;
    const g = /\n[ \t]*\n/g;
    g.lastIndex = i;
    const pe = g.exec(R);
    if (pe) stop = pe.index;
    let j = R.indexOf(z, i);
    if (j < 0 || j >= stop || j - i > 700) j = -1;
    if (j < 0) {
      let e = R.indexOf("\n", i);
      if (e < 0) e = R.length;
      open.push(cut(R.slice(i, e).trim(), 60));
      notes.push(R.slice(i + 1, e).trim());
      hide(i, e, 1);
      i = e;
      continue;
    }
    const t = R.slice(i + 1, j).trim();
    if (/^de verificat/i.test(t)) {
      todo++;
      i = j;
      continue;
    }
    if (own(i, j + 1) && (F_LABEL.test(t) || F_STEP.test(t)) && words(t).length <= 12) {
      i = j;
      continue;
    }
    notes.push(t);
    hide(i, j + 1, 1);
    i = j;
  }
  for (const m of R.matchAll(/\(([^()]*)\)/g))
    if (!hid[m.index] && words(m[1]).length <= 2 && /^\s*\p{Ll}/u.test(m[1])) {
      notes.push(m[1].trim());
      hide(m.index, m.index + m[0].length, 1);
    }
  /* rândul așa cum se aude, plus locul fiecărei litere în textul autorului */
  const vis = (r) => {
    const p = [];
    let t = "";
    for (let i = r.a; i < r.b; i++)
      if (!hid[i]) {
        t += R[i];
        p.push(i);
      }
    const s = t.length - t.trimStart().length;
    return { t: t.trim(), p: p.slice(s, s + t.trim().length) };
  };
  for (const r of rows) {
    const v = vis(r);
    const h = v.t.replace(/[^\p{L}\p{N}_#\s]/gu, " ").trim();
    if (h && /^(#(?=[\p{N}_]*\p{L})[\p{L}\p{N}_]+\s*)+$/u.test(h)) {
      hide(r.a, r.b, 1);
      continue;
    }
    const lm = v.t.match(/^(?:[-–—•*]\s+)?([^:]{1,25}):\s*(.*)$/);
    if (lm && NOTE_LABELS.has(keyR(lm[1]))) {
      if (lm[2].trim()) notes.push(lm[2].trim());
      hide(r.a, r.b, 1);
    }
  }
  const V = rows.map(vis),
    L = V.map((v) => v.t);
  const SPK = filmSpeakers(L),
    H = filmHeads(L, SPK.at);
  const first = L.findIndex(Boolean);
  let title = null,
    maybe = false;
  const heads = [];
  const R1 = (s) =>
    new Set(
      String(s || "")
        .split(/\s+/)
        .map(rootOf)
        .filter(Boolean),
    );
  const likeT = (s) => {
    const a = R1(s),
      b = R1(opts.title);
    return (
      a.size &&
      b.size &&
      [...a].filter((x) => b.has(x)).length >= Math.max(1, Math.min(a.size, b.size) * 0.6)
    );
  };
  if (
    first >= 0 &&
    H[0]?.i !== first &&
    !L[first + 1] &&
    words(L[first]).length <= 14 &&
    !/[.…]$/.test(L[first]) &&
    !SPK.at.has(first) &&
    (likeT(L[first]) || (H[0] && H[0].i === L.findIndex((l, i) => i > first && l)))
  )
    H.unshift({ i: first, h: L[first], rest: "", kind: "title" });
  {
    const k = H[0] && H[0].i === first ? H[0] : null;
    if (k && !k.rest && !["label", "time", "num"].includes(k.kind)) {
      const nx = L.findIndex((l, i) => i > first && l);
      const same = H.length > 1 && H[1].kind === k.kind;
      if (
        H.length === 1 ||
        H[1].i === nx ||
        (likeT(k.h) && !(k.kind === "soft" && same)) ||
        H.slice(1).every((h) => h.kind !== k.kind)
      )
        title = k.h;
      else maybe = true;
    }
  }
  const at = new Map(H.map((h) => [h.i, h]));
  const turns = [],
    marks = [];
  rows.forEach((r, i) => {
    const v = V[i];
    if (!v.t) return;
    const sp = SPK.at.get(i);
    if (sp) {
      const c = v.p[v.t.indexOf(":")];
      turns.push({ row: i, a: v.p[0], b: c + 1, name: sp.name });
      hide(r.a, c + 1, 3);
    } else {
      const h = at.get(i);
      if (h) {
        const e = h.rest ? v.p[v.t.length - h.rest.length] : r.b;
        h.a = r.a;
        h.b = e;
        if (!(i === first && title != null)) heads.push(h);
        hide(r.a, e, 2);
        if (!h.rest) return;
      }
    }
    const w = vis(r);
    if (!w.t) return;
    let l = w.t,
      k = 0;
    const lm = l.match(/^([^:]{1,25}):\s*/);
    if (lm && VOICE_LABELS.has(keyR(lm[1]))) {
      k = lm[0].length;
      l = l.slice(k);
    }
    const tm = l.match(
      /^\s*(?:[\[(]\d{1,2}:\d{2}(?::\d{2})?(?:\s*[-–—]\s*\d{1,2}:\d{2}(?::\d{2})?)?[\])]\s*[-–—:]?|\d{1,2}:\d{2}(?::\d{2})?(?:\s*[-–—]\s*\d{1,2}:\d{2}(?::\d{2})?)?(?:\s*[-–—|]|:?(?=\s+\p{Lu})))\s*/u,
    );
    if (tm && tm[0].trim()) {
      k += tm[0].length;
      l = l.slice(tm[0].length);
    }
    for (let q = 0; q < 3; q++) {
      const b = l;
      l = l
        .replace(/^\s*[-–—•*]\s+/, "")
        .replace(/^\s*\d{1,2}[.)]\s+/, "")
        .replace(/^\s*#\d{1,2}[.):]?\s+/, "")
        .replace(/^\s*\p{Extended_Pictographic}\uFE0F?\s+/u, "")
        .replace(/^\s*#{1,4}\s+/, "");
      k += b.length - l.length;
      if (l === b) break;
    }
    if (k && k < w.p.length) {
      marks.push({ a: w.p[0], b: w.p[k], row: i });
      hide(w.p[0], w.p[k], 4);
    }
  });
  /* lipirea rândurilor: un rând continuă pe următorul dacă nu se termină cu punct și următorul începe cu literă mică */
  const ends = (l) => /[.!?…]["”»'’)\]]*$/.test(l),
    starts = (l) => /^[\p{Lu}\d„«"'(\-–—]/u.test(l);
  const sents = [],
    sp = [],
    seg = [],
    pause = [],
    who = [],
    parts = [];
  let cur = { h: null, from: 1, at: 0 },
    sg = null,
    k = -1,
    talk = null;
  const headAt = new Map(heads.map((h) => [h.i, h])),
    turnAt = new Map(turns.map((t) => [t.row, t]));
  const flush = () => {
    if (!sg) return;
    k++;
    let pos = 0;
    for (const s of splitLine(sg.t)) {
      const a = sg.t.indexOf(s, pos);
      if (a < 0) continue;
      if (sents.length && seg.at(-1) === k && /(…|\.\.\.)/.test(sg.t.slice(pos, a)))
        pause[sents.length - 1] = true;
      pos = a + s.length;
      sents.push(s);
      sp.push([sg.p[a], sg.p[pos - 1] + 1]);
      seg.push(k);
      pause.push(false);
      who.push(talk);
      talk = null;
    }
    if (/^\s*(…|\.\.\.)/.test(sg.t.slice(pos)) && sents.length && seg.at(-1) === k)
      pause[sents.length - 1] = true;
    sg = null;
  };
  const close = () => {
    cur.to = sents.length;
    if (cur.to >= cur.from) parts.push(cur);
  };
  rows.forEach((r, i) => {
    const h = headAt.get(i),
      t = turnAt.get(i);
    if (h) {
      flush();
      close();
      cur = { h: h.h, from: sents.length + 1, at: h.a, he: h.b };
    } else if (at.has(i)) flush();
    if (t) {
      flush();
      talk = t.name;
      t.from = sents.length + 1;
    }
    const w = vis(r);
    if (!w.t) {
      if (!/\S/.test(R.slice(r.a, r.b))) flush();
      return;
    }
    let c = "",
      q = [];
    for (let x = 0; x < w.t.length; x++) {
      if (/\s/.test(w.t[x]) && /\s$/.test(c)) continue;
      c += w.t[x];
      q.push(w.p[x]);
    }
    if (sg && (ends(sg.t) || starts(c))) flush();
    if (!sg) sg = { t: c, p: q };
    else {
      sg.t += " " + c;
      sg.p.push(r.a, ...q);
    }
  });
  flush();
  close();
  turns.forEach((t, i) => {
    t.to = (turns[i + 1]?.from ?? sents.length + 1) - 1;
  });
  const wc = sents.map((s) => words(s).length);
  const total = wc.reduce((a, b) => a + b, 0);
  const n = sents.length;
  let auto = false;
  if ((!heads.length && total >= 350) || (heads.length < 3 && total >= 900)) {
    auto = true;
    parts.length = 0;
    let from = 1,
      acc = 0,
      lim = 150,
      j = 0;
    for (let i = 0; i < n; i++) {
      acc += wc[i];
      const endSeg = i === n - 1 || seg[i + 1] !== seg[i];
      const left = wc.slice(i + 1).reduce((a, b) => a + b, 0);
      if (
        i === n - 1 ||
        (acc >= lim * 0.75 && endSeg && left >= 80) ||
        (acc >= lim * 1.3 && left >= 80)
      ) {
        parts.push({ h: null, from, to: i + 1 });
        j++;
        from = i + 2;
        acc = 0;
        lim = 260;
      }
    }
  }
  parts.forEach((p, i) => {
    p.words = wc.slice(p.from - 1, p.to).reduce((a, b) => a + b, 0);
    p.name = p.h || (i === 0 ? "Deschiderea" : auto ? `Partea ${i + 1}` : "Fără titlu");
  });
  return {
    title,
    maybe,
    parts,
    auto,
    heads: heads.length,
    sents,
    seg,
    pause,
    who,
    wc,
    total,
    n,
    dialog: SPK.dialog,
    notes: notes.filter(Boolean),
    raw: R,
    hid,
    sp,
    turns,
    marks,
    rows,
    open,
    todo,
  };
}
/* numerele dintr-un text, ca valori: „douăzeci și trei” și „23” sunt același număr, „1.200” și „1200” la fel */
const NUMV = {
  un: 1,
  o: 1,
  unu: 1,
  una: 1,
  doi: 2,
  doua: 2,
  trei: 3,
  patru: 4,
  cinci: 5,
  sase: 6,
  sapte: 7,
  opt: 8,
  noua: 9,
  zece: 10,
  unsprezece: 11,
  doisprezece: 12,
  douasprezece: 12,
  treisprezece: 13,
  paisprezece: 14,
  cincisprezece: 15,
  saisprezece: 16,
  saptesprezece: 17,
  optsprezece: 18,
  nouasprezece: 19,
  douazeci: 20,
  treizeci: 30,
  patruzeci: 40,
  cincizeci: 50,
  saizeci: 60,
  saptezeci: 70,
  optzeci: 80,
  nouazeci: 90,
};
const NUMM = {
  suta: 100,
  sute: 100,
  mie: 1e3,
  mii: 1e3,
  milion: 1e6,
  milioane: 1e6,
  miliard: 1e9,
  miliarde: 1e9,
};
const numTxt = (v) => (Number.isInteger(v) && v >= 1000 && v <= 2100 ? String(v) : n2(v));
const digitVal = (d) =>
  /^\d{1,3}(\.\d{3})+(,\d+)?$/.test(d)
    ? +d.replace(/\./g, "").replace(",", ".")
    : +d.replace(",", ".");
function numVals(text) {
  const out = [];
  for (const s of numbersIn(text)) {
    let sum = 0,
      cur = 0,
      any = false;
    for (const w0 of s.replace(/ la sut[ăa]/g, "").split(" ")) {
      const w = foldR(w0).replace(/%$/, "");
      if (/^\d/.test(w)) {
        const b = w.split(/[-–:\/]/).filter(Boolean);
        b.slice(0, -1).forEach((x) => out.push(digitVal(x)));
        if (any && cur >= 1 && cur < 1000 && !sum) out.push(cur);
        cur = (sum ? cur : 0) + digitVal(b.at(-1));
        any = true;
      } else if (NUMV[w] != null) {
        cur += NUMV[w];
        any = true;
      } else if (NUMM[w]) {
        any = true;
        if (NUMM[w] === 100) cur = (cur || 1) * 100;
        else {
          sum += (cur || 1) * NUMM[w];
          cur = 0;
        }
      }
    }
    if (any) out.push(sum + cur);
  }
  return out.filter((v) => Number.isFinite(v)).map((v) => Math.round(v * 1e4) / 1e4);
}
/* minutul fiecărei propoziții: la 145 de cuvinte pe minut, plus o secundă la fiecare „…”; dacă se știe durata, se întinde pe ea */
function filmClock(F, dur) {
  let t = 0;
  const st = [];
  for (let i = 0; i < F.n; i++) {
    st.push(t);
    t += (F.wc[i] * 60) / FILM_WPM + (F.pause[i] ? 1 : 0);
  }
  const est = t;
  const real = fnum(dur) > 0 ? fnum(dur) : null;
  const k = real && est ? real / est : 1;
  const total = real || est;
  return {
    total,
    est,
    real: !!real,
    at: (p) => (p >= 1 && p <= F.n ? st[p - 1] * k : null),
    end: (p) => (p >= F.n ? total : st[p] * k),
    pos: (p) => (total ? (p >= 1 && p <= F.n ? st[p - 1] * k : 0) / total : 0),
    part: (p) => F.parts.findIndex((x) => p >= x.from && p <= x.to),
  };
}
const YT = "YouTube Help (support.google.com/youtube), citit pe 22 dec. 2026";
const Y_META = {
  y1: {
    name: "Începe direct, cu subiectul",
    ev: "practică",
    src:
      "practica documentaristilor și a creatorilor. YouTube numără separat câți au rămas după primele 30 de secunde („Intro”, " +
      YT +
      ").",
    why: "Primele secunde sunt cele mai scumpe: un salut, o siglă sau „azi vă povestesc” îl lasă pe om să plece.",
  },
  y2: {
    name: "Deschiderea e scurtă (până la primul capitol, cel mult 75 de secunde)",
    ev: "practică",
    src: "practică; pragul de 75 de secunde e o regulă de mână.",
    why: "Deschiderea trebuie doar să pună întrebarea și să pornească filmul.",
  },
  y3: {
    name: "Are capitole, niciunul peste 4 minute",
    ev: "regulă de platformă",
    src:
      YT +
      ", „Tips for video descriptions”: „Use video chapters to help viewers skip to important parts of longer videos.” La „Video Chapters”: primul la 00:00, cel puțin trei, fiecare de cel puțin 10 secunde. Pragul de 4 minute e o regulă de mână.",
    why: "Capitolele arată unde ești în poveste și te obligă să ai un motiv nou la fiecare câteva minute.",
  },
  y4: {
    name: "Ușor de urmărit cu urechea (propoziții scurte, fără grămezi de cifre)",
    ev: "doar orientativ",
    src: "Cowan, 2001: memoria de lucru ține cam 4 bucăți deodată. Media de 20 de cuvinte vine din ghidul Comisiei Europene „How to write clearly”. Reguli de mână, nu legi.",
    why: "Cine ascultă nu poate da înapoi să recitească; mai multe date și cifre la rând se pierd toate.",
  },
  y5: {
    name: "Fără ticuri verbale",
    ev: "practică",
    src: "practica editorilor; nemăsurat",
    why: "Aceeași legătură spusă de multe ori se aude ca un defect și face capitolele să semene între ele.",
  },
  y6: {
    name: "Fără suspans gol și fără „nu e X, e Y” în lanț",
    ev: "practică",
    src: "practica editorilor; nemăsurat",
    why: "„Și asta nu e tot” promite fără să spună nimic, iar „nu e X, e Y” repetat sună a text făcut de o mașină.",
  },
  y7: {
    name: "Ritmul se schimbă (nu toate propozițiile sunt la fel)",
    ev: "practică",
    src: "practica editorilor; nemăsurat",
    why: "Un șir lung de propoziții de câteva cuvinte obosește la fel ca un șir de fraze lungi.",
  },
  y8: {
    name: "Fără semne de final înainte de capăt",
    ev: "practică",
    src: "practica creatorilor; nemăsurat",
    why: "O frază care sună a sfârșit îi spune omului că a primit tot.",
  },
  y9: {
    name: "Cererile de abonare stau la locul lor",
    ev: "practică",
    src:
      YT +
      ", „Spam Policy”: „It’s okay to ask viewers to like, comment, or subscribe”, dar nu în schimbul unor premii. Locul și numărul lor sunt practică.",
    why: "O cerere în primul minut întrerupe exact când omul se hotărăște dacă rămâne.",
  },
  y10: {
    name: "Titlul se citește dintr-o privire",
    ev: "regulă de platformă",
    src:
      YT +
      ", „Thumbnail & title tips”: „Viewers may only see part of your title. So aim to keep it short and put the most important words near the beginning… Limit ALL CAPS and emoji.” Pragul de 70 de caractere e o regulă de mână.",
    why: "Pe telefon se vede doar începutul titlului.",
  },
  y11: {
    name: "Cuvântul căutat e în titlu și în primul minut",
    ev: "regulă de platformă",
    src:
      YT +
      ", „Tips for video descriptions”: „Identify 1-2 main words that describe your video and feature them prominently in both your description and title.” Primul minut e practică.",
    why: "Cine a căutat vrea să vadă și să audă repede că a nimerit bine.",
  },
  y12: {
    name: "O întrebare mare, pusă în primul minut",
    ev: "practică",
    src: "practica documentarelor. În atlasul Nous: că ții minte mai bine ce a rămas neterminat (Zeigarnik) n-a ținut la replicare; că omul reia ce i-a fost întrerupt (Ovsiankina) a ținut, dar la sarcini, nu la filme.",
    why: "O singură întrebare, la care omul vrea răspunsul, leagă toate capitolele între ele.",
  },
  y13: {
    name: "Răspunsul întreg vine târziu (după 60% din film)",
    ev: "practică",
    src: "practică; pragul de 60% e o regulă de mână.",
    why: "După răspuns, omul nu mai are de ce să stea.",
  },
  y14: {
    name: "Capitolele se termină cu ceva deschis sau cu o urmare",
    ev: "practică",
    src: "practică; se cere la trei sferturi dintre capitole, fără ultimul.",
    why: "Un capitol care doar se închide e un loc bun de plecat.",
  },
  y15: {
    name: "Ce pui la început e plătit mai târziu",
    ev: "practică",
    src: "practica scenariștilor; nemăsurat",
    why: "Un detaliu care se întoarce îl răsplătește pe cel care a fost atent; unul uitat pare o promisiune ruptă.",
  },
  y16: {
    name: "În fiecare capitol: un om și ceva concret",
    ev: "studiu",
    src: "Sadoski, Goetz și Rodriguez, 2000: pasajele concrete s-au înțeles, au interesat și s-au ținut minte mai bine. Small, Loewenstein și Slovic, 2007: oamenii au dat mai mulți bani pentru o fată anume decât pentru o statistică. Se cere la trei sferturi dintre capitole.",
    why: "Un om, un obiect sau un citat se țin minte; o explicație generală, nu.",
  },
  y17: {
    name: "Omul află repede ce-l privește pe el (primele 2 minute)",
    ev: "practică",
    src: "practică; pragul de 2 minute e o regulă de mână.",
    why: "„O să plătești și tu” îl aduce pe om în poveste; „o sumă uriașă” nu.",
  },
  y18: {
    name: "Fără umplutură (cel mult 5% de tăiat)",
    ev: "practică",
    src:
      "practica editorilor. Sundararajan și Adesope, 2020: detaliile atrăgătoare, dar fără legătură, au scăzut ce s-a învățat. YouTube numește „dips” locurile unde oamenii sar sau pleacă (" +
      YT +
      ").",
    why: "Fiecare bucată care nu duce povestea mai departe e un motiv de plecare.",
  },
  y19: {
    name: "Întrebările de ghicit sunt cinstite",
    ev: "practică",
    src: "practică",
    why: "Dacă răspunsul nu era printre variante, omul se simte păcălit.",
  },
  y20: {
    name: "Primele 30 de secunde țin promisiunea titlului și a copertei",
    ev: "regulă de platformă",
    src:
      YT +
      ", „Measure key moments for audience retention”: rămân mai mulți la început când „the content in the first 30 seconds matched the viewer’s expectation of the video’s thumbnail and title”.",
    why: "Omul a apăsat pentru ce scria pe copertă; dacă nu-l găsește repede, pleacă.",
  },
  y21: {
    name: "Titlul și începutul promit doar ce dă filmul",
    ev: "regulă de platformă",
    src:
      YT +
      ", „Thumbnail & title tips”: „Be accurate… If not, viewers may stop watching, which can impact discoverability.” „Spam Policy”: titlul care nu dă ce promite e oprit.",
    why: "Un titlu mai mare decât filmul aduce clickuri și pierde oamenii, iar YouTube se uită la amândouă.",
  },
  y22: {
    name: "Cuvinte pe înțelesul oricui",
    ev: "studiu",
    src: G_META.g5.src,
    why: G_META.g5.why,
  },
  y23: {
    name: "Sursele se aud",
    ev: "practică",
    src: "practica documentariștilor",
    why: "„Povestește X” e cinstit și sună mai viu; un lucru spus ca sigur și greșit strică tot filmul.",
  },
  y24: {
    name: "Afirmațiile riscante au temei",
    ev: "regulă de platformă",
    src:
      YT +
      ", „Misinformation policies”, „Medical misinformation policy” și „Spam Policy” (câștiguri rapide promise).",
    why: "YouTube poate scoate filmele care dezinformează despre sănătate sau alegeri ori promit câștiguri.",
  },
  y25: {
    name: "Pericolul vine cu o ieșire",
    ev: "studiu",
    src: G_META.g12.src,
    why: G_META.g12.why,
  },
  y26: {
    name: "Mitul corectat se încheie cu adevărul",
    ev: "studiu",
    src: G_META.g13.src,
    why: G_META.g13.why,
  },
  y27: {
    name: "Finalul lasă un gând și duce la alt film",
    ev: "practică",
    src:
      "practică. " +
      YT +
      ", „Add end screens to videos”: ecranul de final se pune pe ultimele 5–20 de secunde.",
    why: "Cine a ajuns la capăt e gata să mai vadă unul; dacă nu-i spui care, pleacă.",
  },
  y28: {
    name: "Faptele căutate pe internet nu sunt contrazise",
    ev: "practică",
    src: "căutarea făcută de Claude la analiza asta; linkurile sunt la „Faptele de verificat”.",
    why: "O greșeală găsită de un comentator strică încrederea în tot filmul.",
  },
};

const F_START = [
  "in filmul de azi",
  "in filmul asta",
  "in filmul acesta",
  "in acest film",
  "in documentarul de azi",
  "in documentarul asta",
  "in acest documentar",
  "bun venit pe canal",
  "bine ai venit pe canal",
  "bine ati venit pe canal",
  "acesta este un film despre",
  "asta e un film despre",
];
const F_TIC = [
  "numai ca",
  "doar ca",
  "si totusi",
  "de fapt",
  "practic",
  "pana la urma",
  "ei bine",
  "cu alte cuvinte",
  "sincer sa fiu",
  "asta inseamna ca",
  "ghici ce",
  "tine minte",
  "gandeste te",
  "imagineaza ti",
  "stai putin",
  "si atunci",
  "mai exact",
  "la un moment dat",
  "in momentul in care",
  "asadar",
  "prin urmare",
  "de asemenea",
  "trebuie sa stii ca",
  "iata",
];
const F_HOLLOW = [
  "asta nu e tot",
  "si nu e tot",
  "dar nu e tot",
  "stai ca nu e tot",
  "nu o sa ti vina sa crezi",
  "n o sa ti vina sa crezi",
  "nu o sa crezi",
  "n o sa crezi",
  "nu ti vine sa crezi ce urmeaza",
  "ce urmeaza o sa te",
  "ce urmeaza te va",
  "urmeaza ceva incredibil",
  "aici devine interesant",
  "aici incepe nebunia",
  "aici se complica totul",
  "stai sa vezi",
  "tine te bine",
  "pregateste te",
  "ramai pana la final",
  "ramaneti pana la final",
  "stai pana la final",
  "stati pana la final",
  "ramai pana la capat",
  "ramaneti pana la capat",
  "uita te pana la final",
  "o sa te socheze",
  "te va soca",
  "va va soca",
  "dar despre asta mai tarziu",
  "despre asta mai incolo",
  "ajungem si acolo",
];
const F_ASK = [
  "sa te abonezi",
  "sa va abonati",
  "un abonament la canal",
  "apasa pe clopotel",
  "apasati pe clopotel",
  "activeaza clopotelul",
  "activati clopotelul",
  "da un subscribe",
  "dati un subscribe",
  "abonarea la canal",
];
const F_END = G9_ANY.concat([
  "multumesc ca ai fost",
  "multumesc ca ati fost",
  "multumim pentru vizionare",
  "va multumim",
  "asta a fost povestea",
  "aceasta a fost povestea",
  "asta a fost filmul",
]);
const emo = (t) => (String(t).match(/\p{Extended_Pictographic}/gu) || []).length;
function titleCheck(t) {
  t = String(t || "").trim();
  if (!t) return { ok: true, na: true, detail: "n-ai scris titlul" };
  const len = [...t].length;
  const W = words(t);
  const cap = W.filter((w) => {
    const a = w.replace(/[^\p{L}]/gu, "");
    return a.length >= 4 && a === a.toUpperCase() && a !== a.toLowerCase();
  });
  const bad = [];
  if (len > 100) bad.push(`are ${len} ${de(len)}caractere, iar YouTube primește cel mult 100`);
  else if (len > 70) bad.push(`are ${len} ${de(len)}caractere: pe telefon se taie`);
  if (cap.length >= 3 && cap.length > W.length * 0.4) bad.push("e scris aproape tot cu majuscule");
  if (emo(t) > 1) bad.push(`are ${emo(t)} emoji`);
  if (/[!?]{2,}/.test(t)) bad.push("are semne puse la rând („!!”)");
  return { ok: !bad.length, detail: bad.join("; ") || `${len} ${de(len)}caractere` };
}
/* opts: {title, keyword, dur} */
function checkFilm(raw, opts = {}) {
  const F = parseFilm(raw, opts);
  const C = filmClock(F, opts.dur);
  const { sents, wc, n, total } = F;
  const res = [];
  const M = C.total / 60;
  const at = (p) => `${mmss(C.at(p))}, propoziția ${p}`;
  const rule = (id, ok, detail, extra) =>
    res.push({
      id,
      name: Y_META[id].name,
      ok: !!ok,
      detail: detail || "",
      ev: Y_META[id].ev,
      src: Y_META[id].src,
      why: Y_META[id].why,
      ...(extra || {}),
    });
  if (!n) return { ...F, clock: C, res };
  const flat = sents.map((s) => flatR(s.replace(/[„«"][^”“»"]*[”“»"]/g, " ")));
  /* y1 */
  let intro = null;
  if (!F.dialog) {
    intro = introFound(sents[0]) || F_START.find((p) => startsPh(flatR(sents[0]), p)) || null;
    if (!intro && wc[0] <= 3 && sents[1])
      intro = introFound(sents[1]) || F_START.find((p) => startsPh(flatR(sents[1]), p)) || null;
  }
  rule(
    "y1",
    !intro && wc[0] <= 20,
    intro
      ? `începe cu o formulă de introducere („${intro}”)`
      : wc[0] > 20
        ? `prima propoziție are ${wc[0]} ${de(wc[0])}cuvinte; spune-o mai scurt`
        : `prima propoziție are ${wc[0]} ${de(wc[0])}cuvinte`,
  );
  /* y2, y3 */
  const p0 = F.parts[0];
  const t0 = p0 ? C.end(p0.to) : 0;
  if (F.auto || F.parts.length < 2)
    rule(
      "y2",
      true,
      "nu se aplică: nu ai titluri de capitole, deci nu știu unde se termină deschiderea",
      { na: true },
    );
  else if (F.parts[0].h && t0 > 75)
    rule(
      "y2",
      true,
      "nu se aplică: filmul începe direct cu un titlu de capitol, fără o deschidere separată",
      { na: true },
    );
  else rule("y2", t0 <= 75, `${p0.words} ${de(p0.words)}cuvinte, cam ${Math.round(t0)} s`);
  const longP = F.parts
    .map((p, i) => ({ p, i, d: C.end(p.to) - C.at(p.from) }))
    .filter((x) => x.d > 240);
  if (M < 5) rule("y3", true, "nu se aplică: filmul are sub 5 minute", { na: true });
  else if (F.auto || F.heads < 3)
    rule(
      "y3",
      false,
      F.heads
        ? `am găsit ${F.heads === 1 ? "un singur titlu" : F.heads + " titluri"} de capitol; YouTube cere cel puțin trei`
        : "n-am găsit titluri de capitole; pune-le pe rânduri separate, cu un rând gol înainte și după",
    );
  else
    rule(
      "y3",
      !longP.length,
      longP.length
        ? longP
            .slice(0, 3)
            .map((x) => `„${cut(x.p.name, 50)}” ține ${mmss(x.d)}`)
            .join("; ")
        : `${F.parts.length} ${de(F.parts.length)}capitole; cel mai lung ține ${mmss(Math.max(...F.parts.map((p) => C.end(p.to) - C.at(p.from))))}`,
    );
  /* y4 */
  const mean = total / n;
  const longS = wc
    .map((w, i) => [w, i + 1])
    .filter((x) => x[0] > 30)
    .sort((a, b) => b[0] - a[0]);
  const nums = sents.map((s) => numbersIn(s).length);
  const many = nums.map((k, i) => [k, i + 1]).filter((x) => x[0] > 3);
  const pile = [];
  for (let i = 0; i + 2 < n; i++) {
    const k = nums[i] + nums[i + 1] + nums[i + 2];
    if (k > 5 && !(pile.length && i + 1 <= pile.at(-1).p + 2)) pile.push({ p: i + 1, k });
  }
  const tol = Math.floor(n / 150);
  const bad4 =
    mean > 20 ||
    longS.length > tol ||
    (longS[0]?.[0] || 0) > 45 ||
    many.length > tol ||
    pile.length;
  rule(
    "y4",
    !bad4,
    [
      mean > 20 ? `media e ${n2(mean)} cuvinte pe propoziție` : "",
      longS.length
        ? `${longS.length === 1 ? "o propoziție are" : longS.length + " propoziții au"} peste 30 de cuvinte (${longS
            .slice(0, 3)
            .map((x) => `${at(x[1])}: ${x[0]}`)
            .join("; ")}${longS[0][0] > 45 ? "; probabil lipsesc punctele" : ""})`
        : "",
      many.length
        ? `${many.length === 1 ? "o propoziție are" : many.length + " propoziții au"} peste 3 numere (${many
            .slice(0, 3)
            .map((x) => at(x[1]))
            .join("; ")})`
        : "",
      pile.length
        ? `grămezi de cifre: ${pile
            .slice(0, 3)
            .map((x) => `${x.k} numere în 3 propoziții la ${at(x.p)}`)
            .join("; ")}`
        : "",
    ]
      .filter(Boolean)
      .join("; ") +
      (!bad4 && (longS.length || many.length) ? "; una-două într-un film lung nu strică" : "") ||
      `media ${n2(mean)} cuvinte pe propoziție; cea mai lungă are ${Math.max(...wc)}`,
    {
      at: longS
        .map((x) => x[1])
        .concat(
          many.map((x) => x[1]),
          pile.map((x) => x.p),
        )
        .slice(0, 12),
    },
  );
  /* y5 */
  const all = flat.join("|");
  const lim = Math.max(5, Math.round(M / 2.5));
  const tic = F_TIC.map((p) => [p, all.split(flatR(p)).length - 1])
    .filter((x) => x[1] >= lim)
    .sort((a, b) => b[1] - a[1]);
  rule(
    "y5",
    !tic.length,
    tic.length
      ? tic
          .slice(0, 3)
          .map((x) => `„${F_TICN[x[0]] || x[0]}” de ${x[1]} ori`)
          .join("; ")
      : `nicio legătură spusă de ${lim} ori sau mai mult`,
  );
  /* y6 */
  const hol = [];
  flat.forEach((f, i) => {
    const h = F_HOLLOW.find((p) => hasPh(f, p));
    if (h) hol.push([i + 1, h]);
  });
  const nx = [];
  for (let i = 0; i < n; i++) {
    const s = norm(sents[i]),
      b = norm(sents[i + 1] || "");
    const neg = /(^|[\s,;:–—(„"])nu (mai )?(e|este|era|a fost|sunt|erau|au fost)\s+[^,.;:?!]{2,60}/;
    if (
      new RegExp(neg.source + "[,;:–—]\\s*(ci|e|este|era|a fost|sunt|erau)\\s").test(s) ||
      (new RegExp(neg.source + '[.!]?["”]?$').test(s) &&
        wc[i] <= 12 &&
        /^(e|este|era|a fost|sunt|erau|ci)\s/.test(b))
    )
      nx.push(i + 1);
  }
  const nlim = Math.max(3, Math.round(M / 5));
  rule(
    "y6",
    hol.length < 2 && nx.length < nlim,
    [
      hol.length >= 2
        ? `suspans gol de ${hol.length} ori: ${hol
            .slice(0, 4)
            .map((x) => `„${cut(sents[x[0] - 1], 60)}” (${mmss(C.at(x[0]))})`)
            .join("; ")}`
        : "",
      nx.length >= nlim
        ? `„nu e X, e Y” de ${nx.length} ori (${nx
            .slice(0, 4)
            .map((p) => mmss(C.at(p)))
            .join(", ")})`
        : "",
    ]
      .filter(Boolean)
      .join("; ") || (hol.length ? `o singură dată: „${cut(sents[hol[0][0] - 1], 60)}”` : ""),
    {
      at: hol
        .map((x) => x[0])
        .concat(nx)
        .slice(0, 12),
    },
  );
  /* y7 */
  const run = (f) => {
    let b = [0, 0],
      c = 0;
    for (let i = 0; i < n; i++) {
      if (f(wc[i])) {
        c++;
        if (c > b[0]) b = [c, i - c + 2];
      } else c = 0;
    }
    return b;
  };
  const shortR = run((w) => w <= 5),
    longR = run((w) => w >= 22);
  if (F.dialog) rule("y7", true, "nu se aplică: dialog", { na: true });
  else
    rule(
      "y7",
      shortR[0] < 8 && longR[0] < 4,
      shortR[0] >= 8
        ? `${shortR[0]} propoziții la rând au cel mult 5 cuvinte, de la ${at(shortR[1])}`
        : longR[0] >= 4
          ? `${longR[0]} propoziții la rând au peste 21 de cuvinte, de la ${at(longR[1])}`
          : "",
    );
  /* y8 */
  if (n < 20 || F.dialog)
    rule("y8", true, F.dialog ? "nu se aplică: dialog" : "nu se aplică: text scurt", { na: true });
  else {
    let hit = null;
    for (let i = 2; i < n && !hit && C.pos(i + 1) < 0.9; i++) {
      const a =
        F_END.find((p) =>
          /^si cam (atat|asta)$/.test(p) ? flat[i].endsWith(flatR(p)) : hasPh(flat[i], p),
        ) || ["cam atat", "pa", "pa pa"].find((p) => startsPh(flat[i], p));
      if (a) hit = [i + 1, a];
    }
    rule("y8", !hit, hit ? `„${cut(sents[hit[0] - 1], 80)}” (${at(hit[0])})` : "");
  }
  /* y9 */
  let bait = null;
  const ask = [];
  flat.forEach((f, i) => {
    const a1 = G10_A1.find((p) => hasPh(f, p));
    const b =
      G10_B.find((p) => hasPh(f, p)) ||
      G10_U.find((p) => hasPh(f, p)) ||
      F_ASK.find((p) => hasPh(f, p));
    const a2 = b && G10_A2.find((p) => hasPh(f, p));
    if (a1 || a2) bait = bait || `„${cut(sents[i], 80)}”`;
    if (b) ask.push(i + 1);
  });
  const early = ask.find((p) => C.at(p) < 60);
  rule(
    "y9",
    !bait && !early && ask.length <= 2,
    bait
      ? `${bait}: cerere în schimbul a ceva, pe care YouTube o oprește`
      : early
        ? `o cerere încă din primul minut (${at(early)})`
        : ask.length > 2
          ? `${ask.length} cereri de like, comentarii sau abonare în film`
          : ask.length
            ? `${ask.length === 1 ? "o cerere" : "două cereri"}, după primul minut`
            : "nicio cerere",
  );
  /* y10, y11 */
  const T = titleCheck(opts.title);
  rule("y10", T.ok, T.detail, T.na ? { na: true } : null);
  const kw = String(opts.keyword || "").trim();
  const roots = [...new Set(words(kw).map(rootOf).filter(Boolean))];
  if (!kw || !roots.length)
    rule("y11", true, "nu se aplică: n-ai scris cuvântul pe care l-ar căuta cineva", { na: true });
  else {
    const inT = words(opts.title || "")
      .map(rootOf)
      .some((r) => r && roots.some((t) => sameRoot(r, t)));
    let first = null;
    for (let i = 0; i < n && !first; i++)
      if (
        words(sents[i])
          .map(rootOf)
          .some((r) => r && roots.some((t) => sameRoot(r, t)))
      )
        first = i + 1;
    const t1 = first ? C.at(first) : null;
    rule(
      "y11",
      inT && first && t1 <= 60,
      [
        inT ? "" : `„${kw}” nu e în titlu`,
        !first ? `„${kw}” nu se aude deloc în film` : t1 > 60 ? `se aude abia la ${mmss(t1)}` : "",
      ]
        .filter(Boolean)
        .join("; ") || `în titlu și la ${mmss(t1)}`,
    );
  }
  return { ...F, clock: C, res };
}
const F_TICN = {
  "numai ca": "numai că",
  "doar ca": "doar că",
  "si totusi": "și totuși",
  "pana la urma": "până la urmă",
  "asta inseamna ca": "asta înseamnă că",
  "tine minte": "ține minte",
  "gandeste te": "gândește-te",
  "imagineaza ti": "imaginează-ți",
  "stai putin": "stai puțin",
  "si atunci": "și atunci",
  "in momentul in care": "în momentul în care",
  asadar: "așadar",
  "trebuie sa stii ca": "trebuie să știi că",
  iata: "iată",
  "sincer sa fiu": "sincer să fiu",
};
