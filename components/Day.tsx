import { Phone } from "./Phone";
import { ExamScreen, LockScreen, WidgetScreen } from "./Screens";

const steps = [
  {
    screen: <LockScreen />,
    label: "The lock screen showing one line: DLD, ASD, 224, at 09:30",
    title: "Your screen wakes before class",
    body: "One line over the lock screen: course, teacher, room and time. No sound, no unlock, and it closes itself after 20 seconds.",
  },
  {
    screen: <WidgetScreen />,
    label: "The home-screen widget: Now, DLD, starts 09:30",
    title: "The widget keeps up on its own",
    body: "The running class, the next one, or the exam countdown, right on your home screen. The app does not need to be open.",
  },
  {
    screen: <ExamScreen />,
    label: "Exam mode: Math-3 in 19 days, then BE, DM and STAT",
    title: "Exam weeks, counted down",
    body: "Switch to exam mode and the routine becomes your exam list, the next exam on top with the days left.",
  },
];

export function Day() {
  return (
    <section className="round" id="day" aria-labelledby="day-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="day-title">A class day, handled</h2>
          <p>Set it up once. Your phone does the remembering.</p>
        </div>
        <ol className="round-grid">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal={String(i)}>
              <Phone label={s.label}>{s.screen}</Phone>
              <span className="round-num">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
