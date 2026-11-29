import { ArrowRight } from "lucide-react";
import { DownloadButton } from "./DownloadButton";
import { APK, APK_SIZE, URLS } from "@/lib/site";

const steps = [
  { title: "Download the APK", body: `Open the link on your Android phone: ${APK}, ${APK_SIZE}. Allow your browser to install unknown apps if Android asks.` },
  { title: "Sign in and allow alerts", body: "Sign in with Google, tap Continue on Allow class alerts, and allow notifications, exact alarms and no battery limits." },
  { title: "Let it run in the background", body: "On Xiaomi, Oppo, Samsung and similar phones, also allow background running in battery settings. That keeps alerts on time." },
];

export function Install() {
  return (
    <section className="install" id="install" aria-labelledby="install-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="install-title">Ready before first period</h2>
          <p>ClasSync comes as an APK from GitHub. Settings has a test alert to check it works.</p>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="step-card" data-reveal={String(i)}>
              <span className="step-num">0{i + 1}</span>
              <span className="step-title">{s.title}</span>
              <span className="step-body">{s.body}</span>
            </li>
          ))}
        </ol>
        <div className="install-actions" data-reveal>
          <DownloadButton className="btn-lg" />
          <a className="link-arrow" href={URLS.appRepo} target="_blank" rel="noreferrer">
            Source on GitHub
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
