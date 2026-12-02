import PageIntro from "../components/PageIntro";
export default function FeedbackPage() {
  return <main className="page-shell"><PageIntro eyebrow="Help shape Typnivo" title="Feedback and suggestions" description="Share what is useful, what feels confusing and what would make typing practice better." />
    <section className="support-panel"><h2>Useful feedback helps us prioritise</h2><p>Tell us which page you used, what you were trying to accomplish, what worked well and what you would change. Suggestions about language coverage, exam practice, accessibility and mobile usability are especially useful.</p><p>Feedback is currently collected through the public project issue tracker. Do not include private or sensitive information.</p><a className="button button-primary" href="https://github.com/khelkutumb/TYPNIVO/issues/new" target="_blank" rel="noreferrer">Share feedback on GitHub ↗</a></section>
  </main>;
}
