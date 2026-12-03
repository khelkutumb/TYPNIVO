export type ExamSubject = "Mathematics" | "Science" | "English" | "Social Studies" | "Computer" | "EVS" | "Hindi" | "Physics" | "Chemistry" | "Biology" | "Accountancy" | "Business Studies" | "Economics" | "Political Science" | "History" | "Geography";
export type ExamSelection = ExamSubject | "Mixed mock";
export type GradeBand = "6-8" | "9-10" | "11-12";
export type ExamDifficulty = "easy" | "medium" | "hard";
export type ExamDifficultySelection = "All levels" | "Foundation" | "Balanced" | "Challenge";
export type ExamQuestion = {
  id: string;
  band: GradeBand;
  subject: ExamSubject;
  difficulty?: ExamDifficulty;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  improve: string;
  chapter?: string;
  classNumber?: number;
};

export const examSubjects: ExamSelection[] = ["Mixed mock", "Mathematics", "Science", "English", "Social Studies", "Computer"];
export const gradeBands: { value: GradeBand; label: string }[] = [
  { value: "6-8", label: "Classes 6–8" },
  { value: "9-10", label: "Classes 9–10" },
  { value: "11-12", label: "Classes 11–12" }
];

export const examQuestions: ExamQuestion[] = [
  // Classes 6–8
  { id:"m68-1",band:"6-8",subject:"Mathematics",question:"What is 3/4 + 1/4?",options:["1/2","1","1 1/2","2"],answer:1,explanation:"The denominators are the same, so add the numerators: 3/4 + 1/4 = 4/4 = 1.",improve:"Revise equivalent fractions and adding fractions with like denominators." },
  { id:"m68-2",band:"6-8",subject:"Mathematics",question:"A square has a side of 6 cm. What is its perimeter?",options:["12 cm","18 cm","24 cm","36 cm"],answer:2,explanation:"A square has four equal sides. Its perimeter is 4 × 6 = 24 cm.",improve:"Remember: perimeter is the total length around a shape." },
  { id:"m68-3",band:"6-8",subject:"Mathematics",question:"What is 15% of 200?",options:["15","20","30","40"],answer:2,explanation:"10% of 200 is 20 and 5% is 10, so 15% is 30.",improve:"Practise converting percentages into fractions or decimals before multiplying." },
  { id:"m68-4",band:"6-8",subject:"Mathematics",question:"Which number is a prime number?",options:["21","27","29","33"],answer:2,explanation:"29 has exactly two factors: 1 and 29.",improve:"A prime number has exactly two positive factors." },
  { id:"s68-1",band:"6-8",subject:"Science",question:"Which part of a plant mainly absorbs water from the soil?",options:["Leaf","Flower","Root","Stem"],answer:2,explanation:"Roots absorb water and minerals from the soil.",improve:"Revise the main functions of roots, stems, leaves and flowers." },
  { id:"s68-2",band:"6-8",subject:"Science",question:"At sea level, pure water boils at approximately:",options:["0°C","50°C","100°C","150°C"],answer:2,explanation:"The standard boiling point of pure water at sea level is 100°C.",improve:"Learn the common temperature points for melting and boiling." },
  { id:"s68-3",band:"6-8",subject:"Science",question:"Which force pulls objects towards Earth?",options:["Friction","Gravity","Magnetism","Buoyancy"],answer:1,explanation:"Gravity attracts objects with mass towards one another; Earth's gravity pulls objects towards its centre.",improve:"Compare gravity, friction, magnetism and buoyancy." },
  { id:"s68-4",band:"6-8",subject:"Science",question:"Which gas do humans need for respiration?",options:["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"],answer:0,explanation:"Human cells use oxygen during aerobic respiration to release energy from food.",improve:"Revise the role of oxygen and carbon dioxide in respiration." },
  { id:"e68-1",band:"6-8",subject:"English",question:"Which word is a noun in this sentence: “The puppy ran quickly”?",options:["The","puppy","ran","quickly"],answer:1,explanation:"“Puppy” names an animal, so it is a noun.",improve:"Identify nouns as names of people, places, things or ideas." },
  { id:"e68-2",band:"6-8",subject:"English",question:"Choose the correct past tense of “go”.",options:["Goed","Gone","Went","Going"],answer:2,explanation:"“Went” is the simple past tense of “go”.",improve:"Practise common irregular verbs and their past forms." },
  { id:"e68-3",band:"6-8",subject:"English",question:"Which punctuation mark ends a direct question?",options:["Full stop","Comma","Question mark","Apostrophe"],answer:2,explanation:"A question mark (?) is placed at the end of a direct question.",improve:"Review the use of full stops, commas, apostrophes and question marks." },
  { id:"e68-4",band:"6-8",subject:"English",question:"Choose the correct sentence.",options:["She are happy.","She is happy.","She am happy.","She be happy."],answer:1,explanation:"The singular subject “she” takes the verb “is”.",improve:"Practise subject–verb agreement with singular and plural subjects." },
  { id:"h68-1",band:"6-8",subject:"Social Studies",question:"On which date did the Constitution of India come into effect?",options:["15 August 1947","26 January 1950","2 October 1950","26 November 1949"],answer:1,explanation:"The Constitution of India came into effect on 26 January 1950.",improve:"Make a timeline of key dates in India's freedom movement and Constitution." },
  { id:"h68-2",band:"6-8",subject:"Social Studies",question:"Which is the largest ocean on Earth?",options:["Atlantic","Indian","Arctic","Pacific"],answer:3,explanation:"The Pacific Ocean is the largest and deepest ocean.",improve:"Revise the locations and relative sizes of the world's oceans." },
  { id:"h68-3",band:"6-8",subject:"Social Studies",question:"What does a map scale help us understand?",options:["Direction of wind","Distance on the ground","Population only","Weather only"],answer:1,explanation:"A map scale relates a distance on the map to the corresponding real-world distance.",improve:"Practise reading map scales and converting map distances." },
  { id:"h68-4",band:"6-8",subject:"Social Studies",question:"Which imaginary line divides Earth into the Northern and Southern Hemispheres?",options:["Prime Meridian","Tropic of Cancer","Equator","Arctic Circle"],answer:2,explanation:"The Equator is at 0° latitude and divides Earth into two hemispheres.",improve:"Learn the major lines of latitude and longitude." },
  { id:"c68-1",band:"6-8",subject:"Computer",question:"Which device is mainly used to enter text into a computer?",options:["Monitor","Keyboard","Speaker","Printer"],answer:1,explanation:"A keyboard is an input device used to enter text and commands.",improve:"Sort common computer devices into input, output and storage." },
  { id:"c68-2",band:"6-8",subject:"Computer",question:"What does CPU stand for?",options:["Central Processing Unit","Computer Power Utility","Central Program User","Control Panel Unit"],answer:0,explanation:"CPU stands for Central Processing Unit, which executes instructions.",improve:"Learn the basic roles of the CPU, memory and storage." },
  { id:"c68-3",band:"6-8",subject:"Computer",question:"Which pair represents the binary digits?",options:["1 and 2","0 and 1","A and B","2 and 3"],answer:1,explanation:"Binary is a base-2 number system that uses only 0 and 1.",improve:"Practise reading small binary numbers and powers of two." },
  { id:"c68-4",band:"6-8",subject:"Computer",question:"Which of these is an output device?",options:["Mouse","Microphone","Monitor","Scanner"],answer:2,explanation:"A monitor displays information from the computer, so it is an output device.",improve:"Review examples of input and output hardware." },
  // Classes 9–10
  { id:"m910-1",band:"9-10",subject:"Mathematics",question:"Solve: 2x + 3 = 11.",options:["2","3","4","7"],answer:2,explanation:"Subtract 3 from both sides: 2x = 8. Divide by 2: x = 4.",improve:"Practise isolating the variable using inverse operations." },
  { id:"m910-2",band:"9-10",subject:"Mathematics",question:"A right triangle has legs 3 cm and 4 cm. What is the hypotenuse?",options:["5 cm","6 cm","7 cm","8 cm"],answer:0,explanation:"By Pythagoras, c² = 3² + 4² = 25, so c = 5 cm.",improve:"Revise the Pythagorean theorem and identify the hypotenuse." },
  { id:"m910-3",band:"9-10",subject:"Mathematics",question:"What is the probability of getting heads on a fair coin toss?",options:["1/4","1/3","1/2","1"],answer:2,explanation:"There are two equally likely outcomes and one is heads, so the probability is 1/2.",improve:"Use favourable outcomes divided by total equally likely outcomes." },
  { id:"m910-4",band:"9-10",subject:"Mathematics",question:"What is the sum of the interior angles of a triangle?",options:["90°","180°","270°","360°"],answer:1,explanation:"The interior angles of every Euclidean triangle add up to 180°.",improve:"Revise angle properties of triangles and parallel lines." },
  { id:"s910-1",band:"9-10",subject:"Science",question:"What is the smallest unit of an element that retains its chemical properties?",options:["Cell","Atom","Tissue","Molecule"],answer:1,explanation:"An atom is the smallest unit of an element that retains that element's chemical properties.",improve:"Distinguish atoms, molecules, elements and compounds." },
  { id:"s910-2",band:"9-10",subject:"Science",question:"Which equation represents Ohm's law?",options:["V = IR","P = mV","F = ma²","E = mc"],answer:0,explanation:"Ohm's law states that voltage equals current multiplied by resistance: V = IR.",improve:"Practise rearranging V = IR to calculate voltage, current and resistance." },
  { id:"s910-3",band:"9-10",subject:"Science",question:"Which gas is released during photosynthesis?",options:["Nitrogen","Oxygen","Hydrogen","Methane"],answer:1,explanation:"Oxygen is released when water molecules are split during the light-dependent reactions.",improve:"Compare the inputs and outputs of photosynthesis and respiration." },
  { id:"s910-4",band:"9-10",subject:"Science",question:"The SI unit of force is:",options:["Joule","Watt","Newton","Pascal"],answer:2,explanation:"Force is measured in newtons (N), named after Isaac Newton.",improve:"Memorise common SI units and the quantities they measure." },
  { id:"e910-1",band:"9-10",subject:"English",question:"Choose the correct passive form: “The chef cooked the meal.”",options:["The meal cooks the chef.","The meal was cooked by the chef.","The chef was cooked by the meal.","The meal has cook."],answer:1,explanation:"The object “the meal” becomes the subject, followed by “was cooked”.",improve:"Practise changing active sentences into passive voice while preserving tense." },
  { id:"e910-2",band:"9-10",subject:"English",question:"Choose the correctly spelled word.",options:["Accomodation","Acommodation","Accommodation","Acomodation"],answer:2,explanation:"The correct spelling is “accommodation”, with double c and double m.",improve:"Keep a short list of commonly misspelled words and review their patterns." },
  { id:"e910-3",band:"9-10",subject:"English",question:"Which word is closest in meaning to “reluctant”?",options:["Unwilling","Excited","Certain","Careless"],answer:0,explanation:"Reluctant means hesitant or unwilling to do something.",improve:"Build vocabulary by learning synonyms in example sentences." },
  { id:"e910-4",band:"9-10",subject:"English",question:"Choose the correct reported speech: He said, “I am tired.”",options:["He said that I am tired.","He said that he was tired.","He says he tired.","He said he is tiring."],answer:1,explanation:"In reported speech, “I” changes to “he” and the present “am” shifts to “was” in this past reporting context.",improve:"Revise pronoun changes and tense backshift in reported speech." },
  { id:"h910-1",band:"9-10",subject:"Social Studies",question:"Which part of the Indian Constitution guarantees Fundamental Rights?",options:["Part I","Part II","Part III","Part IV"],answer:2,explanation:"Fundamental Rights are contained in Part III of the Constitution.",improve:"Use a one-page chart to revise the Parts and Schedules of the Constitution." },
  { id:"h910-2",band:"9-10",subject:"Social Studies",question:"Which latitude passes through the middle of India?",options:["Equator","Tropic of Cancer","Tropic of Capricorn","Arctic Circle"],answer:1,explanation:"The Tropic of Cancer crosses India at approximately 23.5° north latitude.",improve:"Practise locating important latitudes on an outline map of India." },
  { id:"h910-3",band:"9-10",subject:"Social Studies",question:"In a democracy, citizens usually choose their representatives through:",options:["Hereditary succession","Elections","Military appointment","Lottery"],answer:1,explanation:"Competitive elections allow citizens to choose representatives in a democracy.",improve:"Revise the features of democratic government and elections." },
  { id:"h910-4",band:"9-10",subject:"Social Studies",question:"Which sector includes farming and fishing?",options:["Primary","Secondary","Tertiary","Quaternary"],answer:0,explanation:"The primary sector uses natural resources directly and includes agriculture, fishing and mining.",improve:"Classify economic activities into primary, secondary and tertiary sectors." },
  { id:"c910-1",band:"9-10",subject:"Computer",question:"Which type of memory is volatile?",options:["ROM","RAM","DVD","Hard disk"],answer:1,explanation:"RAM is volatile memory, so its contents are lost when power is removed.",improve:"Compare RAM, ROM and secondary storage." },
  { id:"c910-2",band:"9-10",subject:"Computer",question:"What is HTML primarily used for?",options:["Styling databases","Structuring web pages","Encrypting files","Managing hardware"],answer:1,explanation:"HTML describes the structure and meaning of content on web pages.",improve:"Learn the roles of HTML, CSS and JavaScript." },
  { id:"c910-3",band:"9-10",subject:"Computer",question:"What does URL identify?",options:["A web resource address","A computer processor","A file compression type","A keyboard layout"],answer:0,explanation:"A URL is the address used to locate a resource on the web.",improve:"Understand URLs, domains, paths and protocols." },
  { id:"c910-4",band:"9-10",subject:"Computer",question:"Which of these is an operating system?",options:["HTML","Linux","HTTP","SQL"],answer:1,explanation:"Linux is an operating system that manages computer hardware and software resources.",improve:"Recognise common operating systems and their purpose." },
  // Classes 11–12
  { id:"m1112-1",band:"11-12",subject:"Mathematics",question:"What is the derivative of x² with respect to x?",options:["x","2x","x³","2"],answer:1,explanation:"Using the power rule, d(xⁿ)/dx = nxⁿ⁻¹, so d(x²)/dx = 2x.",improve:"Practise the power rule and basic derivative formulas." },
  { id:"m1112-2",band:"11-12",subject:"Mathematics",question:"What is sin 30°?",options:["0","1/2","√3/2","1"],answer:1,explanation:"The standard trigonometric value of sin 30° is 1/2.",improve:"Memorise standard trigonometric values and practise the unit circle." },
  { id:"m1112-3",band:"11-12",subject:"Mathematics",question:"What is the determinant of [[2, 1], [3, 4]]?",options:["3","5","8","11"],answer:1,explanation:"For a 2×2 matrix, determinant = ad − bc = (2×4) − (1×3) = 5.",improve:"Practise the ad − bc formula for 2×2 determinants." },
  { id:"m1112-4",band:"11-12",subject:"Mathematics",question:"If log₁₀(1000) = x, what is x?",options:["1","2","3","10"],answer:2,explanation:"10³ = 1000, so log₁₀(1000) = 3.",improve:"Connect logarithms to powers and practise common base-10 values." },
  { id:"s1112-1",band:"11-12",subject:"Science",question:"Which organelle is the main site of aerobic respiration in eukaryotic cells?",options:["Ribosome","Mitochondrion","Golgi apparatus","Chloroplast"],answer:1,explanation:"Mitochondria produce most of the ATP in aerobic respiration.",improve:"Revise cell organelles and connect each structure with its function." },
  { id:"s1112-2",band:"11-12",subject:"Science",question:"At 25°C, a neutral aqueous solution has a pH close to:",options:["0","5","7","14"],answer:2,explanation:"At 25°C, neutral water has pH 7 because hydrogen and hydroxide ion concentrations are equal.",improve:"Review the pH scale and how acids, bases and neutral solutions differ." },
  { id:"s1112-3",band:"11-12",subject:"Science",question:"Newton's second law is commonly written as:",options:["F = ma","V = IR","E = mc²","P = IV²"],answer:0,explanation:"The net force on an object equals its mass multiplied by its acceleration.",improve:"Practise applying F = ma and checking SI units." },
  { id:"s1112-4",band:"11-12",subject:"Science",question:"Which bond involves the sharing of electron pairs?",options:["Ionic","Covalent","Metallic only","Hydrogen only"],answer:1,explanation:"A covalent bond forms when atoms share one or more pairs of electrons.",improve:"Compare ionic, covalent and metallic bonding using electron diagrams." },
  { id:"e1112-1",band:"11-12",subject:"English",question:"Choose the grammatically correct sentence.",options:["If I was you, I would wait.","If I were you, I would wait.","If I am you, I would wait.","If I be you, I wait."],answer:1,explanation:"“If I were you” uses the subjunctive form for a hypothetical situation.",improve:"Revise conditional sentences and the subjunctive mood." },
  { id:"e1112-2",band:"11-12",subject:"English",question:"A comparison that says one thing is another, without “like” or “as”, is a:",options:["Simile","Metaphor","Hyperbole","Alliteration"],answer:1,explanation:"A metaphor directly describes one thing as another to create meaning or imagery.",improve:"Learn to distinguish metaphor, simile, personification and hyperbole." },
  { id:"e1112-3",band:"11-12",subject:"English",question:"Choose the correct subject–verb agreement.",options:["The list of items are long.","The list of items is long.","The list of items were long.","The list of items be long."],answer:1,explanation:"The head noun is “list”, which is singular, so the verb is “is”.",improve:"Identify the main subject before choosing the verb." },
  { id:"e1112-4",band:"11-12",subject:"English",question:"Which word is an antonym of “concise”?",options:["Brief","Clear","Lengthy","Precise"],answer:2,explanation:"Concise means brief and direct; lengthy is an antonym.",improve:"Build vocabulary through word families, synonyms and antonyms." },
  { id:"h1112-1",band:"11-12",subject:"Social Studies",question:"GDP measures the value of:",options:["All intermediate goods only","Final goods and services produced within a country","Only exports","Only government spending"],answer:1,explanation:"GDP measures the market value of final goods and services produced within a country's borders during a period.",improve:"Revise GDP, GNP, nominal GDP and real GDP." },
  { id:"h1112-2",band:"11-12",subject:"Social Studies",question:"The Indian Parliament consists of:",options:["Lok Sabha only","Rajya Sabha only","President, Lok Sabha and Rajya Sabha","Prime Minister and Cabinet only"],answer:2,explanation:"The Parliament of India consists of the President and two Houses: Lok Sabha and Rajya Sabha.",improve:"Study the composition, powers and roles of both Houses of Parliament." },
  { id:"h1112-3",band:"11-12",subject:"Social Studies",question:"Federalism is a system in which:",options:["All power is held by one local council","Power is divided between levels of government","Courts make all laws","Elections are not held"],answer:1,explanation:"Federal systems constitutionally divide powers between central and regional levels of government.",improve:"Compare federal and unitary systems and revise the division of powers." },
  { id:"h1112-4",band:"11-12",subject:"Social Studies",question:"Which institution is primarily responsible for monetary policy in India?",options:["NITI Aayog","Reserve Bank of India","Election Commission","Finance Commission"],answer:1,explanation:"The Reserve Bank of India is India's central bank and conducts monetary policy.",improve:"Learn the roles of major Indian constitutional and financial institutions." },
  { id:"c1112-1",band:"11-12",subject:"Computer",question:"Which SQL command retrieves data from a table?",options:["INSERT","UPDATE","SELECT","DROP"],answer:2,explanation:"SELECT is used to retrieve rows and columns from one or more tables.",improve:"Practise basic SQL SELECT, WHERE, ORDER BY and JOIN statements." },
  { id:"c1112-2",band:"11-12",subject:"Computer",question:"What is the decimal value of binary 1010?",options:["8","9","10","12"],answer:2,explanation:"1010₂ = 1×8 + 0×4 + 1×2 + 0×1 = 10.",improve:"Convert binary numbers by adding the place values of set bits." },
  { id:"c1112-3",band:"11-12",subject:"Computer",question:"Which data structure follows FIFO order?",options:["Stack","Queue","Tree","Graph"],answer:1,explanation:"A queue follows First In, First Out: the earliest inserted item is removed first.",improve:"Compare stack (LIFO) and queue (FIFO) operations." },
  { id:"c1112-4",band:"11-12",subject:"Computer",question:"Which protocol is commonly used to securely transfer web pages?",options:["HTTP only","HTTPS","FTP only","SMTP"],answer:1,explanation:"HTTPS uses TLS to protect HTTP communication between a browser and a website.",improve:"Understand the purpose of HTTPS, TLS and website certificates." },

  // Additional original syllabus-aligned practice questions — Classes 6–8
  { id:"m68-5",band:"6-8",subject:"Mathematics",question:"A notebook costs ₹28. What is the cost of 5 notebooks?",options:["₹120","₹130","₹140","₹150"],answer:2,explanation:"Multiply the unit price by the quantity: 28 × 5 = ₹140.",improve:"Practise multiplication and interpreting word problems involving money." },
  { id:"m68-6",band:"6-8",subject:"Mathematics",question:"What is the area of a rectangle 8 cm long and 5 cm wide?",options:["13 cm²","26 cm²","40 cm²","80 cm²"],answer:2,explanation:"Area of a rectangle = length × breadth = 8 × 5 = 40 cm².",improve:"Distinguish area from perimeter and remember to use square units." },
  { id:"m68-7",band:"6-8",subject:"Mathematics",question:"Which fraction is equivalent to 2/3?",options:["3/4","4/6","5/6","2/6"],answer:1,explanation:"Multiplying the numerator and denominator of 2/3 by 2 gives 4/6.",improve:"Revise equivalent fractions by multiplying or dividing both terms by the same non-zero number." },
  { id:"m68-8",band:"6-8",subject:"Mathematics",question:"A bus travels 120 km in 3 hours. What is its average speed?",options:["30 km/h","40 km/h","60 km/h","90 km/h"],answer:1,explanation:"Average speed = distance ÷ time = 120 ÷ 3 = 40 km/h.",improve:"Practise the relationship between distance, speed and time." },
  { id:"s68-5",band:"6-8",subject:"Science",question:"Which process changes liquid water into water vapour at the surface?",options:["Freezing","Condensation","Evaporation","Melting"],answer:2,explanation:"Evaporation is the change of a liquid into vapour from its surface and can occur below the boiling point.",improve:"Compare evaporation, boiling, condensation, freezing and melting." },
  { id:"s68-6",band:"6-8",subject:"Science",question:"Which of these is a good conductor of electricity?",options:["Rubber","Dry wood","Copper","Plastic"],answer:2,explanation:"Copper is a metal with mobile electrons, so it conducts electricity well.",improve:"Classify common materials as electrical conductors or insulators." },
  { id:"s68-7",band:"6-8",subject:"Science",question:"In a simple food chain, green plants are usually:",options:["Producers","Primary consumers","Decomposers","Predators"],answer:0,explanation:"Green plants make food using light energy through photosynthesis, so they are producers.",improve:"Revise producers, consumers and decomposers in food chains." },
  { id:"s68-8",band:"6-8",subject:"Science",question:"Which organ pumps blood around the human body?",options:["Lungs","Brain","Heart","Kidney"],answer:2,explanation:"The heart is a muscular organ that pumps blood through the circulatory system.",improve:"Learn the main functions of the circulatory, respiratory and digestive systems." },
  { id:"e68-5",band:"6-8",subject:"English",question:"Choose the adjective in the sentence: “The bright stars twinkled.”",options:["The","bright","stars","twinkled"],answer:1,explanation:"“Bright” describes the noun “stars”, so it is an adjective.",improve:"Identify adjectives by asking which word describes the noun." },
  { id:"e68-6",band:"6-8",subject:"English",question:"Choose the correct plural form of “child”.",options:["Childs","Childes","Children","Childrens"],answer:2,explanation:"“Children” is the irregular plural form of “child”.",improve:"Revise common irregular plural nouns." },
  { id:"e68-7",band:"6-8",subject:"English",question:"Which word is a conjunction in “I wanted to play, but it was raining”?",options:["wanted","play","but","raining"],answer:2,explanation:"“But” joins two clauses and shows contrast, so it is a conjunction.",improve:"Practise identifying coordinating conjunctions such as and, but and or." },
  { id:"e68-8",band:"6-8",subject:"English",question:"Choose the adverb in “The tortoise walked slowly.”",options:["tortoise","walked","slowly","the"],answer:2,explanation:"“Slowly” describes how the tortoise walked, so it is an adverb.",improve:"Look for words that describe how, when or where an action happens." },
  { id:"h68-5",band:"6-8",subject:"Social Studies",question:"The rotation of Earth on its axis causes:",options:["Seasons","Day and night","Tides only","A year"],answer:1,explanation:"As Earth rotates, different parts face the Sun and then turn away, producing day and night.",improve:"Compare Earth's rotation with its revolution around the Sun." },
  { id:"h68-6",band:"6-8",subject:"Social Studies",question:"Which institution is an example of rural local self-government in India?",options:["Gram Panchayat","Supreme Court","Lok Sabha Secretariat","Reserve Bank"],answer:0,explanation:"The Gram Panchayat is a village-level local self-government institution.",improve:"Revise the three levels of Panchayati Raj and their responsibilities." },
  { id:"h68-7",band:"6-8",subject:"Social Studies",question:"Which feature is strongly associated with the urban planning of Harappan cities?",options:["Underground drainage systems","Skyscrapers","Railway stations","Modern airports"],answer:0,explanation:"Many Harappan settlements had planned streets and covered drainage systems.",improve:"Study town planning, craft production and trade in the Harappan civilisation." },
  { id:"h68-8",band:"6-8",subject:"Social Studies",question:"Lines of latitude are used to measure distance:",options:["East or west of Greenwich","North or south of the Equator","Above sea level only","Between two time zones"],answer:1,explanation:"Latitude measures angular distance north or south of the Equator.",improve:"Distinguish latitude from longitude and practise reading atlas coordinates." },
  { id:"c68-5",band:"6-8",subject:"Computer",question:"Which device converts a paper photograph into a digital image?",options:["Speaker","Scanner","Projector","Plotter"],answer:1,explanation:"A scanner captures a paper image and converts it into digital data.",improve:"Classify common computer peripherals by their input or output function." },
  { id:"c68-6",band:"6-8",subject:"Computer",question:"What is the smallest unit of digital information?",options:["Byte","Bit","Kilobyte","Megabyte"],answer:1,explanation:"A bit is a binary digit and can represent either 0 or 1.",improve:"Revise bits, bytes and common data storage units." },
  { id:"c68-7",band:"6-8",subject:"Computer",question:"Which application is primarily used to browse websites?",options:["Web browser","Calculator","File compressor","Paint program"],answer:0,explanation:"A web browser retrieves and displays web pages and other web content.",improve:"Learn the difference between a browser, a search engine and a website." },
  { id:"c68-8",band:"6-8",subject:"Computer",question:"Which file extension is commonly used for a Microsoft Word document?",options:[".mp3",".jpg",".docx",".exe"],answer:2,explanation:".docx is the standard modern file extension for Microsoft Word documents.",improve:"Recognise common document, image, audio and executable file extensions." },

  // Classes 9–10
  { id:"m910-5",band:"9-10",subject:"Mathematics",question:"What are the zeroes of x² − 5x + 6?",options:["1 and 6","2 and 3","−2 and −3","−1 and −6"],answer:1,explanation:"Factorise x² − 5x + 6 as (x − 2)(x − 3), giving zeroes 2 and 3.",improve:"Practise factorising quadratic polynomials and checking roots by substitution." },
  { id:"m910-6",band:"9-10",subject:"Mathematics",question:"The common difference of the sequence 7, 11, 15, 19, … is:",options:["2","3","4","5"],answer:2,explanation:"Subtract consecutive terms: 11 − 7 = 4. The sequence is an arithmetic progression with common difference 4.",improve:"Identify the first term and common difference in arithmetic progressions." },
  { id:"m910-7",band:"9-10",subject:"Mathematics",question:"If tan θ = 3/4 for an acute angle, what is sin θ?",options:["3/5","4/5","3/4","5/4"],answer:0,explanation:"Opposite and adjacent sides are 3 and 4, so the hypotenuse is 5 by Pythagoras. Therefore sin θ = 3/5.",improve:"Use a right-triangle diagram to connect sine, cosine and tangent." },
  { id:"m910-8",band:"9-10",subject:"Mathematics",question:"The point (−3, 4) lies in which quadrant?",options:["I","II","III","IV"],answer:1,explanation:"A negative x-coordinate and positive y-coordinate place the point in Quadrant II.",improve:"Revise the signs of coordinates in all four quadrants." },
  { id:"s910-5",band:"9-10",subject:"Science",question:"The atomic number of an element is equal to the number of:",options:["Neutrons","Protons","Protons and neutrons","Electron shells"],answer:1,explanation:"The atomic number is defined as the number of protons in the nucleus.",improve:"Distinguish atomic number, mass number, protons, neutrons and electrons." },
  { id:"s910-6",band:"9-10",subject:"Science",question:"At 25°C, a solution with pH 3 is:",options:["Acidic","Neutral","Basic","Always pure water"],answer:0,explanation:"A pH below 7 is acidic at 25°C; pH 3 is therefore acidic.",improve:"Practise interpreting the pH scale and comparing acids with bases." },
  { id:"s910-7",band:"9-10",subject:"Science",question:"Which mirror is commonly used as a rear-view mirror in vehicles?",options:["Plane mirror","Convex mirror","Concave mirror","Cylindrical mirror"],answer:1,explanation:"A convex mirror provides a wider field of view and forms erect, diminished images.",improve:"Compare image formation and uses of plane, concave and convex mirrors." },
  { id:"s910-8",band:"9-10",subject:"Science",question:"The basic units of heredity passed from parents to offspring are:",options:["Tissues","Genes","Organs","Enzymes"],answer:1,explanation:"Genes are units of heredity made of DNA and carry information influencing inherited traits.",improve:"Revise genes, chromosomes, DNA and inheritance of traits." },
  { id:"e910-5",band:"9-10",subject:"English",question:"Choose the correct reported form: She said, “I have finished my work.”",options:["She said that she has finish her work.","She said that she had finished her work.","She said I finished my work.","She says that she had finish."],answer:1,explanation:"In reported speech, the pronoun changes to she and the present perfect commonly shifts to past perfect after a past reporting verb.",improve:"Practise reported speech with changes in pronouns, tense and time expressions." },
  { id:"e910-6",band:"9-10",subject:"English",question:"Choose the correct conjunction: “_____ he was tired, he completed the assignment.”",options:["Although","Because of","Unless","Despite of"],answer:0,explanation:"“Although” introduces a contrast between being tired and completing the assignment.",improve:"Revise subordinating conjunctions and the clauses they introduce." },
  { id:"e910-7",band:"9-10",subject:"English",question:"The repetition of initial consonant sounds in nearby words is called:",options:["Metaphor","Alliteration","Oxymoron","Onomatopoeia"],answer:1,explanation:"Alliteration repeats initial consonant sounds, often for emphasis or rhythm.",improve:"Learn to identify common figures of speech from short examples." },
  { id:"e910-8",band:"9-10",subject:"English",question:"Choose the correct passive form: “They are building a bridge.”",options:["A bridge is built by them.","A bridge was being built by them.","A bridge is being built by them.","A bridge has built by them."],answer:2,explanation:"The present continuous passive uses is/are being + past participle: “A bridge is being built.”",improve:"Practise passive voice forms across present, past and future tenses." },
  { id:"h910-5",band:"9-10",subject:"Social Studies",question:"The French Revolution began in:",options:["1688","1776","1789","1848"],answer:2,explanation:"The French Revolution began in 1789, a major turning point in modern European history.",improve:"Build a timeline of key events and ideas from the French Revolution." },
  { id:"h910-6",band:"9-10",subject:"Social Studies",question:"Which soil type is especially suitable for growing cotton in parts of the Deccan Plateau?",options:["Laterite soil","Black soil","Arid soil","Mountain soil"],answer:1,explanation:"Black soil retains moisture and is traditionally associated with cotton cultivation in the Deccan region.",improve:"Revise major soil types in India, their distribution and suitable crops." },
  { id:"h910-7",band:"9-10",subject:"Social Studies",question:"Which of the following is a renewable resource when managed sustainably?",options:["Coal","Petroleum","Solar energy","Natural gas"],answer:2,explanation:"Solar energy is replenished continuously by sunlight and is renewable.",improve:"Classify resources as renewable or non-renewable and consider sustainable use." },
  { id:"h910-8",band:"9-10",subject:"Social Studies",question:"Power sharing among legislature, executive and judiciary is an example of:",options:["Horizontal distribution of power","Military rule","One-party rule","Vertical division only"],answer:0,explanation:"Horizontal power sharing distributes authority among organs of government at the same level.",improve:"Compare horizontal and vertical power sharing with Indian examples." },
  { id:"c910-5",band:"9-10",subject:"Computer",question:"Which language is primarily used to describe the presentation of web pages?",options:["HTML","CSS","SQL","Python"],answer:1,explanation:"CSS controls the visual presentation and layout of HTML documents.",improve:"Understand the separate roles of HTML, CSS and JavaScript." },
  { id:"c910-6",band:"9-10",subject:"Computer",question:"A fraudulent message designed to steal passwords is an example of:",options:["Phishing","Defragmentation","Compilation","Compression"],answer:0,explanation:"Phishing uses deceptive messages or websites to trick people into revealing sensitive information.",improve:"Learn to recognise suspicious links, spoofed senders and requests for credentials." },
  { id:"c910-7",band:"9-10",subject:"Computer",question:"Which programming structure repeats a set of instructions?",options:["Loop","Variable","Comment","Constant"],answer:0,explanation:"A loop repeatedly executes a block of code while a condition holds or for a defined sequence.",improve:"Practise tracing for-loops and while-loops with small examples." },
  { id:"c910-8",band:"9-10",subject:"Computer",question:"Which system is designed to organise, store and retrieve structured data?",options:["DBMS","GPU","Compiler","Web browser"],answer:0,explanation:"A database management system provides tools to define, store, query and manage structured data.",improve:"Revise tables, records, fields, keys and basic database operations." },

  // Classes 11–12
  { id:"m1112-5",band:"11-12",subject:"Mathematics",question:"What is the integral of 2x with respect to x?",options:["x² + C","2x² + C","x + C","2 + C"],answer:0,explanation:"Using the power rule for integration, ∫2x dx = x² + C, where C is the constant of integration.",improve:"Practise basic indefinite integrals and remember the constant of integration." },
  { id:"m1112-6",band:"11-12",subject:"Mathematics",question:"If two events A and B are independent, then P(A ∩ B) equals:",options:["P(A) + P(B)","P(A)P(B)","P(A) − P(B)","P(A)/P(B)"],answer:1,explanation:"For independent events, the probability that both occur is the product P(A)P(B).",improve:"Distinguish independent events from mutually exclusive events." },
  { id:"m1112-7",band:"11-12",subject:"Mathematics",question:"What is the dot product of vectors (1, 2, 3) and (2, 0, 1)?",options:["3","5","7","9"],answer:1,explanation:"The dot product is 1×2 + 2×0 + 3×1 = 5.",improve:"Multiply corresponding components and add them when calculating a scalar product." },
  { id:"m1112-8",band:"11-12",subject:"Mathematics",question:"The determinant of [[1, 2], [3, 5]] is:",options:["−1","1","5","11"],answer:0,explanation:"For a 2×2 matrix, ad − bc = 1×5 − 2×3 = −1.",improve:"Use ad − bc carefully and keep track of subtraction signs." },
  { id:"s1112-5",band:"11-12",subject:"Science",question:"Which molecule carries most hereditary information in living organisms?",options:["ATP","DNA","Glucose","Starch"],answer:1,explanation:"DNA stores genetic information in its nucleotide sequence in most living organisms.",improve:"Revise DNA structure, genes, chromosomes and the flow of genetic information." },
  { id:"s1112-6",band:"11-12",subject:"Science",question:"The SI unit of electric potential difference is:",options:["Ampere","Ohm","Volt","Coulomb"],answer:2,explanation:"Potential difference is measured in volts (V), equal to joules per coulomb.",improve:"Connect voltage, current, resistance, charge and energy with their SI units." },
  { id:"s1112-7",band:"11-12",subject:"Science",question:"Which quantity is conserved in a chemical reaction according to the law of conservation of mass?",options:["Total mass","Temperature","Volume in every case","Reaction time"],answer:0,explanation:"In a closed system, the total mass of reactants equals the total mass of products.",improve:"Practise balancing chemical equations and interpreting conservation of mass." },
  { id:"s1112-8",band:"11-12",subject:"Science",question:"The pH of a solution is defined in terms of the concentration of:",options:["Hydrogen ions","Oxygen molecules","Sodium atoms","Electrons"],answer:0,explanation:"pH is defined as the negative logarithm of hydrogen ion activity; at school level it is often expressed using hydrogen ion concentration.",improve:"Revise pH, logarithms and the relationship between acidity and hydrogen ions." },
  { id:"e1112-5",band:"11-12",subject:"English",question:"A statement in which the intended meaning contrasts with the literal wording is often an example of:",options:["Irony","Alliteration","Euphemism only","Onomatopoeia"],answer:0,explanation:"Irony involves a contrast between appearance or wording and the intended or actual meaning.",improve:"Distinguish verbal, situational and dramatic irony using literary examples." },
  { id:"e1112-6",band:"11-12",subject:"English",question:"Which sentence uses parallel structure correctly?",options:["She likes reading, to swim and cycling.","She likes reading, swimming and cycling.","She likes to read, swimming and to cycle.","She likes reading, to swim and to cycle."],answer:1,explanation:"The three activities use the same gerund form, creating parallel grammatical structure.",improve:"Check that items in a series use matching grammatical forms." },
  { id:"e1112-7",band:"11-12",subject:"English",question:"A clause that cannot stand alone as a complete sentence is called:",options:["Independent clause","Dependent clause","Main clause","Simple sentence"],answer:1,explanation:"A dependent clause contains a subject and verb but relies on another clause to complete its meaning.",improve:"Identify independent and dependent clauses and how conjunctions connect them." },
  { id:"e1112-8",band:"11-12",subject:"English",question:"In an argumentative essay, a thesis statement primarily presents:",options:["The central claim or position","A list of every source","The final bibliography","A character description"],answer:0,explanation:"A thesis statement clearly expresses the central argument or position that the essay will develop.",improve:"Practise writing a focused, arguable thesis supported by reasons and evidence." },
  { id:"h1112-5",band:"11-12",subject:"Social Studies",question:"A government changes taxes and public spending to influence economic activity. This is:",options:["Monetary policy","Fiscal policy","Trade policy only","Population policy"],answer:1,explanation:"Fiscal policy uses government taxation and expenditure to influence aggregate demand and economic conditions.",improve:"Compare fiscal policy with monetary policy and identify their instruments." },
  { id:"h1112-6",band:"11-12",subject:"Social Studies",question:"The Human Development Index considers which broad dimensions?",options:["Health, education and standard of living","Exports, imports and tariffs","Rainfall, soil and forests","Population, area and borders"],answer:0,explanation:"The HDI combines indicators related to life expectancy, education and income per person.",improve:"Revise the dimensions and limitations of composite development indicators." },
  { id:"h1112-7",band:"11-12",subject:"Social Studies",question:"Globalisation generally refers to:",options:["Increasing connections and interdependence across countries","Ending all international trade","Replacing all local governments","A decline in communication technology"],answer:0,explanation:"Globalisation involves growing flows of goods, services, capital, information and people across borders.",improve:"Study economic, cultural and technological dimensions of globalisation." },
  { id:"h1112-8",band:"11-12",subject:"Social Studies",question:"The basic structure doctrine in Indian constitutional law means that:",options:["Parliament may amend anything without limit","Certain fundamental features of the Constitution cannot be destroyed by amendment","The Constitution cannot ever be amended","Only state legislatures can amend the Constitution"],answer:1,explanation:"The Supreme Court has held that Parliament's amending power cannot alter or destroy the Constitution's basic structure.",improve:"Revise constitutional amendment powers and the significance of the Kesavananda Bharati case." },
  { id:"c1112-5",band:"11-12",subject:"Computer",question:"In Python, which data type is mutable?",options:["Tuple","String","List","Integer"],answer:2,explanation:"Python lists are mutable, so their elements can be changed after creation.",improve:"Compare mutable and immutable built-in Python data types." },
  { id:"c1112-6",band:"11-12",subject:"Computer",question:"What is the purpose of a primary key in a relational database table?",options:["To uniquely identify each row","To encrypt the whole database","To sort every query automatically","To store images only"],answer:0,explanation:"A primary key uniquely identifies each record and cannot contain duplicate or null key values.",improve:"Revise primary keys, foreign keys, candidate keys and referential integrity." },
  { id:"c1112-7",band:"11-12",subject:"Computer",question:"Which operating-system component schedules processes for CPU time?",options:["Process scheduler","Text editor","File extension","Web server"],answer:0,explanation:"The process scheduler selects which ready process or thread should run on a CPU.",improve:"Study process states, scheduling algorithms and context switching." },
  { id:"c1112-8",band:"11-12",subject:"Computer",question:"What is the decimal value of hexadecimal number 1F?",options:["15","25","31","35"],answer:2,explanation:"Hexadecimal 1F equals 1×16 + 15 = 31 in decimal.",improve:"Practise converting between binary, decimal and hexadecimal number systems." }
,
  // Additional Classes 6–8 questions: medium and hard.
  {id:"m68-9",band:"6-8",subject:"Mathematics",difficulty:"medium",question:"A rectangle is 9 cm long and 4 cm wide. What is its area?",options:["13 cm²","26 cm²","36 cm²","45 cm²"],answer:2,explanation:"The area of a rectangle is length multiplied by width: 9 × 4 = 36 cm².",improve:"Revise the difference between area and perimeter for common 2D shapes."},
  {id:"m68-10",band:"6-8",subject:"Mathematics",difficulty:"medium",question:"Which number is divisible by both 3 and 5?",options:["32","40","45","52"],answer:2,explanation:"A number divisible by 5 ends in 0 or 5, and 45 is divisible by 3 because its digits add to 9.",improve:"Use divisibility tests for 2, 3, 5, 9 and 10."},
  {id:"m68-11",band:"6-8",subject:"Mathematics",difficulty:"hard",question:"A tank holds 240 litres and is three-eighths full. How much water is in it?",options:["60 L","80 L","90 L","120 L"],answer:2,explanation:"One-eighth of 240 is 30 litres. Three-eighths is 3 × 30 = 90 litres.",improve:"Practise finding a fraction of a quantity by dividing first, then multiplying."},
  {id:"m68-12",band:"6-8",subject:"Mathematics",difficulty:"hard",question:"The mean of 6, 8, 10, 12 and one more number is 10. What is the fifth number?",options:["10","12","14","16"],answer:2,explanation:"A mean of 10 across five numbers requires a total of 50. The first four total 36, so the fifth number is 14.",improve:"Remember that mean equals the total of all values divided by the number of values."},
  {id:"s68-9",band:"6-8",subject:"Science",difficulty:"medium",question:"What happens to the particles of a solid when it melts?",options:["They stop moving","They gain energy and can move past one another","They become smaller atoms","They disappear"],answer:1,explanation:"Heating gives particles energy. In a liquid they remain close together but can move past one another.",improve:"Compare particle arrangement and movement in solids, liquids and gases."},
  {id:"s68-10",band:"6-8",subject:"Science",difficulty:"medium",question:"Why must a simple electric circuit be closed for a bulb to glow?",options:["The wire must be warm","A complete path allows current to flow","The battery must be larger than the bulb","The switch must be made of plastic"],answer:1,explanation:"A closed circuit gives electric current a complete conducting path through the bulb.",improve:"Draw simple series circuits and identify open and closed paths."},
  {id:"s68-11",band:"6-8",subject:"Science",difficulty:"hard",question:"In the food chain grass → grasshopper → frog → snake, which organism is the primary consumer?",options:["Grass","Grasshopper","Frog","Snake"],answer:1,explanation:"The grasshopper eats the producer (grass), so it is the primary consumer.",improve:"Identify producers and consumers at each level of a food chain."},
  {id:"s68-12",band:"6-8",subject:"Science",difficulty:"hard",question:"Which method is most suitable for separating insoluble sand from water?",options:["Evaporation only","Filtration","Magnetic separation","Distillation of both substances"],answer:1,explanation:"A filter lets water pass through while trapping the insoluble sand particles.",improve:"Match separation methods such as filtration, sieving, evaporation and magnetism to mixtures."},
  {id:"e68-9",band:"6-8",subject:"English",difficulty:"medium",question:"Which word is the adverb in the sentence: “Mira carefully opened the box”?",options:["Mira","carefully","opened","box"],answer:1,explanation:"“Carefully” describes how Mira opened the box, so it is an adverb.",improve:"Look for words that describe how, when or where an action happens."},
  {id:"e68-10",band:"6-8",subject:"English",difficulty:"medium",question:"Choose the conjunction that best completes the sentence: “___ it was raining, the match continued.”",options:["Because","Although","Unless","So"],answer:1,explanation:"“Although” introduces a contrast: the match continued despite the rain.",improve:"Practise conjunctions that show contrast, cause, condition and result."},
  {id:"e68-11",band:"6-8",subject:"English",difficulty:"hard",question:"Choose the correct verb: “Neither of the answers ___ correct.”",options:["are","were","is","have"],answer:2,explanation:"“Neither” is treated as singular in this sentence, so the singular verb “is” is used.",improve:"Review subject–verb agreement with neither, either, each and everyone."},
  {id:"e68-12",band:"6-8",subject:"English",difficulty:"hard",question:"What can you infer from this sentence: “Ravi carried an umbrella and shook water from his shoes”?",options:["He has just come in from wet weather","He is preparing to swim","He has been painting","He is going to bed"],answer:0,explanation:"The wet shoes and umbrella suggest that Ravi has been outside in rain.",improve:"Practise using details in a sentence to support a reasonable inference."},
  {id:"h68-9",band:"6-8",subject:"Social Studies",difficulty:"medium",question:"Which institution is responsible for conducting elections to the Lok Sabha in India?",options:["Supreme Court","Election Commission of India","Finance Commission","NITI Aayog"],answer:1,explanation:"The Election Commission of India administers elections to Parliament and state legislatures.",improve:"Learn the roles of major constitutional bodies and institutions."},
  {id:"h68-10",band:"6-8",subject:"Social Studies",difficulty:"medium",question:"Which elected urban local body generally governs a smaller town in India?",options:["Gram Panchayat","Municipal Council","Zila Parishad","Panchayat Samiti"],answer:1,explanation:"A Municipal Council is an urban local body commonly responsible for governing a smaller town. Larger cities may have Municipal Corporations, while rural areas use Panchayati Raj institutions.",improve:"Compare rural Panchayati Raj institutions with urban local bodies such as Municipal Councils and Municipal Corporations."},
  {id:"h68-11",band:"6-8",subject:"Social Studies",difficulty:"hard",question:"If it is noon at 0° longitude, which statement about a place 30° east is correct in local solar time?",options:["It is about 10 a.m.","It is about noon","It is about 2 p.m.","It is about 4 p.m."],answer:2,explanation:"Earth rotates 15° per hour, so 30° east is about two hours ahead of 0° longitude.",improve:"Use the 15 degrees per hour relationship to solve longitude and time questions."},
  {id:"h68-12",band:"6-8",subject:"Social Studies",difficulty:"hard",question:"Which of these is an example of a renewable resource when managed responsibly?",options:["Coal","Petroleum","Sunlight","Natural gas"],answer:2,explanation:"Sunlight is continuously replenished by natural processes, unlike fossil fuels that take millions of years to form.",improve:"Classify resources as renewable or non-renewable and explain sustainable use."},
  {id:"c68-9",band:"6-8",subject:"Computer",difficulty:"medium",question:"In a spreadsheet, what does the cell reference B3 identify?",options:["Column 3, row B","Column B, row 3","The third workbook","A formula named B"],answer:1,explanation:"Spreadsheet cell references use the column letter followed by the row number.",improve:"Practise reading cell references and locating them in a worksheet grid."},
  {id:"c68-10",band:"6-8",subject:"Computer",difficulty:"medium",question:"Which is the strongest password choice?",options:["12345678","password","Ravi2009","A long, unique passphrase with varied characters"],answer:3,explanation:"A long, unique passphrase is harder to guess than common words, names or number sequences.",improve:"Use unique passwords and never reuse the same password across important accounts."},
  {id:"c68-11",band:"6-8",subject:"Computer",difficulty:"hard",question:"What is the decimal value of the binary number 1010?",options:["8","9","10","12"],answer:2,explanation:"1010₂ equals 1×8 + 0×4 + 1×2 + 0×1 = 10.",improve:"Practise binary place values from right to left: 1, 2, 4, 8, 16 and so on."},
  {id:"c68-12",band:"6-8",subject:"Computer",difficulty:"hard",question:"What is an algorithm?",options:["A physical computer part","A step-by-step method for solving a problem","A type of monitor","A file extension"],answer:1,explanation:"An algorithm is an ordered set of steps used to complete a task or solve a problem.",improve:"Write simple everyday procedures as clear, ordered algorithm steps."},

  // Additional Classes 9–10 questions: medium and hard.
  {id:"m910-9",band:"9-10",subject:"Mathematics",difficulty:"medium",question:"Solve the equation 3x − 7 = 11.",options:["4","6","8","18"],answer:1,explanation:"Add 7 to both sides to get 3x = 18, then divide by 3 to get x = 6.",improve:"Practise inverse operations while keeping both sides of an equation balanced."},
  {id:"m910-10",band:"9-10",subject:"Mathematics",difficulty:"medium",question:"What are the roots of x² − 5x + 6 = 0?",options:["1 and 6","−2 and −3","2 and 3","−1 and −6"],answer:2,explanation:"Factor the quadratic as (x − 2)(x − 3) = 0, giving roots 2 and 3.",improve:"Practise factoring monic quadratics and checking roots by substitution."},
  {id:"m910-11",band:"9-10",subject:"Mathematics",difficulty:"hard",question:"A fair six-sided die is rolled once. What is the probability of getting an even number?",options:["1/6","1/3","1/2","2/3"],answer:2,explanation:"The even outcomes are 2, 4 and 6: three favourable outcomes out of six equally likely outcomes.",improve:"Write probability as favourable outcomes divided by total equally likely outcomes."},
  {id:"m910-12",band:"9-10",subject:"Mathematics",difficulty:"hard",question:"A right triangle has perpendicular sides of 5 cm and 12 cm. What is the hypotenuse?",options:["11 cm","13 cm","15 cm","17 cm"],answer:1,explanation:"By Pythagoras, the hypotenuse is √(5² + 12²) = √169 = 13 cm.",improve:"Apply the Pythagorean theorem and recognise common triples such as 5–12–13."},
  {id:"s910-9",band:"9-10",subject:"Science",difficulty:"medium",question:"A current of 2 A flows through a 6 Ω resistor. What is the potential difference?",options:["3 V","8 V","12 V","24 V"],answer:2,explanation:"Ohm's law gives V = I × R = 2 × 6 = 12 volts.",improve:"Use V = IR and keep current, resistance and voltage units consistent."},
  {id:"s910-10",band:"9-10",subject:"Science",difficulty:"medium",question:"Which pair of substances is used as reactants in photosynthesis?",options:["Oxygen and glucose","Carbon dioxide and water","Nitrogen and oxygen","Glucose and water"],answer:1,explanation:"Plants use carbon dioxide and water, with light energy, to produce glucose and oxygen.",improve:"Learn the word equation for photosynthesis and the role of light and chlorophyll."},
  {id:"s910-11",band:"9-10",subject:"Science",difficulty:"hard",question:"A solution has a pH of 3. How is it classified at room temperature?",options:["Strongly alkaline","Weakly alkaline","Acidic","Neutral"],answer:2,explanation:"A pH below 7 is acidic; a pH of 3 is distinctly acidic.",improve:"Review the pH scale and how it distinguishes acidic, neutral and alkaline solutions."},
  {id:"s910-12",band:"9-10",subject:"Science",difficulty:"hard",question:"When a light ray enters glass from air at an angle, which way does it bend?",options:["Away from the normal","Towards the normal","It always travels along the surface","It reverses direction"],answer:1,explanation:"Light slows down when entering glass from air and bends towards the normal.",improve:"Draw refraction diagrams and label the normal, angle of incidence and angle of refraction."},
  {id:"e910-9",band:"9-10",subject:"English",difficulty:"medium",question:"Choose the correct reported speech for: He said, “I am tired.”",options:["He said that I am tired.","He said that he was tired.","He says he has tired.","He said that he is tiring."],answer:1,explanation:"In reported speech with a past reporting verb, “am” commonly shifts back to “was” and the pronoun changes to “he”.",improve:"Practise changes in pronouns, tense and time expressions in reported speech."},
  {id:"e910-10",band:"9-10",subject:"English",difficulty:"medium",question:"Choose the correct passive form: “The committee approved the plan.”",options:["The plan approved the committee.","The plan was approved by the committee.","The plan has approve by the committee.","The committee was approved by the plan."],answer:1,explanation:"The object “the plan” becomes the subject, and the simple past passive is “was approved”.",improve:"Convert active sentences to passive while preserving tense and meaning."},
  {id:"e910-11",band:"9-10",subject:"English",difficulty:"hard",question:"Which part is the adjective clause in: “The book that you lent me is fascinating”?",options:["The book","that you lent me","is fascinating","you lent"],answer:1,explanation:"“That you lent me” describes which book and functions as an adjective clause.",improve:"Identify relative pronouns and the clauses that describe nouns."},
  {id:"e910-12",band:"9-10",subject:"English",difficulty:"hard",question:"Choose the correct tense: “By the time the bus arrived, we ___ for an hour.”",options:["wait","are waiting","had been waiting","will wait"],answer:2,explanation:"The waiting continued for a duration before another past event, so the past perfect continuous fits.",improve:"Compare past perfect and past perfect continuous when showing an earlier ongoing action."},
  {id:"h910-9",band:"9-10",subject:"Social Studies",difficulty:"medium",question:"Which House of the Indian Parliament is directly elected by the people?",options:["Lok Sabha","Rajya Sabha","Both Houses in the same way","Neither House"],answer:0,explanation:"Members of the Lok Sabha are directly elected by eligible voters in parliamentary constituencies.",improve:"Compare the composition, election and functions of the Lok Sabha and Rajya Sabha."},
  {id:"h910-10",band:"9-10",subject:"Social Studies",difficulty:"medium",question:"What is a major cause of the seasonal reversal of winds associated with the Indian monsoon?",options:["Daily tides","Seasonal differences in heating and pressure","Earthquakes","Changes in the Moon's orbit"],answer:1,explanation:"Seasonal heating creates pressure differences between land and sea, helping drive the monsoon wind pattern.",improve:"Study pressure belts, land–sea heating and seasonal wind direction."},
  {id:"h910-11",band:"9-10",subject:"Social Studies",difficulty:"hard",question:"Why is an independent judiciary important in a democracy?",options:["It writes every law","It can interpret laws and check unlawful actions","It replaces elected governments","It controls all newspapers"],answer:1,explanation:"An independent judiciary interprets the Constitution and laws and can review actions that violate legal limits.",improve:"Revise separation of powers, judicial review and the rule of law."},
  {id:"h910-12",band:"9-10",subject:"Social Studies",difficulty:"hard",question:"Which choice best describes sustainable development?",options:["Using all resources as quickly as possible","Meeting present needs while protecting future generations' ability to meet theirs","Stopping all economic activity","Using only non-renewable energy"],answer:1,explanation:"Sustainable development balances present social and economic needs with long-term environmental protection.",improve:"Connect sustainable development with resource conservation and intergenerational equity."},
  {id:"c910-9",band:"9-10",subject:"Computer",difficulty:"medium",question:"Which HTML element creates a hyperlink?",options:["<p>","<a>","<h1>","<img>"],answer:1,explanation:"The anchor element <a> creates a hyperlink, usually with its destination in the href attribute.",improve:"Practise basic HTML elements and the purpose of their common attributes."},
  {id:"c910-10",band:"9-10",subject:"Computer",difficulty:"medium",question:"Which SQL command retrieves records from a table?",options:["SELECT","DELETE","UPDATE","DROP"],answer:0,explanation:"SELECT retrieves data from one or more database tables.",improve:"Learn the purpose of SELECT, INSERT, UPDATE and DELETE."},
  {id:"c910-11",band:"9-10",subject:"Computer",difficulty:"hard",question:"What is a common sign of a phishing attempt?",options:["A familiar bookmark","A message pressuring you to open an unexpected link and enter credentials","A locally saved document","A routine system update from verified settings"],answer:1,explanation:"Phishing commonly uses urgency, impersonation and deceptive links to trick people into revealing information.",improve:"Check sender identity and destination URLs, and avoid entering credentials from unexpected links."},
  {id:"c910-12",band:"9-10",subject:"Computer",difficulty:"hard",question:"Why is RAM described as volatile memory?",options:["It stores data permanently without power","Its contents are normally lost when power is removed","It can only store images","It is slower than every storage device"],answer:1,explanation:"RAM needs power to retain its contents, so its working data is lost when the computer is switched off.",improve:"Compare volatile primary memory with non-volatile storage such as SSDs."},

  // Additional Classes 11–12 questions: medium and hard.
  {id:"m1112-9",band:"11-12",subject:"Mathematics",difficulty:"medium",question:"What is the derivative of f(x) = x³?",options:["x²","2x","3x²","3x³"],answer:2,explanation:"Using the power rule, d(xⁿ)/dx = n xⁿ⁻¹, so the derivative is 3x².",improve:"Practise the power rule and derivatives of sums of basic polynomial terms."},
  {id:"m1112-10",band:"11-12",subject:"Mathematics",difficulty:"medium",question:"Evaluate ∫ 2x dx.",options:["2x² + C","x² + C","x + C","2 + C"],answer:1,explanation:"The antiderivative of 2x is x², and an indefinite integral includes a constant C.",improve:"Reverse the power rule and remember the constant of integration."},
  {id:"m1112-11",band:"11-12",subject:"Mathematics",difficulty:"hard",question:"Two independent events have probabilities 1/2 and 1/3. What is the probability that both occur?",options:["1/5","1/6","2/5","5/6"],answer:1,explanation:"For independent events, multiply their probabilities: (1/2) × (1/3) = 1/6.",improve:"Distinguish independent events from mutually exclusive events when applying probability rules."},
  {id:"m1112-12",band:"11-12",subject:"Mathematics",difficulty:"hard",question:"What is the determinant of the matrix [[2, 3], [1, 4]]?",options:["5","8","11","−5"],answer:0,explanation:"For a 2×2 matrix [[a,b],[c,d]], the determinant is ad − bc = 2×4 − 3×1 = 5.",improve:"Use ad − bc carefully and keep row and column positions in order."},
  {id:"s1112-9",band:"11-12",subject:"Science",difficulty:"medium",question:"A body increases its velocity from 5 m/s to 17 m/s in 4 seconds. What is its average acceleration?",options:["2 m/s²","3 m/s²","4 m/s²","5.5 m/s²"],answer:1,explanation:"Acceleration is change in velocity divided by time: (17 − 5) / 4 = 3 m/s².",improve:"Use a = (final velocity − initial velocity) / time and include units."},
  {id:"s1112-10",band:"11-12",subject:"Science",difficulty:"medium",question:"During meiosis, how does the chromosome number in the resulting cells compare with the parent cell?",options:["It doubles","It is halved","It stays exactly the same in every case","It becomes zero"],answer:1,explanation:"Meiosis produces cells with half the chromosome number of the original diploid cell.",improve:"Compare meiosis with mitosis and track chromosome number through each process."},
  {id:"s1112-11",band:"11-12",subject:"Science",difficulty:"hard",question:"What is the total resistance of 2 Ω and 3 Ω resistors connected in series?",options:["1.2 Ω","2.5 Ω","5 Ω","6 Ω"],answer:2,explanation:"Resistances in series add directly: 2 Ω + 3 Ω = 5 Ω.",improve:"Compare equivalent resistance rules for series and parallel circuits."},
  {id:"s1112-12",band:"11-12",subject:"Science",difficulty:"hard",question:"In a redox reaction, oxidation is defined as:",options:["Gain of electrons","Loss of electrons","Gain of neutrons","Loss of protons only"],answer:1,explanation:"Oxidation is loss of electrons; reduction is gain of electrons.",improve:"Use the electron-transfer definitions and practise identifying oxidation and reduction together."},
  {id:"e1112-9",band:"11-12",subject:"English",difficulty:"medium",question:"What is the main purpose of a thesis statement in an argumentative essay?",options:["To list every source","To state the central claim or position","To provide the final bibliography","To replace supporting evidence"],answer:1,explanation:"A thesis statement communicates the main argument that the essay will develop and support.",improve:"Write a clear, debatable claim and organise each paragraph around supporting reasons."},
  {id:"e1112-10",band:"11-12",subject:"English",difficulty:"medium",question:"Which sentence uses a concessive clause correctly?",options:["Despite it was late, we continued.","Although it was late, we continued.","Although of the late hour, we continued.","Despite of it was late, we continued."],answer:1,explanation:"“Although” introduces a clause with a subject and verb: “Although it was late”.",improve:"Use although with a clause and despite with a noun phrase or gerund."},
  {id:"e1112-11",band:"11-12",subject:"English",difficulty:"hard",question:"Choose the sentence with correct subject–verb agreement.",options:["The quality of the answers were impressive.","The quality of the answers was impressive.","The quality of the answers have been impressive.","The quality of the answers are impressive."],answer:1,explanation:"The subject is the singular noun “quality”; the plural phrase “of the answers” does not change the verb.",improve:"Find the main subject before selecting a verb in sentences with intervening phrases."},
  {id:"e1112-12",band:"11-12",subject:"English",difficulty:"hard",question:"Which is the strongest way to support an analytical claim about a literary text?",options:["Repeat the claim several times","Use a relevant quotation and explain how it supports the interpretation","Mention the book's page count","List unrelated plot events"],answer:1,explanation:"A focused quotation, followed by analysis of its language and context, provides relevant textual evidence.",improve:"Practise the point–evidence–analysis structure when developing literary arguments."},
  {id:"h1112-9",band:"11-12",subject:"Social Studies",difficulty:"medium",question:"What does inflation generally do to the purchasing power of money?",options:["Increases it","Decreases it","Makes it unlimited","Has no possible effect"],answer:1,explanation:"When the general price level rises, a given amount of money buys fewer goods and services.",improve:"Distinguish inflation, deflation and changes in individual product prices."},
  {id:"h1112-10",band:"11-12",subject:"Social Studies",difficulty:"medium",question:"Which feature is central to federalism?",options:["All authority belongs to one local office","Powers are constitutionally divided between levels of government","Courts make every policy","Elections are not required"],answer:1,explanation:"Federal systems divide powers between national and regional governments under a constitutional framework.",improve:"Compare the Union, State and local levels of government and their responsibilities."},
  {id:"h1112-11",band:"11-12",subject:"Social Studies",difficulty:"hard",question:"What does real GDP measure compared with nominal GDP?",options:["Output valued using current prices only","Output adjusted for changes in the price level","Only exports","Government tax revenue only"],answer:1,explanation:"Real GDP adjusts the value of output for price-level changes, allowing comparisons of production across time.",improve:"Revise nominal versus real variables, base years and GDP deflators."},
  {id:"h1112-12",band:"11-12",subject:"Social Studies",difficulty:"hard",question:"Why can climate adaptation be important even when greenhouse-gas emissions are reduced?",options:["Some climate impacts continue because of past emissions and system delays","It immediately reverses all warming","It removes the need for mitigation","It affects only polar regions"],answer:0,explanation:"Climate systems respond over time, so adaptation helps reduce harm from impacts that are already occurring or expected.",improve:"Explain the complementary roles of climate mitigation and adaptation."},
  {id:"c1112-9",band:"11-12",subject:"Computer",difficulty:"medium",question:"What is the decimal value of binary 11010?",options:["18","24","26","28"],answer:2,explanation:"11010₂ equals 16 + 8 + 0 + 2 + 0 = 26.",improve:"Convert binary values by adding the powers of two at positions containing 1."},
  {id:"c1112-10",band:"11-12",subject:"Computer",difficulty:"medium",question:"Which protocol is designed to secure web communication using encryption?",options:["HTTP","HTTPS","FTP","Telnet"],answer:1,explanation:"HTTPS uses TLS to protect data exchanged between a browser and a web server.",improve:"Compare common network protocols and understand what TLS protects."},
  {id:"c1112-11",band:"11-12",subject:"Computer",difficulty:"hard",question:"What is a key goal of database normalization?",options:["Increase duplicate data","Reduce unnecessary redundancy and update anomalies","Remove all relationships","Store every value in one column"],answer:1,explanation:"Normalization organises related data to reduce duplication and prevent insertion, update and deletion anomalies.",improve:"Practise identifying repeating groups and simple functional dependencies in relational tables."},
  {id:"c1112-12",band:"11-12",subject:"Computer",difficulty:"hard",question:"What is the time complexity of binary search on a sorted array?",options:["O(1)","O(log n)","O(n)","O(n²)"],answer:1,explanation:"Binary search halves the remaining search interval on each comparison, giving logarithmic time complexity.",improve:"Compare linear search and binary search by counting how the number of comparisons grows with input size."}
];

