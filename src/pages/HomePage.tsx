import { useState } from "react";
import { Link } from "react-router-dom";
import { languageOptions } from "../lib/content";
import { routes } from "../data/routes";
import RecentSessions from "../components/RecentSessions";
export default function HomePage() {
  const [languageSearch, setLanguageSearch] = useState("");
  const filteredHomeLanguages = languageOptions.filter((option) => `${option.name} ${option.group} ${option.code} ${"aliases" in option ? option.aliases : ""}`.toLocaleLowerCase().includes(languageSearch.trim().toLocaleLowerCase()));
  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">A better way to practise</p>
          <h1>Make every<br /><span>keystroke count.</span></h1>
          <p className="hero-lede">A calm, distraction-free place to build typing speed, accuracy and confidence across 17 languages, on any device.</p>
          <div className="hero-actions"><Link className="button button-primary" to="/typing-test">Start a typing test <span aria-hidden="true">→</span></Link><Link className="button button-secondary" to="/lessons">Explore lessons</Link></div>
          <div className="hero-proof"><span>Free to use</span><span>No sign-up</span><span>Mobile friendly</span></div>
        </div>
        <div className="hero-panel hero-start-panel" aria-label="Choose how to practise">
          <div className="panel-topline"><span>START WITH A GOAL</span><span>01 — 03</span></div>
          <Link className="hero-start-option" to="/typing-test"><span className="hero-start-icon">↗</span><span><strong>Take a typing test</strong><small>Measure speed, accuracy and consistency</small></span><span aria-hidden="true">→</span></Link>
          <Link className="hero-start-option" to="/lessons"><span className="hero-start-icon">⌁</span><span><strong>Learn touch typing</strong><small>Build good habits one step at a time</small></span><span aria-hidden="true">→</span></Link>
          <Link className="hero-start-option" to="/exam-practice"><span className="hero-start-icon">✓</span><span><strong>Practise for exams</strong><small>Try short class and subject question sets</small></span><span aria-hidden="true">→</span></Link>
          <p className="panel-note">No account required. Your typing stays in your browser.</p>
        </div>
      </section>

      <RecentSessions />

      <section className="section-block challenge-section">
        <div className="section-heading"><div><p className="eyebrow">A little more fun</p><h2>Pick a quick challenge.</h2><p className="section-copy">Fresh trivia, internet-culture prompts and surprise passages make practice feel less repetitive.</p></div></div>
        <div className="challenge-grid">
          <Link className="challenge-card" to="/typing-test/english?kind=trivia"><span className="challenge-tag">QUICK TRIVIA</span><strong>Type what you know.</strong><p>Short questions with a satisfying answer reveal.</p><span>Try trivia →</span></Link>
          <Link className="challenge-card" to="/typing-test/english?kind=internet"><span className="challenge-tag">INTERNET CULTURE</span><strong>Online, but make it productive.</strong><p>Original meme-style prompts and relatable moments.</p><span>Try a culture prompt →</span></Link>
          <Link className="challenge-card challenge-card-dark" to="/typing-test/english?kind=random"><span className="challenge-tag">SURPRISE ME</span><strong>No two sessions need to feel alike.</strong><p>Get a random mix of facts, questions and short passages.</p><span>Get a random passage →</span></Link>
        </div>
      </section>

      <section className="section-block language-directory">
        <div className="section-heading language-directory-heading"><div><p className="eyebrow">Practise in your language</p><h2>Choose your language.</h2><p className="section-copy">Search by language name or code. Typnivo supports 17 languages.</p></div><label className="home-language-search"><span className="sr-only">Search languages</span><input type="search" value={languageSearch} onChange={(event) => setLanguageSearch(event.target.value)} placeholder="Search languages…" aria-label="Search languages" /><small aria-live="polite">{filteredHomeLanguages.length} of {languageOptions.length} languages</small></label></div>
        <div className="language-link-grid">
          {filteredHomeLanguages.map((option) => {
            const route = routes.find((item) => item.language === option.code && item.path !== "/typing-test");
            return route ? <Link className="language-link" key={option.code} to={route.path}><span>{option.name}</span><span aria-hidden="true">→</span></Link> : null;
          })}
        </div>
      </section>
      <section className="split-section">
        <div><p className="eyebrow">For school learners</p><h2>School practice, made clearer.</h2><p className="section-copy">Choose a grade band (6–8, 9–10 or 11–12) and a subject. Review answers, marks and suggestions after each short practice set.</p><Link className="text-link" to="/exam-practice">Explore class-wise exam practice <span aria-hidden="true">→</span></Link></div>
        <div className="exam-list">
          <Link to="/practice/cpct"><span>CPCT</span><strong>Hindi and English practice</strong><span aria-hidden="true">↗</span></Link>
          <Link to="/practice/ssc"><span>SSC</span><strong>English typing practice</strong><span aria-hidden="true">↗</span></Link>
          <Link to="/practice/government-exams"><span>OTHER</span><strong>Government exam preparation</strong><span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="section-block lessons-teaser">
        <div className="section-heading"><div><p className="eyebrow">Learn step by step</p><h2>Progress comes from practice.</h2><p className="section-copy">Short exercises for the fundamentals, followed by longer work that develops rhythm and endurance.</p></div><Link className="button button-secondary" to="/lessons">View all lessons</Link></div>
        <div className="lesson-levels"><div><span>LEVEL 01</span><h3>Beginner</h3><p>Comfort, posture and common words.</p></div><div><span>LEVEL 02</span><h3>Intermediate</h3><p>Sentence flow and punctuation.</p></div><div><span>LEVEL 03</span><h3>Advanced</h3><p>Long-form accuracy and endurance.</p></div></div>
      </section>

    </>
  );
}
