
import {
  createQuestion,
  QUESTION_TYPES,
  SUBJECTS,
  DIFFICULTY_LEVELS
} from "../question-schema.js";

// Test 5 – Alcadiene
// 40 întrebări – 60 minute
// 12 complement simplu + 28 complement grupat

export const CHEMISTRY_TEST_5_INFO = {
  title: "Testul 5 – Alcadiene",
  duration: 60,
  totalQuestions: 40,
  instructions: [
    "Testul conține 40 de întrebări.",
    "Întrebările 1–12: complement simplu.",
    "Întrebările 13–40: complement grupat.",
    "Fiecare răspuns corect valorează 1 punct."
  ],
  constants: [
    "A(H) = 1; A(C) = 12; A(N) = 14; A(O) = 16;",
    "A(S) = 32; A(Cl) = 35,5; A(Br) = 80; A(He) = 4.",
    "Volumul molar: 22,4 L/mol (c.n.).",
    "Aerul conține 20% O₂ (procente de volum)."
  ]
};


const GROUPED_OPTIONS = {
  A: "1, 2 și 3",
  B: "1 și 3",
  C: "2 și 4",
  D: "Numai 4",
  E: "Toate corecte sau toate false"
};

function question(number, text, answer, options = GROUPED_OPTIONS) {
  return createQuestion({
    id: `chem-alcadiene-test5-q${String(number).padStart(3, "0")}`,
    subject: SUBJECTS.CHEMISTRY,
    chapter: "alcadiene",
    topic: "test-5",
    type: QUESTION_TYPES.SINGLE,
    text: text,
    options: { ...options },
    correctAnswers: [answer],
    difficulty: DIFFICULTY_LEVELS.HARD,
    explanation: ""
  });
}

