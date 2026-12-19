import { domainLabel, entries } from "@/lib/nous/catalog";
import { hasCountedN, leadProtocol, sampleNote } from "@/lib/nous/protocol";
import type { Domain, Entry, Protocol } from "@/lib/nous/types";
import { Kicker } from "@/components/nous/ui";
import { useMemo, useState } from "react";

const statusLabel: Record<Protocol["status"], string> = {
  ține: "Ține",
  mort: "Nu s-a ținut",
  mic: "Efect mic",
  contestat: "Contestat",
};

const filters: Array<Domain | "toate"> = ["toate", "protocol", "creier", "individ", "masa", "strategie"];
const statuses: Array<Protocol["status"] | "toate" | "fara"> = ["toate", "ține", "mort", "mic", "contestat", "fara"];

function shownProtocol(entry: Entry) {
  return leadProtocol(entry.protocols);
}

function fold(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
}

export function Atlas() {
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState<Domain | "toate">("toate");
  const [status, setStatus] = useState<Protocol["status"] | "toate" | "fara">("toate");
  const list = useMemo(() => {
    const needle = fold(query.trim());
    return entries.filter((entry) => {
      if (domain !== "toate" && entry.domain !== domain) return false;
      const counted = entry.protocols?.some((item) => hasCountedN(item.n));
      if (status === "fara" && counted) return false;
      if (status !== "toate" && status !== "fara" && !entry.protocols?.some((item) => hasCountedN(item.n) && item.status === status)) return false;
      if (!needle) return true;
      const hay = fold(
        [
          entry.title,
          entry.kicker,
          entry.summary,
          entry.evidence,
          entry.tags.join(" "),
          entry.protocols?.map((item) => `${item.cite} ${item.n} ${item.result}`).join(" "),
        ].join(" "),
      );
      return hay.includes(needle);
    });
  }, [query, domain, status]);

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <header>
        <Kicker>Atlas · {entries.length} fișe</Kicker>
        <h1 className="mt-2 font-display text-2xl md:text-4xl">Tot ce ține agentul.</h1>
      </header>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Caută: dopamină, Asch, prag, inoculare"
        className="min-h-11 w-full rounded-lg border border-line bg-surface px-4 text-base text-fg outline-none placeholder:text-subtle"
      />
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setDomain(item)}
            className={
              domain === item
                ? "min-h-11 shrink-0 rounded-sm bg-accent px-3 text-sm text-accent-fg"
                : "min-h-11 shrink-0 rounded-sm border border-line px-3 text-sm text-muted"
            }
          >
            {item === "toate" ? "Toate" : domainLabel[item]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {statuses.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setStatus(item)}
            className={
              status === item
                ? "min-h-11 shrink-0 rounded-sm bg-accent px-3 text-sm text-accent-fg"
                : "min-h-11 shrink-0 rounded-sm border border-line px-3 text-sm text-muted"
            }
          >
            {item === "toate" ? "Orice studiu" : item === "fara" ? "Fără N" : statusLabel[item]}
          </button>
        ))}
      </div>
      <p className="font-mono text-xs text-subtle tabular-nums">{list.length} rezultate</p>
      {list.length === 0 && (
        <p className="text-sm text-muted">
          {query.trim() ? `Nicio fișă pentru „${query.trim()}”.` : "Nicio fișă cu filtrul ăsta."}
        </p>
      )}
      <div className="flex flex-col gap-2">
        {list.map((entry) => {
          const protocol = shownProtocol(entry);
          const first = entry.protocols?.[0];
          const unreadFirst = Boolean(
            first && protocol && first !== protocol && !hasCountedN(first.n) && hasCountedN(protocol.n),
          );
          const counted = protocol ? hasCountedN(protocol.n) : false;
          return (
            <a
              key={entry.id}
              href={`?view=atlas&id=${entry.id}`}
              className="block rounded-lg border border-line bg-surface px-4 py-3 text-left"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="min-w-0 font-mono text-xs text-subtle">
                  {domainLabel[entry.domain]} · {entry.kicker}
                </span>
                <span className="shrink-0 font-mono text-xs text-accent">
                  {unreadFirst && protocol
                    ? `Fără N · ${statusLabel[protocol.status]}`
                    : protocol && counted
                      ? statusLabel[protocol.status]
                      : "Fără N"}
                </span>
              </span>
              <span className="mt-1 block text-base text-fg">{entry.title}</span>
              <span className="mt-1 block text-sm text-muted">{entry.summary.split(/(?<=[.!?])\s/)[0]}</span>
              {protocol && (
                <span className="mt-2 line-clamp-2 block font-mono text-xs text-subtle">
                  {unreadFirst && first ? `${first.cite} · ${sampleNote(first.n)}` : counted ? protocol.n : protocol.result}
                </span>
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
}
