
import {
  createQuestion,
  QUESTION_TYPES,
  SUBJECTS,
  DIFFICULTY_LEVELS
} from "../question-schema.js";

export const CHEMISTRY_TEST_6_INFO = {
  title: "Testul 6 – Arene",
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
    id: `chem-arene-test6-q${String(number).padStart(3, "0")}`,
    subject: SUBJECTS.CHEMISTRY,
    chapter: "arene",
    topic: "test-6",
    type: QUESTION_TYPES.SINGLE,
    text,
    options,
    correctAnswers: [answer],
    difficulty: DIFFICULTY_LEVELS.HARD,
    explanation: ""
  });
}

export const CHEMISTRY_TEST_6_QUESTIONS = [

  question(1,
    "Câți izomeri cu formula moleculară C₁₀H₁₄ conțin un singur nucleu benzenic și numai catene laterale saturate? Se neglijează stereoizomerii optici.",
    "C",
    { A: "16", B: "20", C: "22", D: "24", E: "26" }
  ),

  question(2,
    "Se obține 2,4,6-trinitrotoluen (TNT) din toluen, cu amestec sulfonitric, prin acțiune prelungită. Pentru 4540 g de TNT, randamentul fiind 100%, masa soluției de HNO₃ de concentrație 70% necesară este:",
    "E",
    { A: "2700 g", B: "3780 g", C: "4320 g", D: "5040 g", E: "5400 g" }
  ),

  question(3,
    "Se monoclorurează catalitic (FeCl₃) 1000 cm³ de benzen (ρ = 0,78 g/cm³), cu randament 80%. Volumul de clor (c.n.) consumat și masa de clorobenzen obținută sunt:",
    "A",
    {
      A: "179,2 L; 900 g",
      B: "224 L; 900 g",
      C: "179,2 L; 1125 g",
      D: "224 L; 1125 g",
      E: "143,36 L; 720 g"
    }
  ),

  question(4,
    "Un amestec de o-xilen și naftalină, cu masa de 117 g, conține 7,692% H (procente masice). Amestecul este oxidat integral cu aer, pe catalizator de V₂O₅, până la anhidridă ftalică. Compoziția molară a amestecului, masa de anhidridă ftalică și volumul de aer (c.n., 20% O₂ în volume) necesar sunt:",
    "D",
    {
      A: "40% o-xilen, 60% naftalină; 148 g; 420 L",
      B: "50% o-xilen, 50% naftalină; 296 g; 420 L",
      C: "50% o-xilen, 50% naftalină; 148 g; 84 L",
      D: "50% o-xilen, 50% naftalină; 148 g; 420 L",
      E: "50% o-xilen, 50% naftalină; 148 g; 336 L"
    }
  ),

  question(5,
    "O hidrocarbură aromatică mononucleară A conține 8,696% H (procente masice). La clorurarea fotochimică a lui A se consumă 2 mol Cl₂ la 1 mol A, iar acidul clorhidric degajat se dizolvă în apă, rezultând 2 L de soluție de concentrație 0,5 M. Masa de hidrocarbură A consumată este:",
    "B",
    { A: "23 g", B: "46 g", C: "92 g", D: "9,2 g", E: "184 g" }
  ),

  question(6,
    "Se nitrează 312 g de benzen cu un amestec sulfonitric format din 360 g de soluție de HNO₃ de concentrație 70% și 800 g de soluție de H₂SO₄ de concentrație 98%. HNO₃ se consumă integral (nu există exces), iar nitrobenzenul se separă complet. Concentrația procentuală a acidului sulfuric din soluția apoasă rămasă este:",
    "C",
    { A: "60%", B: "70%", C: "80%", D: "90%", E: "98%" }
  ),

  question(7,
    "Prin clorurarea fotochimică a benzenului se obține un amestec de izomeri ai hexaclorociclohexanului, în care lindanul (gamexanul) reprezintă 10% (procente masice). Pentru a obține 291 kg de lindan (conversie totală a benzenului în amestec) sunt necesare benzen și clor (c.n.) în cantitățile:",
    "E",
    {
      A: "78 kg benzen; 67,2 m³ Cl₂",
      B: "780 kg benzen; 224 m³ Cl₂",
      C: "390 kg benzen; 336 m³ Cl₂",
      D: "780 kg benzen; 336 m³ Cl₂",
      E: "780 kg benzen; 672 m³ Cl₂"
    }
  ),

  question(8,
    "Se nitrează 460 g de toluen (mononitrare). Amestecul final conține o-nitrotoluen, p-nitrotoluen și toluen nereacționat în raport molar 1 : 3 : 1. Masa de p-nitrotoluen și masa de HNO₃ consumată sunt:",
    "B",
    {
      A: "411 g; 189 g",
      B: "411 g; 252 g",
      C: "137 g; 252 g",
      D: "548 g; 252 g",
      E: "411 g; 315 g"
    }
  ),

  question(9,
    "Din 7,8 t de benzen se obține stiren în două etape: alchilarea benzenului cu etenă (randament 80%), apoi dehidrogenarea etilbenzenului (randament 50%). Masa de stiren obținută și masa de etenă consumată în prima etapă sunt:",
    "D",
    {
      A: "4160 kg; 2800 kg",
      B: "4160 kg; 1120 kg",
      C: "5200 kg; 2240 kg",
      D: "4160 kg; 2240 kg",
      E: "3328 kg; 2240 kg"
    }
  ),

  question(10,
    "Se oxidează 5 mol de antracen (transformare totală) cu soluție de K₂Cr₂O₇ 0,5 M în CH₃COOH (1 mol antracen : 1 mol K₂Cr₂O₇), antrachinona obținându-se cu randament 80%. Volumul de soluție de K₂Cr₂O₇ consumat și masa de antrachinonă obținută sunt:",
    "A",
    {
      A: "10 L; 832 g",
      B: "20 L; 832 g",
      C: "10 L; 1040 g",
      D: "8 L; 832 g",
      E: "10 L; 665,6 g"
    }
  ),

  question(11,
    "Se hidrogenează total 2560 g de naftalină (transformare totală), obținându-se un amestec echimolar de decalină și tetralină. Volumul de hidrogen (c.n.) consumat este:",
    "E",
    { A: "784 L", B: "1120 L", C: "1344 L", D: "1456 L", E: "1568 L" }
  ),

  question(12,
    "Care dintre următoarele afirmații este FALSĂ?",
    "D",
    {
      A: "Naftalina se sulfonează la 80 °C preponderent în poziția α și la 160 °C preponderent în poziția β, reacția de sulfonare fiind reversibilă.",
      B: "Benzenul se alchilează cu propenă în prezență de AlCl₃ umedă, formându-se izopropilbenzen (cumen).",
      C: "Antracenul se oxidează cu K₂Cr₂O₇ în CH₃COOH la antrachinonă, fără ruperea ciclurilor.",
      D: "Acidul maleic, izomerul trans al acidului 1,4-butendioic, trece prin încălzire în anhidridă maleică.",
      E: "Toluenul decolorează soluția de KMnO₄ în H₂SO₄ 20% numai la încălzire."
    }
  ),

  question(13,
    `Despre istoricul benzenului sunt corecte afirmațiile:
1. a fost izolat de Faraday, în 1825, din gazul degajat la arderea seului de balenă
2. a fost sintetizat de Mitscherlich, în 1834, prin decarboxilarea acidului benzoic
3. termenul „fenil” provine de la „fen”, propus de Laurent, și s-a păstrat pentru radicalul C₆H₅–
4. denumirea „benzen” a fost impusă de Kekulé, în 1865`,
    "A"
  ),

  question(14,
    `Despre structura benzenului sunt corecte afirmațiile:
1. existența unui singur derivat monosubstituit (toluenul) arată că cei șase atomi de hidrogen sunt echivalenți
2. formula Kekulé prevede trei izomeri disubstituiți, număr confirmat experimental
3. adiția a 3 mol de H₂ la benzen (Ni, 170–200 °C) a servit drept argument pentru prezența a trei duble legături
4. studiul cu raze X a arătat că ciclul conține trei legături C–C de 1,54 Å și trei legături C=C de 1,33 Å`,
    "B"
  ),

  question(15,
    `Despre structura reală a benzenului sunt corecte afirmațiile:
1. cei șase electroni π sunt localizați câte doi între trei perechi de atomi de carbon
2. lungimea legăturii C–C (1,39 Å) este intermediară între cea din alcani și cea din alchene
3. unghiurile dintre legăturile C–C din ciclu sunt de 109°28′
4. orbitalii 2p, perpendiculari pe planul ciclului, formează un sistem π delocalizat, un „nor” de electroni situat de o parte și de alta a planului`,
    "C"
  ),

  question(16,
    `Sunt corecte afirmațiile:
1. difenilul este o arenă polinucleară cu nuclee condensate
2. antracenul și fenantrenul sunt arene polinucleare cu nuclee izolate
3. radicalul C₆H₅–CH₂– se numește fenil
4. izopropilbenzenul se numește și cumen`,
    "D"
  ),

  question(17,
    `Despre orientarea substituenților pe nucleul benzenic sunt corecte afirmațiile:
1. substituenții de ordinul I (alchil, –OH, –NH₂, halogeni) orientează al doilea substituent în pozițiile orto și para
2. substituenții de ordinul II (–NO₂, –SO₃H, –COOH, –CN) orientează al doilea substituent în poziția meta
3. substituenții de ordinul I, cu excepția halogenilor, activează nucleul benzenic
4. substituenții de ordinul II dezactivează nucleul benzenic`,
    "E"
  ),

  question(18,
    `Despre sinteza unor derivați ai benzenului sunt corecte afirmațiile:
1. m-cloronitrobenzenul se obține prin nitrarea benzenului, urmată de clorurarea nitrobenzenului în prezență de FeCl₃
2. m-cloronitrobenzenul se obține prin clorurarea benzenului, urmată de nitrarea clorobenzenului
3. acidul m-nitrobenzoic se obține prin nitrarea acidului benzoic
4. acidul m-nitrobenzoic se obține prin oxidarea p-nitrotoluenului`,
    "B"
  ),

  question(19,
    `Despre reacțiile de substituție la nucleu sunt corecte afirmațiile:
1. clorurarea benzenului la nucleu are loc în prezența luminii, fără catalizator
2. iodurarea benzenului se face în prezență de HNO₃
3. sulfonarea benzenului este o reacție ireversibilă
4. nitrarea benzenului se face cu amestec sulfonitric`,
    "C"
  ),

  question(20,
    `Despre reactivitatea naftalinei sunt corecte afirmațiile:
1. cele opt poziții ale naftalinei sunt echivalente la substituție
2. sulfonarea naftalinei la 160 °C conduce preponderent la acidul α-naftalinsulfonic
3. nitrarea naftalinei cu amestec sulfonitric conduce la β-nitronaftalină
4. poziția β este mai reactivă decât poziția α`,
    "E"
  ),

  question(21,
    `Despre reacțiile de alchilare și acilare Friedel–Crafts sunt corecte afirmațiile:
1. alchilarea cu derivați halogenați se face în prezență de AlCl₃ anhidră
2. alchilarea cu alchene se face în prezență de AlCl₃ umedă
3. alchilarea cu alcooli se face în prezență de H₂SO₄
4. acilarea benzenului cu clorură de acetil conduce la etilbenzen`,
    "A"
  ),

  question(22,
    `Despre acilarea Friedel–Crafts sunt corecte afirmațiile:
1. benzenul și clorura de acetil, în prezență de AlCl₃, formează fenil-metil-cetonă (acetofenonă)
2. acilarea se poate face numai cu cloruri acide, nu și cu anhidride ale acizilor carboxilici
3. etil-fenil-cetona se obține din benzen și clorură de propionil, în prezență de AlCl₃
4. în reacția de acilare, un atom de hidrogen din nucleu este substituit cu o grupă alchil`,
    "B"
  ),

  question(23,
    `Despre reacțiile la catena laterală sunt corecte afirmațiile:
1. clorurarea toluenului la lumină are loc la nucleul aromatic
2. clorurarea fotochimică a toluenului conduce succesiv la clorură de benzil, clorură de benziliden și clorură de benzin
3. terț-butilbenzenul se oxidează cu KMnO₄/H₂SO₄ la acid benzoic
4. propilbenzenul se oxidează cu KMnO₄/H₂SO₄ la acid benzoic și acid acetic`,
    "C"
  ),

  question(24,
    `Despre oxidarea hidrocarburilor aromatice sunt corecte afirmațiile:
1. benzenul se oxidează ușor cu KMnO₄ în soluție neutră
2. oxidarea benzenului cu O₂ la 500 °C, pe V₂O₅, conduce la acid fumaric
3. acidul fumaric (izomerul trans) formează ușor anhidridă
4. naftalina se oxidează cu O₂ la 350 °C, pe V₂O₅, la acid ftalic, cu ruperea unuia dintre cicluri`,
    "D"
  ),

  question(25,
    `Despre oxidarea xilenilor sunt corecte afirmațiile:
1. prin oxidarea o-xilenului cu KMnO₄/H⁺ se obține acid ftalic, care prin încălzire trece în anhidridă ftalică
2. acizii izoftalic și tereftalic nu formează anhidridă
3. m-xilenul și p-xilenul se oxidează la acid izoftalic, respectiv acid tereftalic
4. acidul tereftalic formează ușor anhidridă, ca acidul ftalic`,
    "A"
  ),

  question(26,
    `Despre hidrocarburile aromatice polinucleare sunt corecte afirmațiile:
1. caracterul aromatic crește cu numărul de nuclee condensate
2. naftalina adiționează hidrogenul mai ușor decât benzenul
3. hidrogenarea naftalinei conduce direct și numai la decalină
4. antracenul se oxidează la antrachinonă fără ruperea ciclurilor`,
    "C"
  ),

  question(27,
    `Se hidrogenează total 128 g de naftalină în prezență de Ni. Sunt corecte afirmațiile:
1. se consumă 112 L H₂ (c.n.) până la decalină
2. tetralina se formează prin adiția a 3 mol de H₂ la 1 mol de naftalină
3. decalina are formula moleculară C₁₀H₁₈
4. tetralina și decalina sunt hidrocarburi aromatice`,
    "B"
  ),

  question(28,
    `Despre trinitrotoluen (TNT) sunt corecte afirmațiile:
1. este 2,4,6-trinitrotoluen, C₇H₅N₃O₆, cu masa molară 227 g/mol
2. se obține prin acțiunea prelungită a amestecului sulfonitric asupra toluenului, la 1 mol de toluen consumându-se 3 mol de HNO₃
3. conform ecuației 4C₇H₅N₃O₆ + 21O₂ → 28CO₂ + 10H₂O + 6N₂, din 4 mol de TNT rezultă 44 mol de produși gazoși
4. amestecul cu NH₄NO₃ este folosit ca explozibil în exploatările miniere`,
    "E"
  ),

  question(29,
    `O hidrocarbură aromatică mononucleară A conține 90% C (procente masice). Sunt corecte afirmațiile:
1. formula moleculară a lui A este C₉H₁₂
2. A are 8 izomeri cu un singur nucleu benzenic
3. arderea unui mol de A consumă 12 mol O₂
4. oxidarea energică a tuturor izomerilor lui A conduce la acid benzoic`,
    "A"
  ),

  question(30,
    `Se mononitrează 312 g de benzen. Sunt corecte afirmațiile:
1. se consumă 252 g HNO₃
2. se formează 394 g de nitrobenzen
3. se formează 72 g de apă
4. pentru conversia totală în 1,3,5-trinitrobenzen ar fi necesare 504 g HNO₃`,
    "B"
  ),

  question(31,
    `Despre clorurarea fotochimică a benzenului sunt corecte afirmațiile:
1. adiția clorului la benzen are loc în prezență de FeCl₃
2. produsul obținut are formula C₆H₁₂Cl₆
3. la adiția a 3 mol Cl₂ la un mol de benzen se formează hexaclorbenzen
4. gamexanul (lindanul) este un izomer al hexaclorociclohexanului, folosit ca insecticid`,
    "D"
  ),

  question(32,
    `Despre naftalină, C₁₀H₈, sunt corecte afirmațiile:
1. are formula moleculară C₁₀H₈ și două tipuri de poziții (α și β)
2. conține 19 legături σ
3. conține 10 electroni π
4. cele opt grupări –CH– sunt echivalente`,
    "A"
  ),

  question(33,
    `Sunt corecte afirmațiile:
1. benzenul are 5 derivați disubstituiți cu substituenți identici
2. cei trei dimetilbenzeni (xilenii) sunt izomeri de poziție
3. există doi trimetilbenzeni izomeri
4. există 4 compuși cu formula C₇H₇Cl care conțin un nucleu benzenic`,
    "C"
  ),

  question(34,
    `Se consideră izomerii care rezultă la clorurarea catalitică a nucleului (cu FeCl₃) pentru hidrocarburile cu formula C₈H₁₀. Sunt corecte afirmațiile:
1. etilbenzenul formează un singur derivat monoclorurat la nucleu
2. o-xilenul formează un singur derivat monoclorurat la nucleu
3. m-xilenul formează un singur derivat monoclorurat la nucleu
4. p-xilenul formează un singur derivat monoclorurat la nucleu`,
    "D"
  ),

  question(35,
    `Despre comportarea chimică a benzenului și a toluenului sunt corecte afirmațiile:
1. benzenul decolorează apa de brom și soluția neutră de KMnO₄
2. benzenul polimerizează ușor, ca alchenele
3. benzenul participă la reacții de adiție în condiții blânde
4. toluenul decolorează la rece soluția de KMnO₄ în H₂SO₄ 20%`,
    "E"
  ),

  question(36,
    `Sunt corecte afirmațiile:
1. benzenul este oxidat în ficat la acid benzoic, ușor de eliminat prin urină
2. toluenul este cancerigen, spre deosebire de benzen
3. vaporii de benzen sunt mai puțin toxici decât cei de toluen
4. nitrobenzenul, compus toxic, a fost folosit la parfumarea săpunurilor sub numele de esență de Mirban`,
    "D"
  ),

  question(37,
    `Din 7,8 t de benzen se obține stiren: alchilare cu etenă (randament 80%), apoi dehidrogenarea etilbenzenului (randament 50%). Sunt corecte afirmațiile:
1. se obțin 8,48 t de etilbenzen
2. în prima etapă se consumă 2240 kg de etenă
3. se obțin 4160 kg de stiren
4. în a doua etapă se degajă 1120 m³ de H₂ (c.n.)`,
    "A"
  ),

  question(38,
    `Se ard 1 mol de benzen și 1 mol de toluen (amestec de 170 g). Sunt corecte afirmațiile:
1. se consumă 16,5 mol O₂
2. se formează 7 mol CO₂
3. se formează 126 g de apă
4. volumul de aer (20% O₂, c.n.) necesar este 1478,4 L`,
    "B"
  ),

  question(39,
    `Sunt corecte afirmațiile:
1. naftalina are 3 derivați monoclorurați
2. naftalina are 10 derivați dicloruri izomeri
3. benzenul are 6 derivați triclorurați izomeri
4. toluenul are 6 derivați dinitrați izomeri la nucleu`,
    "C"
  ),

  question(40,
    `Se oxidează 10 mol de benzen (780 g) cu O₂, pe V₂O₅ la 500 °C, până la anhidridă maleică, cu randament 100%. Sunt corecte afirmațiile:
1. se consumă teoretic 45 mol O₂, adică 1008 L (c.n.)
2. se formează 20 mol de CO₂
3. se formează 980 g de anhidridă maleică
4. în total se formează 20 mol de apă (la oxidare și la deshidratarea acidului maleic)`,
    "E"
  )

];
