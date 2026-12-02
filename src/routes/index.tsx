import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type Ref } from "react";
import { CalendarDays, Dumbbell, Flag, House, Settings } from "lucide-react";
import { CoachView } from "@/components/coach-view";
import { PlanMyWeek } from "@/components/plan-week";
import { PrefsSheet } from "@/components/prefs-sheet";
import { PLAN, addDays, formatLong, mondayOf, todayChicago, weekOf, type Kind, type PlanDay } from "@/lib/plan";
import { counts, resolveDay, saveLog, undoLog, useLogs, type Log } from "@/lib/logs";
import { DEFAULT_PREFS, SURFACE_TIP, loadPrefs, savePrefs, todayLine, type Prefs } from "@/lib/prefs";
import { loadSync, useSyncEngine } from "@/lib/sync";
import { acceptWeek, loadWeeks, overlayDay, refitFuture, restoreWeek, slotFor, type WeekPlan, type Weeks } from "@/lib/weeks";
import type { FitResult } from "@/lib/fit-week";

export const Route = createFileRoute("/")({ component: Home });

type Tab = "today" | "week" | "strength" | "rules";

const STRENGTH = [
  ["1", "Trainer patella stretches", "As written. No yank into the tendon."],
  ["2", "Calf stretch, knee soft", "20 sec each side, twice. No bounce."],
  ["3", "Hip flexor stretch", "20 sec each side, twice. Tall chest."],
  ["4", "Wall sit", "30 sec, 4 times. Knee about 60°. Not deep."],
  ["5", "Straight-leg calf raise", "2 × 10. Three seconds up and down."],
  ["6", "Bent-knee calf raise", "2 × 10. Same slow count."],
  ["7", "Single-leg stand", "20 sec each side, 3 times."],
  ["8", "Side-lying leg raise", "2 × 10 each side. Slow."],
  ["Dec", "Slow step-down", "2 × 8 each leg. Only if the tendon is calm."],
  ["Jan", "Single-leg squat to a chair", "2 × 6 each leg. Only if step-downs are clean."],
];

function usePrefs() {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  useEffect(() => {
    const read = () => setPrefs(loadPrefs());
    read();
    window.addEventListener("addie-prefs", read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener("addie-prefs", read);
      window.removeEventListener("storage", read);
    };
  }, []);
  return prefs;
}

function useWeeks() {
  const [weeks, setWeeks] = useState<Weeks>({});
  useEffect(() => {
    const read = () => setWeeks(loadWeeks());
    read();
    window.addEventListener("addie-weeks", read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener("addie-weeks", read);
      window.removeEventListener("storage", read);
    };
  }, []);
  return weeks;
}

