import { useEffect, useRef, useState } from "react";
import { fitWeek, openPicks, weekSummary, type FitResult } from "@/lib/fit-week";
import type { Log } from "@/lib/logs";
import { weekdayIndex, type PlanDay } from "@/lib/plan";
import type { Prefs } from "@/lib/prefs";

const NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const ORDER = [1, 2, 3, 4, 5, 6, 0];

export function PlanMyWeek({
  days,
  prefs,
  logs,
  acceptedDays,
  onAccept,
  onCancel,
  onPreview,
}: {
  days: PlanDay[];
  prefs: Prefs;
  logs: Record<string, Log>;
  acceptedDays?: number[];
  onAccept: (available: number[], fit: FitResult) => void;
  onCancel: () => void;
  onPreview: (preview: boolean) => void;
}) {
  const summary = weekSummary(days);
  const [step, setStep] = useState<1 | 2>(1);
  const [picks, setPicks] = useState<number[]>(() => openPicks(prefs, acceptedDays, days));
  const [fit, setFit] = useState<FitResult | null>(null);
  const notesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onPreview(step === 2);
  }, [step, onPreview]);

  useEffect(() => {
    if (step !== 2) return;
    const el = notesRef.current;
    if (!el) return;
    const barTop = window.innerHeight - 56 - 48 - 16;
    const box = el.getBoundingClientRect();
    if (box.bottom > barTop) el.scrollIntoView({ block: "start", behavior: "auto" });
  }, [step, fit]);

  function toggle(day: number) {
    setPicks((current) => (current.includes(day) ? current.filter((item) => item !== day) : [...current, day]));
  }

  return (
    <article className={`fade-in rounded-2xl border border-line bg-card p-4 ${step === 2 ? "pb-[calc(env(safe-area-inset-bottom)+8.5rem)]" : ""}`}>
      <h2 className="font-display text-2xl font-bold">Change this week</h2>
      {step === 1 ? (
        <>
          <p className="mt-3 text-sm text-silver">Days you can train.</p>
          <div className="mt-2 grid grid-cols-7 gap-1">
            {ORDER.map((day) => {
              const pressed = picks.includes(day);
              return (
                <button
                  key={day}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => toggle(day)}
                  className={`h-11 rounded-lg text-sm font-bold ${pressed ? "bg-navy text-card" : "bg-paper text-ink"}`}
                >
                  {NAMES[day].slice(0, 2)}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-sm font-semibold">{summary}</p>
          <button
            type="button"
            className="mt-4 h-12 w-full bg-navy text-base font-bold text-card"
            onClick={() => {
              setFit(fitWeek(days, picks, prefs, logs));
              setStep(2);
            }}
          >
            Fit my week
          </button>
          <button type="button" className="mt-1 h-11 w-full text-sm font-semibold text-navy" onClick={onCancel}>
            Cancel
          </button>
        </>
      ) : (
        <>
          <p className="mt-3 text-sm font-semibold">{summary}</p>
          <div ref={notesRef}>
            {fit && fit.changes.length > 0 && (
              <ul className="mt-3 space-y-1 text-sm">
                {fit.changes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
            <button type="button" className="mt-2 h-11 text-sm font-semibold text-navy" onClick={() => setStep(1)}>
              Change days
            </button>
          </div>
          <ul className="mt-3 space-y-2">
            {days.map((day) => {
              const slot = fit?.days[day.iso];
              return (
                <li key={day.iso} className="flex items-start gap-3 border-t border-line pt-2">
                  <span className="w-10 font-display text-lg font-bold">{NAMES[weekdayIndex(day.iso)]}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{slot?.session}</span>
                    <span className="block text-sm text-silver">{slot?.cap}</span>
                    {slot?.note ? <span className="block text-sm text-navy">{slot.note}</span> : null}
                  </span>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            className="fixed inset-x-0 z-20 mx-auto h-12 w-full max-w-md bg-navy text-base font-bold text-card bottom-[calc(env(safe-area-inset-bottom)+3.5rem)]"
            onClick={() => fit && onAccept(picks, fit)}
          >
            Use this week
          </button>
        </>
      )}
    </article>
  );
}
