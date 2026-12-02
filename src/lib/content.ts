export type Language = (typeof languageOptions)[number]["code"];
export type TextKind = "paragraph" | "sentence" | "words" | "numbers" | "punctuation" | "custom" | "trivia" | "internet" | "random";
export type Difficulty = "beginner" | "intermediate" | "advanced";


export const languageOptions = [
  { code: "en", name: "English", group: "International", aliases: "English" },
  { code: "hi", name: "हिन्दी", group: "Indian", aliases: "Hindi हिन्दी" },
  { code: "kn", name: "ಕನ್ನಡ", group: "Indian", aliases: "Kannada ಕನ್ನಡ" },
  { code: "ta", name: "தமிழ்", group: "Indian", aliases: "Tamil தமிழ்" },
  { code: "te", name: "తెలుగు", group: "Indian", aliases: "Telugu తెలుగు" },
  { code: "ml", name: "മലയാളം", group: "Indian", aliases: "Malayalam മലയാളം" },
  { code: "bn", name: "বাংলা", group: "Indian", aliases: "Bengali Bangla বাংলা" },
  { code: "mr", name: "मराठी", group: "Indian", aliases: "Marathi मराठी" },
  { code: "gu", name: "ગુજરાતી", group: "Indian", aliases: "Gujarati ગુજરાતી" },
  { code: "pa", name: "ਪੰਜਾਬੀ", group: "Indian", aliases: "Punjabi ਪੰਜਾਬੀ" },
  { code: "or", name: "ଓଡ଼ିଆ", group: "Indian", aliases: "Odia Oriya ଓଡ଼ିଆ" },
  { code: "ja", name: "日本語", group: "International", aliases: "Japanese 日本語" },
  { code: "ko", name: "한국어", group: "International", aliases: "Korean 한국어" },
  { code: "es", name: "Español", group: "International", aliases: "Spanish Español" },
  { code: "fr", name: "Français", group: "International", aliases: "French Français" },
  { code: "de", name: "Deutsch", group: "International", aliases: "German Deutsch" },
  { code: "pt", name: "Português", group: "International", aliases: "Portuguese Português" }
] as const;

export function searchLanguages(query: string): (typeof languageOptions)[number][] {
  const normalized = query.trim().toLocaleLowerCase();
  if (!normalized) return [...languageOptions];
  return languageOptions.filter((option) => `${option.name} ${option.group} ${option.code} ${option.aliases}`.toLocaleLowerCase().includes(normalized));
}

