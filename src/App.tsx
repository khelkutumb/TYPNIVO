import { useEffect, useMemo, useRef, useState, type ChangeEvent, type CompositionEvent, type KeyboardEvent } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import siteRoutes from "../site-routes.json";
import { getPracticeText, languageOptions, lessonGroups, type Difficulty, type Language, type TextKind } from "./lib/content";
import { calculateTypingMetrics, formatClock, formatMetric, getCharacterErrorSummary, splitGraphemes } from "./lib/typing";
import { examSubjects, gradeBands, getQuestionsForExam, type ExamQuestion, type ExamSubject, type GradeBand } from "./lib/exam";

type RouteInfo = {
  path: string;
  kind: string;
  title: string;
  description: string;
  heading: string;
  subheading: string;
  language?: Language;
  mode?: "practice" | "exam";
  layoutName?: string;
};

const routes = siteRoutes as RouteInfo[];
const HISTORY_KEY = "typnivo-history-v1";
const BEST_KEY = "typnivo-records-v1";
const EXAM_HISTORY_KEY = "typnivo-exam-history-v1";
const defaultCustomText = "Practice makes progress. Read carefully, type steadily, and let accuracy lead your speed.";

function getRoute(path: string): RouteInfo | undefined {
  const cleanPath = path.replace(/\/+$/u, "") || "/";
  return routes.find((route) => route.path === cleanPath);
}

function setMeta(selector: string, attribute: string, value: string, createTag = "meta"): void {
  let element = document.head.querySelector(selector) as HTMLElement | null;
  if (!element) {
    element = document.createElement(createTag);
    if (attribute === "name" || attribute === "property" || attribute === "rel") {
      element.setAttribute(attribute, selector.includes("property=") ? selector.split('"')[1] : selector.includes("name=") ? selector.split('"')[1] : value);
    }
    document.head.appendChild(element);
  }
  if (attribute === "rel") element.setAttribute("href", value);
  else element.setAttribute("content", value);
}

function updateSeo(route: RouteInfo, pathname: string): void {
  document.title = route.title;
  setMeta('meta[name="description"]', "name", route.description);
  setMeta('meta[property="og:title"]', "property", route.title);
  setMeta('meta[property="og:description"]', "property", route.description);
  setMeta('meta[property="og:url"]', "property", "https://typnivo.pages.dev" + (pathname === "/" ? "" : pathname));
  setMeta('meta[name="twitter:title"]', "name", route.title);
  setMeta('meta[name="twitter:description"]', "name", route.description);
  setMeta('link[rel="canonical"]', "rel", "https://typnivo.pages.dev" + (pathname === "/" ? "" : pathname), "link");

  let schema = document.getElementById("typnivo-structured-data") as HTMLScriptElement | null;
  if (!schema) {
    schema = document.createElement("script");
    schema.id = "typnivo-structured-data";
    schema.type = "application/ld+json";
    document.head.appendChild(schema);
  }
  schema.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": pathname === "/" ? "WebSite" : "WebPage",
    name: route.heading,
    description: route.description,
    url: "https://typnivo.pages.dev" + (pathname === "/" ? "" : pathname),
    isPartOf: { "@type": "WebSite", name: "Typnivo", url: "https://typnivo.pages.dev/" }
  });
}

function Header({ theme, onThemeToggle }: { theme: "light" | "dark"; onThemeToggle: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link to="/" className="brand" aria-label="Typnivo home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">t.</span>
          <span>typnivo</span>
        </Link>
        <button className="mobile-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav id="primary-navigation" className={menuOpen ? "primary-nav is-open" : "primary-nav"} aria-label="Main navigation">
          <Link to="/typing-test" onClick={closeMenu}>Typing test</Link>
          <Link to="/typing-test/hindi" onClick={closeMenu}>Hindi</Link>
          <Link to="/lessons" onClick={closeMenu}>Lessons</Link>
          <Link to="/challenges" onClick={closeMenu}>Challenges</Link>
          <Link to="/exam-practice" onClick={closeMenu}>School exam practice</Link><Link to="/my-progress" onClick={closeMenu}>My progress</Link>
          <Link to="/tools/speed-calculator" onClick={closeMenu}>Speed calculator</Link>
        </nav>
        <button className="theme-toggle" type="button" onClick={onThemeToggle} aria-label={"Switch to " + (theme === "dark" ? "light" : "dark") + " mode"} aria-pressed={theme === "dark"}>
          <span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
          <span className="theme-label">{theme === "dark" ? "Light" : "Dark"}</span>
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand"><span className="brand-mark" aria-hidden="true">t.</span><span>typnivo</span></Link>
          <p>Free typing practice for clearer, more confident work.</p>
        </div>
        <div><h3>Practice</h3><Link to="/typing-test/english">English test</Link><Link to="/typing-test/hindi">Hindi test</Link><Link to="/practice/cpct">CPCT typing</Link><Link to="/exam-practice">School exam quiz</Link><Link to="/my-progress">My progress</Link><Link to="/practice/ssc">SSC practice</Link><Link to="/lessons">Lessons</Link><Link to="/challenges">Typing challenges</Link></div>
        <div><h3>Tools</h3><Link to="/tools/speed-calculator">Speed calculator</Link><Link to="/tools/accuracy-test">Accuracy test</Link><Link to="/typing-test/hindi-mangal">Mangal practice</Link><Link to="/typing-test/hindi-remington">Remington practice</Link></div>
        <div><h3>Typnivo</h3><Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/privacy-policy">Privacy</Link><Link to="/terms-and-conditions">Terms</Link><Link to="/disclaimer">Disclaimer</Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Typnivo</span><span>Made for focused practice. No account required.</span></div>
    </footer>
  );
}

function PageIntro({ eyebrow, title, description }: { eyebrow?: string; title: string; description: string }) {
  return (
    <div className="page-intro">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h1>{title}</h1>
      <p className="page-lede">{description}</p>
    </div>
  );
}


type SavedSession = {
  date: string;
  route: string;
  language: Language;
  durationSeconds: number;
  wpm: number;
  cpm: number;
  accuracy: number;
  errors: number;
};

type GuideContent = {
  title: string;
  body: string;
  tipTitle: string;
  tip: string;
  faqs: { question: string; answer: string }[];
};

