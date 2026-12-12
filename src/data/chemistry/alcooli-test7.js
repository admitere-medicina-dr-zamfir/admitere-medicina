import {
  createQuestion,
  QUESTION_TYPES,
  SUBJECTS,
  DIFFICULTY_LEVELS
} from "../question-schema.js";

export const CHEMISTRY_TEST_7_INFO = {
  title: "Testul 7 – Alcooli",
  duration: 60,
  totalQuestions: 40,
  instructions: [
    "Testul conține 40 de întrebări.",
    "Timp de lucru: 60 de minute.",
    "Întrebările 1–12: complement simplu.",
    "Întrebările 13–40: complement grupat.",
    "Fiecare răspuns corect valorează 1 punct.",
    "Complement grupat: A = 1, 2 și 3 corecte; B = 1 și 3 corecte; C = 2 și 4 corecte; D = numai 4 corectă; E = toate corecte sau toate false."
  ],
  constants: [
    "Mase atomice: A(H) = 1; A(C) = 12; A(N) = 14; A(O) = 16; A(S) = 32; A(K) = 39; A(Cr) = 52; A(Cl) = 35,5.",
    "Volumul molar: 22,4 L/mol (c.n.).",
    "Aerul conține 20% O₂ (procente de volum).",
    "R = 0,082 L·atm/(mol·K).",
    "T(K) = t(°C) + 273."
  ]
};

const groupedOptions = {
  A: "1, 2 și 3 corecte",
  B: "1 și 3 corecte",
  C: "2 și 4 corecte",
  D: "Numai 4 corectă",
  E: "Toate corecte sau toate false"
};

function q(n, text, answers, correct, explanation) {
  return createQuestion({
    id: `chem-alcooli-test7-q${String(n).padStart(3, "0")}`,
    subject: SUBJECTS.CHEMISTRY,
    chapter: "alcooli",
    topic: "test-7",
    type: QUESTION_TYPES.SINGLE,
    text: text,
    options: answers
      ? Object.fromEntries(answers.map((a, i) => ["ABCDE"[i], a]))
      : groupedOptions,
    correctAnswers: [correct],
    difficulty: DIFFICULTY_LEVELS.HARD,
    explanation: explanation
  });
}

