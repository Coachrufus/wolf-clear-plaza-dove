import { useEffect, useState } from "react";
import { loadLogs, replaceLogs, type Log } from "./logs";
import { mergeLogs, mergePrefs, mergeWeeks, stateIsEmpty } from "./merge";
import { loadPrefs, replacePrefs, type Prefs } from "./prefs";
import { loadWeeks, writeWeeks } from "./weeks";

export const BACKEND_URL =
  "https://script.google.com/macros/s/AKfycbxxt-K3ebgsvtntlDGWvzp1dLj75NFFf4Jg7jcDs-KNNe4MruPhDQbitNZAXrdQXHUNSQ/exec";

const SYNC_KEY = "nvhs-addie-sync-v1";
const BACKUP_KEY = "nvhs-addie-sync-code-backup";
const APP_VERSION = "2";

export type SyncMeta = {
  code: string;
  deviceId: string;
  lastSync: number | null;
  pending: boolean;
};

export type SyncState = {
  logs?: Record<string, Log>;
  prefs?: Prefs | null;
  weeks?: ReturnType<typeof loadWeeks>;
};

type ApiResult = {
  ok?: boolean;
  error?: string;
  code?: string;
  name?: string;
  state?: SyncState;
  applied?: unknown;
  version?: string;
  athletes?: CoachAthlete[];
};

export type CoachWeek = { week_start: string; done: number; planned: number };
export type CoachLog = {
  iso: string;
  painDuring: number | null;
  painMorning: number | null;
  clean?: boolean;
  drop?: boolean;
  kind?: string;
  note?: string;
};
export type CoachAthlete = {
  name: string;
  code: string;
  last_sync?: string | number;
  clean?: number;
  drop?: number;
  open_mornings?: number;
  clean_streak?: number;
  weeks?: CoachWeek[];
  recent?: CoachLog[];
  this_week?: { available?: number[]; changes?: string[] };
  prefs?: Prefs;
};

let applying = false;
let inflight = false;
let queued = false;
let failed = false;
let timer: number | undefined;

function deviceId() {
  return crypto.randomUUID();
}

export function loadSync(): SyncMeta | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(SYNC_KEY);
    if (raw) {
      const meta = JSON.parse(raw) as SyncMeta;
      if (meta?.code) {
        localStorage.setItem(BACKUP_KEY, meta.code);
        return meta;
      }
    }
  } catch {
    /* keep going to the backup key */
  }
  const code = localStorage.getItem(BACKUP_KEY);
  if (!code) return null;
  const meta: SyncMeta = { code, deviceId: deviceId(), lastSync: null, pending: true };
  localStorage.setItem(SYNC_KEY, JSON.stringify(meta));
  return meta;
}

export function saveSync(meta: SyncMeta | null) {
  if (!meta) {
    localStorage.removeItem(SYNC_KEY);
    localStorage.removeItem(BACKUP_KEY);
  } else {
    localStorage.setItem(SYNC_KEY, JSON.stringify(meta));
    localStorage.setItem(BACKUP_KEY, meta.code);
  }
  window.dispatchEvent(new Event("addie-sync"));
}

export function ago(t: number) {
  const minutes = Math.max(0, Math.round((Date.now() - t) / 60000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;
  return `${Math.round(hours / 24)} days ago`;
}

export function syncLine(meta: SyncMeta | null) {
  if (!meta?.code) return "";
  if (failed) return "Sync failed. Tap to retry.";
  if (meta.pending || (typeof navigator !== "undefined" && navigator.onLine === false)) {
    return "Saved on this phone. Will sync when online.";
  }
  if (meta.lastSync) return `Synced ${ago(meta.lastSync)}`;
  return "Saved on this phone. Will sync when online.";
}

async function post(action: string, data: Record<string, unknown>): Promise<ApiResult> {
  let last: unknown;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const ctrl = new AbortController();
    const timerId = setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(BACKEND_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action, ...data }),
        signal: ctrl.signal,
      });
      const text = await res.text();
      try {
        return JSON.parse(text) as ApiResult;
      } catch {
        return { ok: false, error: "bad_response" };
      }
    } catch (error) {
      last = error;
    } finally {
      clearTimeout(timerId);
    }
  }
  throw last instanceof Error ? last : new Error("sync failed");
}

function applyState(state: SyncState | undefined) {
  const localLogs = loadLogs();
  const localPrefs = loadPrefs();
  const savedPrefs = localPrefs.t > 0 ? localPrefs : null;
  const localWeeks = loadWeeks();
  const logs = mergeLogs(localLogs, state?.logs);
  const prefs = mergePrefs(savedPrefs, state?.prefs);
  const weeks = mergeWeeks(localWeeks, state?.weeks);
  applying = true;
  replaceLogs(logs);
  replacePrefs(prefs);
  writeWeeks(weeks);
  applying = false;
  return { logs, prefs, weeks };
}

