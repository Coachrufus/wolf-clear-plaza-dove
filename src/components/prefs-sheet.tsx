import { useEffect, useState, type ReactNode } from "react";
import { DAY_LABEL, DAY_ORDER } from "@/lib/fit-week";
import {
  SURFACE_TIP,
  type Activity,
  type Prefs,
  type StrengthMode,
  type Surface,
  type TimeOfDay,
} from "@/lib/prefs";
import { ago, linkSync, loadSync, registerSync, syncLine, syncNow, syncOff, type SyncMeta } from "@/lib/sync";

export function PrefsSheet({
  prefs,
  syncFocus,
  onChange,
  onClose,
}: {
  prefs: Prefs;
  syncFocus: boolean;
  onChange: (prefs: Prefs) => void;
  onClose: () => void;
}) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  function patch(partial: Partial<Prefs>) {
    onChange({ ...prefs, ...partial });
  }

  return (
    <div className="sheet-in fixed inset-0 z-40 mx-auto max-w-md overflow-y-auto bg-paper text-ink">
      <header className="sticky top-0 z-10 flex items-center justify-between bg-navy px-5 pb-4 text-card pt-[calc(env(safe-area-inset-top)+1.5rem)]">
        <h2 className="font-display text-3xl font-bold">Preferences</h2>
        <button type="button" className="h-11 px-2 text-base font-bold" onClick={onClose}>
          Done
        </button>
      </header>
      <div className="space-y-6 px-4 py-4 pb-16">
        <Section title="Usual workout days">
          <Chips
            value={prefs.usual}
            onChange={(usual) => patch({ usual })}
          />
        </Section>
        <Section title="Days I can never train">
          <p className="text-sm text-silver">Game nights.</p>
          <Chips value={prefs.never} onChange={(never) => patch({ never })} />
        </Section>
        <Section title="Other activities">
          <Activities
            items={prefs.activities}
            onChange={(activities) => patch({ activities })}
          />
        </Section>
        <Section title="Extra days">
          <Toggle
            on={prefs.extraWalk}
            label="Easy walk on extra days"
            onChange={(extraWalk) => patch({ extraWalk })}
          />
        </Section>
        <Section title="Strength">
          <Choice
            value={prefs.strength}
            options={[
              ["plan", "As the plan has it"],
              ["with", "With jog days"],
              ["off", "On off days"],
            ]}
            onChange={(strength) => patch({ strength: strength as StrengthMode })}
          />
        </Section>
        <Section title="Warm-up walk">
          <Choice
            value={String(prefs.warmup)}
            options={[
              ["10", "10 min"],
              ["15", "15 min"],
            ]}
            onChange={(warmup) => patch({ warmup: warmup === "15" ? 15 : 10 })}
          />
        </Section>
        <Section title="Surface">
          <Choice
            value={prefs.surface}
            options={(["Track", "Grass", "Road", "Treadmill"] as Surface[]).map((surface) => [surface, surface])}
            onChange={(surface) => patch({ surface: surface as Surface })}
          />
          <p className="text-sm text-silver">{SURFACE_TIP[prefs.surface]} Hills stay off.</p>
        </Section>
        <Section title="Time of day">
          <Choice
            value={prefs.timeOfDay}
            options={(["Morning", "After school", "Evening"] as TimeOfDay[]).map((time) => [time, time])}
            onChange={(timeOfDay) => patch({ timeOfDay: timeOfDay as TimeOfDay })}
          />
        </Section>
        <CloudSync focus={syncFocus} />
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-2">
      <h3 className="font-display text-xl font-bold">{title}</h3>
      {children}
    </section>
  );
}

function Chips({ value, onChange }: { value: number[]; onChange: (days: number[]) => void }) {
  return (
    <div className="grid grid-cols-7 gap-1">
      {DAY_ORDER.map((day) => (
        <button
          key={day}
          type="button"
          onClick={() => onChange(value.includes(day) ? value.filter((item) => item !== day) : [...value, day])}
          className={`h-11 rounded-lg text-sm font-bold ${value.includes(day) ? "bg-navy text-card" : "bg-card text-ink"}`}
        >
          {DAY_LABEL[day]}
        </button>
      ))}
    </div>
  );
}

