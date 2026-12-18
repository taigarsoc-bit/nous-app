import { brainContext, consult, replyTo, talk } from "@/lib/nous/agent";
import { deepenReading } from "@/lib/nous/deepen";
import { audit, entriesByNode, nodes, trails } from "@/lib/nous/catalog";
import type { NodeId } from "@/lib/nous/types";
import { Connectome } from "@/components/nous/connectome";
import { Jump, Kicker, Panel } from "@/components/nous/ui";
import { useEffect, useRef, useState, useMemo } from "react";

type Turn = { role: "user" | "agent"; text: string };

const LOG_KEY = "nous-chat-log";
const TEXT_KEY = "nous-working-text";

function loadLog(): Turn[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LOG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Turn[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && (item.role === "user" || item.role === "agent") && typeof item.text === "string")
      .slice(-40);
  } catch {
    return [];
  }
}

function saveLog(turns: Turn[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOG_KEY, JSON.stringify(turns.slice(-40)));
  } catch {
    /* ignore quota */
  }
}

function loadText(): string {
  if (typeof window === "undefined") return "";
  try {
    return localStorage.getItem(TEXT_KEY) ?? "";
  } catch {
    return "";
  }
}

function saveText(value: string) {
  if (typeof window === "undefined") return;
  try {
    if (value) localStorage.setItem(TEXT_KEY, value);
    else localStorage.removeItem(TEXT_KEY);
  } catch {
    /* ignore */
  }
}

