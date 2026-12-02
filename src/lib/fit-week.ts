import { addDays, weekdayIndex, type Kind, type PlanDay } from "./plan.ts";
import { hardDays, type Prefs } from "./prefs.ts";

type LogLike = { painDuring?: number | null; painMorning?: number | null; t?: number };

function isDrop(log: LogLike | undefined) {
  if (!log) return false;
  return (log.painDuring != null && log.painDuring > 3) || (log.painMorning != null && log.painMorning > 2);
}

export type Slot = {
  kind: Kind;
  session: string;
  cap: string;
  strength: string;
  movedFrom: string;
  note: string;
};

export type FitResult = {
  days: Record<string, Slot>;
  changes: string[];
};

const NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];
export const DAY_LABEL = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

type Role = "walk" | "str" | "add" | "jog";

type Item = {
  iso: string;
  wd: number;
  weekday: string;
  kind: Kind;
  session: string;
  cap: string;
  strength: string;
  role: Role;
};

function roleOf(kind: Kind): Role | null {
  if (kind === "walk") return "walk";
  if (kind === "str") return "str";
  if (kind === "add") return "add";
  if (kind === "run") return "jog";
  return null;
}

function what(role: Role) {
  if (role === "add") return "add day";
  if (role === "str") return "strength";
  if (role === "walk") return "walk";
  return "jog";
}

function jogLike(role: Role) {
  return role === "jog" || role === "add";
}

function maxStreak(flags: boolean[]) {
  let best = 0;
  let run = 0;
  for (const flag of flags) {
    run = flag ? run + 1 : 0;
    if (run > best) best = run;
  }
  return best;
}

function offSlot(): Slot {
  return { kind: "off", session: "Off.", cap: "—", strength: "No", movedFrom: "", note: "" };
}

function recentDrop(logs: Record<string, LogLike>, weekStart: string) {
  return Object.entries(logs)
    .filter(([iso]) => iso < weekStart)
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .slice(0, 7)
    .some(([, log]) => isDrop(log));
}

export function planCounts(days: PlanDay[]) {
  let runs = 0;
  let adds = 0;
  let holds = 0;
  let walks = 0;
  let strength = 0;
  for (const day of days) {
    if (day.kind === "walk") walks += 1;
    else if (day.kind === "add") adds += 1;
    else if (day.kind === "str") strength += 1;
    else if (day.kind === "run") {
      runs += 1;
      if (day.session.startsWith("Hold")) holds += 1;
    }
  }
  return { jogs: runs + adds, adds, holds, walks, strength };
}

export function jogCountText(days: PlanDay[]) {
  const counts = planCounts(days);
  const jog = counts.jogs === 1 ? "1 jog" : `${counts.jogs} jogs`;
  if (!counts.adds) return jog;
  const add = counts.adds === 1 ? "1 add day" : `${counts.adds} add days`;
  return `${jog} (${add})`;
}

export function weekSummary(days: PlanDay[]) {
  const counts = planCounts(days);
  const parts: string[] = [];
  if (counts.jogs) parts.push(jogCountText(days));
  if (counts.walks) parts.push(counts.walks === 1 ? "1 walk" : `${counts.walks} walks`);
  if (counts.strength) parts.push(counts.strength === 1 ? "1 strength" : `${counts.strength} strength`);
  return `This week: ${parts.join(", ") || "rest"}.`;
}

export function openPicks(prefs: Prefs, accepted: number[] | undefined, days: PlanDay[]) {
  const hard = hardDays(prefs);
  const planned = days.filter((day) => day.kind !== "off" && day.kind !== "stop").map((day) => weekdayIndex(day.iso));
  const source = accepted?.length ? accepted : prefs.usual.length ? prefs.usual : planned;
  return [...new Set(source)].filter((day) => !prefs.never.includes(day) && !hard.has(day));
}