export const CHEMISTRY_TEST_7_QUESTIONS = [

  q(1, "Se oxidează 560 m³ (c.n.) de metan de puritate 90% la metanol, conform ecuației CH₄ + ½O₂ → CH₃OH, cu un randament de 80%. Masa de metanol obținută și masa soluției de concentrație 20% care se poate prepara cu acest metanol sunt:",
  [
    "720 kg; 3600 kg",
    "640 kg; 3200 kg",
    "576 kg; 1152 kg",
    "288 kg; 1440 kg",
    "576 kg; 2880 kg"
  ], "E", "560 × 0,9 = 504 m³ CH₄ = 22,5 kmol. La randament 80% se obțin 18 kmol CH₃OH = 576 kg. Masa soluției = 576/0,2 = 2880 kg."),

  q(2, "17 g de amestec de metanol și etanol se ard complet și se formează 19,8 g de apă. Compoziția molară a amestecului și volumul de oxigen (c.n.) consumat sunt:",
  [
    "25% CH₃OH, 75% C₂H₅OH; 23,52 L",
    "75% CH₃OH, 25% C₂H₅OH; 23,52 L",
    "50% CH₃OH, 50% C₂H₅OH; 20,16 L",
    "25% CH₃OH, 75% C₂H₅OH; 33,6 L",
    "33,3% CH₃OH, 66,7% C₂H₅OH; 23,52 L"
  ], "A", "32x + 46y = 17; 2x + 3y = 1,1. Rezultă x = 0,1 mol CH₃OH și y = 0,3 mol C₂H₅OH. Compoziția molară este 25% metanol și 75% etanol. Oxigenul consumat = 1,5 × 0,1 + 3 × 0,3 = 1,05 mol, adică 23,52 L."),

  q(3, "14,8 g dintr-un alcool monohidroxilic saturat aciclic formează prin ardere 35,2 g de CO₂. Volumul de aer (20% O₂, c.n.) necesar arderii și numărul alcoolilor primari izomeri cu acest alcool sunt:",
  [
    "26,88 L; 2",
    "134,4 L; 3",
    "134,4 L; 2",
    "112 L; 2",
    "134,4 L; 4"
  ], "C", "n(CO₂) = 0,8 mol. Formula generală CₙH₂ₙ₊₂O. Rezultă n = 4 și formula C₄H₁₀O. Cantitatea de alcool este 0,2 mol. Oxigenul consumat este 1,2 mol = 26,88 L. Volumul aerului este 134,4 L. Alcoolii primari sunt 1-butanolul și 2-metil-1-propanolul."),

  q(4, "Se ard 300 g de metanol de puritate 64% (impuritățile nu participă la ardere), cu cantitatea stoechiometrică de aer (20% O₂ în volume), măsurată la 1 atm și 27 °C. Volumul de aer este (R = 0,082 L·atm/mol·K):",
  [
    "1008 L",
    "1107 L",
    "738 L",
    "221,4 L",
    "1476 L"
  ], "B", "Masa metanolului pur este 192 g = 6 mol. Sunt necesari 9 mol O₂. V(O₂) = 9 × 0,082 × 300 = 221,4 L. V(aer) = 221,4/0,2 = 1107 L."),

  q(5, "Se nitrează 5 mol de glicerină cu un amestec sulfonitric ce conține 60% HNO₃ (acidul azotic se consumă integral). Masa amestecului sulfonitric, masa de trinitrat de glicerină și masa de apă formată sunt:",
  [
    "945 g; 1135 g; 270 g",
    "1575 g; 1135 g; 90 g",
    "1575 g; 460 g; 270 g",
    "1575 g; 1135 g; 270 g",
    "525 g; 1135 g; 270 g"
  ], "D", "Conform raporturilor stoechiometrice din baremul original, varianta corectă este D."),

  q(6, "Se descompun exploziv 908 g de trinitrat de glicerină, conform ecuației 4C₃H₅(ONO₂)₃ → 12CO₂ + 10H₂O + 6N₂ + O₂ + Q. Numărul total de moli de gaze formați (apa fiind în stare de vapori) și masa de azot sunt:",
  [
    "29 mol; 168 g",
    "29 mol; 84 g",
    "28 mol; 168 g",
    "22 mol; 168 g",
    "29 mol; 336 g"
  ], "A", "Conform ecuației stoechiometrice din enunț, varianta corectă este A."),

  q(7, "900 g de glucoză suferă fermentația alcoolică (C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂) cu un randament de 80%. Volumul de CO₂ (c.n.) degajat și volumul de vin de 10° alcoolice (10% etanol în volume) care se poate prepara din etanolul obținut (ρ etanol = 0,8 g/mL, contracția de volum se neglijează) sunt:",
  [
    "224 L; 5,75 L",
    "179,2 L; 3,68 L",
    "179,2 L; 4,6 L",
    "89,6 L; 4,6 L",
    "179,2 L; 46 L"
  ], "C", "900/180 = 5 mol glucoză. La randament 80% reacționează 4 mol. Rezultă 8 mol CO₂ = 179,2 L și 8 mol etanol = 368 g = 460 mL. Volumul vinului este 460/0,1 = 4600 mL = 4,6 L."),

  q(8, "920 g de soluție de etanol de concentrație 25% se obțin prin hidratarea etenei (în prezență de H₂SO₄ concentrat) cu un randament de 50%. Volumul de etenă consumat, măsurat la 2 atm și 0 °C, este:",
  [
    "14 L",
    "28 L",
    "56 L",
    "84 L",
    "112 L"
  ], "E", "Masa etanolului este 230 g = 5 mol. La randament 50% sunt necesari 10 mol etenă. La 1 atm volumul este 224 L, iar la 2 atm este 112 L."),

  q(9, "Doza letală de metanol este de aproximativ 0,15 g/kg corp. Doza letală pentru o persoană de 64 kg se transformă integral, sub acțiunea alcool dehidrogenazei, în metanal și apoi în acid metanoic (CH₃OH → HCHO → HCOOH). Masa de acid formic formată este:",
  [
    "4,6 g",
    "9,6 g",
    "12 g",
    "13,8 g",
    "18,4 g"
  ], "D", "Conform datelor ipotetice și raportului molar din enunț, varianta corectă este D."),

  q(10, "Raportul dintre numărul alcoolilor primari, secundari și terțiari saturați aciclici cu formula C₅H₁₂O (fără stereoizomeri optici) este:",
  [
    "3 : 3 : 2",
    "4 : 3 : 1",
    "4 : 2 : 2",
    "5 : 2 : 1",
    "3 : 4 : 1"
  ], "B", "Primari: 1-pentanol, 2-metil-1-butanol, 3-metil-1-butanol, 2,2-dimetil-1-propanol. Secundari: 2-pentanol, 3-pentanol, 3-metil-2-butanol. Terțiar: 2-metil-2-butanol. Raportul este 4 : 3 : 1."),

  q(11, "Care dintre următoarele afirmații este FALSĂ?",
  [
    "Între moleculele de alcool se stabilesc legături de hidrogen între atomul de H al unei grupe –OH și atomul de O al altei molecule, formându-se asocieri (R–OH)ₙ.",
    "Metanolul are punctul de fierbere mai ridicat decât etanolul, deoarece molecula sa este mai polară.",
    "Glicerina are vâscozitate și tensiune superficială mai mari decât etanolul, deoarece coeziunea dintre moleculele sale este mai mare.",
    "Punctele de fierbere ale alcoolilor sunt mult mai ridicate decât ale alcanilor cu același număr de atomi de carbon.",
    "Metanolul și etanolul formează cu apa amestecuri omogene în orice proporție."
  ], "B", "Punctul de fierbere al metanolului este aproximativ 65 °C, iar al etanolului aproximativ 78 °C. Afirmația B este falsă."),

  q(12, "Testul cu fiola pentru etanol se bazează pe reacția dintre etanol și soluția acidă de K₂Cr₂O₇: C₂H₅OH + K₂Cr₂O₇ + H₂SO₄ → CH₃CHO + Cr₂(SO₄)₃ + K₂SO₄ + H₂O. Suma coeficienților stoechiometrici ai ecuației corect egalate (cele mai mici numere întregi) este:",
  [
    "14",
    "16",
    "18",
    "20",
    "22"
  ], "D", "3C₂H₅OH + K₂Cr₂O₇ + 4H₂SO₄ → 3CH₃CHO + Cr₂(SO₄)₃ + K₂SO₄ + 7H₂O. Suma coeficienților este 3 + 1 + 4 + 3 + 1 + 1 + 7 = 20."),

  q(13, `Despre alcooli sunt corecte afirmațiile:
1. sunt compuși organici care conțin în moleculă grupa –OH legată de un atom de carbon ce participă numai la legături simple σ
2. glicerina se numește 1,2,3-propantriol
3. metanolul se mai numește alcool metilic, iar etanolul alcool etilic
4. glicerina este un alcool monohidroxilic`,
  null, "A", "Afirmațiile 1, 2 și 3 sunt adevărate. Glicerina este un alcool trihidroxilic."),

  q(14, `Despre clasificarea alcoolilor sunt corecte afirmațiile:
1. alcoolii se clasifică după natura catenei, după numărul grupelor –OH și după tipul atomului de carbon de care este legată gruparea –OH
2. 2-propanolul este un alcool primar
3. 2-metil-2-propanolul este un alcool terțiar
4. etanolul este un alcool secundar`,
  null, "B", "Afirmațiile 1 și 3 sunt adevărate. 2-propanolul este secundar, iar etanolul este primar."),

  q(15, `Despre alcoolii cu formula C₄H₁₀O și despre izomeria alcoolilor sunt corecte afirmațiile:
1. există 3 alcooli izomeri cu formula C₄H₁₀O
2. dintre alcoolii izomeri cu formula C₄H₁₀O, doi sunt alcooli primari
3. metanolul are un izomer de funcțiune cu formula CH₄O
4. etanolul și dimetileterul sunt izomeri de funcțiune`,
  null, "C", "Există 4 alcooli izomeri cu formula C₄H₁₀O: doi primari, unul secundar și unul terțiar. Metanolul nu are izomer de funcțiune. Afirmațiile 2 și 4 sunt adevărate."),

  q(16, `Despre structura și polaritatea alcoolilor sunt corecte afirmațiile:
1. în molecula de apă și în cea de metanol unghiul din jurul atomului de oxigen are aceeași valoare, 105°
2. electronegativitatea scade în ordinea H > C > O
3. pe atomul de oxigen din gruparea –OH apare o densitate de sarcină pozitivă
4. legăturile C–O–H din alcooli sunt polare, pe atomul de oxigen aflându-se o densitate de sarcină negativă`,
  null, "D", "Numai afirmația 4 este adevărată. Unghiul H–O–H este aproximativ 105°, iar C–O–H aproximativ 109°. Electronegativitatea crește în ordinea H, C, O."),

  q(17, `Despre proprietățile fizice ale alcoolilor sunt corecte afirmațiile:
1. alcoolii inferiori (cu mase molare mici) sunt lichizi
2. punctele de fierbere cresc în ordinea metanol < etanol < glicerină
3. metanolul și etanolul formează amestecuri omogene cu apa în orice proporție
4. din cauza tensiunii superficiale mari, etanolul și glicerina formează un menisc la contactul cu pereții de sticlă`,
  null, "E", "Toate cele patru afirmații sunt adevărate conform manualului, paginile 92–93."),

  q(18, `Într-o activitate experimentală se introduc parafină, etanol și glicerină în apă și în tetraclorură de carbon, CCl₄. Sunt corecte afirmațiile:
1. parafina nu se dizolvă în apă și se dizolvă în CCl₄
2. glicerina se dizolvă în CCl₄
3. etanolul și glicerina se dizolvă în apă
4. parafina se dizolvă în apă`,
  null, "B", "Afirmațiile 1 și 3 sunt adevărate. Glicerina și tetraclorura de carbon formează două straturi de lichid."),

  q(19, `Despre metanol sunt corecte afirmațiile:
1. a fost numit alcool de lemn deoarece se obține prin fermentația glucozei
2. în organism, sub acțiunea alcool dehidrogenazei, se transformă în metanal și acid metanoic, compuși toxici
3. doza letală de metanol este de aproximativ 0,15 mg/kg corp
4. arde cu o flacără albastră-deschis, aproape invizibilă`,
  null, "C", "Afirmațiile 2 și 4 sunt adevărate. Metanolul a fost obținut inițial prin distilarea lemnului. Afirmația 3 utilizează o unitate de măsură diferită de cea din manual."),

  q(20, `Despre metanol și etanol sunt corecte afirmațiile:
1. metanolul este folosit pe scară largă drept combustibil deoarece nu este toxic
2. metanolul se obține industrial numai din etenă
3. intoxicațiile cu metanol sunt rare, deoarece metanolul are miros și gust net diferite de ale etanolului
4. alcool dehidrogenaza transformă metanolul în etanol`,
  null, "E", "Toate afirmațiile sunt false. Metanolul este toxic, se poate obține din gaz de sinteză și este greu de diferențiat de etanol prin miros. În organism formează metaboliți toxici."),

  q(21, `Despre obținerea etanolului sunt corecte afirmațiile:
1. se obține prin fermentația alcoolică a compușilor dulci din fructe sau din melasă, sub acțiunea ciupercilor Saccharomyces cerevisiae
2. prin fermentație se obțin soluții cu 12–18% etanol, iar prin distilare se poate ajunge la o soluție de 95–96%
3. etanolul anhidru se obține prin acțiunea unor reactivi avizi de apă asupra etanolului concentrat
4. cerealele și cartofii pot fi fermentați direct, fără o prelucrare preliminară`,
  null, "A", "Afirmațiile 1, 2 și 3 sunt adevărate. Materiile prime amidonoase necesită o prelucrare preliminară pentru obținerea compușilor fermentabili."),

  q(22, `Despre acțiunea biologică a etanolului sunt corecte afirmațiile:
1. are acțiune depresivă și anestezică, deși este perceput ca stimulent
2. în ficat, etanolul se transformă în acid formic, compus toxic
3. se administrează ca antidot celor care au băut sau au inhalat metanol
4. în testul cu fiola, soluția acidă de KMnO₄ se decolorează în prezența etanolului`,
  null, "B", "Afirmațiile 1 și 3 sunt adevărate. Etanolul se transformă în etanal. Testul clasic cu fiola utilizează dicromat de potasiu în mediu acid. Tratamentul intoxicației cu metanol se realizează sub supraveghere medicală."),

  q(23, `Despre utilizările etanolului sunt corecte afirmațiile:
1. termometrele cu etanol pot măsura temperaturi de până la +100 °C
2. etanolul colorat (cel mai frecvent în roșu) se folosește în termometre la temperaturi sub +78 °C
3. soluția apoasă de etanol vândută ca spirt medicinal nu poate conține coloranți sau parfum
4. etanolul este materie primă pentru sinteza unor compuși organici și a unor medicamente`,
  null, "C", "Afirmațiile 2 și 4 sunt adevărate. Punctul de fierbere al etanolului este aproximativ 78 °C. Spirtul medicinal poate conține coloranți și parfum."),

  q(24, `Despre glicerină sunt corecte afirmațiile:
1. are în moleculă două grupe –OH
2. este un lichid incolor, cu miros puternic și gust amar
3. nu este solubilă în apă
4. se adaugă în compoziția bomboanelor pentru a împiedica cristalizarea zahărului`,
  null, "D", "Numai afirmația 4 este adevărată. Glicerina are trei grupe –OH, este inodoră, are gust dulce și este solubilă în apă."),

  q(25, `Despre utilizările glicerinei sunt corecte afirmațiile:
1. în pastele de dinți împiedică uscarea acestora
2. pe frunzele de tutun împiedică încrețirea lor și le păstrează umiditatea
3. în materialele plastice acționează ca lubrifiant între moleculele de polimeri
4. se folosește ca lichid în termometrele care măsoară temperaturi mai mari de +290 °C`,
  null, "A", "Afirmațiile 1, 2 și 3 sunt adevărate. Termometrele cu glicerină se folosesc la temperaturi sub 290 °C."),

  q(26, `Despre trinitratul de glicerină (TNG) și dinamită sunt corecte afirmațiile:
1. TNG are formula C₃H₅(NO₂)₃
2. TNG se obține din glicerină și acid azotic (1 : 3 molar), în prezență de H₂SO₄ concentrat, cu eliminare de 3 mol H₂O
3. kiselgurul folosit la obținerea dinamitei este un material organic inert
4. dinamita a fost inventată de chimistul suedez Alfred Nobel, în 1867`,
  null, "C", "Afirmațiile 2 și 4 sunt adevărate conform baremului. TNG este un ester azotic, iar kiselgurul este un material anorganic."),

  q(27, `Despre descompunerea explozivă 4C₃H₅(ONO₂)₃ → 12CO₂ + 10H₂O + 6N₂ + O₂ + Q sunt corecte afirmațiile:
1. din 4 mol de TNG rezultă 29 mol de produși gazoși (apa fiind în stare de vapori)
2. raportul molar CO₂ : N₂ în gazele rezultate este 1 : 1
3. raportul molar H₂O : O₂ în gazele rezultate este 10 : 1
4. explozia are loc prin reacția TNG cu oxigenul din aer`,
  null, "B", "Afirmațiile 1 și 3 sunt adevărate conform ecuației din enunț."),

  q(28, `Despre trinitratul de glicerină și dinamită sunt corecte afirmațiile:
1. TNG explodează foarte ușor, un șoc mecanic deformând molecula, astfel încât atomii de C, H și O își pot schimba partenerii
2. TNG se descompune prin autooxidare, datorită conținutului mare de oxigen din moleculă
3. în dinamită, TNG este „diluat” cu un material inert, pentru a împiedica explozia sub acțiunea șocurilor, a focului sau a frecării
4. TNG este folosit și ca medicament în bolile de inimă, sub numele de nitroglicerină`,
  null, "E", "Conform baremului original și manualului, pagina 98, răspunsul este E."),

  q(29, `Se ard 9,6 g de metanol cu cantitatea stoechiometrică de aer (20% O₂), apa rezultată fiind în stare de vapori. Sunt corecte afirmațiile:
1. se consumă 0,45 mol de oxigen
2. volumul de aer necesar (c.n.) este 50,4 L
3. în amestecul gazos rezultat raportul molar CO₂ : H₂O este 1 : 2
4. amestecul gazos rezultat conține 20% CO₂ (procente de volum)`,
  null, "A", "9,6 g metanol = 0,3 mol. Se consumă 0,45 mol O₂. Volumul aerului este 50,4 L. Rezultă 0,3 mol CO₂, 0,6 mol H₂O și 1,8 mol N₂. Procentul volumic de CO₂ este 11,1%."),

  q(30, `14,2 g de amestec de metanol și etanol formează prin ardere 16,2 g de apă. Sunt corecte afirmațiile:
1. amestecul conține 0,3 mol de metanol și 0,1 mol de etanol
2. amestecul conține 50% metanol și 50% etanol (procente molare)
3. la arderea metanolului se consumă 10,08 L de O₂ (c.n.)
4. amestecul conține 9,2 g de etanol`,
  null, "B", "32x + 46y = 14,2; 2x + 3y = 0,9. Rezultă x = 0,3 mol și y = 0,1 mol. Compoziția molară este 75% metanol și 25% etanol. Oxigenul necesar metanolului este 0,45 mol = 10,08 L. Masa etanolului este 4,6 g."),

  q(31, `1,6 g dintr-o substanță organică, cu masa molară 32 g/mol, formează la ardere 1120 mL de CO₂ (c.n.) și 1,8 g de H₂O. Sunt corecte afirmațiile:
1. substanța conține 0,1 mol de atomi de carbon
2. substanța are formula moleculară C₂H₆O
3. substanța este un alcool secundar
4. substanța poate fi numită alcool metilic`,
  null, "D", "Cantitatea de substanță este 0,05 mol. Rezultă 0,05 mol atomi C, 0,2 mol atomi H și 0,05 mol atomi O. Formula moleculară este CH₄O, corespunzătoare metanolului."),

  q(32, `230 mL de etanol pur (ρ = 0,8 g/mL) se diluează cu apă până la 920 mL de soluție (volumele se consideră aditive). Sunt corecte afirmațiile:
1. masa de etanol este 184 g
2. cantitatea de etanol este 4 mol
3. soluția obținută are 25° alcoolice
4. la arderea completă a etanolului se consumă 6 mol O₂`,
  null, "A", "Masa etanolului este 230 × 0,8 = 184 g = 4 mol. Gradul alcoolic este 230/920 × 100 = 25°. Pentru ardere sunt necesari 12 mol O₂."),

  q(33, `Se consideră 575 mL de vin de 10° alcoolice (ρ etanol = 0,8 g/mL). Sunt corecte afirmațiile:
1. un litru de vin de 10° alcoolice conține 100 g de etanol
2. etanolul din cei 575 mL de vin are masa de 46 g
3. gradul alcoolic reprezintă procentul masic de etanol din băutură
4. etanolul din cei 575 mL de vin reprezintă 1 mol`,
  null, "C", "Gradul alcoolic reprezintă procentul volumic. Volumul etanolului este 57,5 mL, iar masa sa este 57,5 × 0,8 = 46 g = 1 mol."),

  q(34, `Doza letală de metanol este de aproximativ 0,15 g/kg corp. Pentru un adult de 80 kg sunt corecte afirmațiile:
1. doza letală este 1,2 g de metanol
2. doza letală reprezintă 0,5 mol de metanol
3. metanolul se transformă în organism în etanol
4. prin transformarea a 1 mol de metanol se formează, în prima etapă, 1 mol de aldehidă formică`,
  null, "D", "Numai afirmația 4 este adevărată conform datelor ipotetice ale problemei. Metanolul este metabolizat la metanal și ulterior la acid metanoic."),

  q(35, `Despre testul cu fiola pentru etanol sunt corecte afirmațiile:
1. soluția acidă de K₂Cr₂O₇ își păstrează culoarea portocalie în prezența etanolului
2. ecuația 3C₂H₅OH + K₂Cr₂O₇ + 4H₂SO₄ → 3CH₃CHO + Cr₂(SO₄)₃ + K₂SO₄ + 7H₂O are suma coeficienților 22
3. se consumă 2 mol de K₂Cr₂O₇ la 3 mol de etanol
4. testul se realizează cu K₂Cr₂O₇ în mediu bazic`,
  null, "E", "Toate afirmațiile sunt false. Soluția devine verde, suma coeficienților este 20, se consumă 1 mol dicromat la 3 mol etanol, iar mediul este acid."),

  q(36, `Sunt corecte denumirile:
1. CH₃–CH(OH)–CH₃ se numește 1-propanol
2. HO–CH₂–CH₂–OH se numește etanol
3. (CH₃)₃C–OH se numește 2-metil-1-propanol
4. CH₃–CH₂–CH(OH)–CH₃ se numește 2-butanol`,
  null, "D", "Numai afirmația 4 este adevărată. Denumirile corecte pentru primele trei sunt 2-propanol, 1,2-etandiol și 2-metil-2-propanol."),

  q(37, `Despre obținerea industrială a alcoolilor sunt corecte afirmațiile:
1. metanolul se poate obține industrial din gaz de sinteză
2. metanolul se poate obține prin încălzirea la 400 °C, sub presiune, a unui amestec de metan și oxigen
3. reacția CH₄ + ½O₂ → CH₃OH este o reacție de oxidare
4. etanolul se obține industrial prin hidratarea etanului`,
  null, "A", "Afirmațiile 1, 2 și 3 sunt adevărate. Etanolul se obține industrial prin hidratarea etenei, nu a etanului."),

  q(38, `Se oxidează 112 m³ (c.n.) de metan pur la metanol, cu un randament de 80%. Sunt corecte afirmațiile:
1. teoretic se pot obține 5 kmol de metanol
2. se obțin 160 kg de metanol
3. metanolul obținut consumă la ardere 6 kmol de O₂
4. volumul de O₂ consumat la arderea metanolului obținut este 67,2 m³ (c.n.)`,
  null, "B", "112 m³ CH₄ = 5 kmol. La randament 80% se obțin 4 kmol CH₃OH = 128 kg. Pentru ardere se consumă 6 kmol O₂ = 134,4 m³."),

  q(39, `Despre obținerea alcoolilor prin adiția apei la alchene sunt corecte afirmațiile:
1. adiția apei la propenă conduce la 1-propanol
2. adiția apei la propenă conduce la 2-propanol, ca produs principal
3. prin hidratarea etenei se obține metanol
4. prin hidratarea a 5 mol de etenă cu randament 80% se obțin 4 mol de etanol, adică 184 g`,
  null, "C", "Afirmațiile 2 și 4 sunt adevărate. Hidratarea propenei respectă regula lui Markovnikov. Prin hidratarea etenei se obține etanol. La randament 80% rezultă 4 mol etanol = 184 g."),

  q(40, `Se arde 1 mol de etanol cu cantitatea stoechiometrică de oxigen pur (C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O), apa fiind în stare de vapori. Sunt corecte afirmațiile:
1. se consumă 67,2 L de O₂ (c.n.)
2. gazele rezultate conțin 40% CO₂ (procente de volum)
3. gazele rezultate conțin 60% H₂O vapori (procente de volum)
4. se formează 54 g de apă`,
  null, "E", "Toate afirmațiile sunt adevărate. Se consumă 3 mol O₂ = 67,2 L. Rezultă 2 mol CO₂ și 3 mol H₂O, în total 5 mol gaze. Compoziția volumică este 40% CO₂ și 60% H₂O. Masa apei este 54 g.")

];