export function Creier({
  initialQ,
  initialText,
  initialMessage,
  nodeId,
}: {
  initialQ?: string;
  initialText?: string;
  initialMessage?: string;
  nodeId?: string;
}) {
  const asked = initialQ ?? "";
  const pasted = initialText ?? "";
  const node: NodeId | undefined = nodes.some((item) => item.id === nodeId)
    ? (nodeId as NodeId)
    : undefined;
  const nodeMeta = nodes.find((item) => item.id === node);
  const cluster = node ? entriesByNode(node) : [];
  const clusterRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const [log, setLog] = useState<Turn[]>([]);
  const [storedText, setStoredText] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [deepening, setDeepening] = useState(false);
  const deepenedFor = useRef("");

  useEffect(() => {
    setLog(loadLog());
    setStoredText(loadText());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (node) clusterRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [node]);

  const source = pasted || asked || storedText;
  const reading = useMemo(
    () => (source.trim().length >= 3 ? consult("", source) : { kind: "idle" as const }),
    [source],
  );
  const findings = reading.kind === "answer" || reading.kind === "guard" ? reading.findings : [];
  const message = initialMessage?.trim() ?? "";
  const lastUser = [...log].reverse().find((item) => item.role === "user");
  const isNew = hydrated && Boolean(message) && lastUser?.text !== message;
  const freshText = isNew && message.length >= 40 && !source;
  const working = freshText ? message : source;
  const live = useMemo(
    () => (working.trim().length >= 3 ? consult("", working) : reading),
    [working, reading],
  );
  const liveFindings = live.kind === "answer" || live.kind === "guard" ? live.findings : findings;
  const reply = !isNew
    ? ""
    : freshText
      ? talk(liveFindings, "")
      : replyTo("", working, message, liveFindings);

  useEffect(() => {
    if (!isNew || !reply || deepenedFor.current === message) return;
    deepenedFor.current = message;
    const next = [...log, { role: "user" as const, text: message }, { role: "agent" as const, text: reply }].slice(-40);
    setLog(next);
    saveLog(next);
    if (working && working !== storedText) {
      setStoredText(working);
      saveText(working);
    }
    if (typeof window !== "undefined" && window.location.search.includes("m=")) {
      const url = new URL(window.location.href);
      url.searchParams.delete("m");
      window.history.replaceState({}, "", url.toString());
    }
    if (live.kind === "guard" || message.length < 8) return;
    const localReply = reply;
    const userMessage = message;
    setDeepening(true);
    void deepenReading({ data: { question: userMessage.slice(0, 800), context: brainContext(working, liveFindings, localReply) } })
      .then((result) => {
        if (!result.ok) return;
        const extra = result.text.trim();
        if (!extra || /^nimic nou\.?$/i.test(extra)) return;
        setLog((prev) => {
          const lastUser = [...prev].reverse().find((item) => item.role === "user");
          if (lastUser?.text !== userMessage) return prev;
          const copy = [...prev];
          const idx = copy.length - 1;
          if (copy[idx]?.role !== "agent" || !copy[idx].text.startsWith(localReply.slice(0, 48))) return prev;
          copy[idx] = { role: "agent", text: `${localReply}\n\n${extra}` };
          saveLog(copy);
          return copy;
        });
      })
      .catch(() => undefined)
      .finally(() => setDeepening(false));
  }, [isNew, reply, message, log, working, storedText, live.kind, liveFindings]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [log]);

  const bubbles: Turn[] =
    log.length > 0
      ? log
      : [{ role: "agent", text: "Lipește un text sau întreabă. Îți citesc pârghiile, cum se țin una de alta, limita și ce scoți. Conversația rămâne aici." }];

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <header className="flex flex-col gap-1">
        <Kicker>Chat</Kicker>
        <h1 className="font-display text-2xl text-fg">NOUS</h1>
      </header>

      <div className="flex flex-col gap-2">
        {bubbles.map((turn, index) => (
          <div
            key={`${turn.role}-${index}`}
            className={`max-w-[88%] rounded-2xl px-4 py-3 ${
              turn.role === "user" ? "ml-auto bg-accent text-accent-fg" : "mr-auto bg-surface text-fg"
            }`}
          >
            <p className="whitespace-pre-wrap text-base leading-relaxed">{turn.text}</p>
          </div>
        ))}
        <div ref={bottomRef} />
        {deepening && <p className="text-sm text-subtle">Mai citesc fișele.</p>}
        {liveFindings.length > 0 && (
          <details>
            <summary className="min-h-11 cursor-pointer text-sm text-subtle">Fișele prinse</summary>
            <div className="mt-2 flex flex-col gap-1">
              {liveFindings.map((item) => (
                <a key={item.entry.id} href={`?view=creier&id=${item.entry.id}`} className="min-h-11 text-sm text-accent">
                  {item.agent === item.entry.title ? item.entry.title : `${item.agent} · ${item.entry.title}`}
                </a>
              ))}
            </div>
          </details>
        )}
      </div>

      <form method="get" action="?" className="sticky bottom-20 z-20 flex flex-col gap-2 bg-bg pb-2 md:bottom-0">
        <input type="hidden" name="view" value="creier" />
        <input type="hidden" name="t" value={working} />
        <textarea
          name="m"
          rows={2}
          placeholder="Scrie un mesaj"
          className="min-h-14 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-base text-fg outline-none placeholder:text-subtle"
        />
        <div className="flex gap-2">
          <input
            type="submit"
            value="Trimite"
            className="min-h-12 flex-1 rounded-sm bg-accent text-base font-medium text-accent-fg"
          />
          <button
            type="button"
            onClick={() => {
              setLog([]);
              saveLog([]);
              setStoredText("");
              saveText("");
              deepenedFor.current = "";
            }}
            className="min-h-12 rounded-sm border border-line px-4 text-sm text-muted"
          >
            Șterge
          </button>
        </div>
      </form>

      <details {...(log.length > 0 ? {} : { open: true })}>
        <summary className="min-h-11 cursor-pointer text-sm text-muted">Noduri, audit și trasee</summary>
        <div className="mt-3 flex flex-col gap-4">
          <Connectome active={node} />
          {node && cluster.length > 0 && (
            <div ref={clusterRef}>
              <Panel>
                <p className="mb-2 text-sm font-medium text-fg">{nodeMeta?.label ?? node}</p>
                <div className="flex flex-col gap-1">
                  {cluster.map((item) => (
                    <a key={item.id} href={`?view=creier&id=${item.id}`} className="min-h-11 text-sm text-accent">
                      {item.title}
                    </a>
                  ))}
                </div>
              </Panel>
            </div>
          )}
          <Panel>
            <p className="mb-2 text-sm font-medium text-fg">Audit</p>
            <div className="flex flex-col gap-2 text-sm text-muted">
              {audit.map((row) => (
                <p key={row.claim}>
                  <span className="text-fg">{row.claim}</span> — {row.verdict}
                </p>
              ))}
            </div>
          </Panel>
          <Panel>
            <p className="mb-2 text-sm font-medium text-fg">Trasee</p>
            <div className="flex flex-col gap-1">
              {trails.map((trail) => (
                <Jump
                  key={trail.id}
                  query={{ view: "trasee", id: trail.id }}
                  label={trail.title}
                  className="text-sm text-accent"
                />
              ))}
            </div>
          </Panel>
        </div>
      </details>
    </div>
  );
}