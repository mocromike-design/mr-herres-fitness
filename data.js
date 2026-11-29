// Mr. Herres Trainingsapp - Dataset (Trainingsschema II — Geoptimaliseerd ULPPL)
window.HERRES_DATA = {
  "app_naam": "Mr. Herres Trainingsapp",
  "programma_titel": "5-Daags Kracht- & Hypertrofieprogramma • ULPPL",
  "programma_subtitel": "Doorlopende 2-wekencyclus (Week 1 & Week 2) met vaste doel-herhalingen, volledig gebalanceerd armvolume en minimale onderrugbelasting.",
  "richtlijnen": {
    "cyclus": "Wissel doorlopend Week 1 (Schema A) en Week 2 (Schema B) met elkaar af, met het weekend als vaste rustdagen.",
    "opbouw": "Haal je bij een oefening in alle voorgeschreven sets het doelgetal (bijvoorbeeld 4 × 8) met gecontroleerde techniek en voel je dat je meer aankunt? Verhoog dan de eerstvolgende keer dat die week terugkomt het gewicht met de kleinste stap (+2,5 kg aan de stang of één stapje op het blok).",
    "techniek": "Na een gewichtsverhoging is het normaal dat je in set 1 en 2 het doelgetal haalt, maar in set 3 of 4 op 6 of 7 herhalingen stopt. Stop de set zodra je techniek minder wordt en ga nooit vanuit je onderrug trekken om de laatste herhaling te forceren. Laat dit gewicht staan totdat je er in alle sets weer strak het doelgetal mee haalt.",
    "deload": "Een verplichte deload om de 4 weken is niet nodig. Neem pas één rustigere herstelweek (~20% minder gewicht en 1 set minder per oefening) als je merkt dat gewrichten zeuren, je slaap achteruitgaat of je een hele week nergens meer vooruitkomt."
  },
  "dagen": [
    { "id": "MA-1", "type": "Upper", "label": "MA-1 — Upper (Week 1 • Schema A)", "focus": "Borst, Rug, Schouders & Biceps" },
    { "id": "DI-1", "type": "Lower", "label": "DI-1 — Lower (Week 1 • Schema A)", "focus": "Squat-kracht & Ondersteunde Benen" },
    { "id": "WO-1", "type": "Push", "label": "WO-1 — Push (Week 1 • Schema A)", "focus": "Borst, Schouders & Triceps" },
    { "id": "DO-1", "type": "Pull", "label": "DO-1 — Pull (Week 1 • Schema A)", "focus": "Rug, Achterkant Schouders, Biceps & Grip" },
    { "id": "VR-1", "type": "Lower", "label": "VR-1 — Lower (Week 1 • Schema A)", "focus": "Unilateraal & Isolatie" },
    { "id": "MA-2", "type": "Upper", "label": "MA-2 — Upper (Week 2 • Schema B)", "focus": "Kracht Focus & Triceps" },
    { "id": "DI-2", "type": "Lower", "label": "DI-2 — Lower (Week 2 • Schema B)", "focus": "Hinge-kracht & Ondersteunde Quads" },
    { "id": "WO-2", "type": "Push", "label": "WO-2 — Push (Week 2 • Schema B)", "focus": "Borst, Schouders & Dips" },
    { "id": "DO-2", "type": "Pull", "label": "DO-2 — Pull (Week 2 • Schema B)", "focus": "Unilaterale Rug, Biceps & Decompressie" },
    { "id": "VR-2", "type": "Lower", "label": "VR-2 — Lower (Week 2 • Schema B)", "focus": "Hypertrofie met Rugsteun" }
  ],
  "schema": [
    // ==========================================
    // WEEK 1 — SCHEMA A
    // ==========================================

    // MA-1 — Upper (Borst, Rug, Schouders & Biceps)
    {
      "id": "ex_1",
      "dag": "MA-1",
      "oefening": "Barbell Bench Press",
      "sets": 4,
      "reps": "8",
      "doelwit": "Borst (Compleet)",
      "foto": "Barbell Bench Press.jpg",
      "beschrijving_kort": "Borst (Compleet) — Houd schouderbladen naar achteren getrokken en laat de stang gecontroleerd zakken tot het midden van je borst."
    },
    {
      "id": "ex_53",
      "dag": "MA-1",
      "oefening": "Chest-Supported Row (Machine of DB op schuine bank)",
      "sets": 4,
      "reps": "8",
      "doelwit": "Rug dikte",
      "foto": "Chest-Supported Row.jpg",
      "beschrijving_kort": "Rug dikte (0% onderrugbelasting) — Druk je borst stevig tegen de schuine bank of het borstkussen en trek krachtig vanuit je rug."
    },
    {
      "id": "ex_3",
      "dag": "MA-1",
      "oefening": "Seated Dumbbell Press (met rugleuning)",
      "sets": 3,
      "reps": "10",
      "doelwit": "Schouders",
      "foto": "Seated Dumbbell Press.jpg",
      "beschrijving_kort": "Schouders (Bankje op ~75° voor rechte rug) — Druk de dumbbells gecontroleerd omhoog zonder je onderrug hol te trekken."
    },
    {
      "id": "ex_4",
      "dag": "MA-1",
      "oefening": "Lat Pulldown (Brede grip)",
      "sets": 3,
      "reps": "10",
      "doelwit": "Rug wijdte",
      "foto": "Lat Pulldown.jpg",
      "beschrijving_kort": "Rug wijdte — Trek de stang naar je bovenborst en focus op het omlaag knijpen van je schouderbladen."
    },
    {
      "id": "ex_5",
      "dag": "MA-1",
      "oefening": "Barbell (of EZ-Bar) Bicep Curls",
      "sets": 3,
      "reps": "12",
      "doelwit": "Biceps",
      "foto": "Barbell Bicep Curls.jpg",
      "beschrijving_kort": "Biceps (Romp stilhouden, niet achterover leunen) — Houd je ellebogen strak langs je zij en knijp bovenin samen."
    },
    {
      "id": "ex_6",
      "dag": "MA-1",
      "oefening": "Reverse Barbell Curls",
      "sets": 3,
      "reps": "15",
      "doelwit": "Onderarmen & Brachialis",
      "foto": "Reverse Barbell Curls.jpg",
      "beschrijving_kort": "Onderarmen & Brachialis — Gebruik een overhandse greep en houd je polsen recht om je onderarmen optimaal te isoleren."
    },

    // DI-1 — Lower (Squat-kracht & Ondersteunde Benen)
    {
      "id": "ex_7",
      "dag": "DI-1",
      "oefening": "Barbell Squat",
      "sets": 4,
      "reps": "8",
      "doelwit": "Quads & Bilspieren",
      "foto": "Barbell Squat.jpg",
      "beschrijving_kort": "Quads & Bilspieren (Enige onderrug-prikkel van Week 1) — Span je core strak aan en zak gecontroleerd met fiere borst."
    },
    {
      "id": "ex_34",
      "dag": "DI-1",
      "oefening": "Lying Leg Curls",
      "sets": 4,
      "reps": "12",
      "doelwit": "Hamstrings",
      "foto": "Lying Leg Curls.jpg",
      "beschrijving_kort": "Hamstrings (Volledig rug-ontlastend na squats) — Houd je heupen strak in het kussen en krul de rol krachtig naar je billen."
    },
    {
      "id": "ex_9",
      "dag": "DI-1",
      "oefening": "Leg Press",
      "sets": 3,
      "reps": "12",
      "doelwit": "Benen compleet",
      "foto": "Leg Press.jpg",
      "beschrijving_kort": "Benen compleet (Onderrug strak in het kussen houden) — Druk krachtig uit vanuit je hielen zonder dat je bekken loskomt."
    },
    {
      "id": "ex_54",
      "dag": "DI-1",
      "oefening": "Calf Press op Leg Press Machine",
      "sets": 4,
      "reps": "15",
      "doelwit": "Kuiten (Grote spier)",
      "foto": "Calf Press op Leg Press Machine.jpg",
      "beschrijving_kort": "Kuiten (Grote spier, zonder gewicht op nek/rug) — Duw maximaal uit op de bal van je voet en pak onderin een diepe stretch."
    },
    {
      "id": "ex_11",
      "dag": "DI-1",
      "oefening": "Cable Crunches (Knielend)",
      "sets": 3,
      "reps": "15",
      "doelwit": "Core (Rechte buikspieren)",
      "foto": "Cable Crunches.jpg",
      "beschrijving_kort": "Core (Rechte buikspieren; buig vanuit de ribben, niet de heup) — Houd je heupen stil en krul je ribbenkast richting je bekken."
    },

    // WO-1 — Push (Borst, Schouders & Triceps)
    {
      "id": "ex_12",
      "dag": "WO-1",
      "oefening": "Incline Dumbbell Press",
      "sets": 4,
      "reps": "10",
      "doelwit": "Bovenkant Borst",
      "foto": "Incline Dumbbell Press.jpg",
      "beschrijving_kort": "Bovenkant Borst — Zet het bankje op ~30 graden en druk de dumbbells gecontroleerd omhoog met volle rek onderin."
    },
    {
      "id": "ex_13",
      "dag": "WO-1",
      "oefening": "Seated Dumbbell Lateral Raises",
      "sets": 4,
      "reps": "15",
      "doelwit": "Zijkant Schouders",
      "foto": "Dumbbell Lateral Raises.jpg",
      "beschrijving_kort": "Zijkant Schouders (Zittend voorkomt meeswingen uit de rug) — Hef de dumbbells gecontroleerd zijwaarts tot schouderhoogte."
    },
    {
      "id": "ex_14",
      "dag": "WO-1",
      "oefening": "Machine Flyes / Pec Deck",
      "sets": 3,
      "reps": "15",
      "doelwit": "Borst (Isolatie)",
      "foto": "Machine Flyes (Pec Deck).jpg",
      "beschrijving_kort": "Borst (Isolatie) — Houd een lichte knik in je ellebogen en breng je armen gecontroleerd samen met een diepe knijp in de borst."
    },
    {
      "id": "ex_55",
      "dag": "WO-1",
      "oefening": "Overhead Cable Tricep Extensions (Touw)",
      "sets": 3,
      "reps": "12",
      "doelwit": "Triceps (Lange kop)",
      "foto": "Overhead Cable Tricep Extensions.jpg",
      "beschrijving_kort": "Triceps (Lange kop op maximale rek) — Strek het touw vanuit een diepe rek achter je hoofd krachtig uit met stabiele romp."
    },
    {
      "id": "ex_15",
      "dag": "WO-1",
      "oefening": "Tricep Rope Pushdowns",
      "sets": 3,
      "reps": "12",
      "doelwit": "Triceps (Korte & laterale kop)",
      "foto": "Tricep Rope Pushdowns.jpg",
      "beschrijving_kort": "Triceps (Korte & laterale kop) — Duw het touw omlaag met vaste bovenarmen en trek de uiteinden onderaan uit elkaar."
    },
    {
      "id": "ex_56",
      "dag": "WO-1",
      "oefening": "Pallof Press (Kabel)",
      "sets": 3,
      "reps": "15/kant",
      "doelwit": "Core-stabiliteit",
      "foto": "Pallof Press.jpg",
      "beschrijving_kort": "Core-stabiliteit (Anti-rotatie, 0% druk op onderrug) — Duw de handgreep recht voor je borst uit zonder dat je romp meedraait."
    },

    // DO-1 — Pull (Rug, Achterkant Schouders, Biceps & Grip)
    {
      "id": "ex_18",
      "dag": "DO-1",
      "oefening": "Pull-ups (of Assisted / Verzwaard)",
      "sets": 3,
      "reps": "10",
      "doelwit": "Rug wijdte",
      "foto": "Pull-ups.jpg",
      "beschrijving_kort": "Rug wijdte — Trek je borst richting de stang met je ellebogen omlaag en controleer de volledige afdaling."
    },
    {
      "id": "ex_57",
      "dag": "DO-1",
      "oefening": "Chest-Supported Machine Row (of Seal Row)",
      "sets": 4,
      "reps": "10",
      "doelwit": "Rug dikte",
      "foto": "Chest-Supported Machine Row.jpg",
      "beschrijving_kort": "Rug dikte (Krachtig trekken zonder onderrugbelasting) — Laat het borstkussen alle druk opvangen en knijp je schouderbladen samen."
    },
    {
      "id": "ex_20",
      "dag": "DO-1",
      "oefening": "Face Pulls (Kabel)",
      "sets": 3,
      "reps": "15",
      "doelwit": "Achterkant Schouders & Bovenrug",
      "foto": "Face Pulls.jpg",
      "beschrijving_kort": "Achterkant Schouders & Bovenrug — Trek het touw naar je gezicht en roteer je handen naar buiten."
    },
    {
      "id": "ex_58",
      "dag": "DO-1",
      "oefening": "Incline Dumbbell Curls",
      "sets": 3,
      "reps": "12",
      "doelwit": "Biceps",
      "foto": "Incline Dumbbell Curls.jpg",
      "beschrijving_kort": "Biceps (Volledige rek met rug gesteund tegen bankje) — Laat je armen onderin volledig strekken en curl zuiver omhoog."
    },
    {
      "id": "ex_21",
      "dag": "DO-1",
      "oefening": "Farmer Walks (Zware Dumbbells)",
      "sets": 3,
      "reps": "40 m",
      "doelwit": "Onderarmen, Grip & Romp",
      "foto": "Farmer Walks.jpg",
      "beschrijving_kort": "Onderarmen, Grip & Rompstabiliteit (Rechte houding) — Loop strak rechtop met trotse borst en aangespannen core."
    },

    // VR-1 — Lower (Unilateraal & Isolatie)
    {
      "id": "ex_22",
      "dag": "VR-1",
      "oefening": "Bulgarian Split Squats (Dumbbells)",
      "sets": 3,
      "reps": "10/been",
      "doelwit": "Quads & Bilspieren",
      "foto": "Bulgarian Split Squats.jpg",
      "beschrijving_kort": "Quads & Bilspieren (3 strakke sets met frisse onderrug) — Achterste voet op de bank en zak gecontroleerd diep door je voorste been."
    },
    {
      "id": "ex_23",
      "dag": "VR-1",
      "oefening": "Leg Extensions",
      "sets": 3,
      "reps": "15",
      "doelwit": "Quads (Isolatie)",
      "foto": "Leg Extensions.jpg",
      "beschrijving_kort": "Quads (Isolatie) — Strek je benen gecontroleerd uit en houd bovenin 1 seconde stevig vast met je rug tegen de leuning."
    },
    {
      "id": "ex_24",
      "dag": "VR-1",
      "oefening": "Seated Leg Curls",
      "sets": 4,
      "reps": "15",
      "doelwit": "Hamstrings",
      "foto": "Seated Leg Curls.jpg",
      "beschrijving_kort": "Hamstrings (Maximale rek, rug vast tegen de leuning) — Klem het bovenbeenkussen goed vast en buig je hielen diep onder de zitting."
    },
    {
      "id": "ex_25",
      "dag": "VR-1",
      "oefening": "Seated Calf Raises",
      "sets": 4,
      "reps": "20",
      "doelwit": "Kuiten (Soleus)",
      "foto": "Seated Calf Raises.jpg",
      "beschrijving_kort": "Kuiten (Onderliggende spier / soleus) — Volledige bewegingsuitslag van diepe rek onderin naar maximale kuitspanning bovenin."
    },
    {
      "id": "ex_26",
      "dag": "VR-1",
      "oefening": "Hanging Leg Raises",
      "sets": 3,
      "reps": "12",
      "doelwit": "Onderkant buik & Decompressie",
      "foto": "Hanging Leg Raises.jpg",
      "beschrijving_kort": "Onderkant buik + Hangen decomprimeert je onderrug — Kantel je bekken gecontroleerd omhoog zonder te zwaaien."
    },

    // ==========================================
    // WEEK 2 — SCHEMA B
    // ==========================================

    // MA-2 — Upper (Kracht Focus & Triceps)
    {
      "id": "ex_27",
      "dag": "MA-2",
      "oefening": "Incline Barbell Press",
      "sets": 4,
      "reps": "8",
      "doelwit": "Bovenkant Borst (Kracht)",
      "foto": "Incline Barbell Press.jpg",
      "beschrijving_kort": "Bovenkant Borst (Kracht) — Laat de stang gecontroleerd zakken naar je sleutelbenen en druk explosief uit."
    },
    {
      "id": "ex_28",
      "dag": "MA-2",
      "oefening": "Chest-Supported T-Bar / Machine Row",
      "sets": 4,
      "reps": "8",
      "doelwit": "Rug dikte",
      "foto": "T-Bar Row (of Machine Row).jpg",
      "beschrijving_kort": "Rug dikte (Gebruik altijd een variant mét borstkussen) — Houd je borst tegen het kussen en trek zwaar en gecontroleerd naar je toe."
    },
    {
      "id": "ex_29",
      "dag": "MA-2",
      "oefening": "Seated Arnold Press (of DB Press met rugsteun)",
      "sets": 3,
      "reps": "10",
      "doelwit": "Schouders (Compleet)",
      "foto": "Arnold Press (Dumbbells).jpg",
      "beschrijving_kort": "Schouders (Compleet) — Met rugsteun uitvoeren; draai de dumbbells tijdens het uitdrukken soepel naar voren."
    },
    {
      "id": "ex_30",
      "dag": "MA-2",
      "oefening": "Close-Grip Pulldown (V-Bar)",
      "sets": 3,
      "reps": "10",
      "doelwit": "Lats & Middenrug",
      "foto": "Close-Grip Pulldown (V-Bar).jpg",
      "beschrijving_kort": "Lats & Middenrug — Trek de V-greep strak naar je borstbeen en duw je borst licht op voor een diepe rugcontractie."
    },
    {
      "id": "ex_31",
      "dag": "MA-2",
      "oefening": "Skullcrushers (EZ-Bar)",
      "sets": 3,
      "reps": "12",
      "doelwit": "Triceps",
      "foto": "Skullcrushers (EZ-Bar).jpg",
      "beschrijving_kort": "Triceps — Buig vanuit je ellebogen richting je voorhoofd/kruin terwijl je bovenarmen stil en stabiel blijven."
    },
    {
      "id": "ex_32",
      "dag": "MA-2",
      "oefening": "Dumbbell Wrist Curls (Onderarmen op bankje)",
      "sets": 3,
      "reps": "20",
      "doelwit": "Onderarmen (Binnenkant)",
      "foto": "Dumbbell Wrist Curls (Polsen).jpg",
      "beschrijving_kort": "Onderarmen (Binnenkant) — Leg je onderarmen plat op het bankje, laat de dumbbells in je vingers rollen en krul krachtig op."
    },

    // DI-2 — Lower (Hinge-kracht & Ondersteunde Quads)
    {
      "id": "ex_8",
      "dag": "DI-2",
      "oefening": "Barbell Romanian Deadlift (RDL)",
      "sets": 3,
      "reps": "8",
      "doelwit": "Hamstrings & Bilspieren",
      "foto": "Romanian Deadlift (RDL).jpg",
      "beschrijving_kort": "Hamstrings & Bilspieren (Enige onderrug-prikkel van Week 2) — Duw je heupen naar achteren met rechte rug tot maximale hamstring-rek."
    },
    {
      "id": "ex_33",
      "dag": "DI-2",
      "oefening": "Hack Squat (Machine)",
      "sets": 4,
      "reps": "8",
      "doelwit": "Quads",
      "foto": "Hack Squat (of Front Squat).jpg",
      "beschrijving_kort": "Quads (Rug volledig gesteund tegen slede; géén Front Squat) — Zak diep en gecontroleerd door met je onderrug vast tegen het kussen."
    },
    {
      "id": "ex_35",
      "dag": "DI-2",
      "oefening": "Walking Lunges (Dumbbells)",
      "sets": 3,
      "reps": "10/been",
      "doelwit": "Benen & Bilspieren",
      "foto": "Walking Lunges (met Dumbbells).jpg",
      "beschrijving_kort": "Benen & Bilspieren (Bovenlichaam rechtop houden) — Zet gecontroleerde passen waarbij je achterste knie net boven de vloer stopt."
    },
    {
      "id": "ex_36",
      "dag": "DI-2",
      "oefening": "Calf Press op Leg Press Machine",
      "sets": 4,
      "reps": "15",
      "doelwit": "Kuiten",
      "foto": "Calf Press op Leg Press Machine.jpg",
      "beschrijving_kort": "Kuiten (Zwaar gewicht, geen compressie op de rug) — Duw het platform uit met de bal van je voet na een diepe stretch."
    },
    {
      "id": "ex_59",
      "dag": "DI-2",
      "oefening": "Reverse Crunches (op vlakke bank)",
      "sets": 3,
      "reps": "15",
      "doelwit": "Core",
      "foto": "Reverse Crunches.jpg",
      "beschrijving_kort": "Core (Rol je bekken rustig op; ontlast de onderrug) — Houd de bank achter je hoofd vast en krul je bekken gecontroleerd omhoog."
    },

    // WO-2 — Push (Borst, Schouders & Dips)
    {
      "id": "ex_38",
      "dag": "WO-2",
      "oefening": "Flat Dumbbell Press",
      "sets": 4,
      "reps": "10",
      "doelwit": "Borst (Compleet)",
      "foto": "Flat Dumbbell Press.jpg",
      "beschrijving_kort": "Borst (Compleet) — Laat de dumbbells diep en gecontroleerd zakken voor een volle stretch en druk krachtig uit."
    },
    {
      "id": "ex_39",
      "dag": "WO-2",
      "oefening": "Machine Shoulder Press",
      "sets": 3,
      "reps": "12",
      "doelwit": "Schouders",
      "foto": "Machine Shoulder Press.jpg",
      "beschrijving_kort": "Schouders (Veilig zwaar duwen met rugsteun) — Houd je rug tegen het kussen en druk de hendels gecontroleerd uit."
    },
    {
      "id": "ex_40",
      "dag": "WO-2",
      "oefening": "Dips (Lichaamsgewicht of extra gewicht)",
      "sets": 3,
      "reps": "10",
      "doelwit": "Onderkant Borst & Triceps",
      "foto": "Dips (Lichaamsgewicht of extra).jpg",
      "beschrijving_kort": "Onderkant Borst & Triceps — Leun licht voorover en zak tot je bovenarmen minimaal parallel zijn aan de vloer."
    },
    {
      "id": "ex_41",
      "dag": "WO-2",
      "oefening": "Cable Lateral Raises",
      "sets": 4,
      "reps": "15",
      "doelwit": "Zijkant Schouders",
      "foto": "Cable Lateral Raises.jpg",
      "beschrijving_kort": "Zijkant Schouders (Continue spanning) — Trek de kabel gecontroleerd zijwaarts omhoog tot schouderhoogte."
    },
    {
      "id": "ex_60",
      "dag": "WO-2",
      "oefening": "Ab Crunch Machine (of Rope Cable Crunches)",
      "sets": 3,
      "reps": "15",
      "doelwit": "Bovenkant buik",
      "foto": "Ab Crunch Machine.jpg",
      "beschrijving_kort": "Bovenkant buik (Geen trekkracht op heupbuigers/onderrug) — Krul je ribbenkast gecontroleerd richting je bekken."
    },

    // DO-2 — Pull (Unilaterale Rug, Biceps & Decompressie)
    {
      "id": "ex_43",
      "dag": "DO-2",
      "oefening": "Single Arm Dumbbell Row (Knie & hand op bank)",
      "sets": 4,
      "reps": "10/arm",
      "doelwit": "Rug unilateraal",
      "foto": "Single Arm Dumbbell Row.jpg",
      "beschrijving_kort": "Rug unilateraal (Steun vangt alle druk op de onderrug op) — Trek de dumbbell strak langs je zij richting je heup."
    },
    {
      "id": "ex_44",
      "dag": "DO-2",
      "oefening": "Straight Arm Pulldowns (Kabel)",
      "sets": 3,
      "reps": "15",
      "doelwit": "Lats (Isolatie)",
      "foto": "Straight Arm Pulldowns.jpg",
      "beschrijving_kort": "Lats (Isolatie) — Duw de stang of het touw met bijna gestrekte armen in een boog naar je bovenbenen."
    },
    {
      "id": "ex_45",
      "dag": "DO-2",
      "oefening": "Reverse Pec Deck (Met borststeun)",
      "sets": 3,
      "reps": "15",
      "doelwit": "Achterkant Schouders",
      "foto": "Reverse Pec Deck (Machine).jpg",
      "beschrijving_kort": "Achterkant Schouders — Leun met je borst tegen het steunkussen en beweeg je armen gecontroleerd naar achteren."
    },
    {
      "id": "ex_61",
      "dag": "DO-2",
      "oefening": "EZ-Bar Preacher Curls (Armsteunbank)",
      "sets": 3,
      "reps": "12",
      "doelwit": "Biceps",
      "foto": "EZ-Bar Preacher Curls.jpg",
      "beschrijving_kort": "Biceps (Volledige isolatie, nul rug-beweging) — Laat je bovenarmen vlak op het kussen rusten en curl gecontroleerd omhoog."
    },
    {
      "id": "ex_46",
      "dag": "DO-2",
      "oefening": "Dumbbell Hammer Curls",
      "sets": 3,
      "reps": "12",
      "doelwit": "Brachialis & Onderarmen",
      "foto": "Dumbbell Hammer Curls.jpg",
      "beschrijving_kort": "Brachialis & Onderarmen — Houd je handpalmen naar elkaar gericht en krul gecontroleerd op zonder te zwaaien."
    },
    {
      "id": "ex_47",
      "dag": "DO-2",
      "oefening": "Dead Hangs (Aan stang hangen)",
      "sets": 3,
      "reps": "Max tijd",
      "doelwit": "Grip & Decompressie",
      "foto": "Dead Hangs (Aan stang hangen).jpg",
      "beschrijving_kort": "Grip-uithoudingsvermogen + Trekt je wervelkolom fijn los — Hang ontspannen uit aan de stang met een stevige greep."
    },

    // VR-2 — Lower (Hypertrofie met Rugsteun)
    {
      "id": "ex_62",
      "dag": "VR-2",
      "oefening": "Leg Press (Voeten schouderbreedte, onderin plaat)",
      "sets": 4,
      "reps": "12",
      "doelwit": "Quads",
      "foto": "Leg Press.jpg",
      "beschrijving_kort": "Quads (Zwaar en stabiel zonder onderrugbelasting) — Plaats je voeten onderin de plaat voor maximale kniebuiging met rug in het kussen."
    },
    {
      "id": "ex_50",
      "dag": "VR-2",
      "oefening": "Hip Thrusts (Machine of Barbell)",
      "sets": 4,
      "reps": "12",
      "doelwit": "Bilspieren",
      "foto": "Hip Thrusts (Machine of Barbell).jpg",
      "beschrijving_kort": "Bilspieren (Kracht zonder druk op de onderrug; kin op de borst) — Duw je heupen krachtig uit en knijp bovenin je billen samen."
    },
    {
      "id": "ex_63",
      "dag": "VR-2",
      "oefening": "Lying Leg Curls",
      "sets": 3,
      "reps": "12",
      "doelwit": "Hamstrings",
      "foto": "Lying Leg Curls.jpg",
      "beschrijving_kort": "Hamstrings (Spaart je onderrug op vrijdag) — Houd je bekken vlak op het kussen en buig je hielen gecontroleerd naar je billen."
    },
    {
      "id": "ex_51",
      "dag": "VR-2",
      "oefening": "Single Leg Calf Raises (met Dumbbell)",
      "sets": 4,
      "reps": "15/been",
      "doelwit": "Kuiten (Balans & piekcontractie)",
      "foto": "Single Leg Calf Raises (Bodyweight).jpg",
      "beschrijving_kort": "Kuiten (Balans & piekcontractie) — Werk been voor been met een dumbbell voor diepe rek en maximale piekcontractie."
    },
    {
      "id": "ex_64",
      "dag": "VR-2",
      "oefening": "Cable Woodchoppers (Kabel)",
      "sets": 3,
      "reps": "15/kant",
      "doelwit": "Schuine buikspieren",
      "foto": "Cable Woodchoppers.jpg",
      "beschrijving_kort": "Schuine buikspieren (Gecontroleerd draaien zonder rugcompressie) — Roteer gecontroleerd vanuit je bovenlichaam met stabiele heupen."
    }
  ]
};
