import { brainContext, consult, replyTo, splitJob, talk } from "@/lib/nous/agent";
import { deepenReading } from "@/lib/nous/deepen";
import { audit, entriesByNode, nodes, trails } from "@/lib/nous/catalog";
import type { NodeId } from "@/lib/nous/types";
import { Connectome } from "@/components/nous/connectome";
import { Jump, Kicker, Panel } from "@/components/nous/ui";
import { useEffect, useRef, useState, useMemo, type FormEvent } from "react";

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
  const node: NodeId | undefined = nodes.some((item) => item.id === nodeId)
    ? (nodeId as NodeId)
    : undefined;
  const nodeMeta = nodes.find((item) => item.id === node);
  const cluster = node ? entriesByNode(node) : [];
  const clusterRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLTextAreaElement>(null);
  const textRef = useRef("");
  const logRef = useRef<Turn[]>([]);
  const booted = useRef(false);

  const [log, setLog] = useState<Turn[]>([]);
  const [working, setWorking] = useState("");
  const [deepening, setDeepening] = useState(false);
  const deepenedFor = useRef("");

  function run(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const last = [...logRef.current].reverse().find((item) => item.role === "user");
    if (last?.text === trimmed) return;

    const job = splitJob(trimmed);
    const task = job.draft ? job.task : trimmed.length >= 180 ? "" : trimmed;
    const next = job.draft || (trimmed.length >= 180 ? trimmed : textRef.current);
    const reading = next.trim().length >= 3 ? consult("", next) : { kind: "idle" as const };
    const found = reading.kind === "answer" || reading.kind === "guard" ? reading.findings : [];
    const local = task
      ? replyTo("", next, task, found)
      : reading.kind === "guard"
        ? reading.text
        : reading.kind === "answer"
          ? talk(found, "")
          : reading.kind === "outside"
            ? reading.text
            : "Lipește textul întreg, apoi spune ce vrei de la el.";

    textRef.current = next;
    setWorking(next);
    if (next) saveText(next);
    const nextLog = [...logRef.current, { role: "user" as const, text: trimmed }, { role: "agent" as const, text: local }].slice(-40);
    logRef.current = nextLog;
    setLog(nextLog);
    saveLog(nextLog);

    if (reading.kind === "guard" || local.startsWith("Nu îți scriu")) return;
    const question = task || "Ce pârghii sunt în text și ce limită au?";
    if (question.length < 8) return;
    deepenedFor.current = trimmed;
    setDeepening(true);
    void deepenReading({ data: { question: question.slice(0, 800), context: brainContext(next, found, local) } })
      .then((result) => {
        if (!result.ok) return;
        const extra = result.text.trim();
        if (!extra || /^nimic nou\.?$/i.test(extra)) return;
        const copy = [...logRef.current];
        const idx = copy.length - 1;
        const user = [...copy].reverse().find((item) => item.role === "user");
        if (user?.text !== trimmed || copy[idx]?.role !== "agent" || !copy[idx].text.startsWith(local.slice(0, 48))) return;
        copy[idx] = { role: "agent", text: `${local}\n\n${extra}` };
        logRef.current = copy;
        saveLog(copy);
        setLog(copy);
      })
      .catch(() => undefined)
      .finally(() => setDeepening(false));
  }

  useEffect(() => {
    if (booted.current) return;
    booted.current = true;
    const savedLog = loadLog();
    logRef.current = savedLog;
    setLog(savedLog);
    textRef.current = initialText || loadText();
    setWorking(textRef.current);
    const message = initialMessage?.trim() ?? "";
    if (message) run(message);
    if (typeof window !== "undefined" && (window.location.search.includes("m=") || window.location.search.includes("t="))) {
      const url = new URL(window.location.href);
      url.searchParams.delete("m");
      url.searchParams.delete("t");
      window.history.replaceState({}, "", url.toString());
    }
  }, [initialMessage, initialText]);

  useEffect(() => {
    if (node) clusterRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [node]);

  const live = useMemo(
    () => (working.trim().length >= 3 ? consult("", working) : { kind: "idle" as const }),
    [working],
  );
  const liveFindings = live.kind === "answer" || live.kind === "guard" ? live.findings : [];
  const words = working.split(/\s+/).filter(Boolean).length;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [log]);

  const bubbles: Turn[] =
    log.length > 0
      ? log
      : [{ role: "agent", text: "Lipește textul întreg și, deasupra, ce vrei de la el. Notă de la 1 la 10, pentru un video, sau scoate pârghiile. Îl țin pe tot." }];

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
        {words > 0 && <p className="text-sm text-subtle">{words} de cuvinte în textul de lucru. Nu se taie.</p>}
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

      <form
        className="sticky bottom-20 z-20 flex flex-col gap-2 bg-bg pb-2 md:bottom-0"
        onSubmit={(event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
          const raw = boxRef.current?.value ?? "";
          if (!raw.trim()) return;
          run(raw);
          if (boxRef.current) boxRef.current.value = "";
        }}
      >
        <textarea
          ref={boxRef}
          rows={6}
          placeholder="Lipește textul întreg. Deasupra: notă de la 1 la 10, pentru un video."
          className="min-h-32 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-base text-fg outline-none placeholder:text-subtle"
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
              logRef.current = [];
              textRef.current = "";
              setLog([]);
              setWorking("");
              saveLog([]);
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