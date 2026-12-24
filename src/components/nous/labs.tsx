import { getEntry } from "@/lib/nous/catalog";
import { hasCountedN, leadProtocol } from "@/lib/nous/protocol";
import type { LabId, NousSearch } from "@/lib/nous/types";
import {
  CompareLab,
  MenuLab,
  NegativityLab,
  OutrageLab,
  VariableLab,
  ZeigarnikLab,
} from "@/components/nous/labs-feed";
import { GapLab, KuleshovLab, OneMoreLab } from "@/components/nous/labs-gaze";
import { Btn, Kicker, Panel } from "@/components/nous/ui";
import { useEffect, useState } from "react";

export const labCatalog: { id: LabId; title: string; source: string; blurb: string }[] = [
  {
    id: "ancorare",
    title: "Ancorarea",
    source: "Tversky & Kahneman, 1974",
    blurb: "1974 nu dă N. Medianele: 25 și 45. Klein, 2014: 6.344 de oameni.",
  },
  {
    id: "incadrare",
    title: "Încadrarea",
    source: "Tversky & Kahneman, 1981",
    blurb: "Aceeași matematică. 152 și 155 de oameni. 72% sigur, 78% risc.",
  },
  {
    id: "pierdere",
    title: "Aversiunea la pierdere",
    source: "Kahneman, Knetsch & Thaler, 1990",
    blurb: "Experimentul 5: 29 de cumpărători, 30 de vânzători. Cana: 5,75 și 2,25.",
  },
  {
    id: "conformitate",
    title: "Conformitatea",
    source: "Asch, 1951",
    blurb: "50 în grup, 37 singuri. 68% din estimări au rămas corecte. Media: 3,84 greșeli din 12.",
  },
  {
    id: "cascada",
    title: "Pragurile",
    source: "Centola, 2010",
    blurb: "1.528 de oameni. Adoptarea: 53,77% în rețele grupate, 38,26% în rețele aleatorii.",
  },
  {
    id: "ignoranta",
    title: "Ignoranța pluralistă",
    source: "Prentice & Miller, 1993",
    blurb: "N=132. Confortul propriu 5,33. Cel atribuit studentului mediu, 7,04.",
  },
  {
    id: "stroop",
    title: "Conflictul Stroop",
    source: "Stroop, 1935",
    blurb: "N=100. Culoarea incompatibilă: 110,3 secunde. Controlul: 63,3.",
  },
  {
    id: "disonanta",
    title: "Disonanța",
    source: "Brehm, 1956",
    blurb: "225 de studente înscrise. După alegerea grea, obiectul respins a scăzut cu 0,66.",
  },
  {
    id: "variabila",
    title: "Recompensa fără orar",
    source: "Ferster & Skinner, 1957",
    blurb:
      "Ferster și Skinner: fără N pe oameni. Flora și Pavlik, 1990: 52 de studenți, contestat.",
  },
  {
    id: "zeigarnik",
    title: "Bucla deschisă",
    source: "Zeigarnik, 1927",
    blurb: "1927: 32 de subiecți, circa 1,9 ori. Meta-analiza pe 38 de publicații: 0,99.",
  },
  {
    id: "negativitate",
    title: "Magnetul de alarmă",
    source: "Brady, 2017",
    blurb:
      "563.312 mesaje. Media pe trei teme: IRR 1,20, circa 20% în plus la retweet. Pe arme, studiul 1: 19%.",
  },
  {
    id: "meniu",
    title: "Meniul deja ales",
    source: "Johnson & Goldstein, 2003",
    blurb: "Raftul ascuns nu are N propriu. Implicitul, la 161 de respondenți: 42% și 82%.",
  },
  {
    id: "comparatie",
    title: "Coșul de maxime",
    source: "Festinger, 1954",
    blurb: "Festinger, 1954, nu dă N. Orben, 2019: 355.358 de adolescenți, cel mult 0,4%.",
  },
  {
    id: "indignare",
    title: "Înainte de sursă",
    source: "Saliență, nu comutator",
    blurb: "Proba nu are N propriu. Costafreda, 2008: 385 de studii. Adolphs, 1999: 9 oameni.",
  },
  {
    id: "kuleshov",
    title: "Tăietura",
    source: "Calbi, 2017",
    blurb: "Barratt, 2016: 36 de oameni. Calbi, 2017: 28 de adulți. Frica: +1,29.",
  },
  {
    id: "gol",
    title: "Gaura din titlu",
    source: "Kang, 2009",
    blurb: "19 scanați. Plata: 10 cu jetoane, 20 cu așteptare. Durerea nu a fost măsurată.",
  },
  {
    id: "inca-unul",
    title: "Încă unul",
    source: "Arkes & Blumer, 1985",
    blurb: "Teatru: 60 de cumpărători, 54 analizați. 4,11 față de 3,32. Clipul nu are N.",
  },
];

