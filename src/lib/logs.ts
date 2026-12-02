import { useEffect, useState } from "react";
import { PLAN, addDays, type Kind, type PlanDay } from "./plan";

export type Log = {
  painDuring: number | null;
  painMorning: number | null;
  t?: number;
};

const KEY = "nvhs-addie-logs-v1";

export function isDrop(log: Log | undefined) {
  if (!log) return false;
  return (log.painDuring != null && log.painDuring > 3) || (log.painMorning != null && log.painMorning > 2);
}

export function isClean(log: Log | undefined) {
  if (!log || log.painDuring == null || log.painMorning == null) return false;
  return log.painDuring <= 3 && log.painMorning <= 2;
}

export function loadLogs(): Record<string, Log> {
  if (typeof localStorage === "undefined") return {};
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Record<string, Log>) : {};
  } catch {
    return {};
  }
}

export function saveLog(iso: string, log: Log) {
  const all = loadLogs();
  const prev = all[iso];
  all[iso] = { ...prev, painDuring: log.painDuring, painMorning: log.painMorning, t: Date.now() };
  localStorage.setItem(KEY, JSON.stringify(all));
  window.dispatchEvent(new Event("addie-logs"));
}

export function undoLog(iso: string, previous: Log | undefined) {
  const all = loadLogs();
  if (previous) all[iso] = previous;
  else delete all[iso];
  localStorage.setItem(KEY, JSON.stringify(all));
  window.dispatchEvent(new Event("addie-logs"));
}

export function replaceLogs(next: Record<string, Log>) {
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("addie-logs"));
}

export function useLogs() {
  const [logs, setLogs] = useState<Record<string, Log>>({});
  useEffect(() => {
    const read = () => setLogs(loadLogs());
    read();
    window.addEventListener("addie-logs", read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener("addie-logs", read);
      window.removeEventListener("storage", read);
    };
  }, []);
  return logs;
}

export type Resolved = PlanDay & { reason: string; adjusted: boolean };

const ACTIVE: Kind[] = ["run", "add", "walk"];

export function resolveDay(day: PlanDay, logs: Record<string, Log>, schedule?: PlanDay[]): Resolved {
  let session = day.session;
  let cap = day.cap;
  let kind = day.kind;
  let reason = "";
  const calendar = schedule ?? PLAN;

  const dropIsos = Object.entries(logs)
    .filter(([, log]) => isDrop(log))
    .map(([iso]) => iso)
    .sort();
  const lastDrop = dropIsos.filter((iso) => iso < day.iso).at(-1);
  const cleansAfter = lastDrop
    ? Object.entries(logs).filter(([iso, log]) => iso > lastDrop && iso < day.iso && isClean(log)).length
    : 99;

  if (lastDrop && cleansAfter < 6 && kind === "add") {
    session = "Hold. Do not add. Two clean weeks are not on the log.";
    cap = "Last distance that woke up quiet. No extra lap. No strides.";
    kind = "run";
    reason = "A drop-back is on the log. Add days stay holds until six clean days.";
  }

  const prior = [...calendar].reverse().find((d) => d.iso < day.iso && ACTIVE.includes(d.kind) && logs[d.iso]);
  const last = prior ? logs[prior.iso] : undefined;
  if (last && isDrop(last) && (kind === "run" || kind === "add" || kind === "walk")) {
    session = "Walk or off. Do not jog.";
    cap = "Flat walk only if you walk normal. Stop at a limp.";
    kind = "stop";
    reason = "Last session was a drop-back. Today is a walk or off.";
  }

  const yday = logs[addDays(day.iso, -1)];
  if (yday?.painMorning != null && yday.painMorning > 2 && (day.kind === "run" || day.kind === "add")) {
    session = "Walk or off. You woke up worse.";
    cap = "No jog until a morning is 2 or under.";
    kind = "stop";
    reason = "Next-morning pain was over 2. Drop back.";
  }

  return { ...day, session, cap, kind, reason, adjusted: reason !== "" };
}

export function counts(logs: Record<string, Log>) {
  const values = Object.values(logs);
  return {
    clean: values.filter(isClean).length,
    drop: values.filter(isDrop).length,
    open: values.filter((l) => l.painDuring != null && l.painMorning == null).length,
  };
}
