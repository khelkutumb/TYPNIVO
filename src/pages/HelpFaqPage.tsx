import { Link } from "react-router-dom";
import { PageIntro } from "../app/shared";

export default function HelpFaqPage({mode="help"}:{mode?:"help"|"faq"}) {
  const faqs=[
    ["How do I get started?","Choose a timed typing test for a baseline, or open untimed practice when you want to learn without a countdown. You can also start with lessons, games, mouse practice or class-wise exam questions from the main practice centre."],
    ["Do I need an account?","No. The core Typerekha tools work without registration. Your saved session summaries and preferences stay in local browser storage on the device you use."],
    ["How is WPM calculated?","Typerekha treats five correctly matched characters, including spaces, as one standard word. It divides the correct character count by five and then by elapsed minutes. Other tests may use different scoring rules."],
    ["What is CPM?","Characters per minute is the number of correctly matched characters typed per minute. It can be useful alongside WPM, especially when practising scripts where the five-character word convention is less intuitive."],
    ["Should I focus on speed or accuracy?","Work on both. A fast attempt with frequent mistakes may not be useful for your goal. Use untimed exercises to improve a repeated error pattern, then take a fresh timed test to check whether your accuracy and speed are becoming more consistent."],
    ["Which languages can I practise?","Typerekha currently provides 17 language options. Select the language you need and make sure your device's keyboard or input method is configured to produce the expected script."],
    ["How do I type in Hindi?","Enable a Unicode-compatible Hindi keyboard or input method in your device settings, switch to it, and test a short sample before starting. Typerekha measures the Unicode text produced by your input method."],
    ["Is Mangal the same as a Hindi keyboard?","No. Mangal is a font used to display Unicode Devanagari text. A keyboard layout or IME determines what your keystrokes produce. You must configure the input method separately."],
    ["Can I use Japanese or Korean input methods?","Yes. Use your device's Japanese or Korean IME and complete its normal composition and commit workflow. The practice field measures the text committed by the input method."],
    ["Can I paste into a timed test?","Paste and drag-and-drop are blocked in the timed typing test so that the result reflects keyboard input. Pasting is allowed in untimed practice when you want to work with custom text."],
    ["Where is my history stored?","Typing and exam result summaries are stored in local browser storage on this device. They are not synchronised to a Typerekha cloud account in this release. Export a JSON backup from My Progress before clearing browser data."],
    ["Can I move my history to another device?","The current release keeps history locally and does not provide cloud synchronisation. You can export a JSON backup from My Progress for your own records, but the backup is not an account-based sync service."],
    ["Are CPCT, SSC or school exam pages official?","No. They are independent preparation tools. Always check the relevant examination authority or your school for the current syllabus, eligibility, duration, instructions and scoring rules."],
    ["Does the menu animation respect reduced motion?","Yes. The navigation checks the reduced-motion preference on your device and skips the staggered movement when reduced motion is enabled."],
    ["How do I report a problem?","Use the Report a problem form. It opens a prefilled issue on the public Typerekha GitHub tracker so you can review it before submitting. Please do not include passwords or sensitive personal information."]
  ];
  return <><PageIntro eyebrow={mode==="faq"?"Answers to common questions":"Support"} title={mode==="faq"?"Frequently asked questions":"How can we help?"} description="Answers about typing tests, language input, saved results and using the site."/>
    <section className="help-layout"><div className="help-links"><Link to="/typing-test">Start a typing test →</Link><Link to="/typing-practice">Open untimed practice →</Link><Link to="/my-progress">Manage saved progress →</Link><Link to="/keyboard-guide">Keyboard setup guide →</Link><Link to="/typing-speed-guide">Understand WPM and CPM →</Link><Link to="/accessibility">Accessibility information →</Link><Link to="/report-a-problem">Report a problem →</Link><Link to="/feedback">Share feedback →</Link></div>
    <div className="faq-list">{faqs.map(([question,answer])=><details className="faq-item" key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
  </>;
}