function Home() {
  const [ready, setReady] = useState(false);
  const [coach, setCoach] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [syncFocus, setSyncFocus] = useState(false);
  const [hideRestore, setHideRestore] = useState(true);
  const [changeWeek, setChangeWeek] = useState(false);
  const [updateNote, setUpdateNote] = useState<{ monday: string; line: string; previous: WeekPlan | null } | null>(null);
  const logs = useLogs();
  const prefs = usePrefs();
  const weeks = useWeeks();
  const { restoring } = useSyncEngine(ready && !coach);
  const today = todayChicago();
  const [tab, setTab] = useState<Tab>("today");
  const [focus, setFocus] = useState(today);
  const [fromList, setFromList] = useState(false);
  const schedule = useMemo(() => PLAN.map((day) => overlayDay(day, weeks)), [weeks]);
  const day = schedule.find((item) => item.iso === focus) ?? schedule[0];
  const resolved = useMemo(() => resolveDay(day, logs, schedule), [day, logs, schedule]);
  const tally = counts(logs);
  const missingMorning = logs[addDays(focus, -1)]?.painDuring != null && logs[addDays(focus, -1)]?.painMorning == null;
  const next = schedule.find((item) => item.iso > focus && item.kind !== "off");
  const nextResolved = next ? resolveDay(next, logs, schedule) : null;
  const noLogs = Object.keys(logs).length === 0;
  const noCode = !loadSync()?.code;
  const showRestore = ready && !coach && noLogs && noCode && !hideRestore;
  const unplanned = !weeks[mondayOf(focus)]?.accepted;
  const viewingToday = focus === today;

  useEffect(() => {
    setCoach(new URLSearchParams(window.location.search).get("coach") === "1");
    setHideRestore(localStorage.getItem("nvhs-addie-restore-hide") === "1");
    setReady(true);
  }, []);

  useEffect(() => {
    if (Object.keys(logs).length > 0) localStorage.setItem("nvhs-addie-restore-hide", "1");
  }, [logs]);

  useEffect(() => {
    if (!updateNote) return;
    const id = window.setTimeout(() => setUpdateNote(null), 6000);
    return () => window.clearTimeout(id);
  }, [updateNote]);

  if (!ready) return <main className="min-h-dvh bg-paper" />;
  if (coach) return <CoachView />;

  return (
    <main className="mx-auto min-h-dvh max-w-md bg-paper pb-[calc(3.5rem+env(safe-area-inset-bottom)+16px)] text-ink">
      <header className="bg-navy px-5 pb-5 text-card pt-[calc(env(safe-area-inset-top)+1.5rem)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-sm tracking-[0.18em] text-mist">NORTH VERMILION PATRIOTS</p>
            <h1 className="font-display text-4xl leading-none font-bold">Addie Johnfore</h1>
            <p className={viewingToday ? "mt-1 text-sm text-mist" : "mt-2 font-display text-2xl leading-none font-bold"}>
              {viewingToday ? todayLine(prefs.timeOfDay) : formatLong(focus)}
            </p>
            {viewingToday && <p className="text-sm text-mist">{formatLong(focus)}</p>}
            {!viewingToday && (
              <button type="button" className="mt-2 h-11 text-sm font-semibold" onClick={() => { setFromList(false); setFocus(today); }}>
                Back to today
              </button>
            )}
          </div>
          <button
            type="button"
            aria-label="Preferences"
            className="flex size-11 shrink-0 items-center justify-center"
            onClick={() => {
              setSyncFocus(false);
              setPrefsOpen(true);
            }}
          >
            <Settings />
          </button>
        </div>
        <p className="mt-3 text-sm">
          {tally.clean} clean · {tally.drop} drop-back{tally.drop === 1 ? "" : "s"}
        </p>
      </header>

      {showRestore && (
        <div className="flex items-center gap-3 border-b border-line bg-card px-4 text-sm">
          <button
            type="button"
            className="min-h-11 min-w-0 flex-1 py-2 text-left font-semibold"
            onClick={() => {
              setSyncFocus(true);
              setPrefsOpen(true);
            }}
          >
            New phone or lost your data? Restore with your sync code.
          </button>
          <button
            type="button"
            className="h-11 shrink-0 px-2 font-semibold text-silver"
            onClick={() => {
              localStorage.setItem("nvhs-addie-restore-hide", "1");
              setHideRestore(true);
            }}
          >
            Not now
          </button>
        </div>
      )}
      {restoring && <p className="px-4 py-4 text-sm font-semibold">Restoring your progress...</p>}
      {!restoring && tab === "today" && (
        <Today
          key={focus}
          resolved={resolved}
          slotNote={slotFor(focus, weeks)?.note}
          log={logs[focus]}
          prefs={prefs}
          missingMorning={Boolean(missingMorning)}
          changeLink={unplanned}
          updateNote={viewingToday ? updateNote : null}
          onUndoUpdate={() => {
            if (!updateNote) return;
            restoreWeek(updateNote.monday, updateNote.previous);
            setUpdateNote(null);
          }}
          next={nextResolved}
          onPlan={() => {
            setChangeWeek(true);
            setTab("week");
          }}
          onSave={(log) => saveLog(focus, log)}
          onUndoSave={(previous) => undoLog(focus, previous)}
          fromList={fromList}
        />
      )}
      {!restoring && tab === "week" && (
        <Week
          iso={focus}
          logs={logs}
          prefs={prefs}
          weeks={weeks}
          schedule={schedule}
          startInChange={changeWeek}
          onPick={(iso) => {
            setFromList(true);
            setFocus(iso);
            setTab("today");
          }}
          onAccept={(monday, available, fit) => {
            const previous = weeks[monday] ?? null;
            acceptWeek(monday, available, fit.days, fit.changes);
            const nextWeeks = {
              ...weeks,
              [monday]: {
                available,
                days: fit.days,
                changes: fit.changes,
                accepted: true as const,
                t: Date.now(),
              },
            };
            setUpdateNote({ monday, line: todaySentence(nextWeeks, logs), previous });
            setChangeWeek(false);
            setFromList(false);
            setFocus(today);
            setTab("today");
          }}
        />
      )}
      {!restoring && tab === "strength" && <Strength />}
      {!restoring && tab === "rules" && <Rules />}

      <nav className="fixed inset-x-0 bottom-0 z-10 mx-auto grid max-w-md grid-cols-4 border-t border-line bg-card pb-[env(safe-area-inset-bottom)]">
        <NavButton label="Today" active={tab === "today" && viewingToday} onClick={() => { setFromList(false); setFocus(today); setTab("today"); }}>
          <House />
        </NavButton>
        <NavButton
          label="Week"
          active={tab === "week"}
          onClick={() => {
            setFromList(false);
            setChangeWeek(false);
            setTab("week");
          }}
        >
          <CalendarDays />
        </NavButton>
        <NavButton label="Strength" active={tab === "strength"} onClick={() => setTab("strength")}>
          <Dumbbell />
        </NavButton>
        <NavButton label="Rules" active={tab === "rules"} onClick={() => setTab("rules")}>
          <Flag />
        </NavButton>
      </nav>
      {prefsOpen && (
        <PrefsSheet
          prefs={prefs}
          syncFocus={syncFocus}
          onChange={(next) => {
            const saved = savePrefs(next);
            refitFuture(saved);
          }}
          onClose={() => setPrefsOpen(false)}
        />
      )}
    </main>
  );
}

