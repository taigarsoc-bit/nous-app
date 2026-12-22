import { useNavigate } from "@tanstack/react-router";
import { Atlas } from "@/components/nous/atlas";
import { Caiet } from "@/components/nous/caiet";
import { Harta } from "@/components/nous/harta";
import { Dossier } from "@/components/nous/dossier";
import { Labs } from "@/components/nous/labs";
import { Strategii } from "@/components/nous/strategii";
import { Traseu } from "@/components/nous/traseu";
import { useNous } from "@/lib/nous/store";
import { views, type NousSearch, type ViewId } from "@/lib/nous/types";
import { Chronometer } from "@/components/nous/chronometer";
import { Compare } from "@/components/nous/compare";
import { Jump } from "@/components/nous/ui";
import { useEffect, useState } from "react";

const labels: Record<ViewId, string> = {
  creier: "Harta",
  atlas: "Atlas",
  lab: "Lab",
  strategii: "Strategie",
  caiet: "Caiet",
};

export function Shell({ search }: { search: NousSearch }) {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    void useNous.persist.rehydrate().then(() => setReady(true));
  }, []);
  const go = (next: NousSearch) => {
    void navigate({
      to: "/",
      search: {
        view: next.view,
        id: next.id,
        lab: next.lab,
        q: next.q,
        t: next.t,
        m: next.m,
        c: next.c,
        nod: next.nod,
        trail: next.trail,
      },
    });
  };

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-bg">
      <div className="mx-auto grid min-h-0 w-full max-w-6xl flex-1 gap-6 px-4 pt-4 pb-20 md:grid-cols-[180px_1fr] md:px-6 md:pb-4">
        <aside className="hidden md:block md:min-h-0 md:overflow-y-auto">
          <p className="font-display text-2xl">Nous</p>
          <nav className="mt-6 flex flex-col gap-1">
            <a href="./" className="flex min-h-11 items-center rounded-sm px-2 text-sm text-accent">
              Prima pagină
            </a>
            {views.map((view) => (
              <a
                key={view}
                href={`?view=${view}`}
                className={`flex min-h-11 items-center rounded-sm px-2 text-sm ${
                  search.view === view ? "bg-surface text-fg" : "text-muted"
                }`}
              >
                {labels[view]}
              </a>
            ))}
          </nav>
        </aside>
        <main className="min-h-0 overflow-y-auto pb-4">
          <Chronometer />
          {search.id ? (
            <Dossier id={search.id} go={go} back={search.view} trail={search.trail} lab={search.lab} nod={search.nod} />
          ) : search.c ? (
            <Compare ids={search.c.split(",").map((item) => item.trim()).filter(Boolean)} />
          ) : search.view === "atlas" ? (
            <Atlas />
          ) : search.view === "lab" ? (
            <Labs lab={search.lab} go={go} trail={search.trail} />
          ) : search.view === "strategii" ? (
            <Strategii go={go} />
          ) : search.view === "caiet" ? (
            <Caiet go={go} ready={ready} />
          ) : search.trail ? (
            <Traseu id={search.trail} />
          ) : (
            <Harta nodeId={search.nod} />
          )}
        </main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-6 border-t border-line bg-bg pb-[env(safe-area-inset-bottom)] md:hidden">
        <a href="./" className="flex min-h-14 items-center justify-center text-xs text-accent">
          Nous
        </a>
        {views.map((view) => (
          <Jump
            key={view}
            query={{ view }}
            label={labels[view]}
            className={`min-h-14 bg-transparent text-center text-xs ${search.view === view ? "text-accent" : "text-subtle"}`}
          />
        ))}
      </nav>
    </div>
  );
}
