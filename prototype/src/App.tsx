import { useEffect, useState, useRef, type CSSProperties } from "react";
import {
  initialSession,
  newSession,
  gameNames,
  games,
  type Game,
} from "./arcade-session";
import WatchFace from "./WatchFace";
import {
  defaults,
  sanitizePreferences,
  storageKey,
  providers,
  conditions,
  type Preferences,
  type Slot,
  defaultReadings,
  remainingMinutes,
  type Readings,
} from "./model";
function useClock() {
  const [date, setDate] = useState(() => new Date());
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      setDate(new Date());
      timer = setTimeout(tick, 60000 - (Date.now() % 60000) + 20);
    };
    tick();
    const wake = () => {
      clearTimeout(timer);
      tick();
    };
    document.addEventListener("visibilitychange", wake);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", wake);
    };
  }, []);
  return date;
}
function useMedia(query: string) {
  const [matches, set] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const media = matchMedia(query);
    const change = () => set(media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, [query]);
  return matches;
}
function Segments<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="segments" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
export default function App() {
  const [prefs, setPrefs] = useState<Preferences>(() => {
    try {
      return sanitizePreferences(
        JSON.parse(localStorage.getItem(storageKey) || "null"),
      );
    } catch {
      return sanitizePreferences(null);
    }
  });
  const [storageError, setStorageError] = useState(false);
  const [readings, setReadings] = useState<Readings>({...defaultReadings});
  const [prayerDeadline, setPrayerDeadline] = useState(() => Date.now() + defaultReadings.prayerMinutes * 60000);
  function reading<K extends keyof Readings>(key: K, value: Readings[K]) { setReadings(r => ({...r, [key]:value})); if (key === "prayerMinutes") setPrayerDeadline(Date.now() + Number(value) * 60000); }
  const [sample, setSample] = useState("live");
  const [zoom, setZoom] = useState("native");
  const [auto, setAuto] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [session, setSession] = useState(() =>
    initialSession(prefs.mode === "active" && !document.hidden),
  );
  const visibleActive = prefs.mode === "active" && !hidden;
  const previousActive = useRef(visibleActive);
  useEffect(() => {
    if (visibleActive && !previousActive.current)
      setSession((s) => newSession(s.game, s.id + 1));
    previousActive.current = visibleActive;
  }, [visibleActive]);
  useEffect(() => {
    if (!visibleActive) return;
    try {
      sessionStorage.setItem("living-index.last-game", session.game);
    } catch {}
  }, [session.game, visibleActive]);
  useEffect(() => {
    document.documentElement.dataset.theme = prefs.theme;
  }, [prefs.theme]);
  function wake() {
    setAuto(false);
    if (visibleActive) setSession((s) => newSession(s.game, s.id + 1));
    update("mode", "active");
  }
  const live = useClock();
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(prefs));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [prefs]);
  useEffect(() => {
    const change = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", change);
    return () => document.removeEventListener("visibilitychange", change);
  }, []);
  useEffect(() => {
    if (!auto || hidden) return;
    const t = setTimeout(
      () =>
        setPrefs((p) => ({
          ...p,
          mode: p.mode === "active" ? "aod" : "active",
        })),
      8000,
    );
    return () => clearTimeout(t);
  }, [auto, hidden, prefs.mode]);
  function update<K extends keyof Preferences>(key: K, value: Preferences[K]) {
    setPrefs((p) => ({ ...p, [key]: value }));
  }
  function setSlot(index: number, part: Partial<Slot>) {
    setPrefs((p) => ({
      ...p,
      slots: p.slots.map((s, i) => (i === index ? { ...s, ...part } : s)),
    }));
  }
  const samples: Record<string, Date> = {
    reference: new Date(2026, 9, 22, 22, 8),
    midnight: new Date(2026, 9, 23, 0, 0),
    noon: new Date(2026, 9, 23, 12, 0),
    long: new Date(2026, 8, 30, 23, 59),
  };
  const date = sample === "live" ? live : samples[sample];
  return (
    <>
      <header className="masthead">
        <a href="https://builtbytegar.com" target="_blank" rel="noreferrer">
          Built by Tegar<span className="brand-dot">.</span>
        </a>
        <span className="edition">WATCH FACE STUDY / 02</span>
      </header>
      <main>
        <section className="preview-section" aria-label="Watch face preview">
          <div className="intro">
            <p className="eyebrow">A LITTLE ORDER. A LITTLE LIFE.</p>
            <h1>
              Living Index<span>.</span>
            </h1>
            <p>Your time, thoughtfully arranged.</p>
          </div>
          <div className={`watch-stage ${zoom}`}>
            <div
              className="watch-scale"
              style={
                {
                  "--scale":
                    zoom === "inspect"
                      ? 1.25
                      : zoom === "physical"
                        ? 0.2945
                        : 1,
                } as CSSProperties
              }
            >
              <WatchFace
                prefs={prefs}
                date={date}
                reducedMotion={reducedMotion}
                hidden={hidden}
                session={session}
                readings={{...readings, prayerMinutes: remainingMinutes(prayerDeadline, Math.max(live.getTime(), Date.now()))}}
              />
            </div>
          </div>
          <div className="preview-meta">
            <span className={`status-dot ${prefs.mode}`} />
            {prefs.mode === "active" ? "Interactive" : "Always-on"}
            <span className="meta-separator">/</span>
            {sample === "live" ? "Local time" : "Sample time"}
            <span className="meta-separator">/</span>466 × 466
          </div>
          <div className="preview-tools">
            <Segments
              label="Preview size"
              value={zoom}
              onChange={setZoom}
              options={[
                { value: "native", label: "Native 1×" },
                { value: "inspect", label: "Inspect 1.25×" },
                { value: "physical", label: "Size reference" },
              ]}
            />
          </div>
          <div className="session-tools">
            <span>
              {prefs.mode === "aod" ? "Arcade asleep" : gameNames[session.game]}{" "}
              · session {session.id}
            </span>
            <button onClick={wake}>Wake screen ↗</button>
          </div>
          <p className="preview-note">
            {zoom === "physical"
              ? "36.31 mm CSS reference. Screen scaling varies; use the printable proof to check physical size."
              : "Designed for Xiaomi Watch 2. All complication readings are simulated."}
          </p>
          <details className="review-tools">
            <summary>Review time & data</summary>
            <label htmlFor="sample-time">Clock source</label>
            <select
              id="sample-time"
              value={sample}
              onChange={(e) => setSample(e.target.value)}
            >
              <option value="live">Live · browser local time</option>
              <option value="reference">Design reference · 22:08</option>
              <option value="midnight">Midnight · 00:00</option>
              <option value="noon">Noon · 12:00</option>
              <option value="long">September boundary · 23:59</option>
            </select>
            <p>
              Use each slot’s data condition to review long, missing,
              unavailable, or stale readings.
            </p>
            <label htmlFor="review-game">Inspect ambient scene</label>
            <select
              id="review-game"
              value={session.game}
              onChange={(e) =>
                setSession((s) => ({
                  ...s,
                  game: e.target.value as Game,
                  seed: 42,
                  id: s.id + 1,
                }))
              }
            >
              {games.map((game) => (
                <option key={game} value={game}>
                  {gameNames[game]}
                </option>
              ))}
            </select>
            <p>
              Review selector only. Every wake selects a different random game.
              No gameplay controls.
            </p>
            <a href="./physical-size-proof.svg" target="_blank">
              Open printable 100% size proof ↗
            </a>
          </details>
        </section>
        <aside className="settings" aria-label="Customize watch face">
          <div className="settings-title">
            <div>
              <p className="eyebrow">MAKE IT YOURS</p>
              <h2>A face for your day.</h2>
            </div>
            <button
              className="text-button"
              onClick={() => {
                setPrefs(sanitizePreferences(defaults));
                setReadings({...defaultReadings});
                setPrayerDeadline(Date.now() + defaultReadings.prayerMinutes * 60000);
                setAuto(false);
                setSample("live");
                setZoom("native");
              }}
            >
              Reset
            </button>
          </div>
          <fieldset>
            <legend>Display</legend>
            <div className="control-row">
              <span>Active theme</span>
              <Segments
                label="Active theme"
                value={prefs.theme}
                onChange={(v) => update("theme", v)}
                options={[
                  { value: "dark", label: "Dark" },
                  { value: "light", label: "Light" },
                ]}
              />
            </div>
            <div className="control-row">
              <span>Time format</span>
              <Segments
                label="Time format"
                value={prefs.format}
                onChange={(v) => update("format", v)}
                options={[
                  { value: "24h", label: "24 hour" },
                  { value: "12h", label: "12 hour" },
                ]}
              />
            </div>
            <div className="control-row">
              <label htmlFor="locale">Date language</label>
              <select
                id="locale"
                value={prefs.locale}
                onChange={(e) =>
                  update("locale", e.target.value as Preferences["locale"])
                }
              >
                <option value="en-GB">English</option>
                <option value="id-ID">Indonesia</option>
              </select>
            </div>
            <div className="control-row">
              <span>Preview mode</span>
              <Segments
                label="Preview mode"
                value={prefs.mode}
                onChange={(v) => {
                  setAuto(false);
                  update("mode", v);
                }}
                options={[
                  { value: "active", label: "Active" },
                  { value: "aod", label: "AOD" },
                ]}
              />
            </div>
            <label className="check-row">
              <input
                type="checkbox"
                checked={auto}
                onChange={(e) => setAuto(e.target.checked)}
              />
              <span>
                Cycle active & AOD
                <span className="hint">Switch every 8 seconds</span>
              </span>
            </label>
          </fieldset>
          <fieldset>
            <legend>Accent & motion</legend>
            <div className="swatches" role="group" aria-label="Accent color">
              {(["orange", "olive", "amber"] as const).map((color) => (
                <button
                  key={color}
                  aria-pressed={prefs.accent === color}
                  onClick={() => update("accent", color)}
                >
                  <span style={{ background: `var(--${color})` }} />
                  {color[0].toUpperCase() + color.slice(1)}
                </button>
              ))}
            </div>
            <label className="check-row">
              <input
                type="checkbox"
                checked={prefs.animation}
                onChange={(e) => update("animation", e.target.checked)}
              />
              <span>
                Ambient arcade
                <span className="hint">
                  Five pixel games. A different scene on every wake.
                </span>
              </span>
            </label>
            {reducedMotion && (
              <p className="hint">
                Reduced motion is enabled on your device. The arcade stays
                still.
              </p>
            )}
          </fieldset>
          <fieldset className="slot-settings">
            <legend>Four small essentials</legend>
            <p className="section-help">
              Choose Blank to disable a slot. The face automatically rearranges around 0–4 active complications, in slot order.
            </p>
            {prefs.slots.map((slot, i) => (
              <div className="slot-control" key={i}>
                <div className="slot-number">0{i + 1}</div>
                <div className="slot-fields">
                  <label htmlFor={`provider-${i}`}>
                    {
                      [
                        "Complication 1",
                        "Complication 2",
                        "Complication 3",
                        "Complication 4",
                      ][i]
                    }
                  </label>
                  <select
                    id={`provider-${i}`}
                    value={slot.provider}
                    onChange={(e) =>
                      setSlot(i, {
                        provider: e.target.value as Slot["provider"],
                      })
                    }
                  >
                    {providers.map((p) => (
                      <option key={p} value={p}>{p === "Blank" ? "Blank / disabled" : p}</option>
                    ))}
                  </select>
                  <label className="sr-only" htmlFor={`condition-${i}`}>
                    Slot {i + 1} data condition
                  </label>
                  <select
                    className="condition"
                    id={`condition-${i}`}
                    value={slot.condition}
                    disabled={slot.provider === "Blank"}
                    onChange={(e) =>
                      setSlot(i, {
                        condition: e.target.value as Slot["condition"],
                      })
                    }
                  >
                    {conditions.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </fieldset>
          <details className="reading-controls" open>
            <summary>Simulated readings</summary>
            <p className="hint">Demo data only. No watch sensors or prayer provider connected.</p>
            <label>Battery · {readings.battery}%<input aria-label="Battery percentage" type="range" min="0" max="100" value={readings.battery} onChange={e=>reading("battery",Number(e.target.value))}/></label>
            <label className="check-row"><input type="checkbox" checked={readings.charging} onChange={e=>reading("charging",e.target.checked)}/>Battery charging</label>
            <label>Heart rate · {readings.bpm} BPM<input aria-label="Heart rate BPM" type="range" min="40" max="200" value={readings.bpm} onChange={e=>reading("bpm",Number(e.target.value))}/></label>
            <label className="check-row"><input type="checkbox" checked={readings.alert} onChange={e=>reading("alert",e.target.checked)}/>Provider high-BPM alert</label>
            <label className="check-row"><input type="checkbox" checked={readings.walking} onChange={e=>reading("walking",e.target.checked)}/>Walking detected</label>
            <label className="weather-control">Weather<select aria-label="Weather condition" value={readings.weather} onChange={e=>reading("weather",e.target.value as Readings["weather"])}><option value="clear">Clear</option><option value="cloudy">Cloudy</option><option value="rain">Rain</option></select></label>
            <label className="check-row"><input type="checkbox" checked={readings.night} onChange={e=>reading("night",e.target.checked)}/>Night</label>
            <label>Current prayer window · {readings.prayerMinutes}m left<input aria-label="Prayer minutes remaining" type="range" min="0" max="120" value={readings.prayerMinutes} onChange={e=>reading("prayerMinutes",Number(e.target.value))}/></label>
            <p className="hint">Prayer · next shows a sample scheduled time. Prayer · remaining shows time left in the current prayer window. The future provider must define the window and supply its time-dependent text; these are not actual prayer times.</p>
          </details>
          <p className="save-status" role="status">
            {storageError
              ? "Preferences work for this session; browser storage is unavailable."
              : "Preferences saved in this browser."}
          </p>
        </aside>
      </main>
      <footer>
        <span>Calm by design. Useful by default.</span>
        <span>Design prototype · Phase 02</span>
      </footer>
    </>
  );
}
