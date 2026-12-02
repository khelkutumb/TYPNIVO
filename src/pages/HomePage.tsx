import { Link } from "react-router-dom";
import { RecentSessions } from "../app/shared";

export default function HomePage() {
  return (
    <>
      <section className="home-hero home-hero-simple">
        <div className="hero-copy">
          <p className="eyebrow">A better way to practise</p>
          <h1>Make every<br /><span>keystroke count.</span></h1>
          <p className="hero-lede">A calm, distraction-free place to build typing speed, accuracy and confidence across 17 languages, on any device.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/typing-test">Start a typing test <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-proof"><span>Free to use</span><span>No sign-up</span><span>Mobile friendly</span></div>
        </div>
      </section>
      <RecentSessions />
    </>
  );
}
