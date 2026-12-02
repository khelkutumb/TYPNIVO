import {   } from "react";
import type { } from "react";
type GuideContent = {
  title: string;
  body: string;
  tipTitle: string;
  tip: string;
  faqs: { question: string; answer: string }[];
};

const guideContent: Record<string, GuideContent> = {
  "/typing-test": {
    title: "A flexible typing test for everyday practice",
    body: "Use the general typing test to check your current pace, then repeat with a different passage or duration. You can switch between sentence, paragraph, word, number, punctuation and custom-text exercises without creating an account.",
    tipTitle: "Choose a useful baseline",
    tip: "Start with a three-minute passage at a comfortable difficulty. Compare accuracy and speed together, then repeat the test with a new passage to see whether the result is consistent.",
    faqs: [
      { question: "How does Typnivo calculate WPM?", answer: "Net WPM is based on correctly matched characters: correct characters divided by five, then divided by elapsed minutes. CPM uses correct characters per minute." },
      { question: "Can I paste a passage into the test?", answer: "No. Paste and drag-and-drop are blocked in the test field so the measured result is based on keyboard input." }
    ]
  },
  "/typing-test/english": {
    title: "English typing practice for accuracy and rhythm",
    body: "English practice uses short and long passages with everyday vocabulary. Move from common words to sentence flow, punctuation and longer paragraphs as your confidence improves.",
    tipTitle: "Build a repeatable English routine",
    tip: "Practise common letter combinations without looking down at the keyboard where practical. Keep your pace steady through punctuation and capital letters instead of rushing the easy words.",
    faqs: [
      { question: "What is a good English typing speed?", answer: "There is no single target that suits every learner or examination. Track your own progress and compare it with the current requirements of the job or assessment you are preparing for." },
      { question: "Does the test include punctuation?", answer: "Yes. Choose the punctuation exercise from the Text type selector, or use a custom passage with the punctuation you want to practise." }
    ]
  },
  "/typing-test/hindi": {
    title: "Unicode Hindi typing practice",
    body: "Hindi practice uses Unicode Devanagari passages. The test measures the text produced by your active Hindi input method; it does not translate English keystrokes or install a language keyboard on your device.",
    tipTitle: "Check your Hindi input method first",
    tip: "Enable a Hindi keyboard or input method in your operating system before you begin. Type a short sample in another application to confirm that it produces the Devanagari characters you expect.",
    faqs: [
      { question: "Do I need a Hindi keyboard?", answer: "You need a Hindi input method configured on your device. This may be a phonetic, InScript or another Unicode-compatible keyboard layout." },
      { question: "Does Typnivo support Hindi conjuncts and vowel marks?", answer: "The typing engine compares Unicode grapheme clusters, which helps it treat many multi-code-point Devanagari characters as a single visible unit." }
    ]
  },
  "/typing-test/hindi-mangal": {
    title: "Mangal and Unicode Hindi workflow",
    body: "Mangal is commonly used as a Unicode Devanagari font in Hindi typing workflows. This page practises Unicode Hindi text; the font used to display the passage depends on fonts available on the device.",
    tipTitle: "Understand the difference between font and layout",
    tip: "A Mangal font does not itself configure your keyboard. Select the Hindi keyboard layout or IME required by your course or examination, then confirm that it produces Unicode Devanagari text.",
    faqs: [
      { question: "Does this page install the Mangal font?", answer: "No. Typnivo does not install fonts or keyboard layouts. It displays Hindi text using available system fonts and measures the Unicode text entered." },
      { question: "Can I use another Unicode Hindi keyboard?", answer: "Yes. Any device input method that produces the required Unicode Devanagari text can be used for this practice page." }
    ]
  },
  "/typing-test/hindi-remington": {
    title: "Remington-style Hindi typing practice",
    body: "Use this page to practise Hindi passages while your device is configured for the Remington variant you are learning. Remington layouts differ, so the exact key mapping must be checked against your course or examination instructions.",
    tipTitle: "Confirm the correct Remington variant",
    tip: "Configure and test the required Remington layout at operating-system level before starting. Typnivo measures the resulting Unicode text and does not convert legacy font encodings or remap physical keys.",
    faqs: [
      { question: "Does Typnivo convert a legacy Remington font encoding?", answer: "No. The practice area expects Unicode text from your configured keyboard or IME. It does not convert legacy encoded text." },
      { question: "Will every Remington keyboard behave the same?", answer: "Not necessarily. Layout variants and operating-system input tools can differ. Confirm the exact variant required for your preparation." }
    ]
  },
  "/practice/cpct": {
    title: "CPCT-oriented typing preparation",
    body: "This workspace provides independent Hindi and English typing drills for learners preparing for CPCT-related assessments. Use timed sessions to develop consistency, then check the current official CPCT information for the actual test format and rules.",
    tipTitle: "Practise both languages deliberately",
    tip: "Use separate Hindi and English sessions, and review the errors that recur in each language. Keep practice timings flexible until you have checked the current official notification for your examination cycle.",
    faqs: [
      { question: "Is this the official CPCT test?", answer: "No. Typnivo is an independent practice tool and is not operated, endorsed or affiliated with CPCT or a government authority." },
      { question: "Does this guarantee the official test duration or scoring?", answer: "No. This practice timer and its WPM calculations are learning tools. Always use the current CPCT notification as the source for official eligibility, format, timings and scoring." }
    ]
  },
  "/practice/ssc": {
    title: "SSC-oriented English typing preparation",
    body: "Use English passages to practise sustained typing, punctuation, error control and timed performance. The passage and scoring on this page are independent learning aids, not a replica of the official SSC examination interface.",
    tipTitle: "Practise beyond familiar passages",
    tip: "Rotate between new passages and focused punctuation exercises. The ability to maintain accuracy with unfamiliar text is more useful than memorising one short paragraph.",
    faqs: [
      { question: "Is this an official SSC typing test?", answer: "No. Typnivo is an independent preparation platform and is not affiliated with the Staff Selection Commission." },
      { question: "Are SSC speed and time requirements built into this test?", answer: "The duration is configurable and the displayed WPM follows Typnivo's own calculation. Confirm the current examination notice for the applicable post, language, timing and evaluation rules." }
    ]
  },
  "/practice/government-exams": {
    title: "Typing preparation for government recruitment",
    body: "Government recruitment typing requirements vary by authority, post, language and notification. This workspace gives you adjustable passages and durations so you can practise general typing skills while keeping the official rules separate.",
    tipTitle: "Use the notification as your checklist",
    tip: "Before setting a practice target, check the recruitment notice for required language, typing method, allowed time, qualifying speed and error policy. Then choose a matching practice duration and passage type here.",
    faqs: [
      { question: "Which government exams does this page cover?", answer: "It is a general typing practice workspace. It is not a verified simulator for every recruitment examination or department." },
      { question: "Are the passages taken from official papers?", answer: "No. Passages are original practice material and should not be treated as official examination content." }
    ]
  },
  "/tools/accuracy-test": {
    title: "Accuracy-first typing assessment",
    body: "This one-minute starting preset is designed for focused accuracy work. The result compares each entered grapheme with the matching position in the passage and reports the proportion typed correctly.",
    tipTitle: "Prioritise controlled input",
    tip: "Aim for deliberate, correct keystrokes rather than a maximum speed. Review the characters and words that caused errors, then retake the exercise with a fresh passage.",
    faqs: [
      { question: "How is typing accuracy calculated?", answer: "Accuracy is the number of correctly matched typed grapheme clusters divided by all typed grapheme clusters, multiplied by 100." },
      { question: "Does a higher WPM always mean a better result?", answer: "Not necessarily. An assessment may penalise errors differently. Use accuracy and speed together, and check the scoring rules for your target examination." }
    ]
  }
};

export default function RouteGuide({ path }: { path: string }) {
  const guide = guideContent[path];
  if (!guide) return null;
  return (
    <section className="content-section route-guide">
      <h2>{guide.title}</h2>
      <p>{guide.body}</p>
      <h2>{guide.tipTitle}</h2>
      <p>{guide.tip}</p>
      <h2>Frequently asked questions</h2>
      <div className="faq-list">
        {guide.faqs.map((faq) => (
          <details className="faq-item" key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