function seededShuffle<T>(values: T[], seed: number): T[] {
  const result = [...values];
  let state = (Math.abs(Math.trunc(seed)) + 1) >>> 0;
  for (let index = result.length - 1; index > 0; index -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const swapIndex = state % (index + 1);
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function questionsAtLevel(pool: ExamQuestion[], difficulty: ExamDifficulty, count: number, seed: number): ExamQuestion[] {
  return seededShuffle(
    pool.filter((question) => (question.difficulty ?? "easy") === difficulty),
    seed
  ).slice(0, count);
}

export function getQuestionsForExam(
  band: GradeBand,
  subject: ExamSelection,
  seed = 0,
  difficulty: ExamDifficultySelection = "All levels"
): ExamQuestion[] {
  const bandPool = examQuestions.filter((question) => question.band === band);
  const selectedSubjects = subject === "Mixed mock"
    ? examSubjects.filter((item): item is ExamSubject => item !== "Mixed mock")
    : [subject];

  const selected = selectedSubjects.flatMap((selectedSubject, subjectIndex) => {
    const pool = bandPool.filter((question) => question.subject === selectedSubject);
    const offset = seed + subjectIndex * 97;

    if (difficulty === "Foundation") {
      return questionsAtLevel(pool, "easy", 4, offset + 11);
    }
    if (difficulty === "Balanced") {
      if (subject === "Mixed mock") {
        return [
          ...questionsAtLevel(pool, "easy", 2, offset + 13),
          ...questionsAtLevel(pool, "medium", 1, offset + 29),
          ...questionsAtLevel(pool, "hard", 1, offset + 47)
        ];
      }
      return [
        ...questionsAtLevel(pool, "easy", 2, offset + 13),
        ...questionsAtLevel(pool, "medium", 2, offset + 29),
        ...questionsAtLevel(pool, "hard", 2, offset + 47)
      ];
    }
    if (difficulty === "Challenge") {
      return [
        ...questionsAtLevel(pool, "medium", 2, offset + 31),
        ...questionsAtLevel(pool, "hard", 2, offset + 53)
      ];
    }

    return [
      ...questionsAtLevel(pool, "easy", 4, offset + 17),
      ...questionsAtLevel(pool, "medium", 2, offset + 37),
      ...questionsAtLevel(pool, "hard", 2, offset + 59)
    ];
  });

  return seededShuffle(selected, seed + 101);
}



const primaryQuestionSets: Record<string, { question: string; options: string[]; answer: number; explanation: string }[]> = {
  "Mathematics|Numbers and Counting": [
    { question: "How many tens are there in 34?", options: ["3", "4", "30", "34"], answer: 0, explanation: "34 has 3 tens and 4 ones." },
    { question: "Which number comes just after 49?", options: ["48", "50", "59", "40"], answer: 1, explanation: "Counting forward from 49 gives 50." },
    { question: "Which is the greatest number?", options: ["28", "82", "38", "18"], answer: 1, explanation: "82 is greater than 38, 28 and 18." }
  ],
  "Mathematics|Addition and Subtraction": [
    { question: "What is 18 + 7?", options: ["24", "25", "26", "27"], answer: 1, explanation: "18 + 7 = 25." },
    { question: "What is 32 − 9?", options: ["21", "22", "23", "24"], answer: 2, explanation: "32 − 9 = 23." },
    { question: "A box has 12 pencils. You add 8 more. How many pencils are there?", options: ["18", "19", "20", "21"], answer: 2, explanation: "12 + 8 = 20 pencils." }
  ],
  "Mathematics|Shapes Around Us": [
    { question: "How many sides does a triangle have?", options: ["2", "3", "4", "5"], answer: 1, explanation: "A triangle has three straight sides." },
    { question: "Which shape has four equal sides and four right angles?", options: ["Circle", "Triangle", "Square", "Oval"], answer: 2, explanation: "A square has four equal sides and four right angles." },
    { question: "Which object is shaped most like a sphere?", options: ["Book", "Ball", "Ruler", "Plate"], answer: 1, explanation: "A ball is a familiar example of a sphere." }
  ],
  "Mathematics|Patterns": [
    { question: "What comes next: 2, 4, 6, 8, __?", options: ["9", "10", "11", "12"], answer: 1, explanation: "The pattern adds 2 each time, so the next number is 10." },
    { question: "Which shape completes this repeating pattern: circle, square, circle, square, __?", options: ["Circle", "Triangle", "Square", "Star"], answer: 0, explanation: "The pattern alternates circle and square." },
    { question: "What comes next: 5, 10, 15, __?", options: ["16", "18", "20", "25"], answer: 2, explanation: "The pattern adds 5 each time." }
  ],
  "Mathematics|Measurement and Time": [
    { question: "How many minutes are there in one hour?", options: ["30", "45", "60", "100"], answer: 2, explanation: "One hour contains 60 minutes." },
    { question: "Which unit is best for measuring the length of a pencil?", options: ["Kilometres", "Centimetres", "Litres", "Kilograms"], answer: 1, explanation: "A pencil is a small length, so centimetres are suitable." },
    { question: "Which is heavier?", options: ["1 kg cotton", "1 kg rice", "Both weigh the same", "Cannot compare"], answer: 2, explanation: "Both have a mass of one kilogram." }
  ],
  "English|Naming Words": [
    { question: "Which word is a naming word (noun)?", options: ["Jump", "Beautiful", "Garden", "Quickly"], answer: 2, explanation: "Garden names a place, so it is a noun." },
    { question: "Choose the naming word in: The bird sings.", options: ["The", "bird", "sings", "None"], answer: 1, explanation: "Bird names an animal." },
    { question: "Which is a proper name?", options: ["city", "river", "Aarav", "school"], answer: 2, explanation: "Aarav is a specific person's name." }
  ],
  "English|Action Words": [
    { question: "Which word shows an action?", options: ["Blue", "Run", "Table", "Soft"], answer: 1, explanation: "Run is an action word (verb)." },
    { question: "Choose the correct verb: The baby ___.", options: ["sleep", "sleeps", "sleeping", "slepted"], answer: 1, explanation: "The singular subject 'baby' takes 'sleeps' in the simple present." },
    { question: "What is the past tense of 'play'?", options: ["Plays", "Playing", "Played", "Player"], answer: 2, explanation: "The regular past tense is formed by adding -ed: played." }
  ],
  "EVS|Plants Around Us": [
    { question: "Which part of a plant usually absorbs water from soil?", options: ["Flower", "Root", "Fruit", "Leaf"], answer: 1, explanation: "Roots absorb water and minerals from the soil." },
    { question: "Which part of a plant makes most of its food?", options: ["Leaf", "Root", "Seed", "Flower"], answer: 0, explanation: "Leaves use sunlight, water and carbon dioxide to make food." },
    { question: "Which of these is a tree?", options: ["Rose", "Mango", "Grass", "Mint"], answer: 1, explanation: "A mango plant grows into a tree." }
  ],
  "EVS|Animals Around Us": [
    { question: "Which animal is a herbivore?", options: ["Tiger", "Cow", "Eagle", "Wolf"], answer: 1, explanation: "A cow mainly eats plants." },
    { question: "Which animal lives both on land and in water?", options: ["Frog", "Camel", "Horse", "Lion"], answer: 0, explanation: "A frog is an amphibian." },
    { question: "What do bees collect from flowers?", options: ["Sand", "Nectar", "Stones", "Leaves"], answer: 1, explanation: "Bees collect nectar and pollen from flowers." }
  ],
  "EVS|Food and Health": [
    { question: "Which food group helps build and repair the body?", options: ["Proteins", "Only sweets", "Soft drinks", "Salt"], answer: 0, explanation: "Proteins help the body grow and repair tissues." },
    { question: "Why should we wash our hands before eating?", options: ["To remove germs", "To make food colder", "To change its colour", "No reason"], answer: 0, explanation: "Handwashing helps remove germs that can cause illness." },
    { question: "Which is a healthy drinking choice?", options: ["Clean water", "Paint", "Petrol", "Soapy water"], answer: 0, explanation: "Clean, safe water helps keep the body hydrated." }
  ],
  "English|Stories and Reading": [
    { question: "Read: “Mina has a red kite. She flies it in the park.” Where does Mina fly the kite?", options: ["At home", "In the park", "At school", "In a shop"], answer: 1, explanation: "The passage says Mina flies the kite in the park." },
    { question: "Who has the kite in the passage?", options: ["Mina", "Ravi", "A teacher", "A shopkeeper"], answer: 0, explanation: "The first sentence says Mina has a red kite." },
    { question: "What colour is the kite?", options: ["Blue", "Green", "Red", "Yellow"], answer: 2, explanation: "The passage describes a red kite." }
  ],
  "English|Sounds and Letters": [
    { question: "Which of these is a vowel?", options: ["B", "E", "T", "G"], answer: 1, explanation: "E is one of the five common English vowel letters." },
    { question: "Which letter comes after M in the English alphabet?", options: ["L", "N", "O", "P"], answer: 1, explanation: "N follows M." },
    { question: "Which word begins with the same sound as 'sun'?", options: ["Sit", "Cat", "Run", "Fan"], answer: 0, explanation: "Sun and sit both begin with the /s/ sound." }
  ],
  "English|Words and Sentences": [
    { question: "Which group of words is a complete sentence?", options: ["Under the table", "The bird can fly.", "Very bright", "After lunch"], answer: 1, explanation: "A complete sentence expresses a full idea." },
    { question: "Choose the correct article: “I saw ___ elephant.”", options: ["a", "an", "thee", "no article"], answer: 1, explanation: "Use 'an' before a vowel sound." },
    { question: "Which word is the opposite of 'hot'?", options: ["Warm", "Cold", "Boiling", "Spicy"], answer: 1, explanation: "Cold is the opposite of hot." }
  ],
  "English|Writing and Punctuation": [
    { question: "Which mark ends this question: “Where are you going”?", options: [".", ",", "?", "!"], answer: 2, explanation: "A direct question ends with a question mark." },
    { question: "Which sentence uses a capital letter correctly?", options: ["my name is ria.", "My name is Ria.", "my Name is ria.", "MY name is ria."], answer: 1, explanation: "The first word and the proper name begin with capital letters." },
    { question: "Which mark separates items in a list?", options: ["Comma", "Question mark", "Apostrophe", "Hyphen"], answer: 0, explanation: "Commas commonly separate items in a list." }
  ],
  "EVS|Myself and My Family": [
    { question: "Which sense organ helps us hear sounds?", options: ["Eyes", "Ears", "Nose", "Skin"], answer: 1, explanation: "Our ears help us hear." },
    { question: "Which habit helps keep our teeth healthy?", options: ["Brush twice a day", "Eat only sweets", "Never rinse", "Avoid water"], answer: 0, explanation: "Brushing twice a day helps remove plaque and food particles." },
    { question: "Which person is usually part of a family?", options: ["A family member", "A traffic signal", "A mountain", "A river"], answer: 0, explanation: "Families are made up of people who care for one another." }
  ],
  "EVS|Water and Weather": [
    { question: "What is the main natural source of fresh water for many rivers?", options: ["Rain", "Plastic", "Smoke", "Sand"], answer: 0, explanation: "Rainfall replenishes many rivers and water sources." },
    { question: "What should we do to make drinking water safer when advised?", options: ["Boil it", "Add soil", "Leave it uncovered", "Mix paint"], answer: 0, explanation: "Boiling can kill many disease-causing microorganisms." },
    { question: "Which instrument measures temperature?", options: ["Thermometer", "Ruler", "Compass", "Scale"], answer: 0, explanation: "A thermometer measures temperature." }
  ],
  "EVS|Our Neighbourhood": [
    { question: "Where do we go to borrow books?", options: ["Library", "Airport", "Garage", "Farm"], answer: 0, explanation: "A library lends books and provides a place to read." },
    { question: "Who helps put out fires?", options: ["Firefighter", "Baker", "Tailor", "Gardener"], answer: 0, explanation: "Firefighters respond to fires and related emergencies." },
    { question: "Which place helps people when they are sick?", options: ["Hospital", "Cinema", "Stadium", "Museum"], answer: 0, explanation: "Hospitals provide medical care." }
  ],
  "Computer|Using a Keyboard and Mouse": [
    { question: "Which key creates a space between words?", options: ["Enter", "Spacebar", "Shift", "Escape"], answer: 1, explanation: "The spacebar inserts a blank space." },
    { question: "Which mouse action opens many files and folders?", options: ["Double-click", "Scroll", "Drag only", "Shake"], answer: 0, explanation: "A double-click commonly opens a file or folder." },
    { question: "Which key starts a new line in many text editors?", options: ["Enter", "Caps Lock", "Tab only", "Ctrl"], answer: 0, explanation: "Enter starts a new line in most text editors." }
  ],
  "Computer|Digital Safety": [
    { question: "What should you do with your password?", options: ["Keep it private", "Post it publicly", "Share it with strangers", "Write it on a public wall"], answer: 0, explanation: "Passwords should be kept private and shared only with a trusted guardian when needed." },
    { question: "What should you do if a stranger online asks for your address?", options: ["Tell a trusted adult", "Send it immediately", "Post it publicly", "Ignore safety rules"], answer: 0, explanation: "Never share personal information with strangers; ask a trusted adult for help." },
    { question: "Which link is safest to open?", options: ["A link from an unknown message", "A link checked with a trusted adult", "A suspicious prize link", "A link asking for your password"], answer: 1, explanation: "Check unfamiliar links with a trusted adult before opening them." }
  ],
  "Hindi|वर्ण और मात्राएँ": [
    { question: "‘क’ किस प्रकार का वर्ण है?", options: ["स्वर", "व्यंजन", "मात्रा", "विराम चिह्न"], answer: 1, explanation: "‘क’ एक व्यंजन वर्ण है." },
    { question: "‘आ’ की मात्रा कौन-सी है?", options: ["ि", "ा", "ु", "े"], answer: 1, explanation: "‘आ’ की मात्रा ‘ा’ होती है." },
    { question: "‘कमल’ शब्द में कितने अक्षर हैं?", options: ["दो", "तीन", "चार", "पाँच"], answer: 1, explanation: "कमल में क, म और ल — तीन अक्षर हैं." }
  ],
  "Hindi|शब्द और वाक्य": [
    { question: "‘दिन’ का विलोम शब्द क्या है?", options: ["सुबह", "रात", "दोपहर", "प्रकाश"], answer: 1, explanation: "दिन का विलोम रात है." },
    { question: "‘लड़का’ का बहुवचन क्या है?", options: ["लड़की", "लड़के", "लड़कपन", "लड़कों ने"], answer: 1, explanation: "‘लड़का’ का सामान्य बहुवचन ‘लड़के’ है." },
    { question: "कौन-सा शब्द किसी व्यक्ति का नाम बताता है?", options: ["सुंदर", "दौड़ना", "रीमा", "धीरे"], answer: 2, explanation: "रीमा किसी व्यक्ति का विशेष नाम है." }
  ],
  "Computer|Parts of a Computer": [
    { question: "Which device displays pictures and text from a computer?", options: ["Monitor", "Keyboard", "Mouse", "Microphone"], answer: 0, explanation: "A monitor is an output device that displays information." },
    { question: "Which device is used to type letters?", options: ["Speaker", "Keyboard", "Printer", "Webcam"], answer: 1, explanation: "A keyboard is used to enter text." },
    { question: "Which device helps move the pointer on screen?", options: ["Mouse", "Monitor", "Printer", "Speaker"], answer: 0, explanation: "A mouse controls the on-screen pointer." }
  ]
};

function primaryQuestions(classNumber: number, subject: ExamSubject, chapter: string, seed: number): ExamQuestion[] {
  const selectedChapter = chapter === "All chapters" ? (Object.keys(primaryQuestionSets).find((key) => key.startsWith(subject + "|"))?.split("|")[1] ?? "Core Concepts") : chapter;
  const templates = primaryQuestionSets[subject + "|" + selectedChapter] ?? [
    { question: "Which choice is the safest and most helpful way to learn this topic?", options: ["Ask questions and practise", "Skip every example", "Guess without reading", "Avoid checking work"], answer: 0, explanation: "Careful reading, practice and checking your work help learning." },
    { question: "What should you do when you are unsure about a new idea?", options: ["Review an example and ask for help", "Stop trying", "Copy without understanding", "Ignore the question"], answer: 0, explanation: "Reviewing worked examples and asking questions builds understanding." },
    { question: "Which habit helps you improve?", options: ["Regular short practice", "Never revising", "Rushing every answer", "Leaving every question blank"], answer: 0, explanation: "Regular practice and reflection help you improve." }
  ];
  const rotation = Math.abs(seed) % templates.length;
  return [...templates.slice(rotation), ...templates.slice(0, rotation)].map((item, index) => ({
    id: "primary-" + classNumber + "-" + subject.toLowerCase().replaceAll(" ", "-") + "-" + index + "-" + seed,
    band: "6-8" as GradeBand, subject, difficulty: "easy" as ExamDifficulty,
    question: item.question, options: item.options, answer: item.answer, explanation: item.explanation,
    improve: "Review the selected chapter, then try a fresh set of questions.", chapter: selectedChapter, classNumber
  }));
}

const seniorConcepts: Partial<Record<ExamSubject, { question: string; options: string[]; answer: number; explanation: string }[]>> = {
  Hindi: [
    { question: "‘दिन’ का विलोम शब्द क्या है?", options: ["सुबह", "रात", "दोपहर", "प्रकाश"], answer: 1, explanation: "दिन का विलोम रात है." },
    { question: "‘सुंदर’ शब्द का समानार्थी कौन-सा है?", options: ["खूबसूरत", "कठिन", "तेज़", "धीमा"], answer: 0, explanation: "सुंदर और खूबसूरत समानार्थी शब्द हैं." },
    { question: "वाक्य के अंत में सामान्यतः कौन-सा विराम चिह्न लगाया जाता है?", options: ["अल्पविराम", "पूर्ण विराम", "योजक", "उद्धरण"], answer: 1, explanation: "साधारण कथन के अंत में पूर्ण विराम लगाया जाता है." }
  ],
  History: [
    { question: "A primary historical source is:", options: ["A diary written during the event", "A modern summary only", "A fictional novel", "An unsourced social post"], answer: 0, explanation: "A diary created during the period is a primary source." },
    { question: "Archaeologists primarily study the past through:", options: ["Material remains", "Weather forecasts", "Stock prices", "Modern advertisements"], answer: 0, explanation: "Archaeologists examine material remains such as tools, buildings and pottery." },
    { question: "A timeline is used to arrange events by:", options: ["Colour", "Chronological order", "Alphabetical order", "Population"], answer: 1, explanation: "Timelines place events in chronological order." }
  ],
  Geography: [
    { question: "What is the imaginary line at 0° latitude called?", options: ["Prime Meridian", "Equator", "Tropic of Capricorn", "Arctic Circle"], answer: 1, explanation: "The Equator is the line of 0° latitude." },
    { question: "Which instrument is used to measure atmospheric pressure?", options: ["Thermometer", "Barometer", "Anemometer", "Rain gauge"], answer: 1, explanation: "A barometer measures atmospheric pressure." },
    { question: "Which is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], answer: 2, explanation: "The Pacific is Earth's largest ocean." }
  ],
  "Political Science": [
    { question: "Democracy is a system in which:", options: ["People choose their representatives", "One person inherits all public offices", "No laws exist", "Only the military votes"], answer: 0, explanation: "In a democracy, people participate in choosing those who govern them." },
    { question: "A constitution primarily sets out:", options: ["Rules and principles for governing a state", "Daily weather", "Private shopping lists", "Sports results"], answer: 0, explanation: "A constitution establishes the framework, powers and limits of government." },
    { question: "The rule of law means:", options: ["Everyone is subject to the law", "Only citizens follow laws", "Leaders are above the law", "Courts make no decisions"], answer: 0, explanation: "The rule of law requires the law to apply to everyone." }
  ],
  Physics: [
    { question: "What is the SI unit of force?", options: ["Joule", "Newton", "Watt", "Pascal"], answer: 1, explanation: "Force is measured in newtons (N)." },
    { question: "Which law relates force, mass and acceleration?", options: ["Newton's first law", "Newton's second law", "Ohm's law", "Hooke's law"], answer: 1, explanation: "Newton's second law is commonly expressed as F = ma." },
    { question: "What is the SI unit of electric current?", options: ["Volt", "Ohm", "Ampere", "Coulomb"], answer: 2, explanation: "Electric current is measured in amperes (A)." }
  ],
  Chemistry: [
    { question: "The atomic number of an element equals its number of:", options: ["Neutrons", "Protons", "Shells", "Isotopes"], answer: 1, explanation: "Atomic number is the number of protons in the nucleus." },
    { question: "A solution with pH 7 at 25°C is:", options: ["Acidic", "Neutral", "Basic", "Always concentrated"], answer: 1, explanation: "At 25°C, pH 7 is neutral for an aqueous solution." },
    { question: "Which bond involves sharing electron pairs?", options: ["Ionic", "Covalent", "Metallic only", "Hydrogen only"], answer: 1, explanation: "Covalent bonds involve shared electron pairs." }
  ],
  Biology: [
    { question: "Which organelle is the main site of aerobic respiration?", options: ["Ribosome", "Mitochondrion", "Golgi apparatus", "Vacuole"], answer: 1, explanation: "Mitochondria are the main site of aerobic respiration in eukaryotic cells." },
    { question: "Which molecule carries hereditary information in most organisms?", options: ["DNA", "Starch", "Cellulose", "Glucose"], answer: 0, explanation: "DNA stores hereditary information in most living organisms." },
    { question: "Which pigment absorbs light for photosynthesis?", options: ["Haemoglobin", "Chlorophyll", "Melanin", "Keratin"], answer: 1, explanation: "Chlorophyll absorbs light energy used in photosynthesis." }
  ],
  Accountancy: [
    { question: "The basic accounting equation is:", options: ["Assets = Liabilities + Capital", "Assets = Revenue − Expense", "Capital = Assets + Liabilities", "Profit = Assets + Drawings"], answer: 0, explanation: "The accounting equation is Assets = Capital + Liabilities." },
    { question: "A debit entry is recorded on which side of an account?", options: ["Left", "Right", "Top", "Bottom"], answer: 0, explanation: "Debit entries are recorded on the left side." },
    { question: "Which book records transactions first in chronological order?", options: ["Ledger", "Journal", "Balance sheet", "Trial balance"], answer: 1, explanation: "The journal is the book of original entry." }
  ],
  Economics: [
    { question: "Opportunity cost means:", options: ["The next best alternative forgone", "Total money in a bank", "Only the market price", "A fixed tax"], answer: 0, explanation: "Opportunity cost is the value of the next best alternative given up." },
    { question: "What does GDP measure?", options: ["Total final goods and services produced within a country", "Only exports", "Only government spending", "Population growth"], answer: 0, explanation: "GDP measures the market value of final goods and services produced within a country during a period." },
    { question: "A demand curve usually slopes:", options: ["Upward", "Downward", "Vertically always", "Horizontally always"], answer: 1, explanation: "Other things equal, quantity demanded generally falls as price rises." }
  ],
  "Business Studies": [
    { question: "Planning is primarily concerned with:", options: ["Deciding in advance what to do", "Recording only past events", "Hiring only", "Auditing accounts"], answer: 0, explanation: "Planning sets objectives and decides courses of action in advance." },
    { question: "Which is a function of management?", options: ["Organising", "Photosynthesis", "Respiration", "Evaporation"], answer: 0, explanation: "Organising is one of the core functions of management." },
    { question: "Marketing focuses on:", options: ["Creating and delivering customer value", "Only storing goods", "Only preparing tax returns", "Only recruiting staff"], answer: 0, explanation: "Marketing identifies and satisfies customer needs by creating and delivering value." }
  ]
};


const questionTopic = (question: ExamQuestion): string => {
  const text = question.question.toLowerCase();
  if (question.subject === "Mathematics") {
    if (/fraction/.test(text) || text.includes("/")) return "Fractions";
    if (/perimeter|area|square|rectangle|triangle|quadrant|angle|hypotenuse/.test(text)) return "Geometry and Measurement";
    if (/percent/.test(text)) return "Percentages";
    if (/prime|factor/.test(text)) return "Number Theory";
    if (/probability|statistics/.test(text)) return "Probability and Statistics";
    if (/sequence|common difference/.test(text)) return "Sequences and Series";
    if (/tan |sin |cos |trigonometric/.test(text)) return "Trigonometry";
    if (/derivative|integral|limit/.test(text)) return "Calculus";
    if (/determinant|matrix/.test(text)) return "Matrices";
    if (/log/.test(text)) return "Logarithms";
    if (/vector|dot product/.test(text)) return "Vectors";
    if (/equation|zeroes|polynomial|solve/.test(text)) return "Algebra";
    if (/speed|distance|travels/.test(text)) return "Ratio, Rate and Motion";
    return "Core Mathematics";
  }
  if (question.subject === "Science") {
    if (/plant|food chain|photosynthesis|respiration|blood|cell|tissue|hereditary|genes|dna|organelle/.test(text)) return "Living World and Life Processes";
    if (/water|boil|evaporat|states of matter|matter|atom|molecule|bond/.test(text)) return "Matter, Materials and Water";
    if (/force|gravity|motion|newton|work and energy/.test(text)) return "Motion, Force and Energy";
    if (/electric|ohm|current|potential difference|conductor/.test(text)) return "Electricity and Magnetism";
    if (/mirror|light|optics/.test(text)) return "Light and Optics";
    if (/ph |acid|base|chemical/.test(text)) return "Chemical Substances and Reactions";
    return "Core Science";
  }
  if (question.subject === "English") {
    if (/noun|adjective|adverb|conjunction|tense|verb|subject–verb|subject-verb|clause|passive|reported speech|grammatically/.test(text)) return "Grammar and Sentence Structure";
    if (/punctuation|spelled|spelling|capital letter/.test(text)) return "Punctuation and Spelling";
    if (/meaning|antonym|synonym|reluctant|concise/.test(text)) return "Vocabulary";
    if (/metaphor|comparison|consonant sounds|irony|parallel structure/.test(text)) return "Literary Devices and Style";
    if (/essay|thesis|writing/.test(text)) return "Writing Skills";
    return "Reading and Comprehension";
  }
  if (question.subject === "Social Studies") {
    if (/constitution|fundamental rights|democracy|representatives|parliament|federalism|power sharing/.test(text)) return "Civics and Constitution";
    if (/ocean|map|latitude|earth|soil|sector|renewable|resource|rotation/.test(text)) return "Geography and Resources";
    if (/french revolution|harappan|historical|history/.test(text)) return "History and Civilisation";
    if (/gdp|monetary policy|taxes|spending|economic|development/.test(text)) return "Economics and Development";
    return "Social Studies Foundations";
  }
  if (question.subject === "Computer") {
    if (/keyboard|monitor|mouse|printer|scanner|cpu|memory|operating system/.test(text)) return "Computer Hardware and Systems";
    if (/binary|decimal|hexadecimal|data structure|fifo|sql|database/.test(text)) return "Data and Computing";
    if (/html|url|browser|protocol|web page|internet/.test(text)) return "Internet and Web Technology";
    if (/fraudulent|password|phishing|cyber/.test(text)) return "Cyber Safety";
    if (/programming|python|loop|instructions/.test(text)) return "Programming and Logic";
    return "Computer Fundamentals";
  }
  if (question.subject === "Physics") {
    if (/force|newton|acceleration|motion|gravity/.test(text)) return "Mechanics and Motion";
    if (/current|electric|ohm|voltage/.test(text)) return "Electricity and Circuits";
    if (/light|mirror|optics/.test(text)) return "Light and Optics";
    if (/heat|thermodynamic|temperature/.test(text)) return "Thermodynamics";
    return "Physics Foundations";
  }
  if (question.subject === "Chemistry") {
    if (/atomic number|proton|nucleus/.test(text)) return "Atomic Structure";
    if (/covalent|electron pair|bond/.test(text)) return "Chemical Bonding";
    if (/ph|acid|base/.test(text)) return "Acids, Bases and Equilibrium";
    return "Chemistry Foundations";
  }
  if (question.subject === "Biology") {
    if (/mitochond|organelle|cell/.test(text)) return "Cell Biology";
    if (/dna|hereditary|gene/.test(text)) return "Genetics and Evolution";
    if (/chlorophyll|photosynthesis|plant/.test(text)) return "Plant Physiology";
    return "Biology Foundations";
  }
  if (question.subject === "Accountancy") return /journal|debit|accounting equation/.test(text) ? "Accounting Principles and Entries" : "Financial Accounting";
  if (question.subject === "Business Studies") return /marketing/.test(text) ? "Marketing Management" : "Principles of Management";
  if (question.subject === "Economics") return /gdp|national income/.test(text) ? "National Income and Macroeconomics" : "Microeconomics";
  if (question.subject === "History") return "Historical Sources and Chronology";
  if (question.subject === "Geography") return "Earth and Physical Geography";
  if (question.subject === "Political Science") return "Constitution and Democracy";
  if (question.subject === "Hindi") return "Hindi Grammar and Vocabulary";
  return question.subject + " Core Concepts";
};

function selectedChapterTopic(subject: ExamSubject, chapter: string): string | null {
  const value = chapter.toLowerCase();
  if (subject === "Mathematics") {
    if (/fraction/.test(value)) return "Fractions";
    if (/perimeter|area|lines and angles|triangles|quadrilaterals|circles|geometry|constructions|symmetry/.test(value)) return "Geometry and Measurement";
    if (/percent/.test(value)) return "Percentages";
    if (/prime|number systems|number theory/.test(value)) return "Number Theory";
    if (/probability|statistics|data handling/.test(value)) return "Probability and Statistics";
    if (/sequence|series/.test(value)) return "Sequences and Series";
    if (/trigonometric|trigonometry/.test(value)) return "Trigonometry";
    if (/derivative|integral|limit|calculus/.test(value)) return "Calculus";
    if (/matrix|matrices/.test(value)) return "Matrices";
    if (/logarithm/.test(value)) return "Logarithms";
    if (/vector/.test(value)) return "Vectors";
    if (/algebra|polynomial|equation/.test(value)) return "Algebra";
    if (/speed|rate|motion/.test(value)) return "Ratio, Rate and Motion";
  }
  if (subject === "Science") {
    if (/plant|living|diversity|cell|tissue|life process|respiration|photosynthesis|reproduction|heredity|biology|organism/.test(value)) return "Living World and Life Processes";
    if (/matter|water|atom|molecule|chemical|material|acid|base|bond|states of/.test(value)) return "Matter, Materials and Water";
    if (/motion|force|gravity|work|energy|measurement/.test(value)) return "Motion, Force and Energy";
    if (/electric|magnet|current/.test(value)) return "Electricity and Magnetism";
    if (/light|mirror|optics/.test(value)) return "Light and Optics";
  }
  if (subject === "English") {
    if (/grammar|sentence|tense|verb|noun|parts of speech/.test(value)) return "Grammar and Sentence Structure";
    if (/punctuation|spelling|sounds|letters/.test(value)) return "Punctuation and Spelling";
    if (/vocabulary|words/.test(value)) return "Vocabulary";
    if (/poetry|literature|prose|literary/.test(value)) return "Literary Devices and Style";
    if (/writing|composition/.test(value)) return "Writing Skills";
    if (/reading|comprehension|story|stories/.test(value)) return "Reading and Comprehension";
  }
  if (subject === "Social Studies") {
    if (/constitution|civics|democracy|federalism|rights|power sharing|government/.test(value)) return "Civics and Constitution";
    if (/geography|ocean|map|latitude|earth|resources|climate|soil|landform/.test(value)) return "Geography and Resources";
    if (/history|revolution|civilisation|civilization|empire|colonial/.test(value)) return "History and Civilisation";
    if (/economics|development|income|money|banking|sector|budget/.test(value)) return "Economics and Development";
  }
  if (subject === "Physics") {
    if (/motion|force|laws of motion|gravitation|work|energy|units and measurements/.test(value)) return "Mechanics and Motion";
    if (/electric|current/.test(value)) return "Electricity and Circuits";
    if (/light|optics/.test(value)) return "Light and Optics";
    if (/thermodynamic|heat/.test(value)) return "Thermodynamics";
  }
  if (subject === "Chemistry") {
    if (/atom|atomic/.test(value)) return "Atomic Structure";
    if (/bond/.test(value)) return "Chemical Bonding";
    if (/acid|base|equilibrium/.test(value)) return "Acids, Bases and Equilibrium";
  }
  if (subject === "Biology") {
    if (/cell|biomolecule/.test(value)) return "Cell Biology";
    if (/genetic|evolution|dna/.test(value)) return "Genetics and Evolution";
    if (/plant|photosynthesis/.test(value)) return "Plant Physiology";
  }
  if (subject === "Accountancy") return "Accounting Principles and Entries";
  if (subject === "Business Studies") return /marketing/.test(value) ? "Marketing Management" : "Principles of Management";
  if (subject === "Economics") return /national income|macro/.test(value) ? "National Income and Macroeconomics" : "Microeconomics";
  if (subject === "History") return "Historical Sources and Chronology";
  if (subject === "Geography") return "Earth and Physical Geography";
  if (subject === "Political Science") return "Constitution and Democracy";
  if (subject === "Hindi") return "Hindi Grammar and Vocabulary";
  if (subject === "Computer") {
    if (/hardware|system|keyboard|mouse|cpu/.test(value)) return "Computer Hardware and Systems";
    if (/data|database|binary|number system|spreadsheet/.test(value)) return "Data and Computing";
    if (/internet|web|html|network/.test(value)) return "Internet and Web Technology";
    if (/safety|security|cyber/.test(value)) return "Cyber Safety";
    if (/program|coding|python|algorithm/.test(value)) return "Programming and Logic";
  }
  return null;
}

export function getPracticeChapters(classNumber: number, subject: ExamSelection): string[] {
  if (subject === "Mixed mock" || classNumber <= 5) return [];
  if (seniorConcepts[subject]) {
    const band: GradeBand = classNumber <= 8 ? "6-8" : classNumber <= 10 ? "9-10" : "11-12";
    return [...new Set(seniorConcepts[subject]!.map((item, index) => questionTopic({ id: "topic-" + index, band, subject, difficulty: "medium", question: item.question, options: item.options, answer: item.answer, explanation: item.explanation, improve: "" })))];
  }
  const band: GradeBand = classNumber <= 8 ? "6-8" : classNumber <= 10 ? "9-10" : "11-12";
  const pool = getQuestionsForExam(band, subject, 0, "All levels");
  return [...new Set(pool.map(questionTopic))];
}

export function getClassQuestions(classNumber: number, subject: ExamSelection, seed = 0, difficulty: ExamDifficultySelection = "All levels", chapter = "All chapters"): ExamQuestion[] {
  if (subject === "Mixed mock") return getQuestionsForExam(classNumber <= 8 ? "6-8" : classNumber <= 10 ? "9-10" : "11-12", subject, seed, difficulty);
  if (classNumber <= 5) return primaryQuestions(classNumber, subject, chapter, seed);
  if (seniorConcepts[subject]) {
    const rows = seniorConcepts[subject]!;
    const band: GradeBand = classNumber <= 8 ? "6-8" : classNumber <= 10 ? "9-10" : "11-12";
    const mapped = rows.map((item, index) => {
      const question = { id: "senior-" + classNumber + "-" + subject + "-" + index, band, subject, difficulty: (index === 0 ? "easy" : index === 1 ? "medium" : "hard") as ExamDifficulty, question: item.question, options: item.options, answer: item.answer, explanation: item.explanation, improve: "Revise the matching textbook chapter and solve a worked example.", classNumber };
      return { ...question, chapter: questionTopic(question) };
    });
    const topic = selectedChapterTopic(subject, chapter);
    const matching = chapter === "All chapters" ? mapped : mapped.filter((question) => question.chapter === chapter || (topic !== null && question.chapter === topic));
    if (difficulty === "Foundation") return matching.filter((question) => question.difficulty === "easy");
    if (difficulty === "Challenge") return matching.filter((question) => question.difficulty !== "easy");
    return matching;
  }
  const band: GradeBand = classNumber <= 8 ? "6-8" : classNumber <= 10 ? "9-10" : "11-12";
  const pool = getQuestionsForExam(band, subject, seed, difficulty).map((question) => ({ ...question, chapter: questionTopic(question), classNumber }));
  if (chapter === "All chapters") return pool;
  const topic = selectedChapterTopic(subject, chapter);
  return pool.filter((question) => question.chapter === chapter || (topic !== null && question.chapter === topic));
}
