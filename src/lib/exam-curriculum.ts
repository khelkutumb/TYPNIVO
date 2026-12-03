export type SchoolSubject = "Mathematics" | "Science" | "English" | "Social Studies" | "Computer" | "EVS" | "Hindi" | "Physics" | "Chemistry" | "Biology" | "Accountancy" | "Business Studies" | "Economics" | "Political Science" | "History" | "Geography";
export const classSubjects: Record<number, SchoolSubject[]> = {
  1:["Mathematics","English","EVS","Hindi"], 2:["Mathematics","English","EVS","Hindi"],
  3:["Mathematics","English","EVS","Hindi","Computer"], 4:["Mathematics","English","EVS","Hindi","Computer"],
  5:["Mathematics","English","EVS","Hindi","Computer"],
  6:["Mathematics","Science","English","Social Studies","Computer","Hindi"],
  7:["Mathematics","Science","English","Social Studies","Computer","Hindi"],
  8:["Mathematics","Science","English","Social Studies","Computer","Hindi"],
  9:["Mathematics","Science","English","Social Studies","Computer","Hindi"],
  10:["Mathematics","Science","English","Social Studies","Computer","Hindi"],
  11:["Mathematics","Physics","Chemistry","Biology","English","Accountancy","Business Studies","Economics","History","Geography","Political Science","Computer"],
  12:["Mathematics","Physics","Chemistry","Biology","English","Accountancy","Business Studies","Economics","History","Geography","Political Science","Computer"]
};
const primary: Record<string,string[]> = {
  Mathematics:["Numbers and Counting","Addition and Subtraction","Shapes Around Us","Patterns","Measurement and Time","Data Handling"],
  English:["Stories and Reading","Sounds and Letters","Words and Sentences","Naming Words","Action Words","Writing and Punctuation"],
  EVS:["Myself and My Family","Food and Health","Plants Around Us","Animals Around Us","Water and Weather","Our Neighbourhood"],
  Hindi:["वर्ण और मात्राएँ","शब्द और वाक्य","पठन अभ्यास","कविता और कहानी","व्याकरण","लेखन अभ्यास"],
  Computer:["Parts of a Computer","Using a Keyboard and Mouse","Paint and Drawing","Digital Safety"]
};
const middle: Record<string,string[]> = {
  Mathematics:["Patterns in Mathematics","Lines and Angles","Number Play","Data Handling and Presentation","Prime Time","Perimeter and Area","Fractions","The Other Side of Zero","Playing with Constructions","Symmetry"],
  Science:["The Wonderful World of Science","Diversity in the Living World","Mindful Eating","Exploring Magnets","Measurement of Length and Motion","Materials Around Us","Temperature and Heat","A Journey through States of Water","Methods of Separation","Living Creatures"],
  English:["Reading Comprehension","Grammar and Usage","Vocabulary","Writing Skills","Literature and Poetry"],
  "Social Studies":["Locating Places on the Earth","Oceans and Continents","Landforms and Life","Timeline and Sources of History","India: That Is Bharat","The Beginnings of Indian Civilisation","Our Country India","Understanding Diversity"],
  Computer:["Computer Fundamentals","Operating Systems","Word Processing","Internet and Cyber Safety","Algorithms and Coding"],
  Hindi:["अपठित गद्यांश","व्याकरण","पाठ और कविता","लेखन कौशल"]
};
const secondary: Record<string,string[]> = {
  Mathematics:["Number Systems","Polynomials","Coordinate Geometry","Linear Equations in Two Variables","Introduction to Euclid’s Geometry","Lines and Angles","Triangles","Quadrilaterals","Circles","Statistics"],
  Science:["Matter in Our Surroundings","Is Matter Around Us Pure?","Atoms and Molecules","Structure of the Atom","The Fundamental Unit of Life","Tissues","Motion","Force and Laws of Motion","Gravitation","Work and Energy"],
  English:["Reading Skills","Writing and Grammar","Prose","Poetry","Supplementary Reader"],
  "Social Studies":["The French Revolution","Socialism in Europe and the Russian Revolution","India: Size and Location","Physical Features of India","What Is Democracy? Why Democracy?","Constitutional Design","The Rise of Nationalism in Europe","Resources and Development","Power Sharing","Federalism"],
  Computer:["Digital Documentation","Electronic Spreadsheet","Database Management","Python Programming","Cyber Safety"],
  Hindi:["अपठित बोध","व्याकरण","क्षितिज / स्पर्श","कृतिका / संचयन","रचनात्मक लेखन"]
};
const senior: Record<string,string[]> = {
  Mathematics:["Sets","Relations and Functions","Trigonometric Functions","Complex Numbers","Linear Inequalities","Permutations and Combinations","Binomial Theorem","Sequences and Series","Limits and Derivatives","Integrals","Matrices","Probability"],
  Physics:["Units and Measurements","Motion in a Straight Line","Motion in a Plane","Laws of Motion","Work, Energy and Power","System of Particles and Rotational Motion","Gravitation","Thermodynamics","Electrostatics","Current Electricity","Magnetism","Optics"],
  Chemistry:["Some Basic Concepts of Chemistry","Structure of Atom","Classification of Elements","Chemical Bonding","States of Matter","Thermodynamics","Equilibrium","Redox Reactions","Organic Chemistry","Solutions","Electrochemistry","Chemical Kinetics"],
  Biology:["The Living World","Biological Classification","Plant Kingdom","Animal Kingdom","Morphology of Flowering Plants","Cell: The Unit of Life","Biomolecules","Cell Cycle and Cell Division","Human Physiology","Reproduction","Genetics and Evolution","Ecology"],
  English:["Reading Comprehension","Writing Skills","Hornbill / Flamingo Prose","Poetry","Snapshots / Vistas"],
  Accountancy:["Introduction to Accounting","Theory Base of Accounting","Recording of Transactions","Bank Reconciliation","Depreciation","Bills of Exchange","Financial Statements","Accounting for Partnership","Company Accounts"],
  "Business Studies":["Nature and Purpose of Business","Forms of Business Organisation","Public, Private and Global Enterprises","Business Services","Emerging Modes of Business","Principles of Management","Planning","Organising","Staffing","Marketing Management"],
  Economics:["Introduction to Economics","Consumer Behaviour","Producer Behaviour","Market Forms","National Income","Money and Banking","Government Budget","Balance of Payments","Statistics for Economics"],
  History:["Writing and City Life","An Empire Across Three Continents","Nomadic Empires","The Three Orders","Bricks, Beads and Bones","Kings, Farmers and Towns","Kinship, Caste and Class","Bhakti-Sufi Traditions","Colonialism and the Countryside"],
  Geography:["Geography as a Discipline","The Earth","Landforms","Climate","Water","Natural Vegetation","Human Geography","Resources","Transport and Communication","Human Settlements"],
  "Political Science":["Constitution: Why and How?","Rights in the Indian Constitution","Election and Representation","Legislature","Executive","Judiciary","Political Theory","Freedom","Equality","Social Justice","Federalism","Democracy"],
  Computer:["Computer Systems","Programming and Computational Thinking","Python Fundamentals","Data Structures","Database Concepts","Computer Networks","Cyber Security","Web Applications"]
};
export function getSubjectsForClass(classNumber:number): SchoolSubject[] { return classSubjects[classNumber] ?? classSubjects[10]; }
export function getChaptersForClass(classNumber:number, subject:string): string[] {
  const source = classNumber <= 5 ? primary : classNumber <= 8 ? middle : classNumber <= 10 ? secondary : senior;
  return source[subject] ?? ["Core Concepts","Key Terms and Definitions","Applications and Problem Solving","Revision and Practice"];
}
export function getExamBand(classNumber:number): "6-8" | "9-10" | "11-12" {
  return classNumber <= 8 ? "6-8" : classNumber <= 10 ? "9-10" : "11-12";
}
