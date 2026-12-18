import { brainContext, consult, cutNote, deepenReady, endsClean, markSpeech, replyTo, splitJob, talk, type Finding, type LineKind } from "@/lib/nous/agent";
import { deepenReading } from "@/lib/nous/deepen";
import { audit, entriesByNode, nodes, trails } from "@/lib/nous/catalog";
import type { NodeId } from "@/lib/nous/types";
import { Connectome } from "@/components/nous/connectome";
import { Jump, Kicker, Panel } from "@/components/nous/ui";
import { useEffect, useRef, useState, useMemo } from "react";

type Turn = { role: "user" | "agent"; text: string };

const LOG_KEY = "nous-chat-v2";
const TEXT_KEY = "nous-draft-v2";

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

function separate(draft: string, ask: string) {
  const pasted = draft.trim();
  const asked = ask.trim();
  const job = splitJob(pasted);
  if (asked) return { task: asked, speech: (job.draft || pasted).trim() };
  if (job.draft) return { task: job.task, speech: job.draft.trim() };
  return { task: "", speech: pasted };
}

export function Creier({ nodeId }: { initialQ?: string; initialText?: string; initialMessage?: string; nodeId?: string }) {
  const node: NodeId | undefined = nodes.some((item) => item.id === nodeId) ? (nodeId as NodeId) : undefined;
  const nodeMeta = nodes.find((item) => item.id === node);
  const cluster = node ? entriesByNode(node) : [];
  const clusterRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<Turn[]>([]);

  const [log, setLog] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [ask, setAsk] = useState("");
  const [working, setWorking] = useState("");
  const [deepening, setDeepening] = useState(false);

  useEffect(() => {
    const savedLog = loadLog();
    logRef.current = savedLog;
    setLog(savedLog);
    const saved = loadText();
    setDraft(saved);
    if (saved && endsClean(saved)) setWorking(saved);
  }, []);

  useEffect(() => {
    if (node) clusterRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [node]);

  function send() {
    const { task, speech } = separate(draft, ask);
    if (!speech && !task) return;
    const userLine = task ? `${task}\n\n${speech}` : speech;
    const last = [...logRef.current].reverse().find((item) => item.role === "user");
    if (last?.text === userLine) return;

    let found: Finding[] = [];
    let local: string;
    if (!speech) {
      local = "Lipește textul în căsuța de sus. Întrebarea stă dedesubt.";
    } else if (speech.length > 80 && !endsClean(speech)) {
      local = cutNote(speech);
    } else if (task) {
      const reading = consult("", speech);
      found = reading.kind === "answer" || reading.kind === "guard" ? reading.findings : [];
      local = reading.kind === "guard" ? reading.text : replyTo("", speech, task, found);
    } else {
      const reading = consult("", speech);
      found = reading.kind === "answer" || reading.kind === "guard" ? reading.findings : [];
      local =
        reading.kind === "guard"
          ? reading.text
          : reading.kind === "answer"
            ? talk(found, "")
            : reading.kind === "outside"
              ? reading.text
              : "Lipește textul.";
    }

    if (speech && endsClean(speech)) setWorking(speech);
    const nextLog = [...logRef.current, { role: "user" as const, text: userLine }, { role: "agent" as const, text: local }].slice(-40);
    logRef.current = nextLog;
    setLog(nextLog);
    saveLog(nextLog);

    if (!deepenReady(task, local) || !speech) return;
    setDeepening(true);
    void deepenReading({ data: { question: task.slice(0, 800), context: brainContext(speech, found, local) } })
      .then((result) => {
        if (!result.ok) return;
        const extra = result.text.trim();
        if (!extra || /^nimic nou\.?$/i.test(extra)) return;
        const copy = [...logRef.current];
        const idx = copy.length - 1;
        const user = [...copy].reverse().find((item) => item.role === "user");
        if (user?.text !== userLine || copy[idx]?.role !== "agent" || !copy[idx].text.startsWith(local.slice(0, 40))) return;
        copy[idx] = { role: "agent", text: `${local}\n\n${extra}` };
        logRef.current = copy;
        saveLog(copy);
        setLog(copy);
      })
      .catch(() => undefined)
      .finally(() => setDeepening(false));
  }

  const live = useMemo(
    () => (working.trim().length >= 3 && endsClean(working) ? consult("", working) : { kind: "idle" as const }),
    [working],
  );
  const liveFindings = live.kind === "answer" || live.kind === "guard" ? live.findings : [];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [log]);

  const words = draft.trim().split(/\s+/).filter(Boolean).length;
  const tail = draft.trim().slice(-80);
  const marks = useMemo(() => (draft.trim().length > 40 ? markSpeech(draft) : []), [draft]);
  const kindLabel: Record<LineKind, string> = { fapt: "Fapt", cerere: "Cerere", presiune: "Presiune", spus: "Spus" };
  const bubbles: Turn[] =
    log.length > 0
      ? log
      : [
          {
            role: "agent",
            text: "Textul stă în căsuța de sus, întrebarea dedesubt. Poți lipi tot, cu 10% și cu ultima frază, și apoi cere nota.",
          },
        ];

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

      <div className="sticky bottom-20 z-20 flex flex-col gap-2 bg-bg pb-2 md:bottom-0">
        <label className="flex flex-col gap-1">
          <span className="text-sm text-muted">Textul</span>
          <textarea
            value={draft}
            rows={8}
            onChange={(event) => {
              const value = event.target.value;
              setDraft(value);
              saveText(value);
            }}
            placeholder="Lipește tot textul aici, până la ultima frază."
            className="min-h-40 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-base text-fg outline-none placeholder:text-subtle"
          />
        </label>
        {draft.trim() && (
          <p className="text-sm text-subtle">
            {words} de cuvinte. Se termină cu: „{tail}”
            {endsClean(draft) ? "" : ". Nu are punct la final."}
          </p>
        )}
        {marks.length > 0 && (
          <div className="flex max-h-48 flex-col gap-1 overflow-y-auto">
            {marks.map((item, index) => (
              <p key={`${item.kind}-${index}`} className="text-sm text-muted">
                <span className={item.kind === "presiune" ? "text-signal" : item.kind === "cerere" ? "text-accent" : "text-ok"}>
                  {kindLabel[item.kind]}
                </span>
                {" · "}
                {item.text}
              </p>
            ))}
          </div>
        )}
        <label className="flex flex-col gap-1">
          <span className="text-sm text-muted">Ce vrei de la text</span>
          <input
            value={ask}
            onChange={(event) => setAsk(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                send();
              }
            }}
            placeholder="De la 1 la 10, pentru un video pe Facebook"
            className="min-h-12 w-full rounded-2xl border border-line bg-surface px-4 text-base text-fg outline-none placeholder:text-subtle"
          />
        </label>
        <div className="flex gap-2">
          <button type="button" onClick={send} className="min-h-12 flex-1 rounded-sm bg-accent text-base font-medium text-accent-fg">
            Citește
          </button>
          <button
            type="button"
            onClick={() => {
              logRef.current = [];
              setLog([]);
              setDraft("");
              setAsk("");
              setWorking("");
              saveLog([]);
              saveText("");
            }}
            className="min-h-12 rounded-sm border border-line px-4 text-sm text-muted"
          >
            Șterge
          </button>
        </div>
      </div>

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
                <Jump key={trail.id} query={{ view: "trasee", id: trail.id }} label={trail.title} className="text-sm text-accent" />
              ))}
            </div>
          </Panel>
        </div>
      </details>
    </div>
  );
}
