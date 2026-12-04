import { Link } from "react-router-dom";
import { PageIntro } from "../app/shared";

const tools = [
  { number:"01", symbol:"WPM", title:"Typing speed calculator", category:"CALCULATOR", detail:"Estimate WPM, CPM and accuracy from a character count, elapsed time and errors.", href:"/tools/speed-calculator", action:"Open calculator" },
  { number:"02", symbol:"✓", title:"Typing accuracy test", category:"PRACTICE TOOL", detail:"Run a focused typing session that puts accuracy and careful character matching first.", href:"/tools/accuracy-test", action:"Start accuracy test" }
];

const quickLinks = [
  { title:"Timed typing test", detail:"Measure speed, CPM and accuracy with a timed passage.", href:"/typing-test", label:"Take a test" },
  { title:"Untimed practice", detail:"Build consistency with custom text and language options.", href:"/typing-practice", label:"Practise now" },
  { title:"Typing lessons", detail:"Work through guided lessons from keyboard basics onwards.", href:"/lessons", label:"View lessons" }
];

export default function ToolsPage() {
  return <main className="page-shell tools-directory">
    <PageIntro eyebrow="THE TYPNIVO TOOLKIT" title="Useful tools. Clear results." description="A focused collection of practical typing tools to help you understand your performance and practise with purpose." />
    <section className="tools-directory-feature" aria-label="Tools introduction">
      <div><p className="redesign-eyebrow">TOOLS / 01—02</p><h2>Make every practice session count.</h2><p>Choose a tool to calculate your typing metrics or work on accuracy. Your existing Typnivo practice history and learning features remain available alongside them.</p></div>
      <div className="tools-directory-mark" aria-hidden="true"><span> T </span><i>TOOLS</i></div>
    </section>
    <section className="tools-directory-grid" aria-label="Available tools">
      {tools.map(tool=><Link className="tools-directory-card" to={tool.href} key={tool.number}>
        <div className="tools-directory-card-top"><span>{tool.number} / {tool.category}</span><b aria-hidden="true">{tool.symbol}</b></div>
        <div><h2>{tool.title}</h2><p>{tool.detail}</p></div>
        <span className="tools-directory-card-action">{tool.action}<b aria-hidden="true">↗</b></span>
      </Link>)}
    </section>
    <section className="tools-directory-next">
      <div><p className="redesign-eyebrow">KEEP BUILDING YOUR SKILLS</p><h2>Tools are one part<br/><em>of your practice.</em></h2><p>Move from a quick calculation into a real typing session, guided lesson or untimed exercise whenever you're ready.</p></div>
      <div className="tools-directory-links">{quickLinks.map(item=><Link to={item.href} key={item.href}><span><strong>{item.title}</strong><small>{item.detail}</small></span><b>↗</b></Link>)}</div>
    </section>
  </main>;
}
