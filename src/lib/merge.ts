import type { Log } from "./logs";
import type { Prefs } from "./prefs";
import type { WeekPlan } from "./weeks";

export type Logs = Record<string, Log>;
export type Weeks = Record<string, WeekPlan>;

function stamp(t: number | undefined) {
  return t ?? 0;
}

export function mergeLogs(local: Logs, server: Logs | undefined) {
  const out: Logs = { ...local };
  for (const [iso, remote] of Object.entries(server ?? {})) {
    const here = out[iso];
    if (!here || stamp(remote.t) > stamp(here.t)) out[iso] = remote;
  }
  return out;
}

export function mergePrefs(local: Prefs | null, server: Prefs | null | undefined) {
  if (!local) return server ?? null;
  if (!server) return local;
  return stamp(server.t) > stamp(local.t) ? server : local;
}

export function mergeWeeks(local: Weeks, server: Weeks | undefined) {
  const out: Weeks = { ...local };
  for (const [monday, remote] of Object.entries(server ?? {})) {
    const here = out[monday];
    if (!here || stamp(remote.t) > stamp(here.t)) out[monday] = remote;
  }
  return out;
}

export function stateIsEmpty(logs: Logs, prefs: Prefs | null, weeks: Weeks) {
  const savedPrefs = prefs != null && prefs.t > 0;
  return Object.keys(logs).length === 0 && !savedPrefs && Object.keys(weeks).length === 0;
}