function todayNow(day: { kind: Kind; session: string }) {
  if (day.session.startsWith("Walk or off")) return "Today is now a walk or off.";
  if (day.session.startsWith("Hold")) return "Today is now a hold.";
  if (day.kind === "off") return "Today is now off.";
  if (day.kind === "walk") return "Today is now a walk.";
  if (day.kind === "add") return "Today is now an add day.";
  if (day.kind === "str") return "Today is now strength.";
  if (day.kind === "stop") return "Today is now a stop.";
  return "Today is now a jog.";
}

function todaySentence(weeks: Weeks, logs: Record<string, Log>) {
  const today = todayChicago();
  const schedule = PLAN.map((day) => overlayDay(day, weeks));
  const day = schedule.find((item) => item.iso === today) ?? schedule[0];
  return todayNow(resolveDay(day, logs, schedule));
}

function NavButton({
  label,
  active,
  onClick,
  children,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-14 flex-col items-center justify-center gap-1 text-xs font-semibold ${active ? "text-navy" : "text-silver"}`}
    >
      <span className="size-5">{children}</span>
      {label}
    </button>
  );
}

function kindLabel(kind: Kind, session: string) {
  if (session.startsWith("Hold")) return "Hold";
  if (kind === "off") return "Off";
  if (kind === "stop") return "Stop";
  if (kind === "add") return "Add day";
  if (kind === "str") return "Strength";
  if (kind === "walk") return "Walk";
  return "Jog";
}

function Today({
  resolved,
  slotNote,
  log,
  prefs,
  missingMorning,
  changeLink,
  updateNote,
  onUndoUpdate,
  next,
  onPlan,
  onSave,
  onUndoSave,
  fromList,
}: {
  resolved: ReturnType<typeof resolveDay>;
  slotNote?: string;
  log: Log | undefined;
  prefs: Prefs;
  missingMorning: boolean;
  changeLink: boolean;
  updateNote: { line: string } | null;
  onUndoUpdate: () => void;
  next: ReturnType<typeof resolveDay> | null;
  onPlan: () => void;
  onSave: (log: Log) => void;
  onUndoSave: (previous: Log | undefined) => void;
  fromList: boolean;
}) {
  const [during, setDuring] = useState<number | null>(log?.painDuring ?? null);
  const [morning, setMorning] = useState<number | null>(log?.painMorning ?? null);
  const [msg, setMsg] = useState("");
  const [undoUntil, setUndoUntil] = useState(0);
  const beforeSave = useRef<Log | undefined>(undefined);
  const painsRef = useRef<HTMLDivElement>(null);
  const firstRowRef = useRef<HTMLDivElement>(null);
  const moving = resolved.kind === "run" || resolved.kind === "add" || resolved.kind === "walk" || resolved.kind === "str";

  useLayoutEffect(() => {
    if (!fromList) return;
    let stopped = false;
    const align = () => {
      if (stopped) return;
      const first = firstRowRef.current;
      const pains = painsRef.current;
      const nav = document.querySelector("nav");
      if (!first || !pains || !nav) return;
      const navTop = nav.getBoundingClientRect().top;
      const limit = navTop - 16;
      const firstBox = first.getBoundingClientRect();
      const covered = [...pains.querySelectorAll("button")]
        .map((button) => button.getBoundingClientRect())
        .filter((box) => box.bottom > navTop + 0.5 && box.top < window.innerHeight - 0.5);
      const firstClear = firstBox.top >= 8 && firstBox.bottom <= limit;
      if (firstClear && covered.length === 0) return;
      let delta = firstBox.bottom - limit;
      for (const box of covered) delta = Math.max(delta, box.bottom - limit);
      if (firstBox.top - delta < 8) delta = firstBox.top - 8;
      if (Math.abs(delta) > 1) window.scrollBy(0, delta);
    };
    align();
    const frame = requestAnimationFrame(() => {
      align();
      requestAnimationFrame(align);
    });
    document.fonts?.ready.then(() => align());
    const timer = window.setTimeout(align, 280);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [fromList]);

  useEffect(() => {
    const onSynced = () => setMsg("Saved and synced.");
    window.addEventListener("addie-synced", onSynced);
    return () => window.removeEventListener("addie-synced", onSynced);
  }, []);

  useEffect(() => {
    if (!undoUntil) return;
    const left = undoUntil - Date.now();
    const id = window.setTimeout(() => setUndoUntil(0), Math.max(0, left));
    return () => window.clearTimeout(id);
  }, [undoUntil]);

  return (
    <section className="fade-in space-y-4 px-4 py-4">
      {updateNote && (
        <div className="rounded-2xl border border-line bg-card px-4 py-3">
          <p className="text-sm font-semibold">Today updated</p>
          <p className="mt-1 text-sm">{updateNote.line}</p>
          <button type="button" className="mt-1 h-11 text-sm font-semibold text-navy" onClick={onUndoUpdate}>
            Undo
          </button>
        </div>
      )}
      {changeLink && (
        <button type="button" onClick={onPlan} className="flex min-h-11 items-center text-left text-sm font-semibold text-navy">
          Need to move a day? Change this week
        </button>
      )}
      {missingMorning && (
        <p className="rounded-xl bg-add px-4 py-3 text-sm font-semibold text-add-ink">
          Log yesterday’s morning pain before you add anything.
        </p>
      )}
      {resolved.adjusted && (
        <p className="rounded-xl bg-red-soft px-4 py-3 text-sm font-semibold text-red">{resolved.reason}</p>
      )}
      <article className="rounded-2xl border border-line bg-card p-5 shadow-sm">
        {moving && (
          <p className="mb-3 text-sm font-semibold">
            Warm-up walk {prefs.warmup} min. Flat.
            <span className="mt-1 block font-normal text-silver">{SURFACE_TIP[prefs.surface]}</span>
          </p>
        )}
        <div className="flex items-center justify-between">
          <span className="font-display text-sm tracking-widest text-silver">{resolved.phase.toUpperCase()}</span>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${chip(resolved.kind)}`}>{kindLabel(resolved.kind, resolved.session)}</span>
        </div>
        <h2 className="mt-3 font-display text-3xl leading-tight font-bold">{resolved.session}</h2>
        {resolved.kind === "off" && (
          <>
            <p className="mt-3 text-sm text-silver">Rest day. Easy walk or stretch if you feel like it.</p>
            {resolved.strength !== "No" && resolved.strength !== "—" && resolved.strength !== "" && (
              <p className="mt-1 text-sm font-semibold">{resolved.strength}</p>
            )}
          </>
        )}
        {slotNote ? <p className="mt-2 text-sm font-semibold text-navy">{slotNote}</p> : null}
        <p className="mt-3 text-sm text-silver">Cap</p>
        <p className="text-base font-semibold">{resolved.cap}</p>
        <p className="mt-3 text-sm text-silver">Strength</p>
        <p className="text-base font-semibold">{resolved.strength}</p>
        <p className="mt-4 text-sm text-silver">{resolved.weekTitle}</p>
      </article>

      {resolved.kind !== "off" && (
        <article className="rounded-2xl border border-line bg-card p-5">
          <h3 className="font-display text-xl font-bold">After you move</h3>
          <p className="mt-1 text-sm text-silver">0 is nothing. 10 is stop. Over 3 during, or over 2 the next morning, drops the next day back.</p>
          <div ref={painsRef}>
            <Pain label="Pain during" value={during} onChange={setDuring} firstRowRef={firstRowRef} />
            <Pain label="Next morning" value={morning} onChange={setMorning} />
          </div>
          <button
            type="button"
            disabled={during == null}
            onClick={() => {
              beforeSave.current = log;
              onSave({ painDuring: during, painMorning: morning });
              setMsg("Saved on this phone.");
              setUndoUntil(Date.now() + 6000);
            }}
            className="mt-4 h-12 w-full bg-navy text-base font-bold text-card disabled:opacity-40"
          >
            Save this day
          </button>
          {msg && (
            <div className="mt-2 text-center">
              <p className="text-sm text-hold-ink">{msg}</p>
              {undoUntil > 0 && (
                <button
                  type="button"
                  className="mt-1 h-11 text-sm font-semibold text-navy"
                  onClick={() => {
                    const previous = beforeSave.current;
                    onUndoSave(previous);
                    setDuring(previous?.painDuring ?? null);
                    setMorning(previous?.painMorning ?? null);
                    setMsg("");
                    setUndoUntil(0);
                  }}
                >
                  Undo
                </button>
              )}
            </div>
          )}
          {next && (
            <p className="mt-3 text-sm">
              Next: {next.weekday}. {next.session}
            </p>
          )}
        </article>
      )}
    </section>
  );
}

