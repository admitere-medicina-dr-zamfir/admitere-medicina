import {
  createQuestion,
  QUESTION_TYPES,
  SUBJECTS,
  DIFFICULTY_LEVELS
} from "../question-schema.js";

export const BIOLOGY_TEST_11_INFO = {
  title: "Testul 11 – Aparatul digestiv",
  duration: 60,
  totalQuestions: 60,
  instructions: [
    "Timp de lucru: 60 de minute. 60 de întrebări – 1 punct fiecare.",
    "Întrebările 1–18: COMPLEMENT SIMPLU.",
    "Întrebările 19–60: COMPLEMENT GRUPAT.",
    "A = 1, 2 și 3 corecte; B = 1 și 3 corecte; C = 2 și 4 corecte; D = numai 4 corectă; E = toate corecte sau toate false."
  ]
};

const groupedOptions = {
  A: "1, 2 și 3 corecte",
  B: "1 și 3 corecte",
  C: "2 și 4 corecte",
  D: "Numai 4 corectă",
  E: "Toate corecte sau toate false"
};


function q(n, text, answers, correct, image = null) {
  return {
    ...createQuestion({
      id: `bio-aparatul-digestiv-test11-q${String(n).padStart(3, "0")}`,
      subject: SUBJECTS.BIOLOGY,
      chapter: "aparatul-digestiv",
      topic: "test-11",
      type: QUESTION_TYPES.SINGLE,
      text: text,
      options: answers
        ? Object.fromEntries(answers.map((a, i) => ["ABCDE"[i], a]))
        : groupedOptions,
      correctAnswers: [correct],
      difficulty: DIFFICULTY_LEVELS.HARD,
      explanation: ""
    }),
    image: image
  };
}