export function Labs({
  lab,
  trail,
}: {
  lab?: string;
  go: (next: NousSearch) => void;
  trail?: string;
}) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
  const list = labCatalog.filter((item) => {
    if (!needle) return true;
    return `${item.title} ${item.source} ${item.blurb}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .includes(needle);
  });
  if (!lab) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col gap-4">
        {trail && (
          <a
            href={`?view=creier&trail=${trail}`}
            className="inline-flex min-h-11 items-center text-sm text-muted"
          >
            Înapoi la traseu
          </a>
        )}
        <header>
          <Kicker>Laborator</Kicker>
          <h1 className="mt-2 font-display text-2xl md:text-4xl">
            {labCatalog.length} probe, pe tine.
          </h1>
          <p className="nous-read mt-3 text-muted">
            O încercare nu te diagnostichează. Îți arată protocolul. Efectele clasice sunt, aproape
            toate, diferențe între grupuri, nu sentințe despre un om.
          </p>
        </header>
        <a href="./" className="block rounded-xl border border-accent bg-surface p-4 text-left">
          <span className="font-mono text-xs text-subtle">Pentru ce ai făcut tu</span>
          <span className="mt-1 block font-display text-2xl">Pune-l în Nous</span>
          <span className="mt-1 block text-sm text-muted">
            Un text, o poză, o reclamă, un clip, o pagină sau o întrebare: toate pe prima pagină, în
            aceeași căsuță.
          </span>
        </a>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Caută: Asch, ancoră, Stroop"
          className="min-h-11 w-full rounded-lg border border-line bg-surface px-4 text-base text-fg outline-none placeholder:text-subtle"
        />
        {list.length === 0 && (
          <p className="text-sm text-muted">Nicio probă pentru „{query.trim()}”.</p>
        )}
        <div className="grid gap-3">
          {list.map((item) => (
            <a
              key={item.id}
              href={`?view=lab&lab=${item.id}${trail ? `&trail=${trail}` : ""}`}
              className="block rounded-xl border border-line bg-surface p-4 text-left"
            >
              <span className="font-mono text-xs text-subtle">{item.source}</span>
              <span className="mt-1 block font-display text-2xl">{item.title}</span>
              <span className="mt-1 block text-sm text-muted">{item.blurb}</span>
            </a>
          ))}
        </div>
      </div>
    );
  }

  const meta = labCatalog.find((item) => item.id === lab);
  if (!meta) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        <a href="?view=lab" className="inline-flex min-h-11 items-center text-sm text-muted">
          Toate probele
        </a>
        <p>Proba nu există.</p>
      </div>
    );
  }
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <div className="flex flex-wrap gap-4">
        <a
          href={trail ? `?view=lab&trail=${trail}` : "?view=lab"}
          className="inline-flex min-h-11 items-center text-sm text-muted"
        >
          Toate probele
        </a>
        {trail && (
          <a
            href={`?view=creier&trail=${trail}`}
            className="inline-flex min-h-11 items-center text-sm text-muted"
          >
            Înapoi la traseu
          </a>
        )}
      </div>
      <header>
        <Kicker>{meta?.source}</Kicker>
        <h1 className="mt-2 font-display text-2xl md:text-4xl">{meta?.title}</h1>
      </header>
      {lab === "ancorare" && <AnchorLab />}
      {lab === "incadrare" && <FrameLab />}
      {lab === "pierdere" && <LossLab />}
      {lab === "conformitate" && <ConformLab />}
      {lab === "cascada" && <CascadeLab />}
      {lab === "ignoranta" && <IgnoranceLab />}
      {lab === "stroop" && <StroopLab />}
      {lab === "disonanta" && <DissonanceLab />}
      {lab === "variabila" && <VariableLab />}
      {lab === "zeigarnik" && <ZeigarnikLab />}
      {lab === "negativitate" && <NegativityLab />}
      {lab === "meniu" && <MenuLab />}
      {lab === "comparatie" && <CompareLab />}
      {lab === "indignare" && <OutrageLab />}
      {lab === "kuleshov" && <KuleshovLab />}
      {lab === "gol" && <GapLab />}
      {lab === "inca-unul" && <OneMoreLab />}
      <LabSource lab={meta.id} trail={trail} />
    </div>
  );
}

const labEntry: Record<LabId, string> = {
  ancorare: "ancorare",
  incadrare: "protocol-asian",
  pierdere: "aversiune-pierdere",
  conformitate: "protocol-asch",
  cascada: "praguri",
  ignoranta: "ignoranta-pluralista",
  stroop: "conflict-acc",
  disonanta: "disonanta",
  variabila: "recompensa-variabila",
  zeigarnik: "zeigarnik",
  negativitate: "negativitate",
  meniu: "meniu-algoritmic",
  comparatie: "comparatie-sociala",
  indignare: "salienta",
  kuleshov: "kuleshov",
  gol: "gol-curiozitate",
  "inca-unul": "inca-unul",
};

function metaSource(lab: LabId) {
  const source = labCatalog.find((item) => item.id === lab)?.source ?? "";
  return source.split(",")[0]?.trim().toLowerCase() ?? "";
}

function LabSource({ lab, trail }: { lab: LabId; trail?: string }) {
  const entry = getEntry(labEntry[lab]);
  if (!entry) return null;
  const named = entry.protocols?.find((item) => item.cite.toLowerCase().includes(metaSource(lab)));
  const counted = leadProtocol(entry.protocols, entry.statut);
  const protocol = named && hasCountedN(named.n) ? named : (counted ?? named);
  const uncountedNamed = named && !hasCountedN(named.n) ? named : undefined;
  return (
    <Panel>
      <Kicker>Fișa din atlas</Kicker>
      <a
        href={`?view=lab&lab=${lab}&id=${entry.id}${trail ? `&trail=${trail}` : ""}`}
        className="mt-2 flex min-h-11 items-center text-base text-fg"
      >
        {entry.title}
      </a>
      <p className="nous-read mt-1 text-sm text-muted">{entry.limits}</p>
      {uncountedNamed && (
        <p className="mt-2 font-mono text-xs text-subtle">
          {uncountedNamed.cite} · fără un N citit
        </p>
      )}
      {protocol && protocol !== uncountedNamed ? (
        <p className="mt-2 font-mono text-xs text-subtle">
          {protocol.cite}
          {hasCountedN(protocol.n) ? ` · ${protocol.n}` : " · fără un N citit"}
        </p>
      ) : !uncountedNamed ? (
        <p className="mt-2 text-sm text-muted">Fișa nu are încă un studiu cu N.</p>
      ) : null}
    </Panel>
  );
}

function AnchorLab() {
  const [anchor, setAnchor] = useState(10);
  useEffect(() => {
    setAnchor(Math.random() < 0.5 ? 10 : 65);
  }, []);
  const [phase, setPhase] = useState<"compare" | "estimate" | "done">("compare");
  const [side, setSide] = useState<"mai mic" | "mai mare" | "">("");
  const [guess, setGuess] = useState(40);
  return (
    <Panel>
      <p className="nous-read">
        În protocolul din 1974, roata a dat 10 sau 65, apoi oamenii au estimat procentul țărilor
        africane din ONU. Medianele au fost 25 și 45. Textul nu dă N și nu dă procentul real.
        Studiul numărat e Klein și colab., 2014: 36 de eșantioane, 6.344 de oameni în tot proiectul.
        Pe cele patru întrebări de ancorare, efectul ponderat a fost d = 2,42, 2,23, 1,79 și 1,17.
        Replicarea a dat ancora și a cerut estimarea, fără întrebarea mai mare sau mai mic. Aici
        păstrăm protocolul din 1974. O singură încercare nu e studiul.
      </p>
      {phase === "compare" && (
        <div className="mt-4 flex flex-col gap-3">
          <p>Procentul este mai mare sau mai mic decât {anchor}?</p>
          <div className="flex gap-2">
            <Btn
              variant="ghost"
              onClick={() => {
                setSide("mai mic");
                setPhase("estimate");
              }}
            >
              Mai mic
            </Btn>
            <Btn
              variant="ghost"
              onClick={() => {
                setSide("mai mare");
                setPhase("estimate");
              }}
            >
              Mai mare
            </Btn>
          </div>
        </div>
      )}
      {phase === "estimate" && (
        <div className="mt-4 flex flex-col gap-3">
          <p className="tabular-nums">Estimarea ta: {guess}%</p>
          <input
            type="range"
            min={0}
            max={100}
            value={guess}
            onChange={(event) => setGuess(Number(event.target.value))}
            className="min-h-11 w-full"
          />
          <Btn onClick={() => setPhase("done")}>Închide estimarea</Btn>
        </div>
      )}
      {phase === "done" && (
        <p className="nous-read mt-4 text-sm">
          Ancora a fost {anchor}. Ai zis {side || "—"}, apoi {guess}. Distanța până la ancoră:{" "}
          {Math.abs(guess - anchor)}. În studiul din 1974, medianele au fost 25 după ancora 10 și 45
          după ancora 65. Textul din 1974 nu dă N. Klein, 2014, pe 6.344 de oameni, a găsit ancora
          pe toate cele 36 de eșantioane. O ancoră mare trage grupul în sus, una mică în jos. Pe o
          singură persoană poate să nu se vadă.
        </p>
      )}
    </Panel>
  );
}

function FrameLab() {
  const [gain, setGain] = useState(true);
  useEffect(() => {
    setGain(Math.random() < 0.5);
  }, []);
  const [pick, setPick] = useState<"sigur" | "risc" | "">("");
  return (
    <Panel>
      <p className="nous-read text-sm">
        Problema vorbește de 600 de vieți. Aceeași matematică, două rame. În câștig, siguranța pare
        înțeleaptă. În pierdere, același număr împinge spre risc. Tversky și Kahneman, 1981: 152 de
        oameni în rama de câștig, 155 în rama de pierdere. 72% au ales siguranța în câștig. 78% au
        ales riscul în pierdere.
      </p>
      {!pick && gain && (
        <div className="mt-4 flex flex-col gap-2">
          <p>Dacă adopți programul, cum salvezi?</p>
          <Btn variant="ghost" onClick={() => setPick("sigur")}>
            200 salvați sigur
          </Btn>
          <Btn variant="ghost" onClick={() => setPick("risc")}>
            1/3 șansă să salvezi 600, 2/3 să nu salvezi pe nimeni
          </Btn>
        </div>
      )}
      {!pick && !gain && (
        <div className="mt-4 flex flex-col gap-2">
          <p>Dacă adopți programul, cine moare?</p>
          <Btn variant="ghost" onClick={() => setPick("sigur")}>
            400 mor sigur
          </Btn>
          <Btn variant="ghost" onClick={() => setPick("risc")}>
            1/3 șansă să nu moară nimeni, 2/3 să moară 600
          </Btn>
        </div>
      )}
      {pick && (
        <p className="nous-read mt-4 text-sm">
          Ai ales varianta {pick === "sigur" ? "sigură" : "riscantă"} în rama{" "}
          {gain ? "de câștig" : "de pierdere"}. 200 salvați sigur este identic cu 400 mor sigur. În
          1981, din 152 de oameni în rama de câștig, 72% au ales siguranța. Din 155 în rama de
          pierdere, 78% au ales riscul. O alegere a ta nu dovedește efectul. Îți arată că rama era
          deja în întrebare.
        </p>
      )}
    </Panel>
  );
}

function LossLab() {
  const [role, setRole] = useState<"vanzator" | "cumparator" | "">("");
  useEffect(() => {
    setRole(Math.random() < 0.5 ? "vanzator" : "cumparator");
  }, []);
  const [price, setPrice] = useState(4);
  const [done, setDone] = useState(false);
  return (
    <Panel>
      <p className="nous-read text-sm">
        În 1990, Kahneman, Knetsch și Thaler au dat o cană unora și au lăsat pe alții să o cumpere.
        Experimentul 5: 29 de cumpărători și 30 de vânzători. Mediana de vânzare a fost 5,75 dolari,
        mediana de cumpărare 2,25. S-au făcut 6 schimburi din 14,5 așteptate. Adunate, alte studii
        dau aproape 2 la 1 între pierdere și câștig, dar cifra diferă mult de la unul la altul. Aici
        primești un rol. O singură prețuire nu e eșantionul.
      </p>
      {!role && <p className="mt-4 text-sm text-muted">Se trage rolul.</p>}
      {role && !done && (
        <div className="mt-4 flex flex-col gap-3">
          <p>
            {role === "vanzator"
              ? "Ai cana. Care e prețul minim la care o vinzi?"
              : "Nu ai cana. Care e prețul maxim la care o cumperi?"}
          </p>
          <p className="tabular-nums">Prețul tău: {price.toFixed(2).replace(".", ",")} dolari</p>
          <input
            type="range"
            min={0}
            max={10}
            step={0.25}
            value={price}
            onChange={(event) => setPrice(Number(event.target.value))}
            className="min-h-11 w-full"
          />
          <Btn onClick={() => setDone(true)}>Închide prețul</Btn>
        </div>
      )}
      {role && done && (
        <p className="nous-read mt-4 text-sm">
          Ai fost {role === "vanzator" ? "vânzător" : "cumpărător"} și ai pus{" "}
          {price.toFixed(2).replace(".", ",")} dolari. În experimentul 5, vânzătorii au cerut în
          mediană 5,75, cumpărătorii au oferit 2,25. Diferența de grup e studiul. Prețul tău,
          singur, nu măsoară aversiunea la pierdere.
        </p>
      )}
    </Panel>
  );
}

const lines = [
  { id: "a", label: "A", width: "w-12" },
  { id: "b", label: "B", width: "w-20" },
  { id: "c", label: "C", width: "w-16" },
];

function ConformLab() {
  const [pick, setPick] = useState("");
  const others = ["A", "A", "A", "A"];
  return (
    <Panel>
      <p className="nous-read text-sm">
        Linia de referință are lungimea lui B. Patru oameni înaintea ta spun, clar, A. În protocolul
        lui Asch, ei erau instruiți. Linia rămâne vizibilă. În 1951: 50 în grup și 37 singuri. 68%
        din estimările critice au rămas corecte. Media a fost 3,84 greșeli din 12, față de 0,08 la
        control.
      </p>
      <div className="mt-4 flex flex-wrap items-end gap-3">
        <div>
          <p className="text-xs text-subtle">Referință</p>
          <div className="mt-2 h-1 w-20 bg-fg" />
        </div>
        {lines.map((line) => (
          <div key={line.id}>
            <p className="text-xs text-subtle">{line.label}</p>
            <div className={`mt-2 h-1 bg-muted ${line.width}`} />
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">Înaintea ta: {others.join(", ")}.</p>
      {!pick ? (
        <div className="mt-3 flex gap-2">
          {lines.map((line) => (
            <Btn key={line.id} variant="ghost" onClick={() => setPick(line.label)}>
              {line.label}
            </Btn>
          ))}
        </div>
      ) : (
        <p className="nous-read mt-4 text-sm">
          Ai spus {pick}. Potrivirea vizibilă e B, iar grupul a spus A. Dacă ai spus A, ai mers cu
          grupul împotriva liniei. La Asch, 1951: 50 în grup și 37 singuri. Circa o treime din
          răspunsurile critice au urmat grupul, nu o treime din oameni. În 1951, 68% din estimări au
          rămas corecte. Media a fost 3,84 greșeli din 12, față de 0,08 la control. Un sfert nu a
          cedat deloc. Dacă ai spus B, ai ținut proba. Efectul nu e că toți cedează.
        </p>
      )}
    </Panel>
  );
}

const thresholds = [
  0, 0, 1, 1, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33,
  34, 40, 40, 45, 50, 55, 60, 70, 80,
];

function CascadeLab() {
  const [joined, setJoined] = useState<boolean[]>(() => thresholds.map(() => false));
  const [steps, setSteps] = useState(0);
  const [stalled, setStalled] = useState(false);
  const on = joined.filter(Boolean).length;
  const waiting = thresholds.filter((threshold, index) => !joined[index]);
  const nextNeed = waiting.length ? Math.min(...waiting) : null;

  function step() {
    const count = joined.filter(Boolean).length;
    const next = thresholds.map((threshold, index) => joined[index] || threshold <= count);
    const moved = next.some((value, index) => value !== joined[index]);
    setJoined(next);
    setSteps((value) => value + 1);
    setStalled(!moved);
  }

  return (
    <Panel>
      <p className="nous-read text-sm">
        Un model cu 36 de praguri, nu un sondaj. Doi intră oricum. Următorul intră doar dacă pragul
        lui încape în câți sunt deja înăuntru. Când nu încape, cascada se oprește înainte să ia pe
        toți. La Centola, 2010, pe 1.528 de oameni, înscrierea a ajuns la 53,77% în rețelele grupate
        și la 38,26% în cele aleatorii. Proba de aici nu e acel experiment.
      </p>
      <div className="mt-4 grid grid-cols-6 gap-2">
        {thresholds.map((threshold, index) => (
          <div
            key={`${threshold}-${index}`}
            className={
              joined[index]
                ? "flex h-11 items-center justify-center rounded-sm bg-accent text-xs text-accent-fg tabular-nums"
                : "flex h-11 items-center justify-center rounded-sm border border-line text-xs text-subtle tabular-nums"
            }
          >
            {threshold}
          </div>
        ))}
      </div>
      <Btn className="mt-4" onClick={step} disabled={on === 36}>
        Pas
      </Btn>
      <p className="mt-3 text-sm tabular-nums">
        Activi {on}/36 · pași {steps}.{" "}
        {on === 36
          ? "Cascada a cuprins grupul."
          : stalled
            ? `S-a oprit la ${on} din 36. Următorul cere ${nextNeed}, iar înăuntru sunt ${on}.`
            : steps > 0
              ? "Urcă atât cât pragul următor încape în câți sunt deja înăuntru."
              : "Pornește pasul."}{" "}
        Modelul de aici e Granovetter, pe hârtie, fără un N de oameni. Studiul numărat rămâne
        Centola, 2010: 1.528 de oameni, 53,77% în rețele grupate, 38,26% în rețele aleatorii.
      </p>
    </Panel>
  );
}

const crowd = [
  { name: "Irina", priv: false },
  { name: "Mara", priv: false },
  { name: "Tudor", priv: true },
  { name: "Radu", priv: false },
  { name: "Elena", priv: false },
  { name: "Paul", priv: false },
  { name: "Ana", priv: true },
];

function IgnoranceLab() {
  const [open, setOpen] = useState(false);
  const [mine, setMine] = useState(false);
  return (
    <Panel>
      <p className="nous-read text-sm">
        Șapte oameni aplaudă o decizie. Grila e o demonstrație. La Prentice și Miller, 1993, N=132,
        confortul propriu cu băutul a fost 5,33, iar cel atribuit studentului mediu 7,04.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {crowd.map((person) => (
          <div key={person.name} className="rounded-sm border border-line px-3 py-2">
            <p className="text-sm">{person.name}</p>
            <p className="text-xs text-subtle">
              {open ? (person.priv ? "O crede" : "Nu o crede") : "De acord, în public"}
            </p>
          </div>
        ))}
        <div className="rounded-sm border border-accent px-3 py-2">
          <p className="text-sm">Tu</p>
          <p className="text-xs text-subtle">{mine ? "O crezi" : "Nu o crezi"} · public, aplauzi</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Btn variant="ghost" onClick={() => setMine((value) => !value)}>
          Schimbă ce crezi tu
        </Btn>
        <Btn onClick={() => setOpen(true)}>Arată privatul</Btn>
      </div>
      {open && (
        <p className="nous-read mt-3 text-sm">
          Cinci din șapte nu cred decizia. Norma a stat în picioare pentru că nimeni nu a văzut
          decât aplauzele. Corectarea distribuției reale o dezumflă mai bine decât o predică. Grila
          e o demonstrație. La Prentice și Miller, 1993, N=132, confortul propriu a fost 5,33, iar
          cel atribuit studentului mediu 7,04.
        </p>
      )}
    </Panel>
  );
}

const inks = [
  { id: "red", word: "ROȘU", label: "Roșu", cls: "text-ink-red" },
  { id: "blue", word: "ALBASTRU", label: "Albastru", cls: "text-ink-blue" },
  { id: "green", word: "VERDE", label: "Verde", cls: "text-ink-green" },
  { id: "bone", word: "CREM", label: "Crem", cls: "text-fg" },
] as const;

type Trial = { word: string; ink: (typeof inks)[number]; congruent: boolean };

function makeStroop(): Trial[] {
  const trials: Trial[] = [];
  for (const ink of inks) {
    trials.push({ word: ink.word, ink, congruent: true });
    trials.push({ word: ink.word, ink, congruent: true });
  }
  for (let index = 0; index < inks.length; index += 1) {
    const word = inks[index]!;
    const ink = inks[(index + 1) % inks.length]!;
    trials.push({ word: word.word, ink, congruent: false });
    const ink2 = inks[(index + 2) % inks.length]!;
    trials.push({ word: word.word, ink: ink2, congruent: false });
  }
  return trials;
}

function shuffleTrials(trials: Trial[]) {
  const next = [...trials];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const left = next[index]!;
    const right = next[swap]!;
    next[index] = right;
    next[swap] = left;
  }
  return next;
}

function StroopLab() {
  const [trials, setTrials] = useState(makeStroop);
  useEffect(() => {
    setTrials(shuffleTrials(makeStroop()));
  }, []);
  const [index, setIndex] = useState(-1);
  const [started, setStarted] = useState<number>(0);
  const [now, setNow] = useState<number>(0);
  const [rows, setRows] = useState<{ ok: boolean; ms: number; congruent: boolean }[]>([]);
  const trial = trials[index];

  useEffect(() => {
    if (index < 0 || !trial) return;
    const id = window.setInterval(() => setNow(performance.now()), 100);
    return () => window.clearInterval(id);
  }, [index, trial]);

  function answer(id: string) {
    if (!trial) return;
    const ms = performance.now() - started;
    setRows((current) => [...current, { ok: id === trial.ink.id, ms, congruent: trial.congruent }]);
    setIndex((value) => value + 1);
    setStarted(performance.now());
  }

  if (index === -1) {
    return (
      <Panel>
        <p className="nous-read text-sm">
          Apasă culoarea cernelii, nu cuvântul. Când se bat, cingulatul semnalează conflictul, iar
          prefrontalul trebuie să inhibe citirea. Măsurăm timpul, nu caracterul. La Stroop, 1935,
          experimentul 2, N=100, culoarea incompatibilă a luat 110,3 secunde, iar controlul 63,3. O
          rundă a ta nu e acel eșantion.
        </p>
        <Btn
          className="mt-4"
          onClick={() => {
            const stamp = performance.now();
            setIndex(0);
            setStarted(stamp);
            setNow(stamp);
          }}
        >
          Începe
        </Btn>
      </Panel>
    );
  }

  if (!trial) {
    const mean = (list: typeof rows) =>
      list.length ? Math.round(list.reduce((sum, row) => sum + row.ms, 0) / list.length) : 0;
    const congruent = rows.filter((row) => row.congruent);
    const incongruent = rows.filter((row) => !row.congruent);
    const errors = rows.filter((row) => !row.ok).length;
    return (
      <Panel>
        <p className="tabular-nums">Congruent: {mean(congruent)} ms</p>
        <p className="tabular-nums">Incongruent: {mean(incongruent)} ms</p>
        <p className="tabular-nums">Interferență: {mean(incongruent) - mean(congruent)} ms</p>
        <p className="tabular-nums">Erori: {errors}</p>
        <p className="nous-read mt-3 text-sm">
          Diferența este costul de a opri un răspuns dominant. La Stroop, 1935, experimentul 2,
          N=100, numirea culorii incompatibile a luat 110,3 secunde, iar controlul 63,3. O rundă a
          ta nu e acel eșantion.
        </p>
      </Panel>
    );
  }

  return (
    <Panel>
      <p className="text-xs text-subtle tabular-nums">
        {index + 1}/{trials.length}
        {" · "}
        {Math.max(0, (now - started) / 1000).toFixed(1)} s
      </p>
      <p className={`mt-4 text-center font-display text-5xl ${trial.ink.cls}`}>{trial.word}</p>
      <div className="mt-6 grid grid-cols-2 gap-2">
        {inks.map((ink) => (
          <Btn key={ink.id} variant="ghost" onClick={() => answer(ink.id)}>
            {ink.label}
          </Btn>
        ))}
      </div>
    </Panel>
  );
}

function DissonanceLab() {
  const [sea, setSea] = useState(5);
  const [mountain, setMountain] = useState(5);
  const [phase, setPhase] = useState<"rate" | "pick" | "again" | "done">("rate");
  const [choice, setChoice] = useState<"mare" | "munte" | "">("");
  const [sea2, setSea2] = useState(5);
  const [mountain2, setMountain2] = useState(5);

  return (
    <Panel>
      {phase === "rate" && (
        <div className="flex flex-col gap-3">
          <p className="nous-read text-sm">
            Notează două opțiuni apropiate, de la 1 la 7, înainte să alegi. Brehm, 1956: 225 de
            studente înscrise. După o alegere grea, obiectul respins a scăzut cu 0,66. La cadou,
            nota nu s-a mișcat. O rundă a ta nu e acel eșantion.
          </p>
          <label className="text-sm tabular-nums">Un an la mare: {sea}</label>
          <input
            type="range"
            min={1}
            max={7}
            value={sea}
            onChange={(event) => setSea(Number(event.target.value))}
            className="min-h-11 w-full"
          />
          <label className="text-sm tabular-nums">Un an la munte: {mountain}</label>
          <input
            type="range"
            min={1}
            max={7}
            value={mountain}
            onChange={(event) => setMountain(Number(event.target.value))}
            className="min-h-11 w-full"
          />
          <Btn onClick={() => setPhase("pick")} disabled={Math.abs(sea - mountain) > 2}>
            {Math.abs(sea - mountain) > 2 ? "Apropie notele" : "Alege"}
          </Btn>
        </div>
      )}
      {phase === "pick" && (
        <div className="flex flex-col gap-2">
          <p>Alegi una. Cealaltă se închide.</p>
          <Btn
            variant="ghost"
            onClick={() => {
              setChoice("mare");
              setSea2(sea);
              setMountain2(mountain);
              setPhase("again");
            }}
          >
            Marea
          </Btn>
          <Btn
            variant="ghost"
            onClick={() => {
              setChoice("munte");
              setSea2(sea);
              setMountain2(mountain);
              setPhase("again");
            }}
          >
            Muntele
          </Btn>
        </div>
      )}
      {phase === "again" && (
        <div className="flex flex-col gap-3">
          <p className="text-sm">Notează-le din nou, știind ce ai ales.</p>
          <label className="text-sm tabular-nums">Mare: {sea2}</label>
          <input
            type="range"
            min={1}
            max={7}
            value={sea2}
            onChange={(event) => setSea2(Number(event.target.value))}
            className="min-h-11 w-full"
          />
          <label className="text-sm tabular-nums">Munte: {mountain2}</label>
          <input
            type="range"
            min={1}
            max={7}
            value={mountain2}
            onChange={(event) => setMountain2(Number(event.target.value))}
            className="min-h-11 w-full"
          />
          <Btn onClick={() => setPhase("done")}>Compară</Btn>
        </div>
      )}
      {phase === "done" && (
        <p className="nous-read text-sm">
          Ai ales {choice === "mare" ? "marea" : "muntele"}. Marea s-a mișcat cu {sea2 - sea},
          muntele cu {mountain2 - mountain}. Brehm, 1956: 225 de studente înscrise. După o alegere
          grea, obiectul respins a scăzut cu 0,66 pe nota corectată. La cadou, nota nu s-a mișcat.
          Dacă la tine nu s-a întâmplat, efectul nu e obligatoriu pe o persoană.
        </p>
      )}
    </Panel>
  );
}
