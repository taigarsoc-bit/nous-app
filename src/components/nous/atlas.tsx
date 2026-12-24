import { domainLabel, entries } from "@/lib/nous/catalog";
import {
  hasCountedN,
  lawLabel,
  lawStatus,
  leadProtocol,
  sampleNote,
  statusLabel,
} from "@/lib/nous/protocol";
import type { Domain, Entry, Protocol } from "@/lib/nous/types";
import { Btn, Kicker, Panel } from "@/components/nous/ui";
import { useEffect, useMemo, useState } from "react";

const filters: Array<Domain | "toate"> = [
  "toate",
  "protocol",
  "creier",
  "individ",
  "masa",
  "strategie",
];
const statuses: Array<Protocol["status"] | "toate" | "fara"> = [
  "toate",
  "ține",
  "mort",
  "mic",
  "contestat",
  "fara",
];
const atlasKey = "nous-atlas";

function shownProtocol(entry: Entry) {
  return leadProtocol(entry.protocols, entry.statut);
}

function fold(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

function resultWord(count: number) {
  return count === 1 ? "rezultat" : "rezultate";
}

function readAtlasState(): {
  query: string;
  domain: Domain | "toate";
  status: Protocol["status"] | "toate" | "fara";
} | null {
  try {
    const raw = sessionStorage.getItem(atlasKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { query?: unknown; domain?: unknown; status?: unknown };
    const query = typeof parsed.query === "string" ? parsed.query : "";
    const domain = filters.includes(parsed.domain as Domain | "toate")
      ? (parsed.domain as Domain | "toate")
      : "toate";
    const status = statuses.includes(parsed.status as Protocol["status"] | "toate" | "fara")
      ? (parsed.status as Protocol["status"] | "toate" | "fara")
      : "toate";
    return { query, domain, status };
  } catch {
    return null;
  }
}

export function Atlas() {
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState<Domain | "toate">("toate");
  const [status, setStatus] = useState<Protocol["status"] | "toate" | "fara">("toate");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = readAtlasState();
    if (saved) {
      setQuery(saved.query);
      setDomain(saved.domain);
      setStatus(saved.status);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    sessionStorage.setItem(atlasKey, JSON.stringify({ query, domain, status }));
  }, [ready, query, domain, status]);

  const list = useMemo(() => {
    const tokens = fold(query.trim()).split(/\s+/).filter(Boolean);
    return entries.filter((entry) => {
      if (domain !== "toate" && entry.domain !== domain) return false;
      // Butonul alege după eticheta care se vede pe fișă, nu după orice studiu din ea.
      const sure = lawStatus(entry);
      if (status !== "toate" && (sure ?? "fara") !== status) return false;
      if (!tokens.length) return true;
      const hay = fold(
        [
          entry.title,
          entry.kicker,
          entry.summary,
          entry.signature,
          entry.evidence,
          entry.recognize,
          entry.limits,
          entry.tags.join(" "),
          domainLabel[entry.domain],
          entry.protocols?.map((item) => `${item.cite} ${item.n} ${item.result}`).join(" "),
        ].join(" "),
      );
      return tokens.every((token) => hay.includes(token));
    });
  }, [query, domain, status]);

  const filtered = Boolean(query.trim()) || domain !== "toate" || status !== "toate";

  function reset() {
    setQuery("");
    setDomain("toate");
    setStatus("toate");
  }

  return (
    <div className="mx-auto flex w-full min-w-0 max-w-3xl flex-col gap-4">
      <header>
        <Kicker>Atlas · {entries.length} fișe</Kicker>
        <h1 className="mt-2 font-display text-2xl md:text-4xl">Tot ce ține agentul.</h1>
        <p className="mt-2 font-mono text-xs text-subtle tabular-nums">
          {entries.filter((entry) => entry.protocols?.some((item) => hasCountedN(item.n))).length}{" "}
          cu N citit ·{" "}
          {entries.filter((entry) => !entry.protocols?.some((item) => hasCountedN(item.n))).length}{" "}
          fără N
        </p>
      </header>
      <div className="relative">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Caută: dopamină, Asch, prag, inoculare"
          aria-label="Caută în atlas"
          className="min-h-11 w-full rounded-lg border border-line bg-surface px-4 pr-20 text-base text-fg outline-none placeholder:text-subtle focus:border-accent"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute inset-y-0 right-2 my-auto h-11 px-2 text-sm text-muted"
          >
            Șterge
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Domeniu">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={domain === item}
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
      <div className="flex flex-wrap gap-2" role="group" aria-label="Studiu">
        {statuses.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={status === item}
            onClick={() => setStatus(item)}
            className={
              status === item
                ? "min-h-11 shrink-0 rounded-sm bg-accent px-3 text-sm text-accent-fg"
                : "min-h-11 shrink-0 rounded-sm border border-line px-3 text-sm text-muted"
            }
          >
            {item === "toate" ? "Oricât de sigure" : item === "fara" ? "Fără N" : statusLabel[item]}
          </button>
        ))}
      </div>
      {!ready ? (
        <p className="text-sm text-subtle">Se încarcă atlasul.</p>
      ) : (
        <>
          <p className="font-mono text-xs text-subtle tabular-nums">
            {list.length} {resultWord(list.length)}
          </p>
          {list.length === 0 && (
            <Panel>
              <p className="text-sm text-muted">
                {query.trim() && (domain !== "toate" || status !== "toate")
                  ? `Nicio fișă pentru „${query.trim()}” cu filtrul ăsta.`
                  : query.trim()
                    ? `Nicio fișă pentru „${query.trim()}”.`
                    : "Nicio fișă cu filtrul ăsta."}
              </p>
              {filtered && (
                <Btn className="mt-3" variant="ghost" onClick={reset}>
                  Arată tot atlasul
                </Btn>
              )}
            </Panel>
          )}
          <div className="flex flex-col gap-2">
            {list.map((entry) => {
              const protocol = shownProtocol(entry);
              const first = entry.protocols?.[0];
              const unreadFirst = Boolean(
                first &&
                protocol &&
                first !== protocol &&
                !hasCountedN(first.n) &&
                hasCountedN(protocol.n),
              );
              const counted = protocol ? hasCountedN(protocol.n) : false;
              const sure = lawStatus(entry);
              return (
                <a
                  key={entry.id}
                  href={`?view=atlas&id=${entry.id}`}
                  className="block rounded-lg border border-line bg-surface px-4 py-3 text-left hover:bg-elevated"
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="min-w-0 font-mono text-xs text-subtle">
                      {domainLabel[entry.domain]} · {entry.kicker}
                    </span>
                    <span className="shrink-0 font-mono text-xs text-accent">
                      {!sure
                        ? "Fără N"
                        : unreadFirst
                          ? `Fără N · ${lawLabel(entry)}`
                          : lawLabel(entry)}
                    </span>
                  </span>
                  <span className="mt-1 block text-base text-fg">{entry.title}</span>
                  <span className="mt-1 block text-sm text-muted">
                    {entry.summary.split(/(?<=[.!?])\s/)[0]}
                  </span>
                  {protocol && (
                    <span className="mt-2 line-clamp-2 block font-mono text-xs text-subtle">
                      {unreadFirst && first
                        ? `${first.cite} · ${sampleNote(first.n)}`
                        : counted
                          ? protocol.n
                          : protocol.result}
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
