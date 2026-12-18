import { getEntry, trails } from "@/lib/nous/catalog";
import { labCatalog } from "@/components/nous/labs";
import { Kicker } from "@/components/nous/ui";

export function Traseu({ id }: { id: string }) {
  const trail = trails.find((item) => item.id === id);
  if (!trail) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        <a href="?view=creier" className="inline-flex min-h-11 items-center text-sm text-muted">
          Înapoi
        </a>
        <p>Traseul nu există.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <a href="?view=creier" className="inline-flex min-h-11 items-center text-sm text-muted">
        Înapoi la creier
      </a>
      <header>
        <Kicker>Traseu · {trail.steps.length} pași</Kicker>
        <h1 className="mt-2 font-display text-2xl md:text-4xl">{trail.title}</h1>
        <p className="nous-read mt-3 text-muted">{trail.blurb}</p>
      </header>
      <ol className="flex flex-col gap-2">
        {trail.steps.map((step, index) => {
          if (step.kind === "lab") {
            const lab = labCatalog.find((item) => item.id === step.id);
            return (
              <li key={`${step.kind}-${step.id}`}>
                <a
                  href={`?view=lab&lab=${step.id}&trail=${trail.id}`}
                  className="block rounded-lg border border-line bg-surface px-4 py-3"
                >
                  <span className="font-mono text-xs text-subtle">
                    {index + 1} · Probă · {lab?.source}
                  </span>
                  <span className="mt-1 block text-base text-fg">{lab?.title ?? step.id}</span>
                  <span className="mt-1 block text-sm text-muted">{lab?.blurb}</span>
                </a>
              </li>
            );
          }
          const entry = getEntry(step.id);
          return (
            <li key={`${step.kind}-${step.id}`}>
              <a
                href={`?view=creier&id=${step.id}&trail=${trail.id}`}
                className="block rounded-lg border border-line bg-surface px-4 py-3"
              >
                <span className="font-mono text-xs text-subtle">
                  {index + 1} · Fișă{entry ? ` · ${entry.kicker}` : ""}
                </span>
                <span className="mt-1 block text-base text-fg">{entry?.title ?? step.id}</span>
                {entry && (
                  <span className="mt-1 block text-sm text-muted">{entry.summary.split(/(?<=[.!?])\s/)[0]}</span>
                )}
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