type AdditionalLanguage = Exclude<(typeof languageOptions)[number]["code"], "en" | "hi">;
const additionalPassages: Record<AdditionalLanguage, { beginner: string; intermediate: string; advanced: string; sentences: string[]; words: string[] }> = {
  kn: {
    beginner: "ನಿಯಮಿತ ಅಭ್ಯಾಸದಿಂದ ಟೈಪಿಂಗ್ ವೇಗ ಮತ್ತು ನಿಖರತೆ ಹೆಚ್ಚುತ್ತದೆ. ನಿಧಾನವಾಗಿ ಪ್ರಾರಂಭಿಸಿ, ಪ್ರತಿಯೊಂದು ಪದವನ್ನೂ ಗಮನದಿಂದ ಟೈಪ್ ಮಾಡಿ.",
    intermediate: "ಪ್ರತಿದಿನ ಸ್ವಲ್ಪ ಸಮಯ ಅಭ್ಯಾಸ ಮಾಡುವುದರಿಂದ ಆತ್ಮವಿಶ್ವಾಸ ಹೆಚ್ಚುತ್ತದೆ. ತಪ್ಪುಗಳನ್ನು ಗಮನಿಸಿ, ಕಷ್ಟವಾದ ಪದಗಳನ್ನು ಮತ್ತೆ ಅಭ್ಯಾಸ ಮಾಡಿ.",
    advanced: "ಸಮಯ ಮಿತಿಯ ಅಭ್ಯಾಸದಲ್ಲಿ ವೇಗ ಮತ್ತು ನಿಖರತೆಯನ್ನು ಸಮತೋಲನದಲ್ಲಿಡಿ. ದೀರ್ಘ ಪಠ್ಯವನ್ನು ಓದಿ, ತಪ್ಪುಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ ಮತ್ತು ಸ್ಥಿರವಾದ ವೇಗವನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಿ.",
    sentences: ["ನಿಯಮಿತ ಅಭ್ಯಾಸ ಉತ್ತಮ ಫಲಿತಾಂಶ ನೀಡುತ್ತದೆ.", "ನಿಖರತೆಯೊಂದಿಗೆ ವೇಗವನ್ನು ಹೆಚ್ಚಿಸಿ.", "ಪ್ರತಿದಿನ ಹೊಸದನ್ನು ಕಲಿಯಿರಿ."],
    words: ["ಅಭ್ಯಾಸ", "ವೇಗ", "ನಿಖರತೆ", "ಭಾಷೆ", "ಕಲಿಕೆ", "ಸಮಯ", "ಪದ", "ವಾಕ್ಯ", "ಗಮನ", "ಫಲಿತಾಂಶ"]
  },
  ta: {
    beginner: "தொடர்ந்த பயிற்சி தட்டச்சு வேகத்தையும் துல்லியத்தையும் மேம்படுத்தும். மெதுவாகத் தொடங்கி ஒவ்வொரு சொல்லையும் கவனமாகத் தட்டச்சு செய்யுங்கள்.",
    intermediate: "தினமும் சிறிது நேரம் பயிற்சி செய்வது நம்பிக்கையை வளர்க்கும். உங்கள் பிழைகளை கவனித்து கடினமான சொற்களை மீண்டும் பயிற்சி செய்யுங்கள்.",
    advanced: "குறிப்பிட்ட நேரப் பயிற்சியில் வேகத்தையும் துல்லியத்தையும் சமநிலையாக வைத்திருங்கள். நீண்ட உரைகளைப் பயிற்சி செய்து உங்கள் பொதுவான பிழைகளை ஆய்வு செய்யுங்கள்.",
    sentences: ["தொடர்ந்த பயிற்சி நல்ல பலனைத் தரும்.", "துல்லியத்துடன் வேகத்தை வளர்த்துக் கொள்ளுங்கள்.", "ஒவ்வொரு நாளும் புதிதாகக் கற்றுக்கொள்ளுங்கள்."],
    words: ["பயிற்சி", "வேகம்", "துல்லியம்", "மொழி", "கற்றல்", "நேரம்", "சொல்", "வாக்கியம்", "கவனம்", "முன்னேற்றம்"]
  },
  te: {
    beginner: "నిరంతర సాధన వల్ల టైపింగ్ వేగం మరియు ఖచ్చితత్వం మెరుగుపడతాయి. నెమ్మదిగా ప్రారంభించి ప్రతి పదాన్ని జాగ్రత్తగా టైప్ చేయండి.",
    intermediate: "ప్రతిరోజూ కొంత సమయం సాధన చేయడం వల్ల నమ్మకం పెరుగుతుంది. మీ తప్పులను గమనించి కష్టమైన పదాలను మళ్లీ సాధన చేయండి.",
    advanced: "సమయ పరిమితి ఉన్న సాధనలో వేగం మరియు ఖచ్చితత్వాన్ని సమతుల్యంగా ఉంచండి. దీర్ఘ వాక్యాలను సాధన చేసి సాధారణ తప్పులను విశ్లేషించండి.",
    sentences: ["నిరంతర సాధన మంచి ఫలితాన్ని ఇస్తుంది.", "ఖచ్చితత్వంతో వేగాన్ని పెంచండి.", "ప్రతి రోజు కొత్తది నేర్చుకోండి."],
    words: ["సాధన", "వేగం", "ఖచ్చితత్వం", "భాష", "నేర్చుకోవడం", "సమయం", "పదం", "వాక్యం", "శ్రద్ధ", "ఫలితం"]
  },
  ml: {
    beginner: "പതിവായ പരിശീലനം ടൈപ്പിംഗ് വേഗവും കൃത്യതയും മെച്ചപ്പെടുത്തും. പതുക്കെ തുടങ്ങി ഓരോ വാക്കും ശ്രദ്ധയോടെ ടൈപ്പ് ചെയ്യുക.",
    intermediate: "ദിവസവും കുറച്ച് സമയം പരിശീലിക്കുന്നത് ആത്മവിശ്വാസം വർധിപ്പിക്കും. പിഴവുകൾ ശ്രദ്ധിച്ച് ബുദ്ധിമുട്ടുള്ള വാക്കുകൾ വീണ്ടും പരിശീലിക്കുക.",
    advanced: "സമയപരിധിയുള്ള പരിശീലനത്തിൽ വേഗവും കൃത്യതയും ഒരുപോലെ നിലനിർത്തുക. ദീർഘമായ ഭാഗങ്ങൾ പരിശീലിച്ച് ആവർത്തിക്കുന്ന പിഴവുകൾ പരിശോധിക്കുക.",
    sentences: ["സ്ഥിരമായ പരിശീലനം നല്ല ഫലം നൽകും.", "കൃത്യതയോടെ വേഗം മെച്ചപ്പെടുത്തുക.", "ഓരോ ദിവസവും പുതിയത് പഠിക്കുക."],
    words: ["പരിശീലനം", "വേഗം", "കൃത്യത", "ഭാഷ", "പഠനം", "സമയം", "വാക്ക്", "വാക്യം", "ശ്രദ്ധ", "പുരോഗതി"]
  },
  bn: {
    beginner: "নিয়মিত অনুশীলনে টাইপ করার গতি ও নির্ভুলতা বাড়ে। ধীরে শুরু করুন এবং প্রতিটি শব্দ মনোযোগ দিয়ে টাইপ করুন।",
    intermediate: "প্রতিদিন অল্প সময় অনুশীলন করলে আত্মবিশ্বাস বাড়ে। ভুলগুলো লক্ষ্য করুন এবং কঠিন শব্দ আবার অনুশীলন করুন।",
    advanced: "সময় নির্ধারিত অনুশীলনে গতি ও নির্ভুলতার ভারসাম্য রাখুন। দীর্ঘ লেখা অনুশীলন করুন এবং সাধারণ ভুলগুলো বিশ্লেষণ করুন।",
    sentences: ["নিয়মিত অনুশীলনে ভালো ফল পাওয়া যায়।", "নির্ভুলতার সঙ্গে গতি বাড়ান।", "প্রতিদিন নতুন কিছু শিখুন।"],
    words: ["অনুশীলন", "গতি", "নির্ভুলতা", "ভাষা", "শেখা", "সময়", "শব্দ", "বাক্য", "মনোযোগ", "উন্নতি"]
  },
  mr: {
    beginner: "नियमित सरावामुळे टायपिंगचा वेग आणि अचूकता सुधारते. हळू सुरुवात करा आणि प्रत्येक शब्द काळजीपूर्वक टाइप करा.",
    intermediate: "दररोज थोडा वेळ सराव केल्याने आत्मविश्वास वाढतो. चुका लक्षात घ्या आणि कठीण शब्दांचा पुन्हा सराव करा.",
    advanced: "वेळेच्या मर्यादेत सराव करताना वेग आणि अचूकता यांचा समतोल ठेवा. मोठे परिच्छेद टाइप करा आणि वारंवार होणाऱ्या चुका तपासा.",
    sentences: ["नियमित सराव चांगले परिणाम देतो.", "अचूकतेसोबत वेग वाढवा.", "दररोज काहीतरी नवीन शिका."],
    words: ["सराव", "वेग", "अचूकता", "भाषा", "शिक्षण", "वेळ", "शब्द", "वाक्य", "लक्ष", "प्रगती"]
  },
  gu: {
    beginner: "નિયમિત અભ્યાસથી ટાઇપિંગની ઝડપ અને ચોકસાઈ સુધરે છે. ધીમે શરૂ કરો અને દરેક શબ્દ ધ્યાનથી ટાઇપ કરો.",
    intermediate: "દરરોજ થોડો સમય અભ્યાસ કરવાથી આત્મવિશ્વાસ વધે છે. ભૂલો ઓળખો અને મુશ્કેલ શબ્દોનો ફરી અભ્યાસ કરો.",
    advanced: "સમયબદ્ધ અભ્યાસમાં ઝડપ અને ચોકસાઈનું સંતુલન જાળવો. લાંબા લખાણનો અભ્યાસ કરો અને વારંવાર થતી ભૂલો તપાસો.",
    sentences: ["નિયમિત અભ્યાસ સારા પરિણામ આપે છે.", "ચોકસાઈ સાથે ઝડપ વધારો.", "દરરોજ નવું શીખો."],
    words: ["અભ્યાસ", "ઝડપ", "ચોકસાઈ", "ભાષા", "શીખવું", "સમય", "શબ્દ", "વાક્ય", "ધ્યાન", "પ્રગતિ"]
  },
  pa: {
    beginner: "ਨਿਯਮਤ ਅਭਿਆਸ ਨਾਲ ਟਾਈਪਿੰਗ ਦੀ ਗਤੀ ਅਤੇ ਸ਼ੁੱਧਤਾ ਵਧਦੀ ਹੈ। ਹੌਲੀ ਸ਼ੁਰੂ ਕਰੋ ਅਤੇ ਹਰ ਸ਼ਬਦ ਧਿਆਨ ਨਾਲ ਟਾਈਪ ਕਰੋ।",
    intermediate: "ਹਰ ਰੋਜ਼ ਥੋੜ੍ਹਾ ਸਮਾਂ ਅਭਿਆਸ ਕਰਨ ਨਾਲ ਭਰੋਸਾ ਵਧਦਾ ਹੈ। ਆਪਣੀਆਂ ਗਲਤੀਆਂ ਵੇਖੋ ਅਤੇ ਔਖੇ ਸ਼ਬਦਾਂ ਦਾ ਦੁਬਾਰਾ ਅਭਿਆਸ ਕਰੋ।",
    advanced: "ਸਮਾਂਬੱਧ ਅਭਿਆਸ ਵਿੱਚ ਗਤੀ ਅਤੇ ਸ਼ੁੱਧਤਾ ਦਾ ਸੰਤੁਲਨ ਰੱਖੋ। ਲੰਮੇ ਪੈਰਾਗ੍ਰਾਫ ਲਿਖੋ ਅਤੇ ਆਮ ਗਲਤੀਆਂ ਦੀ ਜਾਂਚ ਕਰੋ।",
    sentences: ["ਨਿਯਮਤ ਅਭਿਆਸ ਚੰਗੇ ਨਤੀਜੇ ਦਿੰਦਾ ਹੈ।", "ਸ਼ੁੱਧਤਾ ਨਾਲ ਗਤੀ ਵਧਾਓ।", "ਹਰ ਰੋਜ਼ ਨਵਾਂ ਸਿੱਖੋ।"],
    words: ["ਅਭਿਆਸ", "ਗਤੀ", "ਸ਼ੁੱਧਤਾ", "ਭਾਸ਼ਾ", "ਸਿੱਖਣਾ", "ਸਮਾਂ", "ਸ਼ਬਦ", "ਵਾਕ", "ਧਿਆਨ", "ਤਰੱਕੀ"]
  },
  or: {
    beginner: "ନିୟମିତ ଅଭ୍ୟାସ ଦ୍ୱାରା ଟାଇପିଂ ଗତି ଓ ଶୁଦ୍ଧତା ବଢ଼େ। ଧୀରେ ଆରମ୍ଭ କରନ୍ତୁ ଏବଂ ପ୍ରତ୍ୟେକ ଶବ୍ଦ ଧ୍ୟାନର ସହିତ ଟାଇପ୍ କରନ୍ତୁ।",
    intermediate: "ପ୍ରତିଦିନ ଅଳ୍ପ ସମୟ ଅଭ୍ୟାସ କଲେ ଆତ୍ମବିଶ୍ୱାସ ବଢ଼େ। ଭୁଲଗୁଡ଼ିକୁ ଚିହ୍ନଟ କରନ୍ତୁ ଏବଂ କଠିନ ଶବ୍ଦ ପୁଣି ଅଭ୍ୟାସ କରନ୍ତୁ।",
    advanced: "ସମୟସୀମା ଥିବା ଅଭ୍ୟାସରେ ଗତି ଓ ଶୁଦ୍ଧତାର ସମତୁଳନ ରଖନ୍ତୁ। ଲମ୍ବା ଅନୁଚ୍ଛେଦ ଟାଇପ୍ କରନ୍ତୁ ଏବଂ ଭୁଲ ବିଶ୍ଳେଷଣ କରନ୍ତୁ।",
    sentences: ["ନିୟମିତ ଅଭ୍ୟାସ ଭଲ ଫଳ ଦିଏ।", "ଶୁଦ୍ଧତା ସହିତ ଗତି ବଢ଼ାନ୍ତୁ।", "ପ୍ରତିଦିନ ନୂଆ କିଛି ଶିଖନ୍ତୁ।"],
    words: ["ଅଭ୍ୟାସ", "ଗତି", "ଶୁଦ୍ଧତା", "ଭାଷା", "ଶିକ୍ଷା", "ସମୟ", "ଶବ୍ଦ", "ବାକ୍ୟ", "ଧ୍ୟାନ", "ପ୍ରଗତି"]
  },
  ja: {
    beginner: "毎日の練習を続けると、入力の速さと正確さが少しずつ向上します。最初はゆっくり入力し、一文字ずつ確認しましょう。",
    intermediate: "短い時間でも毎日練習することが大切です。間違えた部分を確認し、苦手な言葉を繰り返し練習しましょう。",
    advanced: "時間を決めた練習では、速さだけでなく正確さも意識しましょう。長い文章に取り組み、入力の癖や間違いを見直してください。",
    sentences: ["毎日の練習が上達につながります。", "正確さを大切にして入力しましょう。", "少しずつ自分の記録を更新しましょう。"],
    words: ["練習", "速度", "正確", "言葉", "学習", "時間", "入力", "文章", "集中", "上達"]
  },
  ko: {
    beginner: "꾸준히 연습하면 타자 속도와 정확도가 조금씩 좋아집니다. 처음에는 천천히 입력하고 각 글자를 확인하세요.",
    intermediate: "매일 짧은 시간이라도 연습하는 것이 중요합니다. 실수한 부분을 확인하고 어려운 단어를 반복해서 연습하세요.",
    advanced: "시간을 정해 연습할 때는 속도와 정확도의 균형을 유지하세요. 긴 문장을 입력하고 반복되는 실수를 살펴보세요.",
    sentences: ["꾸준한 연습은 좋은 결과를 만듭니다.", "정확도를 유지하며 속도를 높이세요.", "매일 조금씩 실력을 키우세요."],
    words: ["연습", "속도", "정확도", "언어", "학습", "시간", "단어", "문장", "집중", "발전"]
  },
  es: {
    beginner: "La práctica constante mejora la velocidad y la precisión al escribir. Empieza despacio y escribe cada palabra con atención.",
    intermediate: "Practicar un poco cada día ayuda a ganar confianza. Observa tus errores y repite las palabras que te resulten difíciles.",
    advanced: "En una prueba cronometrada, mantén el equilibrio entre velocidad y precisión. Practica textos largos y revisa tus errores frecuentes.",
    sentences: ["La práctica constante mejora los resultados.", "Aumenta la velocidad sin perder precisión.", "Aprende algo nuevo cada día."],
    words: ["práctica", "velocidad", "precisión", "idioma", "aprendizaje", "tiempo", "palabra", "frase", "atención", "progreso"]
  },
  fr: {
    beginner: "Une pratique régulière améliore la vitesse et la précision de frappe. Commencez lentement et tapez chaque mot avec attention.",
    intermediate: "Quelques minutes de pratique chaque jour renforcent la confiance. Repérez vos erreurs et répétez les mots difficiles.",
    advanced: "Lors d'un exercice chronométré, gardez un équilibre entre vitesse et précision. Entraînez-vous sur des textes longs et analysez vos erreurs.",
    sentences: ["Une pratique régulière donne de bons résultats.", "Augmentez la vitesse sans perdre en précision.", "Apprenez quelque chose chaque jour."],
    words: ["pratique", "vitesse", "précision", "langue", "apprentissage", "temps", "mot", "phrase", "attention", "progrès"]
  },
  de: {
    beginner: "Regelmäßiges Üben verbessert Schreibgeschwindigkeit und Genauigkeit. Beginne langsam und tippe jedes Wort aufmerksam.",
    intermediate: "Schon wenige Minuten Übung am Tag stärken das Selbstvertrauen. Achte auf Fehler und wiederhole schwierige Wörter.",
    advanced: "Halte bei zeitlich begrenzten Übungen die Balance zwischen Tempo und Genauigkeit. Übe längere Texte und prüfe häufige Fehler.",
    sentences: ["Regelmäßiges Üben führt zu guten Ergebnissen.", "Steigere das Tempo und bleibe genau.", "Lerne jeden Tag etwas Neues."],
    words: ["Übung", "Tempo", "Genauigkeit", "Sprache", "Lernen", "Zeit", "Wort", "Satz", "Aufmerksamkeit", "Fortschritt"]
  },
  pt: {
    beginner: "A prática regular melhora a velocidade e a precisão da digitação. Comece devagar e digite cada palavra com atenção.",
    intermediate: "Praticar alguns minutos por dia aumenta a confiança. Observe seus erros e repita as palavras mais difíceis.",
    advanced: "Em um exercício cronometrado, mantenha o equilíbrio entre velocidade e precisão. Pratique textos longos e analise seus erros.",
    sentences: ["A prática constante traz bons resultados.", "Aumente a velocidade sem perder a precisão.", "Aprenda algo novo todos os dias."],
    words: ["prática", "velocidade", "precisão", "idioma", "aprendizado", "tempo", "palavra", "frase", "atenção", "progresso"]
  }
};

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

