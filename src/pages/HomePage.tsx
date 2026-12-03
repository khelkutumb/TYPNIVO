import { Link } from "react-router-dom";
import PracticeDeck from "../components/PracticeDeck";
import FunRunBar from "../components/FunRunBar";

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="home-close" aria-labelledby="home-close-title">
        <div className="home-close-fineprint">
          <span>Free to use · 17 languages · No account required</span>
        </div>
        <div className="home-close-top">
          <div>
            <p className="eyebrow">WELCOME TO TYPNIVO</p>
            <h1 id="home-close-title">Build better typing habits.</h1>
            <p>Practise at your own pace. Your results are saved on this device.</p>
          </div>
          <div className="home-close-actions">
            <Link className="button button-primary" to="/typing-test">Start a typing test <span aria-hidden="true">→</span></Link>
            <Link className="button button-secondary" to="/help">Get help</Link>
          </div>
        </div>
        <div className="home-close-wordmark" aria-hidden="true">typnivo<span>.</span></div>
      </section>

      <section className="home-practice home-practice-compact" id="practice-paths" aria-labelledby="practice-title">
        <div className="home-practice-copy">
          <p className="eyebrow">PRACTICE</p>
          <h2 id="practice-title">Choose a place to start.</h2>
          <p>Take a typing test, follow a lesson, play a game or prepare for an exam.</p>
        </div>
        <PracticeDeck />
      </section>
      <section className="home-weekly-standings" aria-label="Weekly typing leaderboard">
        <FunRunBar />
      </section>
    </div>
  );
}
