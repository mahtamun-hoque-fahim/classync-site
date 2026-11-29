import { DownloadButton } from "./DownloadButton";
import { Mark } from "./Mark";
import { Phone } from "./Phone";
import { HomeScreen } from "./Screens";
import { URLS } from "@/lib/site";

export function FinalCta() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="cta-art" aria-hidden="true">
        <img data-reveal data-drift className="cta-glow-a" src="/glow-bottom-right.png" alt="" width={871} height={871} />
        <img data-reveal="1" data-drift className="cta-glow-b" src="/glow-top-left.png" alt="" width={651} height={651} />
        <img data-reveal="2" data-drift className="cta-orb" src="/orb-large.png" alt="" width={309} height={309} />
      </div>
      <div className="container cta-grid">
        <div className="cta-copy" data-reveal>
          <h2 id="cta-title">Next class, on time.</h2>
          <p>Install ClasSync before the semester starts. Set it up once and stop checking the timetable.</p>
          <DownloadButton className="btn-lg" />
        </div>
        <Phone className="cta-phone" reveal="1">
          <HomeScreen />
        </Phone>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-bar">
        <a className="wordmark" href="#top" aria-label="ClasSync, back to top">
          <Mark size={24} />
          <span>ClasSync</span>
        </a>
        <nav className="footer-links" aria-label="Project links">
          <a href={URLS.appRepo} target="_blank" rel="noreferrer">
            App on GitHub
          </a>
          <a href={URLS.web} target="_blank" rel="noreferrer">
            Web dashboard
          </a>
          <a href={URLS.siteRepo} target="_blank" rel="noreferrer">
            Site source
          </a>
        </nav>
      </div>
    </footer>
  );
}
