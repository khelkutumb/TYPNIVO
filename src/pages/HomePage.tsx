import { Link } from "react-router-dom";
import { RecentSessions } from "../app/shared";

export default function HomePage() {
  return (
    <>
      <section className="home-hero home-hero-simple">
        <div className="hero-copy">
          <p className="eyebrow">TYPE WITH CONFIDENCE</p>
          <h1>Find your rhythm.<br /><span>Build your speed.</span></h1>
          <p className="hero-lede">Free typing tests and focused practice in 17 languages. Start with a short test, then use your results to decide what to work on next.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/typing-test">Take a typing test <span aria-hidden="true">→</span></Link>
            <Link className="button button-secondary" to="/typing-practice">Practise without a timer</Link>
          </div>
          <div className="hero-proof"><span>17 languages</span><span>No account needed</span><span>Progress saved on your device</span></div>
        </div>
      </section>
      <RecentSessions />
    </>
  );
}
