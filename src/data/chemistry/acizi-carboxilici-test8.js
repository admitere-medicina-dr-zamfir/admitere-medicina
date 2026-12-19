import {
  createQuestion,
  QUESTION_TYPES,
  SUBJECTS,
  DIFFICULTY_LEVELS
} from "../question-schema.js";

export const CHEMISTRY_TEST_8_INFO = {
  title: "Testul 8 – Acizi carboxilici – Acizi grași – Săpunuri și detergenți – Grăsimi",
  duration: 60,
  totalQuestions: 40,
  instructions: [
    "Testul conține 40 de întrebări.",
    "Întrebările 1–12: complement simplu.",
    "Întrebările 13–40: complement grupat.",
    "Fiecare răspuns corect valorează 1 punct."
  ],
  constants: [
    "A(H) = 1; A(C) = 12; A(O) = 16; A(Na) = 23; A(Al) = 27; A(S) = 32; A(K) = 39; A(Ca) = 40; A(Zn) = 65.",
    "Volumul molar: 22,4 L/mol (c.n.).",
    "R = 0,082 L·atm/(mol·K).",
    "T(K) = t(°C) + 273."
  ]
};

const GROUPED_OPTIONS = {
  A: "1, 2 și 3",
  B: "1 și 3",
  C: "2 și 4",
  D: "Numai 4",
  E: "Toate corecte sau toate false"
};

function q(n, text, options, correct, explanation) {
  return createQuestion({
    id: `chem-acizi-carboxilici-test8-q${String(n).padStart(3, "0")}`,
    subject: SUBJECTS.CHEMISTRY,
    chapter: "acizi-carboxilici",
    topic: "test-8",
    type: QUESTION_TYPES.SINGLE,
    text,
    options,
    correctAnswers: [correct],
    difficulty: DIFFICULTY_LEVELS.HARD,
    explanation
  });
}

