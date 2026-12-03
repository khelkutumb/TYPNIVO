import { PageIntro, type RouteInfo } from "../app/shared";

export function InfoPage({ route }: { route: RouteInfo }) {
  if (route.kind === "about") return (
    <>
      <PageIntro eyebrow="Our purpose" title={route.heading} description={route.subheading} />
      <section className="content-section content-rich">
        <h2>Typing practice should be useful, not complicated</h2>
        <p>Typnivo is a free practice workspace for people who want to become more comfortable and capable with computers. It brings typing tests, untimed exercises, lessons, language input routes, typing games, mouse-control practice and class-wise question practice into one place. You can begin with a single exercise and use the rest of the site when your learning goal changes.</p>
        <h2>Made for learners with different goals</h2>
        <p>Some visitors want to measure their English typing speed. Others need Unicode Hindi or another language input workflow, want to improve accuracy, are learning basic computer skills, or are preparing for a recruitment typing assessment. Students can use the exam-practice area to answer questions, review explanations and identify topics that need revision.</p>
        <h2>Local-first by design</h2>
        <p>The core tools do not require an account. During ordinary typing practice, the text and live calculations are handled in your browser. Session summaries, exam attempts and preferences are saved locally on your device so you can review them later. This release does not include a cloud account or synchronised profile, so export your progress before clearing browser data or moving to another device.</p>
        <h2>Clear measurements and honest boundaries</h2>
        <p>Typnivo displays speed, characters per minute and accuracy as practice measurements. Those numbers are useful for comparing your own sessions, but they are not certified examination scores. CPCT-oriented, SSC-oriented and other exam-preparation pages are independent learning tools; they are not official examination software and do not guarantee a result.</p>
        <h2>Designed to stay approachable</h2>
        <p>We aim for readable pages, responsive layouts, visible keyboard focus, reduced-motion support and clear explanations. We would rather explain what a tool measures than imply that it can replace an official notification, a teacher or a recognised assessment.</p>
        <h2>Help shape what comes next</h2>
        <p>Use the feedback and problem-report pages to describe an improvement or explain what went wrong. Helpful reports include the page address, the steps you took, what you expected and what happened instead. Please do not include passwords or sensitive personal information.</p>
      </section>
    </>
  );
  if (route.kind === "how-it-works") return (
    <>
      <PageIntro eyebrow="A repeatable learning loop" title={route.heading} description={route.subheading} />
      <section className="content-section content-rich">
        <h2>1. Start with a clear goal</h2>
        <p>Decide what you want from the session before opening a tool. A typing test gives you a baseline. Untimed practice helps when you are learning a new letter pattern or keyboard layout. Lessons provide a sequence of small exercises. Games make short repetitions more engaging, while exam practice helps you check subject knowledge.</p>
        <h2>2. Match the exercise to your current level</h2>
        <p>Choose a language and a difficulty that lets you stay attentive. A passage that is far too easy may not reveal the errors you need to work on; a passage that is too difficult can make every keystroke feel like a correction. Adjust the challenge so that you can practise deliberately.</p>
        <h2>3. Look beyond one number</h2>
        <p>Words per minute is only one part of a typing result. Check accuracy and characters per minute alongside speed. A faster attempt with many errors may be less useful than a slower attempt that you can repeat consistently.</p>
        <h2>4. Review patterns, not just individual mistakes</h2>
        <p>Notice whether errors cluster around punctuation, number rows, capital letters, language input, or a small set of frequently mistyped words. Focus your next session on one recurring pattern rather than trying to fix everything at once.</p>
        <h2>5. Keep the routine sustainable</h2>
        <p>Short sessions that you can repeat are often easier to maintain than occasional marathon sessions. Take breaks when your hands or attention feel tired. Increase difficulty gradually and use fresh passages so that you practise reading and typing, not only memorising one text.</p>
        <p className="info-inline-links"><a href="/typing-test">Take a baseline test</a><a href="/typing-practice">Practise without a timer</a><a href="/my-progress">Review saved progress</a></p>
      </section>
    </>
  );
  if (route.kind === "practice-plan") return (
    <>
      <PageIntro eyebrow="A practical learning plan" title={route.heading} description={route.subheading} />
      <section className="content-section content-rich">
        <h2>Begin with a baseline, not a target</h2>
        <p>Take a two- or three-minute typing test using the language and keyboard setup you plan to practise. Record your speed, accuracy and any repeated mistakes. One result is only a starting point: repeat the test on another day before treating it as your normal pace.</p>
        <h2>A focused 15-minute session</h2>
        <ol>
          <li><strong>Minutes 1 to 3. Warm up.</strong> Type familiar words and short sentences at a comfortable pace. Relax your hands and settle into a consistent rhythm.</li>
          <li><strong>Minutes 4 to 9. Work on one weakness.</strong> Use untimed practice for difficult letter combinations, punctuation, capital letters, number rows or the language input method you are learning.</li>
          <li><strong>Minutes 10 to 13. Apply the skill.</strong> Move to a fresh sentence or paragraph so you practise reading and typing the pattern in context, not only repeating a memorised drill.</li>
          <li><strong>Minutes 14 to 15. Check your progress.</strong> Complete a short timed attempt and compare accuracy and speed with your baseline. Stop if your hands feel tired.</li>
        </ol>
        <h2>Choose the right focus for your level</h2>
        <h3>Beginner: build reliable movement</h3>
        <p>Learn the home row, practise reaching for nearby keys and look at the screen rather than your hands when comfortable. Accuracy matters more than speed at this stage. Use short sessions and take breaks.</p>
        <h3>Intermediate: improve flow</h3>
        <p>Work on common letter combinations, word endings, punctuation and capitalisation. Use varied sentences and paragraphs to reduce hesitation when the text becomes less predictable.</p>
        <h3>Advanced: practise for the real task</h3>
        <p>Use longer passages, numbers and the language or keyboard layout required for your work or examination. Match the official test's current duration and rules where those details are published, and keep practice simulations clearly separate from official assessments.</p>
        <h2>Use results as feedback</h2>
        <p>If accuracy drops as speed rises, reduce your pace and identify the repeated error pattern. If accuracy is steady but speed has stopped improving, try a slightly more challenging passage or practise transitions between difficult keys. Compare results from the same tool and settings whenever possible.</p>
        <h2>Make the habit sustainable</h2>
        <p>Practise on several days each week rather than forcing a long session when you are tired. Keep your shoulders relaxed, avoid unnecessary force on the keys and pause when concentration fades. Consistency and comfort are more useful than chasing a single impressive score.</p>
        <p className="info-inline-links"><a href="/typing-test">Take a baseline test</a><a href="/typing-practice">Open untimed practice</a><a href="/lessons">Follow typing lessons</a><a href="/my-progress">Review your progress</a></p>
      </section>
    </>
  );
  if (route.kind === "keyboard-guide") return (
    <>
      <PageIntro eyebrow="Language and input setup" title={route.heading} description={route.subheading} />
      <section className="content-section content-rich">
        <h2>A font is not a keyboard layout</h2>
        <p>A font controls how characters look on screen. A keyboard layout or input method controls how your keystrokes, taps or composition choices produce those characters. Installing or selecting a font does not automatically configure the language input method required for a typing test.</p>
        <h2>Before starting a language test</h2>
        <ol><li>Open your device's keyboard or language settings and add the input method you intend to use.</li><li>Switch to that input method and type a short sample in another text field first.</li><li>Check that the sample produces the script and characters required by your course or examination.</li><li>Return to Typnivo and choose the matching language route. If the output is wrong, correct the operating-system input setting before continuing.</li></ol>
        <h2>Hindi Unicode, Mangal and Remington</h2>
        <p>Typnivo's Hindi passages use Unicode Devanagari text. Mangal is a font commonly used to display Unicode Hindi text; the font alone does not install a keyboard layout. Remington refers to a family of keyboard layouts and variants. Configure the specific variant required by your preparation and confirm the output before a timed attempt.</p>
        <h2>Japanese, Korean and other IME-based input</h2>
        <p>Input method editors can build a word or character through a composition step before committing the final text. Complete the composition using your device's normal IME workflow. Typnivo measures the text that is committed to the practice field, not the intermediate keystrokes used by the IME.</p>
        <h2>Phones and tablets</h2>
        <p>On touch devices, open the on-screen keyboard and select the language from its language switcher. Some external keyboards and mobile browsers behave differently, so try a short untimed exercise first. A physical keyboard may be more comfortable for longer timed sessions.</p>
        <p className="info-inline-links"><a href="/typing-test/hindi">Hindi typing practice</a><a href="/typing-test/hindi-mangal">Hindi Mangal workflow</a><a href="/typing-test/hindi-remington">Hindi Remington workflow</a></p>
      </section>
    </>
  );
  if (route.kind === "speed-guide") return (
    <>
      <PageIntro eyebrow="Read your results" title={route.heading} description={route.subheading} />
      <section className="content-section content-rich">
        <h2>Words per minute (WPM)</h2>
        <p>Typing tests commonly treat five characters, including spaces, as one standard word. Typnivo's WPM measurement is based on correctly matched characters: divide the correct character count by five, then divide by elapsed minutes. Different tests may use different rules for errors, pauses and incomplete passages, so compare results from the same tool when tracking progress.</p>
        <h2>Characters per minute (CPM)</h2>
        <p>CPM reports the number of correctly matched characters entered per minute. It can be easier to interpret when practising languages where a visible word does not map neatly to five Latin characters. WPM and CPM are estimates, not a universal measure of writing quality.</p>
        <h2>Accuracy</h2>
        <p>Accuracy shows the share of typed character clusters that match the corresponding passage positions. A reliable routine balances speed with accuracy. If your speed rises while accuracy falls sharply, slow down and work on the repeated error pattern before increasing pace again.</p>
        <h2>A practical practice cycle</h2>
        <ol><li>Take a short test to establish a starting point.</li><li>Use untimed words, sentences or punctuation exercises to work on one weakness.</li><li>Take a fresh timed test and compare speed and accuracy together.</li><li>Review saved sessions periodically rather than judging progress from one unusually good or bad attempt.</li></ol>
        <h2>Set a target that belongs to your goal</h2>
        <p>There is no single WPM number that defines a good typist. A learner typing notes, a multilingual writer and a recruitment candidate may need different skills. For examination preparation, use the current official notification for required language, duration, speed and error rules.</p>
        <p className="info-inline-links"><a href="/tools/speed-calculator">Open the speed calculator</a><a href="/tools/accuracy-test">Take an accuracy test</a><a href="/typing-test">Start a typing test</a></p>
      </section>
    </>
  );
  if (route.kind === "accessibility") return (
    <>
      <PageIntro eyebrow="Access for different ways of learning" title={route.heading} description={route.subheading} />
      <section className="content-section content-rich">
        <h2>Keyboard access and visible focus</h2>
        <p>Navigation and forms are designed to work with standard keyboard controls. Use Tab and Shift+Tab to move between controls, Enter or Space to activate buttons and links, and Escape to close the expanded navigation menu. A visible focus outline helps show which control is active.</p>
        <h2>Reduced motion</h2>
        <p>Animated navigation and interface transitions check your operating system's reduced-motion preference. When reduced motion is requested, the menu content is shown without the staggered movement. You can also avoid the games and motion-based exercises and use the text-based practice tools instead.</p>
        <h2>Responsive layouts</h2>
        <p>Pages adapt to smaller screens and touch devices. Some longer exercises are more comfortable with a physical keyboard, but you can use the available untimed activities to check your setup and practise in shorter sessions.</p>
        <h2>Readable instructions</h2>
        <p>Important tools include descriptions and help text to explain their purpose, input requirements and result calculations. Exam-practice content includes answer review so a score can be followed by an explanation.</p>
        <h2>Report an access barrier</h2>
        <p>Accessibility is ongoing work. If a page is hard to read, a control cannot be reached, or an animation causes difficulty, please tell us which page and device you used and what happened. Do not include sensitive personal information in a report.</p>
        <p className="info-inline-links"><a href="/help">Visit the help centre</a><a href="/feedback">Share accessibility feedback</a><a href="/report-a-problem">Report a problem</a></p>
      </section>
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
