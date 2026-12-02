import { Link } from "react-router-dom";
import { PageIntro } from "../app/shared";

export default function PracticeHubPage() {
  return (
    <>
      <PageIntro eyebrow="Choose a training style" title="Practice centre" description="Select untimed practice, a timed typing test or a focused exam simulation." />
      <div className="practice-hub-grid">
        <Link to="/typing-practice" className="practice-hub-card"><span>01 · UNTIMED</span><h2>Typing practice</h2><p>Build flow with passages, categories and your own text. No countdown.</p><strong>Open practice →</strong></Link>
        <Link to="/typing-test" className="practice-hub-card"><span>02 · TIMED</span><h2>Typing test</h2><p>Measure WPM, CPM, accuracy and errors across a chosen duration.</p><strong>Start a test →</strong></Link>
        <Link to="/practice/cpct" className="practice-hub-card"><span>03 · EXAM SIMULATION</span><h2>Exam preparation</h2><p>Practise CPCT, SSC and other recruitment-oriented typing tasks.</p><strong>Choose exam practice →</strong></Link>\n        <Link to="/mouse-practice" className="practice-hub-card"><span>04 · POINTER SKILLS</span><h2>Mouse practice</h2><p>Improve click accuracy, pointer control and line tracing.</p><strong>Train mouse control →</strong></Link>
      </div>
    </>
  );
}