export const BIOLOGY_TEST_11_QUESTIONS = [

q(1, "Într-un interval de 24 de ore ajung în colon 1 500 mL de chim. Știind că doar 80–200 mL se pierd prin materiile fecale, cantitatea de lichid reabsorbită la acest nivel este cuprinsă între:", [
"80 și 200 mL",
"1 300 și 1 420 mL",
"1 500 mL exact",
"1 220 și 1 300 mL",
"2 000 și 3 000 mL"
], "B"),

q(2, "Un pacient cu obstrucție completă a căii biliare principale (bila nu mai ajunge în duoden) ingeră zilnic 150 g de lipide. Conform datelor din manual privind absența sărurilor biliare din intestin, pierderea fecală de lipide este de aproximativ:", [
"6 g",
"40 g",
"90 g",
"60 g",
"150 g"
], "D"),

q(3, "Mucoasa intestinului subțire prezintă aproximativ 5 milioane de vilozități care realizează o suprafață de absorbție de 50 m². Pe baza acestor date, suprafața medie corespunzătoare unei vilozități este de:", [
"aproximativ 10 mm² (10⁻⁵ m²)",
"aproximativ 100 mm²",
"aproximativ 1 mm²",
"aproximativ 0,1 mm²",
"aproximativ 250 mm²"
], "A"),

q(4, "Un copil are un deficit congenital de enterokinază (enzima care transformă tripsinogenul în tripsină). Care dintre următoarele afirmații este corectă, având în vedere modul de secreție al enzimelor pancreatice?", [
"nu se mai poate activa nicio enzimă pancreatică",
"amilaza pancreatică devine inactivă, fiind secretată ca proenzimă",
"amilaza și lipazele pancreatice rămân funcționale, fiind secretate în formă activă, iar activarea chimotripsinogenului depinde de tripsină",
"chimotripsinogenul se activează independent de tripsină, sub acțiunea HCl",
"tripsinogenul nu se mai poate activa în niciun fel, deoarece autocataliza nu există"
], "C"),

q(5, "Un calcul se blochează la nivelul sfincterului Oddi, în zona în care canalul coledoc și canalul pancreatic principal se deschid împreună în duoden. Care este asocierea cea mai probabilă de consecințe?", [
"creșterea digestiei lipidelor, prin acumularea bilei în duoden",
"acidifierea conținutului duodenal, prin exces de suc pancreatic",
"scăderea secreției de colecistokinină, deoarece lipidele nu mai sunt digerate",
"blocarea absorbției aminoacizilor prin vena portă",
"scăderea digestiei și absorbției lipidelor și a vitaminelor liposolubile, cu risc de inflamație pancreatică prin retenția sucului pancreatic"
], "E"),


q(6, "Care dintre următoarele succesiuni redă corect, de la exterior spre lumen, straturile peretelui stomacului (inclusiv musculatura), așa cum se vede în figura de mai jos?", [
  "peritoneu – strat circular (4) – strat longitudinal (3) – strat oblic (5) – mucoasă (8) – submucoasă (9)",
  "peritoneu – strat oblic (5) – strat circular (4) – strat longitudinal (3) – submucoasă (9) – mucoasă (8)",
  "peritoneu – strat longitudinal (3) – strat oblic (5) – strat circular (4) – submucoasă (9) – mucoasă (8)",
  "peritoneu – strat longitudinal (3) – strat circular (4) – strat oblic (5) – submucoasă (9) – mucoasă (8)",
  "peritoneu – submucoasă (9) – strat longitudinal (3) – strat circular (4) – strat oblic (5) – mucoasă (8)"
], "D", "../images/aparatul-digestiv/stomac.png"),



q(7, "Peritoneul acoperă doar fața anterioară a următoarelor segmente ale intestinului gros:", [
"cecul și colonul sigmoid",
"colonul ascendent și colonul descendent",
"colonul transvers și colonul sigmoid",
"colonul ascendent și colonul transvers",
"cecul și colonul descendent"
], "B"),

q(8, "O moleculă de glucoză provenită din amidonul unei mese este absorbită în enterocitul unei vilozități din jejun. Care este traseul cel mai probabil până la atriul drept?", [
"capilarele vilozității → venulă → vena mezenterică superioară → vena portă → sinusoidele hepatice → vena centrolobulară → venele hepatice → vena cavă inferioară",
"chiliferul central → vase limfatice → ductul toracic → ficat → atriul drept",
"venulă → vena portă → vena centrolobulară → sinusoidele hepatice → venele hepatice → vena cavă inferioară",
"venulă → artera hepatică → sinusoidele hepatice → vena cavă inferioară",
"venulă → vena mezenterică superioară → vena cavă inferioară, fără trecere prin ficat"
], "A"),

q(9, "Un pacient suferă o rezecție a ileonului terminal. Pe termen lung, este de așteptat:", [
"anemie prin deficit de fier, deoarece fierul se absoarbe exclusiv în ileon",
"creșterea absorbției lipidelor, deoarece sărurile biliare rămân mai mult în intestin",
"malabsorbția vitaminei B12 și pierderea fecală a sărurilor biliare, cu steatoree",
"absența digestiei amidonului, deoarece amilaza este secretată în ileon",
"deficit de pepsinogen și hipoaciditate gastrică"
], "C"),

q(10, "Într-o situație ipotetică, transmisia parasimpatică spre glandele salivare este blocată complet, iar cea simpatică rămâne intactă. Saliva secretată va fi:", [
"abundentă, apoasă, bogată în electroliți și săracă în proteine",
"complet absentă",
"abundentă și bogată în proteine",
"identică cu cea de repaus, deoarece secreția salivară este exclusiv hormonală",
"în volum mic și cu un conținut crescut de proteine"
], "E"),

q(11, "Care dintre următoarele afirmații privind deglutiția este corectă?", [
"peristaltismul primar al esofagului este coordonat de sistemul nervos enteric al esofagului",
"timpul faringian este voluntar și poate fi oprit oricând",
"centrul deglutiției stimulează centrul respirator bulbar în timpul timpului faringian",
"în timpul faringian, bolul stimulează receptori din jurul intrării în faringe, iar răspunsul automat durează 1–2 secunde, previne pătrunderea alimentelor în trahee și este însoțit de inhibarea centrului respirator bulbar",
"sfincterul esofagian inferior rămâne relaxat permanent, pentru a permite refluxul"
], "D"),

q(12, "După o vagotomie (secționarea fibrelor vagale care inervează stomacul), în secreția gastrică se constată:", [
"dispariția tuturor fazelor secreției, inclusiv a celei intestinale",
"abolirea fazei cefalice, reducerea parțială a celei gastrice (componenta reflexă vagală) și păstrarea mecanismului umoral al gastrinei",
"abolirea numai a fazei intestinale",
"creșterea fazei cefalice, prin compensare",
"nicio modificare, deoarece secreția gastrică este exclusiv hormonală"
], "B"),

q(13, "Un pancreas are masa de 80 g. Considerând că insulele Langerhans reprezintă 1–3 % din volumul glandei (și neglijând diferențele de densitate), masa țesutului endocrin este de:", [
"0,8–2,4 g",
"8–24 g",
"2,4–8 g",
"0,08–0,24 g",
"24–48 g"
], "A"),

q(14, "Ampula rectală are 10–12 cm lungime, iar canalul anal are 3 cm lungime. Lungimea totală a rectului (ampulă + canal anal) este de aproximativ:", [
"10–12 cm",
"15–20 cm",
"13–15 cm",
"8–9 cm",
"21–23 cm"
], "C"),

q(15, "Un pacient cu ciroză hepatică prezintă hipertensiune portală și dilatarea venelor submucoase ale rectului (hemoroizi). Explicația corectă este:", [
"venele rectale se varsă exclusiv în vena cavă inferioară, deci nu pot fi influențate de ficat",
"ciroza scade presiunea din vena portă, iar sângele stagnează în rect",
"hemoroizii sunt dilatări ale arterelor submucoase rectale",
"hemoroizii apar prin dilatarea plexului nervos Auerbach",
"venele rectale superioare sunt tributare sistemului port, iar cele mijlocii și inferioare drenează în sistemul cav; când sângele portal nu mai străbate ficatul, el se deviază prin aceste anastomoze și dilată venele submucoase rectale"
], "E"),

q(16, "Un adult nu produce lactază la nivelul marginii în perie a enterocitelor. După ingestia de lapte este de așteptat:", [
"lactoza nehidrolizată rămâne în lumen, reține apă osmotic și este fermentată de flora colonului, cu diaree și gaze",
"lactoza este absorbită intactă prin vena portă și hidrolizată în ficat",
"lactoza este hidrolizată de amilaza salivară, deci nu apar tulburări",
"lactoza este absorbită sub formă de chilomicroni, prin chiliferul central",
"apare coagularea laptelui în stomac, prin acțiunea labfermentului, care blochează evacuarea gastrică"
], "A"),

q(17, "O substanță absorbită la nivelul intestinului subțire NU ajunge pe cale directă, prin vena portă, la ficat:", [
"glucoza din amidon",
"vitamina E dizolvată în uleiul alimentar",
"vitamina C",
"aminoacizii rezultați din digestia proteinelor",
"dipeptidele și tripeptidele, înainte de hidroliza lor în enterocit"
], "B"),

q(18, "Un pacient are o secreție crescută de aldosteron. La nivelul colonului, efectul principal este:", [
"scăderea absorbției de sodiu și clor, cu pierdere de apă prin fecale",
"creșterea absorbției de potasiu",
"oprirea mișcărilor de amestec (haustrațiile)",
"creșterea absorbției de sodiu și clor (cu apa) și a secreției de potasiu",
"creșterea capacității colonului de a absorbi apă la peste 10 L/zi"
], "D"),

q(19, `Cavitatea bucală și limba:
1. palatul moale (valul palatin) prezintă în centru lueta, iar lateral se află amigdalele palatine
2. planșeul bucal este format din cei doi mușchi milohioidieni, sub care se află mușchiul digastric
3. corpul limbii este separat de rădăcină prin șanțul terminal, în formă de „V”
4. mușchii limbii sunt inervați de nervul facial`, null, "A"),

q(20, `Dinții:
1. dentiția temporară numără 20 de dinți, iar cea permanentă 32
2. la nivelul coroanei, dentina este acoperită de cement
3. pulpa dentară conține țesut conjunctiv, vase și nervi
4. colul este porțiunea dintelui inclusă în alveolă`, null, "B"),

q(21, `Faringele și esofagul:
1. faringele are forma unui jgheab deschis posterior, cu lungimea de 15 cm
2. orificiul trompei lui Eustachio se află pe peretele lateral al nazofaringelui
3. esofagul se întinde de la C6 la cardia și are aproximativ 15 cm
4. mușchii faringelui sunt striați și se grupează în constrictori și ridicători`, null, "C"),

q(22, `Esofagul:
1. în treimea inferioară musculatura este striată
2. peristaltismul primar este coordonat de sistemul nervos enteric al esofagului
3. mucoasa are epiteliu cilindric simplu
4. peristaltismul secundar este declanșat de prezența alimentelor în esofag și este coordonat de sistemul nervos enteric`, null, "D"),

q(23, `Saliva:
1. se secretă zilnic 800–1 500 mL
2. conține 99,5 % apă și 0,5 % reziduu uscat, din care 0,2 % substanțe anorganice și 0,3 % substanțe organice
3. K⁺ este singurul electrolit major a cărui concentrație o depășește pe cea din plasma sangvină
4. lizozimul are rol bactericid`, null, "E"),

q(24, `Glandele salivare mari:
1. glanda parotidă este situată sub planșeul bucal
2. canalul glandei parotide se deschide în vestibulul bucal, în dreptul molarului II superior
3. glanda sublinguală este cea mai voluminoasă dintre glandele salivare
4. glanda submandibulară este situată sub planșeul bucal, iar canalul ei se deschide sub limbă`, null, "C"),

q(25, `Reglarea secreției salivare:
1. receptorii a căror stimulare determină salivația se află mai ales în mucoasa linguală, bucală și faringiană
2. impulsurile ajung la nucleul salivator inferior (substanța reticulată bulbară) și la cel superior (substanța reticulată pontină)
3. existența reflexelor condiționate arată influența scoarței cerebrale asupra secreției salivare
4. stimularea simpatică determină secreția unui volum mare de salivă apoasă, săracă în proteine`, null, "A"),

q(26, `Lucrarea practică privind digestia amidonului cu amilază salivară:
1. culoarea albastră inițială se datorează iodurii de amidon
2. amilaza salivară continuă digestia amidonului în stomac, la pH-ul optim de 1–2,5
3. prin fierbere amilaza se inactivează, iar culoarea redevenită după răcire nu se mai modifică în timp
4. produsul final al acțiunii amilazei salivare este glucoza`, null, "B"),

q(27, `Deglutiția și legăturile ei cu sistemul nervos și respirator:
1. centrul deglutiției se află în nucleii proprii ai mezencefalului
2. timpul faringian durează 10–20 de secunde
3. timpul bucal este involuntar și nu poate fi controlat
4. centrul deglutiției inhibă specific centrul respirator bulbar pe durata deglutiției`, null, "D"),

  q(28, `În figura de mai jos, cifrele indică: 16 – cardia, 17 – esofag, 12 – sfincter piloric, 10 – antru piloric, 5 – mușchi oblic, 13 – duoden.
1. cardia (16) este orificiul prin care esofagul (17) se deschide în stomac
2. sfincterul piloric (12) rezultă dintr-o concentrare de fibre musculare circulare
3. mușchiul oblic (5) este cel mai profund strat muscular al peretelui gastric
4. antrul piloric (10) este situat între cardia și fundul stomacului`, null, "A", "../images/aparatul-digestiv/stomac.png"),
q(29, `Stomacul – anatomie și structură:
1. se proiectează în hipocondrul drept
2. cardia comunică stomacul cu duodenul
3. de pe mica curbură peritoneul se reflectă pe diafragmă și pe colonul transvers
4. glandele din regiunea pilorică secretă mucus, iar celulele G ale antrului eliberează gastrină`, null, "D"),

q(30, `Secreția gastrică:
1. labfermentul este secretat și la adult și coagulează laptele
2. pH-ul sucului gastric la adult este cuprins între 4 și 5
3. factorul intrinsec este secretat de glandele pilorice
4. lipaza gastrică hidrolizează eficient toate lipidele ingerate, indiferent de forma lor`, null, "E"),
q(31, "Acidul clorhidric gastric:\n1. facilitează absorbția fierului prin reducerea Fe³⁺ la Fe²⁺\n2. secreția sa este inhibată de gastrină\n3. activează pepsinogenul\n4. pepsina are pH optim de acțiune între 6 și 7", null, "B"),

q(32, "Enzimele și mucusul gastric:\n1. pepsinogenul se activează numai sub acțiunea enterokinazei\n2. pepsinogenul este activat de contactul cu HCl sau cu pepsina anterior formată\n3. mucusul este un lipid care protejează mucoasa gastrică\n4. pepsina este activă în mediu acid (pH optim 1,8–3,5)", null, "C"),

q(33, "Motilitatea gastrică:\n1. contracțiile peristaltice se inițiază în regiunea pilorică\n2. retropulsia propulsează conținutul gastric spre esofag, prin cardia\n3. forța contracțiilor peristaltice este controlată de secretină și colecistokinină\n4. relaxarea receptivă permite stocarea alimentelor în stomac", null, "D"),

q(34, "Fazele secreției gastrice:\n1. în faza cefalică, stimularea vagală produce aproape jumătate din secreția gastrică a unei mese\n2. în faza gastrică, secreția este stimulată de distensie și de produșii digestiei (aminoacizi și peptide), prin gastrină\n3. în faza intestinală, cantitatea secretată este foarte redusă\n4. faza cefalică este independentă de integritatea fibrelor vagale", null, "A"),

q(35, "Duodenul și pancreasul:\n1. duodenul este fix, în formă de potcoavă, și conține capul pancreasului\n2. canalul Wirsung este canalul pancreatic accesor\n3. la locul de deschidere al coledocului și al canalului pancreatic principal se află sfincterul Oddi\n4. insulele Langerhans sunt mai numeroase în capul pancreasului", null, "B"),


  q(36, `În figura de mai jos, cifrele indică: 3 – coada pancreasului, 5 – canale pancreatice, 6 – capul pancreasului, 7 – sfincter Oddi, 8 – duoden, 9 – vezica biliară, 10 – canal cistic.
1. cifra 5 indică un singur canal pancreatic, cel principal (Wirsung)
2. cifra 7 indică sfincterul Oddi, de la deschiderea în duoden a canalului coledoc și a celui pancreatic principal
3. vezica biliară (9) comunică direct cu duodenul prin canalul cistic (10)
4. capul pancreasului (6) este înconjurat de duoden (8)`, null, "C", "../images/aparatul-digestiv/pancreas.png"),


q(37, "Sucul pancreatic – enzime:\n1. amilaza pancreatică este secretată sub formă de proenzimă\n2. tripsinogenul este activat de chimotripsină\n3. lipazele pancreatice sunt secretate inactiv și se activează în duoden\n4. inhibitorul tripsinei este secretat de aceleași celule și odată cu proenzimele și protejează pancreasul de autodigestie", null, "D"),

q(38, "Sucul pancreatic – compoziție și acțiune:\n1. celulele ductale secretă zilnic 1 200–1 500 mL de suc pancreatic, bogat în HCO₃⁻\n2. Na⁺ și K⁺ se găsesc în aceeași concentrație ca în plasmă\n3. amilaza pancreatică hidrolizează glicogenul și amidonul, cu excepția celulozei, până la stadiul de dizaharide\n4. enzimele care hidrolizează esteri insolubili în apă necesită prezența sărurilor biliare", null, "E"),

q(39, "Ficatul – anatomie:\n1. se proiectează în hipocondrul drept și în epigastru\n2. pe fața superioară, ligamentul suspensor (falciform) separă lobul stâng de cel drept\n3. prin hilul ficatului intră artera hepatică, vena portă și nervii hepatici, iar ies limfaticele și căile biliare\n4. șanțul longitudinal drept conține, anterior, vena cavă inferioară și, posterior, vezica biliară", null, "A"),

q(40, "Lobulul hepatic:\n1. sinusoidele sunt locul de joncțiune a sângelui arterial cu cel portal\n2. vena centrolobulară se varsă în ramurile venei porte\n3. celula hepatică are un pol vascular (spre sinusoide) și un pol biliar (spre canaliculul biliar)\n4. venele hepatice părăsesc ficatul prin hil", null, "B"),

q(41, "Vascularizația ficatului:\n1. artera hepatică este ramură a arterei mezenterice superioare\n2. vena portă începe prin capilare la nivelul tubului digestiv și se termină prin capilare (sinusoide) în ficat\n3. vascularizația nutritivă a ficatului este realizată de vena portă\n4. sângele din sinusoide este drenat de venele centrolobulare spre venele hepatice, tributare venei cave inferioare", null, "C"),

q(42, "Căile biliare:\n1. canalul hepatic comun se formează din unirea canalului cistic cu canalul coledoc\n2. canalul cistic are aproximativ 6 cm\n3. vezica biliară sintetizează bila\n4. canalul coledoc începe în locul în care, în canalul hepatic comun, se deschide canalul cistic", null, "D"),

q(43, "Bila:\n1. conține enzime digestive (amilază și lipază biliară)\n2. sărurile biliare sunt liposolubile și se absorb în duoden\n3. sărurile biliare se reabsorb activ în jejunul proximal\n4. evacuarea bilei este stimulată în principal de secretină, care determină contracția sfincterului Oddi", null, "E"),

q(44, "Secreția biliară:\n1. acizii biliari sunt sintetizați în hepatocite din colesterol, prin combinare cu anumiți aminoacizi și cu Na⁺\n2. bilirubina și biliverdina sunt metaboliți ai hemoglobinei și conferă bilei culoarea galbenă\n3. bila se secretă continuu (250–1 100 mL/zi) și se depozitează în vezica biliară în perioadele interdigestive\n4. colecistokinina determină contracția sfincterului Oddi și relaxarea vezicii biliare", null, "A"),

q(45, "Evacuarea bilei:\n1. stimularea simpatică produce contracția veziculei biliare și relaxarea sfincterului Oddi\n2. stimularea vagală produce contracția musculaturii veziculare și relaxarea sfincterului Oddi\n3. colecistokinina este eliberată de celulele mucoasei gastrice\n4. colecistokinina este eliberată de mucoasa duodenală, ca răspuns, în principal, la prezența în duoden a produșilor digestiei lipidelor", null, "C"),


  q(46, `Digestia și absorbția lipidelor, conform figurii de mai jos:
1. prima etapă este hidroliza trigliceridelor (2) sub acțiunea lipazei (7), până la acizi grași liberi (9) și monogliceride (8)
2. miceliile mixte (10), formate din acizi grași liberi (9) și monogliceride (8), nu conțin săruri biliare
3. chilomicronii trec direct în capilarul sangvin al vilozității
4. trigliceridele, fosfolipidele și colesterolul se combină în enterocit cu proteine, formând chilomicroni, care trec în chiliferul central`, null, "D", "../images/aparatul-digestiv/digestia-lipidelor.png"),
q(47, "Intestinul subțire – motilitate:\n1. jejuno-ileonul descrie 14–16 anse și este legat de peretele posterior al abdomenului prin mezenter\n2. contracțiile de amestec fragmentează chimul de 8–12 ori pe secundă\n3. timpul de trecere a chimului de la pilor până la valva ileocecală este de 3–5 ore\n4. undele peristaltice se deplasează mai rapid în intestinul terminal decât în cel proximal", null, "B"),

q(48, "Absorbția intestinală:\n1. aminoacizii și monozaharidele ajung la ficat prin vena portă, iar lipidele trec în circulația limfatică\n2. fierul se absoarbe în jejun și ileon; Fe²⁺ se absoarbe mai ușor decât Fe³⁺, iar vitamina C favorizează absorbția\n3. calciul se absoarbe cu ajutorul unui transportor legat de membrana celulară și activat de vitamina D\n4. apa se absoarbe pasiv, izoosmotic, ca urmare a gradientului osmotic creat de absorbția electroliților și a substanțelor nutritive", null, "E"),


  q(49, `În figura de mai jos, cifrele indică: 6 – valvula ileocecală, 8 – tenii, 9 – haustre, 10 – apendice epiploice, 12 – apendice vermiform, 13 – cec.
1. cifra 8 indică benzi musculare longitudinale (tenii)
2. cifra 9 indică saci formați prin proiectarea în afară a zonelor nestimulate ale peretelui colic (haustre)
3. cifra 10 indică apendicele epiploice, formațiuni adipoase
4. cifra 6 indică valvula care separă colonul transvers de cec`, null, "A", "../images/aparatul-digestiv/intestin-gros.png"),


q(50, "Intestinul gros – anatomie:\n1. cecul ocupă fosa iliacă stângă\n2. orificiul apendiculo-cecal se află deasupra orificiului ileo-cecal\n3. flexura colică stângă se află în dreptul ficatului\n4. calibrul intestinului gros crește de la cec spre anus", null, "E"),

q(51, "Fiziologia colonului:\n1. haustrațiile se realizează prin contracții combinate ale musculaturii circulare și longitudinale colice\n2. mișcările în masă apar continuu, la fiecare 2 minute\n3. din 1 500 mL de chim, doar 80–200 mL se pierd prin fecale\n4. potasiul este absorbit în colon, sub controlul aldosteronului", null, "B"),

q(52, "Rectul și canalul anal:\n1. sfincterul anal intern este format din fibre musculare striate\n2. sfincterul anal extern este format din fibre musculare striate, aflate sub control voluntar\n3. mucoasa canalului anal are, pe toată lungimea, epiteliu cilindric simplu\n4. dilatarea venelor submucoase bogate din această regiune duce la formarea hemoroizilor", null, "C"),

q(53, "Defecația:\n1. fecalele sunt propulsate direct în canalul anal de contracția colonului ascendent\n2. defecația este exclusiv voluntară și nu implică niciun reflex intrinsec\n3. dacă defecația nu se produce, sfincterul anal intern se relaxează, iar rectul se contractă\n4. prevenirea sau permiterea defecației se face prin stimuli voluntari, trimiși pe calea nervilor rușinoși, care determină contracția, respectiv dilatarea sfincterului anal extern", null, "D"),

q(54, "Pancreasul – structură și funcție:\n1. insulele Langerhans reprezintă aproximativ 30 % din volumul glandei\n2. celulele β ale insulelor secretă glucagon\n3. capul pancreasului este legat de splină printr-un ligament\n4. insulele Langerhans sunt mai numeroase în capul pancreasului decât în coadă", null, "E"),

q(55, "Igienă și patologie:\n1. în apariția cariilor, frecvența ingestiei de carbohidrați contează mai mult decât cantitatea totală\n2. stomatita reprezintă inflamația mucoasei stomacului\n3. folosirea apei care conține cantități mici de fluor face smalțul mai rezistent\n4. ocluzia intestinală este o afecțiune benignă care nu necesită intervenție urgentă", null, "B"),

q(56, "Patologia digestivă:\n1. ciroza hepatică este o inflamație acută a ficatului, fără modificări ale structurii organului\n2. litiaza biliară este mai frecventă la femei, la obezi și la persoanele cu diete dezechilibrate\n3. constipația habituală se corectează prin reducerea consumului de fibre vegetale\n4. pancreatita poate surveni la cei cu alcoolism cronic sau cu litiază biliară", null, "C"),

q(57, "Legături cu sângele și vitaminele:\n1. factorul intrinsec, secretat de glandele oxintice, este necesar absorbției ileale a vitaminei B12\n2. bilirubina este un metabolit al hemoglobinei, excretat prin bilă\n3. obstrucția biliară prelungită poate produce tulburări de coagulare, prin malabsorbția vitaminei K\n4. vitamina K este o vitamină hidrosolubilă", null, "A"),

q(58, "Legături cu metabolismul glucidic și cu glandele endocrine:\n1. glucoza absorbită ajunge prin vena portă la ficat, unde poate fi depozitată sub formă de glicogen\n2. glucagonul, secretat de celulele α ale insulelor Langerhans, stimulează glicogenoliza hepatică\n3. insulina, secretată de celulele β, scade glicemia\n4. pancreasul este o glandă mixtă, cu secreție atât exocrină, cât și endocrină", null, "E"),

q(59, "Absorbția – afirmații referitoare la nutrimente:\n1. lipidele se absorb prin transport activ Na-dependent\n2. aminoacizii părăsesc enterocitul prin chiliferul central\n3. vitaminele hidrosolubile se absorb în micelii, împreună cu lipidele\n4. absorbția calciului este activată de vitamina K", null, "E"),

q(60, "Legături cu aparatul circulator:\n1. artera hepatică este ramură a trunchiului celiac\n2. vena portă se formează prin confluența venei splenice cu vena mezenterică superioară\n3. sângele din venele hepatice se varsă în vena cavă inferioară\n4. sângele din vena splenică ajunge la ficat înainte de a ajunge la inimă", null, "E")

];