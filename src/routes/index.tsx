import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/nous/shell";
import { trails } from "@/lib/nous/catalog";
import { views, type LabId, type ViewId } from "@/lib/nous/types";

const labIds: LabId[] = [
  "ancorare",
  "incadrare",
  "pierdere",
  "conformitate",
  "cascada",
  "ignoranta",
  "stroop",
  "disonanta",
  "variabila",
  "zeigarnik",
  "negativitate",
  "meniu",
  "comparatie",
  "indignare",
  "kuleshov",
  "inca-unul",
  "gol",
];

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => {
    const view = views.includes(search.view as ViewId) ? (search.view as ViewId) : "creier";
    const id = typeof search.id === "string" ? search.id : undefined;
    const lab = labIds.includes(search.lab as LabId) ? (search.lab as LabId) : undefined;
    const q = typeof search.q === "string" ? search.q.slice(0, 800) : undefined;
    const t = typeof search.t === "string" ? search.t.slice(0, 12000) : undefined;
    const m = typeof search.m === "string" ? search.m.slice(0, 12000) : undefined;
    const c = typeof search.c === "string" ? search.c.slice(0, 2500) : undefined;
    const nod = typeof search.nod === "string" ? search.nod.slice(0, 8) : undefined;
    const trail = trails.some((item) => item.id === search.trail) ? (search.trail as string) : undefined;
    return { view, id, lab, q, t, m, c, nod, trail };
  },
  component: Home,
});

function Home() {
  const search = Route.useSearch();
  return <Shell search={search} />;
}
