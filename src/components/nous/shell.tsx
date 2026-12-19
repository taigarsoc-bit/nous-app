import { useNavigate } from "@tanstack/react-router";
import { Atlas } from "@/components/nous/atlas";
import { Caiet } from "@/components/nous/caiet";
import { Creier } from "@/components/nous/creier";
import { Dossier } from "@/components/nous/dossier";
import { Labs } from "@/components/nous/labs";
import { Strategii } from "@/components/nous/strategii";
import { Traseu } from "@/components/nous/traseu";
import { useNous } from "@/lib/nous/store";
import { views, type NousSearch, type ViewId } from "@/lib/nous/types";
import { Jump } from "@/components/nous/ui";
import { useEffect, useState } from "react";

const labels: Record<ViewId, string> = {
  creier: "Creier",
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
    <div className="min-h-screen pb-28 md:pb-8">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-4 md:grid-cols-[180px_1fr] md:px-6">
        <aside className="hidden md:block">
          <p className="font-display text-2xl">NOUS</p>
          <p className="mt-1 text-xs text-accent">Agent activ</p>
          <nav className="mt-6 flex flex-col gap-1">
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
        <main>
          {search.id ? (
            <Dossier id={search.id} go={go} back={search.view} trail={search.trail} lab={search.lab} nod={search.nod} />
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
            <Creier initialQ={search.q} initialText={search.t} initialMessage={search.m} nodeId={search.nod} />
          )}
        </main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-bg pb-[env(safe-area-inset-bottom)] md:hidden">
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
