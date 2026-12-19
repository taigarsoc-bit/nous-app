import { brainContext, consult, cutNote, deepenReady, endsClean, isHoldAsk, looksCut, markSpeech, replyTo, scoreSpeech, splitJob, talk, type Finding, type LineKind, type SpeechScore } from "@/lib/nous/agent";
import { deepenReading } from "@/lib/nous/deepen";
import { audit, entriesByNode, nodes, trails } from "@/lib/nous/catalog";
import type { NodeId } from "@/lib/nous/types";
import { Connectome } from "@/components/nous/connectome";
import { Kicker, Panel } from "@/components/nous/ui";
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
    const userLine = task || "Citește textul din căsuță.";
    const last = [...logRef.current].reverse().find((item) => item.role === "user");
    if (last?.text === userLine) return;

    let found: Finding[] = [];
    let local: string;
    if (!speech && !task) {
      local = "Lipește textul în căsuța de sus. Întrebarea stă dedesubt.";
    } else if (isHoldAsk(speech) || isHoldAsk(task)) {
      local = replyTo("", speech, task || speech, []);
    } else if (speech && looksCut(speech)) {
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
  const [board, setBoard] = useState<SpeechScore | null>(null);
  const [gap, setGap] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const text = draft.trim();
    if (text.length < 80 || isHoldAsk(text)) {
      setBoard(null);
      setGap("");
      return;
    }
    if (looksCut(text)) {
      setBoard(null);
      setGap(cutNote(text));
      return;
    }
    setGap("");
    const handle = window.setTimeout(() => {
      const reading = consult("", text);
      const found = reading.kind === "answer" || reading.kind === "guard" ? reading.findings : [];
      setBoard(scoreSpeech(text, found, ask.trim()));
    }, 420);
    return () => window.clearTimeout(handle);
  }, [draft, ask]);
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

      {gap && <p className="text-sm text-signal">{gap}</p>}
      {board && (
        <Panel>
          <div className="flex items-end justify-between gap-4">
            <p className="font-display text-5xl tabular-nums text-fg">
              {board.score}
              <span className="text-2xl text-muted">/10</span>
            </p>
            <p className="text-right text-sm text-muted">
              {board.where}
              <br />
              {board.words} de cuvinte · {board.seconds}s
            </p>
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {board.bars.map((bar) => (
              <div key={bar.label} className="flex items-center gap-3">
                <span className="w-24 shrink-0 text-sm text-fg">{bar.label}</span>
                <span className="flex flex-1 gap-1">
                  {[0, 1].map((step) => (
                    <span key={step} className={`h-2 flex-1 rounded-xs ${step < bar.value ? "bg-accent" : "bg-elevated"}`} />
                  ))}
                </span>
                <span className="w-8 text-right font-mono text-xs text-subtle tabular-nums">{bar.value}/2</span>
              </div>
            ))}
          </div>
          <details className="mt-4">
            <summary className="min-h-11 cursor-pointer text-sm text-muted">De ce nota asta</summary>
            <div className="mt-2 flex flex-col gap-2">
              {board.bars.map((bar) => (
                <p key={bar.label} className="nous-read text-sm text-muted">
                  {bar.line}
                </p>
              ))}
            </div>
          </details>
          {board.spoken && (
            <div className="mt-4 border-t border-line pt-4">
              <div className="flex items-center justify-between gap-3">
                <Kicker>De spus</Kicker>
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard.writeText(board.spoken).then(
                      () => {
                        setCopied(true);
                        window.setTimeout(() => setCopied(false), 1400);
                      },
                      () => undefined,
                    );
                  }}
                  className="min-h-11 px-2 text-sm text-accent"
                >
                  {copied ? "Copiat" : "Copiază"}
                </button>
              </div>
              <div className="mt-2 flex flex-col gap-2">
                {board.spoken.split(/(?<=[.!?])\s+/).map((line, index) => (
                  <p key={`${index}-${line.slice(0, 24)}`} className="nous-read text-base text-fg">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          )}
        </Panel>
      )}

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
            {looksCut(draft) ? ". Pare tăiat." : ""}
          </p>
        )}
        {marks.length > 0 && !board && (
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
                <a key={row.claim} href={`?view=creier&id=${row.id}`} className="min-h-11">
                  <span className="text-fg">{row.claim}</span> — {row.verdict}
                </a>
              ))}
            </div>
          </Panel>
          <Panel>
            <p className="mb-2 text-sm font-medium text-fg">Trasee</p>
            <div className="flex flex-col gap-2">
              {trails.map((trail) => (
                <a key={trail.id} href={`?view=creier&trail=${trail.id}`} className="min-h-11 text-sm text-accent">
                  <span className="block text-fg">{trail.title}</span>
                  <span className="text-muted">{trail.blurb}</span>
                </a>
              ))}
            </div>
          </Panel>
        </div>
      </details>
    </div>
  );
}
