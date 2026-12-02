import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Dumbbell, i as Flag, n as Settings, o as CalendarDays, r as House } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DxI6pH1R.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var START = "2026-10-07";
var END = "2027-08-05";
var DAYS = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
];
function pad(n) {
	return String(n).padStart(2, "0");
}
function addDays(iso, n) {
	const [y, m, d] = iso.split("-").map(Number);
	const dt = new Date(Date.UTC(y, m - 1, d + n));
	return `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth() + 1)}-${pad(dt.getUTCDate())}`;
}
function weekdayIndex(iso) {
	const [y, m, d] = iso.split("-").map(Number);
	return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}
function todayChicago() {
	return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(/* @__PURE__ */ new Date());
}
function formatLong(iso) {
	const [y, m, d] = iso.split("-").map(Number);
	return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
		weekday: "long",
		month: "short",
		day: "numeric",
		timeZone: "UTC"
	});
}
function phase(iso) {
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
function weekTitle(iso) {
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
var SPECIAL = {
	"2026-10-07": [
		"Off. Full rest.",
		"—",
		"No",
		"off"
	],
	"2026-10-08": [
		"Walk or jog. Stop at the first limp.",
		"Cap is last Thursday: 1 mile jog + 1 mile walk. Less if it bites.",
		"Yes, before",
		"run"
	],
	"2026-10-09": [
		"Off.",
		"—",
		"Only if the knee is quiet",
		"off"
	],
	"2026-10-10": [
		"No race. Not yours unless the trainer clears you.",
		"—",
		"No",
		"stop"
	],
	"2026-10-11": [
		"Off.",
		"—",
		"No",
		"off"
	]
};
function holdSession() {
	return [
		"Repeat the last clean distance. Walk 10 min first.",
		"Same as Thu 10/8 stop. Do not add.",
		"Yes, before",
		"run"
	];
}
function optionalWalk() {
	return [
		"Optional easy walk.",
		"15 min. Flat.",
		"No",
		"walk"
	];
}
function base(iso) {
	if (SPECIAL[iso]) return SPECIAL[iso];
	const wd = weekdayIndex(iso);
	if (iso >= "2026-10-14" && iso <= "2026-10-18") {
		if (iso === "2026-10-15" || iso === "2026-10-17") return holdSession();
		if (iso === "2026-10-18") return optionalWalk();
		return [
			"Off.",
			"—",
			"No",
			"off"
		];
	}
	if (iso >= "2026-10-19" && iso <= "2026-10-25") {
		if (wd === 2 || wd === 4 || wd === 6) return holdSession();
		if (wd === 0) return optionalWalk();
		return [
			"Off.",
			"—",
			"No",
			"off"
		];
	}
	if (iso <= "2026-10-13") {
		if (wd === 1 || wd === 3 || wd === 5) return holdSession();
		if (wd === 6) return optionalWalk();
		return [
			"Off.",
			"—",
			"No",
			"off"
		];
	}
	if (iso <= "2026-11-08") {
		if (wd === 2) return [
			"Add day. One extra lap only if the last 2 weeks were clean.",
			"Last clean + 1 lap.",
			"Yes, before",
			"add"
		];
		if (wd === 4 || wd === 6) return [
			"Hold Tuesday’s distance.",
			"Whatever Tuesday actually was.",
			"Yes, before",
			"run"
		];
		return [
			"Off.",
			"—",
			"No",
			"off"
		];
	}
	if (iso <= "2026-11-22") {
		if (wd === 1) return [
			"Add day. One more lap only if the last 2 weeks were clean.",
			"Prior cap + 1 lap.",
			"Yes, before",
			"add"
		];
		if (wd === 3 || wd === 5) return [
			"Hold. Easy jog or walk-jog.",
			"Monday’s distance.",
			"Yes, before",
			"run"
		];
		if (wd === 0) return [
			"Optional walk.",
			"20 min.",
			"No",
			"walk"
		];
		return [
			"Off.",
			"—",
			"No",
			"off"
		];
	}
	if (iso <= "2026-11-30") {
		if (iso === "2026-11-26") return [
			"Off. Thanksgiving.",
			"—",
			"No",
			"off"
		];
		if (wd === 1 || wd === 3) return [
			"Easy jog or walk-jog. Short week.",
			"20 min or less.",
			"Yes, before",
			"run"
		];
		return [
			"Off.",
			"—",
			"No",
			"off"
		];
	}
	if (iso <= "2026-12-31") {
		if (wd === 1 || wd === 3 || wd === 5) return [
			"Easy jog. Flat. Band on.",
			"Cap 2 miles.",
			"Yes, before",
			"run"
		];
		if (wd === 2 || wd === 4) return [
			"Strength only. No run.",
			"—",
			"Yes. Step-downs if calm.",
			"str"
		];
		return [
			"Off.",
			"—",
			"No",
			"off"
		];
	}
	if (iso <= "2027-01-31") {
		const cap = [
			"2 miles",
			"2.5 miles",
			"2.5 miles",
			"3 miles",
			"3 miles"
		][Math.min(Math.floor((Date.parse(iso) - Date.parse("2027-01-01")) / 864e5 / 7), 4)];
		if (wd === 1 || wd === 3 || wd === 5 || wd === 0) return [
			`Easy jog.${wd === 0 ? " Long day." : ""} No repeats.`,
			cap,
			"Yes, before",
			"run"
		];
		if (wd === 2) return [
			"Strength. Chair squat if step-downs are clean.",
			"—",
			"Yes",
			"str"
		];
		return [
			"Off.",
			"—",
			"No",
			"off"
		];
	}
	if (iso <= "2027-02-28") {
		if (wd === 1 || wd === 3 || wd === 5 || wd === 0) return [
			"Easy jog. Hold. No speed.",
			"3 miles.",
			"Yes, before",
			"run"
		];
		if (wd === 2) return [
			"Strength only.",
			"—",
			"Yes",
			"str"
		];
		return [
			"Off.",
			"—",
			"No",
			"off"
		];
	}
	if (iso <= "2027-03-31") {
		if (wd === 2) return [
			"Jog 2 miles. Then 4 × 20 sec smooth. Full walk back.",
			"Skip strides if any pain.",
			"Yes, before",
			"add"
		];
		if (wd === 1 || wd === 4 || wd === 6) return [
			"Easy jog.",
			"3 miles.",
			"Yes, before",
			"run"
		];
		if (wd === 5) return [
			"Strength only.",
			"—",
			"Yes",
			"str"
		];
		return [
			"Off.",
			"—",
			"No",
			"off"
		];
	}
	if (iso <= "2027-05-31") {
		if (wd === 2) return [
			"Strides. 4 × 20 sec. No 400s until 4 clean weeks of 3-mile jogs.",
			"2 miles + strides.",
			"Yes, before",
			"add"
		];
		if (wd === 1 || wd === 4 || wd === 6) return [
			"Easy jog. A meet only if the trainer says the tendon is quiet.",
			"3 miles. One race, then two easy days.",
			"Yes, before",
			"run"
		];
		if (wd === 5) return [
			"Strength only.",
			"—",
			"Yes",
			"str"
		];
		return [
			"Off.",
			"—",
			"No",
			"off"
		];
	}
	if (iso <= "2027-06-30") {
		const long = [
			"3 miles",
			"3.5 miles",
			"4 miles",
			"4 miles",
			"4 miles"
		][Math.min(Math.floor((Date.parse(iso) - Date.parse("2027-06-01")) / 864e5 / 7), 4)];
		if (wd === 6) return [
			"Long easy jog.",
			long,
			"Yes, before",
			"add"
		];
		if (wd === 1 || wd === 3 || wd === 5) return [
			"Easy jog.",
			"3 miles.",
			"Yes, before",
			"run"
		];
		if (wd === 2) return [
			"Strength. 6 × 20 sec strides only if jog days are clean.",
			"Strides optional.",
			"Yes",
			"str"
		];
		return [
			"Off.",
			"—",
			"No",
			"off"
		];
	}
	if (iso <= "2027-07-31") {
		const long = [
			"4 miles",
			"4 miles",
			"4.5 miles",
			"5 miles",
			"5 miles"
		][Math.min(Math.floor((Date.parse(iso) - Date.parse("2027-07-01")) / 864e5 / 7), 4)];
		if (wd === 6) return [
			"Long easy jog.",
			long,
			"Yes, before",
			"add"
		];
		if (wd === 1 || wd === 3 || wd === 4 || wd === 5) return [
			"Easy jog.",
			"3 miles. Drop to 2 if ankles talk.",
			"Yes, before",
			"run"
		];
		if (wd === 2) return [
			"Strength. 6 × 20 sec strides after, if clean.",
			"Strides after.",
			"Yes",
			"str"
		];
		return [
			"Off.",
			"—",
			"No",
			"off"
		];
	}
	if (iso === "2027-08-02") return [
		"Test jog. 4 miles easy. This is the fall gate.",
		"4 miles. Stop if it bites.",
		"Yes, before",
		"add"
	];
	if (iso === "2027-08-03") return [
		"Morning check. Normal means you can start when Coach says.",
		"Walk only.",
		"No",
		"stop"
	];
	if (wd === 1 || wd === 3 || wd === 5) return [
		"Easy jog. No hero week.",
		"3 miles.",
		"Yes, before",
		"run"
	];
	return [
		"Off.",
		"—",
		"No",
		"off"
	];
}
function build() {
	const out = [];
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
			kind
		});
	}
	return out;
}
var PLAN = build();
function mondayOf(iso) {
	const wd = weekdayIndex(iso);
	return addDays(iso, wd === 0 ? -6 : 1 - wd);
}
function weekOf(iso) {
	const monday = mondayOf(iso);
	return PLAN.filter((d) => d.iso >= monday && d.iso <= addDays(monday, 6));
}
var KEY$3 = "nvhs-addie-prefs-v1";
var DEFAULT_PREFS = {
	usual: [],
	never: [],
	activities: [],
	extraWalk: true,
	strength: "plan",
	warmup: 10,
	surface: "Track",
	timeOfDay: "After school",
	t: 0
};
var SURFACE_TIP = {
	Track: "Outer lanes. Flat. No hills.",
	Grass: "Flat grass. Watch the holes. No hills.",
	Road: "Flat road. No camber if you can. No hills.",
	Treadmill: "No incline. Flat. No hills."
};
function todayLine(time) {
	if (time === "Morning") return "Today morning";
	if (time === "Evening") return "Today evening";
	return "Today after school";
}
function hardDays(prefs) {
	const days = /* @__PURE__ */ new Set();
	for (const activity of prefs.activities) {
		if (activity.effort !== "Hard") continue;
		for (const day of activity.days) days.add(day);
	}
	return days;
}
function loadPrefs() {
	if (typeof localStorage === "undefined") return DEFAULT_PREFS;
	try {
		const raw = localStorage.getItem(KEY$3);
		if (!raw) return DEFAULT_PREFS;
		const parsed = JSON.parse(raw);
		return {
			...DEFAULT_PREFS,
			...parsed,
			warmup: parsed.warmup === 15 ? 15 : 10
		};
	} catch {
		return DEFAULT_PREFS;
	}
}
function savePrefs(prefs) {
	const next = {
		...prefs,
		t: Date.now()
	};
	localStorage.setItem(KEY$3, JSON.stringify(next));
	window.dispatchEvent(new Event("addie-prefs"));
	return next;
}
function replacePrefs(prefs) {
	if (!prefs) localStorage.removeItem(KEY$3);
	else localStorage.setItem(KEY$3, JSON.stringify(prefs));
	window.dispatchEvent(new Event("addie-prefs"));
}
function isDrop$1(log) {
	if (!log) return false;
	return log.painDuring != null && log.painDuring > 3 || log.painMorning != null && log.painMorning > 2;
}
var NAMES$2 = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
];
var DAY_ORDER = [
	1,
	2,
	3,
	4,
	5,
	6,
	0
];
var DAY_LABEL = [
	"Su",
	"Mo",
	"Tu",
	"We",
	"Th",
	"Fr",
	"Sa"
];
function roleOf(kind) {
	if (kind === "walk") return "walk";
	if (kind === "str") return "str";
	if (kind === "add") return "add";
	if (kind === "run") return "jog";
	return null;
}
function what(role) {
	if (role === "add") return "add day";
	if (role === "str") return "strength";
	if (role === "walk") return "walk";
	return "jog";
}
function jogLike(role) {
	return role === "jog" || role === "add";
}
function maxStreak(flags) {
	let best = 0;
	let run = 0;
	for (const flag of flags) {
		run = flag ? run + 1 : 0;
		if (run > best) best = run;
	}
	return best;
}
function offSlot() {
	return {
		kind: "off",
		session: "Off.",
		cap: "—",
		strength: "No",
		movedFrom: "",
		note: ""
	};
}
function recentDrop(logs, weekStart) {
	return Object.entries(logs).filter(([iso]) => iso < weekStart).sort((a, b) => a[0] < b[0] ? 1 : -1).slice(0, 7).some(([, log]) => isDrop$1(log));
}
function weekSummary(days) {
	const jogs = days.filter((d) => d.kind === "run").length;
	const adds = days.filter((d) => d.kind === "add").length;
	const strength = days.filter((d) => d.kind === "str").length;
	const walks = days.filter((d) => d.kind === "walk").length;
	const parts = [];
	if (jogs) parts.push(`${jogs} jog${jogs === 1 ? "" : "s"}`);
	if (adds) parts.push(`${adds} add day${adds === 1 ? "" : "s"}`);
	if (strength) parts.push(`${strength} strength`);
	if (walks) parts.push(`${walks} walk${walks === 1 ? "" : "s"}`);
	return `This week: ${parts.join(", ") || "rest"}.`;
}
function prefillDays(days, prefs) {
	const hard = hardDays(prefs);
	const source = prefs.usual.length ? prefs.usual : days.filter((d) => d.kind !== "off").map((d) => weekdayIndex(d.iso));
	return [...new Set(source)].filter((day) => !prefs.never.includes(day) && !hard.has(day));
}
function fitWeek(baseWeek, availableDays, prefs, logs, today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(/* @__PURE__ */ new Date())) {
	const available = new Set(availableDays);
	const hard = hardDays(prefs);
	const drop = recentDrop(logs, baseWeek[0]?.iso ?? today);
	const changes = [];
	if (drop) changes.push("Recent drop-back. Fewer days is fine this week.");
	const originalJog = baseWeek.map((day) => day.kind === "run" || day.kind === "add");
	const streakCap = Math.max(1, maxStreak(originalJog));
	const jogCount = originalJog.filter(Boolean).length;
	let items = [];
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
			role
		});
	}
	if (prefs.strength === "with") {
		if (items.some((item) => item.role === "str")) changes.push("Strength stays with the jog days.");
		items = items.filter((item) => item.role !== "str");
	}
	const past = items.filter((item) => item.iso < today);
	let future = items.filter((item) => item.iso >= today);
	const capacity = baseWeek.filter((day) => day.iso >= today && available.has(weekdayIndex(day.iso)) && !hard.has(weekdayIndex(day.iso))).length;
	let converted = false;
	let guard = 0;
	while (future.length > capacity && guard < 24) {
		guard += 1;
		const walk = future.find((item) => item.role === "walk");
		if (walk) {
			future = future.filter((item) => item !== walk);
			continue;
		}
		const strength = future.find((item) => item.role === "str");
		if (strength) {
			future = future.filter((item) => item !== strength);
			if (!changes.includes("Do the strength list at home, 15 min, any day.")) changes.push("Do the strength list at home, 15 min, any day.");
			continue;
		}
		const add = future.find((item) => item.role === "add");
		if (add && !converted) {
			add.role = "jog";
			add.kind = "run";
			add.session = "Hold. No add this week. Not enough spaced days.";
			converted = true;
			changes.push("Hold. No add this week. Not enough spaced days.");
			continue;
		}
		const jog = [...future].reverse().find((item) => item.role === "jog" || item.role === "add");
		if (jog) {
			future = future.filter((item) => item !== jog);
			continue;
		}
		break;
	}
	const placedJogCount = () => past.filter((item) => jogLike(item.role)).length + future.filter((item) => jogLike(item.role)).length;
	const skipped = jogCount - placedJogCount();
	if (skipped > 0) changes.push(`Your plan has ${jogCount} jog${jogCount === 1 ? "" : "s"}. You picked ${availableDays.length} day${availableDays.length === 1 ? "" : "s"}, so ${skipped} jog${skipped === 1 ? " is" : "s are"} skipped. That is OK.`);
	const slots = baseWeek.map(() => offSlot());
	const taken = slots.map((slot) => slot.kind === "run" || slot.kind === "add");
	const dayAfterHard = (iso) => hard.has(weekdayIndex(addDays(iso, -1)));
	function streakIf(index) {
		return maxStreak(taken.map((flag, i) => flag || i === index));
	}
	function neighborJog(index) {
		return taken[index - 1] || taken[index + 1] || false;
	}
	function canPlace(index, item, moving) {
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
	function put(index, item) {
		const day = baseWeek[index];
		const moved = day.iso !== item.iso;
		slots[index] = {
			kind: item.kind,
			session: item.session,
			cap: item.cap,
			strength: item.strength,
			movedFrom: moved ? item.weekday : "",
			note: moved ? `Moved from ${item.weekday}.` : ""
		};
		taken[index] = jogLike(item.role);
		if (moved) {
			const busy = available.has(item.wd) ? "" : ` ${item.weekday} is busy.`;
			changes.push(`${item.weekday} ${what(item.role)} moved to ${NAMES$2[weekdayIndex(day.iso)]}.${busy}`);
		}
	}
	function park(item) {
		const from = baseWeek.findIndex((day) => day.iso === item.iso);
		if (item.iso < today) {
			if (from >= 0) put(from, item);
			return true;
		}
		if (from >= 0 && available.has(item.wd) && !hard.has(item.wd) && slots[from].kind === "off" && canPlace(from, item, false)) {
			put(from, item);
			return true;
		}
		for (let dist = 1; dist < baseWeek.length; dist += 1) {
			const later = from + dist;
			const earlier = from - dist;
			if (later < baseWeek.length && canPlace(later, item, true)) {
				put(later, item);
				return true;
			}
			if (item.role === "add" && drop) continue;
			if (earlier >= 0 && canPlace(earlier, item, true)) {
				put(earlier, item);
				return true;
			}
		}
		return false;
	}
	const queue = [...past, ...future];
	const stayed = queue.filter((item) => item.iso < today || available.has(item.wd) && !hard.has(item.wd));
	const movers = queue.filter((item) => !stayed.includes(item));
	const order = [...stayed, ...movers];
	const missed = [];
	for (const item of order) {
		if (park(item)) continue;
		if (item.role === "add") {
			const hold = {
				...item,
				role: "jog",
				kind: "run",
				session: "Hold. No add this week. Not enough spaced days."
			};
			if (!changes.includes("Hold. No add this week. Not enough spaced days.")) changes.push("Hold. No add this week. Not enough spaced days.");
			if (!park(hold)) missed.push(hold);
			continue;
		}
		if (item.role === "str" && !changes.includes("Do the strength list at home, 15 min, any day.")) changes.push("Do the strength list at home, 15 min, any day.");
		missed.push(item);
	}
	if (missed.some((item) => item.role === "jog" || item.role === "add") && skipped <= 0) {
		const count = missed.filter((item) => item.role === "jog" || item.role === "add").length;
		changes.push(`Your plan has ${jogCount} jog${jogCount === 1 ? "" : "s"}. You picked ${availableDays.length} day${availableDays.length === 1 ? "" : "s"}, so ${count} jog${count === 1 ? " is" : "s are"} skipped. That is OK.`);
	}
	if (prefs.strength === "with") {
		for (const slot of slots) if ((slot.kind === "run" || slot.kind === "add") && (slot.strength === "No" || slot.strength === "—")) slot.strength = "Yes, before";
	}
	if (prefs.extraWalk) {
		const offIndexes = slots.map((slot, index) => slot.kind === "off" ? index : -1).filter((index) => index >= 0);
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
				note: ""
			};
			offLeft -= 1;
			added += 1;
		}
		if (added) changes.push("Extra days are walks so the knee keeps its rest.");
	}
	const days = {};
	baseWeek.forEach((day, index) => {
		days[day.iso] = slots[index];
	});
	return {
		days,
		changes
	};
}
var KEY$2 = "nvhs-addie-logs-v1";
function isDrop(log) {
	if (!log) return false;
	return log.painDuring != null && log.painDuring > 3 || log.painMorning != null && log.painMorning > 2;
}
function isClean(log) {
	if (!log || log.painDuring == null || log.painMorning == null) return false;
	return log.painDuring <= 3 && log.painMorning <= 2;
}
function loadLogs() {
	if (typeof localStorage === "undefined") return {};
	try {
		const raw = localStorage.getItem(KEY$2);
		return raw ? JSON.parse(raw) : {};
	} catch {
		return {};
	}
}
function saveLog(iso, log) {
	const all = loadLogs();
	all[iso] = {
		...all[iso],
		painDuring: log.painDuring,
		painMorning: log.painMorning,
		t: Date.now()
	};
	localStorage.setItem(KEY$2, JSON.stringify(all));
	window.dispatchEvent(new Event("addie-logs"));
}
function replaceLogs(next) {
	localStorage.setItem(KEY$2, JSON.stringify(next));
	window.dispatchEvent(new Event("addie-logs"));
}
function useLogs() {
	const [logs, setLogs] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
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
var ACTIVE = [
	"run",
	"add",
	"walk"
];
function resolveDay(day, logs, schedule) {
	let session = day.session;
	let cap = day.cap;
	let kind = day.kind;
	let reason = "";
	const calendar = schedule ?? PLAN;
	const lastDrop = Object.entries(logs).filter(([, log]) => isDrop(log)).map(([iso]) => iso).sort().filter((iso) => iso < day.iso).at(-1);
	const cleansAfter = lastDrop ? Object.entries(logs).filter(([iso, log]) => iso > lastDrop && iso < day.iso && isClean(log)).length : 99;
	if (lastDrop && cleansAfter < 6 && kind === "add") {
		session = "Hold. Do not add. Two clean weeks are not on the log.";
		cap = "Last distance that woke up quiet. No extra lap. No strides.";
		kind = "run";
		reason = "A drop-back is on the log. Add days stay holds until six clean days.";
	}
	const prior = [...calendar].reverse().find((d) => d.iso < day.iso && ACTIVE.includes(d.kind) && logs[d.iso]);
	const last = prior ? logs[prior.iso] : void 0;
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
	return {
		...day,
		session,
		cap,
		kind,
		reason,
		adjusted: reason !== ""
	};
}
function counts(logs) {
	const values = Object.values(logs);
	return {
		clean: values.filter(isClean).length,
		drop: values.filter(isDrop).length,
		open: values.filter((l) => l.painDuring != null && l.painMorning == null).length
	};
}
function stamp(t) {
	return t ?? 0;
}
function mergeLogs(local, server) {
	const out = { ...local };
	for (const [iso, remote] of Object.entries(server ?? {})) {
		const here = out[iso];
		if (!here || stamp(remote.t) > stamp(here.t)) out[iso] = remote;
	}
	return out;
}
function mergePrefs(local, server) {
	if (!local) return server ?? null;
	if (!server) return local;
	return stamp(server.t) > stamp(local.t) ? server : local;
}
function mergeWeeks(local, server) {
	const out = { ...local };
	for (const [monday, remote] of Object.entries(server ?? {})) {
		const here = out[monday];
		if (!here || stamp(remote.t) > stamp(here.t)) out[monday] = remote;
	}
	return out;
}
function stateIsEmpty(logs, prefs, weeks) {
	const savedPrefs = prefs != null && prefs.t > 0;
	return Object.keys(logs).length === 0 && !savedPrefs && Object.keys(weeks).length === 0;
}
var KEY$1 = "nvhs-addie-weeks-v1";
function loadWeeks() {
	if (typeof localStorage === "undefined") return {};
	try {
		const raw = localStorage.getItem(KEY$1);
		return raw ? JSON.parse(raw) : {};
	} catch {
		return {};
	}
}
function writeWeeks(weeks) {
	localStorage.setItem(KEY$1, JSON.stringify(weeks));
	window.dispatchEvent(new Event("addie-weeks"));
}
function acceptWeek(monday, available, days, changes) {
	const all = loadWeeks();
	all[monday] = {
		available,
		days,
		changes,
		accepted: true,
		t: Date.now()
	};
	writeWeeks(all);
}
function refitFuture(prefs) {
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
		weeks[monday] = {
			available,
			days: fit.days,
			changes: fit.changes,
			accepted: true,
			t: Date.now()
		};
		changed = true;
	}
	if (changed) writeWeeks(weeks);
}
function overlayDay(day, weeks) {
	const week = weeks[mondayOf(day.iso)];
	const slot = week?.accepted ? week.days[day.iso] : void 0;
	if (!slot) return day;
	return {
		...day,
		session: slot.session,
		cap: slot.cap,
		strength: slot.strength,
		kind: slot.kind
	};
}
function slotFor(iso, weeks) {
	return weeks[mondayOf(iso)]?.accepted ? weeks[mondayOf(iso)].days[iso] : void 0;
}
var BACKEND_URL = "https://script.google.com/macros/s/AKfycbxxt-K3ebgsvtntlDGWvzp1dLj75NFFf4Jg7jcDs-KNNe4MruPhDQbitNZAXrdQXHUNSQ/exec";
var SYNC_KEY = "nvhs-addie-sync-v1";
var BACKUP_KEY = "nvhs-addie-sync-code-backup";
var APP_VERSION = "2";
var applying = false;
var inflight = false;
var queued = false;
var failed = false;
var timer;
function deviceId() {
	return crypto.randomUUID();
}
function loadSync() {
	if (typeof localStorage === "undefined") return null;
	try {
		const raw = localStorage.getItem(SYNC_KEY);
		if (raw) {
			const meta = JSON.parse(raw);
			if (meta?.code) {
				localStorage.setItem(BACKUP_KEY, meta.code);
				return meta;
			}
		}
	} catch {}
	const code = localStorage.getItem(BACKUP_KEY);
	if (!code) return null;
	const meta = {
		code,
		deviceId: deviceId(),
		lastSync: null,
		pending: true
	};
	localStorage.setItem(SYNC_KEY, JSON.stringify(meta));
	return meta;
}
function saveSync(meta) {
	if (!meta) {
		localStorage.removeItem(SYNC_KEY);
		localStorage.removeItem(BACKUP_KEY);
	} else {
		localStorage.setItem(SYNC_KEY, JSON.stringify(meta));
		localStorage.setItem(BACKUP_KEY, meta.code);
	}
	window.dispatchEvent(new Event("addie-sync"));
}
function ago(t) {
	const minutes = Math.max(0, Math.round((Date.now() - t) / 6e4));
	if (minutes < 1) return "just now";
	if (minutes < 60) return `${minutes} min ago`;
	const hours = Math.round(minutes / 60);
	if (hours < 24) return `${hours} hr ago`;
	return `${Math.round(hours / 24)} days ago`;
}
function syncLine(meta) {
	if (!meta?.code) return "";
	if (failed) return "Sync failed. Tap to retry.";
	if (meta.pending || typeof navigator !== "undefined" && navigator.onLine === false) return "Saved on this phone. Will sync when online.";
	if (meta.lastSync) return `Synced ${ago(meta.lastSync)}`;
	return "Saved on this phone. Will sync when online.";
}
async function post(action, data) {
	let last;
	for (let attempt = 0; attempt < 2; attempt += 1) {
		const ctrl = new AbortController();
		const timerId = setTimeout(() => ctrl.abort(), 15e3);
		try {
			const text = await (await fetch(BACKEND_URL, {
				method: "POST",
				headers: { "Content-Type": "text/plain;charset=utf-8" },
				body: JSON.stringify({
					action,
					...data
				}),
				signal: ctrl.signal
			})).text();
			try {
				return JSON.parse(text);
			} catch {
				return {
					ok: false,
					error: "bad_response"
				};
			}
		} catch (error) {
			last = error;
		} finally {
			clearTimeout(timerId);
		}
	}
	throw last instanceof Error ? last : /* @__PURE__ */ new Error("sync failed");
}
function applyState(state) {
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
	return {
		logs,
		prefs,
		weeks
	};
}
async function persistStorage() {
	try {
		await navigator.storage?.persist?.();
	} catch {}
}
async function syncNow() {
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
	if (!(typeof navigator === "undefined" || navigator.onLine !== false)) {
		saveSync({
			...meta,
			pending: true
		});
		return;
	}
	try {
		const pulled = await post("pull", { code: meta.code });
		if (pulled.ok === false && pulled.error) throw new Error(pulled.error);
		const merged = applyState(pulled.state);
		if (stateIsEmpty(merged.logs, merged.prefs, merged.weeks)) {
			failed = false;
			saveSync({
				...meta,
				pending: false,
				lastSync: Date.now()
			});
			return;
		}
		const pushed = await post("push", {
			code: meta.code,
			deviceId: meta.deviceId,
			appVersion: APP_VERSION,
			logs: merged.logs,
			prefs: merged.prefs,
			weeks: merged.weeks
		});
		if (pushed.ok === false) throw new Error(pushed.error || "push failed");
		if (pushed.state) applyState(pushed.state);
		failed = false;
		saveSync({
			...loadSync(),
			pending: false,
			lastSync: Date.now()
		});
		window.dispatchEvent(new Event("addie-synced"));
	} catch {
		failed = true;
		const current = loadSync();
		if (current) saveSync({
			...current,
			pending: true
		});
	}
}
function scheduleSync() {
	if (applying) return;
	window.clearTimeout(timer);
	timer = window.setTimeout(() => {
		syncNow();
	}, 2e3);
}
async function registerSync() {
	const id = loadSync()?.deviceId || deviceId();
	const result = await post("register", {
		name: "Addie",
		deviceId: id,
		appVersion: APP_VERSION
	});
	if (!result.ok || !result.code) throw new Error(result.error || "register failed");
	saveSync({
		code: result.code,
		deviceId: id,
		lastSync: null,
		pending: true
	});
	await persistStorage();
	await syncNow();
	return result.code;
}
async function linkSync(code) {
	const id = loadSync()?.deviceId || deviceId();
	const result = await post("link", { code: code.trim() });
	if (result.error === "bad_code" || result.ok === false) throw new Error(result.error || "bad_code");
	saveSync({
		code: code.trim(),
		deviceId: id,
		lastSync: null,
		pending: true
	});
	await persistStorage();
	if (result.state) applyState(result.state);
	await syncNow();
}
function syncOff() {
	failed = false;
	saveSync(null);
}
async function coachSummary(coachKey) {
	const result = await post("coach_summary", { coachKey });
	if (result.error === "bad_coach_key" || result.ok === false) throw new Error(result.error || "bad_coach_key");
	return result.athletes ?? [];
}
function useSyncEngine(enabled) {
	const [meta, setMeta] = (0, import_react.useState)(null);
	const [restoring, setRestoring] = (0, import_react.useState)(false);
	const [line, setLine] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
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
			syncNow().finally(() => {
				setRestoring(false);
				read();
			});
		} else if (current?.code) scheduleSync();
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
	return {
		meta,
		restoring,
		line,
		refresh: readRefresh
	};
	function readRefresh() {
		const next = loadSync();
		setMeta(next);
		setLine(syncLine(next));
	}
}
var KEY = "nvhs-addie-coach-v1";
var NAMES$1 = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
];
function CoachView() {
	const [coachKey, setCoachKey] = (0, import_react.useState)("");
	const [saved, setSaved] = (0, import_react.useState)(false);
	const [athletes, setAthletes] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const startY = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		const stored = localStorage.getItem(KEY) ?? "";
		setCoachKey(stored);
		setSaved(Boolean(stored));
		if (stored) load(stored);
	}, []);
	async function load(key) {
		setLoading(true);
		setError("");
		try {
			const rows = await coachSummary(key);
			localStorage.setItem(KEY, key);
			setSaved(true);
			setAthletes(rows);
		} catch (err) {
			if ((err instanceof Error ? err.message : "").includes("bad_coach_key")) {
				localStorage.removeItem(KEY);
				setSaved(false);
				setCoachKey("");
				setAthletes(null);
				setError("Wrong key");
			} else setError("Could not load.");
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-dvh max-w-md bg-paper pb-10 text-ink",
		onTouchStart: (event) => {
			startY.current = event.touches[0]?.clientY ?? 0;
		},
		onTouchEnd: (event) => {
			const end = event.changedTouches[0]?.clientY ?? 0;
			if (saved && end - startY.current > 70 && window.scrollY < 8) load(localStorage.getItem(KEY) ?? "");
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "bg-navy px-5 pb-5 text-card pt-[calc(env(safe-area-inset-top)+1.5rem)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-sm tracking-[0.18em] text-silver",
				children: "NORTH VERMILION PATRIOTS"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-4xl font-bold",
					children: "Coach"
				}), saved && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 px-2 font-bold",
					onClick: () => void load(localStorage.getItem(KEY) ?? coachKey),
					children: "Refresh"
				})]
			})]
		}), !saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "space-y-3 px-4 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-sm font-semibold",
					htmlFor: "coach-key",
					children: "Coach key"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "coach-key",
					value: coachKey,
					onChange: (event) => setCoachKey(event.target.value),
					autoComplete: "off",
					className: "h-12 w-full rounded-lg border border-line bg-card px-3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: !coachKey.trim() || loading,
					className: "h-12 w-full bg-navy font-bold text-card disabled:opacity-40",
					onClick: () => void load(coachKey.trim()),
					children: "Open"
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-red",
					children: error
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "space-y-3 px-4 py-4",
			children: [
				loading && athletes == null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-silver",
					children: "Loading."
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-red",
					children: error
				}),
				athletes?.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: "No athletes yet."
				}),
				athletes?.map((athlete) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AthleteCard, { athlete }, athlete.code || athlete.name))
			]
		})]
	});
}
function AthleteCard({ athlete }) {
	const weeks = (athlete.weeks ?? []).slice(-8);
	const max = Math.max(1, ...weeks.map((week) => Math.max(week.planned || 0, week.done || 0)));
	const logs = [...athlete.recent ?? []].sort((a, b) => a.iso < b.iso ? 1 : -1).slice(0, 14);
	const days = (athlete.this_week?.available ?? []).map((day) => NAMES$1[day] ?? String(day)).join(", ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "space-y-3 rounded-2xl border border-line bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-bold",
				children: athlete.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-silver",
				children: ["Last synced ", formatCentral(athlete.last_sync)]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm font-semibold",
				children: [
					athlete.clean_streak ?? 0,
					" clean in a row · ",
					athlete.clean ?? 0,
					" clean · ",
					athlete.drop ?? 0,
					" drop-back",
					(athlete.drop ?? 0) === 1 ? "" : "s",
					" · ",
					athlete.open_mornings ?? 0,
					" mornings not logged"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-xl font-bold",
					children: "This week"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: days || "No days chosen."
				}),
				(athlete.this_week?.changes ?? []).map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-silver",
					children: line
				}, line))
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-xl font-bold",
					children: "Eight weeks"
				}),
				weeks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-silver",
					children: "No weeks yet."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
					viewBox: `0 0 ${weeks.length * 20} 72`,
					className: "mt-2 h-20 w-full",
					role: "img",
					"aria-label": "Done versus planned",
					children: weeks.map((week, index) => {
						const planned = (week.planned || 0) / max * 56;
						const done = (week.done || 0) / max * 56;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							x: index * 20 + 2,
							y: 60 - planned,
							width: "14",
							height: planned,
							fill: "#8b949c"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							x: index * 20 + 4,
							y: 60 - done,
							width: "10",
							height: done,
							fill: "#002244"
						})] }, week.week_start || index);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-silver",
					children: "Navy is done. Silver is planned."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-xl font-bold",
					children: "Last 14 logs"
				}),
				logs.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-silver",
					children: "None yet."
				}),
				logs.map((log) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 flex items-center justify-between gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						log.iso.slice(5),
						" · during ",
						log.painDuring ?? "—",
						" · morning ",
						log.painMorning ?? "—"
					] }), log.drop && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full bg-red-soft px-2 py-1 text-xs font-bold text-red",
						children: "Drop-back"
					})]
				}, log.iso))
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-silver",
				children: prefsSummary(athlete.prefs)
			})
		]
	});
}
function prefsSummary(prefs) {
	if (!prefs) return "No preferences yet.";
	const usual = prefs.usual?.length ? prefs.usual.map((day) => NAMES$1[day] ?? DAY_LABEL[day]).join(" ") : "Plan days";
	const activities = (prefs.activities ?? []).map((item) => `${item.name}, ${item.days.map((day) => NAMES$1[day] ?? "").join(" ")}, ${item.effort}`).join(". ");
	return `Usual: ${usual}.${activities ? ` ${activities}.` : ""}`;
}
function formatCentral(value) {
	if (value == null || value === "") return "not yet";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "not yet";
	return new Intl.DateTimeFormat("en-US", {
		timeZone: "America/Chicago",
		month: "short",
		day: "numeric",
		hour: "numeric",
		minute: "2-digit"
	}).format(date);
}
var NAMES = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
];
var ORDER = [
	1,
	2,
	3,
	4,
	5,
	6,
	0
];
function PlanMyWeek({ days, prefs, logs, stale, onAccept }) {
	const monday = days[0]?.iso ?? "";
	const [step, setStep] = (0, import_react.useState)(1);
	const [picks, setPicks] = (0, import_react.useState)(() => prefillDays(days, prefs));
	const [fit, setFit] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setPicks(prefillDays(days, prefs));
		setStep(1);
		setFit(null);
	}, [monday, prefs.t]);
	function toggle(day) {
		setPicks((current) => current.includes(day) ? current.filter((item) => item !== day) : [...current, day]);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "fade-in rounded-2xl border border-line bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl font-bold",
				children: "Plan my week"
			}),
			stale && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 rounded-xl bg-add px-3 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-add-ink",
					children: "Your settings changed. Re-plan this week?"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-1 h-11 font-bold text-navy",
					onClick: () => setStep(1),
					children: "Re-plan"
				})]
			}),
			step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-silver",
					children: "Days you can train."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 grid grid-cols-7 gap-1",
					children: ORDER.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => toggle(day),
						className: `h-11 rounded-lg text-sm font-bold ${picks.includes(day) ? "bg-navy text-card" : "bg-paper text-ink"}`,
						children: NAMES[day].slice(0, 2)
					}, day))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm font-semibold",
					children: weekSummary(days)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-4 h-12 w-full bg-navy text-base font-bold text-card",
					onClick: () => {
						setFit(fitWeek(days, picks, prefs, logs));
						setStep(2);
					},
					children: "Fit my week"
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-2",
					children: days.map((day) => {
						const slot = fit?.days[day.iso];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-3 border-t border-line pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-10 font-display text-lg font-bold",
								children: NAMES[weekdayIndex(day.iso)]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-semibold",
										children: slot?.session
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm text-silver",
										children: slot?.cap
									}),
									slot?.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm text-navy",
										children: slot.note
									}) : null
								]
							})]
						}, day.iso);
					})
				}),
				fit && fit.changes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-1 text-sm",
					children: fit.changes.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, line))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-4 h-12 w-full bg-navy text-base font-bold text-card",
					onClick: () => fit && onAccept(picks, fit),
					children: "Use this week"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-1 h-11 w-full font-semibold text-navy",
					onClick: () => setStep(1),
					children: "Change days"
				})
			] })
		]
	});
}
function PrefsSheet({ prefs, syncFocus, onChange, onClose }) {
	(0, import_react.useEffect)(() => {
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = previous;
		};
	}, []);
	function patch(partial) {
		onChange({
			...prefs,
			...partial
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "sheet-in fixed inset-0 z-40 mx-auto max-w-md overflow-y-auto bg-paper text-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "sticky top-0 z-10 flex items-center justify-between bg-navy px-5 pb-4 text-card pt-[calc(env(safe-area-inset-top)+1.5rem)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-bold",
				children: "Preferences"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-11 px-2 text-base font-bold",
				onClick: onClose,
				children: "Done"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6 px-4 py-4 pb-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: "Usual workout days",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chips, {
						value: prefs.usual,
						onChange: (usual) => patch({ usual })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					title: "Days I can never train",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-silver",
						children: "Game nights."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chips, {
						value: prefs.never,
						onChange: (never) => patch({ never })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: "Other activities",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activities, {
						items: prefs.activities,
						onChange: (activities) => patch({ activities })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: "Extra days",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						on: prefs.extraWalk,
						label: "Easy walk on extra days",
						onChange: (extraWalk) => patch({ extraWalk })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: "Strength",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
						value: prefs.strength,
						options: [
							["plan", "As the plan has it"],
							["with", "With jog days"],
							["off", "On off days"]
						],
						onChange: (strength) => patch({ strength })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: "Warm-up walk",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
						value: String(prefs.warmup),
						options: [["10", "10 min"], ["15", "15 min"]],
						onChange: (warmup) => patch({ warmup: warmup === "15" ? 15 : 10 })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					title: "Surface",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
						value: prefs.surface,
						options: [
							"Track",
							"Grass",
							"Road",
							"Treadmill"
						].map((surface) => [surface, surface]),
						onChange: (surface) => patch({ surface })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-silver",
						children: [SURFACE_TIP[prefs.surface], " Hills stay off."]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: "Time of day",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
						value: prefs.timeOfDay,
						options: [
							"Morning",
							"After school",
							"Evening"
						].map((time) => [time, time]),
						onChange: (timeOfDay) => patch({ timeOfDay })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudSync, { focus: syncFocus })
			]
		})]
	});
}
function Section({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-display text-xl font-bold",
			children: title
		}), children]
	});
}
function Chips({ value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-7 gap-1",
		children: DAY_ORDER.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => onChange(value.includes(day) ? value.filter((item) => item !== day) : [...value, day]),
			className: `h-11 rounded-lg text-sm font-bold ${value.includes(day) ? "bg-navy text-card" : "bg-card text-ink"}`,
			children: DAY_LABEL[day]
		}, day))
	});
}
function Activities({ items, onChange }) {
	const [name, setName] = (0, import_react.useState)("");
	const [days, setDays] = (0, import_react.useState)([]);
	const [effort, setEffort] = (0, import_react.useState)("Hard");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between rounded-xl bg-card px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm font-semibold",
					children: [
						item.name,
						", ",
						item.days.map((day) => DAY_LABEL[day]).join(" "),
						", ",
						item.effort
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 px-2 text-sm font-semibold text-red",
					onClick: () => onChange(items.filter((_, i) => i !== index)),
					children: "Remove"
				})]
			}, `${item.name}-${index}`)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: name,
				onChange: (event) => setName(event.target.value),
				placeholder: "Volleyball",
				maxLength: 40,
				className: "h-11 w-full rounded-lg border border-line bg-card px-3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chips, {
				value: days,
				onChange: setDays
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
				value: effort,
				options: [["Light", "Light"], ["Hard", "Hard"]],
				onChange: (value) => setEffort(value)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-11 font-semibold text-navy",
				onClick: () => {
					const trimmed = name.trim();
					if (!trimmed || days.length === 0) return;
					onChange([...items, {
						name: trimmed,
						days: [...days],
						effort
					}]);
					setName("");
					setDays([]);
				},
				children: "Add activity"
			})
		]
	});
}
function Toggle({ on, label, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => onChange(!on),
		className: "flex h-12 w-full items-center justify-between rounded-xl bg-card px-3 text-left font-semibold",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `rounded-full px-3 py-1 text-xs font-bold ${on ? "bg-hold text-hold-ink" : "bg-paper text-silver"}`,
			children: on ? "On" : "Off"
		})]
	});
}
function Choice({ value, options, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-2",
		children: options.map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => onChange(id),
			className: `h-11 rounded-lg px-3 text-sm font-bold ${value === id ? "bg-navy text-card" : "bg-card text-ink"}`,
			children: label
		}, id))
	});
}
function CloudSync({ focus }) {
	const [meta, setMeta] = (0, import_react.useState)(null);
	const [enterCode, setEnterCode] = (0, import_react.useState)(focus);
	const [code, setCode] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [copied, setCopied] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const read = () => setMeta(loadSync());
		read();
		window.addEventListener("addie-sync", read);
		return () => window.removeEventListener("addie-sync", read);
	}, []);
	(0, import_react.useEffect)(() => {
		if (focus) document.getElementById("cloud-sync")?.scrollIntoView();
	}, [focus]);
	async function run(task) {
		setBusy(true);
		setError("");
		try {
			await task();
		} catch (err) {
			const message = err instanceof Error ? err.message : "";
			setError(message.includes("bad_code") ? "That code did not work." : "Sync failed. Tap to retry.");
		} finally {
			setBusy(false);
		}
	}
	const line = syncLine(meta);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "cloud-sync",
		className: "space-y-3 border-t border-line pt-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-xl font-bold",
				children: "Cloud sync"
			}),
			!meta?.code && !enterCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: busy,
				className: "h-12 w-full bg-navy font-bold text-card disabled:opacity-40",
				onClick: () => void run(registerSync),
				children: "Turn on cloud sync"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-11 w-full font-semibold text-navy",
				onClick: () => setEnterCode(true),
				children: "I have a sync code"
			})] }),
			!meta?.code && enterCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: code,
				onChange: (event) => setCode(event.target.value.toUpperCase()),
				placeholder: "ABCD-2345",
				autoCapitalize: "characters",
				autoComplete: "off",
				className: "h-12 w-full rounded-lg border border-line bg-card px-3 font-display text-2xl tracking-widest"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: busy || code.trim().length < 4,
				className: "h-12 w-full bg-navy font-bold text-card disabled:opacity-40",
				onClick: () => void run(() => linkSync(code)),
				children: "Link this phone"
			})] }),
			meta?.code && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center font-display text-4xl font-bold tracking-widest",
					children: meta.code
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 w-full font-semibold text-navy",
					onClick: () => {
						navigator.clipboard?.writeText(meta.code).then(() => setCopied(true));
					},
					children: copied ? "Copied" : "Copy"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-silver",
					children: "Save this code. It restores your progress on a new phone. Ralph uses it to follow along."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold",
					children: line || (meta.lastSync ? `Synced ${ago(meta.lastSync)}` : "Saved on this phone. Will sync when online.")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: busy,
					className: "h-12 w-full bg-navy font-bold text-card disabled:opacity-40",
					onClick: () => void run(syncNow),
					children: "Sync now"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 w-full font-semibold text-navy",
					onClick: () => {
						syncOff();
						setEnterCode(false);
					},
					children: "Turn off on this phone"
				})
			] }),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "text-sm font-semibold text-red",
				onClick: () => void run(syncNow),
				children: error
			})
		]
	});
}
var STRENGTH = [
	[
		"1",
		"Trainer patella stretches",
		"As written. No yank into the tendon."
	],
	[
		"2",
		"Calf stretch, knee soft",
		"20 sec each side, twice. No bounce."
	],
	[
		"3",
		"Hip flexor stretch",
		"20 sec each side, twice. Tall chest."
	],
	[
		"4",
		"Wall sit",
		"30 sec, 4 times. Knee about 60°. Not deep."
	],
	[
		"5",
		"Straight-leg calf raise",
		"2 × 10. Three seconds up and down."
	],
	[
		"6",
		"Bent-knee calf raise",
		"2 × 10. Same slow count."
	],
	[
		"7",
		"Single-leg stand",
		"20 sec each side, 3 times."
	],
	[
		"8",
		"Side-lying leg raise",
		"2 × 10 each side. Slow."
	],
	[
		"Dec",
		"Slow step-down",
		"2 × 8 each leg. Only if the tendon is calm."
	],
	[
		"Jan",
		"Single-leg squat to a chair",
		"2 × 6 each leg. Only if step-downs are clean."
	]
];
function usePrefs() {
	const [prefs, setPrefs] = (0, import_react.useState)(DEFAULT_PREFS);
	(0, import_react.useEffect)(() => {
		const read = () => setPrefs(loadPrefs());
		read();
		window.addEventListener("addie-prefs", read);
		window.addEventListener("storage", read);
		return () => {
			window.removeEventListener("addie-prefs", read);
			window.removeEventListener("storage", read);
		};
	}, []);
	return prefs;
}
function useWeeks() {
	const [weeks, setWeeks] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		const read = () => setWeeks(loadWeeks());
		read();
		window.addEventListener("addie-weeks", read);
		window.addEventListener("storage", read);
		return () => {
			window.removeEventListener("addie-weeks", read);
			window.removeEventListener("storage", read);
		};
	}, []);
	return weeks;
}
function Home() {
	const [ready, setReady] = (0, import_react.useState)(false);
	const [coach, setCoach] = (0, import_react.useState)(false);
	const [prefsOpen, setPrefsOpen] = (0, import_react.useState)(false);
	const [syncFocus, setSyncFocus] = (0, import_react.useState)(false);
	const [hideRestore, setHideRestore] = (0, import_react.useState)(true);
	const logs = useLogs();
	const prefs = usePrefs();
	const weeks = useWeeks();
	const { restoring } = useSyncEngine(ready && !coach);
	const today = todayChicago();
	const [tab, setTab] = (0, import_react.useState)("today");
	const [focus, setFocus] = (0, import_react.useState)(today);
	const schedule = (0, import_react.useMemo)(() => PLAN.map((day) => overlayDay(day, weeks)), [weeks]);
	const day = schedule.find((item) => item.iso === focus) ?? schedule[0];
	const resolved = (0, import_react.useMemo)(() => resolveDay(day, logs, schedule), [
		day,
		logs,
		schedule
	]);
	const tally = counts(logs);
	const missingMorning = logs[addDays(focus, -1)]?.painDuring != null && logs[addDays(focus, -1)]?.painMorning == null;
	const next = schedule.find((item) => item.iso > focus && item.kind !== "off");
	const nextResolved = next ? resolveDay(next, logs, schedule) : null;
	const noLogs = Object.keys(logs).length === 0;
	const noCode = !loadSync()?.code;
	const showRestore = ready && !coach && noLogs && noCode && !hideRestore;
	const mondayPrompt = tab === "today" && focus === today && weekdayIsMonday(today) && !weeks[mondayOf(today)]?.accepted;
	(0, import_react.useEffect)(() => {
		setCoach(new URLSearchParams(window.location.search).get("coach") === "1");
		setHideRestore(sessionStorage.getItem("nvhs-addie-restore-hide") === "1");
		setReady(true);
	}, []);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "min-h-dvh bg-paper" });
	if (coach) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoachView, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-dvh max-w-md bg-paper pb-36 text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "bg-navy px-5 pb-5 text-card pt-[calc(env(safe-area-inset-top)+1.5rem)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-sm tracking-[0.18em] text-silver",
							children: "NORTH VERMILION PATRIOTS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-4xl leading-none font-bold",
							children: "Addie Johnfore"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-silver",
							children: focus === today ? todayLine(prefs.timeOfDay) : formatLong(focus)
						}),
						focus === today && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-silver",
							children: formatLong(focus)
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Preferences",
						className: "flex size-11 shrink-0 items-center justify-center",
						onClick: () => {
							setSyncFocus(false);
							setPrefsOpen(true);
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm",
					children: [
						tally.clean,
						" clean · ",
						tally.drop,
						" drop-back",
						tally.drop === 1 ? "" : "s"
					]
				})]
			}),
			restoring && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-4 py-4 text-sm font-semibold",
				children: "Restoring your progress..."
			}),
			!restoring && showRestore && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-4 mt-4 rounded-2xl border border-line bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold",
						children: "New phone or lost your data? Restore with your sync code."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-2 h-11 font-bold text-navy",
						onClick: () => {
							setSyncFocus(true);
							setPrefsOpen(true);
						},
						children: "Enter sync code"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-1 h-11 px-1 text-sm text-silver",
						onClick: () => {
							sessionStorage.setItem("nvhs-addie-restore-hide", "1");
							setHideRestore(true);
						},
						children: "Not now"
					})
				]
			}),
			!restoring && tab === "today" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Today, {
				resolved,
				slotNote: slotFor(focus, weeks)?.note,
				log: logs[focus],
				prefs,
				missingMorning: Boolean(missingMorning),
				mondayPrompt,
				next: nextResolved,
				onPlan: () => setTab("week"),
				onSave: (log) => saveLog(focus, log)
			}, focus),
			!restoring && tab === "week" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Week, {
				iso: focus,
				logs,
				prefs,
				weeks,
				schedule,
				onPick: (iso) => {
					setFocus(iso);
					setTab("today");
				},
				onAccept: (monday, available, fit) => acceptWeek(monday, available, fit.days, fit.changes)
			}),
			!restoring && tab === "strength" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Strength, {}),
			!restoring && tab === "rules" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rules, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "fixed inset-x-0 bottom-0 z-10 mx-auto grid max-w-md grid-cols-4 border-t border-line bg-card pb-[env(safe-area-inset-bottom)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
						label: "Today",
						active: tab === "today",
						onClick: () => {
							setFocus(today);
							setTab("today");
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
						label: "Week",
						active: tab === "week",
						onClick: () => setTab("week"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
						label: "Strength",
						active: tab === "strength",
						onClick: () => setTab("strength"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dumbbell, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
						label: "Rules",
						active: tab === "rules",
						onClick: () => setTab("rules"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {})
					})
				]
			}),
			prefsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrefsSheet, {
				prefs,
				syncFocus,
				onChange: (next) => {
					refitFuture(savePrefs(next));
				},
				onClose: () => setPrefsOpen(false)
			})
		]
	});
}
function weekdayIsMonday(iso) {
	return mondayOf(iso) === iso;
}
function NavButton({ label, active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: `flex min-h-14 flex-col items-center justify-center gap-1 text-xs font-semibold ${active ? "text-navy" : "text-silver"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "size-5",
			children
		}), label]
	});
}
function kindLabel(kind, session) {
	if (session.startsWith("Hold")) return "Hold";
	if (kind === "off") return "Off";
	if (kind === "stop") return "Stop";
	if (kind === "add") return "Add day";
	if (kind === "str") return "Strength";
	if (kind === "walk") return "Walk";
	return "Jog";
}
function Today({ resolved, slotNote, log, prefs, missingMorning, mondayPrompt, next, onPlan, onSave }) {
	const [during, setDuring] = (0, import_react.useState)(log?.painDuring ?? null);
	const [morning, setMorning] = (0, import_react.useState)(log?.painMorning ?? null);
	const [msg, setMsg] = (0, import_react.useState)("");
	const moving = resolved.kind === "run" || resolved.kind === "add" || resolved.kind === "walk" || resolved.kind === "str";
	(0, import_react.useEffect)(() => {
		const onSynced = () => setMsg("Saved and synced.");
		window.addEventListener("addie-synced", onSynced);
		return () => window.removeEventListener("addie-synced", onSynced);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "fade-in space-y-4 px-4 py-4",
		children: [
			mondayPrompt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onPlan,
				className: "w-full rounded-2xl border border-line bg-card px-4 py-3 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-sm font-semibold",
					children: "No plan for this week yet."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 block text-sm font-bold text-navy",
					children: "Plan my week"
				})]
			}),
			missingMorning && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl bg-add px-4 py-3 text-sm font-semibold text-add-ink",
				children: "Log yesterday’s morning pain before you add anything."
			}),
			resolved.adjusted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl bg-red-soft px-4 py-3 text-sm font-semibold text-red",
				children: resolved.reason
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border border-line bg-card p-5 shadow-sm",
				children: [
					moving && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mb-3 text-sm font-semibold",
						children: [
							"Warm-up walk ",
							prefs.warmup,
							" min. Flat.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block font-normal text-silver",
								children: SURFACE_TIP[prefs.surface]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-sm tracking-widest text-silver",
							children: resolved.phase.toUpperCase()
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `rounded-full px-3 py-1 text-xs font-bold ${chip(resolved.kind)}`,
							children: kindLabel(resolved.kind, resolved.session)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-3xl leading-tight font-bold",
						children: resolved.session
					}),
					slotNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm font-semibold text-navy",
						children: slotNote
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-silver",
						children: "Cap"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base font-semibold",
						children: resolved.cap
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-silver",
						children: "Strength"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base font-semibold",
						children: resolved.strength
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-silver",
						children: resolved.weekTitle
					})
				]
			}),
			resolved.kind !== "off" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border border-line bg-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-xl font-bold",
						children: "After you move"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-silver",
						children: "0 is nothing. 10 is stop. Over 3 during, or over 2 the next morning, drops the next day back."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pain, {
						label: "Pain during",
						value: during,
						onChange: setDuring
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pain, {
						label: "Next morning",
						value: morning,
						onChange: setMorning
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: during == null,
						onClick: () => {
							onSave({
								painDuring: during,
								painMorning: morning
							});
							setMsg("Saved on this phone.");
						},
						className: "fixed inset-x-0 bottom-16 z-20 mx-auto h-12 w-[min(100%,28rem)] max-w-md bg-navy text-base font-bold text-card disabled:opacity-40",
						children: "Save this day"
					}),
					msg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-center text-sm text-hold-ink",
						children: msg
					}),
					next && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm",
						children: [
							"Next: ",
							next.weekday,
							". ",
							next.session
						]
					})
				]
			})
		]
	});
}
function chip(kind) {
	if (kind === "stop" || kind === "off") return "bg-red-soft text-red";
	if (kind === "add") return "bg-add text-add-ink";
	if (kind === "str") return "bg-paper text-navy";
	return "bg-hold text-hold-ink";
}
function Pain({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm font-semibold",
			children: [label, value != null ? ` · ${value}` : ""]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 grid grid-cols-6 gap-2",
			children: Array.from({ length: 11 }, (_, n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => onChange(n),
				className: `h-11 rounded-lg text-sm font-bold ${value === n ? "bg-navy text-card" : "bg-paper text-ink"}`,
				children: n
			}, n))
		})]
	});
}
function Week({ iso, logs, prefs, weeks, schedule, onPick, onAccept }) {
	const [anchor, setAnchor] = (0, import_react.useState)(iso);
	const days = weekOf(anchor);
	const monday = days[0]?.iso ?? mondayOf(anchor);
	const accepted = weeks[monday];
	const stale = Boolean(accepted?.accepted && prefs.t > accepted.t && monday === mondayOf(todayChicago()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "fade-in space-y-2 px-4 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlanMyWeek, {
				days,
				prefs,
				logs,
				stale,
				onAccept: (available, fit) => onAccept(monday, available, fit)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 px-3 font-semibold text-navy",
						onClick: () => setAnchor(addDays(anchor, -7)),
						children: "Prev"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-sm text-silver",
						children: days[0]?.weekTitle
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 px-3 font-semibold text-navy",
						onClick: () => setAnchor(addDays(anchor, 7)),
						children: "Next"
					})
				]
			}),
			days.map((d) => {
				const r = resolveDay(schedule.find((item) => item.iso === d.iso) ?? d, logs, schedule);
				const note = slotFor(d.iso, weeks)?.note;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onPick(d.iso),
					className: "flex w-full items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3 text-left",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-10 font-display text-lg font-bold",
							children: d.weekday
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate font-semibold",
								children: r.session
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate text-sm text-silver",
								children: note || r.cap
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `rounded-full px-2 py-1 text-xs font-bold ${chip(r.kind)}`,
							children: kindLabel(r.kind, r.session)
						})
					]
				}, d.iso);
			})
		]
	});
}
function Strength() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "fade-in space-y-2 px-4 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-1 text-sm text-silver",
				children: "Before every walk or jog. Band on the right knee. Stop the set if the tendon spikes."
			}),
			STRENGTH.map(([n, name, how]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border border-line bg-card px-4 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm tracking-widest text-red",
						children: n
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-semibold",
						children: name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-silver",
						children: how
					})
				]
			}, n)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-1 text-sm text-red",
				children: "Never yank a quad stretch into the tendon. Ice 10 min after, only if it hurt."
			})
		]
	});
}
function Rules() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "fade-in space-y-2 px-4 py-4",
		children: [
			"Band on the right knee for every walk and jog.",
			"Stop at a limp, or pain over 3 out of 10.",
			"Next morning over 2: the next day is a walk or off.",
			"Add a lap only after six clean logs. The app holds the add for you.",
			"No hills. No speed. No spikes. No race on Oct 10 unless the trainer clears you.",
			"Call the trainer for swelling, a knee that gives way, night pain, or pain still up after 48 hours."
		].map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "rounded-2xl border border-line bg-card px-4 py-3 text-sm font-semibold",
			children: line
		}, line))
	});
}
//#endregion
export { Home as component };