export const CHEMISTRY_TEST_8_QUESTIONS = [

  q(1,
    "Un acid monocarboxilic saturat conține 31,37% O. Formula moleculară a acidului și numărul acizilor carboxilici izomeri (de constituție) cu această formulă sunt:",
    {
      A: "C₄H₈O₂; 2",
      B: "C₅H₁₀O₂; 4",
      C: "C₅H₁₀O₂; 3",
      D: "C₆H₁₂O₂; 8",
      E: "C₄H₈O₂; 3"
    },
    "B",
    "CₙH₂ₙO₂: 32/(14n+32) = 0,3137 → M = 102 → n = 5. Există patru acizi: pentanoic, 2-metilbutanoic, 3-metilbutanoic și 2,2-dimetilpropanoic."
  ),

  q(2,
    "Se amestecă 180 g de acid acetic cu 138 g de etanol și se atinge echilibrul de esterificare (Kc = 4). Masa de acetat de etil și masa de etanol rămas la echilibru sunt:",
    {
      A: "132 g; 69 g",
      B: "88 g; 92 g",
      C: "264 g; 0 g",
      D: "176 g; 46 g",
      E: "176 g; 92 g"
    },
    "D",
    "3 mol acid + 3 mol etanol. Kc = x²/(3−x)² = 4 → x = 2 mol ester = 176 g. Etanolul rămas: 1 mol = 46 g."
  ),

  q(3,
    "Într-o soluție de acid acetic 0,5 M (Ka = 1,8·10⁻⁵ mol·L⁻¹), concentrația ionilor hidroniu și gradul de ionizare al acidului sunt (se neglijează ionizarea apei și variația concentrației acidului):",
    {
      A: "3·10⁻³ mol·L⁻¹; 0,6%",
      B: "3·10⁻³ mol·L⁻¹; 6%",
      C: "9·10⁻⁶ mol·L⁻¹; 0,0018%",
      D: "4,24·10⁻³ mol·L⁻¹; 0,85%",
      E: "1,5·10⁻³ mol·L⁻¹; 0,3%"
    },
    "A",
    "[H₃O⁺] = √(Ka·C) = √(9·10⁻⁶) = 3·10⁻³ mol/L. α = 3·10⁻³/0,5 = 0,006 = 0,6%."
  ),

  q(4,
    "Care dintre acizii cu formulele de mai jos este un acid gras nesaturat, conform definiției din manual (catenă liniară, număr par de atomi de C, n ≥ 4)?",
    {
      A: "CH₂=CH–COOH",
      B: "CH₃–(CH₂)₇–CH=CH–(CH₂)₆–COOH",
      C: "CH₃–CH=CH–CH₂–COOH",
      D: "(CH₃)₂C=CH–(CH₂)₁₀–COOH",
      E: "CH₃–(CH₂)₄–CH=CH–CH₂–CH=CH–(CH₂)₇–COOH"
    },
    "E",
    "Varianta E reprezintă acidul linoleic: 18 atomi de carbon, catenă liniară și două legături duble. Celelalte variante au număr impar de atomi de carbon sau catenă ramificată."
  ),

  q(5,
    "Se saponifică 89 g de tristearină cu soluție de NaOH de concentrație 20%, folosită în exces de 25% față de cantitatea stoichiometrică. Masa de săpun obținută și masa de soluție de NaOH introdusă sunt (M tristearină = 890 g/mol):",
    {
      A: "91,8 g; 60 g",
      B: "96,6 g; 75 g",
      C: "91,8 g; 75 g",
      D: "91,8 g; 15 g",
      E: "89 g; 75 g"
    },
    "C",
    "89 g = 0,1 mol tristearină. Sunt necesari 0,3 mol NaOH = 12 g. Cu exces de 25%: 15 g NaOH, adică 75 g soluție 20%. Săpun: 0,3·306 = 91,8 g."
  ),

  q(6,
    "Despre triglicerida mixtă 1-palmitoil-2-stearoil-3-oleoil-glicerol se cunosc formula moleculară, masa molară, numărul de moli de NaOH consumați la saponificarea unui mol și numărul de moli de H₂ adiționați la un mol. Valorile corecte sunt:",
    {
      A: "C₅₅H₁₀₆O₆; 862 g/mol; 3; 1",
      B: "C₅₅H₁₀₄O₆; 860 g/mol; 3; 1",
      C: "C₅₅H₁₀₄O₆; 860 g/mol; 1; 3",
      D: "C₅₅H₁₀₂O₆; 858 g/mol; 3; 2",
      E: "C₅₅H₁₀₄O₆; 860 g/mol; 3; 0"
    },
    "B",
    "C₃H₈O₃ + C₁₆H₃₂O₂ + C₁₈H₃₆O₂ + C₁₈H₃₄O₂ − 3H₂O = C₅₅H₁₀₄O₆. M = 860 g/mol. Cele trei grupe ester consumă 3 mol NaOH, iar legătura C=C consumă 1 mol H₂."
  ),

  q(7,
    "Care dintre următoarele afirmații despre săpunuri și apa dură este corectă?",
    {
      A: "Săpunurile de sodiu sunt moi, iar cele de potasiu sunt solide.",
      B: "Grupa –COO⁻ a anionului de săpun reprezintă coada hidrofobă.",
      C: "Săpunurile sunt agenți activi de suprafață de sinteză, obținuți din hidrocarburi petroliere.",
      D: "Ionii Ca²⁺ și Mg²⁺ formează cu anionii R–COO⁻ precipitate de (R–COO)₂Ca și (R–COO)₂Mg, iar adăugarea de Na₂CO₃ îi precipită sub formă de carbonați înainte de folosirea săpunului.",
      E: "În apa dură săpunul formează cu ionii Ca²⁺ săruri de sodiu insolubile."
    },
    "D",
    "Săpunurile de sodiu sunt solide, cele de potasiu sunt moi. Grupa –COO⁻ este capul hidrofil. În apa dură precipită sărurile de calciu și magneziu."
  ),

  q(8,
    "Care dintre următorii compuși este un detergent neionic?",
    {
      A: "CH₃–(CH₂)₁₁–O–(CH₂–CH₂–O)₁₀–H",
      B: "CH₃–(CH₂)₁₁–O–SO₃Na",
      C: "p-C₁₂H₂₅–C₆H₄–SO₃Na",
      D: "[CH₃–(CH₂)₁₅–N(CH₃)₃]⁺Cl⁻",
      E: "CH₃–(CH₂)₁₆–COONa"
    },
    "A",
    "Detergenții neionici sunt polieteri de tipul R–O–(CH₂–CH₂–O)ₙ–H. B și C sunt detergenți anionici, D este cationic, iar E este săpun."
  ),

  q(9,
    "Se amestecă 250 g soluție de acid acetic 24% cu 160 g soluție de NaOH 25%. Concentrația procentuală a soluției finale (în acetat de sodiu) și caracterul acesteia sunt:",
    {
      A: "20%; pH = 7",
      B: "24%; pH > 7",
      C: "16,4%; pH < 7",
      D: "25%; pH = 7",
      E: "20%; pH > 7"
    },
    "E",
    "60 g CH₃COOH = 1 mol; 40 g NaOH = 1 mol. Rezultă 82 g CH₃COONa în 410 g soluție. C = 20%. Acetatul de sodiu este sarea unui acid slab cu o bază tare, deci pH > 7."
  ),

  q(10,
    "Se compară soluții cu aceeași concentrație molară ale acizilor: formic (Ka = 17,70·10⁻⁵), acetic (Ka = 1,80·10⁻⁵) și propionic (Ka = 1,34·10⁻⁵). Ordinea crescătoare a valorilor pH este:",
    {
      A: "CH₃CH₂COOH < CH₃COOH < HCOOH",
      B: "CH₃COOH < HCOOH < CH₃CH₂COOH",
      C: "HCOOH < CH₃COOH < CH₃CH₂COOH",
      D: "HCOOH < CH₃CH₂COOH < CH₃COOH",
      E: "CH₃COOH < CH₃CH₂COOH < HCOOH"
    },
    "C",
    "Cu cât Ka este mai mare, cu atât concentrația ionilor H₃O⁺ este mai mare și pH-ul este mai mic. Ordinea crescătoare a pH-ului: formic, acetic, propionic."
  ),

  q(11,
    "230 g de soluție de etanol de concentrație 40% se supun fermentației acetice (randament 100%). Jumătate din acidul acetic obținut reacționează cu aluminiu de puritate 90% (6CH₃COOH + 2Al → 2(CH₃COO)₃Al + 3H₂). Masa de aluminiu impur necesară și masa de acetat de aluminiu obținută cu randament 75% sunt:",
    {
      A: "10 g; 51 g",
      B: "10 g; 68 g",
      C: "9 g; 51 g",
      D: "30 g; 153 g",
      E: "10 g; 38,25 g"
    },
    "A",
    "92 g etanol = 2 mol, rezultând 2 mol acid acetic. Reacționează 1 mol acid cu 1/3 mol Al = 9 g Al pur, respectiv 10 g Al impur. Masa teoretică a sării este 68 g; la randament 75% se obțin 51 g."
  ),

  q(12,
    "125 g de calcar impur (cu CaCO₃) reacționează cu soluție de acid acetic 10%, în exces. CO₂ degajat, măsurat la 27 °C și 4,1 atm, ocupă 6 L. Puritatea calcarului și masa de soluție de acid acetic 10% consumată stoichiometric sunt (R = 0,082 L·atm/(mol·K)):",
    {
      A: "80%; 600 g",
      B: "100%; 1200 g",
      C: "64%; 1200 g",
      D: "80%; 1200 g",
      E: "80%; 120 g"
    },
    "D",
    "n(CO₂) = pV/RT = 4,1·6/(0,082·300) = 1 mol. Rezultă 100 g CaCO₃ pur, deci puritate 80%. Se consumă 2 mol acid acetic = 120 g, adică 1200 g soluție 10%."
  ),

  q(13,
    "Acizi carboxilici – denumire și structură:\n1. Acidul 2-etilbutanoic are formula moleculară C₆H₁₂O₂ și este izomer cu acidul hexanoic.\n2. Atomul de carbon din grupa carboxil leagă doi atomi de oxigen: unul prin legătură dublă, celălalt prin legătură simplă (în grupa –OH).\n3. Acidul 2-metilpropanoic și acidul butanoic sunt izomeri de catenă.\n4. Acidul 3-metilbutanoic are catena de bază formată din 3 atomi de carbon.",
    GROUPED_OPTIONS,
    "A",
    "Afirmațiile 1, 2 și 3 sunt corecte. Acidul 3-metilbutanoic are catena de bază formată din 4 atomi de carbon."
  ),

  q(14,
    "Acidul acetic – proprietăți fizice și compoziție:\n1. Acidul acetic anhidru (glacial) cristalizează la 16,5 °C și fierbe la 118 °C.\n2. Acidul acetic este solubil în apă numai în proporții limitate, deoarece nu poate forma legături de hidrogen cu apa.\n3. Acidul acetic conține 40% C, 6,67% H și 53,33% O (procente masice).\n4. Acidul acetic de uz alimentar se obține industrial, în exclusivitate, prin sinteză chimică din materii prime petroliere.",
    GROUPED_OPTIONS,
    "B",
    "Afirmațiile 1 și 3 sunt corecte. Acidul acetic este miscibil cu apa și formează legături de hidrogen. Oțetul se poate obține prin fermentația acetică a etanolului."
  ),

  q(15,
    "Fermentația acetică (experimentul cu vin lăsat în contact cu aerul):\n1. Pe parcursul experimentului pH-ul probei de vin crește și se apropie de 7.\n2. Oxidarea etanolului la acid acetic este catalizată de enzima alcooloxidază produsă de Mycoderma aceti.\n3. Transformarea CH₃–CH₂–OH + O₂ → CH₃–COOH + H₂O este o reducere a etanolului.\n4. La sfârșit, pH-ul probei este apropiat de cel al oțetului (< 3), iar roșul de metil este roșu.",
    GROUPED_OPTIONS,
    "C",
    "Conform experimentului descris în manual, afirmațiile 2 și 4 sunt considerate corecte. pH-ul scade, iar transformarea etanolului reprezintă o oxidare."
  ),

  q(16,
    "Reacțiile acidului acetic cu metalele:\n1. Acidul acetic reacționează cu cuprul, cu degajare de hidrogen.\n2. Acidul acetic reacționează cu argintul și cu mercurul, formând acetați.\n3. Din 2 mol CH₃COOH și zinc în exces se obțin 2 mol H₂.\n4. 12 g de CH₃COOH reacționează cu magneziu în exces, degajând 2,24 L de H₂ (c.n.).",
    GROUPED_OPTIONS,
    "D",
    "Numai afirmația 4 este corectă. 12 g acid = 0,2 mol → 0,1 mol H₂ = 2,24 L. Cu, Ag și Hg sunt situate după hidrogen în seria activității metalelor. Din 2 mol acid și Zn rezultă 1 mol H₂."
  ),

  q(17,
    "Esterificarea și hidroliza esterilor:\n1. Esterificarea acidului acetic cu etanol este reversibilă, iar reacția în sens invers se numește hidroliză.\n2. În experimentul cu alcool marcat cu ¹⁸O, esterul conține ¹⁸O, deci apa se formează din –OH al acidului și hidrogenul grupei –OH a alcoolului.\n3. Esterificarea este o reacție de condensare, deoarece două molecule se combină eliminând o moleculă de apă.\n4. Echilibrul se deplasează spre ester folosind în exces unul dintre reactanți și îndepărtând esterul prin distilare.",
    GROUPED_OPTIONS,
    "E",
    "Toate cele patru afirmații sunt corecte."
  ),

  q(18,
    "Echilibrul CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (Kc = 4, la 25 °C):\n1. Dintr-un amestec echimolar (1 mol acid + 1 mol etanol) se formează la echilibru 2/3 mol ester.\n2. Amestecul echilibrat obținut din 1 mol acid + 1 mol etanol conține 1/3 mol ester și 2/3 mol apă.\n3. Din 3 mol acid acetic și 3 mol etanol se obțin la echilibru 2 mol acetat de etil și 2 mol apă.\n4. Adăugarea de H₂SO₄ concentrat mărește valoarea constantei Kc la 25 °C.",
    GROUPED_OPTIONS,
    "B",
    "Afirmațiile 1 și 3 sunt corecte. Din amestecul inițial echimolar rezultă 2/3 mol ester și 2/3 mol apă. Catalizatorul nu modifică valoarea constantei de echilibru."
  ),

  q(19,
    "Constanta de aciditate și tăria acizilor:\n1. Ka = [CH₃COOH] / ([CH₃COO⁻]·[H₃O⁺]).\n2. O soluție de CH₃COOH 0,5 M (Ka = 1,8·10⁻⁵) are [H₃O⁺] = 3·10⁻³ mol/L.\n3. În soluția de acid acetic concentrația ionilor H₃O⁺ este mai mare decât cea a moleculelor de acid neionizat.\n4. Tăria crește în ordinea: acid propionic (1,34·10⁻⁵) < acid acetic (1,80·10⁻⁵) < acid formic (17,70·10⁻⁵).",
    GROUPED_OPTIONS,
    "C",
    "Afirmațiile 2 și 4 sunt corecte. Expresia corectă este Ka = [CH₃COO⁻]·[H₃O⁺]/[CH₃COOH]. Acidul acetic este un acid slab."
  ),

  q(20,
    "Neutralizarea și titrarea acidului acetic:\n1. Pentru neutralizarea a 10 mL soluție CH₃COOH 0,5 M sunt necesari 10 mL soluție NaOH 1 M.\n2. La titrarea cu NaOH în prezența fenolftaleinei, culoarea soluției trece din roz în incolor la punctul final.\n3. Acetatul de potasiu rezultat din reacția CH₃COOH + KOH este insolubil în apă.\n4. Din reacția CH₃COOH + NaOH se formează acetat de sodiu și hidrogen.",
    GROUPED_OPTIONS,
    "E",
    "Toate afirmațiile sunt false. Sunt necesari 5 mL NaOH 1 M. Fenolftaleina trece din incolor în roz. Acetatul de potasiu este solubil. Neutralizarea formează sare și apă."
  ),

  q(21,
    "Reacțiile acidului acetic cu carbonații și oxizii:\n1. CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + CO₂ + H₂O.\n2. Acidul acetic este un acid mai tare decât acidul carbonic.\n3. CO₂ degajat se identifică prin barbotare în apă de var, cu formare de precipitat alb de CaCO₃.\n4. În activitatea experimentală, CaO + soluție de acid acetic dă un precipitat alb, iar CaO + apă dă o soluție limpede.",
    GROUPED_OPTIONS,
    "A",
    "Afirmațiile 1, 2 și 3 sunt corecte. CaO cu acid acetic formează acetat de calciu solubil; cu apa formează hidroxid de calciu, greu solubil."
  ),

  q(22,
    "Se dau metalele K, Hg, Ca, Ni, Ag, Sn. Despre reacția lor cu acidul acetic:\n1. Pot reacționa cu acidul acetic metalele K, Ca, Ni și Sn.\n2. Hg și Ag reacționează cu acidul acetic, cu formare de acetați și hidrogen.\n3. 2CH₃COOH + Ni → (CH₃COO)₂Ni + H₂↑ este o reacție posibilă.\n4. Argintul reacționează cu soluția de acid acetic 10%, cu degajare de hidrogen.",
    GROUPED_OPTIONS,
    "B",
    "Afirmațiile 1 și 3 sunt corecte. K, Ca, Ni și Sn sunt situate înaintea hidrogenului în seria Beketov–Volta."
  ),

  q(23,
    "Acizii grași:\n1. Acizii grași sunt acizi carboxilici cu catenă ramificată și număr impar de atomi de carbon.\n2. Acidul butanoic este primul acid gras saturat și se găsește în untul făcut din lapte de vacă.\n3. Acidul lauric, CH₃–(CH₂)₁₀–COOH, predomină în untul de cacao.\n4. Acidul stearic, CH₃–(CH₂)₁₆–COOH, are 18 atomi de C, iar acidul palmitic, CH₃–(CH₂)₁₄–COOH, are 16 atomi de C.",
    GROUPED_OPTIONS,
    "C",
    "Afirmațiile 2 și 4 sunt corecte conform definiției din manual. Acidul lauric predomină în grăsimea din nuca de cocos."
  ),

  q(24,
    "Acidul oleic:\n1. Are formula moleculară C₁₈H₃₆O₂.\n2. Molecula sa se poate roti liber în jurul dublei legături C=C, ca și în cazul acidului stearic.\n3. Este un acid gras saturat, deoarece are o singură legătură dublă.\n4. Un mol de acid oleic adiționează un mol de H₂, formând acid stearic.",
    GROUPED_OPTIONS,
    "D",
    "Numai afirmația 4 este corectă. Acidul oleic are formula C₁₈H₃₄O₂ și este mononesaturat. Rotația liberă în jurul dublei legături nu este posibilă."
  ),

  q(25,
    "Grăsimile – structură:\n1. Grăsimile sunt triesteri ai glicerinei cu acizi grași (trigliceride).\n2. 1,2,3-Tributanoilglicerolul are formula C₁₅H₂₆O₆ și masa molară 302 g/mol.\n3. Prin reacția glicerinei cu doi sau trei acizi grași diferiți se obține o trigliceridă mixtă.\n4. Grăsimile naturale sunt compuși puri, cu aceeași compoziție în toate organismele.",
    GROUPED_OPTIONS,
    "A",
    "Afirmațiile 1, 2 și 3 sunt corecte. C₃H₈O₃ + 3C₄H₈O₂ − 3H₂O = C₁₅H₂₆O₆, M = 302 g/mol. Grăsimile naturale sunt amestecuri."
  ),

  q(26,
    "Proprietățile fizice ale grăsimilor:\n1. Grăsimile se dizolvă în apă la încălzire, formând soluții limpezi.\n2. Grăsimile se dizolvă în toluen și benzină, iar în etanol se dizolvă la încălzire.\n3. Grăsimile au densitate mai mare decât apa, deoarece structura lor este foarte compactă.\n4. Grăsimile nu pot forma legături de hidrogen, deoarece nu conțin atomi de H legați de atomi de O.",
    GROUPED_OPTIONS,
    "C",
    "Afirmațiile 2 și 4 sunt considerate corecte în contextul manualului. Grăsimile sunt insolubile în apă, au densitate mai mică decât aceasta și nu formează legături de hidrogen între moleculele proprii."
  ),

  q(27,
    "Grăsimi nesaturate:\n1. Prin hidrogenarea uleiurilor vegetale se obțin grăsimi saturate solide, folosite la fabricarea margarinei.\n2. Uleiurile sunt lichide deoarece conțin resturi de acizi grași saturați cu catene flexibile.\n3. Uleiurile polinesaturate polimerizează în contact cu aerul, formând o peliculă (uleiuri sicative).\n4. Untul de cacao se topește brusc la 34 °C datorită prezenței acidului stearic.",
    GROUPED_OPTIONS,
    "B",
    "Afirmațiile 1 și 3 sunt corecte. Uleiurile conțin resturi de acizi grași nesaturați. Comportamentul la topire al untului de cacao depinde de compoziția și structura trigliceridelor sale."
  ),

  q(28,
    "Reacția de saponificare:\n1. Săpunul se obține prin hidroliza bazică a grăsimilor, reacție numită saponificare.\n2. La saponificarea unui mol de trigliceridă cu NaOH se formează un mol de glicerol și trei moli de săruri de sodiu.\n3. Adăugarea soluției saturate de NaCl separă săpunul solid de soluție.\n4. Saponificarea completă a unui mol de tristearină consumă 120 g NaOH și formează 918 g de stearat de sodiu.",
    GROUPED_OPTIONS,
    "E",
    "Toate afirmațiile sunt corecte. 3 mol NaOH = 120 g; 3 mol stearat de sodiu = 918 g. Bilanțul masic este 890 + 120 = 918 + 92."
  ),

  q(29,
    "Se saponifică 89 g de tristearină (M = 890 g/mol):\n1. Tristearina are formula C₅₇H₁₁₀O₆.\n2. Se obțin 9,2 g de glicerol.\n3. Folosind KOH în loc de NaOH se obțin 96,6 g de stearat de potasiu.\n4. Reacția consumă 16,8 g de NaOH.",
    GROUPED_OPTIONS,
    "A",
    "Afirmațiile 1, 2 și 3 sunt corecte. 0,1 mol tristearină produce 9,2 g glicerol și 0,3 mol stearat de potasiu = 96,6 g. Se consumă 12 g NaOH, nu 16,8 g."
  ),

  q(30,
    "Trioleina (esterul glicerinei cu acidul oleic):\n1. Are formula C₅₇H₁₀₄O₆ și masa molară 884 g/mol.\n2. Hidrogenarea totală a 884 g de trioleină consumă 2 mol de H₂ (44,8 L, c.n.).\n3. Prin hidrogenarea totală se obține tristearină.\n4. Este solidă la temperatura camerei, deoarece moleculele ei sunt compacte.",
    GROUPED_OPTIONS,
    "B",
    "Afirmațiile 1 și 3 sunt corecte. Trioleina are trei legături C=C și consumă 3 mol H₂ = 67,2 L (c.n.). Trioleina este lichidă la temperatura camerei."
  ),

  q(31,
    "Triglicerida mixtă 1-palmitoil-2-stearoil-3-oleoil-glicerol:\n1. Are formula moleculară C₅₅H₁₀₆O₆.\n2. Prin saponificare cu NaOH formează doar două tipuri de săpunuri.\n3. Este o trigliceridă simplă.\n4. Prin hidrogenare totală se obține o trigliceridă cu masa molară 862 g/mol.",
    GROUPED_OPTIONS,
    "D",
    "Numai afirmația 4 este corectă. Formula inițială este C₅₅H₁₀₄O₆, M = 860 g/mol. Se formează trei tipuri de săpunuri: palmitat, stearat și oleat. Prin hidrogenare rezultă C₅₅H₁₀₆O₆, M = 862 g/mol."
  ),

  q(32,
    "Săpunuri:\n1. Săpunurile de sodiu sunt solide, iar cele de potasiu sunt moi.\n2. Anionul R–COO⁻ are coadă hidrofobă (radicalul hidrocarbonat) și cap hidrofil (grupa –COO⁻).\n3. Săpunurile sunt agenți activi de suprafață, deoarece se acumulează la interfața apă–grăsime.\n4. Săpunul se obține prin hidroliza acidă a grăsimilor.",
    GROUPED_OPTIONS,
    "A",
    "Afirmațiile 1, 2 și 3 sunt corecte. Săpunul se obține prin hidroliza bazică a grăsimilor."
  ),

  q(33,
    "Detergenți:\n1. Detergenții anionici au drept grupă hidrofilă grupa –N⁺R₃.\n2. Dodecilsulfatul de sodiu, C₁₂H₂₅–O–SO₃Na, conține 11,11% S.\n3. Detergenții neionici formează spumă abundentă, de aceea sunt preferați în mașinile de spălat.\n4. Detergenții cu catene liniare sunt biodegradabili, iar cei cu catene ramificate nu sunt distruși de bacterii în condiții aerobe.",
    GROUPED_OPTIONS,
    "C",
    "Afirmațiile 2 și 4 sunt corecte conform manualului. Grupa –N⁺R₃ este caracteristică detergenților cationici. Procentul masic de sulf este 32·100/288 = 11,11%. Detergenții neionici utilizați la mașinile de spălat formează puțină spumă."
  ),

  q(34,
    "Săpunuri și apă dură:\n1. În apa dură săpunul precipită sub formă de săruri de sodiu.\n2. Apa dură conține în exces ioni Na⁺ și K⁺.\n3. Un săpun de calciu cu 6,60% Ca este oleatul de calciu, (C₁₇H₃₃COO)₂Ca.\n4. Adăugarea de Na₂CO₃ (sodă de rufe) în apa de spălare precipită ionii Ca²⁺ și Mg²⁺ sub formă de carbonați.",
    GROUPED_OPTIONS,
    "D",
    "Numai afirmația 4 este corectă. Procentul de 6,60% Ca corespunde stearatului de calciu, M = 606 g/mol. Oleatul de calciu are M = 602 g/mol și 6,64% Ca."
  ),

  q(35,
    "Aditivi pentru detergenți:\n1. Polifosfații sunt substanțe fluorescente care dau impresia de strălucire.\n2. Fosfații din apele reziduale inhibă dezvoltarea microorganismelor și a vegetației acvatice.\n3. Enzimele din detergenți se distrug la temperatura de spălare și nu acționează asupra proteinelor.\n4. Detergenții neionici au drept grupă de cap –SO₃Na.",
    GROUPED_OPTIONS,
    "E",
    "Toate afirmațiile sunt false. Polifosfații fixează ionii Ca²⁺ și Mg²⁺. Fosfații favorizează eutrofizarea. Enzimele sunt utilizate pentru degradarea petelor organice. Grupa –SO₃Na este caracteristică detergenților anionici."
  ),

  q(36,
    "Activități experimentale cu acid acetic, grăsimi și săpun:\n1. La încălzire, o bucată de grăsime se topește, iar la răcire rămâne lichidă.\n2. Saponificarea se consideră completă când proba luată din amestec nu se solubilizează în apă.\n3. Soluția saturată de NaCl se adaugă pentru a dizolva săpunul format.\n4. Indicatorul roșu de metil are culoare mai puțin intensă în soluția de CH₃COOH 3% decât în soluția de HCl 3%.",
    GROUPED_OPTIONS,
    "D",
    "Numai afirmația 4 este considerată corectă în experimentul descris în manual. Grăsimea solidă se solidifică la răcire. Proba saponificată se solubilizează în apă. NaCl favorizează separarea săpunului."
  ),

  q(37,
    "250 g soluție de CH₃COOH 24% reacționează cu 160 g soluție de NaOH 25%:\n1. Pentru neutralizarea a 60 g de CH₃COOH sunt necesare 40 g de NaOH.\n2. Soluția finală de acetat de sodiu are concentrația 20%.\n3. Soluția finală are pH > 7.\n4. Soluția finală conține 164 g de acetat de sodiu.",
    GROUPED_OPTIONS,
    "A",
    "Afirmațiile 1, 2 și 3 sunt corecte. 1 mol acid + 1 mol NaOH → 1 mol CH₃COONa = 82 g. Concentrația este 82·100/410 = 20%. Soluția are caracter bazic."
  ),

  q(38,
    "CaCO₃ pur (100 g) reacționează cu acid acetic în exces:\n1. Se degajă 22,4 L de CO₂ (c.n.).\n2. CO₂ degajat ocupă 12 L la 27 °C și 4,1 atm.\n3. Se obțin 158 g de acetat de calciu.\n4. Se consumă 1 mol de acid acetic.",
    GROUPED_OPTIONS,
    "B",
    "Afirmațiile 1 și 3 sunt corecte. V = nRT/p = 0,082·300/4,1 = 6 L. Masa acetatului de calciu este 158 g. Se consumă 2 mol CH₃COOH = 120 g."
  ),

  q(39,
    "Izomeri cu formulele C₃H₆O₂ și C₄H₈O₂:\n1. Acidul propanoic și acetatul de metil sunt izomeri de catenă.\n2. Acidul propanoic și acetatul de metil sunt izomeri de funcțiune.\n3. Acetatul de etil are formula moleculară C₃H₆O₂.\n4. Numărul esterilor cu formula C₄H₈O₂ este 4.",
    GROUPED_OPTIONS,
    "C",
    "Afirmațiile 2 și 4 sunt corecte. Esterii C₄H₈O₂ sunt formiatul de propil, formiatul de izopropil, acetatul de etil și propionatul de metil."
  ),

  q(40,
    "Policondensare, colesterol, uleiuri la prăjit:\n1. Reacția dintre un acid dicarboxilic și un diol este o policondensare și duce la poliesteri.\n2. Reacțiile de condensare au loc cu eliminarea unei molecule mici, de obicei H₂O.\n3. Colesterolul este sintetizat în organism din catenele lungi ale grăsimilor saturate, iar excesul din sânge favorizează boli cardiovasculare.\n4. La prăjire se formează radicali liberi care polimerizează resturile de acizi grași nesaturați din ulei, de aceea uleiul nu este bine să fie refolosit.",
    GROUPED_OPTIONS,
    "E",
    "Conform baremului original și formulărilor din manual, toate afirmațiile sunt considerate corecte."
  )

];