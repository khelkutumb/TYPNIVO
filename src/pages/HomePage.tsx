import { useState } from "react";
import { Link } from "react-router-dom";
import { languageOptions } from "../lib/content";
import { RecentSessions, routes } from "../app/shared";

export default function HomePage() {
  const [languageSearch, setLanguageSearch] = useState("");
  const filteredHomeLanguages = languageOptions.filter((option) => `${option.name} ${option.group} ${option.code} ${"aliases" in option ? option.aliases : ""}`.toLocaleLowerCase().includes(languageSearch.trim().toLocaleLowerCase()));
  return (
    <>
      <section className="home-hero home-hero-simple">
        <div className="hero-copy">
          <p className="eyebrow">A better way to practise</p><h1>Make every<br /><span>keystroke count.</span></h1>
          <p className="hero-lede">A calm, distraction-free place to build typing speed, accuracy and confidence across 17 languages, on any device.</p>
          <div className="hero-actions"><Link className="button button-primary" to="/typing-test">Start a typing test <span aria-hidden="true">→</span></Link></div>
          <div className="hero-proof"><span>Free to use</span><span>No sign-up</span><span>Mobile friendly</span></div>
        </div>
      </section>
      <section className="section-block language-directory">
        <div className="section-heading language-directory-heading"><div><p className="eyebrow">Practise in your language</p><h2>Choose your language.</h2><p className="section-copy">Search by language name or code. Typnivo supports 17 languages.</p></div>
          <label className="home-language-search"><span className="sr-only">Search languages</span><input type="search" value={languageSearch} onChange={(event) => setLanguageSearch(event.target.value)} placeholder="Search languages…" aria-label="Search languages" /><small aria-live="polite">{filteredHomeLanguages.length} of {languageOptions.length} languages</small></label>
        </div>
        <div className="language-link-grid">
          {filteredHomeLanguages.map((option) => { const route = routes.find((item) => item.language === option.code && item.path !== "/typing-test"); return route ? <Link className="language-link" key={option.code} to={route.path}><span>{option.name}</span><span aria-hidden="true">→</span></Link> : null; })}
          {filteredHomeLanguages.length === 0 ? <p className="small-note">No matching language. Try another name or language code.</p> : null}
        </div>
      </section>
      <RecentSessions />
      <section className="section-block home-feature-section">
        <div className="section-heading"><div><p className="eyebrow">A clear path forward</p><h2>Choose what you need today.</h2><p className="section-copy">Every area has one job, so it is easy to move from practice to review.</p></div></div>
        <div className="home-feature-rows">
          <Link to="/typing-practice"><span className="home-feature-number">01</span><span><strong>Untimed typing practice</strong><small>Use focused passages or your own text without a countdown.</small></span><span aria-hidden="true">→</span></Link>
          <Link to="/lessons"><span className="home-feature-number">02</span><span><strong>Guided lessons</strong><small>Build posture, finger placement, accuracy and rhythm step by step.</small></span><span aria-hidden="true">→</span></Link>
          <Link to="/games"><span className="home-feature-number">03</span><span><strong>Skill-building games</strong><small>Train real accuracy skills and revisit your own typing mistakes.</small></span><span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section className="split-section">
        <div><p className="eyebrow">For students and job aspirants</p><h2>Practice with a purpose.</h2><p className="section-copy">Prepare with independent CPCT-oriented, SSC-oriented and class-wise exam simulations. Always check official examination instructions for current rules.</p><Link className="text-link" to="/exam-practice">Explore exam practice <span aria-hidden="true">→</span></Link></div>
        <div className="exam-list"><Link to="/practice/cpct"><span>CPCT</span><strong>Hindi and English practice</strong><span aria-hidden="true">↗</span></Link><Link to="/practice/ssc"><span>SSC</span><strong>English typing practice</strong><span aria-hidden="true">↗</span></Link><Link to="/practice/government-exams"><span>OTHER</span><strong>Government exam preparation</strong><span aria-hidden="true">↗</span></Link></div>
      </section>
    </>
  );
}