function chip(kind: Kind) {
  if (kind === "stop" || kind === "off") return "bg-red-soft text-red";
  if (kind === "add") return "bg-add text-add-ink";
  if (kind === "str") return "bg-paper text-navy";
  return "bg-hold text-hold-ink";
}

function Pain({
  label,
  value,
  onChange,
  firstRowRef,
}: {
  label: string;
  value: number | null;
  onChange: (n: number) => void;
  firstRowRef?: Ref<HTMLDivElement>;
}) {
  return (
    <div className="mt-4">
      <p className="text-sm font-semibold">
        {label}
        {value != null ? ` · ${value}` : ""}
      </p>
      <div ref={firstRowRef} className="mt-2 grid grid-cols-6 gap-1">
        {Array.from({ length: 6 }, (_, n) => n).map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={value === n}
            onClick={() => onChange(n)}
            className={`h-11 rounded-lg text-sm font-bold ${value === n ? "bg-navy text-card" : "bg-paper text-ink"}`}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-6 gap-1">
        {Array.from({ length: 5 }, (_, n) => n + 6).map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={value === n}
            onClick={() => onChange(n)}
            className={`h-11 rounded-lg text-sm font-bold ${value === n ? "bg-navy text-card" : "bg-paper text-ink"}`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

function Week({
  iso,
  logs,
  prefs,
  weeks,
  schedule,
  startInChange,
  onPick,
  onAccept,
}: {
  iso: string;
  logs: Record<string, Log>;
  prefs: Prefs;
  weeks: Weeks;
  schedule: PlanDay[];
  startInChange: boolean;
  onPick: (iso: string) => void;
  onAccept: (monday: string, available: number[], fit: FitResult) => void;
}) {
  const [anchor, setAnchor] = useState(iso);
  const [editing, setEditing] = useState(startInChange);
  const [previewing, setPreviewing] = useState(false);
  const days = weekOf(anchor);
  const monday = days[0]?.iso ?? mondayOf(anchor);
  const accepted = weeks[monday];
  const stale = Boolean(accepted?.accepted && prefs.t > accepted.t && monday === mondayOf(todayChicago()));
  const seenMonday = useRef(monday);

  useEffect(() => {
    if (seenMonday.current === monday) return;
    seenMonday.current = monday;
    setEditing(false);
    setPreviewing(false);
  }, [monday]);

  function shift(by: number) {
    setAnchor(addDays(anchor, by));
  }

  return (
    <section className={`fade-in space-y-2 px-4 py-4 ${previewing ? "pb-[calc(env(safe-area-inset-bottom)+8.5rem)]" : ""}`}>
      {editing ? (
        <PlanMyWeek
          days={days}
          prefs={prefs}
          logs={logs}
          acceptedDays={accepted?.available}
          onPreview={setPreviewing}
          onCancel={() => {
            setEditing(false);
            setPreviewing(false);
          }}
          onAccept={(available, fit) => onAccept(monday, available, fit)}
        />
      ) : accepted ? (
        <div>
          {stale && <p className="px-1 text-sm font-semibold text-add-ink">Your settings changed. Re-plan this week?</p>}
          <button type="button" className="h-11 px-1 text-sm font-semibold text-navy" onClick={() => setEditing(true)}>
            Re-plan
          </button>
        </div>
      ) : (
        <button type="button" className="h-12 w-full bg-navy text-base font-bold text-card" onClick={() => setEditing(true)}>
          Change this week
        </button>
      )}
      {!previewing && (
        <div id="week-list" className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <button type="button" className="h-11 px-3 font-semibold text-navy" onClick={() => shift(-7)}>
              Prev
            </button>
            <p className="text-center text-sm text-silver">{days[0]?.weekTitle}</p>
            <button type="button" className="h-11 px-3 font-semibold text-navy" onClick={() => shift(7)}>
              Next
            </button>
          </div>
          {days.map((d) => {
            const base = schedule.find((item) => item.iso === d.iso) ?? d;
            const r = resolveDay(base, logs, schedule);
            const note = slotFor(d.iso, weeks)?.note;
            return (
              <button
                key={d.iso}
                type="button"
                onClick={() => onPick(d.iso)}
                className="flex w-full items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3 text-left"
              >
                <span className="w-10 font-display text-lg font-bold">{d.weekday}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{r.session}</span>
                  <span className="block truncate text-sm text-silver">{note || r.cap}</span>
                </span>
                <span className={`rounded-full px-2 py-1 text-xs font-bold ${chip(r.kind)}`}>{kindLabel(r.kind, r.session)}</span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

function Strength() {
  return (
    <section className="fade-in space-y-2 px-4 py-4">
      <p className="px-1 text-sm text-silver">Before every walk or jog. Band on the right knee. Stop the set if the tendon spikes.</p>
      {STRENGTH.map(([n, name, how]) => (
        <article key={n} className="rounded-2xl border border-line bg-card px-4 py-3">
          <p className="font-display text-sm tracking-widest text-red">{n}</p>
          <h3 className="font-semibold">{name}</h3>
          <p className="text-sm text-silver">{how}</p>
        </article>
      ))}
      <p className="px-1 text-sm text-red">Never yank a quad stretch into the tendon. Ice 10 min after, only if it hurt.</p>
    </section>
  );
}

function Rules() {
  const today = todayChicago();
  const lines = [
    { text: "Band on the right knee for every walk and jog." },
    { text: "Stop at a limp, or pain over 3 out of 10." },
    { text: "Next morning over 2: the next day is a walk or off." },
    { text: "Add a lap only after six clean logs. The app holds the add for you." },
    { text: "No hills. No speed. No spikes." },
    { text: "No race on Oct 10 unless the trainer clears you.", until: "2026-10-10" },
    { text: "Call the trainer for swelling, a knee that gives way, night pain, or pain still up after 48 hours." },
  ].filter((line) => !line.until || today <= line.until);
  return (
    <section className="fade-in space-y-2 px-4 py-4">
      {lines.map((line) => (
        <p key={line.text} className="rounded-2xl border border-line bg-card px-4 py-3 text-sm font-semibold">
          {line.text}
        </p>
      ))}
    </section>
  );
}
