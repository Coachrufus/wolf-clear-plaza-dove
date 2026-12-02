import { useEffect, useRef, useState } from "react";
import { DAY_LABEL } from "@/lib/fit-week";
import type { Prefs } from "@/lib/prefs";
import { coachSummary, type CoachAthlete } from "@/lib/sync";

const KEY = "nvhs-addie-coach-v1";
const NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function CoachView() {
  const [coachKey, setCoachKey] = useState("");
  const [saved, setSaved] = useState(false);
  const [athletes, setAthletes] = useState<CoachAthlete[] | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const startY = useRef(0);

  useEffect(() => {
    const stored = localStorage.getItem(KEY) ?? "";
    setCoachKey(stored);
    setSaved(Boolean(stored));
    if (stored) void load(stored);
  }, []);

  async function load(key: string) {
    setLoading(true);
    setError("");
    try {
      const rows = await coachSummary(key);
      localStorage.setItem(KEY, key);
      setSaved(true);
      setAthletes(rows);
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      if (message.includes("bad_coach_key")) {
        localStorage.removeItem(KEY);
        setSaved(false);
        setCoachKey("");
        setAthletes(null);
        setError("Wrong key");
      } else {
        setError("Could not load.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      className="mx-auto min-h-dvh max-w-md bg-paper pb-10 text-ink"
      onTouchStart={(event) => {
        startY.current = event.touches[0]?.clientY ?? 0;
      }}
      onTouchEnd={(event) => {
        const end = event.changedTouches[0]?.clientY ?? 0;
        if (saved && end - startY.current > 70 && window.scrollY < 8) void load(localStorage.getItem(KEY) ?? "");
      }}
    >
      <header className="bg-navy px-5 pb-5 text-card pt-[calc(env(safe-area-inset-top)+1.5rem)]">
        <p className="font-display text-sm tracking-[0.18em] text-mist">NORTH VERMILION PATRIOTS</p>
        <div className="flex items-center justify-between">
          <h1 className="font-display text-4xl font-bold">Coach</h1>
          {saved && (
            <button type="button" className="h-11 px-2 font-bold" onClick={() => void load(localStorage.getItem(KEY) ?? coachKey)}>
              Refresh
            </button>
          )}
        </div>
      </header>
      {!saved ? (
        <section className="space-y-3 px-4 py-4">
          <label className="block text-sm font-semibold" htmlFor="coach-key">
            Coach key
          </label>
          <input
            id="coach-key"
            value={coachKey}
            onChange={(event) => setCoachKey(event.target.value)}
            autoComplete="off"
            className="h-12 w-full rounded-lg border border-line bg-card px-3"
          />
          <button
            type="button"
            disabled={!coachKey.trim() || loading}
            className="h-12 w-full bg-navy font-bold text-card disabled:opacity-40"
            onClick={() => void load(coachKey.trim())}
          >
            Open
          </button>
          {error && <p className="text-sm font-semibold text-red">{error}</p>}
        </section>
      ) : (
        <section className="space-y-3 px-4 py-4">
          {loading && athletes == null && <p className="text-sm text-silver">Loading.</p>}
          {error && <p className="text-sm font-semibold text-red">{error}</p>}
          {athletes?.length === 0 && <p className="text-sm">No athletes yet.</p>}
          {athletes?.map((athlete) => (
            <AthleteCard key={athlete.code || athlete.name} athlete={athlete} />
          ))}
        </section>
      )}
    </main>
  );
}

function AthleteCard({ athlete }: { athlete: CoachAthlete }) {
  const weeks = (athlete.weeks ?? []).slice(-8);
  const max = Math.max(1, ...weeks.map((week) => Math.max(week.planned || 0, week.done || 0)));
  const logs = [...(athlete.recent ?? [])].sort((a, b) => (a.iso < b.iso ? 1 : -1)).slice(0, 14);
  const days = (athlete.this_week?.available ?? []).map((day) => NAMES[day] ?? String(day)).join(", ");

  return (
    <article className="space-y-3 rounded-2xl border border-line bg-card p-4">
      <div>
        <h2 className="font-display text-3xl font-bold">{athlete.name}</h2>
        <p className="text-sm text-silver">Last synced {formatCentral(athlete.last_sync)}</p>
      </div>
      <p className="text-sm font-semibold">
        {athlete.clean_streak ?? 0} clean in a row · {athlete.clean ?? 0} clean · {athlete.drop ?? 0} drop-back
        {(athlete.drop ?? 0) === 1 ? "" : "s"} · {athlete.open_mornings ?? 0} mornings not logged
      </p>
      <div>
        <h3 className="font-display text-xl font-bold">This week</h3>
        <p className="text-sm">{days || "No days chosen."}</p>
        {(athlete.this_week?.changes ?? []).map((line) => (
          <p key={line} className="text-sm text-silver">
            {line}
          </p>
        ))}
      </div>
      <div>
        <h3 className="font-display text-xl font-bold">Eight weeks</h3>
        {weeks.length === 0 ? (
          <p className="text-sm text-silver">No weeks yet.</p>
        ) : (
          <svg viewBox={`0 0 ${weeks.length * 20} 72`} className="mt-2 h-20 w-full" role="img" aria-label="Done versus planned">
            {weeks.map((week, index) => {
              const planned = ((week.planned || 0) / max) * 56;
              const done = ((week.done || 0) / max) * 56;
              return (
                <g key={week.week_start || index}>
                  <rect x={index * 20 + 2} y={60 - planned} width="14" height={planned} fill="#8b949c" />
                  <rect x={index * 20 + 4} y={60 - done} width="10" height={done} fill="#002244" />
                </g>
              );
            })}
          </svg>
        )}
        <p className="text-xs text-silver">Navy is done. Silver is planned.</p>
      </div>
      <div>
        <h3 className="font-display text-xl font-bold">Last 14 logs</h3>
        {logs.length === 0 && <p className="text-sm text-silver">None yet.</p>}
        {logs.map((log) => (
          <p key={log.iso} className="mt-1 flex items-center justify-between gap-2 text-sm">
            <span>
              {log.iso.slice(5)} · during {log.painDuring ?? "—"} · morning {log.painMorning ?? "—"}
            </span>
            {log.drop && <span className="rounded-full bg-red-soft px-2 py-1 text-xs font-bold text-red">Drop-back</span>}
          </p>
        ))}
      </div>
      <p className="text-sm text-silver">{prefsSummary(athlete.prefs)}</p>
    </article>
  );
}

function prefsSummary(prefs: Prefs | undefined) {
  if (!prefs) return "No preferences yet.";
  const usual = prefs.usual?.length ? prefs.usual.map((day) => NAMES[day] ?? DAY_LABEL[day]).join(" ") : "Plan days";
  const activities = (prefs.activities ?? [])
    .map((item) => `${item.name}, ${item.days.map((day) => NAMES[day] ?? "").join(" ")}, ${item.effort}`)
    .join(". ");
  return `Usual: ${usual}.${activities ? ` ${activities}.` : ""}`;
}

function formatCentral(value: string | number | undefined) {
  if (value == null || value === "") return "not yet";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "not yet";
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}
