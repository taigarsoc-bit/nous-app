import { Btn, Panel } from "@/components/nous/ui";
import { useEffect, useState } from "react";

const pulls = [1, 2, 4, 7, 11, 16];

export function VariableLab() {
  const [n, setN] = useState(0);
  const [hits, setHits] = useState(0);
  const [last, setLast] = useState<"nimic" | "semnal" | "">("");
  const extinct = n >= 16;

  return (
    <Panel>
      <p className="nous-read text-sm">
        Tragi de un semnal rar, fără orar. La Skinner, raportul variabil e măsurat pe porumbei și
        șobolani, nu pe un flux de telefon. După a șaisprezecea tragere nu mai vine nimic. Oprirea
        tot se simte devreme.
      </p>
      <p className="mt-4 font-display text-4xl tabular-nums">{last === "semnal" ? "Semnal" : n === 0 ? "—" : "Gol"}</p>
      <p className="mt-1 text-sm text-subtle tabular-nums">
        Trageri {n} · semnale {hits}
        {extinct ? " · extincție, dacă te oprești" : ""}
      </p>
      <div className="mt-4 flex gap-2">
        <Btn
          onClick={() => {
            const next = n + 1;
            const won = pulls.includes(next);
            setN(next);
            setLast(won ? "semnal" : "nimic");
            if (won) setHits((value) => value + 1);
          }}
        >
          Trage
        </Btn>
        <Btn
          variant="ghost"
          onClick={() => {
            setN(0);
            setHits(0);
            setLast("");
          }}
        >
          Reset
        </Btn>
      </div>
      {n > 0 && (
        <p className="nous-read mt-3 text-sm">
          {extinct
            ? "De șaisprezece încoace e gol. Oprirea e rațională abia acum, și tot se simte prematură. Asta e rezistența la extincție, nu lipsa de caracter."
            : last === "semnal"
              ? "Semnalul a venit fără program. Sistemul de wanting notează surpriza, nu sațietatea."
              : "Golul nu e un semn de oprire. Pe un program variabil, golul este cea mai mare parte a timpului."}
        </p>
      )}
    </Panel>
  );
}

const loops = [
  { id: "a", text: "Răspunde-i Irinei despre chirie", open: true },
  { id: "b", text: "Plătește factura de lumină", open: false },
  { id: "c", text: "Confirmă prezența la cină", open: true },
  { id: "d", text: "Trimite contractul semnat", open: false },
  { id: "e", text: "Verifică dacă ai închis aragazul", open: true },
  { id: "f", text: "Spune-i lui Radu că ai ajuns", open: false },
];

