import { Link } from "react-router-dom";
import { PageIntro } from "../app/shared";
import { routes } from "../data/siteRoutes";

const groups = [
  { title:"Start here", description:"The main entry points for choosing a practice path.", items:routes.filter(route=>["/","/typing-practice","/how-it-works"].includes(route.path)) },
  { title:"Typing tests and languages", description:"Timed tests and language-specific typing routes.", items:routes.filter(route=>route.path.startsWith("/typing-test")) },
  { title:"Practice, lessons and exams", description:"Guided learning, class-wise questions and independent exam preparation.", items:routes.filter(route=>route.path.startsWith("/practice/")||["/lessons","/exam-practice"].includes(route.path)) },
  { title:"Games, mouse and progress", description:"Interactive skill practice and your locally saved results.", items:routes.filter(route=>["/games","/mouse-practice","/my-progress"].includes(route.path)) },
  { title:"Tools and guides", description:"Calculators, keyboard setup guidance and explanations of typing measurements.", items:routes.filter(route=>route.path.startsWith("/tools/")||["/keyboard-guide","/typing-speed-guide","/typing-practice-plan","/accessibility"].includes(route.path)) },
  { title:"About, support and policies", description:"Product information, help, feedback and the terms that apply to the site.", items:routes.filter(route=>["/about","/contact","/privacy-policy","/terms-and-conditions","/disclaimer","/help","/report-a-problem","/feedback","/cookie-policy","/sitemap"].includes(route.path)) }
];

export default function SitemapPage() {
  return (
    <>
      <PageIntro eyebrow="Every public destination" title="Explore the whole site" description="Use this directory to find any Typnivo tool, language route, guide, support page or policy. The list is generated from the same route registry used by the website." />
      <div className="sitemap-intro-note">
        <strong>{routes.length} public pages</strong>
        <span>Grouped by what you are trying to do. Core tools are available without an account.</span>
        <a href="/sitemap.xml">XML sitemap ↗</a>
      </div>
      <div className="sitemap-grid">
        {groups.map(group=>(
          <section className="sitemap-group" key={group.title}>
            <div><p className="eyebrow">{String(group.items.length).padStart(2,"0")} PAGES</p><h2>{group.title}</h2><p>{group.description}</p></div>
            <ul>{group.items.map(route=>(
              <li key={route.path}>
                <Link to={route.path}><span>{route.path==="/"?"Home":route.heading}</span><span aria-hidden="true">↗</span></Link>
                <p>{route.description}</p>
              </li>
            ))}</ul>
          </section>
        ))}
      </div>
      <p className="sitemap-footer-note">Looking for a specific answer? Visit the <Link to="/help">Help Centre</Link> or send a note through <Link to="/feedback">Share feedback</Link>.</p>
    </>
  );
}
