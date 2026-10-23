import type { CSSProperties } from "react";
import {
  clockText,
  dateText,
  getDatum,
  compactText,
  complicationLayout,
  type Preferences,
  type Slot,
  type Readings,
} from "./model";
import icons from "./icons.json";
import Arcade from "./Arcade";
import type { Session } from "./arcade-session";
export function Icon({ name }: { name: string }) {
  return (
    <span
      aria-hidden="true"
      className="icon"
      dangerouslySetInnerHTML={{
        __html: (icons as Record<string, string>)[name] || "",
      }}
    />
  );
}
function Complication({
  slot,
  index,
  date,
  readings,
  animate,
  position,
}: {
  slot: Slot;
  index: number;
  date: Date;
  readings: Readings;
  animate: boolean;
  position: {x: number; y: number; width: number};
}) {
  const data = getDatum(slot, date, readings);
  const long = data.text.length > 5;
  return (
    <div
      className={`complication slot-${index} ${long ? "long" : ""} ${data.stale ? "stale" : ""} ${data.caption ? "captioned" : ""} ${animate && data.motion ? data.motion : ""}`}
      data-slot={index}
      style={{left: position.x, top: position.y, width: position.width}}
      data-type={data.type}
      role="img"
      aria-label={data.label}
      title={data.label}
    >
      {data.type !== "EMPTY" && (
        <>
          <div className="value-row">
            {!long && (data.icon === "battery" ? <span className={`icon battery-icon ${data.batteryState}`} data-battery-state={data.batteryState} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="2" y="6" width="17" height="12" rx="2"/><path d="M22 10v4"/>{data.range !== undefined && <rect data-battery-fill={data.range} x="4.5" y="8.5" width={12 * data.range} height="7" rx=".5" fill="currentColor" stroke="none"/>}{data.batteryState === "charging" && <path className="battery-symbol" d="M12 7l-4 5h4l-3 5"/>}{(data.batteryState === "low" || data.batteryState === "critical") && <path className="battery-symbol" d="M11 9v3m0 2v.1"/>}</svg></span> : <Icon name={data.icon} />)}
            <span className="value">{compactText(data.text)}</span>
          </div>
          {data.stale && <span className="stale-label">30m ago</span>}
          {data.caption && !data.stale && <span className="datum-caption">{data.caption}</span>}
        </>
      )}
    </div>
  );
}
export default function WatchFace({
  prefs,
  date,
  reducedMotion,
  hidden,
  session,
  readings,
}: {
  prefs: Preferences;
  date: Date;
  reducedMotion: boolean;
  hidden: boolean;
  session: Session;
  readings: Readings;
}) {
  const aod = prefs.mode === "aod";
  const layout = complicationLayout(prefs.slots);
  const { time, period } = clockText(date, prefs.format);
  const effectiveTheme = aod ? "dark" : prefs.theme;
  const accent = (
    effectiveTheme === "light"
      ? { orange: "#b65325", olive: "#59672f", amber: "#6b7137" }
      : { orange: "#e76f22", olive: "#8aac55", amber: "#d49a3a" }
  )[prefs.accent];
  return (
    <div
      className={`watch-face theme-${effectiveTheme} ${aod ? "aod" : "active"} format-${prefs.format} count-${layout.length}`}
      data-complication-count={layout.length}
      data-testid="watch-face"
      style={{ "--accent": accent } as CSSProperties}
    >
      {!aod && prefs.animation && (
        <Arcade
          session={session}
          theme={effectiveTheme}
          running={!reducedMotion && !hidden}
          accent={accent}
        />
      )}
      <div className="clock" aria-label={`${time} ${period}`}>
        {time}
      </div>
      {period && <span className="period">{period}</span>}
      <div className="date">{dateText(date, prefs.locale)}</div>
      {layout.length > 0 && (
        <div className="complications">
          {layout.length === 4 && <div className="rule horizontal" />}
          {(layout.length === 2 || layout.length === 4) && <div className="rule vertical" />}
          {layout.map(({slot, id, ...position}) => (
            <Complication key={id} slot={slot} index={id} position={position} date={date} readings={readings} animate={!aod && !hidden && !reducedMotion} />
          ))}
        </div>
      )}
    </div>
  );
}
