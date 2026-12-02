import PageIntro from "../components/PageIntro";
const faqs = [
  ["Do I need to create an account?", "No. Core typing practice, tests, lessons, games and progress history work without an account. Results are saved locally in your browser."],
  ["How is WPM calculated?", "Typnivo counts correctly matched characters, divides by five to estimate standard words, and divides by elapsed minutes. Check a specific examination notice for its official scoring method."],
  ["What is typing accuracy?", "Accuracy is the percentage of typed grapheme clusters that match the target passage at the same position."],
  ["Can I use Hindi typing?", "Yes. Configure a Unicode-compatible Hindi keyboard or input method on your device before starting. Typnivo does not install or switch keyboard layouts."],
  ["Why does an IME sometimes wait before showing a character?", "Some input methods compose text before committing it. Wait for the composition candidate to be confirmed; the typing area should process the committed text rather than intermediate composition."],
  ["Where are my results stored?", "Typing and school quiz history are stored in local storage in the browser you use. Clearing browser site data also removes those records. Use My Progress to review and export typing history."],
  ["Are CPCT and SSC pages official tests?", "No. They are independent preparation simulations. Always check current instructions and scoring with the relevant examination authority."],
  ["Can I use the site on a phone?", "Yes. The interface is responsive. For longer tests, landscape orientation and an external keyboard may be more comfortable, depending on your device."],
  ["Does Typnivo collect the text I type?", "Normal typing exercises are processed in your browser. Do not enter sensitive or confidential information in a custom passage."],
  ["How do I reset saved progress?", "Open My Progress and use the clear-records control. You can also clear the site's local storage in your browser settings."]
] as const;
export default function FAQPage() {
  return <main className="page-shell"><PageIntro eyebrow="Answers" title="Frequently asked questions" description="Practical answers about typing calculations, language input, saved records and exam preparation." />
    <section className="faq-page-list">{faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
  </main>;
}
