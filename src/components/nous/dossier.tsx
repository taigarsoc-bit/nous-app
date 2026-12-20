import { domainLabel, entries, getEntry } from "@/lib/nous/catalog";
import { useNous } from "@/lib/nous/store";
import { hasCountedN, sampleNote } from "@/lib/nous/protocol";
import type { NousSearch } from "@/lib/nous/types";
import { Btn, Kicker, Panel } from "@/components/nous/ui";
import { useState } from "react";

function dossierBack(back: NousSearch["view"], trail?: string, lab?: string, nod?: string) {
  const params = new URLSearchParams({ view: back });
  if (back === "lab" && lab) params.set("lab", lab);
  if (back === "creier" && nod) params.set("nod", nod);
  if (trail) params.set("trail", trail);
  return `?${params.toString()}`;
}

const statusLabel = {
  ține: "Ține",
  mort: "Nu s-a ținut",
  mic: "Efect mic",
  contestat: "Contestat",
} as const;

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
  const saved = useNous((state) => state.saved);
  const toggleSaved = useNous((state) => state.toggleSaved);
  const addNote = useNous((state) => state.addNote);
  const [note, setNote] = useState("");
  const [noted, setNoted] = useState(false);
  if (!entry) {
    return (
      <Panel>
        <p>Intrarea nu există în atlas.</p>
        <a href="?view=atlas" className="mt-4 inline-flex min-h-11 items-center text-sm text-muted">
          Înapoi la atlas
        </a>
      </Panel>
    );
  }
  const related = entry.related
    .map((item) => entries.find((candidate) => candidate.id === item))
    .filter((item) => item !== undefined);

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-4">
      <a
        href={dossierBack(back, trail, lab, nod)}
        className="inline-flex min-h-11 items-center text-sm text-muted"
      >
        {trail
          ? "Înapoi la traseu"
          : back === "atlas"
            ? "Înapoi la atlas"
            : back === "lab"
              ? "Înapoi la probă"
              : back === "strategii"
                ? "Înapoi la strategii"
                : back === "caiet"
                  ? "Înapoi la caiet"
                  : "Înapoi la creier"}
      </a>
      <header className="flex flex-col gap-2">
        <Kicker>
          {domainLabel[entry.domain]} · {entry.kicker}
        </Kicker>
        <h1 className="font-display text-2xl leading-tight text-fg md:text-4xl">{entry.title}</h1>
        <p className="nous-read text-lg text-fg">{entry.summary}</p>
        <p className="border-l-2 border-accent pl-3 text-base text-muted">{entry.signature}</p>
      </header>
      <div className="flex flex-wrap gap-2">
        <Btn variant={saved.includes(entry.id) ? "solid" : "ghost"} onClick={() => toggleSaved(entry.id)}>
          {saved.includes(entry.id) ? "Păstrat în caiet" : "Păstrează în caiet"}
        </Btn>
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
            <Panel key={item.cite}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-mono text-xs text-subtle">{item.cite}</p>
                <p className="shrink-0 font-mono text-xs text-accent">{hasCountedN(item.n) ? statusLabel[item.status] : "Fără N"}</p>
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
                className="flex min-h-11 items-center rounded-sm border border-line px-3 text-left text-sm"
              >
                {item.title}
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
          className="mt-3 w-full resize-none rounded-sm border border-line bg-bg px-3 py-3 text-sm text-fg outline-none placeholder:text-subtle"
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
        {noted && <p className="mt-2 text-sm text-muted">Nota e în caiet, pe aparatul ăsta.</p>}
      </Panel>
    </article>
  );
}
