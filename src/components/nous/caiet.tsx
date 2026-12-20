import { getEntry } from "@/lib/nous/catalog";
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

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <header>
        <Kicker>Caiet · rămâne pe aparatul ăsta</Kicker>
        <h1 className="mt-2 font-display text-2xl md:text-4xl">Ce păstrezi.</h1>
      </header>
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
          className="mt-3 w-full resize-none rounded-sm border border-line bg-bg px-3 py-3 text-sm outline-none placeholder:text-subtle"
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
          <p className="mt-2 text-sm text-muted">Nicio fișă încă. Deschide atlasul și păstrează una.</p>
        ) : (
          <div className="mt-2 flex flex-col gap-2">
            {saved.map((id) => {
              const entry = getEntry(id);
              if (!entry) {
                return (
                  <div key={id} className="flex flex-col gap-2 rounded-lg border border-line px-3 py-2">
                    <p className="flex min-h-11 items-center text-sm text-muted">Fișa nu mai e în atlas.</p>
                    <div className="flex flex-wrap gap-2">
                      {dropping === id ? (
                        <>
                          <Btn
                            variant="quiet"
                            onClick={() => {
                              toggleSaved(id);
                              setDropping("");
                            }}
                          >
                            Da, scoate
                          </Btn>
                          <Btn variant="quiet" onClick={() => setDropping("")}>
                            Păstrează
                          </Btn>
                        </>
                      ) : (
                        <Btn variant="quiet" onClick={() => setDropping(id)}>
                          Scoate
                        </Btn>
                      )}
                    </div>
                  </div>
                );
              }
              return (
                <div key={id} className="flex flex-col gap-2 rounded-lg border border-line px-3 py-2">
                  <a href={`?view=caiet&id=${id}`} className="flex min-h-11 flex-col justify-center text-left">
                    <span className="text-sm">{entry.title}</span>
                    <span className="text-xs text-subtle">{entry.kicker}</span>
                  </a>
                  <div className="flex flex-wrap gap-2">
                    {dropping === id ? (
                      <>
                        <Btn
                          variant="quiet"
                          onClick={() => {
                            toggleSaved(id);
                            setDropping("");
                          }}
                        >
                          Da, scoate
                        </Btn>
                        <Btn variant="quiet" onClick={() => setDropping("")}>
                          Păstrează
                        </Btn>
                      </>
                    ) : (
                      <Btn variant="quiet" onClick={() => setDropping(id)}>
                        Scoate
                      </Btn>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
      <section className="flex flex-col gap-2">
        <Kicker>Note</Kicker>
        {notes.length === 0 && <p className="text-sm text-muted">Nicio notă.</p>}
        {notes.map((note) => {
          const entry = note.entryId ? getEntry(note.entryId) : undefined;
          return (
            <Panel key={note.id}>
              {entry && (
                <a href={`?view=caiet&id=${entry.id}`} className="mb-2 inline-flex min-h-11 items-center text-xs text-subtle">
                  {entry.title}
                </a>
              )}
              <p className="nous-read text-sm">{note.body}</p>
              <p className="mt-2 font-mono text-xs text-subtle">
                {new Date(note.at).toLocaleString("ro-RO", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
              </p>
              {pending === note.id ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  <Btn
                    variant="quiet"
                    onClick={() => {
                      removeNote(note.id);
                      setPending("");
                    }}
                  >
                    Da, șterge
                  </Btn>
                  <Btn variant="quiet" onClick={() => setPending("")}>
                    Păstrează
                  </Btn>
                </div>
              ) : (
                <Btn className="mt-3" variant="quiet" onClick={() => setPending(note.id)}>
                  Șterge
                </Btn>
              )}
            </Panel>
          );
        })}
      </section>
    </div>
  );
}