export const triviaPassages = [
  "Quick question: What is the name of the famous cat who has served as Chief Mouser at 10 Downing Street? If you said Larry, good job — you got it.",
  "Quick question: Which planet has the most prominent ring system? Take a guess, then check your science notes after the test.",
  "Quick question: What is the only mammal capable of true sustained flight? Hint: it is active at night.",
  "Quick question: Which planet is the largest in our solar system? Think of the gas giant with a famous Great Red Spot.",
  "Quick question: Which ocean is the largest on Earth? It stretches between Asia, Australia and the Americas.",
  "Quick question: What is the name of the process plants use to turn light into chemical energy?",
  "Quick question: How many sides does a regular hexagon have? Count each straight edge.",
  "Quick question: Which instrument measures air pressure? It is useful when studying weather.",
  "Quick question: What is the hardest naturally occurring mineral on the Mohs scale?",
  "Quick question: Which gas makes up most of Earth's atmosphere: oxygen, nitrogen or carbon dioxide?",
  "Quick question: What is the nearest star to Earth? It rises in the east and sets in the west.",
  "Quick question: Which part of a computer performs most general processing instructions?",
  "Quick question: What is the name of India's national space agency, commonly known by its four-letter abbreviation?",
  "Quick question: Which blood cells help the body fight infections?",
  "Quick question: What is the imaginary line at zero degrees latitude called?",
  "Quick question: Which metal is liquid at ordinary room temperature? It was once common in thermometers.",
  "Quick question: What is the basic unit of digital information: a bit or a byte?",
  "Quick question: Which language is primarily used to structure the content of web pages?",
  "Quick question: What do we call an animal that is active mainly at night?",
  "Quick question: Which organ pumps blood around the human body?",
  "Quick question: How many degrees are in a right angle?",
  "Quick question: What is the name of the force that opposes motion between surfaces in contact?",
  "Quick question: Which Indian festival is widely known as the festival of lights?",
  "Quick question: What is the name of the first month of the year in the Gregorian calendar?",
  "Quick question: Which shape has three sides and three angles?"
];
export export const triviaAnswers = [
  "Larry the Cat is the Chief Mouser at 10 Downing Street.",
  "Saturn is famous for its prominent ring system.",
  "Bats are the only mammals capable of sustained powered flight.",
  "Jupiter is the largest planet in our solar system.",
  "The Pacific Ocean is the largest ocean on Earth.",
  "Photosynthesis is the process plants use to convert light energy into chemical energy.",
  "A regular hexagon has six sides.",
  "A barometer measures air pressure.",
  "Diamond is the hardest naturally occurring mineral on the Mohs scale.",
  "Nitrogen makes up most of Earth's atmosphere.",
  "The Sun is the nearest star to Earth.",
  "The CPU, or central processing unit, executes instructions.",
  "ISRO is the Indian Space Research Organisation.",
  "White blood cells help the body fight infections.",
  "The Equator is the line at zero degrees latitude.",
  "Mercury is liquid at ordinary room temperature.",
  "A bit is the basic unit of digital information.",
  "HTML is used to structure web page content.",
  "A nocturnal animal is mainly active at night.",
  "The heart pumps blood around the human body.",
  "A right angle measures 90 degrees.",
  "Friction opposes motion between surfaces in contact.",
  "Diwali is widely known as the festival of lights.",
  "January is the first month of the Gregorian calendar.",
  "A triangle has three sides and three angles."
];

