export type Effort = "Light" | "Hard";
export type StrengthMode = "plan" | "with" | "off";
export type Surface = "Track" | "Grass" | "Road" | "Treadmill";
export type TimeOfDay = "Morning" | "After school" | "Evening";

export type Activity = {
  name: string;
  days: number[];
  effort: Effort;
};

export type Prefs = {
  usual: number[];
  never: number[];
  activities: Activity[];
  extraWalk: boolean;
  strength: StrengthMode;
  warmup: 10 | 15;
  surface: Surface;
  timeOfDay: TimeOfDay;
  t: number;
};

const KEY = "nvhs-addie-prefs-v1";

export const DEFAULT_PREFS: Prefs = {
  usual: [],
  never: [],
  activities: [],
  extraWalk: true,
  strength: "plan",
  warmup: 10,
  surface: "Track",
  timeOfDay: "After school",
  t: 0,
};

export const SURFACE_TIP: Record<Surface, string> = {
  Track: "Outer lanes. Flat. No hills.",
  Grass: "Flat grass. Watch the holes. No hills.",
  Road: "Flat road. No camber if you can. No hills.",
  Treadmill: "No incline. Flat. No hills.",
};

export function todayLine(time: TimeOfDay) {
  if (time === "Morning") return "Today morning";
  if (time === "Evening") return "Today evening";
  return "Today after school";
}

export function hardDays(prefs: Prefs) {
  const days = new Set<number>();
  for (const activity of prefs.activities) {
    if (activity.effort !== "Hard") continue;
    for (const day of activity.days) days.add(day);
  }
  return days;
}

export function loadPrefs(): Prefs {
  if (typeof localStorage === "undefined") return DEFAULT_PREFS;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<Prefs>;
    return { ...DEFAULT_PREFS, ...parsed, warmup: parsed.warmup === 15 ? 15 : 10 };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePrefs(prefs: Prefs) {
  const next = { ...prefs, t: Date.now() };
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("addie-prefs"));
  return next;
}

export function replacePrefs(prefs: Prefs | null) {
  if (!prefs) {
    localStorage.removeItem(KEY);
  } else {
    localStorage.setItem(KEY, JSON.stringify(prefs));
  }
  window.dispatchEvent(new Event("addie-prefs"));
}
