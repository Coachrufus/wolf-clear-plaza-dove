import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fitWeek, weekSummary } from "./fit-week.ts";
import { mergeLogs, mergePrefs, mergeWeeks } from "./merge.ts";
import { weekOf } from "./plan.ts";
import { DEFAULT_PREFS } from "./prefs.ts";
import type { WeekPlan } from "./weeks.ts";

const prefs = { ...DEFAULT_PREFS, extraWalk: true as const };

function kinds(monday: string, available: number[], today: string) {
  const fit = fitWeek(weekOf(monday), available, prefs, {}, today);
  const rows = weekOf(monday).map((day) => {
    const slot = fit.days[day.iso];
    return `${day.iso} ${day.weekday} ${slot.kind} ${slot.session}`;
  });
  return { fit, rows };
}

describe("fitWeek", () => {
  it("keeps Nov 9 sessions when Tuesday is busy", () => {
    const { fit, rows } = kinds("2026-11-09", [0, 1, 3, 4, 5, 6], "2026-11-10");
    assert.equal(fit.days["2026-11-09"].kind, "add");
    assert.equal(fit.days["2026-11-11"].kind, "run");
    assert.equal(fit.days["2026-11-13"].kind, "run");
    assert.equal(fit.days["2026-11-10"].kind, "off");
    assert.equal(fit.days["2026-11-09"].cap, weekOf("2026-11-09").find((day) => day.iso === "2026-11-09")?.cap);
    assert.ok(!fit.changes.some((line) => line.includes("moved")));
    assert.ok(rows.length === 7);
  });

  it("drops to the two days she picked for Nov 16", () => {
    const { fit } = kinds("2026-11-16", [1, 3], "2026-11-10");
    const placed = Object.values(fit.days).filter((slot) => slot.kind === "run" || slot.kind === "add");
    assert.ok(placed.length <= 2);
    assert.equal(placed.filter((slot) => slot.kind === "add").length, 0);
    assert.ok(fit.changes.some((line) => line.includes("1 jog is skipped")));
    assert.ok(fit.changes.some((line) => line.includes("Not enough spaced days")));
    const flags = weekOf("2026-11-16").map((day) => fit.days[day.iso].kind === "run" || fit.days[day.iso].kind === "add");
    for (let i = 1; i < flags.length; i += 1) assert.ok(!(flags[i] && flags[i - 1]));
  });

  it("turns spare January days into walks and keeps one day off", () => {
    const { fit } = kinds("2027-01-04", [0, 1, 2, 3, 4, 5, 6], "2026-11-10");
    const base = weekOf("2027-01-04");
    for (const day of base) {
      if (day.kind === "run" || day.kind === "add" || day.kind === "str") {
        assert.equal(fit.days[day.iso].cap, day.cap);
        assert.equal(fit.days[day.iso].kind, day.kind);
      }
    }
    const offs = Object.values(fit.days).filter((slot) => slot.kind === "off");
    const walks = Object.values(fit.days).filter((slot) => slot.session === "Optional easy walk, 15 min, flat.");
    assert.ok(offs.length >= 1);
    assert.ok(walks.length >= 1);
    assert.ok(fit.changes.some((line) => line === "Extra days are walks so the knee keeps its rest."));
  });

  it("uses one jog count from the trainer plan", () => {
    const days = weekOf("2026-11-16");
    assert.equal(weekSummary(days), "This week: 3 jogs (1 add day), 1 walk.");
    const fit = fitWeek(days, [1, 3], prefs, {}, "2026-11-10");
    assert.ok(fit.changes.some((line) => line.startsWith("Your plan has 3 jogs (1 add day).")));
  });

  it("keeps a picked optional walk and notes one that does not fit", () => {
    const kept = fitWeek(weekOf("2026-11-16"), [1, 3, 0], prefs, {}, "2026-11-10");
    assert.equal(kept.days["2026-11-22"].kind, "walk");
    assert.equal(kept.days["2026-11-22"].session, "Optional walk.");
    assert.ok(!kept.changes.some((line) => line.includes("walk dropped")));

    const dropped = fitWeek(weekOf("2026-11-16"), [1, 3], prefs, {}, "2026-11-10");
    assert.equal(dropped.days["2026-11-22"].kind, "off");
    assert.ok(dropped.changes.some((line) => line === "Sun walk dropped. Not enough days."));
  });

  it("says why this week's Friday jog cannot move onto Tuesday", () => {
    const fit = fitWeek(weekOf("2026-11-09"), [1, 2, 3, 0], prefs, {}, "2026-11-11");
    assert.ok(
      fit.changes.some((line) => line === "Friday jog cannot move to Tuesday. Tuesday is next to Monday's add day."),
    );
    assert.ok(fit.changes.some((line) => line.includes("1 jog is skipped")));
    assert.equal(fit.days["2026-11-10"].kind, "off");
  });

  it("says when a jog cannot sit next to an add day", () => {
    const fit = fitWeek(weekOf("2026-11-16"), [1, 2, 4], prefs, {}, "2026-11-10");
    assert.ok(fit.changes.some((line) => line.includes("next to Monday's add day")));
    assert.ok(fit.changes.some((line) => line.includes("cannot move")));
  });

  it("does not move an add earlier after a drop-back", () => {
    const fit = fitWeek(weekOf("2026-11-16"), [1, 2, 3, 4, 5, 6, 0], prefs, {
      "2026-11-14": { painDuring: 5, painMorning: 1, t: 1 },
    }, "2026-11-10");
    assert.ok(fit.changes.some((line) => line.startsWith("Recent drop-back")));
    const add = weekOf("2026-11-16").find((day) => fit.days[day.iso].kind === "add");
    if (add) assert.ok(add.iso >= "2026-11-16");
  });
});

describe("merge", () => {
  it("keeps the newer stamp and never drops a local-only day", () => {
    const logs = mergeLogs(
      { "2026-11-10": { painDuring: 1, painMorning: 0 } },
      { "2026-11-10": { painDuring: 4, painMorning: 0, t: 5 }, "2026-11-11": { painDuring: 1, painMorning: 1, t: 2 } },
    );
    assert.equal(logs["2026-11-10"].painDuring, 4);
    assert.equal(logs["2026-11-11"].painDuring, 1);

    const weeks = mergeWeeks(
      { "2026-11-09": { available: [1], days: {}, changes: [], accepted: true, t: 9 } as WeekPlan },
      { "2026-11-09": { available: [2], days: {}, changes: [], accepted: true, t: 3 } },
    );
    assert.deepEqual(weeks["2026-11-09"].available, [1]);

    const prefs = mergePrefs({ ...DEFAULT_PREFS, t: 1, warmup: 10 }, { ...DEFAULT_PREFS, t: 4, warmup: 15 });
    assert.equal(prefs?.warmup, 15);
  });
});
