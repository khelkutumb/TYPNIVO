import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PillNav from "../components/PillNav";
import { languageOptions, type Language } from "../lib/content";
import siteConfig from "../../site-config.json";
import { formatClock, formatMetric } from "../lib/typing";

import { routes, type RouteInfo } from "../data/siteRoutes";
export { routes };
export type { RouteInfo };
export type SavedMistake = { expected: string; actual: string; index: number };
export type SavedSession = {
  date: string; route: string; language: Language; durationSeconds: number; wpm: number;
  cpm: number; accuracy: number; errors: number; mistakes?: SavedMistake[];
};
export const HISTORY_KEY = "typerekha-history-v1";
export const BEST_KEY = "typerekha-records-v1";
export const EXAM_HISTORY_KEY = "typerekha-exam-history-v1";
if (typeof window !== "undefined") {
  for (const [current, legacy] of [
    [HISTORY_KEY, "typnivo-history-v1"],
    [BEST_KEY, "typnivo-records-v1"],
    [EXAM_HISTORY_KEY, "typnivo-exam-history-v1"],
    ["typerekha-custom-exam-questions-v1", "typnivo-custom-exam-questions-v1"],
    ["typerekha-exam-notes-v1", "typnivo-exam-notes-v1"],
    ["typerekha-weekly-typist-v1", "typnivo-weekly-typist-v1"],
    ["typerekha-mouse-zone-progress-v1", "typnivo-mouse-zone-progress-v1"],
    ["typerekha-typing-arcade-progress-v1", "typnivo-typing-arcade-progress-v1"],
    ["typerekha-theme", "typnivo-theme"],
    ["typerekha-fun-run-v1", "typnivo-fun-run-v1"],
    ["typerekha-lesson-progress-v1", "typnivo-lesson-progress-v1"]
  ]) {
    try {
      if (localStorage.getItem(current) === null) {
        const saved = localStorage.getItem(legacy);
        if (saved !== null) { localStorage.setItem(current, saved); localStorage.removeItem(legacy); }
      }
    } catch { /* Ignore restricted browser storage. */ }
  }
}
export const defaultCustomText = "Practice makes progress. Read carefully, type steadily, and let accuracy lead your speed.";
export const SITE_ORIGIN = siteConfig.origin;
export function getRoute(path: string): RouteInfo | undefined {
  const cleanPath = path.replace(/\/+$/u, "") || "/";
  return routes.find((route) => route.path === cleanPath);
}

export function setMeta(selector: string, attribute: string, value: string, createTag = "meta"): void {
  let element = document.head.querySelector(selector) as HTMLElement | null;
  if (!element) {
    element = document.createElement(createTag);
    if (attribute === "name" || attribute === "property" || attribute === "rel") {
      const selectedAttribute = selector.split('"')[1];
      if (selectedAttribute) element.setAttribute(attribute, selectedAttribute);
    }
    document.head.appendChild(element);
  }
  if (attribute === "rel") element.setAttribute("href", value);
  else element.setAttribute("content", value);
}

export function updateSeo(route: RouteInfo, pathname: string): void {
  document.title = route.title;
  document.documentElement.lang = route.language ?? "en";
  setMeta('meta[name="description"]', "name", route.description);
  setMeta('meta[property="og:title"]', "property", route.title);
  setMeta('meta[property="og:description"]', "property", route.description);
  setMeta('meta[property="og:url"]', "property", SITE_ORIGIN + (pathname === "/" ? "/" : pathname));
  setMeta('meta[property="og:image"]', "property", SITE_ORIGIN + "/typerekha-logo.png");
  setMeta('meta[property="og:image:alt"]', "property", "Typerekha — typing tests, learning tools, school exam practice and games");
  setMeta('meta[name="twitter:card"]', "name", "summary_large_image");
  const locale = ({ en: "en_IN", hi: "hi_IN", kn: "kn_IN", ta: "ta_IN", te: "te_IN", ml: "ml_IN", bn: "bn_IN", mr: "mr_IN", gu: "gu_IN", pa: "pa_IN", or: "or_IN", ja: "ja_JP", ko: "ko_KR", es: "es_ES", fr: "fr_FR", de: "de_DE", pt: "pt_BR" } as Record<string, string>)[route.language ?? "en"] ?? "en_IN";
  setMeta('meta[property="og:locale"]', "property", locale);

  setMeta('meta[name="twitter:title"]', "name", route.title);
  setMeta('meta[name="twitter:description"]', "name", route.description);
  const robots = route.indexable === false ? "noindex, follow" : "index, follow, max-image-preview:large";
  setMeta('meta[name="robots"]', "name", robots);
  setMeta('meta[name="googlebot"]', "name", robots);
  setMeta('link[rel="canonical"]', "rel", SITE_ORIGIN + (pathname === "/" ? "/" : pathname), "link");

  let schema = document.getElementById("typerekha-structured-data") as HTMLScriptElement | null;
  if (!schema) {
    schema = document.createElement("script");
    schema.id = "typerekha-structured-data";
    schema.type = "application/ld+json";
    document.head.appendChild(schema);
  }
  const url = SITE_ORIGIN + (pathname === "/" ? "/" : pathname);
  const page = {
    "@type": "WebPage",
    "@id": url + "#webpage",
    name: route.title,
    description: route.description,
    inLanguage: route.language ?? "en",
    url,
    isPartOf: { "@id": SITE_ORIGIN + "/#website" },
    ...(pathname === "/" ? {} : { breadcrumb: { "@id": url + "#breadcrumb" } })
  };
  const graph = pathname === "/"
    ? [
        { "@type": "Organization", "@id": SITE_ORIGIN + "/#organization", name: "Typerekha", url: SITE_ORIGIN + "/" },
        { "@type": "WebSite", "@id": SITE_ORIGIN + "/#website", name: "Typerekha", url: SITE_ORIGIN + "/", publisher: { "@id": SITE_ORIGIN + "/#organization" }, inLanguage: "en-IN" },
        page
      ]
    : [
        page,
        { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN + "/" },
          { "@type": "ListItem", position: 2, name: route.heading, item: url }
        ] }
      ];
  schema.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}
