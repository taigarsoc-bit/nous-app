#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""verificare.py — verificarea automată a Laboratorului clipurilor.

Citește baza de date a laboratorului, salvată ca fișiere JSON (ArtifactData list cu out_dir):
    <db>/clips/<slug>.json, <db>/weights/<id>.json, <db>/meta/current.json,
    <db>/calibration/<id>.json, <db>/reviews/<id>.json, <db>/proposals/<id>.json
și scrie un plan, fără să schimbe nimic singur:
    <out>/batches.json     loturile de scris, în ordine, gata pentru ArtifactData batch; ultimul lot are și
                           actualizarea lui meta/current (cu if_version), deci schimbările se fac toate sau deloc
    <out>/writes.json      aceleași documente noi, într-o singură listă (pentru citit)
    <out>/docs/*.json      conținutul fiecărui document
    <out>/meta_update.json câmpurile puse în meta/current
    <out>/summary.txt      rezumatul în română, pentru creator
    <out>/plan.json        tot de mai sus, plus noteworthy (true/false)

Reguli: nimic nu se șterge sau se rescrie; o pondere sau o regulă se schimbă doar cu
dovadă care trece pragul (corectat pentru comparații multiple), cu etichetă (W2, W3…), dată și jurnal.
Dacă creatorul a pornit „se îmbunătățește singur” (meta.autoApply), schimbările care trec pragul se aplică
singure, într-o versiune nouă, pe care o poate anula din pagină; altfel rămân propuneri.
Învățarea are trei niveluri: (1) ponderile filtrelor și încrederea în panel; (2) regulile din script,
după ce destule clipuri analizate aici au cifre; (3) își verifică propriile schimbări după 10 clipuri
și le anulează singur pe cele după care semnele n-au mai mers în direcția bună.
Calculele și textele propunerilor sunt aceleași ca la butonul „Verifică acum” din pagină.

Folosire: python3 -I verificare.py --db DIR --today AAAA-LL-ZZ --meta-version N --out DIR
Cod de ieșire 2 = baza nu s-a citit cum trebuie: nu scrie nimic.
"""
import argparse
import datetime as dt
import json
import math
import os
import re
import sys

BY = "verificare automată"
MIN_ROWS = 10  # sub atâtea clipuri cu 7 zile nu se propune nicio schimbare de ponderi


# ---------- citire ----------
def load_dir(db, coll, bad):
    d = os.path.join(db, coll)
    out = {}
    if not os.path.isdir(d):
        return out
    for f in sorted(os.listdir(d)):
        if f.endswith(".json"):
            try:
                with open(os.path.join(d, f), encoding="utf8") as fh:
                    v = json.load(fh)
                if isinstance(v, dict):
                    out[f[:-5]] = v
                else:
                    bad.append(f"{coll}/{f}")
            except Exception:
                bad.append(f"{coll}/{f}")
    return out


# ---------- numere (la fel ca fnum din pagină) ----------
NUM_RE = re.compile(r"^\s*-?\d+(\.\d+)?\s*$")


def fnum(v):
    if isinstance(v, bool):
        return 1.0 if v else 0.0
    if isinstance(v, (int, float)):
        return float(v) if math.isfinite(v) else None
    if isinstance(v, list):
        return fnum(v[0]) if v else None
    if isinstance(v, str):
        s = v.replace(",", ".")
        return float(s) if NUM_RE.match(s) else None
    return None


def is_obj(o):
    return isinstance(o, dict)


def gt(v, x):
    return v is not None and v > x


# ---------- statistică (la fel ca pagina) ----------
def median(a):
    a = sorted(x for x in a if x is not None)
    if not a:
        return None
    m = len(a) >> 1
    return a[m] if len(a) % 2 else (a[m - 1] + a[m]) / 2


def rank(x):
    s = sorted(range(len(x)), key=lambda i: x[i])
    r = [0.0] * len(x)
    i = 0
    while i < len(s):
        j = i
        while j + 1 < len(s) and x[s[j + 1]] == x[s[i]]:
            j += 1
        for t in range(i, j + 1):
            r[s[t]] = (i + j) / 2 + 1
        i = j + 1
    return r


def spear(x, y):
    p = [(a, b) for a, b in zip(x, y) if a is not None and b is not None]
    if len(p) < 6:
        return None, len(p)
    rx, ry = rank([a for a, _ in p]), rank([b for _, b in p])
    mx, my = sum(rx) / len(rx), sum(ry) / len(ry)
    nu = sum((a - mx) * (b - my) for a, b in zip(rx, ry))
    dx = sum((a - mx) ** 2 for a in rx)
    dy = sum((b - my) ** 2 for b in ry)
    return (nu / math.sqrt(dx * dy) if dx and dy else None), len(p)


M32 = 0xFFFFFFFF


def imul(a, b):
    return (a * b) & M32


def rng(seed):
    """mulberry32, identic cu funcția rng() din pagină."""
    st = [seed & M32]

    def r():
        st[0] = (st[0] + 0x6D2B79F5) & M32
        t = st[0]
        t = imul(t ^ (t >> 15), 1 | t)
        t = ((t + imul(t ^ (t >> 7), 61 | t)) & M32) ^ t
        return ((t ^ (t >> 14)) & M32) / 4294967296

    return r


def perm_p(a, b, n=4000):
    if len(a) < 2 or len(b) < 2:
        return None
    obs = abs(median(a) - median(b))
    pool = list(a) + list(b)
    r = rng(1)
    c = 0
    for _ in range(n):
        for i in range(len(pool) - 1, 0, -1):
            j = math.floor(r() * (i + 1))
            pool[i], pool[j] = pool[j], pool[i]
        if abs(median(pool[: len(a)]) - median(pool[len(a):])) >= obs - 1e-12:
            c += 1
    return c / n


# ---------- formatare (la fel ca fmt / pct / n2 din pagină) ----------
def jsround(x):
    return math.floor(x + 0.5)


def group(intpart):
    return f"{intpart:,}".replace(",", ".")


def fmt(n):
    if n is None or not math.isfinite(n):
        return "—"
    v = int(jsround(n))
    return group(v) if v >= 0 else "-" + group(-v)


def pct(x):
    return "—" if x is None else f"{int(jsround(x * 100))}%"


def n2(x):
    if x is None:
        return "—"
    k = jsround(x * 100)
    if k == 0:
        return "-0" if x < 0 else "0"
    v = abs(k) / 100
    s = f"{v:.3f}".rstrip("0").rstrip(".")
    ip, _, fp = s.partition(".")
    return ("-" if k < 0 else "") + group(int(ip)) + ("," + fp if fp else "")


def pfmt(p):
    if p is None:
        return "—"
    return "< 0,005" if p < 0.005 else n2(p)


def de(n):
    n = int(n or 0)
    return "de " if (n % 100 == 0 and n > 0) or n % 100 >= 20 else ""


def cl(n):
    if n is None:
        return "— clipuri"
    n = int(n)
    return "1 clip" if n == 1 else f"{n} {de(n)}clipuri"


def time_text(t):
    if t is None:
        return "legătura cu timpul nu se poate calcula"
    if abs(t) < 0.3:
        return f"nu se suprapune mult cu timpul (rho {n2(t)})"
    return f"se suprapune parțial cu timpul (rho {n2(t)})"


# ---------- clipuri, cifre, filtre (la fel ca pagina) ----------
def sheet_val(c, k):
    s = c.get("sheet")
    if not is_obj(s):
        return None
    return fnum(s.get(k))


def eq1(k):
    return lambda c: None if sheet_val(c, k) is None else sheet_val(c, k) == 1


def gt0(k):
    return lambda c: None if sheet_val(c, k) is None else sheet_val(c, k) > 0


def ge1(k):
    return lambda c: None if sheet_val(c, k) is None else sheet_val(c, k) >= 1


FILT = {
    "judet": ("Subiect pe o zonă întreagă (nu un singur loc)", lambda c: True if c.get("kind") == "explicativ judet" else False if c.get("kind") == "explicativ local" else None),
    "F1_face0": ("Față expresivă în cadrul 0", eq1("F1_face0")),
    "F2_addr_you": ("Adresare directă în propoziția 1", eq1("F2_addr_you")),
    "F3_bigname_s1": ("Nume mare în propoziția 1", eq1("F3_bigname_s1")),
    "F4_socialproof": ("Dovadă socială", gt0("F4_socialproof_s")),
    "F5_promise": ("Promisiune", gt0("F5_promise_s")),
    "F9_person_before_number": ("Om cu nume înaintea cifrelor", eq1("F9_person_before_number")),
    "F12_loss": ("Miza ca pierdere", ge1("F12_loss_frame")),
    "F13_we": ("„Noi” (apartenență la un grup)", eq1("F13_we")),
    "F17_final_q": ("Final cu întrebare despre om", ge1("F17_final_q_viewer")),
    "F18_next": ("Continuare concretă", eq1("F18_next_concrete")),
    "F20_requests": ("Cereri de reacții", gt0("F20_requests")),
    "F21_follow": ("Cere urmărire", eq1("F21_follow_ask")),
    "F22_honest_no": ("Răspuns cinstit „nu”", eq1("F22_honest_no")),
    "V1_ciudat": ("Ceva neobișnuit, văzut în primele 3 secunde", eq1("V1_ciudat")),
}


def d7(c):
    real = c.get("real")
    if not is_obj(real):
        return None
    if is_obj(real.get("d7")) and gt(fnum(real["d7"].get("fy")), 0):
        return real["d7"]
    L = real.get("latest")
    a = fnum(L.get("age_h")) if is_obj(L) else None
    if is_obj(L) and a is not None and a >= 168 and gt(fnum(L.get("fy")), 0):
        return L
    return None


def h48(c):
    real = c.get("real")
    if not is_obj(real):
        return None
    L = real.get("h48")
    return L if is_obj(L) and gt(fnum(L.get("fy")), 0) else None


def age_of(L, default):
    a = fnum(L.get("age_h")) if is_obj(L) else None
    return a if a is not None else default


def stat_rows(clips):
    # toate clipurile cu cifre la 7 zile, de orice fel, fără reclame și fără cele scoase din calcule (noStats)
    rows = [c for c in clips if d7(c) and isinstance(c.get("kind"), str) and c["kind"] != "promo" and c.get("noStats") is not True]
    return sorted(rows, key=lambda c: (c.get("day") if isinstance(c.get("day"), str) else "", str(c.get("slug"))))


def filter_stats(clips):
    rows = stat_rows(clips)
    out = {}
    fy = lambda r: fnum(d7(r).get("fy"))
    for k, (label, f) in FILT.items():
        vals = [f(r) for r in rows]
        a = [r for r, v in zip(rows, vals) if v is True]
        b = [r for r, v in zip(rows, vals) if v is False]
        t, _ = spear([None if v is None else (1 if v else 0) for v in vals], list(range(len(rows))))
        out[k] = dict(label=label, na=len(a), nb=len(b), unk=len(rows) - len(a) - len(b),
                      ma=median([fy(r) for r in a]), mb=median([fy(r) for r in b]),
                      p=perm_p([math.log10(fy(r)) for r in a], [math.log10(fy(r)) for r in b]), time=t, q=None)
    ks = sorted([k for k in out if out[k]["p"] is not None], key=lambda k: out[k]["p"])
    mn = 1.0
    for i in range(len(ks) - 1, -1, -1):
        mn = min(mn, out[ks[i]]["p"] * len(ks) / (i + 1))
        out[ks[i]]["q"] = mn
    words = [sheet_val(r, "words") if sheet_val(r, "words") is not None else fnum(r.get("words")) for r in rows]
    rho, n = spear(words, [fnum(d7(r).get("r10")) for r in rows])
    t, _ = spear(words, list(range(len(rows))))
    out["words"] = dict(label="Numărul de cuvinte (față de ținerea la 10 s)", rho=rho, n=n, time=t)
    out["_n"] = len(rows)
    out["_m"] = len(ks)
    return out


def passes(r):
    if not is_obj(r) or r.get("rho") is None:
        return False
    n = fnum(r.get("n")) or 0
    return (n >= 30 and r["rho"] >= 0.36) or (n >= 20 and r["rho"] >= 0.45)


def cal_ok(r):
    return passes(r) and r.get("p") is not None and r["p"] < 0.05 and (r.get("lengthRho") is None or r["rho"] > r["lengthRho"])


# varianta personajelor panelului (aceeași ca PERS_VERSION din pagină): calibrarea și comparația pe clipurile noi
# se fac doar pentru panelul de acum; cele făcute cu personajele vechi nu mai spun nimic despre el
PERS_VERSION = "g1"


def prospective(clips):
    """Același calcul ca prospective() din pagină: panelul simulat față de cifrele reale la 2 s, pe clipurile noi."""
    app = [c for c in clips if c.get("source") == "app" and is_obj(c.get("analysis")) and is_obj(c["analysis"].get("panel"))
           and c["analysis"]["panel"].get("pers") == PERS_VERSION
           and is_obj(c.get("real")) and is_obj(c["real"].get("h48")) and fnum(c["real"]["h48"].get("r2")) is not None]
    if len(app) < 6:
        return None
    rho, n = spear([fnum(c["analysis"]["panel"].get("r2")) for c in app], [fnum(c["real"]["h48"]["r2"]) for c in app])
    return {"n": n, "rho": rho}


def compute_props(st, w, cal, date, pros=None):
    """Aceeași funcție ca computeProps() din pagină. Întoarce propunerile valabile azi."""
    out = []
    if not w or st["_n"] < MIN_ROWS:
        return out
    items = w.get("items") if is_obj(w.get("items")) else {}
    N = st["_n"]
    for k, s in st.items():
        if k in ("_n", "_m", "words"):
            continue
        i = items.get(k)
        if not is_obj(i) or i.get("locked"):
            continue
        d = (1 if s["ma"] > s["mb"] else -1) if (s["ma"] is not None and s["mb"] is not None) else None
        unk = f", {s['unk']} necunoscute" if s["unk"] else ""
        if i.get("active") and s["p"] is not None and d is not None and (s["p"] > 0.3 or d != i.get("dir")):
            ev = f"la {date}: mediana {fmt(s['ma'])} cu ({s['na']}) față de {fmt(s['mb'])} fără ({s['nb']}){unk}, p {pfmt(s['p'])}" + ("; semnul s-a întors" if d != i.get("dir") else "") + f"; {cl(N)} cu ≥7 zile"
            out.append(dict(k=k, mode="off", to=dict(i, active=False, status="slăbit", note=ev, n=N, date=date), what=f"Scoate „{s['label']}” din scor", ev=ev))
        if (not i.get("active")) and s["q"] is not None and s["q"] < 0.1 and min(s["na"], s["nb"]) >= 5 and d is not None and abs(s["time"] or 0) < 0.5:
            ev = f"la {date}: mediana {fmt(s['ma'])} cu ({s['na']}) față de {fmt(s['mb'])} fără ({s['nb']}){unk}, p {pfmt(s['p'])}, corectat pentru {st['_m']} {de(st['_m'])}comparații {pfmt(s['q'])}; {time_text(s['time'])}; {cl(N)} cu ≥7 zile"
            out.append(dict(k=k, mode="on", to=dict(i, active=True, dir=d, status="semn", note=ev, n=N, date=date),
                            what=f"Pune „{s['label']}” în scor (merge cu {'mai multe' if d > 0 else 'mai puține'} vizualizări; semn, nu dovadă)", ev=ev))
    ws, wi = st["words"], items.get("words")
    if is_obj(wi) and wi.get("active") and ws["rho"] is not None and abs(ws["rho"]) < 0.15:
        ev = f"la {date}: rho cuvinte–ținere la 10 s {n2(ws['rho'])} pe {cl(ws['n'])}"
        out.append(dict(k="words", mode="off", to=dict(wi, active=False, status="slăbit", note=ev, n=ws["n"], date=date), what="Scoate „text scurt” din scor", ev=ev))
    if cal:
        res = cal.get("res") if is_obj(cal.get("res")) else {}
        bad_pros = bool(pros) and pros["n"] >= 10 and pros["rho"] is not None and pros["rho"] < 0.2
        cal_any = any(cal_ok(res.get(m)) for m in ("r2", "r10", "r30"))
        if w.get("panelTrusted"):
            trust = cal_any and not bad_pros  # se pierde ușor
        else:  # se câștigă greu: pe clipurile noi trebuie rho ≥ 0,36 pe cel puțin 20, dacă sunt deja 10 sau mai multe
            trust = cal_any and not bad_pros and (not pros or pros["n"] < 10 or (pros["n"] >= 20 and pros["rho"] is not None and pros["rho"] >= 0.36))
        if trust != bool(w.get("panelTrusted")):
            lab = {"r2": "2 s", "r10": "10 s", "r30": "30 s"}
            parts = []
            for m in ("r2", "r10", "r30"):
                r = res.get(m) if is_obj(res.get(m)) else {}
                nn = fnum(r.get("n"))
                parts.append(f"{lab[m]}: rho {n2(r.get('rho'))} pe {cl(int(nn)) if nn is not None else '— clipuri'}, p {pfmt(r.get('p'))}, {'trece' if cal_ok(r) else 'nu trece'}")
            ncl = len(cal["clips"]) if isinstance(cal.get("clips"), list) else None
            ev = f"calibrarea din {cal.get('date')}, pe {cl(ncl)} vechi: " + "; ".join(parts)
            if pros:
                ev += f"; pe clipurile noi: rho {n2(pros['rho'])} pe {cl(pros['n'])}" + (" (sub 0,2, deci nu ghicește)" if bad_pros else "")
            out.append(dict(k="_panel", mode="on" if trust else "off", to=bool(trust),
                            what="Panelul simulat (nu oameni reali) poate intra în decizii" if trust else "Panelul simulat (nu oameni reali) iese din decizii", ev=ev))
    return out


def app_rows(clips):
    rows = [c for c in clips if c.get("source") == "app" and is_obj(c.get("analysis")) and h48(c)]
    return sorted(rows, key=lambda c: (c.get("day") if isinstance(c.get("day"), str) else "", str(c.get("slug"))))


def ratio(a, b):
    a, b = fnum(a), fnum(b)
    return a / b if a is not None and b else None


def rules_ratio(A):
    """Scorul regulilor g1–g14, când au venit toate. Regulile adăugate mai târziu nu intră: clipurile vechi nu le au."""
    g = {str(r.get("id")): r.get("ok") is True for r in (A.get("rules") or []) if is_obj(r)}
    core = [g.get(f"g{i}") for i in range(1, 15)]
    return None if None in core else sum(core) / 14


def ev_ratio(c):
    e = c["analysis"].get("evid")
    return ratio(e.get("hit"), e.get("of")) if is_obj(e) else None


def self_check(clips, pros):
    """Cât au prezis părțile scorului, pe clipurile analizate aici care au cifre la 48 h."""
    rows = app_rows(clips)
    fy = [fnum(h48(c)["fy"]) for c in rows]
    r1, n1 = spear([rules_ratio(c["analysis"]) for c in rows], fy)
    r2, n2_ = spear([ev_ratio(c) for c in rows], fy)
    return {"n": len(rows), "rules": {"rho": r1, "n": n1}, "evid": {"rho": r2, "n": n2_}, "panel": pros}


def rule_stats(clips):
    """Pentru fiecare regulă din script: clipurile analizate aici care au trecut-o față de cele care au picat-o."""
    rows = [c for c in app_rows(clips) if isinstance(c["analysis"].get("rules"), list)]
    groups, names = {}, {}
    for idx, c in enumerate(rows):
        for r in c["analysis"]["rules"]:
            # „nu se aplică” nu e nici trecut, nici picat
            if is_obj(r) and isinstance(r.get("id"), str) and isinstance(r.get("ok"), bool) and not r.get("na"):
                groups.setdefault(r["id"], []).append((fnum(h48(c)["fy"]), r["ok"], idx))
                names[r["id"]] = str(r.get("name") or r["id"])[:120]
    out = {}
    for rid in sorted(groups):
        a = [v for v, ok, _ in groups[rid] if ok]
        b = [v for v, ok, _ in groups[rid] if not ok]
        p = perm_p([math.log10(v) for v in a], [math.log10(v) for v in b]) if min(len(a), len(b)) >= 10 else None
        t, _ = spear([1 if ok else 0 for _, ok, _ in groups[rid]], [i for _, _, i in groups[rid]])
        out[rid] = dict(name=names[rid], na=len(a), nb=len(b), ma=median(a), mb=median(b), p=p, q=None, time=t)
    ks = sorted([k for k in out if out[k]["p"] is not None], key=lambda k: out[k]["p"])
    mn = 1.0
    for i in range(len(ks) - 1, -1, -1):
        mn = min(mn, out[ks[i]]["p"] * len(ks) / (i + 1))
        out[ks[i]]["q"] = mn
    return out, len(rows), len(ks)


def rule_changes(rs, m, w, date):
    rules = w.get("rules") if is_obj(w.get("rules")) else {}
    out = []
    for rid, s in rs.items():
        if s["p"] is None or s["ma"] is None or s["mb"] is None:
            continue
        d = 1 if s["ma"] > s["mb"] else -1
        cur = rules.get(rid) if is_obj(rules.get(rid)) else None
        cur_mode = cur.get("mode") if cur else None
        if s["q"] is not None and s["q"] < 0.1 and abs(s["time"] or 0) < 0.5:
            mode = "semn+" if d > 0 else "semn-"
        elif cur_mode in ("semn+", "semn-") and (s["p"] > 0.3 or (d > 0) != (cur_mode == "semn+")):
            mode = "slăbit"
        elif s["p"] > 0.5 and cur_mode != "nimic":
            mode = "nimic"
        else:
            continue
        if cur_mode == mode:
            continue
        ev = f"la {date}: mediana {fmt(s['ma'])} când a trecut ({cl(s['na'])}) față de {fmt(s['mb'])} când a picat ({cl(s['nb'])}), p {pfmt(s['p'])}, corectat pentru {m} {de(m)}reguli {pfmt(s['q'])}; {time_text(s['time'])}"
        if mode == "nimic":
            what, status = f"Regula „{s['name']}” n-a contat în clipurile tale", "n-a contat la tine"
        elif mode == "slăbit":
            what, status = f"Regula „{s['name']}”: semnul de dinainte nu mai ține", "semnul nu mai ține"
        else:
            what = f"Regula „{s['name']}”: când e trecută, clipurile au {'mai multe' if d > 0 else 'mai puține'} vizualizări (semn, nu dovadă)"
            status = "semn în datele tale" if d > 0 else "semn invers în datele tale"
        to = {"mode": mode, "status": status, "dir": d if mode in ("semn+", "semn-") else None, "note": ev, "n": s["na"] + s["nb"], "date": date, "name": s["name"]}
        out.append(dict(k="rule:" + rid, mode=mode, to=to, what=what, ev=ev, n=s["na"] + s["nb"]))
    return out


def key_n(key, st, rs, pros):
    """Câte clipuri spun ceva despre exact acest lucru (aceeași funcție ca keyN din pagină)."""
    if key == "_panel":
        return (pros or {}).get("n") or 0
    if key == "words":
        return st["words"]["n"] or 0
    if key.startswith("rule:"):
        r = rs.get(key[5:])
        return (r["na"] + r["nb"]) if r else 0
    s = st.get(key)
    return (s["na"] + s["nb"]) if is_obj(s) and "na" in s else 0


def evid_with(c, items):
    """Raportul semnelor favorabile pentru un clip, cu un set dat de ponderi (ca evidenceFor din pagină)."""
    hit = of = 0
    for k, i in items.items():
        if not is_obj(i) or not i.get("active"):
            continue
        if k == "words":
            wv = sheet_val(c, "words")
            wv = wv if wv is not None else fnum(c.get("words"))
            if wv is None:
                continue
            of += 1
            hit += 1 if wv <= 250 else 0
            continue
        F = FILT.get(k)
        if not F:
            continue
        v = F[1](c)
        if v is None:
            continue
        of += 1
        hit += 1 if v == ((i.get("dir") or 1) > 0) else 0
    return hit / of if of else None


def make_lessons(st, items, rules, rs, sc, date):
    L = []
    for k, s in st.items():
        if k in ("_n", "_m", "words"):
            continue
        i = items.get(k)
        if is_obj(i) and i.get("active") and s["ma"] is not None and s["mb"] is not None:
            d = 1 if s["ma"] > s["mb"] else -1
            holds = d == (i.get("dir") or 1)
            L.append(f"„{s['label']}”: când e prezent, mediana în „Pentru tine” e {fmt(s['ma'])}; când lipsește, {fmt(s['mb'])} ({s['na']} / {cl(s['nb'])}, p corectat {pfmt(s['q'])})."
                     + ("" if holds else " Semnul s-a întors față de ce era în scor.") + " Semn, nu dovadă.")
    ws, wi = st["words"], items.get("words")
    if is_obj(wi) and wi.get("active") and ws["rho"] is not None:
        over = "; se suprapune cu timpul" if ws["time"] is not None and abs(ws["time"]) >= 0.5 else ""
        L.append(f"Lungimea textului față de ținerea la 10 s: rho {n2(ws['rho'])} pe {cl(ws['n'])} (minus = textul lung ține mai slab{over}). Semn, nu dovadă.")
    for rid, r in sorted(rules.items()):
        if not is_obj(r) or r.get("mode") not in ("semn+", "semn-"):
            continue
        s = rs.get(rid)
        if not s or s["ma"] is None or s["mb"] is None:
            continue
        d = 1 if s["ma"] > s["mb"] else -1
        if (d > 0) == (r.get("mode") == "semn+"):
            L.append(f"Regula „{r.get('name', rid)}”: când e trecută, mediana e {fmt(s['ma'])}; când pică, {fmt(s['mb'])} ({s['na']} / {cl(s['nb'])} analizate aici). Semn, nu dovadă.")
        else:
            L.append(f"Regula „{r.get('name', rid)}”: semnul învățat nu mai ține azi ({s['na']} / {cl(s['nb'])}).")
    nothing = [f"{s['label']} ({s['na']} / {s['nb']})" for k, s in st.items() if k not in ("_n", "_m", "words") and s["p"] is not None and s["p"] > 0.5
               and min(s["na"], s["nb"]) >= 5 and not (is_obj(items.get(k)) and items[k].get("active"))]
    if nothing:
        L.append("N-au despărțit clipurile tale (clipuri cu / fără): " + ", ".join(nothing[:5]) + ".")
    pros = sc.get("panel")
    if pros and pros.get("rho") is not None:
        r = pros["rho"]
        verdict = "nu ghicește" if r < 0.2 else ("ghicește puțin" if r < 0.36 else "ghicește destul de bine")
        L.append(f"Panelul simulat (nu oameni reali) față de rămașii reali la 2 s, pe clipurile noi: rho {n2(r)} pe {cl(pros['n'])}, adică {verdict} (0 = la întâmplare, minus = invers). Semn, nu dovadă.")
    elif pros:
        L.append(f"Panelul simulat (nu oameni reali): pe {cl(pros['n'])} noi nu se poate calcula încă o legătură cu cifrele reale.")
    for key, lab in (("rules", "Scorul de reguli"), ("evid", "Semnele din date")):
        x = sc.get(key) or {}
        if x.get("rho") is not None:
            L.append(f"{lab} față de vizualizările reale la 48 h: rho {n2(x['rho'])} pe {cl(x['n'])} analizate aici. Semn, nu dovadă.")
    L.append(f"Lecțiile vin din {cl(st['_n'])} cu cifre la 7 zile și {cl(sc['n'])} analizate aici cu cifre la 48 h; se recalculează la fiecare verificare ({date}).")
    return L


def add_days(day, n):
    return (dt.date.fromisoformat(day) + dt.timedelta(days=n)).isoformat()


def retention_line(L):
    r2, r3 = fnum(L.get("r2")), fnum(L.get("r3"))
    first = f"la 2 s {pct(r2)}" if r2 is not None else (f"la 3 s {pct(r3)} (lipsește 2 s)" if r3 is not None else "la 2 s —")
    return f"Rămași: {first}, la 10 s {pct(fnum(L.get('r10')))}, la 30 s {pct(fnum(L.get('r30')))}."


REAL_KEYS = ("fy", "r2", "r3", "r10", "r30")


def real_snapshot(L):
    return {k: fnum(L.get(k)) for k in REAL_KEYS}


# ---------- verificarea ----------
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--db", required=True)
    ap.add_argument("--today", required=True, help="data de azi, ora României, AAAA-LL-ZZ")
    ap.add_argument("--out", required=True)
    ap.add_argument("--meta-version", type=int, required=True, help="versiunea documentului meta/current, din listare")
    a = ap.parse_args()
    try:
        today = dt.date.fromisoformat(a.today).isoformat()
    except ValueError:
        print(f"OPRIT, nu scriu nimic: --today trebuie scris AAAA-LL-ZZ, nu „{a.today}”", file=sys.stderr)
        sys.exit(2)

    bad = []
    clips_map = load_dir(a.db, "clips", bad)
    weights = load_dir(a.db, "weights", bad)
    metas = load_dir(a.db, "meta", bad)
    calib = load_dir(a.db, "calibration", bad)
    reviews = load_dir(a.db, "reviews", bad)
    proposals = load_dir(a.db, "proposals", bad)
    loop = load_dir(a.db, "loop", bad)
    changelog = load_dir(a.db, "changelog", bad)
    selfchecks = load_dir(a.db, "selfchecks", bad)
    print(f"Încărcat: clips {len(clips_map)}, weights {len(weights)}, meta {len(metas)}, calibration {len(calib)}, reviews {len(reviews)}, proposals {len(proposals)}, loop {len(loop)}, changelog {len(changelog)}, selfchecks {len(selfchecks)}")
    meta = metas.get("current")
    wid = (meta or {}).get("weights") or "w1"
    errors = []
    if not clips_map:
        errors.append("nu am găsit niciun clip în baza citită")
    if meta is None:
        errors.append("lipsește meta/current")
    if wid not in weights:
        errors.append(f"lipsesc ponderile {wid}")
    if bad:
        errors.append("documente care nu se pot citi: " + ", ".join(bad[:10]))
    if errors:
        print("OPRIT, nu scriu nimic: " + "; ".join(errors), file=sys.stderr)
        sys.exit(2)
    os.makedirs(os.path.join(a.out, "docs"), exist_ok=True)

    for k, c in clips_map.items():
        c["slug"] = c.get("slug") if isinstance(c.get("slug"), str) and c.get("slug") else k
    clips = list(clips_map.values())
    w = weights[wid]
    docs = {}
    problems = []

    def new_doc(coll, doc_id, data):
        existing = {"reviews": reviews, "proposals": proposals, "weights": weights, "changelog": changelog, "selfchecks": selfchecks}.get(coll, {})
        if doc_id in existing or (coll, doc_id) in docs:
            return False
        docs[(coll, doc_id)] = data
        return True

    def valid_day(c):
        d = c.get("day")
        try:
            return isinstance(d, str) and dt.date.fromisoformat(d) is not None
        except ValueError:
            return False

    by_day = sorted([c for c in clips if valid_day(c)], key=lambda c: (c["day"], c["slug"]))

    # 1) verificările clip cu clip, la 48 h și la 7 zile. Se verifică clipurile analizate aici; dacă în bază scrie de
    #    când (meta/current.lab.checkFrom), toate clipurile de la ziua aceea încoace. Celelalte sunt baza de comparație.
    lab = meta.get("lab") if is_obj(meta.get("lab")) else {}
    start = lab.get("checkFrom") if isinstance(lab.get("checkFrom"), str) else None
    new_reviews, missing, overdue = [], [], []
    for c in by_day:
        if c.get("draft") is True:  # o ciornă nu e postată, deci nu are cifre de așteptat
            continue
        if (c["day"] < start) if start else (c.get("source") != "app"):
            continue
        slug = c["slug"]
        try:
            prev_same = [x for x in by_day if (x["day"], x["slug"]) < (c["day"], slug) and x.get("kind") == c.get("kind")]
            for stage, getter, due, late in (("h48", h48, 3, 14), ("d7", d7, 8, 21)):
                L = getter(c)
                stage_ro = "48 h" if stage == "h48" else "7 zile"
                if not L:
                    if today >= add_days(c["day"], due):
                        missing.append(f"{slug}: lipsesc cifrele de la {stage_ro}")
                    if today >= add_days(c["day"], late):
                        overdue.append(f"{slug}: cifrele de la {stage_ro} întârzie")
                    continue
                snap = real_snapshot(L)
                pat = re.compile("^" + re.escape(f"{slug}-{stage}") + r"(-v(\d+))?$")
                versions = sorted((int(m.group(2)) if m.group(2) else 1, rid) for rid in reviews for m in [pat.match(rid)] if m)
                prev_rv = reviews[versions[-1][1]] if versions else None
                if prev_rv is not None:
                    old = prev_rv.get("real") if is_obj(prev_rv.get("real")) else {}
                    if all(fnum(old.get(k)) == snap[k] for k in REAL_KEYS):
                        continue
                ver = (versions[-1][0] + 1) if versions else 1
                rid = f"{slug}-{stage}" if ver == 1 else f"{slug}-{stage}-v{ver}"
                fy = snap["fy"]
                if stage == "h48":
                    pool = [(fnum(h48(x)["fy"]), age_of(h48(x), 48)) for x in prev_same if h48(x)]
                    pool = [p for p in pool if 30 <= p[1] <= 72][-10:]
                else:
                    pool = [(fnum(d7(x)["fy"]), age_of(d7(x), 168)) for x in prev_same if d7(x)][-10:]
                txt = []
                if prev_rv is not None:
                    txt.append(f"Cifre corectate la {today}; înlocuiește verificarea din {prev_rv.get('at', '—')}.")
                base = median([p[0] for p in pool]) if len(pool) >= 3 else None
                if base is not None:
                    amin, amax = min(p[1] for p in pool), max(p[1] for p in pool)
                    txt.append(f"„Pentru tine” {fmt(fy)}, {'peste' if fy >= base else 'sub'} mediana a {len(pool)} clipuri de același fel citite la {fmt(amin)}–{fmt(amax)} h ({fmt(base)}).")
                    if stage == "d7":
                        late_n = sum(1 for p in pool if p[1] > 192)
                        if late_n:
                            txt.append(f"Atenție: {late_n} din {len(pool)} clipuri din bază au fost citite mai târziu de 8 zile, când aveau deja mai multe vizualizări; comparația e doar orientativă.")
                else:
                    txt.append(f"„Pentru tine” {fmt(fy)}. Nu am destule clipuri de același fel citite la aceeași vârstă ca să compar.")
                txt.append(retention_line(L))
                rv = {"slug": slug, "stage": stage, "version": ver, "at": today, "by": BY, "real": snap,
                      "baseline": {"median_fy": base, "n": len(pool), "ages_h": [p[1] for p in pool]},
                      "vs_baseline": None if base is None else ("peste" if fy >= base else "sub"),
                      "label": "un singur clip: semn, nu dovadă"}
                A = c.get("analysis") if is_obj(c.get("analysis")) else {}
                P = A.get("panel") if is_obj(A.get("panel")) else None
                if P:
                    err = {}
                    for m in ("r2", "r10", "r30"):
                        pv, rvv = fnum(P.get(m)), snap[m]
                        if pv is not None and rvv is not None:
                            err[m] = int(jsround((pv - rvv) * 100))
                    rv["predicted"] = {"panel": {m: fnum(P.get(m)) for m in ("r2", "r10", "r30")}, "error_points": err}
                    if err:
                        txt.append("Panelul simulat (nu oameni reali) a greșit cu " + ", ".join(
                            f"{'+' if v > 0 else ''}{v} puncte la {m[1:]} s" for m, v in err.items()) + " (plus = a ghicit prea mult).")
                if fnum(A.get("rulesTotal")):
                    ev = A.get("evid") if is_obj(A.get("evid")) else {}
                    sc = {"rulesPass": fnum(A.get("rulesPass")), "rulesTotal": fnum(A.get("rulesTotal")), "evidHit": fnum(ev.get("hit")), "evidOf": fnum(ev.get("of"))}
                    rv["score"] = sc
                    part = " (parțial: n-au venit toate regulile citite de Claude)" if A.get("version") == "general-1" and rules_ratio(A) is None else ""
                    txt.append(f"Scorul dat înainte: reguli {fmt(sc['rulesPass'])}/{fmt(sc['rulesTotal'])}{part}, semne din date {fmt(sc['evidHit'])}/{fmt(sc['evidOf'])}. Cu un clip nu se poate spune dacă scorul a avut dreptate.")
                if isinstance(c.get("applied"), list) and [x for x in c["applied"] if is_obj(loop.get(str(x)))]:
                    rv["applied"] = [str(x) for x in c["applied"] if is_obj(loop.get(str(x)))]
                    def short(i):
                        t = loop.get(i, {}).get("text") if is_obj(loop.get(i)) else None
                        if not isinstance(t, str) or not t:
                            return i
                        w = t.split()
                        return " ".join(w[:6]) + ("…" if len(w) > 6 else "")
                    txt.append("Punctele din buclă aplicate: " + "; ".join(f"„{short(i)}”" for i in rv["applied"]) + ".")
                adv = A.get("advice") if isinstance(A.get("advice"), list) else []
                if adv:
                    rv["advice_given"] = [str(x.get("what", "") if is_obj(x) else x)[:140] for x in adv[:6]]
                txt.append("Un singur clip: semn, nu dovadă.")
                rv["lines"] = txt
                if new_doc("reviews", rid, rv):
                    new_reviews.append((slug, stage, txt))
        except Exception as e:  # un clip stricat nu oprește verificarea celorlalte
            problems.append(f"{slug}: nu l-am putut verifica ({type(e).__name__})")

    # 2) cât au prezis propriile predicții (panelul, scorul de reguli, semnele din date)
    pros = prospective(clips)
    if pros:
        pros["at"] = today
    sc = self_check(clips, pros)

    # 3) învățarea: ponderile filtrelor, încrederea în panel, regulile, verificarea propriilor schimbări
    st = filter_stats(clips)
    cals = [x for x in calib.values() if is_obj(x) and x.get("pers") == PERS_VERSION]
    cal = sorted(cals, key=lambda x: str(x.get("at")), reverse=True)[0] if cals else None
    auto = bool((meta or {}).get("autoApply"))
    items0 = w.get("items") if is_obj(w.get("items")) else {}
    rules0 = w.get("rules") if is_obj(w.get("rules")) else {}

    rs, n_rule_rows, m_rules = rule_stats(clips)

    def decisions(key, mode):
        """Cât de multe clipuri spuneau ceva despre acest lucru când creatorul (sau verificarea) l-a respins sau anulat."""
        out = []
        for x in proposals.values():
            if is_obj(x) and x.get("key") == key and x.get("mode") == mode and x.get("status") == "respinsă":
                out.append(fnum(x.get("n_key")) or 0)
        for ce in changelog.values():
            if is_obj(ce) and ce.get("undoneAt") and isinstance(ce.get("changes"), list):
                un = ce.get("undoneN") if is_obj(ce.get("undoneN")) else {}
                for ch in ce["changes"]:
                    if is_obj(ch) and ch.get("key") == key and ch.get("mode") == mode:
                        out.append(fnum(un.get(key)) or 0)
        for x in selfchecks.values():
            if is_obj(x) and x.get("result") == "anulată" and isinstance(x.get("reverted"), list):
                for ch in x["reverted"]:
                    if is_obj(ch) and ch.get("key") == key and ch.get("mode") == mode:
                        out.append(fnum(ch.get("n_key")) or 0)
        return out

    def gate(key, mode):
        """ok = se poate aplica; propune = a fost respins/anulat, deci doar propun; oprit = încă nu sunt destule clipuri noi."""
        dec = decisions(key, mode)
        if not dec:
            return "ok"
        return "oprit" if key_n(key, st, rs, pros) < max(dec) + 5 else "propune"

    def cur_val(key):
        if key == "_panel":
            return bool(w.get("panelTrusted"))
        if key.startswith("rule:"):
            return rules0.get(key[5:])
        return items0.get(key)

    candidates = []
    if st["_n"] < MIN_ROWS:
        problems.append(f"doar {cl(st['_n'])} cu cifre la 7 zile; nu schimb ponderile")
    for p in compute_props(st, w, cal, today, pros):
        candidates.append(dict(key=p["k"], mode=p["mode"], kind="panel" if p["k"] == "_panel" else "filter", frm=cur_val(p["k"]), to=p["to"], what=p["what"], ev=p["ev"]))
    for p in rule_changes(rs, m_rules, w, today):
        candidates.append(dict(key=p["k"], mode=p["mode"], kind="rule", frm=cur_val(p["k"]), to=p["to"], what=p["what"], ev=p["ev"]))

    # nivelul 3: își verifică singur schimbările automate de filtre (doar acolo are o măsură care le vede):
    # pe aceleași clipuri noi, recalculează semnele cu schimbarea și fără ea și compară cât au prezis vizualizările reale.
    reviews_of_changes = []
    review_docs = []
    for cid in sorted(changelog):
        ce = changelog[cid]
        if not auto or not is_obj(ce) or not ce.get("auto") or ce.get("undoneAt") or f"review-{cid}" in selfchecks or not isinstance(ce.get("changes"), list):
            continue
        live = [ch for ch in ce["changes"] if is_obj(ch) and ch.get("kind") == "filter" and isinstance(ch.get("key"), str)
                and (ch["key"] in FILT or ch["key"] == "words") and ch.get("mode") in ("on", "off")
                and json.dumps(cur_val(ch["key"]), sort_keys=True) == json.dumps(ch.get("to"), sort_keys=True)]
        if not live:
            continue
        old_items = json.loads(json.dumps(items0))
        for ch in live:
            old_items[ch["key"]] = ch.get("from")
        rows = [c for c in app_rows(clips) if str(c["analysis"].get("atISO") or c.get("day") or "")[:10] >= str(ce.get("at") or "9999")]
        trip = [(evid_with(c, items0), evid_with(c, old_items), fnum(h48(c)["fy"])) for c in rows]
        trip = [t for t in trip if t[0] is not None and t[1] is not None]
        if len(trip) < 10:
            continue
        r_new, n = spear([t[0] for t in trip], [t[2] for t in trip])
        r_old, _ = spear([t[1] for t in trip], [t[2] for t in trip])
        if r_new is None or r_old is None:
            continue
        revert = r_old - r_new >= 0.3
        txt = f"După {ce.get('label')}: pe {cl(n)} analizate de atunci, semnele cu schimbarea au mers cu vizualizările reale cu rho {n2(r_new)}, fără ea cu rho {n2(r_old)}."
        reverted = []
        if revert:
            for ch in live:
                reverted.append({"key": ch["key"], "mode": ch["mode"], "n_key": key_n(ch["key"], st, rs, pros)})
                candidates.append(dict(key=ch["key"], mode="revert", kind="filter", frm=ch.get("to"), to=ch.get("from"), revertOf=cid,
                                       what=f"Anulat automat: {ch.get('what', ch['key'])}", ev=f"pe {cl(n)} analizate după {ce.get('label')}, semnele au prezis mai prost cu schimbarea (rho {n2(r_new)}) decât fără ea (rho {n2(r_old)})"))
        review_docs.append((f"review-{cid}", {"at": today, "change": cid, "version": ce.get("version"), "n": n, "rhoWith": r_new, "rhoWithout": r_old,
                                              "result": "anulată" if revert else "păstrată", "reverted": reverted, "text": txt}))
        reviews_of_changes.append(f"{ce.get('label')}: {'anulată' if revert else 'păstrată'} ({txt})")

    auto_ch, prop_ch = [], []
    for ch in candidates:
        g = "ok" if ch["mode"] == "revert" else gate(ch["key"], ch["mode"])
        if g == "oprit":
            continue
        ch["n_key"] = key_n(ch["key"], st, rs, pros)
        (auto_ch if (auto and g == "ok") else prop_ch).append(ch)

    new_props, applied, nid = [], [], None
    if auto_ch:
        nums = [int(re.sub(r"\D", "", k) or 0) for k in weights]
        nid = "w" + str(max([1] + nums) + 1)
        items = json.loads(json.dumps(items0))
        rules = json.loads(json.dumps(rules0))
        panel = bool(w.get("panelTrusted"))
        for ch in auto_ch:
            if ch["key"] == "_panel":
                panel = bool(ch["to"])
            elif ch["key"].startswith("rule:"):
                if ch["to"] is None:
                    rules.pop(ch["key"][5:], None)
                else:
                    rules[ch["key"][5:]] = ch["to"]
            else:
                items[ch["key"]] = ch["to"]
        body = {k: v for k, v in w.items() if k not in ("label", "date", "title", "basedOn", "id")}
        body.update({"label": nid.upper(), "date": today, "title": "; ".join(ch["what"] for ch in auto_ch)[:300], "basedOn": wid,
                     "items": items, "rules": rules, "panelTrusted": panel, "by": BY})
        new_doc("weights", nid, body)
        new_doc("changelog", f"c{today.replace('-', '')}-{nid}", {
            "at": today, "label": nid.upper(), "version": nid, "before": wid, "auto": True, "n_clips": st["_n"],
            "by": "verificare automată (aplicat automat; îl poți anula din pagină)",
            "what": "; ".join(ch["what"] for ch in auto_ch), "evidence": "; ".join(ch["ev"] for ch in auto_ch),
            "changes": [{"key": ch["key"], "mode": ch["mode"], "kind": ch["kind"], "from": ch["frm"], "to": ch["to"], "what": ch["what"], "ev": ch["ev"],
                         "n_key": ch["n_key"], **({"revertOf": ch["revertOf"]} if ch.get("revertOf") else {})} for ch in auto_ch]})
        for ch in auto_ch:
            if ch["mode"] != "revert":
                pid = f"p-{wid}-{ch['key']}-{ch['mode']}"
                if pid in proposals:
                    pid = f"{pid}-auto-{today}"
                new_doc("proposals", pid, {"at": today, "by": BY, "basedOn": wid, "key": ch["key"], "mode": ch["mode"], "kind": ch["kind"],
                                           "to": ch["to"], "what": ch["what"], "ev": ch["ev"], "status": "aplicată automat", "appliedAs": nid, "decidedAt": today, "n_key": ch["n_key"]})
            applied.append(f"{ch['what']} ({ch['ev']}).")
        items0, rules0 = items, rules
    for ch in prop_ch:
        if ch["mode"] == "revert":
            continue  # o anulare nu se propune: fără aplicare automată nu există schimbări automate de verificat
        base = nid or wid  # dacă azi s-a aplicat ceva automat, propunerea pleacă de la versiunea nouă
        pid = f"p-{base}-{ch['key']}-{ch['mode']}"
        if pid in proposals:  # aceeași propunere a fost respinsă înainte, pe aceleași ponderi: una nouă, cu data de azi
            pid = f"{pid}-{today}"
        if new_doc("proposals", pid, {"at": today, "by": BY, "basedOn": base, "key": ch["key"], "mode": ch["mode"], "kind": ch["kind"],
                                      "from": ch["frm"], "to": ch["to"], "what": ch["what"], "ev": ch["ev"], "status": "propusă", "n_key": ch["n_key"],
                                      **({"note": "ai respins sau ai anulat asta înainte; între timp au apărut clipuri noi, deci doar propun"} if auto and decisions(ch["key"], ch["mode"]) else {})}):
            new_props.append(f"{ch['what']} ({ch['ev']}).")
    for rid_, doc_ in review_docs:
        if doc_["result"] == "anulată" and not nid:
            doc_["result"] = "de anulat, dar nu s-a putut aplica"
        new_doc("selfchecks", rid_, doc_)

    lessons = make_lessons(st, items0, rules0, rs, sc, today)
    new_doc("selfchecks", f"run-{today}", {"at": today, "selfCheck": sc, "lessons": lessons, "weights": nid or wid,
                                           "clipsWith7d": st["_n"], "appClipsWith48h": sc["n"], "rulesLearnedFrom": n_rule_rows})

    # 4) rezumatul
    prev_over = set((meta or {}).get("overdue") or [])
    fresh_over = [m for m in overdue if m not in prev_over]
    out = []
    earlier_today = [r for k, r in sorted(reviews.items()) if is_obj(r) and r.get("at") == today and r.get("by") == BY]
    if earlier_today:
        out.append(f"Scrise deja azi, la o încercare dinainte: {len(earlier_today)} verificări ({', '.join(str(r.get('slug')) + ' ' + ('48 h' if r.get('stage') == 'h48' else '7 zile') for r in earlier_today)}).")
    if new_reviews:
        out.append(f"Am verificat {len(new_reviews)} citiri noi (fiecare clip singur: semn, nu dovadă):")
        for slug, stage, txt in new_reviews:
            out.append(f"- {slug}, la {'48 h' if stage == 'h48' else '7 zile'}: " + " ".join(t for t in txt if not t.startswith("Un singur clip")))
    if pros:
        out.append(f"Panelul simulat (nu oameni reali) față de rămașii reali la 2 s, pe clipurile noi: rho {n2(pros['rho'])} pe {cl(pros['n'])} (0 = la întâmplare; semn, nu dovadă).")
    if applied:
        out.append(f"Am învățat și am schimbat singur ponderile (versiunea {nid.upper()}); le poți anula din pagină, la Auto-îmbunătățire:")
        out += [f"- {p}" for p in applied]
    if new_props:
        out.append("Propuneri noi (le aplici sau le respingi tu din pagină, la Auto-îmbunătățire):")
        out += [f"- {p}" for p in new_props]
    if reviews_of_changes:
        out.append("Mi-am verificat schimbările de dinainte: " + "; ".join(reviews_of_changes) + ".")
    if fresh_over:
        out.append("Cifre care întârzie: " + "; ".join(fresh_over) + ".")
    if problems:
        out.append("Probleme: " + "; ".join(problems) + ".")
    clip_problems = [p for p in problems if "nu l-am putut" in p]
    noteworthy = bool(new_reviews or new_props or applied or reviews_of_changes or fresh_over or clip_problems or earlier_today)
    if not out:
        out.append("Nimic nou de verificat azi.")
    summary = "\n".join(out)
    lines, short = summary.split("\n"), []
    for i, ln in enumerate(lines):
        if len("\n".join(short + [ln])) > 1400:
            short.append(f"… și încă {len(lines) - i} rânduri: vezi verificările și propunerile de mai jos.")
            break
        short.append(ln)

    if (meta or {}).get("lastRun") == today and not (new_reviews or new_props or applied or reviews_of_changes or fresh_over or clip_problems):
        meta_update = {"missing": missing, "overdue": overdue}  # a doua rulare în aceeași zi nu șterge rezumatul primei
    else:
        meta_update = {"lastRun": today, "lastRunSummary": "\n".join(short), "missing": missing, "overdue": overdue,
                       "lastRunCounts": {"reviews": len(new_reviews), "proposals": len(new_props), "applied": len(applied), "clipsWith7d": st["_n"]}}
    meta_update["lessons"] = lessons
    # regulile nu se pot recalcula în pagină: pagina ia de aici care propuneri de reguli mai trec pragul azi
    meta_update["liveRuleProps"] = sorted({f"{ch['key']}|{ch['mode']}" for ch in prop_ch if ch["key"].startswith("rule:")})
    meta_update["selfCheck"] = dict(sc, at=today)
    if pros:
        meta_update["panelProspective"] = pros
    if nid:
        meta_update["weights"] = nid

    def entry(coll, doc_id, data):
        fp = os.path.abspath(os.path.join(a.out, "docs", f"{coll}__{doc_id}.json"))
        with open(fp, "w", encoding="utf8") as fh:
            json.dump(data, fh, ensure_ascii=False)
        return {"op": "set", "collection": coll, "doc_id": doc_id, "file_path": fp}

    early = [entry(c, i, d) for (c, i), d in docs.items() if c == "reviews"]
    final = [entry(c, i, d) for (c, i), d in docs.items() if c != "reviews"]
    mfp = os.path.abspath(os.path.join(a.out, "meta_update.json"))
    with open(mfp, "w", encoding="utf8") as fh:
        json.dump(meta_update, fh, ensure_ascii=False, indent=1)
    final.append({"op": "update", "collection": "meta", "doc_id": "current", "file_path": mfp, "if_version": a.meta_version})
    if len(final) > 50:
        print("OPRIT, nu scriu nimic: prea multe schimbări într-un singur lot", file=sys.stderr)
        sys.exit(2)
    batches = [early[i:i + 50] for i in range(0, len(early), 50)] + [final]
    writes = early + final[:-1]
    with open(os.path.join(a.out, "batches.json"), "w") as fh:
        json.dump(batches, fh, ensure_ascii=False, indent=1)
    with open(os.path.join(a.out, "writes.json"), "w") as fh:
        json.dump(writes, fh, ensure_ascii=False, indent=1)
    with open(os.path.join(a.out, "summary.txt"), "w") as fh:
        fh.write(summary + "\n")
    with open(os.path.join(a.out, "plan.json"), "w") as fh:
        json.dump({"batches": len(batches), "writes": writes, "meta_update": meta_update, "summary": summary, "noteworthy": noteworthy}, fh, ensure_ascii=False, indent=1)
    print(summary)
    print(f"\n[{len(writes)} documente noi + actualizarea lui meta, în {len(batches)} loturi; noteworthy={noteworthy}]")


if __name__ == "__main__":
    main()
