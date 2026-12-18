import { domainLabel, entries } from "@/lib/nous/catalog";
import type { Domain } from "@/lib/nous/types";
import { Kicker, Jump } from "@/components/nous/ui";
import { useMemo, useState } from "react";

const filters: Array<Domain | "toate"> = ["toate", "protocol", "creier", "individ", "masa", "strategie"];

function fold(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
}

export function Atlas() {
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState<Domain | "toate">("toate");
  const list = useMemo(() => {
    const needle = fold(query.trim());
    return entries.filter((entry) => {
      if (domain !== "toate" && entry.domain !== domain) return false;
      if (!needle) return true;
      const hay = fold([entry.title, entry.kicker, entry.summary, entry.tags.join(" ")].join(" "));
      return hay.includes(needle);
    });
  }, [query, domain]);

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
      <div className="flex gap-2 overflow-x-auto pb-1">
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
      <p className="font-mono text-xs text-subtle tabular-nums">{list.length} rezultate</p>
      <div className="flex flex-col gap-2">
        {list.map((entry) => (
          <Jump
            key={entry.id}
            query={{ view: "atlas", id: entry.id }}
            label={entry.title}
            className="min-h-12 rounded-lg border border-line bg-surface px-4 text-left text-base"
          />
        ))}
      </div>
    </div>
  );
}
