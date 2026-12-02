export type Language = "en" | "hi";
export type TextKind = "paragraph" | "sentence" | "words" | "numbers" | "punctuation" | "custom";
export type Difficulty = "beginner" | "intermediate" | "advanced";

const englishParagraphs: Record<Difficulty, string[]> = {
  beginner: [
    "Good typing begins with a relaxed posture and a steady rhythm. Keep your eyes on the screen, use the correct fingers, and let accuracy guide your speed.",
    "Small practice sessions can create lasting habits. Start slowly, notice each mistake, and repeat a passage until the movement feels comfortable.",
    "A clear desk and a comfortable chair make practice easier. Rest your hands when needed and keep your shoulders relaxed."
  ],
  intermediate: [
    "Consistent practice is more valuable than a single fast attempt. A measured pace helps you recognise patterns, reduce repeated errors, and build confidence over time.",
    "Digital work rewards clear communication. Accurate typing makes notes easier to read, forms easier to complete, and everyday tasks faster to finish.",
    "A useful learning routine includes short tests, focused exercises, and a review of the mistakes that occur most often."
  ],
  advanced: [
    "Reliable typing performance combines rhythm, precision, endurance, and attention. A strong typist adjusts pace to the material instead of sacrificing accuracy for a momentary score.",
    "When preparing for a timed assessment, practise unfamiliar passages as well as familiar ones. This develops adaptability and reduces the effect of predictable word patterns.",
    "Effective keyboard technique is repeatable: maintain neutral wrists, minimise unnecessary movement, and correct errors deliberately rather than rushing through them."
  ]
};

const hindiParagraphs: Record<Difficulty, string[]> = {
  beginner: [
    "नियमित अभ्यास से टाइपिंग की गति और शुद्धता बेहतर होती है। शुरुआत में धीरे टाइप करें और हर शब्द को ध्यान से पढ़ें।",
    "सही मुद्रा में बैठें, कंधों को आराम दें और स्क्रीन पर ध्यान रखें। छोटे अभ्यास सत्र सीखने को आसान बनाते हैं।"
  ],
  intermediate: [
    "लगातार अभ्यास करने से उंगलियों की गति, शब्दों की पहचान और टाइपिंग का आत्मविश्वास बढ़ता है। अपनी गलतियों को समझें और कठिन शब्दों को दोहराएँ।",
    "किसी भी परीक्षा की तैयारी में समय प्रबंधन, स्पष्ट लेखन और शुद्ध टाइपिंग महत्वपूर्ण हैं। नियमित अभ्यास आपको बेहतर परिणाम की दिशा में आगे बढ़ाता है।"
  ],
  advanced: [
    "समयबद्ध टाइपिंग अभ्यास में गति के साथ शुद्धता बनाए रखना आवश्यक है। कठिन अनुच्छेदों का अभ्यास करें और अपनी सामान्य त्रुटियों का विश्लेषण करें।",
    "एक कुशल टाइपिस्ट परिस्थिति के अनुसार अपनी गति नियंत्रित करता है। संतुलित अभ्यास से लंबे समय तक एकाग्रता और विश्वसनीय प्रदर्शन विकसित होता है।"
  ]
};

const englishSentences = [
  "Practice with purpose, measure your progress, and stay consistent.",
  "Accuracy is the foundation of reliable typing speed.",
  "A calm rhythm helps you work with fewer corrections.",
  "Read the full sentence before you begin typing.",
  "Good habits make difficult tasks feel manageable."
];

const hindiSentences = [
  "नियमित अभ्यास से अच्छा परिणाम मिलता है।",
  "शुद्धता के साथ गति बढ़ाना सीखें।",
  "हर दिन थोड़ा अभ्यास करना उपयोगी है।",
  "पहले वाक्य पढ़ें और फिर टाइप करें।",
  "धैर्य और निरंतरता से कौशल बेहतर होता है।"
];

const englishWords = "time work learn practice accuracy keyboard screen focus progress improve careful steady simple clear typing speed result habit skill daily effort".split(" ");
const hindiWords = "समय अभ्यास गति शुद्धता शब्द वाक्य भाषा शिक्षा कौशल प्रयास नियमित ध्यान परिणाम कार्य सरल स्पष्ट सीखना".split(" ");
const numbers = ["2026 120 4500 75 18 960", "12345 67890 24680 13579 2026", "560001 110001 400001 700001 302001"];
const punctuation = [
  "Typing well takes practice: read, type, review, and repeat.",
  "Can you keep a steady pace? Accuracy matters more than rushing!",
  "Numbers (123), commas, and symbols should feel familiar."
];

export function getPracticeText(
  language: Language,
  difficulty: Difficulty,
  kind: TextKind,
  seed = 0
): string {
  const index = Math.abs(seed);
  if (kind === "numbers") return numbers[index % numbers.length];
  if (kind === "punctuation") {
    return punctuation[index % punctuation.length];
  }
  if (kind === "words") {
    const list = language === "hi" ? hindiWords : englishWords;
    return Array.from({ length: 22 }, (_, position) => list[(position + index) % list.length]).join(" ");
  }
  if (kind === "sentence") {
    const list = language === "hi" ? hindiSentences : englishSentences;
    return list[index % list.length] + " " + list[(index + 1) % list.length];
  }
  const paragraphs = language === "hi" ? hindiParagraphs[difficulty] : englishParagraphs[difficulty];
  return paragraphs[index % paragraphs.length];
}

export const lessonGroups = [
  {
    level: "Beginner",
    description: "Build comfort with common letters, short words and simple sentences.",
    lessons: [
      { title: "Home-row awareness", detail: "Learn a relaxed hand position and return to the home row after each reach.", kind: "words" as TextKind },
      { title: "Common words", detail: "Practise everyday words at a pace that keeps errors low.", kind: "words" as TextKind },
      { title: "Short sentences", detail: "Build rhythm with clear, familiar sentences.", kind: "sentence" as TextKind }
    ]
  },
  {
    level: "Intermediate",
    description: "Improve rhythm, punctuation and longer sentence accuracy.",
    lessons: [
      { title: "Sentence flow", detail: "Reduce pauses between words and keep a consistent rhythm.", kind: "sentence" as TextKind },
      { title: "Punctuation practice", detail: "Practise commas, full stops, questions and capitals.", kind: "punctuation" as TextKind },
      { title: "Paragraph practice", detail: "Maintain attention over longer passages.", kind: "paragraph" as TextKind }
    ]
  },
  {
    level: "Advanced",
    description: "Develop consistency for long sessions and unfamiliar material.",
    lessons: [
      { title: "Long-form endurance", detail: "Work through a longer passage without losing accuracy.", kind: "paragraph" as TextKind },
      { title: "Numbers and sequences", detail: "Practise dates, figures and number patterns.", kind: "numbers" as TextKind },
      { title: "Exam simulation", detail: "Use a timed test and review your result after each attempt.", kind: "paragraph" as TextKind }
    ]
  }
];