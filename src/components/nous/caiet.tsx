import { domainLabel, getEntry } from "@/lib/nous/catalog";
import { useNous } from "@/lib/nous/store";
import type { NousSearch } from "@/lib/nous/types";
import { Btn, Kicker, Panel } from "@/components/nous/ui";
import { useState } from "react";

export function Caiet({ ready }: { go: (next: NousSearch) => void; ready: boolean }) {
  const saved = useNous((state) => state.saved);
  const notes = useNous((state) => state.notes);
  const addNote = useNous((state) => state.addNote);
  const removeNote = useNous((state) => state.removeNote);
  const toggleSaved = useNous((state) => state.toggleSaved);
  const [body, setBody] = useState("");
  const [noted, setNoted] = useState(false);
  const [pending, setPending] = useState("");
  const [dropping, setDropping] = useState("");
  const [query, setQuery] = useState("");
  const needle = query
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
  const visibleSaved = saved.filter((id) => {
    if (!needle) return true;
    const entry = getEntry(id);
    const hay = `${entry?.title ?? ""} ${entry?.kicker ?? ""} ${id}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "");
    return hay.includes(needle);
  });
  const visibleNotes = notes.filter((note) => {
    if (!needle) return true;
    const entry = note.entryId ? getEntry(note.entryId) : undefined;
    const hay = `${note.body} ${entry?.title ?? ""}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "");
    return hay.includes(needle);
  });

  return (
    <div className="mx-auto flex w-full min-w-0 max-w-3xl flex-col gap-4">
      <header>
        <Kicker>Caiet · rămâne pe aparatul ăsta</Kicker>
        <h1 className="mt-2 font-display text-2xl md:text-4xl">Ce păstrezi.</h1>
      </header>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Caută în caiet"
        aria-label="Caută în caiet"
        className="min-h-11 w-full rounded-lg border border-line bg-surface px-4 text-base text-fg outline-none placeholder:text-subtle focus:border-accent"
      />
      <Panel>
        <Kicker>Notă liberă</Kicker>
        <textarea
          value={body}
          onChange={(event) => {
            setBody(event.target.value);
            setNoted(false);
          }}
          rows={3}
          placeholder="O observație, fără fișă"
          className="mt-3 w-full resize-none rounded-sm border border-line bg-bg px-3 py-3 text-sm text-fg outline-none placeholder:text-subtle focus:border-accent"
        />
        <Btn
          className="mt-3"
          variant="ghost"
          disabled={body.trim().length < 2}
          onClick={() => {
            addNote(body);
            setBody("");
            setNoted(true);
          }}
        >
          Adaugă
        </Btn>
        {noted && <p className="mt-2 text-sm text-muted">Nota e în caiet, pe aparatul ăsta.</p>}
      </Panel>
      <section>
        <Kicker>Fișe păstrate</Kicker>
        {!ready ? (
          <p className="mt-2 text-sm text-subtle">Se încarcă caietul.</p>
        ) : saved.length === 0 ? (
          <Panel className="mt-2">
            <p className="text-sm text-muted">Nicio fișă încă. Deschide atlasul și păstrează una.</p>
            <a href="?view=atlas" className="mt-3 inline-flex min-h-11 items-center text-sm text-fg">
              Deschide atlasul
            </a>
          </Panel>
        ) : (
          <div className="mt-2 flex flex-col gap-2">
            {visibleSaved.length === 0 && <p className="text-sm text-muted">Nicio fișă pentru „{query.trim()}”.</p>}
            {visibleSaved.map((id) => {
              const entry = getEntry(id);
              if (!entry) {
                return (
                  <div key={id} className="flex flex-col gap-2 rounded-lg border border-line px-3 py-2">
                    <p className="flex min-h-11 items-center text-sm text-muted">Fișa nu mai e în atlas.</p>
                    {dropping === id ? (
                      <div className="flex flex-col gap-2">
                        <p className="text-sm text-muted">Scoți fișa din caiet?</p>
                        <div className="flex flex-wrap gap-2">
                          <Btn
                            variant="ghost"
                            onClick={() => {
                              toggleSaved(id);
                              setDropping("");
                            }}
                          >
                            Da, scoate
                          </Btn>
                          <Btn variant="ghost" onClick={() => setDropping("")}>
                            Păstrează
                          </Btn>
                        </div>
                      </div>
                    ) : (
                      <Btn className="self-start" variant="ghost" onClick={() => setDropping(id)}>
                        Scoate
                      </Btn>
                    )}
                  </div>
                );
              }
              return (
                <div key={id} className="flex flex-col gap-2 rounded-lg border border-line bg-surface px-3 py-2">
                  <a href={`?view=caiet&id=${id}`} className="flex min-h-11 flex-col justify-center text-left">
                    <span className="text-sm text-fg">{entry.title}</span>
                    <span className="text-xs text-subtle">
                      {domainLabel[entry.domain]} · {entry.kicker}
                    </span>
                  </a>
                  {dropping === id ? (
                    <div className="flex flex-col gap-2">
                      <p className="text-sm text-muted">Scoți fișa din caiet?</p>
                      <div className="flex flex-wrap gap-2">
                        <Btn
                          variant="ghost"
                          onClick={() => {
                            toggleSaved(id);
                            setDropping("");
                          }}
                        >
                          Da, scoate
                        </Btn>
                        <Btn variant="ghost" onClick={() => setDropping("")}>
                          Păstrează
                        </Btn>
                      </div>
                    </div>
                  ) : (
                    <Btn className="self-start" variant="ghost" onClick={() => setDropping(id)}>
                      Scoate
                    </Btn>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
      <section className="flex flex-col gap-2">
        <Kicker>Note</Kicker>
        {!ready ? (
          <p className="text-sm text-subtle">Se încarcă notele.</p>
        ) : notes.length === 0 ? (
          <p className="text-sm text-muted">Nicio notă.</p>
        ) : visibleNotes.length === 0 ? (
          <p className="text-sm text-muted">Nicio notă pentru „{query.trim()}”.</p>
        ) : (
          visibleNotes.map((note) => {
            const entry = note.entryId ? getEntry(note.entryId) : undefined;
            return (
              <Panel key={note.id}>
                {entry ? (
                  <a href={`?view=caiet&id=${entry.id}`} className="mb-2 inline-flex min-h-11 items-center text-xs text-subtle">
                    {entry.title}
                  </a>
                ) : note.entryId ? (
                  <p className="mb-2 text-xs text-subtle">Fișa notei nu mai e în atlas.</p>
                ) : null}
                <p className="nous-read text-sm">{note.body}</p>
                <p className="mt-2 font-mono text-xs text-subtle">
                  {new Date(note.at).toLocaleString("ro-RO", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                </p>
                {pending === note.id ? (
                  <div className="mt-3 flex flex-col gap-2">
                    <p className="text-sm text-muted">Ștergi nota?</p>
                    <div className="flex flex-wrap gap-2">
                      <Btn
                        variant="ghost"
                        onClick={() => {
                          removeNote(note.id);
                          setPending("");
                        }}
                      >
                        Da, șterge
                      </Btn>
                      <Btn variant="ghost" onClick={() => setPending("")}>
                        Păstrează
                      </Btn>
                    </div>
                  </div>
                ) : (
                  <Btn className="mt-3 self-start" variant="ghost" onClick={() => setPending(note.id)}>
                    Șterge
                  </Btn>
                )}
              </Panel>
            );
          })
        )}
      </section>
    </div>
  );
}
