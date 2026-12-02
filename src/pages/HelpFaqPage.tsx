import { Link } from "react-router-dom";
import { PageIntro } from "../app/shared";

export default function HelpFaqPage({mode="help"}:{mode?:"help"|"faq"}) {
  const faqs=[
    ["How is WPM calculated?","Typnivo uses five correctly typed characters as one standard word. The current result calculation uses correctly matched characters divided by five and elapsed minutes."],
    ["Do I need an account?","No. Typing tests, practice, games and local progress work without registration. Results remain in your browser."],
    ["Does Typnivo support Hindi typing?","Yes. Use a Unicode-compatible Hindi keyboard or IME configured on your device. Typnivo measures the text produced by that input method."],
    ["Can I use Japanese or Korean input methods?","Yes. The typing area supports IME composition and commits the composed text before it is measured."],
    ["Can I paste into a timed test?","Paste and drag-and-drop are blocked in the timed typing test so that the score reflects keyboard input. Pasting is allowed in untimed practice."],
    ["Are CPCT and SSC tests official?","No. They are independent practice simulations. Always check the relevant examination authority for current eligibility, instructions and scoring rules."],
    ["Where is my history stored?","Typing and exam results are stored in local browser storage on this device. Export a JSON backup from My Progress before clearing browser data."],
    ["How do I report a problem?","Use the Report a problem form. It opens a prefilled issue on the public Typnivo GitHub tracker so you can review it before submitting."]
  ];
  return <><PageIntro eyebrow={mode==="faq"?"Answers to common questions":"Support"} title={mode==="faq"?"Frequently asked questions":"How can we help?"} description="Find guidance for tests, practice, languages, privacy and saved results."/>
    <section className="help-layout"><div className="help-links"><Link to="/typing-test">Start a typing test →</Link><Link to="/typing-practice">Open untimed practice →</Link><Link to="/my-progress">Manage saved progress →</Link><Link to="/report-a-problem">Report a problem →</Link><Link to="/feedback">Share feedback →</Link></div>
    <div className="faq-list">{faqs.map(([question,answer])=><details className="faq-item" key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
  </>;
}
