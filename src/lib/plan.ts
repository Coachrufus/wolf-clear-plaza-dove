export type Kind = "run" | "walk" | "off" | "add" | "stop" | "str";

export type PlanDay = {
  iso: string;
  weekday: string;
  phase: string;
  weekTitle: string;
  session: string;
  cap: string;
  strength: string;
  kind: Kind;
};

const START = "2026-10-07";
const END = "2027-08-05";
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function addDays(iso: string, n: number) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + n));
  return `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth() + 1)}-${pad(dt.getUTCDate())}`;
}

export function weekdayIndex(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function todayChicago() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date());
}

export function formatLong(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function phase(iso: string) {
  if (iso <= "2026-10-11") return "Reset";
  if (iso <= "2026-10-25") return "Hold";
  if (iso <= "2026-11-08") return "Add 1 lap";
  if (iso <= "2026-11-22") return "Add 2nd lap";
  if (iso <= "2026-11-30") return "Thanksgiving";
  if (iso <= "2026-12-31") return "December";
  if (iso <= "2027-01-31") return "January";
  if (iso <= "2027-02-28") return "February";
  if (iso <= "2027-03-31") return "March";
  if (iso <= "2027-05-31") return "Spring";
  if (iso <= "2027-06-30") return "June";
  if (iso <= "2027-07-31") return "July";
  return "August test";
}

function weekTitle(iso: string) {
  if (iso <= "2026-10-11") return "Reset. One test jog. No race.";
  if (iso <= "2026-10-25") return "Hold. Same distance. Do not add.";
  if (iso <= "2026-11-08") return "Add 1 lap on Tuesday only if two weeks are clean.";
  if (iso <= "2026-11-22") return "Add a second lap on Monday. Hold the other days.";
  if (iso <= "2026-11-30") return "Short week. 20 minutes or less.";
  if (iso.startsWith("2026-12")) return "Three easy jogs. Cap 2 miles.";
  if (iso.startsWith("2027-01")) return "Four easy days. Build 2 miles to 3.";
  if (iso.startsWith("2027-02")) return "Hold 3 miles. No speed.";
  if (iso.startsWith("2027-03")) return "One stride day. 4 × 20 seconds.";
  if (iso.startsWith("2027-04") || iso.startsWith("2027-05")) return "Strides only. A meet only if the trainer says quiet.";
  if (iso.startsWith("2027-06")) return "Four run days. Saturday is the long day.";
  if (iso.startsWith("2027-07")) return "Five run days. Long day builds to 5 miles.";
  return "4-mile test on Aug 2. Start fall only if you wake up normal.";
}

const SPECIAL: Record<string, [string, string, string, Kind]> = {
  "2026-10-07": ["Off. Full rest.", "—", "No", "off"],
  "2026-10-08": [
    "Walk or jog. Stop at the first limp.",
    "Cap is last Thursday: 1 mile jog + 1 mile walk. Less if it bites.",
    "Yes, before",
    "run",
  ],
  "2026-10-09": ["Off.", "—", "Only if the knee is quiet", "off"],
  "2026-10-10": ["No race. Not yours unless the trainer clears you.", "—", "No", "stop"],
  "2026-10-11": ["Off.", "—", "No", "off"],
};

function holdSession(): [string, string, string, Kind] {
  return ["Repeat the last clean distance. Walk 10 min first.", "Same as Thu 10/8 stop. Do not add.", "Yes, before", "run"];
}

function optionalWalk(): [string, string, string, Kind] {
  return ["Optional easy walk.", "15 min. Flat.", "No", "walk"];
}

function base(iso: string): [string, string, string, Kind] {
  if (SPECIAL[iso]) return SPECIAL[iso];
  const wd = weekdayIndex(iso);
  if (iso >= "2026-10-14" && iso <= "2026-10-18") {
    if (iso === "2026-10-15" || iso === "2026-10-17") return holdSession();
    if (iso === "2026-10-18") return optionalWalk();
    return ["Off.", "—", "No", "off"];
  }
  if (iso >= "2026-10-19" && iso <= "2026-10-25") {
    if (wd === 2 || wd === 4 || wd === 6) return holdSession();
    if (wd === 0) return optionalWalk();
    return ["Off.", "—", "No", "off"];
  }
  if (iso <= "2026-10-13") {
    if (wd === 1 || wd === 3 || wd === 5) return holdSession();
    if (wd === 6) return optionalWalk();
    return ["Off.", "—", "No", "off"];
  }
  if (iso <= "2026-11-08") {
    if (wd === 2) {
      return ["Add day. One extra lap only if the last 2 weeks were clean.", "Last clean + 1 lap.", "Yes, before", "add"];
    }
    if (wd === 4 || wd === 6) return ["Hold Tuesday’s distance.", "Whatever Tuesday actually was.", "Yes, before", "run"];
    return ["Off.", "—", "No", "off"];
  }
  if (iso <= "2026-11-22") {
    if (wd === 1) return ["Add day. One more lap only if the last 2 weeks were clean.", "Prior cap + 1 lap.", "Yes, before", "add"];
    if (wd === 3 || wd === 5) return ["Hold. Easy jog or walk-jog.", "Monday’s distance.", "Yes, before", "run"];
    if (wd === 0) return ["Optional walk.", "20 min.", "No", "walk"];
    return ["Off.", "—", "No", "off"];
  }
  if (iso <= "2026-11-30") {
    if (iso === "2026-11-26") return ["Off. Thanksgiving.", "—", "No", "off"];
    if (wd === 1 || wd === 3) return ["Easy jog or walk-jog. Short week.", "20 min or less.", "Yes, before", "run"];
    return ["Off.", "—", "No", "off"];
  }
  if (iso <= "2026-12-31") {
    if (wd === 1 || wd === 3 || wd === 5) return ["Easy jog. Flat. Band on.", "Cap 2 miles.", "Yes, before", "run"];
    if (wd === 2 || wd === 4) return ["Strength only. No run.", "—", "Yes. Step-downs if calm.", "str"];
    return ["Off.", "—", "No", "off"];
  }
  if (iso <= "2027-01-31") {
    const week = Math.min(Math.floor((Date.parse(iso) - Date.parse("2027-01-01")) / 86400000 / 7), 4);
    const cap = ["2 miles", "2.5 miles", "2.5 miles", "3 miles", "3 miles"][week];
    if (wd === 1 || wd === 3 || wd === 5 || wd === 0) {
      return [`Easy jog.${wd === 0 ? " Long day." : ""} No repeats.`, cap, "Yes, before", "run"];
    }
    if (wd === 2) return ["Strength. Chair squat if step-downs are clean.", "—", "Yes", "str"];
    return ["Off.", "—", "No", "off"];
  }
  if (iso <= "2027-02-28") {
    if (wd === 1 || wd === 3 || wd === 5 || wd === 0) return ["Easy jog. Hold. No speed.", "3 miles.", "Yes, before", "run"];
    if (wd === 2) return ["Strength only.", "—", "Yes", "str"];
    return ["Off.", "—", "No", "off"];
  }
  if (iso <= "2027-03-31") {
    if (wd === 2) return ["Jog 2 miles. Then 4 × 20 sec smooth. Full walk back.", "Skip strides if any pain.", "Yes, before", "add"];
    if (wd === 1 || wd === 4 || wd === 6) return ["Easy jog.", "3 miles.", "Yes, before", "run"];
    if (wd === 5) return ["Strength only.", "—", "Yes", "str"];
    return ["Off.", "—", "No", "off"];
  }
  if (iso <= "2027-05-31") {
    if (wd === 2) return ["Strides. 4 × 20 sec. No 400s until 4 clean weeks of 3-mile jogs.", "2 miles + strides.", "Yes, before", "add"];
    if (wd === 1 || wd === 4 || wd === 6) {
      return ["Easy jog. A meet only if the trainer says the tendon is quiet.", "3 miles. One race, then two easy days.", "Yes, before", "run"];
    }
    if (wd === 5) return ["Strength only.", "—", "Yes", "str"];
    return ["Off.", "—", "No", "off"];
  }
  if (iso <= "2027-06-30") {
    const week = Math.min(Math.floor((Date.parse(iso) - Date.parse("2027-06-01")) / 86400000 / 7), 4);
    const long = ["3 miles", "3.5 miles", "4 miles", "4 miles", "4 miles"][week];
    if (wd === 6) return ["Long easy jog.", long, "Yes, before", "add"];
    if (wd === 1 || wd === 3 || wd === 5) return ["Easy jog.", "3 miles.", "Yes, before", "run"];
    if (wd === 2) return ["Strength. 6 × 20 sec strides only if jog days are clean.", "Strides optional.", "Yes", "str"];
    return ["Off.", "—", "No", "off"];
  }
  if (iso <= "2027-07-31") {
    const week = Math.min(Math.floor((Date.parse(iso) - Date.parse("2027-07-01")) / 86400000 / 7), 4);
    const long = ["4 miles", "4 miles", "4.5 miles", "5 miles", "5 miles"][week];
    if (wd === 6) return ["Long easy jog.", long, "Yes, before", "add"];
    if (wd === 1 || wd === 3 || wd === 4 || wd === 5) return ["Easy jog.", "3 miles. Drop to 2 if ankles talk.", "Yes, before", "run"];
    if (wd === 2) return ["Strength. 6 × 20 sec strides after, if clean.", "Strides after.", "Yes", "str"];
    return ["Off.", "—", "No", "off"];
  }
  if (iso === "2027-08-02") return ["Test jog. 4 miles easy. This is the fall gate.", "4 miles. Stop if it bites.", "Yes, before", "add"];
  if (iso === "2027-08-03") return ["Morning check. Normal means you can start when Coach says.", "Walk only.", "No", "stop"];
  if (wd === 1 || wd === 3 || wd === 5) return ["Easy jog. No hero week.", "3 miles.", "Yes, before", "run"];
  return ["Off.", "—", "No", "off"];
}

function build(): PlanDay[] {
  const out: PlanDay[] = [];
  for (let iso = START; iso <= END; iso = addDays(iso, 1)) {
    const [session, cap, strength, kind] = base(iso);
    out.push({
      iso,
      weekday: DAYS[weekdayIndex(iso)],
      phase: phase(iso),
      weekTitle: weekTitle(iso),
      session,
      cap,
      strength,
      kind,
    });
  }
  return out;
}

export const PLAN: PlanDay[] = build();

export function dayByIso(iso: string) {
  return PLAN.find((d) => d.iso === iso);
}

export function mondayOf(iso: string) {
  const wd = weekdayIndex(iso);
  return addDays(iso, wd === 0 ? -6 : 1 - wd);
}

export function weekOf(iso: string) {
  const monday = mondayOf(iso);
  return PLAN.filter((d) => d.iso >= monday && d.iso <= addDays(monday, 6));
}
