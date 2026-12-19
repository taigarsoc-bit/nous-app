import { nodes } from "@/lib/nous/catalog";
import type { NodeId } from "@/lib/nous/types";
import { cn } from "@/lib/cn";

export function Connectome({ active }: { active?: NodeId }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="relative mx-auto hidden h-96 w-full max-w-md md:block">
        {nodes.map((node) => (
          <a
            key={node.id}
            href={`?view=creier&nod=${node.id}`}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            className={cn(
              "absolute flex min-h-11 w-28 -translate-x-1/2 -translate-y-1/2 flex-col justify-center rounded-lg border bg-surface px-2 text-left",
              active === node.id ? "border-accent text-fg" : "border-line text-muted",
            )}
          >
            <span className="text-sm text-fg">{node.label}</span>
            <span className="text-xs text-subtle">{node.role}</span>
          </a>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 md:hidden">
        {nodes.map((node) => (
          <a
            key={node.id}
            href={`?view=creier&nod=${node.id}`}
            className={cn(
              "flex min-h-11 flex-col justify-center rounded-lg border bg-surface px-3 py-2",
              active === node.id ? "border-accent text-fg" : "border-line text-muted",
            )}
          >
            <span className="text-sm text-fg">{node.label}</span>
            <span className="text-xs text-subtle">{node.role}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
