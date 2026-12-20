import { Btn, Panel } from "@/components/nous/ui";
import { useState } from "react";

const scenes = [
  {
    context: "Cadrul de dinainte: un sicriu, oameni în negru.",
    options: ["Durere", "Bucurie", "Foame"],
  },
  {
    context: "Cadrul de dinainte: un copil care deschide un cadou.",
    options: ["Durere", "Bucurie", "Foame"],
  },
  {
    context: "Cadrul de dinainte: o farfurie goală, pe o masă goală.",
    options: ["Durere", "Bucurie", "Foame"],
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
          Ai citit aceeași față neutră de trei ori, ca {picks.join(", ")}. Protocolul ăsta e legenda.
          Barratt, 2016, cu 36 de oameni, a găsit că categoria tinde să urmeze contextul, dar privirea
          pe față nu a arătat diferența așteptată. Calbi, 2017: frica mută scorul cu 1,29 puncte față
          de neutru. Bucuria nu se deosebește (p = 0,17). EEG-ul din 2019 citește efectul ca o
          așteptare pusă de context, nu ca o emoție nouă pe față.
        </p>
      </Panel>
    );
  }

  return (
    <Panel>
      <p className="text-xs text-subtle tabular-nums">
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

const clips = [
  "Un fapt mic, spus întreg. Poți ieși.",
  "O întrebare deschisă. Răspunsul, în următorul.",
  "Aproape. Mai lipsește o cifră.",
  "Cifra, dar muzica spune că nu e gata.",
  "Aceeași emoție, un ton mai tare.",
  "Tonul cere încă unul ca să se justifice.",
];

export function OneMoreLab() {
  const [index, setIndex] = useState(0);
  const [started] = useState(() => Date.now());
  const [stopped, setStopped] = useState(false);
  const done = stopped || index >= clips.length;

  if (done) {
    const seconds = Math.max(1, Math.round((Date.now() - started) / 1000));
    const seen = stopped ? index : clips.length;
    return (
      <Panel>
        <p className="tabular-nums">
          {seen} unități · {seconds} s în probă
        </p>
        <p className="nous-read mt-3 text-sm">
          {stopped
            ? "Te-ai oprit. Într-un flux adevărat, oprirea nu e butonul mare. Continuarea e. Minutele deja date se simt ca o investiție. Nu se întorc dacă mai stai."
            : "Ai mers până la capăt. Hiperbola face fiecare încă unul mic. Suma nu a fost aleasă niciodată. A fost amânată de șase ori."}{" "}
          Tu cel de dinaintea probei nu simțea pulsul celui din probă. De asta planul de dimineață pierde în fața cadrului.
        </p>
      </Panel>
    );
  }

  return (
    <Panel>
      <p className="text-xs text-subtle tabular-nums">
        {index + 1}/{clips.length}
      </p>
      <p className="mt-3 font-display text-2xl">{clips[index]}</p>
      <div className="mt-4 flex flex-col gap-2">
        <Btn
          onClick={() => {
            setStopped(true);
          }}
        >
          Mă opresc aici
        </Btn>
        <Btn variant="ghost" onClick={() => setIndex((value) => value + 1)}>
          Încă unul
        </Btn>
      </div>
      <p className="mt-3 text-sm text-muted">
        În produse, butoanele sunt invers: încă unul nu cere nimic, oprirea cere un gest.
      </p>
    </Panel>
  );
}

export function GapLab() {
  const [pick, setPick] = useState<"intreg" | "gaura" | "">("");
  return (
    <Panel>
      <p className="nous-read text-sm">
        Pe care îl deschizi? Loewenstein a descris golul de informație. Kang, 2009, pe 19 studenți, a
        măsurat plata pentru răspuns, nu o durere. Titlul fabrică gaura. Închiderea, chiar banală, se
        simte ca o recompensă.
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
        </p>
      )}
    </Panel>
  );
}
