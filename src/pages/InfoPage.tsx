import { PageIntro, type RouteInfo } from "../app/shared";

export function InfoPage({ route }: { route: RouteInfo }) {
  if (route.kind === "about") return (
    <>
      <PageIntro eyebrow="Our purpose" title={route.heading} description={route.subheading} />
      <section className="content-section"><h2>Typing practice without barriers</h2><p>Typnivo is designed to make useful typing practice easy to access. The core tools work without an account, and routine typing tests are processed in your browser.</p><h2>Built for different goals</h2><p>Practise English or Hindi, work through skill-based lessons, or use independent CPCT-oriented and SSC-oriented simulations as part of your preparation. The platform is intended for learners worldwide, with practical routes for Indian students and job aspirants.</p><h2>Our approach</h2><p>We favour clear measurement, accessible controls, fast pages and honest explanations over distracting features. Typnivo does not claim affiliation with any examination authority.</p></section>
    </>
  );
  if (route.kind === "contact") return (
    <>
      <PageIntro eyebrow="We welcome useful feedback" title={route.heading} description={route.subheading} />
      <section className="contact-card"><div><h2>Talk to the Typnivo team</h2><p>For support, questions, corrections or suggestions, send us an email. Include the page address and a short description so we can understand what you need.</p><a className="button button-primary" href="mailto:khelkutumb@gmail.com?subject=Typnivo%20support">Email khelkutumb@gmail.com ↗</a><p><a className="text-link" href="https://github.com/khelkutumb/TYPNIVO/issues/new" target="_blank" rel="noreferrer">Report a technical issue on GitHub →</a></p></div><div className="contact-note"><span className="eyebrow">Helpful details</span><p>If something is not working, tell us which page you were using, what you expected, and what happened instead. Please do not email passwords or sensitive information.</p></div></section>
    </>
  );
  if (route.kind === "cookies") return (
    <>
      <PageIntro eyebrow="Your choices" title={route.heading} description={route.subheading} />
      <section className="content-section"><p className="policy-date">Last updated: 3 December 2026</p><h2>Cookies used by Typnivo</h2><p>This release does not intentionally set advertising or analytics cookies. Your theme preference, typing history and personal bests are stored in browser local storage, which is separate from browser cookies.</p><h2>Hosting and essential delivery</h2><p>Cloudflare Pages delivers this site. The hosting provider may use technical mechanisms for security, reliability and request delivery under its own policies. Typnivo does not use those mechanisms to build an advertising profile.</p><h2>Managing local data</h2><p>You can clear saved results and preferences through the site controls or your browser site-data settings. Clearing browser data may remove your locally stored Typnivo history.</p><h2>Policy changes</h2><p>If optional analytics, advertising or non-essential cookies are introduced in a future release, this policy and any required consent controls will be updated before they are enabled.</p></section>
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
export default InfoPage;
