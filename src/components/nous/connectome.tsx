import { nodes } from "@/lib/nous/catalog";
import type { NodeId } from "@/lib/nous/types";
import { cn } from "@/lib/cn";

export function Connectome({ active }: { active?: NodeId }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {nodes.map((node) => (
        <form key={node.id} method="get" action="?">
          <input type="hidden" name="view" value="creier" />
          <input type="hidden" name="nod" value={node.id} />
          <input
            type="submit"
            value={`${node.label} · ${node.role}`}
            className={cn(
              "min-h-12 w-full rounded-lg border bg-bg px-3 text-left text-sm",
              active === node.id ? "border-accent text-fg" : "border-line text-muted",
            )}
          />
        </form>
      ))}
    </div>
  );
}