export function Header({ theme, onThemeToggle }: { theme: "light" | "dark"; onThemeToggle: () => void }) {
  return <PillNav theme={theme} onThemeToggle={onThemeToggle} />;
}

export function Footer() {
  const groups = [
    { title: "Explore", links: [
      ["Game Zone", "/games"], ["Tools directory", "/tools"], ["Speed calculator", "/tools/speed-calculator"], ["Keyboard guide", "/keyboard-guide"],
      ["Typing speed guide", "/typing-speed-guide"], ["How it works", "/how-it-works"]
    ] },
    { title: "About & support", links: [
      ["Help centre", "/help"], ["About Typerekha", "/about"], ["Accessibility", "/accessibility"], ["Contact", "/contact"]
    ] },
    { title: "Feedback", links: [
      ["Report a problem", "/report-a-problem"], ["Share feedback", "/feedback"]
    ] },
    { title: "Policies", links: [
      ["Privacy policy", "/privacy-policy"], ["Terms & conditions", "/terms-and-conditions"],
      ["Cookie policy", "/cookie-policy"], ["Disclaimer", "/disclaimer"]
    ] }
  ];
  return (
    <footer className="site-footer typerekha-footer">
      <div className="footer-grid typerekha-footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand"><img className="brand-mark" src="/typerekha-logo.png" alt="" width="32" height="32" /><span className="brand-wordmark">typerekha<span className="brand-period">.</span></span></Link>
          <p>Free typing tests, lessons and games.</p>
        </div>
        {groups.map((group) => (
          <div className="footer-link-group" key={group.title}>
            <h3>{group.title}</h3>
            {group.links.map(([label, href]) => <Link className="footer-action" key={href} to={href}>{label}</Link>)}
            {group.title === "About & support" && <a className="footer-action" href="mailto:khelkutumb@gmail.com?subject=Typerekha%20support">Email support</a>}
          </div>
        ))}
      </div>
      <div className="footer-bottom typerekha-footer-bottom">
        <span>© {new Date().getFullYear()} Typerekha</span>
        <span>Free typing practice · Progress saved on this device</span>
      </div>
    </footer>
  );
}

export function PageIntro({ eyebrow, title, description }: { eyebrow?: string; title: string; description: string }) {
  return (
    <div className="page-intro">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h1>{title}</h1>
      <p className="page-lede">{description}</p>
    </div>
  );
}

type GuideContent = {
  title: string; body: string; tipTitle: string; tip: string;
  faqs: { question: string; answer: string }[];
};

