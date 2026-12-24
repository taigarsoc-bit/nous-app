import { domainLabel, entries, getEntry } from "@/lib/nous/catalog";
import { useNous } from "@/lib/nous/store";
import { hasCountedN, lawStatus, leadProtocol, sampleNote, statusLabel } from "@/lib/nous/protocol";
import { startStudyClock } from "@/components/nous/chronometer";
import type { NousSearch } from "@/lib/nous/types";
import { Btn, Kicker, Panel } from "@/components/nous/ui";
import { useEffect, useState } from "react";

function dossierBack(back: NousSearch["view"], trail?: string, lab?: string, nod?: string) {
  const params = new URLSearchParams({ view: back });
  if (back === "lab" && lab) params.set("lab", lab);
  if (back === "creier" && nod) params.set("nod", nod);
  if (trail) params.set("trail", trail);
  return `?${params.toString()}`;
}

function backLabel(back: NousSearch["view"], trail?: string) {
  if (trail) return "Înapoi la traseu";
  if (back === "atlas") return "Înapoi la atlas";
  if (back === "lab") return "Înapoi la probă";
  if (back === "strategii") return "Înapoi la strategii";
  if (back === "caiet") return "Înapoi la caiet";
  return "Înapoi la hartă";
}

const blocks = [
  ["recognize", "Cum recunoști"],
  ["limits", "Limită"],
  ["mechanism", "Mecanism"],
  ["evidence", "Dovadă"],
  ["design", "Cum proiectezi cinstit"],
  ["refuse", "Ce nu se face"],
  ["substrate", "Substrat"],
] as const;

