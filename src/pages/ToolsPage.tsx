import { Link } from "react-router-dom";
import { PageIntro } from "../app/shared";

const tools = [
  { number:"01", symbol:"WPM", title:"Typing speed calculator", category:"CALCULATOR", detail:"Calculate WPM, CPM and accuracy.", href:"/tools/speed-calculator", action:"Open calculator" },
  { number:"02", symbol:"✓", title:"Typing accuracy test", category:"PRACTICE TOOL", detail:"Practise accurate typing.", href:"/tools/accuracy-test", action:"Start accuracy test" }
];

const quickLinks = [
  { title:"Timed typing test", detail:"Measure speed, CPM and accuracy with a timed passage.", href:"/typing-test", label:"Take a test" },
  { title:"Untimed practice", detail:"Build consistency with custom text and language options.", href:"/typing-practice", label:"Practise now" },
  { title:"Typing lessons", detail:"Work through guided lessons from keyboard basics onwards.", href:"/lessons", label:"View lessons" }
];

export default function ToolsPage() {
  return <main className="page-shell tools-directory">
    <PageIntro eyebrow="TOOLS" title="Typing tools" description="Simple tools for better typing." />
    <section className="tools-directory-feature" aria-label="Tools introduction">
      <div><p className="redesign-eyebrow">TOOLS / 01—02</p><h2>Tools for better typing.</h2><p>Check your speed or practise accuracy.</p></div>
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
      <div><p className="redesign-eyebrow">KEEP PRACTISING</p><h2>Keep improving.</h2><p>Try a typing test, practice or lesson.</p></div>
      <div className="tools-directory-links">{quickLinks.map(item=><Link to={item.href} key={item.href}><span><strong>{item.title}</strong><small>{item.detail}</small></span><b>↗</b></Link>)}</div>
    </section>
  </main>;
}