export function ZeigarnikLab() {
  const [phase, setPhase] = useState<"read" | "recall" | "done">("read");
  const [picked, setPicked] = useState<string[]>([]);

  function toggle(id: string) {
    setPicked((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  const openHits = loops.filter((item) => item.open && picked.includes(item.id)).length;
  const closedHits = loops.filter((item) => !item.open && picked.includes(item.id)).length;

  return (
    <Panel>
      {phase === "read" && (
        <div className="flex flex-col gap-3">
          <p className="nous-read text-sm">
            Citește cele șase restanțe. Trei sunt închise, trei rămân deschise. Apoi le ascundem.
            Zeigarnik, 1927, a găsit că neterminatul se ține mai bine. Meta-analiza din 2025, pe 38 de
            publicații, a găsit un raport de 0,99. Proba îți arată protocolul, nu îți pune un diagnostic.
          </p>
          {loops.map((item) => (
            <p key={item.id} className="rounded-sm border border-line px-3 py-2 text-sm">
              {item.text}
              <span className="mt-1 block text-xs text-subtle">{item.open ? "Rămâne deschisă" : "Ai închis-o"}</span>
            </p>
          ))}
          <Btn onClick={() => setPhase("recall")}>Ascunde-le</Btn>
        </div>
      )}
      {phase === "recall" && (
        <div className="flex flex-col gap-2">
          <p className="text-sm">Bifează ce îți amintești, fără să te întorci.</p>
          {loops.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className={
                picked.includes(item.id)
                  ? "min-h-11 rounded-sm border border-accent bg-elevated px-3 text-left text-sm"
                  : "min-h-11 rounded-sm border border-line px-3 text-left text-sm"
              }
            >
              {item.text}
            </button>
          ))}
          <Btn onClick={() => setPhase("done")} disabled={picked.length === 0}>
            Compară
          </Btn>
        </div>
      )}
      {phase === "done" && (
        <p className="nous-read text-sm">
          Deschise ținute minte: {openHits} din 3. Închise: {closedHits} din 3. O rundă a ta nu e
          studiul din 1927 și nu răstoarnă meta-analiza: raportul ponderat a fost 0,99. Un badge
          lasă restanța fără oră de închidere. Asta e o buclă, nu dovada că neterminatul se ține
          mai bine în memorie.
        </p>
      )}
    </Panel>
  );
}

const headlines = [
  { id: "n1", text: "Au ascuns cifra. Cine plătește.", tone: "amenințare" },
  { id: "n2", text: "Orașul deschide o linie de noapte spre gară.", tone: "neutru" },
  { id: "p1", text: "Trădare. Lista celor care au votat împotrivă.", tone: "amenințare" },
  { id: "u1", text: "Piața repară acoperișul halei vechi.", tone: "neutru" },
  { id: "n3", text: "Copiii voștri sunt cobai. Dovezile pe care nu le vezi.", tone: "amenințare" },
  { id: "u2", text: "Biblioteca prelungește programul joia.", tone: "neutru" },
  { id: "p2", text: "Incompetență criminală la apă. Cine tace.", tone: "amenințare" },
  { id: "u3", text: "Se schimbă orarul de la stare civilă.", tone: "neutru" },
];

export function NegativityLab() {
  const [order, setOrder] = useState(headlines);
  useEffect(() => {
    setOrder([...headlines].sort(() => Math.random() - 0.5));
  }, []);
  const [picked, setPicked] = useState<string[]>([]);

  function toggle(id: string) {
    setPicked((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length >= 3) return current;
      return [...current, id];
    });
  }

  const threat = order.filter((item) => picked.includes(item.id) && item.tone === "amenințare").length;

  return (
    <Panel>
      <p className="nous-read text-sm">
        Alege trei titluri pe care le-ai deschide. Jumătate sunt amenințare fără cifră, jumătate sunt
        vești mici și verificabile. Negativitatea nu e o conspirație. Este faptul că alarma trage
        privirea mai tare decât utilul.
      </p>
      <div className="mt-3 flex flex-col gap-2">
        {order.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => toggle(item.id)}
            className={
              picked.includes(item.id)
                ? "min-h-11 rounded-sm border border-accent bg-elevated px-3 text-left text-sm"
                : "min-h-11 rounded-sm border border-line px-3 text-left text-sm"
            }
          >
            {item.text}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm tabular-nums">
        {picked.length}/3 · din ele, amenințări: {threat}
      </p>
      {picked.length === 3 && (
        <p className="nous-read mt-2 text-sm">
          {threat >= 2
            ? "Mâna a preferat acuza. Într-un clasament care măsoară oprirea degetului, titlurile astea urcă singure. Brady a măsurat același lucru pe limbajul moral-emoțional."
            : "Ai ocolit alarma. E posibil, și e exact mușchiul pe care un feed de indignare nu îl antrenează. Efectul de grup tot înclină spre amenințare."}
        </p>
      )}
    </Panel>
  );
}

const shown = [
  { id: "a", title: "De ce au tăcut", note: "Indignare, fără numitor" },
  { id: "b", title: "Momentul care a rupt internetul", note: "Climax tăiat, buclă deschisă" },
  { id: "c", title: "Adevărul pe care nu ți-l spun", note: "Confirmare, un singur sens" },
];

const hidden = [
  "Cifrele întregi, cu sursa",
  "Argumentul cel mai bun al celeilalte părți",
  "Ce s-a întâmplat după climax",
  "O corecție a știrii de ieri",
  "Un om care și-a schimbat părerea",
  "Contextul de dinaintea citatului",
];

export function MenuLab() {
  const [choice, setChoice] = useState("");
  return (
    <Panel>
      <p className="nous-read text-sm">
        Alege liber ce vrei să vezi. Apoi ne uităm la ce nu ți s-a oferit. Click-ul e al tău.
        Meniul nu e. Proba asta nu are un N propriu. Studiul numărat de alături e Johnson și
        Goldstein, 2003: 161 de respondenți, 42% când acordul trebuia bifat, 82% când trebuia debifat.
      </p>
      <div className="mt-3 flex flex-col gap-2">
        {shown.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setChoice(item.id)}
            className={
              choice === item.id
                ? "min-h-11 rounded-sm border border-accent bg-elevated px-3 py-2 text-left"
                : "min-h-11 rounded-sm border border-line px-3 py-2 text-left"
            }
          >
            <span className="block text-sm">{item.title}</span>
            <span className="block text-xs text-subtle">{item.note}</span>
          </button>
        ))}
      </div>
      {choice && (
        <div className="mt-4">
          <p className="text-sm">
            Ai ales înăuntrul raftului. Astea nu erau pe raft, deci nu le-ai putut alege:
          </p>
          <ul className="mt-2 flex flex-col gap-1 text-sm text-muted">
            {hidden.map((item) => (
              <li key={item} className="rounded-sm border border-line px-3 py-2">
                {item}
              </li>
            ))}
          </ul>
          <p className="nous-read mt-3 text-sm">
            Senzația de descoperire e reală. Este incompletă. Ai ales din ce era pe raft. Ce lipsea
            nu a putut fi ales, chiar dacă click-ul a fost al tău.
          </p>
        </div>
      )}
    </Panel>
  );
}

