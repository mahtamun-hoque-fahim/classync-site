import { ChevronDown } from "lucide-react";

const questions = [
  { q: "Is it free?", a: "Yes. No ads, no analytics, no trackers. The source is on GitHub under the MIT licence." },
  {
    q: "Which phones does it run on?",
    a: "Android 7.0 or newer. The lock-screen alert and the widget are Android only; the web dashboard works in any browser.",
  },
  {
    q: "Does the alert make a sound?",
    a: "No. It wakes the screen and shows one line, then closes itself after 20 seconds. Tap it to close it sooner.",
  },
  {
    q: "Can someone read my alert without unlocking?",
    a: "Only what the line shows: course, teacher, room and time. Nothing else in the app opens over the lock screen.",
  },
  {
    q: "My alerts arrive late or not at all.",
    a: "Allow notifications, exact alarms and no battery limits, and on Xiaomi, Oppo or Samsung allow background running too. Then use Send test alert in 10 s in Settings and lock the phone.",
  },
  {
    q: "How do I set up a new semester?",
    a: "Edit the routine in the app, or paste a routine as JSON in Settings, Import JSON. That replaces the routine and keeps your tasks.",
  },
  {
    q: "How do updates work?",
    a: "When a newer release is on GitHub, the app offers it on launch with the notes. It installs over the old one and keeps your data.",
  },
  {
    q: "Where is my routine stored?",
    a: "In your own Firebase account document. The security rules let each signed-in user read and write only their own routine.",
  },
];

export function Faq() {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="faq-head" data-reveal>
          <h2 id="faq-title">Before you install</h2>
          <p>Short answers to the things people ask first.</p>
        </div>
        <div className="faq-list">
          {questions.map((item) => (
            <details key={item.q} data-reveal>
              <summary>
                <span>{item.q}</span>
                <ChevronDown size={18} strokeWidth={2} aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
