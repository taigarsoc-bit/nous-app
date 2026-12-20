import { entries } from "@/lib/nous/catalog";
import { hasCountedN, leadProtocol } from "@/lib/nous/protocol";
import type { NousSearch } from "@/lib/nous/types";
import { Kicker, Panel } from "@/components/nous/ui";
import { useMemo, useState } from "react";

function fold(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

export function Strategii(_props: { go: (next: NousSearch) => void }) {
  const [query, setQuery] = useState("");
  const list = useMemo(() => {
    const needle = fold(query.trim());
    return entries.filter((entry) => {
      if (entry.domain !== "strategie") return false;
      if (!needle) return true;
      return fold(
        [
          entry.title,
          entry.kicker,
          entry.summary,
          entry.signature,
          entry.evidence,
          entry.tags.join(" "),
          entry.protocols?.map((item) => `${item.cite} ${item.n} ${item.result}`).join(" "),
        ].join(" "),
      ).includes(needle);
    });
  }, [query]);
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <header>
        <Kicker>Strategii · recunoaștere, nu script</Kicker>
        <h1 className="mt-2 font-display text-2xl md:text-4xl">Cum se mișcă o alegere.</h1>
        <p className="nous-read mt-3 text-muted">
          Fiecare carte are trei straturi: cum vezi mecanismul, cum îl folosești cu consimțământ,
          și unde se oprește. Influența care moare dacă e mărturisită nu e strategie. E o capcană.
        </p>
      </header>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Caută: raritate, normă, angajament"
        className="min-h-11 w-full rounded-lg border border-line bg-surface px-4 text-base text-fg outline-none placeholder:text-subtle"
      />
      {list.length === 0 && <p className="text-sm text-muted">Nicio strategie pentru „{query.trim()}”.</p>}
      {list.map((entry) => (
        <Panel key={entry.id}>
          <Kicker>{entry.kicker}</Kicker>
          <h2 className="mt-2 font-display text-2xl">{entry.title}</h2>
          <p className="nous-read mt-2">{entry.summary}</p>
          <p className="mt-2 border-l-2 border-line pl-3 text-sm text-muted">{entry.signature}</p>
          {leadProtocol(entry.protocols) && (
            <p className="mt-2 font-mono text-xs text-subtle">
              {!hasCountedN(leadProtocol(entry.protocols)!.n)
                ? "Fără N"
                : leadProtocol(entry.protocols)!.status === "ține"
                  ? "Ține"
                  : leadProtocol(entry.protocols)!.status === "mort"
                    ? "Nu s-a ținut"
                    : leadProtocol(entry.protocols)!.status === "mic"
                      ? "Efect mic"
                      : "Contestat"}
              {" · "}
              {leadProtocol(entry.protocols)!.cite}
              {hasCountedN(leadProtocol(entry.protocols)!.n) ? ` · ${leadProtocol(entry.protocols)!.n}` : ""}
            </p>
          )}
          <dl className="mt-4 flex flex-col gap-3 text-sm">
            <div>
              <dt className="text-subtle">Recunoști</dt>
              <dd className="nous-read mt-1">{entry.recognize}</dd>
            </div>
            <div>
              <dt className="text-subtle">Proiectezi</dt>
              <dd className="nous-read mt-1">{entry.design}</dd>
            </div>
            <div>
              <dt className="text-subtle">Refuzi</dt>
              <dd className="nous-read mt-1">{entry.refuse}</dd>
            </div>
          </dl>
          <a href={`?view=strategii&id=${entry.id}`} className="mt-4 inline-flex min-h-11 items-center text-sm text-accent">
            Fișa completă
          </a>
        </Panel>
      ))}
    </div>
  );
}