const guideContent: Record<string, GuideContent> = {
  "/typing-test": {
    title: "A flexible typing test for everyday practice",
    body: "Use the general typing test to check your current pace, then repeat with a different passage or duration. You can switch between sentence, paragraph, word, number, punctuation and custom-text exercises without creating an account.",
    tipTitle: "Choose a useful baseline",
    tip: "Start with a three-minute passage at a comfortable difficulty. Compare accuracy and speed together, then repeat the test with a new passage to see whether the result is consistent.",
    faqs: [
      { question: "How does Typnivo calculate WPM?", answer: "Net WPM is based on correctly matched characters: correct characters divided by five, then divided by elapsed minutes. CPM uses correct characters per minute." },
      { question: "Can I paste a passage into the test?", answer: "No. Paste and drag-and-drop are blocked in the test field so the measured result is based on keyboard input." }
    ]
  },
  "/typing-test/english": {
    title: "English typing practice for accuracy and rhythm",
    body: "English practice uses short and long passages with everyday vocabulary. Move from common words to sentence flow, punctuation and longer paragraphs as your confidence improves.",
    tipTitle: "Build a repeatable English routine",
    tip: "Practise common letter combinations without looking down at the keyboard where practical. Keep your pace steady through punctuation and capital letters instead of rushing the easy words.",
    faqs: [
      { question: "What is a good English typing speed?", answer: "There is no single target that suits every learner or examination. Track your own progress and compare it with the current requirements of the job or assessment you are preparing for." },
      { question: "Does the test include punctuation?", answer: "Yes. Choose the punctuation exercise from the Text type selector, or use a custom passage with the punctuation you want to practise." }
    ]
  },
  "/typing-test/hindi": {
    title: "Unicode Hindi typing practice",
    body: "Hindi practice uses Unicode Devanagari passages. The test measures the text produced by your active Hindi input method; it does not translate English keystrokes or install a language keyboard on your device.",
    tipTitle: "Check your Hindi input method first",
    tip: "Enable a Hindi keyboard or input method in your operating system before you begin. Type a short sample in another application to confirm that it produces the Devanagari characters you expect.",
    faqs: [
      { question: "Do I need a Hindi keyboard?", answer: "You need a Hindi input method configured on your device. This may be a phonetic, InScript or another Unicode-compatible keyboard layout." },
      { question: "Does Typnivo support Hindi conjuncts and vowel marks?", answer: "The typing engine compares Unicode grapheme clusters, which helps it treat many multi-code-point Devanagari characters as a single visible unit." }
    ]
  },
  "/typing-test/hindi-mangal": {
    title: "Mangal and Unicode Hindi workflow",
    body: "Mangal is commonly used as a Unicode Devanagari font in Hindi typing workflows. This page practises Unicode Hindi text; the font used to display the passage depends on fonts available on the device.",
    tipTitle: "Understand the difference between font and layout",
    tip: "A Mangal font does not itself configure your keyboard. Select the Hindi keyboard layout or IME required by your course or examination, then confirm that it produces Unicode Devanagari text.",
    faqs: [
      { question: "Does this page install the Mangal font?", answer: "No. Typnivo does not install fonts or keyboard layouts. It displays Hindi text using available system fonts and measures the Unicode text entered." },
      { question: "Can I use another Unicode Hindi keyboard?", answer: "Yes. Any device input method that produces the required Unicode Devanagari text can be used for this practice page." }
    ]
  },
  "/typing-test/hindi-remington": {
    title: "Remington-style Hindi typing practice",
    body: "Use this page to practise Hindi passages while your device is configured for the Remington variant you are learning. Remington layouts differ, so the exact key mapping must be checked against your course or examination instructions.",
    tipTitle: "Confirm the correct Remington variant",
    tip: "Configure and test the required Remington layout at operating-system level before starting. Typnivo measures the resulting Unicode text and does not convert legacy font encodings or remap physical keys.",
    faqs: [
      { question: "Does Typnivo convert a legacy Remington font encoding?", answer: "No. The practice area expects Unicode text from your configured keyboard or IME. It does not convert legacy encoded text." },
      { question: "Will every Remington keyboard behave the same?", answer: "Not necessarily. Layout variants and operating-system input tools can differ. Confirm the exact variant required for your preparation." }
    ]
  },
  "/practice/cpct": {
    title: "CPCT-oriented typing preparation",
    body: "This workspace provides independent Hindi and English typing drills for learners preparing for CPCT-related assessments. Use timed sessions to develop consistency, then check the current official CPCT information for the actual test format and rules.",
    tipTitle: "Practise both languages deliberately",
    tip: "Use separate Hindi and English sessions, and review the errors that recur in each language. Keep practice timings flexible until you have checked the current official notification for your examination cycle.",
    faqs: [
      { question: "Is this the official CPCT test?", answer: "No. Typnivo is an independent practice tool and is not operated, endorsed or affiliated with CPCT or a government authority." },
      { question: "Does this guarantee the official test duration or scoring?", answer: "No. This practice timer and its WPM calculations are learning tools. Always use the current CPCT notification as the source for official eligibility, format, timings and scoring." }
    ]
  },
  "/practice/ssc": {
    title: "SSC-oriented English typing preparation",
    body: "Use English passages to practise sustained typing, punctuation, error control and timed performance. The passage and scoring on this page are independent learning aids, not a replica of the official SSC examination interface.",
    tipTitle: "Practise beyond familiar passages",
    tip: "Rotate between new passages and focused punctuation exercises. The ability to maintain accuracy with unfamiliar text is more useful than memorising one short paragraph.",
    faqs: [
      { question: "Is this an official SSC typing test?", answer: "No. Typnivo is an independent preparation platform and is not affiliated with the Staff Selection Commission." },
      { question: "Are SSC speed and time requirements built into this test?", answer: "The duration is configurable and the displayed WPM follows Typnivo's own calculation. Confirm the current examination notice for the applicable post, language, timing and evaluation rules." }
    ]
  },
  "/practice/government-exams": {
    title: "Typing preparation for government recruitment",
    body: "Government recruitment typing requirements vary by authority, post, language and notification. This workspace gives you adjustable passages and durations so you can practise general typing skills while keeping the official rules separate.",
    tipTitle: "Use the notification as your checklist",
    tip: "Before setting a practice target, check the recruitment notice for required language, typing method, allowed time, qualifying speed and error policy. Then choose a matching practice duration and passage type here.",
    faqs: [
      { question: "Which government exams does this page cover?", answer: "It is a general typing practice workspace. It is not a verified simulator for every recruitment examination or department." },
      { question: "Are the passages taken from official papers?", answer: "No. Passages are original practice material and should not be treated as official examination content." }
    ]
  },
  "/tools/accuracy-test": {
    title: "Accuracy-first typing assessment",
    body: "This one-minute starting preset is designed for focused accuracy work. The result compares each entered grapheme with the matching position in the passage and reports the proportion typed correctly.",
    tipTitle: "Prioritise controlled input",
    tip: "Aim for deliberate, correct keystrokes rather than a maximum speed. Review the characters and words that caused errors, then retake the exercise with a fresh passage.",
    faqs: [
      { question: "How is typing accuracy calculated?", answer: "Accuracy is the number of correctly matched typed grapheme clusters divided by all typed grapheme clusters, multiplied by 100." },
      { question: "Does a higher WPM always mean a better result?", answer: "Not necessarily. An assessment may penalise errors differently. Use accuracy and speed together, and check the scoring rules for your target examination." }
    ]
  }
};

