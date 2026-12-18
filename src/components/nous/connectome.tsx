import { nodes } from "@/lib/nous/catalog";
import type { NodeId } from "@/lib/nous/types";
import { cn } from "@/lib/cn";

export function Connectome({ active }: { active?: NodeId }) {
  return (
    <div className="relative mx-auto h-96 max-w-md">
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
  );
}
