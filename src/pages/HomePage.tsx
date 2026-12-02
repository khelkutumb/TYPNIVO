import PortalHero from "../components/PortalHero";
import PracticeDeck from "../components/PracticeDeck";

export default function HomePage() {
  return (
    <div className="home-page">
      <PortalHero />
      <section className="home-practice home-practice-compact" id="practice-paths" aria-labelledby="practice-title">
        <div className="home-practice-copy">
          <p className="eyebrow">YOUR TOOLS</p>
          <h2 id="practice-title">Choose what to <em>practise.</em></h2>
          <p>Typing tests, focused practice, lessons, games, mouse training and exam preparation — all in one place.</p>
        </div>
        <PracticeDeck />
      </section>
    </div>
  );
}
