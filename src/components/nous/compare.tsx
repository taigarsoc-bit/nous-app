import { getEntry } from "@/lib/nous/catalog";
import { hasCountedN, leadProtocol, sampleNote } from "@/lib/nous/protocol";
import { Kicker, Panel } from "@/components/nous/ui";

const statusLabel = {
  ține: "Ține",
  mort: "Nu s-a ținut",
  mic: "Efect mic",
  contestat: "Contestat",
} as const;

export function Compare({ ids }: { ids: string[] }) {
  const pair = ids
    .slice(0, 2)
    .map((id) => getEntry(id))
    .filter((entry) => entry !== undefined);

  if (pair.length < 2) {
    return (
      <Panel>
        <p className="text-sm text-muted">Compară două fișe care există în atlas.</p>
        <a href="?view=atlas" className="mt-3 inline-flex min-h-11 items-center text-sm text-accent">
          Înapoi la atlas
        </a>
      </Panel>
    );
  }

  return (
    <div className="mx-auto flex w-full min-w-0 max-w-5xl flex-col gap-4">
      <header>
        <Kicker>Comparație · fără câștigător</Kicker>
        <h1 className="mt-2 font-display text-2xl md:text-4xl">Două fișe, una lângă alta.</h1>
        <p className="nous-read mt-3 text-muted">
          Fiecare coloană ține eșantionul citit, ce s-a măsurat și limita. Nu le amestec într-un singur procent.
        </p>
      </header>
      <div className="grid gap-3 md:grid-cols-2">
        {pair.map((entry) => {
          const lead = leadProtocol(entry.protocols);
          const counted = lead ? hasCountedN(lead.n) : false;
          return (
            <Panel key={entry.id}>
              <Kicker>{entry.kicker}</Kicker>
              <h2 className="mt-2 font-display text-2xl text-fg">{entry.title}</h2>
              <p className="mt-2 font-mono text-xs text-accent">
                {lead && counted ? statusLabel[lead.status] : "Fără N"}
              </p>
              <p className="nous-read mt-3 text-sm text-fg">{lead ? sampleNote(lead.n) : "Nu e un protocol pe fișa asta."}</p>
              <p className="nous-read mt-2 text-sm text-muted">{lead?.result ?? entry.summary}</p>
              <p className="nous-read mt-3 text-sm text-fg">Limită: {entry.limits}</p>
              <a href={`?view=atlas&id=${entry.id}`} className="mt-3 inline-flex min-h-11 items-center text-sm text-accent">
                Deschide fișa
              </a>
            </Panel>
          );
        })}
      </div>
      <a href="?view=atlas" className="inline-flex min-h-11 items-center text-sm text-muted">
        Înapoi la atlas
      </a>
    </div>
  );
}