const guideContent: Record<string, GuideContent> = {
  "/typing-test": {
    title: "A flexible typing test for everyday practice",
    body: "Use the general typing test to check your current pace, then repeat with a different passage or duration. You can switch between sentence, paragraph, word, number, punctuation and custom-text exercises without creating an account.",
    tipTitle: "Choose a useful baseline",
    tip: "Start with a three-minute passage at a comfortable difficulty. Compare accuracy and speed together, then repeat the test with a new passage to see whether the result is consistent.",
    faqs: [
      { question: "How does Typerekha calculate WPM?", answer: "Net WPM is based on correctly matched characters: correct characters divided by five, then divided by elapsed minutes. CPM uses correct characters per minute." },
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
      { question: "Does Typerekha support Hindi conjuncts and vowel marks?", answer: "The typing engine compares Unicode grapheme clusters, which helps it treat many multi-code-point Devanagari characters as a single visible unit." }
    ]
  },
  "/typing-test/hindi-mangal": {
    title: "Mangal and Unicode Hindi workflow",
    body: "Mangal is commonly used as a Unicode Devanagari font in Hindi typing workflows. This page practises Unicode Hindi text; the font used to display the passage depends on fonts available on the device.",
    tipTitle: "Understand the difference between font and layout",
    tip: "A Mangal font does not itself configure your keyboard. Select the Hindi keyboard layout or IME required by your course or examination, then confirm that it produces Unicode Devanagari text.",
    faqs: [
      { question: "Does this page install the Mangal font?", answer: "No. Typerekha does not install fonts or keyboard layouts. It displays Hindi text using available system fonts and measures the Unicode text entered." },
      { question: "Can I use another Unicode Hindi keyboard?", answer: "Yes. Any device input method that produces the required Unicode Devanagari text can be used for this practice page." }
    ]
  },
  "/typing-test/hindi-remington": {
    title: "Remington-style Hindi typing practice",
    body: "Use this page to practise Hindi passages while your device is configured for the Remington variant you are learning. Remington layouts differ, so the exact key mapping must be checked against your course or examination instructions.",
    tipTitle: "Confirm the correct Remington variant",
    tip: "Configure and test the required Remington layout at operating-system level before starting. Typerekha measures the resulting Unicode text and does not convert legacy font encodings or remap physical keys.",
    faqs: [
      { question: "Does Typerekha convert a legacy Remington font encoding?", answer: "No. The practice area expects Unicode text from your configured keyboard or IME. It does not convert legacy encoded text." },
      { question: "Will every Remington keyboard behave the same?", answer: "Not necessarily. Layout variants and operating-system input tools can differ. Confirm the exact variant required for your preparation." }
    ]
  },
  "/practice/cpct": {
    title: "CPCT-oriented typing preparation",
    body: "This workspace provides independent Hindi and English typing drills for learners preparing for CPCT-related assessments. Use timed sessions to develop consistency, then check the current official CPCT information for the actual test format and rules.",
    tipTitle: "Practise both languages deliberately",
    tip: "Use separate Hindi and English sessions, and review the errors that recur in each language. Keep practice timings flexible until you have checked the current official notification for your examination cycle.",
    faqs: [
      { question: "Is this the official CPCT test?", answer: "No. Typerekha is an independent practice tool and is not operated, endorsed or affiliated with CPCT or a government authority." },
      { question: "Does this guarantee the official test duration or scoring?", answer: "No. This practice timer and its WPM calculations are learning tools. Always use the current CPCT notification as the source for official eligibility, format, timings and scoring." }
    ]
  },
  "/practice/ssc": {
    title: "SSC-oriented English typing preparation",
    body: "Use English passages to practise sustained typing, punctuation, error control and timed performance. The passage and scoring on this page are independent learning aids, not a replica of the official SSC examination interface.",
    tipTitle: "Practise beyond familiar passages",
    tip: "Rotate between new passages and focused punctuation exercises. The ability to maintain accuracy with unfamiliar text is more useful than memorising one short paragraph.",
    faqs: [
      { question: "Is this an official SSC typing test?", answer: "No. Typerekha is an independent preparation platform and is not affiliated with the Staff Selection Commission." },
      { question: "Are SSC speed and time requirements built into this test?", answer: "The duration is configurable and the displayed WPM follows Typerekha's own calculation. Confirm the current examination notice for the applicable post, language, timing and evaluation rules." }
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

export function RouteGuide({ path }: { path: string }) {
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

export function RecentSessions() {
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

  if (sessions.length === 0 && records.totalTests === 0 && records.highestWpm === 0 && records.highestCpm === 0 && records.bestAccuracy === 0) return null;

  return (
    <section className="recent-sessions section-block" aria-labelledby="recent-sessions-title">
      <div className="section-heading">
        <div><p className="eyebrow">Your results</p><h2 id="recent-sessions-title">Typing progress</h2><p className="section-copy">Your personal bests and recent sessions, saved on this device.</p></div>
        {sessions.length > 0 ? <button className="button button-secondary" type="button" onClick={clearSessions}>Clear recent list</button> : null}
      </div>
      <div className="record-grid">
        <div className="record-card"><span>HIGHEST SPEED</span><strong>{formatMetric(records.highestWpm)} <small>WPM</small></strong><p>Personal best</p></div>
        <div className="record-card"><span>BEST ACCURACY</span><strong>{formatMetric(records.bestAccuracy)}<small>%</small></strong><p>Personal best</p></div>
        <div className="record-card"><span>BEST CPM</span><strong>{Math.round(records.highestCpm)} <small>CPM</small></strong><p>Personal best</p></div>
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

