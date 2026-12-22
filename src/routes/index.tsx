import { createFileRoute } from "@tanstack/react-router";
import { Acasa } from "@/components/nous/acasa";
import { Shell } from "@/components/nous/shell";
import { views, type ViewId } from "@/lib/nous/types";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => {
    const text = (cheie: string, cat: number) =>
      typeof search[cheie] === "string" ? (search[cheie] as string).slice(0, cat) : undefined;
    return {
      view: views.includes(search.view as ViewId) ? (search.view as ViewId) : undefined,
      id: text("id", 120),
      lab: text("lab", 40),
      q: text("q", 800),
      t: text("t", 12000),
      m: text("m", 12000),
      c: text("c", 2500),
      nod: text("nod", 8),
      trail: text("trail", 40),
    };
  },
  component: Home,
});

// Prima pagină e una singură: căsuța, chatul și tot ce a trecut prin filtre. Restul ecranelor se deschid din ea. Linkurile
// vechi duceau la chat cu întrebarea în adresă (?view=creier&q=…); puntea din laborator/aplicatie o pune în căsuță.
function Home() {
  const search = Route.useSearch();
  const { view, id, lab, c, nod, trail } = search;
  const intrebare = view === "creier" && (search.q || search.t || search.m);
  if (!(id || lab || c || nod || trail) && (!view || intrebare)) return <Acasa />;
  return <Shell search={{ ...search, view: view ?? "creier" }} />;
}