const reels = [
  "Vacanță, lumină perfectă, nimeni obosit",
  "Corp filtrat, oglinda reală nu încape",
  "Promovare anunțată ca destin",
  "Masă lungă, toți prezenți, tu nu ești în cadru",
];

export function CompareLab() {
  const [before, setBefore] = useState(5);
  const [after, setAfter] = useState(5);
  const [phase, setPhase] = useState<"before" | "reel" | "after" | "done">("before");

  return (
    <Panel>
      {phase === "before" && (
        <div className="flex flex-col gap-3">
          <p className="nous-read text-sm">Înainte de orice cadru: cum e ziua ta, de la 1 la 7, așa cum e în cameră.</p>
          <p className="tabular-nums">Ziua: {before}</p>
          <input type="range" min={1} max={7} value={before} onChange={(event) => setBefore(Number(event.target.value))} />
          <Btn onClick={() => setPhase("reel")}>Arată vârfurile altora</Btn>
        </div>
      )}
      {phase === "reel" && (
        <div className="flex flex-col gap-2">
          {reels.map((item) => (
            <p key={item} className="rounded-sm border border-line px-3 py-3 text-sm">
              {item}
            </p>
          ))}
          <Btn className="mt-2" onClick={() => setPhase("after")}>
            Notează din nou
          </Btn>
        </div>
      )}
      {phase === "after" && (
        <div className="flex flex-col gap-3">
          <p className="text-sm">Aceeași zi, aceeași cameră. Cum o notezi acum?</p>
          <p className="tabular-nums">Ziua: {after}</p>
          <input type="range" min={1} max={7} value={after} onChange={(event) => setAfter(Number(event.target.value))} />
          <Btn onClick={() => setPhase("done")}>Compară</Btn>
        </div>
      )}
      {phase === "done" && (
        <p className="nous-read text-sm">
          Înainte {before}, după {after}, diferență {after - before}. Festinger: fără o măsură
          obiectivă, te situezi prin alții. Feed-ul nu îți arată media lor. Îți arată un coș de
          maxime. Orben și Przybylski, 2019: pe 355.358 de adolescenți, asocierea a fost cel mult
          0,4% din variația bunăstării. O seară poate tot să se mute. Nu e un diagnostic. Este o
          comparație cu un raft trucat.
        </p>
      )}
    </Panel>
  );
}

const claim = {
  text: "Au închis apa tot cartierul ca să pedepsească un vot. Distribuie înainte să șteargă.",
  source: "Nu există o sursă. Cartierul are o avarie anunțată de ieri, pe o stradă, cu orar de reluare.",
};

export function OutrageLab() {
  const [started] = useState(() => performance.now());
  const [ms, setMs] = useState<number | null>(null);
  const [path, setPath] = useState<"share" | "check" | "">("");

  function pick(next: "share" | "check") {
    setMs(Math.round(performance.now() - started));
    setPath(next);
  }

  return (
    <Panel>
      <p className="nous-read text-sm">
        Indignarea cere viteză. Verificarea cere o sursă. Nu măsurăm o amigdală. Măsurăm cât de
        repede pleacă degetul înainte de numitor.
      </p>
      <p className="mt-4 font-display text-2xl">{claim.text}</p>
      {!path && (
        <div className="mt-4 flex flex-col gap-2">
          <Btn variant="ghost" onClick={() => pick("share")}>
            Distribuie indignarea
          </Btn>
          <Btn onClick={() => pick("check")}>Cere sursa</Btn>
        </div>
      )}
      {path && (
        <div className="mt-4">
          <p className="text-sm tabular-nums">
            {ms} ms · {path === "share" ? "ai distribuit" : "ai cerut sursa"}
          </p>
          <p className="nous-read mt-3 text-sm">{claim.source}</p>
          <p className="nous-read mt-3 text-sm">
            {path === "share"
              ? "Viteza s-a simțit ca datorie civică. Sursa nu era în propoziție. Hijack-ul popular spune că prefrontalul s-a stins. Mai exact: saliența a câștigat pentru că regula, cere sursa, nu era în drum."
              : "Pauza a lăsat regula să intre. Nu ai dovedit că ești imun. Ai mutat decizia de pe indiciul moral pe propoziție. Asta e toată apărarea care încape într-un buton."}
          </p>
        </div>
      )}
    </Panel>
  );
}
