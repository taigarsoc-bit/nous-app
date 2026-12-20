import { Btn, Panel } from "@/components/nous/ui";
import { useEffect, useState } from "react";

const scenes = [
  {
    context: "Cadrul de dinainte: cineva fuge, urmărit.",
    options: ["Frică", "Bucurie", "Neutru"],
  },
  {
    context: "Cadrul de dinainte: un copil care deschide un cadou.",
    options: ["Frică", "Bucurie", "Neutru"],
  },
  {
    context: "Cadrul de dinainte: un perete, o masă, nimic nu se întâmplă.",
    options: ["Frică", "Bucurie", "Neutru"],
  },
];

export function KuleshovLab() {
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<string[]>([]);
  const scene = scenes[step];

  function pick(label: string) {
    const next = [...picks, label];
    setPicks(next);
    setStep((value) => value + 1);
  }

  if (!scene) {
    return (
      <Panel>
        <p className="nous-read text-sm">
          Ai citit aceeași față neutră de trei ori, ca {picks.join(", ")}. Protocolul ăsta e o
          demonstrație, nu filmul pierdut al lui Kuleshov. Barratt, 2016, cu 36 de oameni, a găsit că
          categoria tinde să urmeze contextul, dar privirea pe față nu a arătat diferența așteptată.
          Calbi, 2017, pe 28 de adulți: frica mută scorul cu 1,29 puncte față de neutru. Bucuria nu se
          deosebește (p = 0,17). EEG-ul din 2019 citește efectul ca o așteptare pusă de context, nu ca
          o emoție nouă pe față.
        </p>
      </Panel>
    );
  }

  return (
    <Panel>
      <p className="nous-read text-sm">
        Aceeași față neutră, alt cadru. Barratt, 2016: 36 de oameni. Calbi, 2017: 28 de adulți. Frica
        a urcat scorul cu 1,29 puncte față de neutru. Bucuria nu se deosebește (p = 0,17). Trei cadre
        aici nu sunt acel eșantion.
      </p>
      <p className="mt-3 text-xs text-subtle tabular-nums">
        {step + 1}/3 · fața din cadru este mereu aceeași, neutră
      </p>
      <p className="mt-3 font-display text-2xl">O față care nu face nimic.</p>
      <p className="nous-read mt-2 text-sm">{scene.context}</p>
      <p className="mt-3 text-sm">Ce simte?</p>
      <div className="mt-3 flex flex-col gap-2">
        {scene.options.map((label) => (
          <Btn key={label} variant="ghost" onClick={() => pick(label)}>
            {label}
          </Btn>
        ))}
      </div>
    </Panel>
  );
}

const shows = [
  "Primul spectacol rămas din stagiune",
  "Al doilea spectacol",
  "Al treilea spectacol",
  "Al patrulea spectacol",
  "Al cincilea spectacol",
  "Ultimul spectacol din prima jumătate",
];

export function OneMoreLab() {
  const [fullPrice, setFullPrice] = useState(true);
  useEffect(() => {
    setFullPrice(Math.random() < 0.5);
  }, []);
  const [index, setIndex] = useState(0);
  const [used, setUsed] = useState(0);
  const done = index >= shows.length;

  const study = (
    <p className="nous-read text-sm">
      Arkes și Blumer, 1985: la teatru, 60 de cumpărători, 54 analizați. În prima jumătate a
      stagiunii, cine plătise prețul întreg a folosit 4,11 bilete, față de 3,32 la reducerea de 2
      dolari și 3,29 la reducerea de 7. A doua jumătate nu a mai despărțit grupurile. Aici numeri
      spectacolele rămase. Sesiunea de clipuri nu are un N citit.
    </p>
  );

  if (done) {
    return (
      <Panel>
        {study}
        <p className="mt-3 tabular-nums">
          Ai folosit {used} din {shows.length} bilete rămase. Ai plătit{" "}
          {fullPrice ? "prețul întreg" : "cu reducere"}.
        </p>
        <p className="nous-read mt-3 text-sm">
          În 1985, prețul întreg a ținut oamenii la 4,11 spectacole, reducerea la 3,32. Banii deja
          dați nu se întorc dacă rămâi acasă. O rundă a ta nu e cele 54 de bilete analizate. Un clip
          în plus nu are N în dosar.
        </p>
      </Panel>
    );
  }

  return (
    <Panel>
      {study}
      <p className="mt-3 text-xs text-subtle tabular-nums">
        {index + 1}/{shows.length} · {fullPrice ? "preț întreg" : "reducere"} · folosite {used}
      </p>
      <p className="mt-3 font-display text-2xl">{shows[index]}</p>
      <p className="nous-read mt-2 text-sm">Biletul e deja plătit. Mergi, sau lași seara să treacă?</p>
      <div className="mt-4 flex flex-col gap-2">
        <Btn
          onClick={() => {
            setUsed((value) => value + 1);
            setIndex((value) => value + 1);
          }}
        >
          Merg la spectacol
        </Btn>
        <Btn variant="ghost" onClick={() => setIndex((value) => value + 1)}>
          Rămân acasă
        </Btn>
      </div>
    </Panel>
  );
}

export function GapLab() {
  const [pick, setPick] = useState<"intreg" | "gaura" | "">("");
  return (
    <Panel>
      <p className="nous-read text-sm">
        Pe care îl deschizi? Loewenstein a descris golul de informație. Kang, 2009: 19 studenți au fost
        scanați. Plata pentru răspuns a fost măsurată separat, pe 10 oameni cu jetoane și 20 cu
        așteptare. Durerea nu a fost măsurată. Titlul fabrică gaura. Închiderea, chiar banală, se
        simte ca o recompensă. Alegerea de titlu de aici nu e nici scanarea, nici plata.
      </p>
      {!pick && (
        <div className="mt-4 flex flex-col gap-2">
          <Btn variant="ghost" onClick={() => setPick("intreg")}>
            S-a schimbat orarul la stare civilă: joi, 9–13.
          </Btn>
          <Btn variant="ghost" onClick={() => setPick("gaura")}>
            Ce au găsit în sertar. N-o să crezi numărul.
          </Btn>
        </div>
      )}
      {pick && (
        <p className="nous-read mt-4 text-sm">
          Ai ales varianta {pick === "gaura" ? "cu gaură" : "închisă"}. Conținutul celei cu gaură, dacă
          ar exista, ar fi aici un proces-verbal public, numărul 14, deja pe site-ul primăriei. Gaura
          era produsul. Faptul era plicticos și complet. Dacă ai ales totuși gaura, ai simțit mâncărimea,
          nu valoarea. Dacă ai ales orarul, ai ocolit captura de data asta. O alegere a ta nu e un grup.
          Kang, 2009: 19 studenți scanați. Plata a fost pe 10 cu jetoane și 20 cu așteptare. Durerea nu a fost măsurată.
        </p>
      )}
    </Panel>
  );
}
