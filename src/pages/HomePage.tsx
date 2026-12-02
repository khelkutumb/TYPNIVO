import { Link } from "react-router-dom";
import { RecentSessions } from "../app/shared";
import PortalHero from "../components/PortalHero";
import PracticeDeck from "../components/PracticeDeck";
import { languageOptions } from "../lib/content";
import { examSubjects, gradeBands } from "../lib/exam";

const languageGroups = [
  {
    name: "Indian language options",
    options: languageOptions.filter((language) => language.group === "Indian")
  },
  {
    name: "International language options",
    options: languageOptions.filter((language) => language.group === "International")
  }
];

const examSubjectsLabel = examSubjects.filter((subject) => subject !== "Mixed mock").join(" · ");

export default function HomePage() {
  return (
    <div className="home-page">
      <PortalHero />
      <RecentSessions />

      <section className="home-statement" id="home-statement" aria-labelledby="statement-title">
        <div className="statement-copy">
          <p className="eyebrow">01 / THE METHOD</p>
          <h2 id="statement-title">Build your speed on a foundation of <em>control.</em></h2>
          <p>Start with a test. Practise the parts that feel difficult. Return to your results and keep improving at a pace that works for you.</p>
          <Link className="text-link" to="/typing-practice">Explore focused practice <span aria-hidden="true">↗</span></Link>
        </div>
        <span className="statement-index" aria-hidden="true">01</span>
        <div className="statement-orbit-wrap" aria-hidden="true">
          <img className="statement-orbit" src="https://images.unsplash.com/photo-1605360846282-023d330bad8d?auto=format&fit=crop&w=900&q=80" alt="" loading="lazy" />
        </div>
      </section>

      <section className="home-practice" id="practice-paths" aria-labelledby="practice-title">
        <div className="home-practice-copy">
          <p className="eyebrow">02 / THE PRACTICE DECK</p>
          <h2 id="practice-title">Choose a path.<br /><em>Keep your rhythm.</em></h2>
          <p>Every tool already in Typnivo stays within reach. Pick a card to open a tool, or move through the deck with a drag, swipe or arrow key.</p>
          <div className="home-practice-links">
            <Link className="text-link" to="/typing-test">Take a typing test <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" to="/exam-practice">Open exam practice <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <PracticeDeck />
      </section>

      <section className="home-capabilities" aria-labelledby="capabilities-title">
        <div className="home-section-heading">
          <p className="eyebrow">03 / THE ROSTER</p>
          <h2 id="capabilities-title">A practical toolkit.<br /><em>Room to improve.</em></h2>
        </div>
        <div className="home-roster">
          {languageGroups.map((group, index) => (
            <div className="home-roster-row" key={group.name}>
              <span className="home-roster-number">0{index + 1}</span>
              <div className="home-roster-description">
                <span className="roster-label">LANGUAGES</span>
                <h3>{group.name}</h3>
                <p>{group.options.map((language) => language.name).join(" · ")}</p>
              </div>
              <strong className="home-roster-count">{String(group.options.length).padStart(2, "0")}<small>options</small></strong>
            </div>
          ))}
          <div className="home-roster-row">
            <span className="home-roster-number">03</span>
            <div className="home-roster-description">
              <span className="roster-label">ARCADE</span>
              <h3>Mouse control</h3>
              <p>Target practice, click accuracy and line tracing. The mouse arcade includes ten levels and four difficulty settings.</p>
            </div>
            <strong className="home-roster-count">10<small>levels</small></strong>
          </div>
          <div className="home-roster-row">
            <span className="home-roster-number">04</span>
            <div className="home-roster-description">
              <span className="roster-label">TYPING GAMES</span>
              <h3>Three ways to play</h3>
              <p>Mirror Typing, Key Smash and Sentence Sprint, each with four difficulty settings.</p>
            </div>
            <strong className="home-roster-count">03<small>modes</small></strong>
          </div>
        </div>
      </section>

      <section className="home-exam" aria-labelledby="exam-title">
        <div className="home-exam-heading">
          <div>
            <p className="eyebrow">04 / EXAM PRACTICE</p>
            <h2 id="exam-title">A clear route through the <em>question set.</em></h2>
            <p>Choose a class band and subject. The timed practice has a 20-question mixed mock or a four-question subject set, with 90 seconds per question.</p>
          </div>
          <Link className="text-link" to="/exam-practice">Open exam practice <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="home-exam-table-wrap">
          <table className="home-exam-table">
            <thead><tr><th scope="col">TRACK</th><th scope="col">PRACTICE FORMAT</th><th scope="col">PACE</th></tr></thead>
            <tbody>
              {gradeBands.map((band) => (
                <tr key={band.value}>
                  <td data-label="TRACK">{band.label}</td>
                  <td data-label="PRACTICE FORMAT">Mixed mock or subject set</td>
                  <td data-label="PACE">90 sec / question</td>
                </tr>
              ))}
              <tr>
                <td data-label="TRACK">Self-paced solver</td>
                <td data-label="PRACTICE FORMAT">Answer, check, retry and read the explanation</td>
                <td data-label="PACE">Untimed</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="home-exam-note">Available subject sets: {examSubjectsLabel}. Practice questions are original learning material, not official examination papers.</p>
      </section>

      <section className="home-close" aria-labelledby="home-close-title">
        <div className="home-close-top">
          <div>
            <p className="eyebrow">05 / YOUR NEXT SESSION</p>
            <h2 id="home-close-title">Make the next keystroke <em>count.</em></h2>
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
    </div>
  );
}
