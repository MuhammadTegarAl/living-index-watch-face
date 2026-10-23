export const providers = [
  "Battery",
  "Steps",
  "Heart rate",
  "Weather",
  "Next event",
  "Date",
  "Blank",
  "Prayer · next",
  "Prayer · remaining",
] as const;
export type Provider = (typeof providers)[number];
export const conditions = [
  "Normal",
  "Long value",
  "Missing data",
  "Unavailable",
  "Stale",
] as const;
export type Condition = (typeof conditions)[number];
export type Slot = { provider: Provider; condition: Condition };
export function complicationLayout(slots: Slot[]) {
  const active = slots.map((slot, id) => ({ slot, id })).filter(({slot}) => slot.provider !== "Blank");
  const positions: Record<number, Array<[number, number, number]>> = {
    0: [],
    1: [[167, 309, 132]],
    2: [[97, 309, 132], [237, 309, 132]],
    3: [[60, 300, 110], [178, 300, 110], [296, 300, 110]],
    4: [[97, 268, 132], [237, 268, 132], [97, 332, 132], [237, 332, 132]],
  };
  return active.map((item, order) => ({...item, x: positions[active.length][order][0], y: positions[active.length][order][1], width: positions[active.length][order][2]}));
}
export type Preferences = {
  theme: "light" | "dark";
  format: "24h" | "12h";
  accent: "orange" | "olive" | "amber";
  animation: boolean;
  mode: "active" | "aod";
  locale: "en-GB" | "id-ID";
  slots: Slot[];
};
export const defaults: Preferences = {
  theme: "dark",
  format: "24h",
  accent: "orange",
  animation: true,
  mode: "active",
  locale: "en-GB",
  slots: providers
    .slice(0, 4)
    .map((provider) => ({ provider, condition: "Normal" })),
};
export const storageKey = "builtbytegar.living-index.v2";
export function sanitizePreferences(raw: unknown): Preferences {
  const p = raw && typeof raw === "object" ? (raw as Partial<Preferences>) : {};
  return {
    theme: p.theme === "light" ? "light" : "dark",
    format: p.format === "12h" ? "12h" : "24h",
    accent: p.accent === "olive" || p.accent === "amber" ? p.accent : "orange",
    animation: typeof p.animation === "boolean" ? p.animation : true,
    mode: p.mode === "aod" ? "aod" : "active",
    locale: p.locale === "id-ID" ? "id-ID" : "en-GB",
    slots: defaults.slots.map((fallback, i) => {
      const s = Array.isArray(p.slots) ? p.slots[i] : undefined;
      return {
        provider:
          s && providers.includes(s.provider) ? s.provider : fallback.provider,
        condition:
          s && conditions.includes(s.condition) ? s.condition : "Normal",
      };
    }),
  };
}
export function clockText(date: Date, format: Preferences["format"]) {
  const h = date.getHours();
  return {
    time: `${String(format === "24h" ? h : h % 12 || 12).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`,
    period: format === "12h" ? (h < 12 ? "AM" : "PM") : "",
  };
}
export function dateText(date: Date, locale: Preferences["locale"]) {
  const day = new Intl.DateTimeFormat(locale, { weekday: "short" })
    .format(date)
    .replaceAll(".", "");
  const month = new Intl.DateTimeFormat(locale, { month: "short" })
    .format(date)
    .replaceAll(".", "");
  return `${day}, ${String(date.getDate()).padStart(2, "0")} ${month}`.toLocaleUpperCase(
    locale,
  );
}
export type Datum = {
  type: "SHORT_TEXT" | "RANGED_VALUE" | "MONOCHROMATIC_IMAGE" | "EMPTY";
  text: string;
  icon: string;
  label: string;
  stale: boolean;
  range?: number;
  batteryState?: "normal" | "low" | "critical" | "charging" | "unknown";
  motion?: "heartbeat" | "walking";
  caption?: string;
};
export type Readings = { battery: number; charging: boolean; bpm: number; alert: boolean; walking: boolean; weather: "clear" | "cloudy" | "rain"; night: boolean; prayerMinutes: number };
export const defaultReadings: Readings = { battery: 82, charging: false, bpm: 72, alert: false, walking: false, weather: "clear", night: false, prayerMinutes: 42 };
export function batteryLevel(value: number) { return Math.max(0, Math.min(100, value)); }
export function remainingMinutes(deadline: number, now: number) { return Math.max(0, Math.ceil((deadline - now) / 60000)); }
export function getDatum(slot: Slot, date: Date, readings: Readings = defaultReadings): Datum {
  const base: Record<Provider, [string, string, Datum["type"]]> = {
    Battery: [`${batteryLevel(readings.battery)}%`, "battery", "RANGED_VALUE"],
    Steps: ["6.4k", "footprints", "SHORT_TEXT"],
    "Heart rate": [String(readings.bpm), "heart", "SHORT_TEXT"],
    Weather: ["28°", readings.weather === "rain" ? (readings.night ? "cloud-moon-rain" : "cloud-sun-rain") : readings.weather === "cloudy" ? (readings.night ? "cloud-moon" : "cloud-sun") : readings.night ? "moon" : "sun", "SHORT_TEXT"],
    "Next event": ["14:30", "calendar", "SHORT_TEXT"],
    Date: [String(date.getDate()), "calendar", "SHORT_TEXT"],
    Blank: ["", "", "EMPTY"],
    "Prayer · next": ["15:20", "mosque", "SHORT_TEXT"],
    "Prayer · remaining": [`${Math.max(0, Math.ceil(readings.prayerMinutes))}m`, "mosque", "SHORT_TEXT"],
  };
  const [value, icon, type] = base[slot.provider];
  const long: Record<Provider, string> = {
    Battery: "100%",
    Steps: "123,456",
    "Heart rate": "188",
    Weather: "−12°",
    "Next event": "Design review at 14:30",
    Date: "WEDNESDAY 30 SEPTEMBER",
    Blank: "",
    "Prayer · next": "18:07",
    "Prayer · remaining": "120m",
  };
  const missing =
    slot.condition === "Missing data" || slot.condition === "Unavailable";
  const text =
    type === "EMPTY"
      ? ""
      : missing
        ? "—"
        : slot.condition === "Long value"
          ? long[slot.provider]
          : value;
  const batteryPercent = slot.condition === "Long value" ? 100 : batteryLevel(readings.battery);
  const batteryState: Datum["batteryState"] = slot.provider !== "Battery" ? undefined : missing || slot.condition === "Stale" ? "unknown" : readings.charging ? "charging" : batteryPercent <= 5 ? "critical" : batteryPercent < 15 ? "low" : "normal";
  return {
    batteryState,
    type,
    text,
    icon,
    label: `${slot.provider}: ${text || "disabled"}${batteryState && batteryState !== "normal" && batteryState !== "unknown" ? `, ${batteryState}` : ""}${slot.provider === "Heart rate" && !missing ? " beats per minute" : ""}${slot.condition === "Normal" ? "" : `, ${slot.condition}`}`,
    stale: slot.condition === "Stale",
    range: type === "RANGED_VALUE" && !missing ? (slot.condition === "Long value" ? 1 : batteryLevel(readings.battery) / 100) : undefined,
    motion: !missing && slot.condition !== "Stale" ? slot.provider === "Heart rate" && readings.alert ? "heartbeat" : slot.provider === "Steps" && readings.walking ? "walking" : undefined : undefined,
    caption: missing ? undefined : slot.provider === "Prayer · next" ? "ASR · NEXT" : slot.provider === "Prayer · remaining" ? "DHUHR · LEFT" : undefined,
  };
}
export function compactText(text: string) {
  return text.length > 8 ? `${text.slice(0, 7)}…` : text;
}