export function getTriviaAnswer(seed = 0): string {
  return triviaAnswers[Math.abs(seed) % triviaAnswers.length];
}

export const internetCulturePassages = [
  "POV: You opened one tab to check one thing. Somehow, twenty minutes later, you are reading about a topic you never knew existed.",
  "The plan was simple: finish the task, close the laptop, and get some rest. The group chat had other plans.",
  "When the Wi-Fi stops working, everyone in the house suddenly becomes a network engineer.",
  "That moment when you confidently press submit, then notice the one tiny detail you missed. Deep breath. Learn, reset, repeat.",
  "You opened your notes to study for ten minutes. First you need water, a cleaner desk, and the perfect playlist.",
  "The download says two seconds remaining. You make tea, return, and it still says two seconds.",
  "You finally remember the password, but the website asks you to create a new one with a symbol you cannot find.",
  "A notification appears while you are concentrating. You ignore it once, then spend a minute wondering what it said.",
  "You make a to-do list, feel productive, and add finishing the to-do list to the list.",
  "The meeting could have been an email, but at least you found a shortcut that saves three clicks.",
  "You search for a file called final version. The folder contains final, final two, final latest and final really latest.",
  "Your phone battery reaches one percent exactly when you need to show someone a map.",
  "You sit down for a quick break and discover that the recommended video queue has other plans.",
  "The printer is silent all morning, then chooses the busiest moment to request a paper tray adjustment.",
  "You type a perfect message, reread it, and notice that autocorrect has invented a completely new sentence.",
  "You close every tab to focus, then immediately need the one tab you did not bookmark.",
  "The recipe says preparation takes five minutes. The chopping board disagrees.",
  "You finally find the right cable, but it is connected to the device you need to charge.",
  "A software update appears just as you are ready to begin. You choose remind me later with great confidence.",
  "You organise your desktop icons, then forget where you placed the one you use every day.",
  "The group project has one shared document and twelve people named Editor.",
  "You promise to check one notification after finishing work. The notification has become a conversation.",
  "The keyboard shortcut works perfectly after you stop trying to remember which keys it uses.",
  "You finish a long task, take a breath, and notice the tiny checkbox that was there all along.",
  "You save a document, close the window, and immediately wonder whether you saved the right version."
];

export function getPracticeText(
  language: Language,
  difficulty: Difficulty,
  kind: TextKind,
  seed = 0
): string {
  const index = Math.abs(seed);
  if (language === "en" && kind === "trivia") return triviaPassages[index % triviaPassages.length];
  if (language === "en" && kind === "internet") return internetCulturePassages[index % internetCulturePassages.length];
  if (language === "en" && kind === "random") {
    const mix = [...triviaPassages, ...internetCulturePassages, ...englishParagraphs.beginner, ...englishParagraphs.intermediate, ...englishSentences];
    return mix[index % mix.length];
  }
  if (language !== "en" && language !== "hi") {
    const pack = additionalPassages[language];
    if (kind === "numbers") return numbers[index % numbers.length];
    if (kind === "punctuation") return pack.sentences[index % pack.sentences.length] + " " + pack.sentences[(index + 1) % pack.sentences.length];
    if (kind === "words") return Array.from({ length: 22 }, (_, position) => pack.words[(position + index) % pack.words.length]).join(" ");
    if (kind === "sentence") return pack.sentences[index % pack.sentences.length] + " " + pack.sentences[(index + 1) % pack.sentences.length];
    return pack[difficulty];
  }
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