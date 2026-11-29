import { DownloadButton } from "./DownloadButton";
import { Phone } from "./Phone";
import { HomeScreen, LockScreen } from "./Screens";
import { URLS } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-art" aria-hidden="true">
        <img data-reveal data-drift className="hero-glow" src="/glow-bottom-right.png" alt="" width={871} height={871} />
        <img data-reveal="2" data-drift className="hero-orb-a" src="/orb-small.png" alt="" width={166} height={166} />
        <img data-reveal="3" data-drift className="hero-orb-b" src="/orb-large.png" alt="" width={309} height={309} />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 data-reveal>
            Your routine.
            <span className="accent">One glance away.</span>
          </h1>
          <p className="hero-sub" data-reveal="1">
            ClasSync knows which class is on, which room to walk to, and how many days are left
            before the next exam. A few minutes before each class, it lights up your lock screen.
          </p>
          <div className="hero-actions" data-reveal="2">
            <DownloadButton />
            <a className="btn btn-ghost" href={URLS.web} target="_blank" rel="noreferrer">
              Open the web dashboard
            </a>
          </div>
        </div>

        <div className="hero-phones" aria-hidden="true">
          <Phone className="phone-back" reveal="2">
            <LockScreen />
          </Phone>
          <Phone className="phone-front" reveal="1">
            <HomeScreen />
          </Phone>
        </div>
      </div>
    </section>
  );
}
