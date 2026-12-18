import { entries } from "@/lib/nous/catalog";
import type { NousSearch } from "@/lib/nous/types";
import { Kicker, Panel } from "@/components/nous/ui";

export function Strategii(_props: { go: (next: NousSearch) => void }) {
  const list = entries.filter((entry) => entry.domain === "strategie");
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <header>
        <Kicker>Strategii · recunoaștere, nu script</Kicker>
        <h1 className="mt-2 font-display text-2xl md:text-4xl">Cum se mișcă o alegere.</h1>
        <p className="nous-read mt-3 text-muted">
          Fiecare carte are trei straturi: cum vezi mecanismul, cum îl folosești cu consimțământ,
          și unde se oprește. Influența care moare dacă e mărturisită nu e strategie. E o capcană.
        </p>
      </header>
      {list.map((entry) => (
        <Panel key={entry.id}>
          <Kicker>{entry.kicker}</Kicker>
          <h2 className="mt-2 font-display text-2xl">{entry.title}</h2>
          <p className="nous-read mt-2">{entry.summary}</p>
          <dl className="mt-4 flex flex-col gap-3 text-sm">
            <div>
              <dt className="text-subtle">Recunoști</dt>
              <dd className="nous-read mt-1">{entry.recognize}</dd>
            </div>
            <div>
              <dt className="text-subtle">Proiectezi</dt>
              <dd className="nous-read mt-1">{entry.design}</dd>
            </div>
            <div>
              <dt className="text-subtle">Refuzi</dt>
              <dd className="nous-read mt-1">{entry.refuse}</dd>
            </div>
          </dl>
          <a href={`?view=strategii&id=${entry.id}`} className="mt-4 inline-flex min-h-11 items-center text-sm text-accent">
            Fișa completă
          </a>
        </Panel>
      ))}
    </div>
  );
}
