import { fitWeek, type Slot } from "./fit-week";
import { loadLogs } from "./logs";
import { mondayOf, todayChicago, weekOf, type PlanDay } from "./plan";
import { hardDays, type Prefs } from "./prefs";

export type WeekPlan = {
  available: number[];
  days: Record<string, Slot>;
  changes: string[];
  accepted: true;
  t: number;
};

export type Weeks = Record<string, WeekPlan>;

const KEY = "nvhs-addie-weeks-v1";

export function loadWeeks(): Weeks {
  if (typeof localStorage === "undefined") return {};
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Weeks) : {};
  } catch {
    return {};
  }
}

export function writeWeeks(weeks: Weeks) {
  localStorage.setItem(KEY, JSON.stringify(weeks));
  window.dispatchEvent(new Event("addie-weeks"));
}

export function acceptWeek(monday: string, available: number[], days: Record<string, Slot>, changes: string[]) {
  const all = loadWeeks();
  all[monday] = { available, days, changes, accepted: true, t: Date.now() };
  writeWeeks(all);
}

export function clearWeek(monday: string) {
  const all = loadWeeks();
  delete all[monday];
  writeWeeks(all);
}

export function restoreWeek(monday: string, plan: WeekPlan | null) {
  const all = loadWeeks();
  if (plan) all[monday] = { ...plan, t: Date.now() };
  else delete all[monday];
  writeWeeks(all);
}

export function refitFuture(prefs: Prefs) {
  const today = todayChicago();
  const thisMonday = mondayOf(today);
  const weeks = loadWeeks();
  const logs = loadLogs();
  const hard = hardDays(prefs);
  let changed = false;
  for (const [monday, week] of Object.entries(weeks)) {
    if (monday <= thisMonday) continue;
    const available = week.available.filter((day) => !prefs.never.includes(day) && !hard.has(day));
    const fit = fitWeek(weekOf(monday), available, prefs, logs, today);
    weeks[monday] = { available, days: fit.days, changes: fit.changes, accepted: true, t: Date.now() };
    changed = true;
  }
  if (changed) writeWeeks(weeks);
}

export function overlayDay(day: PlanDay, weeks: Weeks): PlanDay {
  const week = weeks[mondayOf(day.iso)];
  const slot = week?.accepted ? week.days[day.iso] : undefined;
  if (!slot) return day;
  return { ...day, session: slot.session, cap: slot.cap, strength: slot.strength, kind: slot.kind };
}

export function slotFor(iso: string, weeks: Weeks) {
  return weeks[mondayOf(iso)]?.accepted ? weeks[mondayOf(iso)].days[iso] : undefined;
}
