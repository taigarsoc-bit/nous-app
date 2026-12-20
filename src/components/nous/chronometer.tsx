import { useEffect, useState } from "react";

const KEY = "nous-cronometru";

type Saved = {
  running: boolean;
  startedAt: number;
  elapsed: number;
  laps: number[];
};

function readSaved(): Saved {
  const empty = { running: false, startedAt: 0, elapsed: 0, laps: [] };
  if (typeof window === "undefined") return empty;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<Saved>;
    return {
      running: Boolean(parsed.running),
      startedAt: typeof parsed.startedAt === "number" ? parsed.startedAt : 0,
      elapsed: typeof parsed.elapsed === "number" ? parsed.elapsed : 0,
      laps: Array.isArray(parsed.laps) ? parsed.laps.filter((item) => typeof item === "number").slice(-8) : [],
    };
  } catch {
    return empty;
  }
}

function writeSaved(value: Saved) {
  try {
    localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* ignore quota */
  }
}

export const CLOCK_EVENT = "nous-cronometru";

export function startStudyClock() {
  const saved = readSaved();
  if (!saved.running) {
    writeSaved({ ...saved, running: true, startedAt: Date.now() });
  }
  window.dispatchEvent(new Event(CLOCK_EVENT));
}

function format(ms: number) {
  const total = Math.max(0, Math.floor(ms / 100));
  const tenths = total % 10;
  const seconds = Math.floor(total / 10) % 60;
  const minutes = Math.floor(total / 600) % 60;
  const hours = Math.floor(total / 36000);
  const clock = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${tenths}`;
  return hours > 0 ? `${hours}:${clock}` : clock;
}

export function Chronometer() {
  const [saved, setSaved] = useState<Saved>({ running: false, startedAt: 0, elapsed: 0, laps: [] });
  const [now, setNow] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const initial = readSaved();
    setSaved(initial);
    setNow(Date.now());
    if (initial.running || initial.elapsed > 0) setOpen(true);
    const sync = () => {
      const next = readSaved();
      setSaved(next);
      setNow(Date.now());
      if (next.running || next.elapsed > 0) setOpen(true);
    };
    window.addEventListener(CLOCK_EVENT, sync);
    return () => window.removeEventListener(CLOCK_EVENT, sync);
  }, []);

  useEffect(() => {
    if (!saved.running) return;
    const id = window.setInterval(() => setNow(Date.now()), 100);
    return () => window.clearInterval(id);
  }, [saved.running]);

  const elapsed = saved.running ? saved.elapsed + Math.max(0, now - saved.startedAt) : saved.elapsed;
  const hour = 60 * 60 * 1000;
  const hourLeft = Math.max(0, hour - elapsed);

  function commit(next: Saved) {
    setSaved(next);
    writeSaved(next);
  }

  function toggle() {
    const stamp = Date.now();
    setNow(stamp);
    if (saved.running) {
      commit({ ...saved, running: false, elapsed: saved.elapsed + Math.max(0, stamp - saved.startedAt), startedAt: 0 });
    } else {
      commit({ ...saved, running: true, startedAt: stamp });
    }
    setOpen(true);
  }

  function lap() {
    if (!saved.running && elapsed === 0) return;
    commit({ ...saved, laps: [...saved.laps, elapsed].slice(-8) });
    setOpen(true);
  }

  function reset() {
    commit({ running: false, startedAt: 0, elapsed: 0, laps: [] });
  }

  return (
    <div className="mb-3 rounded-xl border border-line bg-surface px-3 py-2">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="min-h-11 px-1 text-sm text-muted"
          aria-expanded={open}
        >
          Cronometru
        </button>
        <p className="font-mono text-lg tabular-nums text-fg" aria-live="polite">
          {format(elapsed)}
        </p>
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggle} className="min-h-11 rounded-sm bg-accent px-3 text-sm text-accent-fg">
            {saved.running ? "Pauză" : "Pornește"}
          </button>
          <button type="button" onClick={lap} className="min-h-11 rounded-sm border border-line px-2 text-sm text-fg sm:px-3">
            Tur
          </button>
          <button type="button" onClick={reset} className="min-h-11 rounded-sm border border-line px-2 text-sm text-muted sm:px-3">
            Zero
          </button>
        </div>
      </div>
      {elapsed > 0 && (
        <p className="mt-1 font-mono text-xs tabular-nums text-muted">
          {hourLeft > 0 ? `Până la o oră: ${format(hourLeft)}` : "Ora de studiu s-a încheiat."}
        </p>
      )}
      {open && saved.laps.length > 0 && (
        <ol className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs tabular-nums text-muted">
          {saved.laps.map((item, index) => (
            <li key={`${item}-${index}`}>
              {index + 1}. {format(item)}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
