import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
export default function HelpPage() {
  return <main className="page-shell"><PageIntro eyebrow="Support" title="Help centre" description="Find quick guidance for typing tests, language input, saved progress and common issues." />
    <div className="help-grid">
      <article className="help-card"><h2>Starting a test</h2><p>Choose a language, passage type and duration before you begin. The timer starts with your first committed character.</p><Link to="/typing-test" className="text-link">Open typing test →</Link></article>
      <article className="help-card"><h2>Practising without a timer</h2><p>Use the Practice page to type at your own pace and see live speed and accuracy feedback without a countdown.</p><Link to="/practice" className="text-link">Open free practice →</Link></article>
      <article className="help-card"><h2>Hindi and other scripts</h2><p>Configure the appropriate keyboard or IME in your operating system. Typnivo measures the Unicode text your device enters; it does not install keyboard layouts.</p><Link to="/typing-test/hindi" className="text-link">Hindi typing guidance →</Link></article>
      <article className="help-card"><h2>Saved results</h2><p>Typing and exam history is stored in browser local storage. It is not synced to an account or another device.</p><Link to="/my-progress" className="text-link">View local progress →</Link></article>
      <article className="help-card"><h2>Exam preparation</h2><p>CPCT, SSC and school practice pages are independent learning simulations, not official exam software.</p><Link to="/exam-practice" className="text-link">Open exam practice →</Link></article>
      <article className="help-card"><h2>Still need help?</h2><p>Share the page, device, browser and steps needed to reproduce the problem. Do not include passwords or private information.</p><Link to="/report-problem" className="text-link">Report a problem →</Link></article>
    </div>
    <div className="help-footer"><span>Need a quick answer?</span><Link className="button button-secondary" to="/faq">Browse frequently asked questions</Link></div>
  </main>;
}