function Activities({ items, onChange }: { items: Activity[]; onChange: (items: Activity[]) => void }) {
  const [name, setName] = useState("");
  const [days, setDays] = useState<number[]>([]);
  const [effort, setEffort] = useState<Activity["effort"]>("Hard");

  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <div key={`${item.name}-${index}`} className="flex items-center justify-between rounded-xl bg-card px-3 py-2">
          <p className="text-sm font-semibold">
            {item.name}, {item.days.map((day) => DAY_LABEL[day]).join(" ")}, {item.effort}
          </p>
          <button type="button" className="h-11 px-2 text-sm font-semibold text-red" onClick={() => onChange(items.filter((_, i) => i !== index))}>
            Remove
          </button>
        </div>
      ))}
      <label className="block text-sm font-semibold" htmlFor="activity-name">
        Activity name
      </label>
      <input
        id="activity-name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="e.g. Volleyball practice"
        maxLength={40}
        className="h-11 w-full rounded-lg border border-line bg-card px-3 placeholder:text-silver"
      />
      <Chips value={days} onChange={setDays} />
      <Choice
        value={effort}
        options={[
          ["Light", "Light"],
          ["Hard", "Hard"],
        ]}
        onChange={(value) => setEffort(value as Activity["effort"])}
      />
      <button
        type="button"
        className="h-11 font-semibold text-navy"
        onClick={() => {
          const trimmed = name.trim();
          if (!trimmed || days.length === 0) return;
          onChange([...items, { name: trimmed, days: [...days], effort }]);
          setName("");
          setDays([]);
        }}
      >
        Add activity
      </button>
    </div>
  );
}

function Toggle({ on, label, onChange }: { on: boolean; label: string; onChange: (on: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!on)}
      className="flex h-12 w-full items-center justify-between rounded-xl bg-card px-3 text-left font-semibold"
    >
      {label}
      <span className={`rounded-full px-3 py-1 text-xs font-bold ${on ? "bg-hold text-hold-ink" : "bg-paper text-silver"}`}>
        {on ? "On" : "Off"}
      </span>
    </button>
  );
}

function Choice({
  value,
  options,
  onChange,
}: {
  value: string;
  options: [string, string][];
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(([id, label]) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={`h-11 rounded-lg px-3 text-sm font-bold ${value === id ? "bg-navy text-card" : "bg-card text-ink"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function CloudSync({ focus }: { focus: boolean }) {
  const [meta, setMeta] = useState<SyncMeta | null>(null);
  const [enterCode, setEnterCode] = useState(focus);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const read = () => setMeta(loadSync());
    read();
    window.addEventListener("addie-sync", read);
    return () => window.removeEventListener("addie-sync", read);
  }, []);

  useEffect(() => {
    if (focus) document.getElementById("cloud-sync")?.scrollIntoView();
  }, [focus]);

  async function run(task: () => Promise<unknown>) {
    setBusy(true);
    setError("");
    try {
      await task();
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      setError(message.includes("bad_code") ? "That code did not work. Check the 8 letters and try again." : "Sync failed. Tap to retry.");
    } finally {
      setBusy(false);
    }
  }

  const line = syncLine(meta);

  return (
    <section id="cloud-sync" className="space-y-3 border-t border-line pt-4">
      <h3 className="font-display text-xl font-bold">Cloud sync</h3>
      {!meta?.code && (
        <p className="text-sm text-silver">
          Off. Back up your runs and pain logs so they're safe if your phone resets. Ralph can follow along.
        </p>
      )}
      {!meta?.code && !enterCode && (
        <>
          <button type="button" disabled={busy} className="h-12 w-full bg-navy font-bold text-card disabled:opacity-40" onClick={() => void run(registerSync)}>
            Turn on cloud sync
          </button>
          <button type="button" className="h-11 w-full font-semibold text-navy" onClick={() => setEnterCode(true)}>
            I have a sync code
          </button>
        </>
      )}
      {!meta?.code && enterCode && (
        <>
          <input
            value={code}
            onChange={(event) => setCode(event.target.value.toUpperCase())}
            placeholder="ABCD-2345"
            autoCapitalize="characters"
            autoComplete="off"
            className="h-12 w-full rounded-lg border border-line bg-card px-3 font-display text-2xl tracking-widest"
          />
          <button
            type="button"
            disabled={busy || code.trim().length < 4}
            className="h-12 w-full bg-navy font-bold text-card disabled:opacity-40"
            onClick={() => void run(() => linkSync(code))}
          >
            Link this phone
          </button>
        </>
      )}
      {meta?.code && (
        <>
          <p className="text-center font-display text-4xl font-bold tracking-widest">{meta.code}</p>
          <button
            type="button"
            className="h-11 w-full font-semibold text-navy"
            onClick={() => {
              void navigator.clipboard?.writeText(meta.code).then(() => setCopied(true));
            }}
          >
            {copied ? "Copied" : "Copy"}
          </button>
          <p className="text-sm text-silver">Save this code. It restores your progress on a new phone. Ralph uses it to follow along.</p>
          <p className="text-sm font-semibold">{line || (meta.lastSync ? `Synced ${ago(meta.lastSync)}` : "Saved on this phone. Will sync when online.")}</p>
          <button type="button" disabled={busy} className="h-12 w-full bg-navy font-bold text-card disabled:opacity-40" onClick={() => void run(syncNow)}>
            Sync now
          </button>
          <button
            type="button"
            className="h-11 w-full font-semibold text-navy"
            onClick={() => {
              syncOff();
              setEnterCode(false);
            }}
          >
            Turn off on this phone
          </button>
        </>
      )}
      {error && (
        <button type="button" className="text-sm font-semibold text-red" onClick={() => void run(syncNow)}>
          {error}
        </button>
      )}
    </section>
  );
}