export function Dossier({
  id,
  back,
  trail,
  lab,
  nod,
}: {
  id: string;
  go: (next: NousSearch) => void;
  back: NousSearch["view"];
  trail?: string;
  lab?: string;
  nod?: string;
}) {
  const entry = getEntry(id);
  const lead = entry ? leadProtocol(entry.protocols, entry.statut) : undefined;
  const sure = entry ? lawStatus(entry) : undefined;
  const saved = useNous((state) => state.saved);
  const notes = useNous((state) => state.notes);
  const toggleSaved = useNous((state) => state.toggleSaved);
  const addNote = useNous((state) => state.addNote);
  const removeNote = useNous((state) => state.removeNote);
  const [note, setNote] = useState("");
  const [noted, setNoted] = useState(false);
  const [storeReady, setStoreReady] = useState(false);
  const [dropping, setDropping] = useState(false);
  const [pending, setPending] = useState("");

  useEffect(() => {
    const finish = () => setStoreReady(true);
    const unsub = useNous.persist.onFinishHydration(finish);
    if (useNous.persist.hasHydrated()) finish();
    else void useNous.persist.rehydrate();
    return unsub;
  }, []);

  if (!entry) {
    return (
      <Panel>
        <p>Intrarea nu există în atlas.</p>
        <a
          href={dossierBack(back, trail, lab, nod)}
          className="mt-4 inline-flex min-h-11 items-center text-sm text-muted"
        >
          {backLabel(back, trail)}
        </a>
      </Panel>
    );
  }
  const related = entry.related
    .map((item) => entries.find((candidate) => candidate.id === item))
    .filter((item) => item !== undefined);
  const kept = storeReady && saved.includes(entry.id);
  const ownNotes = storeReady ? notes.filter((item) => item.entryId === entry.id) : [];

  return (
    <article className="mx-auto flex w-full min-w-0 max-w-3xl flex-col gap-4">
      <a
        href={dossierBack(back, trail, lab, nod)}
        className="inline-flex min-h-11 items-center text-sm text-muted"
      >
        {backLabel(back, trail)}
      </a>
      <header className="flex flex-col gap-2">
        <Kicker>
          {domainLabel[entry.domain]} · {entry.kicker}
        </Kicker>
        <h1 className="font-display text-2xl leading-tight text-fg md:text-4xl">{entry.title}</h1>
        <p className="nous-read text-lg text-fg">{entry.summary}</p>
        <p className="border-l-2 border-accent pl-3 text-base text-muted">{entry.signature}</p>
      </header>
      <Panel>
        <Kicker>Ce poți ține</Kicker>
        <p className="mt-2 font-mono text-xs text-accent">
          {sure ? `Cât de sigur: ${statusLabel[sure].toLowerCase()}` : "Cât de sigur: fără N"}
        </p>
        <p className="nous-read mt-2 text-sm text-fg">
          {lead && hasCountedN(lead.n) ? `Cine: ${lead.n}` : "Cine: nu e un N citit pe fișa asta."}
        </p>
        <p className="nous-read mt-2 text-sm text-muted">
          {lead
            ? `Ce s-a măsurat: ${lead.result}`
            : "Ce s-a măsurat: fișa nu are încă un protocol."}
        </p>
        <p className="nous-read mt-2 text-sm text-muted">Unde se oprește: {entry.limits}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Btn
            variant="ghost"
            onClick={() => {
              startStudyClock();
            }}
          >
            Pornește ora de studiu
          </Btn>
          {entry.related[0] && (
            <a
              href={`?view=atlas&c=${entry.id},${entry.related[0]}`}
              className="inline-flex min-h-11 items-center text-sm text-accent"
            >
              Compară cu fișa legată
            </a>
          )}
        </div>
      </Panel>
      <div className="flex flex-col gap-2">
        {!storeReady ? (
          <p className="text-sm text-subtle">Se încarcă caietul.</p>
        ) : kept && dropping ? (
          <Panel>
            <p className="text-sm text-muted">Scoți fișa din caiet?</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Btn
                variant="ghost"
                onClick={() => {
                  toggleSaved(entry.id);
                  setDropping(false);
                }}
              >
                Da, scoate
              </Btn>
              <Btn variant="ghost" onClick={() => setDropping(false)}>
                Păstrează
              </Btn>
            </div>
          </Panel>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <Btn
              variant={kept ? "solid" : "ghost"}
              onClick={() => (kept ? setDropping(true) : toggleSaved(entry.id))}
            >
              {kept ? "Păstrat în caiet" : "Păstrează în caiet"}
            </Btn>
            {kept && (
              <a
                href="?view=caiet"
                className="inline-flex min-h-11 items-center text-sm text-muted"
              >
                Deschide caietul
              </a>
            )}
          </div>
        )}
      </div>
      {(!entry.protocols || entry.protocols.length === 0) && (
        <Panel>
          <Kicker>Protocol</Kicker>
          <p className="nous-read mt-2 text-sm text-muted">
            Fișa asta nu are încă un studiu cu N. Ce urmează e mecanism și limită, nu o cifră.
          </p>
        </Panel>
      )}
      {entry.protocols && entry.protocols.length > 0 && (
        <div className="flex flex-col gap-2">
          <Kicker>Protocoale</Kicker>
          {entry.protocols.map((item) => (
            <Panel key={`${item.cite}|${item.n}`}>
              <div className="flex items-start justify-between gap-3">
                <p className="min-w-0 font-mono text-xs text-subtle">{item.cite}</p>
                <p className="shrink-0 font-mono text-xs text-accent">
                  {hasCountedN(item.n) ? statusLabel[item.status] : "Fără N"}
                </p>
              </div>
              <p className="mt-2 text-sm text-muted tabular-nums">{sampleNote(item.n)}</p>
              <p className="nous-read mt-2 text-sm">{item.result}</p>
            </Panel>
          ))}
        </div>
      )}
      {blocks.map(([key, label]) => (
        <Panel key={key}>
          <Kicker>{label}</Kicker>
          <p className="nous-read mt-2 text-fg">{entry[key]}</p>
        </Panel>
      ))}
      {related.length > 0 && (
        <Panel>
          <Kicker>Legături</Kicker>
          <div className="mt-3 flex flex-col gap-2">
            {related.map((item) => (
              <a
                key={item.id}
                href={`${dossierBack(back, trail, lab, nod)}&id=${item.id}`}
                className="flex min-h-11 flex-col justify-center rounded-sm border border-line px-3 py-2 text-left hover:bg-elevated"
              >
                <span className="text-sm text-fg">{item.title}</span>
                <span className="text-xs text-subtle">{item.kicker}</span>
              </a>
            ))}
          </div>
        </Panel>
      )}
      <Panel>
        <Kicker>Notă proprie</Kicker>
        <textarea
          value={note}
          onChange={(event) => {
            setNote(event.target.value);
            setNoted(false);
          }}
          rows={3}
          placeholder="Ce vrei să ții minte din fișa asta"
          className="mt-3 w-full resize-none rounded-sm border border-line bg-bg px-3 py-3 text-sm text-fg outline-none placeholder:text-subtle focus:border-accent"
        />
        <Btn
          className="mt-3"
          variant="ghost"
          disabled={note.trim().length < 2}
          onClick={() => {
            addNote(note, entry.id);
            setNote("");
            setNoted(true);
          }}
        >
          Salvează nota
        </Btn>
        {noted && (
          <p className="mt-2 text-sm text-muted">
            Nota e în caiet, pe aparatul ăsta.{" "}
            <a href="?view=caiet" className="text-fg underline-offset-2 hover:underline">
              Deschide caietul
            </a>
          </p>
        )}
        {!storeReady ? (
          <p className="mt-3 text-sm text-subtle">Se încarcă notele.</p>
        ) : ownNotes.length > 0 ? (
          <div className="mt-4 flex flex-col gap-3">
            {ownNotes.map((item) => (
              <div key={item.id} className="rounded-sm border border-line px-3 py-3">
                <p className="nous-read text-sm text-fg">{item.body}</p>
                <p className="mt-2 font-mono text-xs text-subtle">
                  {new Date(item.at).toLocaleString("ro-RO", {
                    day: "numeric",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
                {pending === item.id ? (
                  <div className="mt-3 flex flex-col gap-2">
                    <p className="text-sm text-muted">Ștergi nota?</p>
                    <div className="flex flex-wrap gap-2">
                      <Btn
                        variant="ghost"
                        onClick={() => {
                          removeNote(item.id);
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
                  <Btn
                    className="mt-3 self-start"
                    variant="ghost"
                    onClick={() => setPending(item.id)}
                  >
                    Șterge
                  </Btn>
                )}
              </div>
            ))}
          </div>
        ) : null}
      </Panel>
    </article>
  );
}
