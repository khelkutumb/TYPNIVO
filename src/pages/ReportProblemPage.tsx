import PageIntro from "../components/PageIntro";
export default function ReportProblemPage() {
  return <main className="page-shell"><PageIntro eyebrow="Support" title="Report a problem" description="Help us reproduce the issue so it can be investigated and fixed." />
    <section className="support-panel"><h2>What to include</h2><ul><li>The page URL where the problem occurred.</li><li>Your device, operating system and browser.</li><li>The steps you took and what you expected to happen.</li><li>What actually happened, including any visible error message.</li></ul><p>Do not include passwords, personal documents or other sensitive information. Typnivo does not currently provide an in-site issue submission backend.</p><a className="button button-primary" href="https://github.com/khelkutumb/TYPNIVO/issues/new" target="_blank" rel="noreferrer">Open GitHub issue tracker ↗</a></section>
  </main>;
}