export function fitWeek(
  baseWeek: PlanDay[],
  availableDays: number[],
  prefs: Prefs,
  logs: Record<string, LogLike>,
  today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date()),
): FitResult {
  const available = new Set(availableDays);
  const hard = hardDays(prefs);
  const drop = recentDrop(logs, baseWeek[0]?.iso ?? today);
  const changes: string[] = [];
  if (drop) changes.push("Recent drop-back. Fewer days is fine this week.");

  const originalJog = baseWeek.map((day) => day.kind === "run" || day.kind === "add");
  const streakCap = Math.max(1, maxStreak(originalJog));
  const jogCount = planCounts(baseWeek).jogs;

  function skipNote(skipped: number) {
    const daysWord = availableDays.length === 1 ? "day" : "days";
    const skipWord = skipped === 1 ? "1 jog is" : `${skipped} jogs are`;
    return `Your plan has ${jogCountText(baseWeek)}. You picked ${availableDays.length} ${daysWord}, so ${skipWord} skipped. That is OK.`;
  }

  let items: Item[] = [];
  for (const day of baseWeek) {
    const role = roleOf(day.kind);
    if (!role) continue;
    items.push({
      iso: day.iso,
      wd: weekdayIndex(day.iso),
      weekday: day.weekday,
      kind: day.kind,
      session: day.session,
      cap: day.cap,
      strength: day.strength,
      role,
    });
  }

  if (prefs.strength === "with") {
    if (items.some((item) => item.role === "str")) changes.push("Strength stays with the jog days.");
    items = items.filter((item) => item.role !== "str");
  }

  const past = items.filter((item) => item.iso < today);
  const futureAll = items.filter((item) => item.iso >= today);
  const futureWalks = futureAll.filter((item) => item.role === "walk");
  let futureMain = futureAll.filter((item) => item.role !== "walk");
  const stayWalks = futureWalks.filter((item) => available.has(item.wd) && !hard.has(item.wd));
  const moveWalks = futureWalks.filter((item) => !stayWalks.includes(item));
  const reserved = new Set(stayWalks.map((item) => item.iso));
  const mainCapacity = baseWeek.filter(
    (day) => day.iso >= today && available.has(weekdayIndex(day.iso)) && !hard.has(weekdayIndex(day.iso)) && !reserved.has(day.iso),
  ).length;

  let converted = false;
  let guard = 0;
  const droppedJogs: Item[] = [];
  while (futureMain.length > mainCapacity && guard < 24) {
    guard += 1;
    const strength = futureMain.find((item) => item.role === "str");
    if (strength) {
      futureMain = futureMain.filter((item) => item !== strength);
      if (!changes.includes("Do the strength list at home, 15 min, any day.")) {
        changes.push("Do the strength list at home, 15 min, any day.");
      }
      continue;
    }
    const add = futureMain.find((item) => item.role === "add");
    if (add && !converted) {
      add.role = "jog";
      add.kind = "run";
      add.session = "Hold. No add this week. Not enough spaced days.";
      converted = true;
      changes.push("Hold. No add this week. Not enough spaced days.");
      continue;
    }
    const jog = [...futureMain].reverse().find((item) => item.role === "jog" || item.role === "add");
    if (jog) {
      futureMain = futureMain.filter((item) => item !== jog);
      if (jog.role === "jog") droppedJogs.push(jog);
      continue;
    }
    break;
  }

  const room = Math.max(0, mainCapacity - futureMain.length);
  const keptWalks = moveWalks.slice(0, room);
  for (const walk of moveWalks.slice(room)) {
    const line = `${walk.weekday} walk dropped. Not enough days.`;
    if (!changes.includes(line)) changes.push(line);
  }
  const future = [...futureMain, ...stayWalks, ...keptWalks];

  const placedJogCount = () => past.filter((item) => jogLike(item.role)).length + future.filter((item) => jogLike(item.role)).length;
  const skipped = jogCount - placedJogCount();
  if (skipped > 0) changes.push(skipNote(skipped));

  const slots = baseWeek.map(() => offSlot());
  const taken = slots.map((slot) => slot.kind === "run" || slot.kind === "add");

  const dayAfterHard = (iso: string) => hard.has(weekdayIndex(addDays(iso, -1)));

  function streakIf(index: number) {
    const flags = taken.map((flag, i) => flag || i === index);
    return maxStreak(flags);
  }

  function neighborJog(index: number) {
    return taken[index - 1] || taken[index + 1] || false;
  }

  function neighborAdd(index: number) {
    for (const side of [index - 1, index + 1]) {
      const day = baseWeek[side];
      if (day && slots[side]?.kind === "add") return FULL[weekdayIndex(day.iso)];
    }
    return "";
  }

  function blockReason(index: number, item: Item) {
    const day = baseWeek[index];
    if (!day) return "";
    const wd = weekdayIndex(day.iso);
    const name = FULL[wd];
    const from = FULL[item.wd];
    if (!available.has(wd)) return "";
    if (hard.has(wd)) return `${item.weekday} ${what(item.role)} cannot move to ${name}. ${name} is a hard day.`;
    if (slots[index]?.kind !== "off") return "";
    const besideAdd = neighborAdd(index);
    if (item.role === "jog" && besideAdd) {
      return `${from} jog cannot move to ${name}. ${name} is next to ${besideAdd}'s add day.`;
    }
    if (item.role === "add" && (neighborJog(index) || besideAdd)) {
      return `${item.weekday} add day cannot move to ${name}. ${name} is next to a jog.`;
    }
    if (item.role === "add" && dayAfterHard(day.iso)) {
      return `${item.weekday} add day cannot move to ${name}. ${name} is the day after a hard activity.`;
    }
    if (item.role === "add" && drop && day.iso < item.iso) {
      return `${item.weekday} add day cannot move earlier. Recent drop-back.`;
    }
    if (jogLike(item.role) && streakIf(index) > streakCap) {
      if (besideAdd) return `${from} jog cannot move to ${name}. ${name} is next to ${besideAdd}'s add day.`;
      return `${item.weekday} ${what(item.role)} cannot move to ${name}. That would stack more jog days than the plan.`;
    }
    if (day.iso < today) return `${item.weekday} ${what(item.role)} cannot move to ${name}. ${name} is already past.`;
    return "";
  }

  function canPlace(index: number, item: Item, moving: boolean) {
    const day = baseWeek[index];
    if (!day) return false;
    if (day.iso < today && day.iso !== item.iso) return false;
    if (slots[index].kind !== "off") return false;
    if (!moving) return true;
    if (!available.has(weekdayIndex(day.iso)) || hard.has(weekdayIndex(day.iso))) return false;
    if (item.role === "str") {
      if (prefs.strength === "off" && baseWeek[index].kind !== "off" && baseWeek[index].kind !== "str") return false;
      return true;
    }
    if (item.role === "walk") return true;
    if (jogLike(item.role) && hard.has(weekdayIndex(day.iso))) return false;
    if (item.role === "add" || item.session.startsWith("Hold. No add")) {
      if (drop && day.iso < item.iso) return false;
      if (item.role === "add" && (neighborJog(index) || dayAfterHard(day.iso))) return false;
    }
    if (jogLike(item.role) && streakIf(index) > streakCap) return false;
    return true;
  }

  function put(index: number, item: Item) {
    const day = baseWeek[index];
    const moved = day.iso !== item.iso;
    slots[index] = {
      kind: item.kind,
      session: item.session,
      cap: item.cap,
      strength: item.strength,
      movedFrom: moved ? item.weekday : "",
      note: moved ? `Moved from ${item.weekday}.` : "",
    };
    taken[index] = jogLike(item.role);
    if (moved) {
      const busy = available.has(item.wd) ? "" : ` ${item.weekday} is busy.`;
      changes.push(`${item.weekday} ${what(item.role)} moved to ${NAMES[weekdayIndex(day.iso)]}.${busy}`);
    }
  }

  function park(item: Item): string | null {
    const from = baseWeek.findIndex((day) => day.iso === item.iso);
    if (item.iso < today) {
      if (from >= 0) put(from, item);
      return null;
    }
    const originFree = from >= 0 && available.has(item.wd) && !hard.has(item.wd) && slots[from].kind === "off";
    if (originFree && canPlace(from, item, false)) {
      put(from, item);
      return null;
    }
    let blocked = "";
    for (let dist = 1; dist < baseWeek.length; dist += 1) {
      const later = from + dist;
      const earlier = from - dist;
      if (later < baseWeek.length && canPlace(later, item, true)) {
        put(later, item);
        return null;
      }
      if (!blocked && later < baseWeek.length) blocked = blockReason(later, item);
      if (item.role === "add" && drop) continue;
      if (earlier >= 0 && canPlace(earlier, item, true)) {
        put(earlier, item);
        return null;
      }
      if (!blocked && earlier >= 0) blocked = blockReason(earlier, item);
    }
    return blocked;
  }

  const queue = [...past, ...future];
  const stayed = queue.filter((item) => item.iso < today || (available.has(item.wd) && !hard.has(item.wd)));
  const movers = queue.filter((item) => !stayed.includes(item));
  const order = [...stayed, ...movers];
  const missed: Item[] = [];
  for (const item of order) {
    const failed = park(item);
    if (failed === null) continue;
    if (item.role === "add") {
      const hold: Item = {
        ...item,
        role: "jog",
        kind: "run",
        session: "Hold. No add this week. Not enough spaced days.",
      };
      if (!changes.includes("Hold. No add this week. Not enough spaced days.")) {
        changes.push("Hold. No add this week. Not enough spaced days.");
      }
      const holdFailed = park(hold);
      if (holdFailed !== null) {
        if (holdFailed && !changes.includes(holdFailed)) changes.push(holdFailed);
        missed.push(hold);
      }
      continue;
    }
    if (failed && !changes.includes(failed)) changes.push(failed);
    if (item.role === "walk") {
      const line = `${item.weekday} walk dropped. Not enough days.`;
      if (!changes.includes(line)) changes.push(line);
    }
    if (item.role === "str" && !changes.includes("Do the strength list at home, 15 min, any day.")) {
      changes.push("Do the strength list at home, 15 min, any day.");
    }
    missed.push(item);
  }
  for (const item of droppedJogs) {
    const from = baseWeek.findIndex((day) => day.iso === item.iso);
    let blocked = "";
    for (let dist = 1; dist < baseWeek.length && !blocked; dist += 1) {
      for (const index of [from + dist, from - dist]) {
        if (blocked || index < 0 || index >= baseWeek.length) continue;
        blocked = blockReason(index, item);
      }
    }
    if (!blocked || changes.includes(blocked)) continue;
    const skipAt = changes.findIndex((line) => line.includes("is skipped"));
    if (skipAt >= 0) changes.splice(skipAt, 0, blocked);
    else changes.push(blocked);
  }
  if (missed.some((item) => item.role === "jog" || item.role === "add") && skipped <= 0) {
    const count = missed.filter((item) => item.role === "jog" || item.role === "add").length;
    changes.push(skipNote(count));
  }

  if (prefs.strength === "with") {
    for (const slot of slots) {
      if ((slot.kind === "run" || slot.kind === "add") && (slot.strength === "No" || slot.strength === "—")) {
        slot.strength = "Yes, before";
      }
    }
  }

  if (prefs.extraWalk) {
    const offIndexes = slots.map((slot, index) => (slot.kind === "off" ? index : -1)).filter((index) => index >= 0);
    let offLeft = offIndexes.length;
    let added = 0;
    for (const index of offIndexes) {
      const day = baseWeek[index];
      if (day.iso < today) continue;
      if (!available.has(weekdayIndex(day.iso)) || hard.has(weekdayIndex(day.iso))) continue;
      if (offLeft - 1 < 1) continue;
      slots[index] = {
        kind: "walk",
        session: "Optional easy walk, 15 min, flat.",
        cap: "15 min. Flat.",
        strength: "No",
        movedFrom: "",
        note: "",
      };
      offLeft -= 1;
      added += 1;
    }
    if (added) changes.push("Extra days are walks so the knee keeps its rest.");
  }

  const days: Record<string, Slot> = {};
  baseWeek.forEach((day, index) => {
    days[day.iso] = slots[index];
  });
  return { days, changes };
}
