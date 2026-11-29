import { ArrowRight } from "lucide-react";
import { Dashboard } from "./Screens";
import { URLS } from "@/lib/site";

const rows = [
  { key: "Google sign-in", body: "Your routine lives in your own account. Edit it on the phone, see it in the browser." },
  { key: "Week grid", body: "The whole week at a glance, today highlighted, the class on now filled in." },
  { key: "Offline", body: "The phone keeps the last routine, so the Now card and alerts work without a network." },
  { key: "Seven colours", body: "Pick an accent and everything follows: cards, highlights, even the launcher icon." },
];

export function Web() {
  return (
    <section className="discord" id="web" aria-labelledby="web-title">
      <div className="container discord-grid">
        <div className="discord-copy">
          <h2 id="web-title" data-reveal>
            <span>Same routine.</span>
            <span className="accent-soft">Any browser.</span>
          </h2>
          <p className="discord-lede" data-reveal="1">
            The web dashboard reads the same routine as the app, on a laptop, a lab PC, or a
            friend&apos;s phone.
          </p>
          <ul className="cmd-list">
            {rows.map((r, i) => (
              <li key={r.key} data-reveal={String(Math.min(3, i))}>
                <code>{r.key}</code>
                <span>{r.body}</span>
              </li>
            ))}
          </ul>
          <div className="discord-actions" data-reveal="2">
            <a className="btn btn-light" href={URLS.web} target="_blank" rel="noreferrer">
              Open the dashboard
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
            <span>Sign in with the same Google account as the app.</span>
          </div>
        </div>

        <div className="laptop-shot discord-laptop" aria-hidden="true" data-reveal="1">
          <img src="/laptop-blank.png" alt="" width={1049} height={609} />
          <div className="laptop-ui">
            <Dashboard />
          </div>
        </div>
      </div>
    </section>
  );
}
