import { Link } from "react-router-dom";
import PracticeDeck from "../components/PracticeDeck";
import FunRunBar from "../components/FunRunBar";

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="home-close" aria-labelledby="home-close-title">
        <div className="home-close-top">
          <div>
            <p className="eyebrow">YOUR NEXT SESSION</p>
            <h1 id="home-close-title">Make the next keystroke <em>count.</em></h1>
            <p>Start without an account. Your typing results stay on this device.</p>
          </div>
          <div className="home-close-actions">
            <Link className="button button-primary" to="/typing-test">Start a typing test <span aria-hidden="true">→</span></Link>
            <Link className="button button-secondary" to="/help">Visit the help centre</Link>
          </div>
        </div>
        <div className="home-close-fineprint">
          <span>FREE PRACTICE · 17 LANGUAGES · PRIVATE LOCAL PROGRESS</span>
          <span>DESIGNED FOR EVERYDAY LEARNING</span>
        </div>
        <div className="home-close-wordmark" aria-hidden="true">typnivo<span>.</span></div>
      </section>

      <section className="home-practice home-practice-compact" id="practice-paths" aria-labelledby="practice-title">
        <div className="home-practice-copy">
          <p className="eyebrow">YOUR TOOLS</p>
          <h2 id="practice-title">Choose what to <em>practise.</em></h2>
          <p>Typing tests, focused practice, lessons, games, mouse training and exam preparation, all in one place.</p>
        </div>
        <PracticeDeck />
      </section>
      <FunRunBar />
    </div>
  );
}
