import { answerContext, consult, countRo, endsClean, isQuestion, looksCut, markSpeech, readTurn, scoreSpeech, splitJob, type Finding, type LineKind, type SpeechScore } from "@/lib/nous/agent";
import { answerNous } from "@/lib/nous/deepen";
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

export function Creier({ nodeId }: { initialQ?: string; initialText?: string; initialMessage?: string; nodeId?: string }) {
  const missingNode = Boolean(nodeId) && !nodes.some((item) => item.id === nodeId);
  const node: NodeId | undefined = nodes.some((item) => item.id === nodeId) ? (nodeId as NodeId) : undefined;
  const nodeMeta = nodes.find((item) => item.id === node);
  const cluster = node ? entriesByNode(node) : [];
  const clusterRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<Turn[]>([]);

  const [log, setLog] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [working, setWorking] = useState("");
  const [deepening, setDeepening] = useState(false);
  const [caught, setCaught] = useState<Finding[]>([]);
  const [nodesOpen, setNodesOpen] = useState(true);

  useEffect(() => {
    const savedLog = loadLog();
    logRef.current = savedLog;
    setLog(savedLog);
    const saved = loadText();
    setDraft(saved);
    if (saved && endsClean(saved) && !isQuestion(saved)) setWorking(saved);
  }, []);

  useEffect(() => {
    if (node) setNodesOpen(true);
    else setNodesOpen(log.length === 0);
  }, [node, log.length]);

  useEffect(() => {
    const pane = paneRef.current;
    const target = clusterRef.current;
    if (!node || !nodesOpen || !pane || !target) return;
    const paneBox = pane.getBoundingClientRect();
    const targetBox = target.getBoundingClientRect();
    pane.scrollTo({ top: pane.scrollTop + (targetBox.top - paneBox.top), behavior: "smooth" });
  }, [node, nodesOpen, log]);

  function send() {
    const raw = draft.trim();
    if (!raw) return;
    const last = [...logRef.current].reverse().find((item) => item.role === "user");
    if (last?.text === raw) {
      setGap("Același mesaj e deja trimis.");
      return;
    }

    const turn = readTurn(raw, working);
    const found = turn.findings;
    const local = turn.reply;
    setCaught(found);
    if (turn.speech && !looksCut(turn.speech)) setWorking(turn.speech);
    setDraft("");
    saveText("");
    const nextLog = [...logRef.current, { role: "user" as const, text: raw }, { role: "agent" as const, text: local }].slice(-40);
    logRef.current = nextLog;
    setLog(nextLog);
    saveLog(nextLog);

    const history = logRef.current
      .slice(0, -2)
      .slice(-6)
      .map((item) => `${item.role === "user" ? "Om" : "NOUS"}: ${item.text}`)
      .join("\n")
      .slice(0, 2500);
    setDeepening(true);
    void answerNous({
      data: {
        question: raw.slice(0, 4000),
        context: answerContext(raw, local, found),
        history,
      },
    })
      .then((result) => {
        if (!result.ok) return;
        const extra = result.text.trim();
        if (!extra || /^nimic nou\.?$/i.test(extra)) return;
        const copy = [...logRef.current];
        const idx = copy.length - 1;
        const user = [...copy].reverse().find((item) => item.role === "user");
        if (user?.text !== raw || copy[idx]?.role !== "agent") return;
        copy[idx] = { role: "agent", text: extra };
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
    if (node) return;
    const pane = paneRef.current;
    const target = bottomRef.current;
    if (!pane || !target) return;
    const paneBox = pane.getBoundingClientRect();
    const targetBox = target.getBoundingClientRect();
    const hiddenBelow = targetBox.bottom - paneBox.bottom;
    const hiddenAbove = paneBox.top - targetBox.top;
    if (hiddenBelow > 0) {
      pane.scrollTo({ top: pane.scrollTop + hiddenBelow + 8, behavior: "smooth" });
    } else if (hiddenAbove > 0) {
      pane.scrollTo({ top: Math.max(0, pane.scrollTop - hiddenAbove), behavior: "smooth" });
    }
  }, [log, node, caught]);

  const words = draft.trim().split(/\s+/).filter(Boolean).length;
  const tail = draft.trim().slice(-80);
  const marks = useMemo(() => (draft.trim().length > 40 ? markSpeech(draft) : []), [draft]);
  const kindLabel: Record<LineKind, string> = { fapt: "Fapt", cerere: "Cerere", presiune: "Presiune", spus: "Spus" };
  const [board, setBoard] = useState<SpeechScore | null>(null);
  const [gap, setGap] = useState("");
  const [copied, setCopied] = useState(false);
  const [wipe, setWipe] = useState(false);

  useEffect(() => {
    const text = draft.trim();
    const job = splitJob(text);
    const questionOnly = !job.draft && isQuestion(text) && text.length < 500;
    const speech = job.draft || (questionOnly ? "" : text);
    if (!speech || speech.length < 80) {
      setBoard(null);
      setGap("");
      return;
    }
    if (looksCut(speech)) {
      setBoard(null);
      setGap("");
      return;
    }
    setGap("");
    const handle = window.setTimeout(() => {
      const reading = consult("", speech);
      const found = reading.kind === "answer" || reading.kind === "guard" ? reading.findings : [];
      setBoard(scoreSpeech(speech, found, job.task || text));
    }, 420);
    return () => window.clearTimeout(handle);
  }, [draft]);
  const bubbles: Turn[] =
    log.length > 0
      ? log
      : [
          {
            role: "agent",
            text: "Scrie într-o singură căsuță: o întrebare, un text, sau amândouă. Eu îmi dau seama ce vrei.",
          },
        ];

  return (
    <div className="mx-auto flex h-full min-h-0 w-full max-w-3xl flex-1 flex-col">
      <header className="flex shrink-0 flex-col gap-1 pb-3">
        <Kicker>Chat</Kicker>
        <h1 className="font-display text-2xl text-fg">NOUS</h1>
      </header>

      <div ref={paneRef} className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain pb-3">
      {missingNode && <p className="text-sm text-muted">Nodul nu există.</p>}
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
              {countRo(board.words, "cuvânt", "cuvinte")} · {board.seconds}s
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
                      () => setGap("Nu s-a putut copia."),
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
            ref={index === bubbles.length - 1 && caught.length === 0 && liveFindings.length === 0 ? bottomRef : undefined}
            className={`max-w-[88%] rounded-2xl px-4 py-3 ${
              turn.role === "user" ? "ml-auto bg-accent text-accent-fg" : "mr-auto bg-surface text-fg"
            }`}
          >
            <p className="whitespace-pre-wrap text-base leading-relaxed">{turn.text}</p>
          </div>
        ))}
        {deepening && <p className="text-sm text-subtle">Gândesc.</p>}
        {(caught.length > 0 || liveFindings.length > 0) && (
          <div ref={bottomRef} className="flex flex-col gap-1">
            <p className="text-sm text-subtle">Fișele din răspuns</p>
            {(caught.length > 0 ? caught : liveFindings).map((item) => (
              <a key={item.entry.id} href={`?view=creier&id=${item.entry.id}`} className="min-h-11 text-sm text-accent">
                {item.agent === item.entry.title ? item.entry.title : `${item.agent} · ${item.entry.title}`}
              </a>
            ))}
            {caught.length === 2 && (
              <a
                href={`?view=atlas&c=${caught[0]!.entry.id},${caught[1]!.entry.id}`}
                className="min-h-11 text-sm text-accent"
              >
                Pune-le una lângă alta
              </a>
            )}
          </div>
        )}
      </div>

      <details
        open={nodesOpen}
        onToggle={(event) => setNodesOpen(event.currentTarget.open)}
      >
        <summary className="min-h-11 cursor-pointer text-sm text-muted">Noduri, audit și trasee</summary>
        <div className="mt-3 flex flex-col gap-4">
          <Connectome active={node} />
          {node && cluster.length > 0 && (
            <div ref={clusterRef}>
              <Panel>
                <p className="mb-2 text-sm font-medium text-fg">{nodeMeta?.label ?? node}</p>
                <div className="flex flex-col gap-1">
                  {cluster.map((item) => (
                    <a key={item.id} href={`?view=creier&nod=${node}&id=${item.id}`} className="min-h-11 text-sm text-accent">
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

      <div className="flex shrink-0 flex-col gap-2 border-t border-line bg-bg pt-3 pb-1">
        <label className="flex flex-col gap-1">
          <span className="text-sm text-muted">Scrie aici</span>
          <textarea
            value={draft}
            rows={4}
            onChange={(event) => {
              const value = event.target.value;
              setDraft(value);
              saveText(value);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                event.preventDefault();
                send();
              }
            }}
            placeholder="O întrebare, un text, sau amândouă."
            className="min-h-28 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-base text-fg outline-none placeholder:text-subtle md:min-h-40"
          />
        </label>
        {draft.trim() && (
          <p className="text-sm text-subtle">
            {countRo(words, "cuvânt", "cuvinte")}. Se termină cu: „{tail}”
            {looksCut(draft) ? ". Pare tăiat." : ""}
          </p>
        )}
        {marks.length > 0 && !board && !(isQuestion(draft) && draft.trim().length < 500) && (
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
        <div className="flex gap-2">
          <button type="button" onClick={send} className="min-h-12 flex-1 rounded-sm bg-accent text-base font-medium text-accent-fg">
            Trimite
          </button>
          {wipe ? (
            <>
              <button
                type="button"
                onClick={() => {
                  logRef.current = [];
                  setLog([]);
                  setDraft("");
                  setWorking("");
                  setCaught([]);
                  setBoard(null);
                  setGap("");
                  setWipe(false);
                  saveLog([]);
                  saveText("");
                }}
                className="min-h-12 rounded-sm border border-line px-4 text-sm text-muted"
              >
                Da, șterge
              </button>
              <button
                type="button"
                onClick={() => setWipe(false)}
                className="min-h-12 rounded-sm border border-line px-4 text-sm text-muted"
              >
                Păstrează
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setWipe(true)}
              className="min-h-12 rounded-sm border border-line px-4 text-sm text-muted"
            >
              Șterge
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