export const CHEMISTRY_TEST_5_QUESTIONS = [

  // COMPLEMENT SIMPLU – ÎNTREBĂRILE 1–12

  question(1,
    "Câte alcadiene aciclice cu formula moleculară C₅H₈ există, dacă se numără și izomerii geometrici, dar se neglijează enantiomerii alenelor?",
    "C",
    {
      A: "5",
      B: "6",
      C: "7",
      D: "8",
      E: "9"
    }
  ),

  question(2,
    "Se dau alcadienele: 1,3-pentadienă, 2,4-hexadienă, 1,3-hexadienă și 2,4-heptadienă. Numărul total de stereoizomeri geometrici (cis/trans, inclusiv E,Z) ai acestora este:",
    "D",
    {
      A: "8",
      B: "9",
      C: "10",
      D: "11",
      E: "12"
    }
  ),

  question(3,
    "O alcadienă A are raportul masic C : H = 36 : 5. Câți izomeri aciclici ai lui A sunt alcadiene conjugate cu catenă ramificată (fără stereoizomeri)?",
    "B",
    {
      A: "4",
      B: "5",
      C: "6",
      D: "7",
      E: "8"
    }
  ),

  question(4,
    "540 g de 1,3-butadienă reacționează integral, mol la mol, cu o soluție de brom de concentrație 4% în CCl₄, adiția având loc 90% în pozițiile 1,4 și 10% în pozițiile 3,4. Masa soluției de brom folosite și masa de 1,4-dibromo-2-butenă formată sunt:",
    "A",
    {
      A: "40 kg; 1926 g",
      B: "20 kg; 1926 g",
      C: "40 kg; 214 g",
      D: "80 kg; 1926 g",
      E: "40 kg; 192,6 g"
    }
  ),

  question(5,
    "810 g de 1,3-butadienă se tratează cu exces de brom (adiție la ambele duble legături), randamentul fiind 80%. Masa de 1,2,3,4-tetrabromobutan obținută este:",
    "E",
    {
      A: "2244 g",
      B: "3740 g",
      C: "4114 g",
      D: "5610 g",
      E: "4488 g"
    }
  ),

  question(6,
    "Se ard în aer 20 L (c.n.) de amestec echimolar de 1,3-butadienă și izopren. Volumul de aer (20% O₂, procente de volum), măsurat în aceleași condiții, necesar arderii complete este:",
    "D",
    {
      A: "125 L",
      B: "250 L",
      C: "500 L",
      D: "625 L",
      E: "750 L"
    }
  ),

  question(7,
    "Un cauciuc butadien-acrilonitrilic (Buna N) conține 2,8 g azot la 32,2 g de copolimer. Raportul molar butadienă : acrilonitril în copolimer este:",
    "C",
    {
      A: "1 : 1",
      B: "3 : 2",
      C: "2 : 1",
      D: "3 : 1",
      E: "4 : 1"
    }
  ),

  question(8,
    "Un cauciuc butadien-stirenic (Buna S) are raportul molar butadienă : stiren = 3 : 1 (polimerizare exclusiv 1,4). 1330 g din acest cauciuc decolorează o soluție de brom 4% în CCl₄. Masa soluției de brom necesară este:",
    "E",
    {
      A: "12 kg",
      B: "30 kg",
      C: "40 kg",
      D: "120 kg",
      E: "60 kg"
    }
  ),

  question(9,
    "Se vulcanizează 6800 g de poliizopren cu 128 g de sulf, formându-se exclusiv punți C–S–S–C (fiecare punte consumă 2 atomi de sulf). Numărul de moli de punți și numărul de unități izoprenice care revin unei punți sunt:",
    "B",
    {
      A: "4 mol; 25",
      B: "2 mol; 50",
      C: "2 mol; 25",
      D: "1 mol; 100",
      E: "4 mol; 50"
    }
  ),

  question(10,
    "Care dintre următoarele afirmații despre cauciuc este FALSĂ?",
    "A",
    {
      A: "Ebonita, obținută prin vulcanizare cu 25–40% sulf, este un material elastic, folosit la fabricarea anvelopelor.",
      B: "Cauciucul natural brut este solubil în benzen, benzină și sulfură de carbon, iar soluția în benzină (prenandez) se folosește ca adeziv.",
      C: "Cauciucul natural poate suferi alungiri de 700–800%, iar elasticitatea sa se păstrează între 0 și 30 °C.",
      D: "Cauciucul vulcanizat are limitele de elasticitate între –70 și +140 °C și nu este solubil în hidrocarburi.",
      E: "Guta-percha, forma trans a poliizoprenului, este sfărâmoasă și lipsită de elasticitate."
    }
  ),

  question(11,
    "Se polimerizează 200 kg de izopren, din care 15% rămân nepolimerizate. Cauciucul obținut are masa molară 170000 g/mol. Masa de cauciuc, gradul de polimerizare și numărul de moli de macromolecule sunt:",
    "D",
    {
      A: "200 kg; 2500; 1 mol",
      B: "170 kg; 2000; 1 mol",
      C: "170 kg; 2500; 100 mol",
      D: "170 kg; 2500; 1 mol",
      E: "170 kg; 2500; 1000 mol"
    }
  ),

  question(12,
    "Câte legături σ din molecula izoprenului (2-metil-1,3-butadienă) implică cel puțin un atom de carbon hibridizat sp²?",
    "B",
    {
      A: "8",
      B: "9",
      C: "10",
      D: "11",
      E: "12"
    }
  ),

  // COMPLEMENT GRUPAT – ÎNTREBĂRILE 13–40
  // A = 1, 2, 3
  // B = 1, 3
  // C = 2, 4
  // D = numai 4
  // E = toate corecte sau toate false

  question(13,
    "Despre molecula propadienei (alenă) sunt corecte afirmațiile:\n1. Atomul de carbon central este hibridizat sp, iar cei doi atomi de carbon terminali sunt hibridizați sp².\n2. Cele două legături π sunt situate în planuri perpendiculare.\n3. Planurile celor două grupări =CH₂ sunt perpendiculare unul pe altul.\n4. Toți atomii moleculei sunt situați în același plan.",
    "A"
  ),

  question(14,
    "Despre 1,3-butadienă sunt corecte afirmațiile:\n1. Conține 9 legături σ și 2 legături π.\n2. Conține atât atomi de carbon hibridizați sp², cât și atomi hibridizați sp³.\n3. Este izomer de funcțiune cu 1-butina și cu 2-butina.\n4. Prezintă izomerie geometrică (cis–trans).",
    "B"
  ),

  question(15,
    "Sunt corecte afirmațiile:\n1. 1,2-butadiena este o alcadienă cu duble legături conjugate.\n2. 1,4-pentadiena este o alcadienă cu duble legături izolate.\n3. Izoprenul se numește 3-metil-1,3-butadienă.\n4. 2,6-octadiena este o alcadienă cu duble legături izolate.",
    "C"
  ),

  question(16,
    "Sunt corecte afirmațiile:\n1. Alcadienele au aceeași formulă generală cu alchenele, CₙH₂ₙ.\n2. Alcadienele sunt izomeri de funcțiune cu alchenele cu același număr de atomi de carbon.\n3. 1,3-pentadiena și 1,4-pentadiena sunt izomeri de catenă.\n4. 2,4-heptadiena prezintă patru stereoizomeri geometrici.",
    "D"
  ),

  question(17,
    "Despre adiția halogenilor la 1,3-butadienă sunt corecte afirmațiile:\n1. Adiția bromului în pozițiile 1,4 conduce la 1,4-dibromo-2-butenă, produsul majoritar (90%).\n2. Adiția bromului în pozițiile 3,4 conduce la 3,4-dibromo-1-butenă.\n3. Cu exces de brom se formează 1,2,3,4-tetrabromobutan.\n4. Adiția clorului decurge în mod asemănător cu adiția bromului.",
    "E"
  ),

  question(18,
    "Despre polimerizarea alcadienelor sunt corecte afirmațiile:\n1. Polimerizarea 1,3-butadienei are loc preponderent prin adiții 1,4.\n2. Gradul de polimerizare reprezintă masa moleculară a polimerului.\n3. Fiecare unitate structurală a poliizoprenului conține o dublă legătură, care determină două variante structurale (cis și trans).\n4. Polimerizarea prin adiție 1,2 are mare importanță industrială.",
    "B"
  ),

  question(19,
    "Despre vulcanizarea cauciucului sunt corecte afirmațiile:\n1. Constă în încălzirea cauciucului cu 25–40% sulf.\n2. În timpul ei se formează punți C–S–S–C între macromoleculele de poliizopren.\n3. Cauciucul vulcanizat se dizolvă ușor în benzen și benzină.\n4. Cu cantități mari de sulf se obține ebonita, un material dur, folosit ca izolator electric.",
    "C"
  ),

  question(20,
    "Despre cauciucul natural sunt corecte afirmațiile:\n1. Este forma trans a poliizoprenului.\n2. Guta-percha este forma cis a poliizoprenului și se extrage din Hevea brasiliensis.\n3. Cauciucul natural brut este solubil în apă, alcool și acetonă.\n4. Elasticitatea cauciucului natural brut se păstrează între –70 și +140 °C.",
    "E"
  ),

  question(21,
    "Despre cauciucul sintetic sunt corecte afirmațiile:\n1. Cauciucul butadien-stirenic (Buna S) este cel mai potrivit pentru fabricarea de anvelope.\n2. Cauciucul butadien-acrilonitrilic (Buna N) este insolubil în alcani.\n3. Neoprenul vulcanizat are proprietăți mecanice foarte bune și rezistă la oxidare mai bine decât cauciucul natural.\n4. Cauciucul butadienic (Buna) are proprietăți foarte apropiate de ale cauciucului natural.",
    "A"
  ),

  question(22,
    "Despre reacțiile de copolimerizare sunt corecte afirmațiile:\n1. Sunt reacții de polimerizare concomitentă a doi monomeri diferiți.\n2. În ecuația nxA + nyB → [(A)ₓ(B)ᵧ]ₙ raportul x/y reprezintă gradul de polimerizare.\n3. Cauciucul butadien-acrilonitrilic conține azot.\n4. Prin copolimerizarea butadienei cu stirenul se obține Buna N.",
    "B"
  ),

  question(23,
    "Se hidrogenează și se ard probe de 270 g de 1,3-butadienă. Sunt corecte afirmațiile:\n1. Hidrogenarea totală a probei consumă 112 L H₂ (c.n.).\n2. Adiția a 1 mol H₂ la fiecare mol de butadienă consumă 112 L H₂ (c.n.).\n3. Hidrogenarea totală conduce la izobutan.\n4. Arderea completă a probei consumă 616 L O₂ (c.n.).",
    "C"
  ),

  question(24,
    "Despre obținerea butadienei prin metoda Lebedev (2CH₃–CH₂–OH → CH₂=CH–CH=CH₂ + 2H₂O + H₂) sunt corecte afirmațiile:\n1. Metoda pornește de la etenă și folosește ZnO la 400 °C.\n2. Din 4 mol de etanol se obțin 4 mol de butadienă.\n3. Pe lângă butadienă se formează 2 mol H₂ și 1 mol H₂O la fiecare mol de butadienă.\n4. Din 1 m³ de soluție de etanol 92% (ρ = 0,8 g/mL), cu randament 75%, se obțin 324 kg butadienă.",
    "D"
  ),

  question(25,
    "O alcadienă A are raportul masic C : H = 7 : 1. Sunt corecte afirmațiile:\n1. Masa molară a lui A este 96 g/mol.\n2. Arderea unui mol de A consumă 10 mol O₂.\n3. A are formula generală CₙH₂ₙ₋₂ și 2 echivalenți de nesaturare.\n4. Arderea a 96 g de A formează 126 g H₂O.",
    "A"
  ),

  question(26,
    "Despre 2-cloro-1,3-butadienă (cloropren) sunt corecte afirmațiile:\n1. Masa sa molară este 90,5 g/mol.\n2. 354 g de cloropren conțin 142 g de clor.\n3. Un policloropren cu masa molară 132750 g/mol are gradul de polimerizare 1000.\n4. Prin polimerizare 1,4 se formează unități structurale –CH₂–C(Cl)=CH–CH₂–.",
    "C"
  ),

  question(27,
    "Un cauciuc butadien-acrilonitrilic are raportul molar butadienă : acrilonitril = 2 : 1. Sunt corecte afirmațiile:\n1. Unitatea de repetare (2 butadienă + 1 acrilonitril) are masa 161 g/mol.\n2. Procentul masic de azot din copolimer este 14%.\n3. 3220 g de copolimer conțin 40 mol de unități butadienice.\n4. Copolimerul este solubil în alcani.",
    "B"
  ),

  question(28,
    "Despre cauciucul butadien-stirenic (Buna S) sunt corecte afirmațiile:\n1. Se obține prin copolimerizarea 1,3-butadienei cu stirenul.\n2. Stirenul (vinil-benzenul) are formula C₈H₈ și masa molară 104 g/mol.\n3. Nucleul aromatic al stirenului din copolimer nu adiționează brom în CCl₄.\n4. Fiecare unitate butadienică din copolimer (polimerizare 1,4) păstrează o dublă legătură.",
    "E"
  ),

  question(29,
    "O ebonită conține 32% sulf (procente masice). Sunt corecte afirmațiile:\n1. La fiecare unitate izoprenică revine câte un atom de sulf.\n2. Într-un kilogram de ebonită se află 10 mol de atomi de sulf.\n3. Același kilogram conține 680 g de cauciuc, adică 10 mol de unități izoprenice.\n4. Ebonita este elastică și se folosește la fabricarea anvelopelor.",
    "A"
  ),

  question(30,
    "Despre izopren (2-metil-1,3-butadienă) sunt corecte afirmațiile:\n1. Densitatea sa relativă față de heliu (A = 4) este 17.\n2. Hidrogenarea totală a 3,4 kg de izopren consumă 4,48 m³ H₂ (c.n.).\n3. Adiția Br₂ în pozițiile 1,4 conduce la 1,4-dibromo-2-metil-2-butenă.\n4. Are catenă liniară.",
    "B"
  ),

  question(31,
    "Despre cauciucul natural sunt corecte afirmațiile:\n1. Cauciucul natural este o soluție apoasă omogenă de poliizopren, numită latex.\n2. Hevea brasiliensis este cultivată în special în Africa Centrală.\n3. Soluția de cauciuc natural în apă se folosește ca adeziv.\n4. Soluția de cauciuc natural în benzină se folosește ca adeziv, sub numele de prenandez.",
    "D"
  ),

  question(32,
    "Despre cauciucul natural brut sunt corecte afirmațiile:\n1. Poate suferi alungiri de 700–800% și revine la dimensiunile inițiale când forța încetează.\n2. Peste 30 °C devine moale și lipicios, iar sub 0 °C cristalizează și devine casant.\n3. Sub acțiunea oxigenului «îmbătrânește», devenind sfărâmicios și inutilizabil.\n4. Se extrage din coaja plantei Palaquium.",
    "A"
  ),

  question(33,
    "Pentru deosebirea unor hidrocarburi sunt corecte afirmațiile:\n1. 1,3-butadiena nu decolorează soluția de brom în CCl₄.\n2. 1,3-butadiena decolorează soluția slab bazică de KMnO₄.\n3. 1,3-butadiena formează precipitat cu reactivul Tollens.\n4. 1-butina poate fi deosebită de 1,3-butadienă cu ajutorul reactivului Tollens.",
    "C"
  ),

  question(34,
    "Sunt corecte afirmațiile:\n1. Izoprenul este o alcadienă cu duble legături cumulate.\n2. Alcadienele cumulate au cele două duble legături separate printr-o legătură simplă.\n3. Alcadienele sunt izomeri de funcțiune cu alchenele.\n4. Seria omoloagă a alcadienelor începe cu propadiena (n = 3).",
    "D"
  ),

  question(35,
    "Sunt corecte afirmațiile:\n1. Cauciucul Buna, (C₄H₆)ₙ, cu n = 1200 are masa molară 67200 g/mol.\n2. Compoziția procentuală a cauciucului Buna este 85,7% C și 14,3% H.\n3. Un poliizopren cu masa molară 170000 g/mol are gradul de polimerizare 2000.\n4. Polimerizarea 1,3-butadienei decurge preponderent prin adiții 1,2.",
    "E"
  ),

  question(36,
    "Un amestec de 110 g conține 1 mol de 1,3-butadienă și 1 mol de 1-butenă. Sunt corecte afirmațiile:\n1. Amestecul decolorează cel mult 320 g de brom.\n2. Hidrogenarea totală a amestecului consumă 44,8 L H₂ (c.n.).\n3. Arderea completă a amestecului consumă 12 mol O₂.\n4. Hidrogenarea totală a amestecului conduce la 2 mol de n-butan.",
    "D"
  ),

  question(37,
    "Prima fabricare industrială a cauciucului sintetic s-a făcut prin polimerizarea 2,3-dimetil-1,3-butadienei. Pentru 8,2 t de monomer, cu randament 60%, sunt corecte afirmațiile:\n1. Monomerul are formula C₆H₁₀ și masa molară 82 g/mol.\n2. Unitatea structurală a polimerului este –CH₂–C(CH₃)=C(CH₃)–CH₂–.\n3. Se obțin 4,92 t de polimer.\n4. Polimerul conține o dublă legătură la fiecare două unități structurale.",
    "A"
  ),

  question(38,
    "Se consideră izomerii aciclici cu formula C₄H₆ (alchine și alcadiene). Sunt corecte afirmațiile:\n1. Există 3 astfel de izomeri.\n2. Doar unul dintre ei formează precipitat cu reactivul Tollens.\n3. Doar doi dintre ei decolorează soluția de brom.\n4. Prin hidrogenare totală toți conduc la același alcan.",
    "C"
  ),

  question(39,
    "Sunt corecte afirmațiile:\n1. Industria de anvelope este cel mai mare consumator de cauciuc sintetic.\n2. Cauciucul natural se găsește în latex sub formă de soluție apoasă omogenă.\n3. Primul cauciuc sintetic s-a fabricat industrial în Germania, în timpul primului război mondial, din 2,3-dimetil-1,3-butadienă.\n4. Cauciucul Buna a fost obținut industrial pentru prima dată în 1932 de întreprinderea F. Bayer.",
    "B"
  ),

  question(40,
    "Din 500 L de soluție de etanol 92% (ρ = 0,8 g/mL) se obține butadienă prin metoda Lebedev, cu randament 75%. Sunt corecte afirmațiile:\n1. Teoretic se pot obține 4 kmol de butadienă.\n2. Practic se obțin 162 kg de butadienă.\n3. Simultan se formează 108 kg de apă.\n4. Polimerizând 50% din butadiena obținută rezultă 81 kg de polibutadienă.",
    "E"
  )

];
