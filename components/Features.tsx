import { CalendarClock, ClipboardList, Clock, GraduationCap, House, Plane } from "lucide-react";
import { StateCard } from "./Screens";

const features = [
  { icon: GraduationCap, text: "The class running right now, with the room you should be in." },
  { icon: Clock, text: "What's next and when it starts, so a gap never catches you out." },
  { icon: House, text: "Heading home after the last class, and a free-period reminder at 8:00 on class days." },
  { icon: Plane, text: "Tomorrow is a day off. Take a deep breath." },
  { icon: CalendarClock, text: "Exam countdowns: days out, then hours, then Today." },
  { icon: ClipboardList, text: "Class tests, assignments, lab reports and presentations, with reminders when you want them." },
];

export function Features() {
  return (
    <section className="showcase" id="features" aria-labelledby="features-title">
      <div className="container showcase-grid">
        <div className="showcase-shot" aria-hidden="true">
          <StateCard className="card-1" label="Now" title="DM" tail="121" sub="Next : STAT · 224" icon="cap" />
          <StateCard className="card-2" label="Now" title="Home" sub="Sweet Home" icon="home" />
          <StateCard className="card-3" label="Tomorrow" title="Day Off" sub="Take a deep breath" icon="plane" />
          <StateCard className="card-4" label="2d left" title="Assignment" sub="DM : 2d left" icon="clipboard" />
        </div>
        <div className="showcase-copy">
          <h2 id="features-title" data-reveal>
            One card for
            <br />
            every hour of the day.
          </h2>
          <p data-reveal="1">
            The Now card at the top of the app reads your routine and says where you are. The same
            card sits on your home screen as a widget, and it updates itself without opening the app.
          </p>
          <ul className="bullets">
            {features.map(({ icon: Icon, text }, i) => (
              <li key={text} data-reveal={String(Math.min(3, i))}>
                <Icon size={18} strokeWidth={2} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