function RouteGuide({ path }: { path: string }) {
  const guide = guideContent[path];
  if (!guide) return null;
  return (
    <section className="content-section route-guide">
      <h2>{guide.title}</h2>
      <p>{guide.body}</p>
      <h2>{guide.tipTitle}</h2>
      <p>{guide.tip}</p>
      <h2>Frequently asked questions</h2>
      <div className="faq-list">
        {guide.faqs.map((faq) => (
          <details className="faq-item" key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function RecentSessions() {
  const [sessions, setSessions] = useState<SavedSession[]>([]);
  const [records, setRecords] = useState({ totalTests: 0, highestWpm: 0, highestCpm: 0, bestAccuracy: 0 });
  useEffect(() => {
    try {
      const value = localStorage.getItem(HISTORY_KEY);
      const parsed: unknown = value ? JSON.parse(value) : [];
      if (Array.isArray(parsed)) setSessions(parsed.slice(0, 5) as SavedSession[]);
      const saved = localStorage.getItem(BEST_KEY);
      if (saved) setRecords({ totalTests: 0, highestWpm: 0, highestCpm: 0, bestAccuracy: 0, ...JSON.parse(saved) });
    } catch {
      setSessions([]);
    }
  }, []);

  function clearSessions(): void {
    try { localStorage.removeItem(HISTORY_KEY); } catch { /* Ignore restricted storage. */ }
    setSessions([]);
  }

  return (
    <section className="recent-sessions section-block" aria-labelledby="recent-sessions-title">
      <div className="section-heading">
        <div><p className="eyebrow">Your private progress dashboard</p><h2 id="recent-sessions-title">Your records, at a glance.</h2><p className="section-copy">Results stay on this device. Personal bests are kept separately from your recent-session list.</p></div>
        {sessions.length > 0 ? <button className="button button-secondary" type="button" onClick={clearSessions}>Clear recent list</button> : null}
      </div>
      <div className="record-grid">
        <div className="record-card"><span>HIGHEST SPEED</span><strong>{formatMetric(records.highestWpm)} <small>WPM</small></strong><p>Personal best</p></div>
        <div className="record-card"><span>BEST ACCURACY</span><strong>{formatMetric(records.bestAccuracy)}<small>%</small></strong><p>Personal best</p></div>
        <div className="record-card"><span>BEST CHARACTER RATE</span><strong>{Math.round(records.highestCpm)} <small>CPM</small></strong><p>Personal best</p></div>
        <div className="record-card"><span>TESTS COMPLETED</span><strong>{records.totalTests}</strong><p>Saved on this device</p></div>
      </div>
      {sessions.length > 0 ? (
        <div className="recent-session-list">
          <div className="recent-list-heading"><strong>Recent typing sessions</strong><span>Latest 5</span></div>
          {sessions.map((session, index) => (
            <div className="recent-session-row" key={session.date + session.route + index}>
              <div><strong>{session.route}</strong><span>{new Date(session.date).toLocaleDateString(undefined, { day: "numeric", month: "short" })} · {languageOptions.find((option) => option.code === session.language)?.name ?? session.language}</span></div>
              <div><strong>{formatMetric(session.wpm)} WPM</strong><span>{Math.round(session.cpm)} CPM</span></div>
              <div><strong>{formatMetric(session.accuracy)}%</strong><span>{session.errors} errors</span></div>
              <div><strong>{formatClock(session.durationSeconds)}</strong><span>Time used</span></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="recent-session-empty"><p>Your personal records will appear after your first completed typing test.</p><Link className="text-link" to="/typing-test">Start your first test →</Link></div>
      )}
    </section>
  );
}

function QuickLaunchBar() {
  const links = [
    { label: "Typing test", to: "/typing-test", group: "Practice" },
    { label: "My progress", to: "/my-progress", group: "Practice" },
    { label: "Typing lessons", to: "/lessons", group: "Practice" },
    { label: "School exam quiz", to: "/exam-practice", group: "Practice" },
    { label: "CPCT typing", to: "/practice/cpct", group: "Practice" },
    { label: "SSC typing", to: "/practice/ssc", group: "Practice" },
    { label: "Speed calculator", to: "/tools/speed-calculator", group: "Tools" },
    { label: "Accuracy test", to: "/tools/accuracy-test", group: "Tools" },
    { label: "Hindi Mangal", to: "/typing-test/hindi-mangal", group: "Tools" }
  ];
  return (
    <section className="quick-launch" aria-label="Quick access to practice and tools">
      <div className="quick-launch-inner">
        <div className="quick-launch-heading"><span>KEEP LEARNING</span><strong>Practice & tools</strong></div>
        <div className="quick-launch-links">
          {links.map((link) => <Link className="quick-launch-button" key={link.to} to={link.to}><span className="quick-launch-group">{link.group}</span><strong>{link.label}</strong><span aria-hidden="true">↗</span></Link>)}
        </div>
      </div>
    </section>
  );
}

function HomePage() {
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

function TypingPage({ route }: { route: RouteInfo }) {
  const [searchParams] = useSearchParams();
  const requestedKind = searchParams.get("kind");
  const allowedKinds: TextKind[] = ["paragraph", "sentence", "words", "numbers", "punctuation", "custom", "trivia", "internet", "random"];
  const initialKind = allowedKinds.includes(requestedKind as TextKind) ? requestedKind as TextKind : "paragraph";
  return (
    <>
      <PageIntro eyebrow={route.layoutName ? route.layoutName + " workspace" : route.mode === "exam" ? "Examination preparation" : "Typing workspace"} title={route.heading} description={route.subheading} />
      <TypingWorkspace
        key={route.path}
        routeLabel={route.heading}
        defaultLanguage={route.language || "en"}
        defaultMode={route.mode || "practice"}
        defaultKind={initialKind}
        layoutName={route.layoutName}
        accuracyMode={route.path === "/tools/accuracy-test"}
      />
      {route.mode === "exam" ? <div className="notice-box"><strong>Independent practice simulation</strong><p>This workspace is for preparation only. It is not official examination software and is not affiliated with CPCT, SSC or any government authority. Check the relevant authority's current instructions for actual test rules.</p></div> : null}
      {route.language && route.language !== "en" ? <div className="notice-box"><strong>{languageOptions.find((option) => option.code === route.language)?.name} input note</strong><p>Use the matching Unicode keyboard or input method configured on your device. Typnivo does not install or change keyboard layouts. For Japanese and Korean, allow your IME to compose and commit text before moving on.</p></div> : null}
      <RouteGuide path={route.path} />
    </>
  );
}

function TypingWorkspace({
  routeLabel,
  defaultLanguage,
  defaultMode,
  defaultKind,
  layoutName,
  accuracyMode = false
}: {
  routeLabel: string;
  defaultLanguage: Language;
  defaultMode: "practice" | "exam";
  defaultKind: TextKind;
  layoutName?: string;
  accuracyMode?: boolean;
}) {
  const [language, setLanguage] = useState<Language>(defaultLanguage);
  const [languageQuery, setLanguageQuery] = useState("");
  const matchingLanguages = languageOptions.filter((option) => `${option.name} ${option.group} ${option.code} ${"aliases" in option ? option.aliases : ""}`.toLocaleLowerCase().includes(languageQuery.trim().toLocaleLowerCase()));
  const filteredLanguages = matchingLanguages.some((option) => option.code === language) ? matchingLanguages : [languageOptions.find((option) => option.code === language)!, ...matchingLanguages];
  const [difficulty, setDifficulty] = useState<Difficulty>("beginner");
  const [mode, setMode] = useState<"practice" | "exam">(defaultMode);
  const [kind, setKind] = useState<TextKind>(defaultKind);
  const [durationChoice, setDurationChoice] = useState(accuracyMode ? "60" : "180");
  const [customMinutes, setCustomMinutes] = useState(5);
  const [customText, setCustomText] = useState(defaultCustomText);
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 10000));
  const target = useMemo(
    () => kind === "custom" ? customText.trim() || defaultCustomText : getPracticeText(language, difficulty, kind, seed),
    [language, difficulty, kind, customText, seed]
  );
  const targetUnits = useMemo(() => splitGraphemes(target), [target]);
  const durationSeconds = durationChoice === "custom" ? customMinutes * 60 : Number(durationChoice);
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"idle" | "running" | "complete">("idle");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const savedRef = useRef(false);
  const isComposingRef = useRef(false);
  const typedUnits = useMemo(() => splitGraphemes(value), [value]);
  const metrics = useMemo(() => calculateTypingMetrics(target, value, elapsedMs), [target, value, elapsedMs]);
  const characterErrors = useMemo(() => getCharacterErrorSummary(target, value, 4), [target, value]);
  const remainingSeconds = Math.max(0, durationSeconds - elapsedMs / 1000);
  const progress = targetUnits.length === 0 ? 0 : Math.min(100, (typedUnits.length / targetUnits.length) * 100);

  useEffect(() => {
    document.body.classList.toggle("typing-focus-mode", isFocusMode);
    return () => document.body.classList.remove("typing-focus-mode");
  }, [isFocusMode]);

  useEffect(() => {
    setValue("");
    setStatus("idle");
    setStartedAt(null);
    setElapsedMs(0);
    setCopied(false);
    isComposingRef.current = false;
    savedRef.current = false;
  }, [target, durationSeconds, mode]);

  useEffect(() => {
    if (status !== "running" || startedAt === null) return;
    const timer = window.setInterval(() => {
      const elapsed = Math.max(0, Date.now() - startedAt);
      const completedByTime = elapsed >= durationSeconds * 1000;
      setElapsedMs(Math.min(elapsed, durationSeconds * 1000));
      if (completedByTime) setStatus("complete");
    }, 150);
    return () => window.clearInterval(timer);
  }, [status, startedAt, durationSeconds]);

  useEffect(() => {
    if (status !== "complete" || savedRef.current) return;
    const record = {
      date: new Date().toISOString(),
      route: routeLabel,
      language,
      durationSeconds: Math.round(elapsedMs / 1000),
      wpm: Number(formatMetric(metrics.wordsPerMinute)),
      cpm: Math.round(metrics.charactersPerMinute),
      accuracy: Number(formatMetric(metrics.accuracy)),
      errors: metrics.incorrectCharacters
    };
    try {
      const oldValue = localStorage.getItem(HISTORY_KEY);
      const oldHistory = oldValue ? JSON.parse(oldValue) as typeof record[] : [];
      const nextHistory = [record, ...oldHistory].slice(0, 250);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(nextHistory));
      const oldBest = localStorage.getItem(BEST_KEY);
      const best = oldBest ? JSON.parse(oldBest) as { totalTests?: number; highestWpm?: number; highestCpm?: number; bestAccuracy?: number } : {};
      localStorage.setItem(BEST_KEY, JSON.stringify({
        totalTests: (best.totalTests || 0) + 1,
        highestWpm: Math.max(best.highestWpm || 0, record.wpm),
        highestCpm: Math.max(best.highestCpm || 0, record.cpm),
        bestAccuracy: Math.max(best.bestAccuracy || 0, record.accuracy)
      }));
    } catch {
      // Private browsing or storage restrictions should never interrupt a test.
    }
    savedRef.current = true;
  }, [status, routeLabel, language, elapsedMs, metrics]);

  function resetTest(): void {
    setValue("");
    setStatus("idle");
    setStartedAt(null);
    setElapsedMs(0);
    setCopied(false);
    isComposingRef.current = false;
    savedRef.current = false;
  }

  function commitTypingValue(rawValue: string): void {
    if (status === "complete") return;
    const entered = splitGraphemes(rawValue);
    const nextValue = entered.slice(0, targetUnits.length).join("");
    setValue(nextValue);
    let start = startedAt;
    if (start === null && entered.length > 0) {
      start = Date.now();
      setStartedAt(start);
      setStatus("running");
    }
    if (splitGraphemes(nextValue).length >= targetUnits.length && entered.length > 0) {
      setElapsedMs(Math.min(Date.now() - (start || Date.now()), durationSeconds * 1000));
      setStatus("complete");
    }
  }

  function onTypingChange(event: ChangeEvent<HTMLTextAreaElement>): void {
    if (status === "complete") return;
    if (isComposingRef.current) {
      setValue(event.currentTarget.value);
      return;
    }
    commitTypingValue(event.currentTarget.value);
  }

  function onTypingCompositionEnd(event: CompositionEvent<HTMLTextAreaElement>): void {
    isComposingRef.current = false;
    commitTypingValue(event.currentTarget.value);
  }

  function practiseMissedCharacters(): void {
    const drill = characterErrors
      .flatMap(({ character, count }) => Array.from({ length: Math.min(8, count + 2) }, () => character))
      .join(" ");
    if (!drill) return;
    resetTest();
    setCustomText(drill);
    setKind("custom");
  }

  function preventPasteShortcut(event: KeyboardEvent<HTMLTextAreaElement>): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "v") event.preventDefault();
    if (event.shiftKey && event.key === "Insert") event.preventDefault();
  }

  function resultText(): string {
    return [
      "Typnivo typing result",
      "Test: " + routeLabel,
      "Language: " + languageOptions.find((option) => option.code === language)?.name,
      "Mode: " + mode,
      "Duration: " + Math.round(elapsedMs / 1000) + " seconds",
      "WPM: " + formatMetric(metrics.wordsPerMinute),
      "CPM: " + Math.round(metrics.charactersPerMinute),
      "Accuracy: " + formatMetric(metrics.accuracy) + "%",
      "Correct characters: " + metrics.correctCharacters,
      "Incorrect characters: " + metrics.incorrectCharacters,
      "Correct words: " + metrics.correctWords,
      "Incorrect words: " + metrics.incorrectWords
    ].join("\n");
  }

  async function copyResult(): Promise<void> {
    try {
      await navigator.clipboard.writeText(resultText());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function downloadResult(): void {
    const file = new Blob([resultText() + "\n"], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "typnivo-typing-result.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  const durationOptions = [
    ["60", "1 minute"], ["120", "2 minutes"], ["180", "3 minutes"],
    ["300", "5 minutes"], ["600", "10 minutes"], ["900", "15 minutes"]
  ];

  return (
    <div className="workspace">
      <div className="workspace-toolbar">
        <div className="field language-picker"><span>Language</span><input aria-label="Search languages" type="search" value={languageQuery} onChange={(event) => setLanguageQuery(event.target.value)} placeholder="Search 17 languages…" /><select aria-label="Choose language" value={language} onChange={(event) => setLanguage(event.target.value as Language)}>{filteredLanguages.map((option) => <option key={option.code} value={option.code}>{option.name} · {option.group}{option.code === language && !matchingLanguages.some((match) => match.code === language) ? " · current" : ""}</option>)}</select><small aria-live="polite">{matchingLanguages.length} matching languages</small></div>
        <label className="field"><span>Difficulty</span><select value={difficulty} onChange={(event) => setDifficulty(event.target.value as Difficulty)}><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label>
        <label className="field"><span>Mode</span><select value={mode} onChange={(event) => setMode(event.target.value as "practice" | "exam")}><option value="practice">Practice</option><option value="exam">Exam simulation</option></select></label>
        <label className="field"><span>Text type</span><select value={kind} onChange={(event) => setKind(event.target.value as TextKind)}><option value="paragraph">Paragraph</option><option value="sentence">Sentences</option><option value="words">Common words</option><option value="numbers">Numbers</option><option value="punctuation">Punctuation</option><option value="custom">Custom text</option>{language === "en" ? <><option value="trivia">Quick trivia</option><option value="internet">Internet culture</option><option value="random">Surprise me</option></> : null}</select></label>
        <label className="field"><span>Duration</span><select value={durationChoice} onChange={(event) => setDurationChoice(event.target.value)}>{durationOptions.map(([valueOption, label]) => <option key={valueOption} value={valueOption}>{label}</option>)}<option value="custom">Custom</option></select></label>
        {durationChoice === "custom" ? <label className="field custom-duration"><span>Minutes (1–60)</span><input type="number" min="1" max="60" value={customMinutes} onChange={(event) => setCustomMinutes(Math.max(1, Math.min(60, Number(event.target.value) || 1)))} /></label> : null}
      </div>

      {kind === "custom" ? <label className="field custom-passage"><span>Your practice passage</span><textarea rows={3} value={customText} onChange={(event) => setCustomText(event.target.value)} /></label> : null}

      {language !== "en" ? <div className="input-hint"><strong>{layoutName ? layoutName + " input" : "Hindi Unicode input"}</strong><span>{layoutName === "Remington" ? "Choose the Remington variant configured on your device. Typnivo does not convert legacy keyboard mappings to Unicode." : "Use the Hindi keyboard or IME configured on your device. Typnivo measures the Unicode text it receives."}</span></div> : null}

      <div className="test-topline"><div><span className="live-dot"></span><span>{status === "running" ? "TEST IN PROGRESS" : status === "complete" ? "TEST COMPLETE" : "READY WHEN YOU ARE"}</span></div><div className="test-topline-actions"><span>{mode === "exam" ? "EXAM SIMULATION" : "PRACTICE MODE"}</span><button className="button button-secondary focus-toggle" type="button" aria-pressed={isFocusMode} onClick={() => setIsFocusMode((current) => !current)}>{isFocusMode ? "Exit focus mode" : "Focus mode"}</button></div></div>

      <div className="test-dashboard">
        <div className="timer-panel"><span className="stat-label">{status === "complete" ? "TIME USED" : "TIME REMAINING"}</span><strong className={remainingSeconds <= 10 && status === "running" ? "timer-value timer-warning" : "timer-value"}>{formatClock(status === "complete" ? elapsedMs / 1000 : remainingSeconds)}</strong><div className="progress-track" role="progressbar" aria-label="Typing progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><span style={{ width: progress + "%" }}></span></div><span className="small-note">{Math.round(progress)}% of passage typed</span></div>
        <div className="live-stat"><span className="stat-label">WPM</span><strong>{formatMetric(metrics.wordsPerMinute)}</strong><span>Words per minute</span></div>
        <div className="live-stat"><span className="stat-label">ACCURACY</span><strong>{formatMetric(metrics.accuracy)}%</strong><span>Correct characters</span></div>
        <div className="live-stat"><span className="stat-label">ERRORS</span><strong>{metrics.incorrectCharacters}</strong><span>Incorrect characters</span></div>
      </div>

      <div className="passage-panel">
        <div className="passage-heading"><span>PASSAGE</span><span>{targetUnits.length} characters</span></div>
        <div className={language === "en" ? "target-text" : "target-text unicode-text"} aria-label="Text to type">
          {targetUnits.map((character, index) => {
            const isTyped = index < typedUnits.length;
            const isCorrect = isTyped && typedUnits[index] === character;
            const className = !isTyped ? (index === typedUnits.length ? "target-current" : "") : isCorrect ? "target-correct" : "target-incorrect";
            return <span className={className} key={index}>{character}</span>;
          })}
        </div>
      </div>

      <label className="typing-input-label" htmlFor="typing-entry">TYPE THE PASSAGE HERE</label>
      <textarea
        id="typing-entry"
        className={language === "en" ? "typing-input" : "typing-input unicode-text"}
        value={value}
        onChange={onTypingChange}
        onCompositionStart={() => { isComposingRef.current = true; }}
        onCompositionEnd={onTypingCompositionEnd}
        onPaste={(event) => event.preventDefault()}
        onDrop={(event) => event.preventDefault()}
        onKeyDown={preventPasteShortcut}
        placeholder={status === "complete" ? "This test has finished. Start a new attempt to continue." : "Start typing here. The timer begins with your first character…"}
        rows={5}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        autoComplete="off"
        readOnly={status === "complete"}
        aria-describedby="typing-input-help"
      />
      <div className="input-footer" id="typing-input-help"><span>Paste and drag-and-drop are disabled during the test.</span><span>{typedUnits.length} / {targetUnits.length} characters</span></div>

      {status === "complete" ? (
        <section className="result-panel" aria-live="polite">
          <div className="result-heading"><div><p className="eyebrow">Session complete</p><h2>Your result</h2></div><span className="result-badge">Saved on this device</span></div>
          <div className="result-primary-grid">
            <div><span>WPM</span><strong>{formatMetric(metrics.wordsPerMinute)}</strong></div>
            <div><span>Accuracy</span><strong>{formatMetric(metrics.accuracy)}%</strong></div>
            <div><span>CPM</span><strong>{Math.round(metrics.charactersPerMinute)}</strong></div>
          </div>
          <div className="result-detail-grid">
            <div><span>Correct characters</span><strong>{metrics.correctCharacters}</strong></div>
            <div><span>Incorrect characters</span><strong>{metrics.incorrectCharacters}</strong></div>
            <div><span>Correct words</span><strong>{metrics.correctWords}</strong></div>
            <div><span>Incorrect words</span><strong>{metrics.incorrectWords}</strong></div>
            <div><span>Errors</span><strong>{metrics.incorrectCharacters}</strong></div>
            <div><span>Time used</span><strong>{formatClock(Math.round(elapsedMs / 1000))}</strong></div>
          </div>
          <p className="result-summary">{metrics.accuracy >= 95 ? "Strong accuracy. Keep your rhythm steady and build speed gradually." : metrics.accuracy >= 85 ? "A useful session. Review the words that caused errors before increasing speed." : "Slow the pace and focus on accuracy. Repeating shorter passages can help build control."}</p>
          {characterErrors.length > 0 ? (
            <div className="error-review" aria-labelledby="error-review-title">
              <div><h3 id="error-review-title">Characters to practise next</h3><p>These are the passage characters you mistyped most often in this session.</p></div>
              <div className="error-character-list">
                {characterErrors.map(({ character, count }) => <span className="error-character" key={character}><strong>{character}</strong><small>{count} {count === 1 ? "error" : "errors"}</small></span>)}
              </div>
              <button className="button button-secondary" type="button" onClick={practiseMissedCharacters}>Practise missed characters</button>
            </div>
          ) : null}
          <div className="result-actions"><button className="button button-primary" type="button" onClick={resetTest}>Retake test</button><button className="button button-secondary" type="button" onClick={() => { resetTest(); setSeed(seed + 1); }}>New passage</button><button className="button button-secondary" type="button" onClick={copyResult}>{copied ? "Copied" : "Copy result"}</button><button className="button button-secondary" type="button" onClick={downloadResult}>Download result</button></div>
        </section>
      ) : (
        <div className="workspace-actions"><button className="button button-primary" type="button" onClick={resetTest}>Reset test</button><button className="button button-secondary" type="button" onClick={() => { resetTest(); setSeed(seed + 1); }}>New passage</button><span className="small-note">Your recent results stay in this browser only.</span></div>
      )}
    </div>
  );
}

type ExamAttempt = { date: string; className: string; subject: ExamSubject; score: number; total: number; accuracy: number; seconds: number };
function ExamPracticePage() {
  const [className, setClassName] = useState("8");
  const [subject, setSubject] = useState<ExamSubject>("Mathematics");
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1000));
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [active, setActive] = useState(0);
  const [remaining, setRemaining] = useState(480);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [history, setHistory] = useState<ExamAttempt[]>([]);
  const [best, setBest] = useState(0);
  const attemptSavedRef = useRef(false);

  const band: GradeBand = Number(className) <= 8 ? "6-8" : Number(className) <= 10 ? "9-10" : "11-12";
  const correctCount = questions.filter((question) => answers[question.id] === question.answer).length;
  const answeredCount = questions.filter((question) => answers[question.id] !== undefined).length;
  const wrongCount = answeredCount - correctCount;
  const scorePercent = questions.length ? Math.round(correctCount / questions.length * 100) : 0;
  const elapsed = startedAt === null ? 0 : Math.min(480, 480 - remaining);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(EXAM_HISTORY_KEY);
      const parsed: ExamAttempt[] = saved ? JSON.parse(saved) : [];
      setHistory(parsed.slice(0, 5));
      setBest(parsed.reduce((highest, attempt) => Math.max(highest, attempt.accuracy), 0));
    } catch { setHistory([]); }
  }, []);

  useEffect(() => {
    if (startedAt === null || finished) return;
    const timer = window.setInterval(() => {
      setRemaining((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          setFinished(true);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [startedAt, finished]);

  function startExam(nextSeed = seed): void {
    const next = getQuestionsForExam(band, subject, nextSeed);
    attemptSavedRef.current = false;
    setQuestions(next);
    setAnswers({});
    setActive(0);
    setRemaining(480);
    setStartedAt(Date.now());
    setFinished(false);
  }

  function finishExam(): void {
    if (finished || questions.length === 0) return;
    setFinished(true);
  }

  useEffect(() => {
    if (!finished || attemptSavedRef.current || questions.length === 0) return;
    attemptSavedRef.current = true;
    const attempt: ExamAttempt = { date: new Date().toISOString(), className, subject, score: correctCount, total: questions.length, accuracy: scorePercent, seconds: 480 - remaining };
    try {
      const old: ExamAttempt[] = JSON.parse(localStorage.getItem(EXAM_HISTORY_KEY) || "[]");
      const next = [attempt, ...old].slice(0, 100);
      localStorage.setItem(EXAM_HISTORY_KEY, JSON.stringify(next));
      setHistory(next.slice(0, 5));
      setBest(Math.max(best, scorePercent));
    } catch { /* Results remain visible even if storage is unavailable. */ }
  }, [finished, questions.length]);

  const activeQuestion = questions[active];
  const savedTime = finished ? Math.max(0, elapsed) : elapsed;

  return (
    <div className="exam-practice">
      <section className="exam-setup">
        <div className="exam-setup-copy"><span className="eyebrow">CLASS-WISE PRACTICE</span><h2>Study smart. Check what you know.</h2><p>Select your class and subject. Answer the questions, submit your test and get a marked review with explanations and revision tips.</p><div className="exam-facts"><span>✓ 4 questions per set</span><span>✓ 8-minute timer</span><span>✓ 1 mark each · no negative marking</span><span>✓ Saved on this device</span></div></div>
        <div className="exam-setup-form">
          <label className="field"><span>Select class</span><select value={className} onChange={(event) => setClassName(event.target.value)}>{Array.from({length:7},(_,i)=>String(i+6)).map((grade)=><option value={grade} key={grade}>Class {grade}</option>)}</select></label>
          <label className="field"><span>Select subject</span><select value={subject} onChange={(event) => setSubject(event.target.value as ExamSubject)}>{examSubjects.map((item)=><option key={item}>{item}</option>)}</select></label>
          <div className="exam-selected-level"><span>QUESTION LEVEL</span><strong>{gradeBands.find((item)=>item.value===band)?.label}</strong><small>Questions are selected from this class band.</small></div>
          <button className="button button-primary exam-start-button" type="button" onClick={()=>startExam()}>{questions.length && !finished ? "Restart practice set" : "Start practice test"} <span aria-hidden="true">→</span></button>
        </div>
      </section>

      {questions.length > 0 && !finished ? (
        <section className="exam-question-panel" aria-live="polite">
          <div className="exam-session-top"><div><span className="eyebrow">YOUR TEST</span><strong>{subject} · Class {className}</strong></div><div className="exam-countdown"><span>TIME LEFT</span><strong>{formatClock(remaining)}</strong></div></div>
          <div className="exam-progress"><span style={{width: ((active+1)/questions.length*100)+"%"}} /></div>
          <div className="exam-question-meta"><span>QUESTION {active+1} OF {questions.length}</span><span>{answeredCount} answered</span></div>
          {activeQuestion ? <div className="exam-question"><h3>{activeQuestion.question}</h3><div className="exam-options" role="group" aria-label="Answer options">
            {activeQuestion.options.map((option,index)=><button type="button" key={option} className={"exam-option"+(answers[activeQuestion.id]===index?" is-selected":"")} aria-pressed={answers[activeQuestion.id]===index} onClick={()=>setAnswers((current)=>({...current,[activeQuestion.id]:index}))}><span className="option-letter">{String.fromCharCode(65+index)}</span><span>{option}</span></button>)}
          </div></div> : null}
          <div className="exam-question-actions"><button className="button button-secondary" type="button" disabled={active===0} onClick={()=>setActive((value)=>Math.max(0,value-1))}>Previous</button><span>{answeredCount} / {questions.length} answered</span>{active<questions.length-1?<button className="button button-primary" type="button" onClick={()=>setActive((value)=>Math.min(questions.length-1,value+1))}>Next question →</button>:<button className="button button-primary" type="button" onClick={finishExam}>Submit answers</button>}</div>
          {active===questions.length-1 && answeredCount<questions.length ? <p className="exam-unanswered-note">You still have unanswered questions. You can submit now or go back and complete them.</p> : null}
        </section>
      ) : null}

      {finished ? (
        <section className="exam-results" aria-live="polite">
          <div className="exam-result-heading"><div><span className="eyebrow">TEST FINISHED</span><h2>Your result</h2><p>Class {className} · {subject}</p></div><div className="exam-score-circle"><strong>{correctCount}/{questions.length}</strong><span>{scorePercent}%</span></div></div>
          <div className="exam-result-stats"><div><span>MARKS</span><strong>{correctCount} / {questions.length}</strong></div><div><span>CORRECT</span><strong>{correctCount}</strong></div><div><span>WRONG</span><strong>{wrongCount}</strong></div><div><span>NOT ANSWERED</span><strong>{questions.length-answeredCount}</strong></div><div><span>TIME TAKEN</span><strong>{formatClock(savedTime)}</strong></div></div>
          <div className="exam-feedback"><strong>{scorePercent===100?"Excellent work.":scorePercent>=75?"Good progress.":"Keep practising — you can improve this."}</strong><p>{scorePercent>=75?"Review the explanations to strengthen what you already know.":"Start with the improvement tips below, then try another set to measure your progress."}</p></div>
          <div className="exam-review"><h3>Answer review & what to improve</h3>{questions.map((question,index)=>{const chosen=answers[question.id];const correct=chosen===question.answer;return <article className={"exam-review-item "+(correct?"is-correct":"is-wrong")} key={question.id}><div className="review-title"><span>Q{index+1}</span><strong>{question.question}</strong><b>{chosen===undefined?"Not answered":correct?"Correct":"Incorrect"}</b></div><p><strong>Your answer:</strong> {chosen===undefined?"No answer":question.options[chosen]}</p><p><strong>Correct answer:</strong> {question.options[question.answer]}</p><p>{question.explanation}</p>{!correct?<div className="improve-tip"><strong>Revise this:</strong> {question.improve}</div>:null}</article>;})}</div>
          <div className="result-actions"><button className="button button-primary" type="button" onClick={()=>{const nextSeed=seed+1;setSeed(nextSeed);startExam(nextSeed);}}>Try another set</button><button className="button button-secondary" type="button" onClick={()=>{setQuestions([]);setFinished(false);setStartedAt(null);}}>Change class or subject</button></div>
        </section>
      ) : null}

      <section className="exam-history-panel"><div><span className="eyebrow">YOUR SAVED PROGRESS</span><h3>Best score: {best}%</h3><p>Practice attempts are stored in this browser only. No account is required.</p></div>{history.length?<div className="exam-history-list">{history.slice(0,3).map((item,index)=><div key={item.date+index}><strong>Class {item.className} · {item.subject}</strong><span>{item.score}/{item.total} marks · {item.accuracy}% · {formatClock(item.seconds)}</span></div>)}</div>:<p className="small-note">Your completed exam attempts will appear here.</p>}</section>
      <div className="notice-box"><strong>Practice material, not an official paper</strong><p>These are original sample questions for independent learning. Syllabuses and chapter coverage vary by board and school; use your textbook and teacher's guidance as the source of truth.</p></div>
    </div>
  );
}

function MyProgressPage() {
  const [sessions, setSessions] = useState<SavedSession[]>([]);
  const [examAttempts, setExamAttempts] = useState<ExamAttempt[]>([]);
  const [records, setRecords] = useState({ totalTests: 0, highestWpm: 0, highestCpm: 0, bestAccuracy: 0 });
  useEffect(() => {
    try {
      setSessions(JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]"));
      setExamAttempts(JSON.parse(localStorage.getItem(EXAM_HISTORY_KEY) || "[]"));
      const saved = localStorage.getItem(BEST_KEY);
      if (saved) setRecords({ totalTests: 0, highestWpm: 0, highestCpm: 0, bestAccuracy: 0, ...JSON.parse(saved) });
    } catch { /* Keep the page usable when browser storage is blocked. */ }
  }, []);
  const averageWpm = sessions.length ? sessions.reduce((total, item) => total + item.wpm, 0) / sessions.length : 0;
  const averageAccuracy = sessions.length ? sessions.reduce((total, item) => total + item.accuracy, 0) / sessions.length : 0;
  const recentTrend = sessions.slice(0, 10).reverse();
  const chartMax = Math.max(1, ...recentTrend.map((item) => item.wpm));

  function exportProgress(): void {
    const payload = { exportedAt: new Date().toISOString(), records, typingSessions: sessions, examAttempts };
    const file = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "typnivo-progress.json";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function clearAll(): void {
    if (!window.confirm("Clear all saved Typnivo results and personal records from this browser?")) return;
    for (const key of [HISTORY_KEY, BEST_KEY, EXAM_HISTORY_KEY]) localStorage.removeItem(key);
    setSessions([]);
    setExamAttempts([]);
    setRecords({ totalTests: 0, highestWpm: 0, highestCpm: 0, bestAccuracy: 0 });
  }
  return (
    <>
      <PageIntro eyebrow="Your private dashboard" title="My progress" description="Review your typing personal bests, recent tests and school exam attempts. Your results are stored in this browser, not in a cloud account." />
      <div className="record-grid progress-record-grid">
        <div className="record-card"><span>HIGHEST TYPING SPEED</span><strong>{formatMetric(records.highestWpm)} <small>WPM</small></strong><p>Personal best</p></div>
        <div className="record-card"><span>BEST ACCURACY</span><strong>{formatMetric(records.bestAccuracy)}<small>%</small></strong><p>Personal best</p></div>
        <div className="record-card"><span>BEST CHARACTER RATE</span><strong>{Math.round(records.highestCpm)} <small>CPM</small></strong><p>Personal best</p></div>
        <div className="record-card"><span>TYPING TESTS</span><strong>{records.totalTests}</strong><p>Completed attempts</p></div>
      </div>
      <section className="progress-history">
        <div className="section-heading"><div><p className="eyebrow">Typing performance</p><h2>Your recent trend</h2><p className="section-copy">Average speed {formatMetric(averageWpm)} WPM · Average accuracy {formatMetric(averageAccuracy)}% across saved sessions.</p></div><span className="progress-count">{sessions.length} saved</span></div>
        {recentTrend.length ? <div className="progress-chart" role="img" aria-label={"Typing speed for the latest " + recentTrend.length + " sessions. Average " + formatMetric(averageWpm) + " words per minute."}>
          {recentTrend.map((item, index) => <div className="progress-chart-column" key={item.date + index}><span className="progress-chart-value">{formatMetric(item.wpm)}</span><div className="progress-chart-track"><span style={{ height: Math.max(5, item.wpm / chartMax * 100) + "%" }} /></div><span className="progress-chart-date">{new Date(item.date).toLocaleDateString(undefined, { day: "numeric", month: "short" })}</span></div>)}
        </div> : <div className="recent-session-empty"><p>Complete a typing test to start your personal trend chart.</p></div>}
      </section>
      <section className="progress-history">
        <div className="section-heading"><div><p className="eyebrow">Typing history</p><h2>Saved typing sessions</h2><p className="section-copy">Showing up to 250 recent completed sessions. Your personal-best totals remain saved separately.</p></div><span className="progress-count">{sessions.length} saved</span></div>
        {sessions.length ? <div className="progress-table">{sessions.map((item,index)=><div className="progress-row" key={item.date+index}><div><strong>{item.route}</strong><span>{new Date(item.date).toLocaleString()} · {languageOptions.find((option)=>option.code===item.language)?.name || item.language}</span></div><b>{formatMetric(item.wpm)} WPM</b><b>{Math.round(item.cpm)} CPM</b><b>{formatMetric(item.accuracy)}%</b><span>{item.errors} errors</span></div>)}</div>:<div className="recent-session-empty"><p>No typing tests saved yet.</p><Link className="text-link" to="/typing-test">Start a typing test →</Link></div>}
      </section>
      <section className="progress-history">
        <div className="section-heading"><div><p className="eyebrow">School practice</p><h2>Exam attempts</h2><p className="section-copy">Each completed quiz saves its marks, accuracy and time taken.</p></div><span className="progress-count">{examAttempts.length} saved</span></div>
        {examAttempts.length ? <div className="progress-table">{examAttempts.map((item,index)=><div className="progress-row exam-progress-row" key={item.date+index}><div><strong>Class {item.className} · {item.subject}</strong><span>{new Date(item.date).toLocaleString()}</span></div><b>{item.score}/{item.total} marks</b><b>{item.accuracy}%</b><b>{formatClock(item.seconds)}</b><span>Time taken</span></div>)}</div>:<div className="recent-session-empty"><p>No exam attempts saved yet.</p><Link className="text-link" to="/exam-practice">Start class-wise practice →</Link></div>}
      </section>
      <div className="progress-actions"><p>Your records stay on this device. Export a copy before clearing browser data.</p><div className="progress-action-buttons"><button className="button button-secondary" type="button" onClick={exportProgress} disabled={!sessions.length && !examAttempts.length}>Export my data</button><button className="button button-secondary" type="button" onClick={clearAll}>Clear all saved records</button></div></div>
    </>
  );
}

function ChallengesPage() {
  const challenges = [
    { title: "Quick trivia", count: "25 original prompts", detail: "Short knowledge questions across science, technology, nature and everyday facts. Type the prompt, then check what you know afterwards.", kind: "trivia", tag: "Curiosity" },
    { title: "Internet culture", count: "25 original prompts", detail: "Relatable, light-hearted situations about tabs, notifications, updates and everyday digital life. No copied memes or distracting game mechanics.", kind: "internet", tag: "Light practice" },
    { title: "Surprise me", count: "A mixed selection", detail: "Switch between original challenges, short sentences and practice passages for a varied typing session.", kind: "random", tag: "Mixed" }
  ];
  return (
    <>
      <PageIntro eyebrow="Original practice library" title="Typing challenges" description="Choose a short, original prompt set when you want a change from standard passages. Your normal typing metrics and private session history still apply." />
      <div className="challenge-grid">
        {challenges.map((challenge) => <article className="challenge-card" key={challenge.kind}>
          <span className="challenge-tag">{challenge.tag}</span>
          <h2>{challenge.title}</h2>
          <p>{challenge.detail}</p>
          <div className="challenge-card-footer"><span>{challenge.count}</span><Link className="button button-primary" to={"/typing-test/english?kind=" + challenge.kind}>Start challenge</Link></div>
        </article>)}
      </div>
      <p className="small-note">These are original, locally bundled practice prompts, not a live news or trending feed. Start a new passage in the typing workspace to rotate the selection.</p>
    </>
  );
}

function SpeedCalculator() {
  const [characters, setCharacters] = useState("1200");
  const [minutes, setMinutes] = useState("5");
  const [errors, setErrors] = useState("12");
  const characterCount = Math.max(0, Number(characters) || 0);
  const errorCount = Math.max(0, Math.min(characterCount, Number(errors) || 0));
  const time = Math.max(0, Number(minutes) || 0);
  const correct = Math.max(0, characterCount - errorCount);
  const wpm = time > 0 ? correct / 5 / time : 0;
  const cpm = time > 0 ? correct / time : 0;
  const accuracy = characterCount > 0 ? correct / characterCount * 100 : 0;
  return (
    <div className="calculator-layout">
      <div className="calculator-form">
        <label className="field"><span>Total characters typed</span><input type="number" min="0" inputMode="numeric" value={characters} onChange={(event) => setCharacters(event.target.value)} /></label>
        <label className="field"><span>Time taken (minutes)</span><input type="number" min="0" step="0.1" inputMode="decimal" value={minutes} onChange={(event) => setMinutes(event.target.value)} /></label>
        <label className="field"><span>Incorrect characters (optional)</span><input type="number" min="0" inputMode="numeric" value={errors} onChange={(event) => setErrors(event.target.value)} /></label>
        <p className="small-note">This calculator uses five characters, including spaces, as one standard word for WPM estimation.</p>
      </div>
      <div className="calculator-results">
        <p className="eyebrow">Your calculated speed</p>
        <div className="calculator-main"><strong>{time > 0 ? formatMetric(wpm) : "—"}</strong><span>WPM</span></div>
        <div className="result-detail-grid">
          <div><span>Characters per minute</span><strong>{time > 0 ? Math.round(cpm) : "—"}</strong></div>
          <div><span>Accuracy</span><strong>{characterCount > 0 ? formatMetric(accuracy) + "%" : "—"}</strong></div>
          <div><span>Correct characters</span><strong>{correct}</strong></div>
          <div><span>Estimated errors</span><strong>{errorCount}</strong></div>
        </div>
        {time <= 0 ? <p className="validation-note">Enter a time greater than zero to calculate your speed.</p> : null}
      </div>
    </div>
  );
}

function LessonsPage() {
  return (
    <>
      <PageIntro eyebrow="Guided practice" title="Typing practice lessons" description="Build good habits in small steps. Choose a level, practise a focused skill and use a timed test to review your progress." />
      <div className="lesson-groups">
        {lessonGroups.map((group, groupIndex) => (
          <section className="lesson-group" key={group.level}>
            <div className="lesson-group-intro"><span>LEVEL 0{groupIndex + 1}</span><h2>{group.level}</h2><p>{group.description}</p></div>
            <div className="lesson-list">
              {group.lessons.map((lesson, lessonIndex) => (
                <article className="lesson-row" key={lesson.title}><div className="lesson-number">{String(lessonIndex + 1).padStart(2, "0")}</div><div><h3>{lesson.title}</h3><p>{lesson.detail}</p></div><Link className="text-link" to={"/typing-test/english?kind=" + lesson.kind}>Practise →</Link></article>
              ))}
            </div>
          </section>
        ))}
      </div>
      <section className="keyboard-guide" aria-labelledby="keyboard-guide-title">
        <p className="eyebrow">Beginner reference</p>
        <h2 id="keyboard-guide-title">A simple touch-typing finger guide</h2>
        <p>Rest your fingers lightly on the home row. Reach for nearby keys with the same finger, then return to the home row. This is a standard QWERTY reference; keyboard layouts and accessibility needs can vary.</p>
        <dl className="key-guide-grid">
          <div><dt>Left little finger</dt><dd>Q · A · Z</dd></div>
          <div><dt>Left ring finger</dt><dd>W · S · X</dd></div>
          <div><dt>Left middle finger</dt><dd>E · D · C</dd></div>
          <div><dt>Left index finger</dt><dd>R · F · V · T · G · B</dd></div>
          <div><dt>Right index finger</dt><dd>Y · H · N · U · J · M</dd></div>
          <div><dt>Right middle finger</dt><dd>I · K · ,</dd></div>
          <div><dt>Right ring finger</dt><dd>O · L · .</dd></div>
          <div><dt>Right little finger</dt><dd>P · ; · / and nearby modifier keys</dd></div>
          <div><dt>Thumbs</dt><dd>Space bar</dd></div>
        </dl>
        <p className="small-note">Start with the home row: A S D F and J K L ;. Keep wrists relaxed and avoid forcing a finger position that causes discomfort.</p>
      </section>
      <div className="notice-box"><strong>Tip</strong><p>Practise slowly enough to stay accurate. Increase speed after your accuracy becomes consistent across different passages.</p></div>
    </>
  );
}

function InfoPage({ route }: { route: RouteInfo }) {
  if (route.kind === "about") return (
    <>
      <PageIntro eyebrow="Our purpose" title={route.heading} description={route.subheading} />
      <section className="content-section"><h2>Typing practice without barriers</h2><p>Typnivo is designed to make useful typing practice easy to access. The core tools work without an account, and routine typing tests are processed in your browser.</p><h2>Built for different goals</h2><p>Practise English or Hindi, work through skill-based lessons, or use independent CPCT-oriented and SSC-oriented simulations as part of your preparation. The platform is intended for learners worldwide, with practical routes for Indian students and job aspirants.</p><h2>Our approach</h2><p>We favour clear measurement, accessible controls, fast pages and honest explanations over distracting features. Typnivo does not claim affiliation with any examination authority.</p></section>
    </>
  );
  if (route.kind === "contact") return (
    <>
      <PageIntro eyebrow="We welcome useful feedback" title={route.heading} description={route.subheading} />
      <section className="contact-card"><div><h2>Report a problem or suggest an improvement</h2><p>For now, the public project issue tracker is the support channel. Include the page URL, your device and browser, what you expected to happen, and what happened instead. Do not post passwords or private information.</p><a className="button button-primary" href="https://github.com/khelkutumb/TYPNIVO/issues/new" target="_blank" rel="noreferrer">Open Typnivo issue tracker ↗</a></div><div className="contact-note"><span className="eyebrow">Before you report</span><p>Try refreshing the page and note whether the issue occurs with another browser or keyboard. This helps us reproduce it.</p></div></section>
    </>
  );
  if (route.kind === "privacy") return (
    <>
      <PageIntro eyebrow="Your data" title={route.heading} description={route.subheading} />
      <section className="content-section"><p className="policy-date">Last updated: 2 December 2026</p><h2>Typing text and test results</h2><p>During ordinary practice, the passage you type and the live typing calculations are processed in your browser. Typing text is not sent to a Typnivo application server. Recent result summaries and your theme preference may be stored in your browser's local storage so they remain available on that device. You can clear this information through your browser's site-data settings.</p><h2>Accounts and databases</h2><p>Typnivo does not require registration to use the core tools. No account profile or cloud-synced typing history is part of this release.</p><h2>Hosting and technical information</h2><p>The website is delivered through Cloudflare Pages. Cloudflare may process connection, security and delivery information as part of providing its services. Refer to Cloudflare's own privacy materials for information about its processing.</p><h2>Analytics and advertising</h2><p>This release does not intentionally load third-party advertising or analytics scripts. If advertising or analytics are added later, this policy and any required consent controls will be updated before they are enabled.</p><h2>Children and personal information</h2><p>Do not enter personal, confidential or sensitive information into custom practice passages. The custom passage feature is intended for typing exercises, not for storing personal records.</p><h2>Policy updates</h2><p>This policy may be revised when the product's data practices change. The date at the top indicates the latest published revision.</p></section>
    </>
  );
  if (route.kind === "terms") return (
    <>
      <PageIntro eyebrow="Using the platform" title={route.heading} description={route.subheading} />
      <section className="content-section"><p className="policy-date">Last updated: 2 December 2026</p><h2>Permitted use</h2><p>You may use Typnivo for personal learning, typing practice and preparation. Do not misuse the service, attempt to disrupt its availability, or use it to upload or distribute unlawful material.</p><h2>Practice results</h2><p>Typing measurements are estimates based on the text entered in the browser and the time recorded by the page. They are learning aids, not certified examination scores or proof of eligibility.</p><h2>Examination preparation</h2><p>CPCT-oriented, SSC-oriented and other government-exam practice pages are independent simulations. Typnivo is not an official examination platform and does not guarantee that a practice passage or setting matches a future examination.</p><h2>Availability and changes</h2><p>We aim to keep the tools available and accurate, but features may be changed, interrupted or removed as the service evolves. We do not promise uninterrupted availability or a particular result.</p><h2>Third-party services</h2><p>The site is hosted by Cloudflare. Links to external websites are provided for convenience; their content and policies are controlled by those providers.</p><h2>Contact</h2><p>Use the public issue tracker linked on the Contact page for product questions and feedback.</p></section>
    </>
  );
  return (
    <>
      <PageIntro eyebrow="Important information" title={route.heading} description={route.subheading} />
      <section className="content-section"><p className="policy-date">Last updated: 2 December 2026</p><h2>Typing calculations</h2><p>WPM is calculated using five correctly typed characters as one standard word. CPM counts correct characters per minute. Accuracy is the proportion of typed characters that match the corresponding passage characters. Results can differ from examination authorities' scoring methods.</p><h2>Keyboard layouts and Hindi text</h2><p>Hindi Mangal refers to a Unicode font workflow, not a keyboard installer. Remington layouts have variants and may require operating-system configuration. Typnivo measures the Unicode text received from your configured keyboard or input method and does not convert layouts.</p><h2>Exam simulations</h2><p>All examination practice is independent and unofficial. Names such as CPCT and SSC are used only to describe the intended preparation context. Typnivo is not endorsed by or affiliated with the relevant authorities. Always confirm current eligibility, instructions, duration, language and scoring rules with the official authority.</p><h2>No guarantee</h2><p>Practice tools are provided for educational use. We do not guarantee a particular typing speed, examination result, appointment or selection outcome.</p></section>
    </>
  );
}

function AppRouter() {
  const location = useLocation();
  const route = getRoute(location.pathname);
  useEffect(() => {
    if (route) updateSeo(route, location.pathname.replace(/\/+$/u, "") || "/");
  }, [route, location.pathname]);

  if (!route) return <main className="page-shell"><PageIntro eyebrow="404" title="This page is not here." description="The address may have changed, or the page may not exist." /><Link className="button button-primary" to="/">Return home</Link></main>;
  if (route.kind === "home") return <HomePage />;
  if (route.kind === "challenges") return <main className="page-shell"><ChallengesPage /></main>;
  if (route.kind === "typing") return <main className="page-shell"><TypingPage route={route} /></main>;
  if (route.kind === "speed") return <main className="page-shell"><PageIntro eyebrow="Free typing tool" title={route.heading} description={route.subheading} /><SpeedCalculator /><section className="content-section"><h2>How WPM is estimated</h2><p>Typnivo uses five correct characters, including spaces, as one standard word. Divide your correct characters by five and then by the number of minutes taken. CPM is correct characters divided by minutes. Accuracy is correct characters divided by all typed characters.</p></section></main>;
  if (route.kind === "lessons") return <main className="page-shell"><LessonsPage /></main>;
  if (route.kind === "exam-practice") return <main className="page-shell"><PageIntro eyebrow="School learning" title={route.heading} description={route.subheading} /><ExamPracticePage /></main>;
  if (route.kind === "progress") return <main className="page-shell"><MyProgressPage /></main>;
  return <main className="page-shell"><InfoPage route={route} /></main>;
}

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      const saved = localStorage.getItem("typnivo-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      // Use the system preference when storage is unavailable.
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    try { localStorage.setItem("typnivo-theme", theme); } catch { /* Ignore storage restrictions. */ }
  }, [theme]);

  return (
    <div className="app-frame">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header theme={theme} onThemeToggle={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <div id="main-content"><AppRouter /></div>
      <QuickLaunchBar />
      <Footer />
    </div>
  );
}