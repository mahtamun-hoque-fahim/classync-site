/* The app's screens drawn in CSS, sized in cqw of the screen they sit in.
   Text and layout follow clasSync's home_page.dart, AlertActivity.kt and
   ClassWidgetProvider.kt; the accent is the default teal swatch. */

type Glyph = "cap" | "home" | "plane" | "tube" | "clipboard";

export function Glyph({ name }: { name: Glyph }) {
  return <i className="glyph" style={{ maskImage: `url(/glyphs/${name}.svg)`, WebkitMaskImage: `url(/glyphs/${name}.svg)` }} />;
}

/* The Now card: label, title (with an optional room tail), subtitle, icon panel. */
export function StateCard({
  label,
  title,
  tail,
  sub,
  icon,
  className = "",
}: {
  label: string;
  title: string;
  tail?: string;
  sub: string;
  icon: Glyph;
  className?: string;
}) {
  return (
    <div className={`now ${className}`}>
      <div className="now-text">
        <p className="now-label">{label}</p>
        <p className="now-title">
          {title}
          {tail && <span> : {tail}</span>}
        </p>
        <p className="now-sub">{sub}</p>
      </div>
      <div className="now-icon">
        <Glyph name={icon} />
      </div>
    </div>
  );
}

function StatusBar({ time = "09:41", dark = false }: { time?: string; dark?: boolean }) {
  return (
    <div className={`sb ${dark ? "sb-dark" : ""}`}>
      <span>{time}</span>
      <span className="sb-icons">
        <i />
        <i />
        <i className="sb-batt" />
      </span>
    </div>
  );
}

const today = [
  { p: "1", time: "09:30", course: "DLD", meta: "ASD · 224", live: true },
  { p: "2", time: "10:25", course: "Math-3", meta: "MRH · 301" },
  { p: "3", time: "11:25", course: "Gap", meta: "", gap: true },
  { p: "4", time: "12:25", course: "JAVA lab", meta: "TNS · Lab 2" },
  { p: "5", time: "14:25", course: "STAT", meta: "FKR · 224" },
];

export function HomeScreen() {
  return (
    <div className="app">
      <StatusBar />
      <p className="app-bar">ClasSync</p>
      <StateCard label="Now" title="DLD" tail="224" sub="Next : Math-3 · 301" icon="cap" />
      <p className="app-h">Next</p>
      <div className="app-next">
        <p>Math-3</p>
        <span>10:25–11:15 · MRH · 301</span>
      </div>
      <p className="app-h">Today</p>
      <ul className="app-list">
        {today.map((r) => (
          <li key={r.p} className={r.live ? "is-live" : r.gap ? "is-gap" : ""}>
            <span className="al-time">{r.time}</span>
            <span className="al-body">
              <b>{r.course}</b>
              {r.meta && <small>{r.meta}</small>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* AlertActivity: one dark line over the lock screen, gone after 20 s. */
export function LockScreen() {
  return (
    <div className="lock">
      <StatusBar time="09:25" dark />
      <p className="lock-clock">09:25</p>
      <p className="lock-date">Sunday, 6 December</p>
      <div className="alert">
        <p className="alert-line">DLD · ASD · 224</p>
        <p className="alert-time">09:30</p>
        <i className="alert-rule" />
      </div>
      <p className="lock-hint">Closes itself in 20 s</p>
    </div>
  );
}

/* The home-screen widget: the Now card on white, ink in pure black. */
export function WidgetScreen() {
  return (
    <div className="launcher">
      <StatusBar time="08:52" dark />
      <div className="wgt">
        <div className="wgt-text">
          <p className="wgt-label">Now</p>
          <p className="wgt-title">DLD</p>
          <p className="wgt-sub">Starts 09:30</p>
        </div>
        <div className="wgt-panel">
          <Glyph name="cap" />
        </div>
      </div>
      <div className="apps">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className={i === 5 ? "is-us" : ""}>
            {i === 5 && <img src="/cap.svg" alt="" />}
          </span>
        ))}
      </div>
      <div className="dock">
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

const exams = [
  { course: "Math-3", date: "Sun, 20 Dec", left: "In 19 days", next: true },
  { course: "BE", date: "Tue, 22 Dec", left: "In 21 days" },
  { course: "DM", date: "Thu, 24 Dec", left: "In 23 days" },
  { course: "STAT", date: "Sun, 27 Dec", left: "In 26 days" },
];

export function ExamScreen() {
  return (
    <div className="app">
      <StatusBar />
      <p className="app-bar">ClasSync</p>
      <StateCard label="19 Days Left" title="Math-3 exam" sub="20-12-26" icon="tube" />
      <p className="app-h">Exam routine</p>
      <ul className="exam-list">
        {exams.map((e) => (
          <li key={e.course} className={e.next ? "is-next" : ""}>
            <span>
              <b>{e.course}</b>
              <small>{e.date}</small>
            </span>
            <em>{e.left}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

const days = ["Sun", "Mon", "Tue", "Wed"];
const week: (string | null)[][] = [
  ["DLD", "Math-3", null, "JAVA lab", "STAT"],
  ["DM", "BE", "DLD", null, "Math-3"],
  ["STAT", null, "BE LAB", "BE LAB", "DM"],
  ["JAVA", "DLD", "Math-3", "STAT", null],
];

/* The web dashboard (one centered column on wide screens), for the laptop. */
export function Dashboard() {
  return (
    <div className="dash">
      <div className="dash-bar">
        <span className="dash-brand">
          <img src="/cap.svg" alt="" />
          ClasSync
        </span>
        <span className="dash-avatar" />
      </div>
      <div className="dash-col">
        <StateCard label="Now" title="DLD" tail="224" sub="Next : Math-3 · 301" icon="cap" />
        <p className="dash-h">This week</p>
        <div className="grid">
          <span />
          {["09:30", "10:25", "11:25", "12:25", "14:25"].map((t) => (
            <span key={t} className="grid-head">
              {t}
            </span>
          ))}
          {week.map((row, d) => (
            <div key={days[d]} className="grid-row">
              <span className={`grid-day ${d === 0 ? "is-today" : ""}`}>{days[d]}</span>
              {row.map((c, p) => (
                <span key={p} className={c ? (d === 0 && p === 0 ? "cell is-live" : "cell") : "cell is-gap"}>
                  {c ?? ""}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
