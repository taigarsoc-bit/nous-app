import { audit, entriesByNode, nodes, trails } from "@/lib/nous/catalog";
import type { NodeId } from "@/lib/nous/types";
import { Connectome } from "@/components/nous/connectome";
import { Kicker, Panel } from "@/components/nous/ui";

// Harta: nodurile creierului cu fișele lor, ce se crede greșit și traseele. De vorbă se stă pe prima pagină, într-un
// singur loc.
export function Harta({ nodeId }: { nodeId?: string }) {
  const node: NodeId | undefined = nodes.find((item) => item.id === nodeId)?.id;
  const meta = nodes.find((item) => item.id === node);
  const cluster = node ? entriesByNode(node) : [];

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <header>
        <Kicker>Harta</Kicker>
        <h1 className="mt-2 font-display text-2xl md:text-4xl">Unde stă fiecare lege</h1>
        <p className="nous-read mt-3 text-muted">
          O legendă, nu o radiografie: un loc din creier face mai multe lucruri, iar o lege trece
          prin mai multe locuri.
        </p>
      </header>
      {nodeId && !node && <p className="text-sm text-muted">Nodul nu există.</p>}
      <Connectome active={node} />
      {cluster.length > 0 && (
        <Panel>
          <p className="mb-2 text-sm font-medium text-fg">{meta?.label ?? node}</p>
          <div className="flex flex-col gap-1">
            {cluster.map((item) => (
              <a
                key={item.id}
                href={`?view=creier&nod=${node}&id=${item.id}`}
                className="inline-flex min-h-11 items-center text-sm text-accent"
              >
                {item.title}
              </a>
            ))}
          </div>
        </Panel>
      )}
      <Panel>
        <p className="mb-2 text-sm font-medium text-fg">Ce se crede și ce e</p>
        <div className="flex flex-col gap-2 text-sm text-muted">
          {audit.map((row) => (
            <a key={row.claim} href={`?view=creier&id=${row.id}`} className="block min-h-11">
              <span className="text-fg">{row.claim}</span>: {row.verdict}
            </a>
          ))}
        </div>
      </Panel>
      <Panel>
        <p className="mb-2 text-sm font-medium text-fg">Trasee</p>
        <div className="flex flex-col gap-2">
          {trails.map((trail) => (
            <a
              key={trail.id}
              href={`?view=creier&trail=${trail.id}`}
              className="block min-h-11 text-sm"
            >
              <span className="block text-fg">{trail.title}</span>
              <span className="text-muted">{trail.blurb}</span>
            </a>
          ))}
        </div>
      </Panel>
    </div>
  );
}