async function persistStorage() {
  try {
    await navigator.storage?.persist?.();
  } catch {
    /* the phone can still keep local data */
  }
}

export async function syncNow() {
  if (inflight) {
    queued = true;
    return;
  }
  inflight = true;
  try {
    do {
      queued = false;
      await syncOnce();
    } while (queued);
  } finally {
    inflight = false;
  }
}

async function syncOnce() {
  const meta = loadSync();
  if (!meta?.code) return;
  const online = typeof navigator === "undefined" || navigator.onLine !== false;
  if (!online) {
    saveSync({ ...meta, pending: true });
    return;
  }
  try {
    const pulled = await post("pull", { code: meta.code });
    if (pulled.ok === false && pulled.error) throw new Error(pulled.error);
    const merged = applyState(pulled.state);
    if (stateIsEmpty(merged.logs, merged.prefs, merged.weeks)) {
      failed = false;
      saveSync({ ...meta, pending: false, lastSync: Date.now() });
      return;
    }
    const pushed = await post("push", {
      code: meta.code,
      deviceId: meta.deviceId,
      appVersion: APP_VERSION,
      logs: merged.logs,
      prefs: merged.prefs,
      weeks: merged.weeks,
    });
    if (pushed.ok === false) throw new Error(pushed.error || "push failed");
    if (pushed.state) applyState(pushed.state);
    failed = false;
    saveSync({ ...loadSync()!, pending: false, lastSync: Date.now() });
    window.dispatchEvent(new Event("addie-synced"));
  } catch {
    failed = true;
    const current = loadSync();
    if (current) saveSync({ ...current, pending: true });
  }
}

export function scheduleSync() {
  if (applying) return;
  window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    void syncNow();
  }, 2000);
}

export async function registerSync() {
  const existing = loadSync();
  const id = existing?.deviceId || deviceId();
  const result = await post("register", { name: "Addie", deviceId: id, appVersion: APP_VERSION });
  if (!result.ok || !result.code) throw new Error(result.error || "register failed");
  saveSync({ code: result.code, deviceId: id, lastSync: null, pending: true });
  await persistStorage();
  await syncNow();
  return result.code;
}

export async function linkSync(code: string) {
  const existing = loadSync();
  const id = existing?.deviceId || deviceId();
  const result = await post("link", { code: code.trim() });
  if (result.error === "bad_code" || result.ok === false) {
    throw new Error(result.error || "bad_code");
  }
  saveSync({ code: code.trim(), deviceId: id, lastSync: null, pending: true });
  await persistStorage();
  if (result.state) applyState(result.state);
  await syncNow();
}

export function syncOff() {
  failed = false;
  saveSync(null);
}

export async function coachSummary(coachKey: string) {
  const result = await post("coach_summary", { coachKey });
  if (result.error === "bad_coach_key" || result.ok === false) {
    throw new Error(result.error || "bad_coach_key");
  }
  return result.athletes ?? [];
}

export function useSyncEngine(enabled: boolean) {
  const [meta, setMeta] = useState<SyncMeta | null>(null);
  const [restoring, setRestoring] = useState(false);
  const [line, setLine] = useState("");

  useEffect(() => {
    if (!enabled) return;
    const read = () => {
      const next = loadSync();
      setMeta(next);
      setLine(syncLine(next));
    };
    read();
    const current = loadSync();
    const empty = Object.keys(loadLogs()).length === 0;
    if (current?.code && empty) {
      setRestoring(true);
      void syncNow().finally(() => {
        setRestoring(false);
        read();
      });
    } else if (current?.code) {
      scheduleSync();
    }
    const onSync = () => read();
    const onVisible = () => {
      if (document.visibilityState === "visible") scheduleSync();
    };
    window.addEventListener("addie-sync", onSync);
    window.addEventListener("addie-logs", scheduleSync);
    window.addEventListener("addie-prefs", scheduleSync);
    window.addEventListener("addie-weeks", scheduleSync);
    window.addEventListener("online", scheduleSync);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.removeEventListener("addie-sync", onSync);
      window.removeEventListener("addie-logs", scheduleSync);
      window.removeEventListener("addie-prefs", scheduleSync);
      window.removeEventListener("addie-weeks", scheduleSync);
      window.removeEventListener("online", scheduleSync);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [enabled]);

  return { meta, restoring, line, refresh: readRefresh };

  function readRefresh() {
    const next = loadSync();
    setMeta(next);
    setLine(syncLine(next));
  }
}
