// 📦 Große Rezept-Datenbank mit Ernährungs-Tags
// 100 Rezepte: vegan, vegetarisch, Fleisch, Fisch, Geflügel

export type DietTag = "vegetarisch" | "vegan" | "fleisch" | "fisch" | "geflügel";
export type MealType = "frühstück" | "hauptgericht" | "snack";

export interface IngredientDetail {
  name: string;
  amount: string;       // z.B. "200g", "2 EL", "1 Dose"
}

export interface Recipe {
  id: number;
  name: string;
  description: string;
  ingredients: string[];
  ingredientDetails?: IngredientDetail[];  // Genaue Mengen
  steps: string[];
  timeMinutes: number;
  motivation: "faul" | "normal" | "motiviert";
  diet: DietTag[];
  mealType: MealType;        // Frühstück oder Hauptgericht
  servings?: number;          // Portionen
  tools?: string[];           // Benötigte Küchengeräte
  calories?: number;          // kcal pro Portion
  difficulty?: string;        // "einfach" | "mittel" | "anspruchsvoll"
  tips?: string[];            // Profi-Tipps
}

const handmadeRecipes: Omit<Recipe, "mealType">[] = [
  // ===== VEGAN =====
  {
    id: 1, name: "Avocado-Toast", description: "Knuspriger Toast mit cremiger Avocado.",
    ingredients: ["brot", "avocado", "salz", "pfeffer", "zitrone"],
    ingredientDetails: [
      { name: "Brot (Sauerteig)", amount: "2 Scheiben" },
      { name: "Avocado", amount: "1 reife" },
      { name: "Salz", amount: "1 Prise" },
      { name: "Pfeffer", amount: "1 Prise" },
      { name: "Zitronensaft", amount: "1 TL" },
    ],
    steps: ["Brot im Toaster oder in der Pfanne goldbraun toasten.", "Avocado halbieren, Kern entfernen und Fruchtfleisch mit einer Gabel zerdrücken.", "Avocado gleichmäßig auf den Toast verteilen.", "Mit Salz, Pfeffer und einem Spritzer Zitronensaft würzen."],
    timeMinutes: 5, motivation: "faul", diet: ["vegan", "vegetarisch"],
    servings: 1, tools: ["Toaster", "Gabel", "Messer"], calories: 280, difficulty: "einfach",
    tips: ["Für extra Crunch: Chiliflocken und Sesamkörner drüberstreuen.", "Am besten mit Sauerteigbrot."],
  },
  {
    id: 2, name: "Hummus mit Gemüsesticks", description: "Cremiger Hummus mit frischem Gemüse.",
    ingredients: ["kichererbsen", "knoblauch", "zitrone", "olivenöl", "karotten", "gurke"],
    ingredientDetails: [
      { name: "Kichererbsen (Dose)", amount: "1 Dose (400g)" },
      { name: "Knoblauch", amount: "2 Zehen" },
      { name: "Zitronensaft", amount: "2 EL" },
      { name: "Olivenöl", amount: "3 EL" },
      { name: "Tahini", amount: "2 EL" },
      { name: "Karotten", amount: "2 mittelgroße" },
      { name: "Gurke", amount: "½" },
      { name: "Salz", amount: "½ TL" },
    ],
    steps: ["Kichererbsen abgießen, abspülen und in einen Mixer geben.", "Knoblauch, Zitronensaft, Olivenöl und Tahini dazugeben.", "Alles cremig pürieren – bei Bedarf 2-3 EL Wasser zugeben.", "Mit Salz abschmecken.", "Karotten und Gurke in Sticks schneiden.", "Hummus in eine Schale füllen, mit Olivenöl beträufeln und mit Gemüsesticks servieren."],
    timeMinutes: 10, motivation: "faul", diet: ["vegan", "vegetarisch"],
    servings: 2, tools: ["Mixer/Pürierstab", "Messer", "Schneidebrett", "Schüssel"], calories: 320, difficulty: "einfach",
    tips: ["Für extra cremigen Hummus: Kichererbsen vorher 1 Min in heißem Wasser blanchieren.", "Hält im Kühlschrank 3-4 Tage."],
  },
  {
    id: 3, name: "Pasta Aglio e Olio", description: "Italienischer Klassiker – nur 5 Zutaten.",
    ingredients: ["spaghetti", "knoblauch", "olivenöl", "chiliflocken", "petersilie"],
    ingredientDetails: [
      { name: "Spaghetti", amount: "250g" },
      { name: "Knoblauch", amount: "4 Zehen" },
      { name: "Olivenöl (extra vergine)", amount: "5 EL" },
      { name: "Chiliflocken", amount: "½ TL" },
      { name: "Petersilie (frisch)", amount: "1 Bund" },
      { name: "Salz", amount: "nach Geschmack" },
    ],
    steps: ["Einen großen Topf Wasser zum Kochen bringen und großzügig salzen.", "Spaghetti nach Packungsanleitung al dente kochen – 1 Tasse Nudelwasser aufheben!", "Währenddessen Knoblauch in dünne Scheiben schneiden.", "Olivenöl in einer großen Pfanne bei mittlerer Hitze erhitzen.", "Knoblauch goldbraun anbraten (nicht verbrennen!), Chiliflocken dazugeben.", "Spaghetti direkt in die Pfanne geben, 2-3 EL Nudelwasser dazu.", "Alles gut schwenken bis eine cremige Sauce entsteht.", "Petersilie hacken und untermischen.", "Sofort servieren."],
    timeMinutes: 15, motivation: "faul", diet: ["vegan", "vegetarisch"],
    servings: 2, tools: ["Großer Topf", "Pfanne", "Messer", "Schneidebrett"], calories: 480, difficulty: "einfach",
    tips: ["Der Schlüssel: Knoblauch NICHT verbrennen lassen – goldbraun reicht!", "Nudelwasser macht die Sauce cremig durch die Stärke."],
  },
  {
    id: 4, name: "Tomaten-Bruschetta", description: "Knuspriges Brot mit frischen Tomaten.",
    ingredients: ["brot", "tomaten", "knoblauch", "basilikum", "olivenöl"],
    ingredientDetails: [
      { name: "Ciabatta oder Baguette", amount: "1 Stück" },
      { name: "Tomaten (reif)", amount: "4 mittelgroße" },
      { name: "Knoblauch", amount: "2 Zehen" },
      { name: "Basilikum (frisch)", amount: "10 Blätter" },
      { name: "Olivenöl (extra vergine)", amount: "3 EL" },
      { name: "Salz", amount: "½ TL" },
      { name: "Balsamico", amount: "1 TL" },
    ],
    steps: ["Brot in ca. 2cm dicke Scheiben schneiden.", "Brotscheiben im Ofen bei 200°C oder im Toaster goldbraun rösten.", "Tomaten würfeln (Kerne entfernen für weniger Flüssigkeit).", "Knoblauch fein hacken, Basilikum in Streifen schneiden.", "Tomaten mit Knoblauch, Basilikum, Olivenöl und Salz mischen.", "Optional: einen Spritzer Balsamico dazugeben.", "Die gerösteten Brotscheiben mit einer halben Knoblauchzehe einreiben.", "Tomatenmischung großzügig auf das Brot geben.", "Sofort servieren."],
    timeMinutes: 10, motivation: "faul", diet: ["vegan", "vegetarisch"],
    servings: 2, tools: ["Ofen/Toaster", "Messer", "Schneidebrett", "Schüssel"], calories: 220, difficulty: "einfach",
    tips: ["Nur reife, aromatische Tomaten verwenden!", "Das Brot mit Knoblauch einreiben gibt extra Geschmack."],
  },
  {
    id: 5, name: "Gemüse-Curry", description: "Cremiges Curry mit Kokosmilch und buntem Gemüse.",
    ingredients: ["kokosmilch", "currypulver", "kartoffeln", "karotten", "erbsen", "zwiebel", "knoblauch", "reis"],
    ingredientDetails: [
      { name: "Kokosmilch", amount: "1 Dose (400ml)" },
      { name: "Currypulver", amount: "2 EL" },
      { name: "Kartoffeln", amount: "300g" },
      { name: "Karotten", amount: "2 mittelgroße" },
      { name: "Erbsen (TK)", amount: "100g" },
      { name: "Zwiebel", amount: "1 große" },
      { name: "Knoblauch", amount: "3 Zehen" },
      { name: "Reis (Basmati)", amount: "200g" },
      { name: "Ingwer (frisch)", amount: "2cm Stück" },
      { name: "Salz", amount: "1 TL" },
      { name: "Pflanzenöl", amount: "2 EL" },
    ],
    steps: ["Reis nach Packungsanleitung kochen.", "Kartoffeln und Karotten schälen und in 2cm Würfel schneiden.", "Zwiebel fein würfeln, Knoblauch und Ingwer fein hacken.", "Öl in einem großen Topf erhitzen, Zwiebel 3-4 Min glasig dünsten.", "Knoblauch und Ingwer 1 Min mitbraten.", "Currypulver dazugeben und 30 Sek unter Rühren rösten.", "Kartoffeln und Karotten dazugeben, 2 Min anbraten.", "Kokosmilch angießen, umrühren und aufkochen.", "Bei mittlerer Hitze 20 Min köcheln lassen bis das Gemüse gar ist.", "Erbsen die letzten 5 Min dazugeben.", "Mit Salz abschmecken und mit Reis servieren."],
    timeMinutes: 30, motivation: "normal", diet: ["vegan", "vegetarisch"],
    servings: 3, tools: ["Großer Topf", "Topf für Reis", "Messer", "Schneidebrett", "Schäler"], calories: 520, difficulty: "einfach",
    tips: ["Für mehr Schärfe: 1 TL rote Currypaste dazugeben.", "Funktioniert auch super mit Süßkartoffeln statt normalen Kartoffeln."],
  },
  {
    id: 6, name: "Linsensuppe", description: "Wärmende, proteinreiche Suppe aus roten Linsen.",
    ingredients: ["rote linsen", "zwiebel", "knoblauch", "karotten", "tomaten", "kreuzkümmel", "olivenöl"],
    steps: ["Zwiebel und Knoblauch anbraten.", "Karotten würfeln, mitbraten.", "Linsen und Tomaten dazu.", "Mit Wasser aufgießen, 20 Min köcheln.", "Würzen und pürieren."],
    timeMinutes: 25, motivation: "normal", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 7, name: "Gebratene Nudeln mit Gemüse", description: "Asiatische Nudelpfanne – schnell und lecker.",
    ingredients: ["nudeln", "paprika", "zucchini", "sojasauce", "knoblauch", "ingwer", "sesamöl"],
    steps: ["Nudeln kochen.", "Gemüse in Streifen schneiden.", "Knoblauch und Ingwer anbraten.", "Gemüse scharf anbraten.", "Nudeln und Sojasauce dazu.", "Sesamöl drüber."],
    timeMinutes: 20, motivation: "normal", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 8, name: "Guacamole mit Nachos", description: "Mexikanischer Dip – perfekt zum Snacken.",
    ingredients: ["avocado", "tomaten", "zwiebel", "limette", "koriander", "nachos"],
    steps: ["Avocados zerdrücken.", "Tomaten und Zwiebel würfeln, untermischen.", "Limette und Koriander dazu.", "Mit Nachos servieren."],
    timeMinutes: 10, motivation: "faul", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 9, name: "Overnight Oats", description: "Über Nacht eingeweichte Haferflocken.",
    ingredients: ["haferflocken", "pflanzenmilch", "banane", "nüsse", "honig"],
    steps: ["Haferflocken mit Pflanzenmilch mischen.", "Über Nacht in den Kühlschrank.", "Morgens mit Banane, Nüssen und Honig toppen."],
    timeMinutes: 5, motivation: "faul", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 10, name: "Gazpacho", description: "Kalte spanische Tomatensuppe.",
    ingredients: ["tomaten", "gurke", "paprika", "knoblauch", "olivenöl", "essig", "brot"],
    steps: ["Alle Zutaten im Mixer pürieren.", "Mit Salz und Essig abschmecken.", "1 Stunde kalt stellen.", "Kalt servieren."],
    timeMinutes: 15, motivation: "faul", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 11, name: "Vegane Buddha Bowl", description: "Bunte Schüssel mit Reis, Gemüse und Tahini.",
    ingredients: ["reis", "kichererbsen", "avocado", "karotten", "gurke", "tahini", "zitrone"],
    steps: ["Reis kochen.", "Kichererbsen rösten.", "Gemüse schneiden.", "Tahini-Dressing anrühren.", "Alles in Schüssel anrichten."],
    timeMinutes: 30, motivation: "normal", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 12, name: "Spaghetti mit Tomatensauce", description: "Der absolute Klassiker.",
    ingredients: ["spaghetti", "tomaten", "knoblauch", "zwiebel", "olivenöl", "basilikum", "salz"],
    steps: ["Spaghetti kochen.", "Zwiebel und Knoblauch anbraten.", "Tomaten dazu, 15 Min köcheln.", "Mit Basilikum servieren."],
    timeMinutes: 20, motivation: "faul", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 13, name: "Geröstete Kichererbsen", description: "Knuspriger, proteinreicher Snack.",
    ingredients: ["kichererbsen", "olivenöl", "paprikapulver", "kreuzkümmel", "salz"],
    steps: ["Kichererbsen trockentupfen.", "Mit Öl und Gewürzen mischen.", "Bei 200°C 25 Min rösten."],
    timeMinutes: 30, motivation: "normal", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 14, name: "Pad Thai (vegan)", description: "Thai-Nudeln mit Tofu und Erdnüssen.",
    ingredients: ["reisnudeln", "tofu", "erdnüsse", "limette", "sojasauce", "frühlingszwiebeln", "karotten"],
    steps: ["Reisnudeln einweichen.", "Tofu knusprig braten.", "Karotten in Streifen.", "Nudeln mit Sojasauce schwenken.", "Alles mischen.", "Erdnüsse und Limette drüber."],
    timeMinutes: 25, motivation: "normal", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 15, name: "Kartoffelsuppe", description: "Cremige, sättigende Suppe.",
    ingredients: ["kartoffeln", "zwiebel", "knoblauch", "gemüsebrühe", "olivenöl", "salz"],
    steps: ["Kartoffeln würfeln.", "Zwiebel und Knoblauch anbraten.", "Kartoffeln dazu, mit Brühe aufgießen.", "20 Min köcheln, pürieren."],
    timeMinutes: 30, motivation: "normal", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 16, name: "Couscous-Salat", description: "Frischer Salat mit Couscous.",
    ingredients: ["couscous", "tomaten", "gurke", "paprika", "petersilie", "zitrone", "olivenöl"],
    steps: ["Couscous mit heißem Wasser quellen lassen.", "Gemüse würfeln.", "Alles mischen.", "Mit Zitrone und Olivenöl anmachen."],
    timeMinutes: 15, motivation: "faul", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 17, name: "Chili sin Carne", description: "Herzhaftes Chili ohne Fleisch.",
    ingredients: ["bohnen", "mais", "tomaten", "zwiebel", "knoblauch", "paprika", "kreuzkümmel", "chiliflocken"],
    steps: ["Zwiebel und Knoblauch anbraten.", "Paprika würfeln, mitbraten.", "Bohnen, Mais und Tomaten dazu.", "Würzen und 25 Min köcheln."],
    timeMinutes: 30, motivation: "normal", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 18, name: "Gebratener Reis (vegan)", description: "Schneller Reis mit Gemüse.",
    ingredients: ["reis", "karotten", "erbsen", "sojasauce", "knoblauch", "frühlingszwiebeln", "sesamöl"],
    steps: ["Reis kochen.", "Knoblauch anbraten, Gemüse dazu.", "Reis hinzufügen.", "Mit Sojasauce und Sesamöl abschmecken."],
    timeMinutes: 20, motivation: "normal", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 19, name: "Smoothie Bowl", description: "Dickflüssiger Smoothie mit Toppings.",
    ingredients: ["banane", "beeren", "pflanzenmilch", "haferflocken", "nüsse"],
    steps: ["Gefrorene Banane und Beeren mit wenig Pflanzenmilch mixen.", "In Schüssel geben.", "Toppings drauf."],
    timeMinutes: 5, motivation: "faul", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 20, name: "Falafel-Wrap", description: "Knusprige Falafel im Wrap.",
    ingredients: ["kichererbsen", "zwiebel", "knoblauch", "petersilie", "kreuzkümmel", "tortilla", "salat", "tomaten"],
    steps: ["Kichererbsen mit Gewürzen zerkleinern.", "Bällchen formen und braten.", "Tortilla füllen und einrollen."],
    timeMinutes: 35, motivation: "motiviert", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 21, name: "Penne all'Arrabbiata", description: "Scharfe Nudeln mit Tomatensauce.",
    ingredients: ["penne", "tomaten", "knoblauch", "chiliflocken", "olivenöl", "petersilie"],
    steps: ["Penne kochen.", "Knoblauch anbraten.", "Chili und Tomaten dazu, 15 Min köcheln.", "Pasta untermischen.", "Petersilie drüber."],
    timeMinutes: 20, motivation: "faul", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 22, name: "Gemüsesuppe", description: "Wärmende Suppe mit allerlei Gemüse.",
    ingredients: ["kartoffeln", "karotten", "zucchini", "zwiebel", "gemüsebrühe", "salz"],
    steps: ["Gemüse würfeln.", "Zwiebel anbraten.", "Gemüse dazu, mit Brühe aufgießen.", "20 Min köcheln."],
    timeMinutes: 25, motivation: "normal", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 23, name: "Ofengemüse", description: "Buntes Gemüse aus dem Ofen.",
    ingredients: ["kartoffeln", "paprika", "zucchini", "zwiebel", "olivenöl", "rosmarin", "salz"],
    steps: ["Gemüse in Stücke schneiden.", "Mit Öl, Salz und Rosmarin mischen.", "Bei 200°C 30 Min backen."],
    timeMinutes: 35, motivation: "faul", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 24, name: "Dhal", description: "Cremiges indisches Linsengericht.",
    ingredients: ["rote linsen", "kokosmilch", "zwiebel", "knoblauch", "ingwer", "currypulver", "tomaten", "reis"],
    steps: ["Zwiebel, Knoblauch, Ingwer anbraten.", "Currypulver rösten.", "Linsen und Tomaten dazu.", "Kokosmilch angießen, 20 Min köcheln.", "Mit Reis servieren."],
    timeMinutes: 30, motivation: "normal", diet: ["vegan", "vegetarisch"],
  },
  {
    id: 25, name: "Wraps mit Gemüse & Hummus", description: "Leichte vegane Wraps.",
    ingredients: ["tortilla", "hummus", "karotten", "gurke", "paprika", "salat"],
    steps: ["Hummus auf Tortilla streichen.", "Gemüse in Streifen schneiden.", "Füllen und einrollen."],
    timeMinutes: 10, motivation: "faul", diet: ["vegan", "vegetarisch"],
  },

  // ===== VEGETARISCH =====
  {
    id: 26, name: "Rührei mit Toast", description: "Schnelles, proteinreiches Frühstück.",
    ingredients: ["eier", "butter", "salz", "pfeffer", "toast"],
    steps: ["Butter schmelzen.", "Eier verquirlen, in die Pfanne, langsam rühren.", "Mit Toast servieren."],
    timeMinutes: 10, motivation: "faul", diet: ["vegetarisch"],
  },
  {
    id: 27, name: "Caprese-Salat", description: "Tomate-Mozzarella – frisch und lecker.",
    ingredients: ["tomaten", "mozzarella", "basilikum", "olivenöl", "salz"],
    steps: ["Tomaten und Mozzarella in Scheiben.", "Anrichten mit Basilikum und Olivenöl."],
    timeMinutes: 5, motivation: "faul", diet: ["vegetarisch"],
  },
  {
    id: 28, name: "Gemüse-Omelette", description: "Herzhaftes Omelette mit Gemüse und Käse.",
    ingredients: ["eier", "paprika", "zwiebel", "käse", "butter"],
    steps: ["Gemüse anbraten.", "Eier drüber, stocken lassen.", "Käse drüber, zusammenklappen."],
    timeMinutes: 15, motivation: "normal", diet: ["vegetarisch"],
  },
  {
    id: 29, name: "Käse-Quesadilla", description: "Knusprige Tortilla mit Käse.",
    ingredients: ["tortilla", "käse", "paprika", "mais", "salsa"],
    steps: ["Tortilla mit Käse, Paprika und Mais belegen.", "In der Pfanne braten bis der Käse schmilzt.", "Mit Salsa servieren."],
    timeMinutes: 10, motivation: "faul", diet: ["vegetarisch"],
  },
  {
    id: 30, name: "Griechischer Salat", description: "Frischer Salat mit Feta und Oliven.",
    ingredients: ["gurke", "tomaten", "feta", "oliven", "zwiebel", "olivenöl", "oregano"],
    steps: ["Gemüse schneiden.", "Feta drüber bröseln.", "Oliven dazu.", "Mit Olivenöl und Oregano anmachen."],
    timeMinutes: 10, motivation: "faul", diet: ["vegetarisch"],
  },
  {
    id: 31, name: "Banana Pancakes", description: "Fluffige Pfannkuchen mit Banane.",
    ingredients: ["banane", "eier", "mehl", "milch", "butter"],
    steps: ["Banane zerdrücken, mit Eiern mischen.", "Mehl und Milch dazu.", "In Butter goldbraun braten."],
    timeMinutes: 15, motivation: "normal", diet: ["vegetarisch"],
  },
  {
    id: 32, name: "Mac and Cheese", description: "Cremige Käse-Nudeln.",
    ingredients: ["nudeln", "käse", "milch", "butter", "mehl", "salz"],
    steps: ["Nudeln kochen.", "Butter schmelzen, Mehl einrühren, Milch zugießen.", "Käse einrühren.", "Nudeln untermischen."],
    timeMinutes: 20, motivation: "normal", diet: ["vegetarisch"],
  },
  {
    id: 33, name: "Kartoffelpuffer", description: "Knusprige Reibekuchen.",
    ingredients: ["kartoffeln", "eier", "mehl", "zwiebel", "salz", "öl"],
    steps: ["Kartoffeln und Zwiebel reiben.", "Ei und Mehl dazu.", "Puffer in Öl braten."],
    timeMinutes: 25, motivation: "normal", diet: ["vegetarisch"],
  },
  {
    id: 34, name: "Risotto mit Pilzen", description: "Cremiges italienisches Risotto.",
    ingredients: ["risottoreis", "pilze", "zwiebel", "weißwein", "parmesan", "butter", "brühe"],
    steps: ["Zwiebel in Butter anbraten.", "Pilze dazu.", "Reis rösten.", "Weißwein ablöschen.", "Brühe nach und nach zugeben (20 Min).", "Parmesan unterrühren."],
    timeMinutes: 35, motivation: "motiviert", diet: ["vegetarisch"],
  },
  {
    id: 35, name: "Spinat-Ricotta-Pasta", description: "Cremige Pasta mit Spinat.",
    ingredients: ["nudeln", "spinat", "ricotta", "knoblauch", "parmesan", "olivenöl"],
    steps: ["Nudeln kochen.", "Knoblauch anbraten, Spinat welken lassen.", "Ricotta einrühren.", "Nudeln untermischen, Parmesan drüber."],
    timeMinutes: 15, motivation: "faul", diet: ["vegetarisch"],
  },
  {
    id: 36, name: "Pizza Margherita", description: "Selbstgemachte Pizza.",
    ingredients: ["mehl", "hefe", "tomaten", "mozzarella", "olivenöl", "basilikum", "salz"],
    steps: ["Teig kneten und 30 Min gehen lassen.", "Ausrollen, Sauce drauf.", "Mozzarella verteilen.", "250°C, 10-12 Min backen.", "Basilikum drüber."],
    timeMinutes: 60, motivation: "motiviert", diet: ["vegetarisch"],
  },
  {
    id: 37, name: "Griechischer Joghurt Bowl", description: "Joghurt mit Toppings.",
    ingredients: ["joghurt", "honig", "nüsse", "banane", "beeren"],
    steps: ["Joghurt in Schüssel.", "Früchte und Nüsse drauf.", "Honig drüber."],
    timeMinutes: 5, motivation: "faul", diet: ["vegetarisch"],
  },
  {
    id: 38, name: "Lasagne (vegetarisch)", description: "Gemüselasagne mit Béchamel.",
    ingredients: ["lasagneplatten", "zucchini", "spinat", "tomaten", "käse", "milch", "butter", "mehl"],
    steps: ["Gemüse vorbereiten.", "Tomatensauce und Béchamel machen.", "Schichten und mit Käse bestreuen.", "180°C, 30 Min backen."],
    timeMinutes: 60, motivation: "motiviert", diet: ["vegetarisch"],
  },
  {
    id: 39, name: "French Toast", description: "Süßer, goldbrauner Toast.",
    ingredients: ["toast", "eier", "milch", "zimt", "zucker", "butter"],
    steps: ["Eier mit Milch, Zimt und Zucker mischen.", "Toast wenden.", "In Butter braten."],
    timeMinutes: 10, motivation: "faul", diet: ["vegetarisch"],
  },
  {
    id: 40, name: "Käsespätzle", description: "Schwäbischer Klassiker.",
    ingredients: ["spätzle", "käse", "zwiebel", "butter", "salz"],
    steps: ["Spätzle kochen.", "Zwiebeln in Butter braten.", "Spätzle und Käse schichten.", "Überbacken."],
    timeMinutes: 25, motivation: "normal", diet: ["vegetarisch"],
  },
  {
    id: 41, name: "Shakshuka", description: "Eier in würziger Tomatensauce.",
    ingredients: ["eier", "tomaten", "paprika", "zwiebel", "knoblauch", "kreuzkümmel", "olivenöl"],
    steps: ["Gemüse anbraten.", "Tomaten dazu, köcheln.", "Mulden formen, Eier rein.", "Deckel drauf, stocken lassen."],
    timeMinutes: 25, motivation: "normal", diet: ["vegetarisch"],
  },
  {
    id: 42, name: "Ofenkartoffeln mit Quark", description: "Knusprige Kartoffeln mit Kräuterquark.",
    ingredients: ["kartoffeln", "quark", "schnittlauch", "salz", "pfeffer", "olivenöl"],
    steps: ["Kartoffeln halbieren.", "Mit Olivenöl und Salz 35 Min backen.", "Quark-Dip machen."],
    timeMinutes: 40, motivation: "normal", diet: ["vegetarisch"],
  },
  {
    id: 43, name: "Tomatensuppe mit Grilled Cheese", description: "Suppe + Käsesandwich.",
    ingredients: ["tomaten", "zwiebel", "knoblauch", "sahne", "brot", "käse", "butter"],
    steps: ["Tomatensuppe kochen und pürieren.", "Sahne dazu.", "Käsebrot in Butter braten.", "Zusammen servieren."],
    timeMinutes: 25, motivation: "normal", diet: ["vegetarisch"],
  },
  {
    id: 44, name: "Crêpes", description: "Dünne französische Pfannkuchen.",
    ingredients: ["mehl", "eier", "milch", "butter", "zucker", "salz"],
    steps: ["Teig rühren, 30 Min ruhen lassen.", "Dünne Schicht in Butter braten.", "Süß oder herzhaft füllen."],
    timeMinutes: 25, motivation: "normal", diet: ["vegetarisch"],
  },
  {
    id: 45, name: "Bibimbap", description: "Koreanische Reisschüssel mit Gemüse und Ei.",
    ingredients: ["reis", "karotten", "spinat", "zucchini", "eier", "sojasauce", "sesamöl", "knoblauch"],
    steps: ["Reis kochen.", "Gemüse einzeln anbraten.", "Spiegelei braten.", "Alles in Schüssel anrichten.", "Sojasauce und Sesamöl drüber."],
    timeMinutes: 30, motivation: "motiviert", diet: ["vegetarisch"],
  },
  {
    id: 46, name: "Tortilla Española", description: "Spanisches Kartoffel-Omelette.",
    ingredients: ["kartoffeln", "eier", "zwiebel", "olivenöl", "salz"],
    steps: ["Kartoffeln und Zwiebeln in Öl garen.", "Eier drüber, stocken lassen.", "Stürzen und fertig braten."],
    timeMinutes: 30, motivation: "normal", diet: ["vegetarisch"],
  },
  {
    id: 47, name: "Fried Rice mit Ei", description: "Gebratener Reis – das Asia-Gericht.",
    ingredients: ["reis", "eier", "karotten", "erbsen", "sojasauce", "frühlingszwiebeln", "sesamöl"],
    steps: ["Reis vom Vortag verwenden.", "Ei verrühren in der Pfanne.", "Gemüse anbraten.", "Reis dazu.", "Sojasauce und Sesamöl."],
    timeMinutes: 15, motivation: "faul", diet: ["vegetarisch"],
  },
  {
    id: 48, name: "Gnocchi mit Pesto", description: "Kartoffel-Gnocchi mit frischem Pesto.",
    ingredients: ["gnocchi", "basilikum", "pinienkerne", "parmesan", "knoblauch", "olivenöl"],
    steps: ["Gnocchi kochen.", "Pesto: Basilikum, Pinienkerne, Parmesan, Knoblauch, Olivenöl mixen.", "Gnocchi mit Pesto servieren."],
    timeMinutes: 15, motivation: "faul", diet: ["vegetarisch"],
  },
  {
    id: 49, name: "Pfannkuchen", description: "Klassische deutsche Pfannkuchen.",
    ingredients: ["mehl", "eier", "milch", "zucker", "salz", "butter"],
    steps: ["Teig rühren.", "In Butter dünne Pfannkuchen braten.", "Süß oder herzhaft servieren."],
    timeMinutes: 20, motivation: "normal", diet: ["vegetarisch"],
  },
  {
    id: 50, name: "Waffeln", description: "Knusprige Waffeln aus dem Waffeleisen.",
    ingredients: ["mehl", "eier", "milch", "butter", "zucker", "backpulver"],
    steps: ["Teig rühren.", "Im Waffeleisen goldbraun backen."],
    timeMinutes: 20, motivation: "normal", diet: ["vegetarisch"],
  },
  {
    id: 51, name: "Porridge", description: "Warmer Haferbrei.",
    ingredients: ["haferflocken", "milch", "honig", "banane", "zimt"],
    steps: ["Haferflocken mit Milch aufkochen.", "5 Min köcheln.", "Banane, Honig und Zimt drauf."],
    timeMinutes: 10, motivation: "faul", diet: ["vegetarisch"],
  },
  {
    id: 52, name: "Milchreis", description: "Cremiger Milchreis mit Zimt und Zucker.",
    ingredients: ["milchreis", "milch", "zucker", "zimt", "butter"],
    steps: ["Milch aufkochen.", "Reis rein, 25 Min köcheln und rühren.", "Mit Zimt und Zucker servieren."],
    timeMinutes: 30, motivation: "normal", diet: ["vegetarisch"],
  },
  {
    id: 53, name: "Tomaten-Mozzarella-Sandwich", description: "Warmes Sandwich mit Käse.",
    ingredients: ["brot", "tomaten", "mozzarella", "basilikum", "butter"],
    steps: ["Brot belegen.", "In Butter von beiden Seiten braten."],
    timeMinutes: 10, motivation: "faul", diet: ["vegetarisch"],
  },
  {
    id: 54, name: "Nudelsalat", description: "Kalter Nudelsalat – der Partyklassiker.",
    ingredients: ["nudeln", "gurke", "mais", "paprika", "mayo", "salz"],
    steps: ["Nudeln kochen, abkühlen.", "Gemüse würfeln.", "Mit Mayo anmachen."],
    timeMinutes: 20, motivation: "faul", diet: ["vegetarisch"],
  },
  {
    id: 55, name: "Eiertropfensuppe", description: "Leichte chinesische Suppe.",
    ingredients: ["eier", "brühe", "sojasauce", "frühlingszwiebeln", "sesamöl"],
    steps: ["Brühe aufkochen.", "Sojasauce dazu.", "Eier langsam einrühren.", "Mit Frühlingszwiebeln toppen."],
    timeMinutes: 10, motivation: "faul", diet: ["vegetarisch"],
  },
  {
    id: 56, name: "Auberginen-Parmesan", description: "Überbackene Aubergine.",
    ingredients: ["aubergine", "tomaten", "mozzarella", "parmesan", "knoblauch", "olivenöl", "basilikum"],
    steps: ["Aubergine anbraten.", "Tomatensauce kochen.", "Schichten und bei 180°C überbacken."],
    timeMinutes: 45, motivation: "motiviert", diet: ["vegetarisch"],
  },
  {
    id: 57, name: "Bratnudeln mit Ei", description: "Asiatische Bratnudeln.",
    ingredients: ["nudeln", "eier", "sojasauce", "knoblauch", "sesamöl", "frühlingszwiebeln"],
    steps: ["Nudeln kochen.", "Knoblauch anbraten.", "Ei dazu.", "Nudeln und Sojasauce untermischen."],
    timeMinutes: 15, motivation: "faul", diet: ["vegetarisch"],
  },
  {
    id: 58, name: "Ramen (vegetarisch)", description: "Japanische Nudelsuppe.",
    ingredients: ["ramen-nudeln", "eier", "frühlingszwiebeln", "sojasauce", "sesamöl", "brühe", "pilze"],
    steps: ["Brühe mit Sojasauce aufkochen.", "Pilze mitkochen.", "Nudeln separat kochen.", "Ei weich kochen.", "Anrichten."],
    timeMinutes: 25, motivation: "normal", diet: ["vegetarisch"],
  },
  {
    id: 59, name: "Apfelkuchen", description: "Einfacher Apfelkuchen.",
    ingredients: ["äpfel", "mehl", "eier", "zucker", "butter", "backpulver", "zimt"],
    steps: ["Teig rühren.", "Äpfel in Scheiben auf den Teig.", "Zimt drüber.", "180°C, 35 Min backen."],
    timeMinutes: 50, motivation: "motiviert", diet: ["vegetarisch"],
  },
  {
    id: 60, name: "Ei-Fried-Rice", description: "Reis mit Ei und Butter.",
    ingredients: ["reis", "eier", "sojasauce", "butter", "frühlingszwiebeln"],
    steps: ["Kalten Reis in Butter heiß braten.", "Eier dazu.", "Sojasauce drüber.", "Frühlingszwiebeln."],
    timeMinutes: 10, motivation: "faul", diet: ["vegetarisch"],
  },
  {
    id: 61, name: "Pita mit Falafel", description: "Gefülltes Pita-Brot.",
    ingredients: ["kichererbsen", "fladenbrot", "salat", "tomaten", "joghurt", "kreuzkümmel", "knoblauch"],
    steps: ["Falafel formen und braten.", "Fladenbrot aufschneiden.", "Füllen mit Falafel, Salat, Sauce."],
    timeMinutes: 30, motivation: "normal", diet: ["vegetarisch"],
  },
  {
    id: 62, name: "Flammkuchen", description: "Elsässer Flammkuchen.",
    ingredients: ["mehl", "schmand", "zwiebel", "salz", "olivenöl"],
    steps: ["Teig kneten und dünn ausrollen.", "Schmand streichen.", "Zwiebeln drauf.", "250°C, 10-12 Min."],
    timeMinutes: 30, motivation: "normal", diet: ["vegetarisch"],
  },

  // ===== GEFLÜGEL =====
  {
    id: 63, name: "Chicken Curry", description: "Cremiges indisches Curry.",
    ingredients: ["hähnchen", "zwiebel", "knoblauch", "ingwer", "kokosmilch", "currypulver", "reis"],
    steps: ["Zwiebel, Knoblauch, Ingwer anbraten.", "Hähnchen anbraten.", "Currypulver dazu.", "Kokosmilch, 20 Min köcheln.", "Mit Reis servieren."],
    timeMinutes: 35, motivation: "normal", diet: ["fleisch", "geflügel"],
  },
  {
    id: 64, name: "Hähnchen-Wrap", description: "Wrap mit saftigem Hähnchen.",
    ingredients: ["tortilla", "hähnchen", "salat", "tomaten", "joghurt"],
    steps: ["Hähnchen braten.", "Tortilla erwärmen.", "Joghurt streichen, Salat und Hähnchen rein.", "Einrollen."],
    timeMinutes: 20, motivation: "normal", diet: ["fleisch", "geflügel"],
  },
  {
    id: 65, name: "Caesar Salad", description: "Salat mit Hähnchen und Dressing.",
    ingredients: ["hähnchen", "salat", "parmesan", "croutons", "knoblauch", "olivenöl", "zitrone"],
    steps: ["Hähnchen braten.", "Salat waschen.", "Dressing mixen.", "Anrichten mit Croutons und Parmesan."],
    timeMinutes: 25, motivation: "normal", diet: ["fleisch", "geflügel"],
  },
  {
    id: 66, name: "Chicken Teriyaki", description: "Japanisches Hähnchen mit süßer Sauce.",
    ingredients: ["hähnchen", "sojasauce", "honig", "knoblauch", "ingwer", "reis", "sesamöl"],
    steps: ["Sauce mischen.", "Hähnchen marinieren.", "Braten bis es karamellisiert.", "Mit Reis servieren."],
    timeMinutes: 25, motivation: "normal", diet: ["fleisch", "geflügel"],
  },
  {
    id: 67, name: "Hähnchen-Nudelpfanne", description: "One-Pot-Pasta mit Hähnchen.",
    ingredients: ["hähnchen", "nudeln", "sahne", "knoblauch", "spinat", "parmesan"],
    steps: ["Hähnchen anbraten.", "Knoblauch dazu.", "Sahne ablöschen.", "Nudeln und Spinat untermischen.", "Parmesan drüber."],
    timeMinutes: 25, motivation: "normal", diet: ["fleisch", "geflügel"],
  },
  {
    id: 68, name: "Hühnerfrikassee", description: "Deutscher Klassiker mit cremiger Sauce.",
    ingredients: ["hähnchen", "karotten", "erbsen", "butter", "mehl", "brühe", "sahne", "reis"],
    steps: ["Hähnchen in Brühe garen.", "Sauce machen.", "Gemüse mitkochen.", "Sahne und Hähnchen rein.", "Mit Reis servieren."],
    timeMinutes: 40, motivation: "motiviert", diet: ["fleisch", "geflügel"],
  },
  {
    id: 69, name: "Hähnchen-Shawarma", description: "Würziges mariniertes Hähnchen.",
    ingredients: ["hähnchen", "joghurt", "kreuzkümmel", "paprikapulver", "knoblauch", "fladenbrot", "salat", "tomaten"],
    steps: ["Hähnchen marinieren.", "Braten oder backen.", "In Scheiben schneiden.", "Fladenbrot füllen."],
    timeMinutes: 30, motivation: "normal", diet: ["fleisch", "geflügel"],
  },
  {
    id: 70, name: "Chicken Nuggets", description: "Knusprige selbstgemachte Nuggets.",
    ingredients: ["hähnchen", "mehl", "eier", "semmelbrösel", "salz", "öl"],
    steps: ["Hähnchen in Stücke.", "Panieren: Mehl, Ei, Brösel.", "In Öl frittieren."],
    timeMinutes: 30, motivation: "motiviert", diet: ["fleisch", "geflügel"],
  },
  {
    id: 71, name: "Thai-Suppe mit Hähnchen", description: "Tom Kha Gai – cremig und würzig.",
    ingredients: ["hähnchen", "kokosmilch", "ingwer", "zitronengras", "pilze", "limette", "sojasauce"],
    steps: ["Kokosmilch mit Ingwer aufkochen.", "Hähnchen und Pilze dazu.", "10 Min köcheln.", "Mit Limette und Sojasauce abschmecken."],
    timeMinutes: 25, motivation: "normal", diet: ["fleisch", "geflügel"],
  },
  {
    id: 72, name: "Puten-Geschnetzeltes", description: "Schnelles Geschnetzeltes mit Pilzen.",
    ingredients: ["putenbrust", "pilze", "zwiebel", "sahne", "paprikapulver", "reis"],
    steps: ["Pute in Streifen braten.", "Zwiebel und Pilze dazu.", "Sahne und Paprika.", "Köcheln, mit Reis servieren."],
    timeMinutes: 25, motivation: "normal", diet: ["fleisch", "geflügel"],
  },

  // ===== FLEISCH (Rind, Schwein, Hack) =====
  {
    id: 73, name: "Chili con Carne", description: "Herzhaftes Chili mit Hackfleisch.",
    ingredients: ["hackfleisch", "bohnen", "tomaten", "zwiebel", "knoblauch", "paprika", "kreuzkümmel"],
    steps: ["Hack mit Zwiebeln anbraten.", "Paprika und Tomaten dazu.", "Bohnen rein.", "30 Min köcheln."],
    timeMinutes: 40, motivation: "normal", diet: ["fleisch"],
  },
  {
    id: 74, name: "Bolognese", description: "Klassische Hackfleischsauce.",
    ingredients: ["hackfleisch", "spaghetti", "tomaten", "zwiebel", "knoblauch", "karotten", "olivenöl"],
    steps: ["Gemüse anbraten.", "Hack krümelig braten.", "Tomaten dazu, 25 Min köcheln.", "Spaghetti kochen."],
    timeMinutes: 35, motivation: "normal", diet: ["fleisch"],
  },
  {
    id: 75, name: "Burger", description: "Saftiger Burger mit Patty und Toppings.",
    ingredients: ["hackfleisch", "burgerbrötchen", "salat", "tomaten", "käse", "zwiebel", "ketchup"],
    steps: ["Patties formen und braten.", "Brötchen rösten.", "Alles zusammenbauen."],
    timeMinutes: 20, motivation: "normal", diet: ["fleisch"],
  },
  {
    id: 76, name: "Lasagne", description: "Die klassische Lasagne mit Hack.",
    ingredients: ["hackfleisch", "lasagneplatten", "tomaten", "zwiebel", "käse", "milch", "butter", "mehl"],
    steps: ["Hacksauce kochen.", "Béchamel machen.", "Alles schichten.", "180°C, 30 Min backen."],
    timeMinutes: 60, motivation: "motiviert", diet: ["fleisch"],
  },
  {
    id: 77, name: "Gulasch", description: "Ungarisches Gulasch – langsam geschmort.",
    ingredients: ["rindfleisch", "zwiebel", "paprika", "tomaten", "kartoffeln", "paprikapulver", "brühe"],
    steps: ["Fleisch anbraten.", "Zwiebeln und Paprika dazu.", "Tomaten und Brühe angießen.", "90 Min schmoren."],
    timeMinutes: 120, motivation: "motiviert", diet: ["fleisch"],
  },
  {
    id: 78, name: "Schnitzel mit Kartoffelsalat", description: "Paniertes Schnitzel.",
    ingredients: ["schnitzel", "mehl", "eier", "semmelbrösel", "kartoffeln", "essig", "öl"],
    steps: ["Schnitzel panieren.", "In Öl braten.", "Kartoffelsalat mit Essig anmachen."],
    timeMinutes: 40, motivation: "motiviert", diet: ["fleisch"],
  },
  {
    id: 79, name: "Currywurst", description: "Berliner Klassiker.",
    ingredients: ["bratwurst", "ketchup", "currypulver", "paprikapulver", "pommes"],
    steps: ["Wurst braten.", "Currysoße mischen.", "In Stücke schneiden, Sauce drüber.", "Mit Pommes."],
    timeMinutes: 15, motivation: "faul", diet: ["fleisch"],
  },
  {
    id: 80, name: "Hackfleisch-Reis-Pfanne", description: "Schnelle Pfanne mit Hack.",
    ingredients: ["hackfleisch", "reis", "tomaten", "paprika", "zwiebel", "knoblauch", "sojasauce"],
    steps: ["Reis kochen.", "Hack mit Gemüse anbraten.", "Tomaten dazu.", "Reis untermischen."],
    timeMinutes: 25, motivation: "normal", diet: ["fleisch"],
  },
  {
    id: 81, name: "Döner-Bowl", description: "Döner-Zutaten in einer Schüssel.",
    ingredients: ["hackfleisch", "reis", "salat", "tomaten", "gurke", "joghurt", "knoblauch"],
    steps: ["Hack mit Gewürzen braten.", "Reis kochen.", "Alles in Schüssel anrichten.", "Joghurt-Sauce drüber."],
    timeMinutes: 25, motivation: "normal", diet: ["fleisch"],
  },
  {
    id: 82, name: "Gyros mit Tzatziki", description: "Griechisches Gyros.",
    ingredients: ["schweinefleisch", "joghurt", "gurke", "knoblauch", "fladenbrot", "zwiebel", "tomaten", "oregano"],
    steps: ["Fleisch mit Oregano braten.", "Tzatziki mischen.", "Fladenbrot füllen."],
    timeMinutes: 25, motivation: "normal", diet: ["fleisch"],
  },
  {
    id: 83, name: "Spaghetti Carbonara", description: "Cremige Carbonara mit Speck.",
    ingredients: ["spaghetti", "speck", "eier", "parmesan", "pfeffer"],
    steps: ["Spaghetti kochen.", "Speck braten.", "Eier mit Parmesan mischen.", "Heiße Pasta dazu, Ei-Mischung unterrühren."],
    timeMinutes: 20, motivation: "normal", diet: ["fleisch"],
  },
  {
    id: 84, name: "Tacos mit Hackfleisch", description: "Mexikanische Tacos.",
    ingredients: ["hackfleisch", "tortilla", "salat", "tomaten", "käse", "zwiebel", "kreuzkümmel"],
    steps: ["Hack mit Gewürzen anbraten.", "Tortillas erwärmen.", "Füllen und servieren."],
    timeMinutes: 20, motivation: "normal", diet: ["fleisch"],
  },
  {
    id: 85, name: "Burritos", description: "Gefüllte Mega-Wraps.",
    ingredients: ["hackfleisch", "tortilla", "reis", "bohnen", "käse", "salsa", "salat"],
    steps: ["Hack anbraten.", "Reis kochen.", "Tortilla füllen und einrollen."],
    timeMinutes: 30, motivation: "normal", diet: ["fleisch"],
  },
  {
    id: 86, name: "Bauernfrühstück", description: "Deftige Pfanne mit Kartoffeln und Speck.",
    ingredients: ["kartoffeln", "speck", "eier", "zwiebel", "salz", "pfeffer"],
    steps: ["Kartoffeln braten.", "Speck und Zwiebel dazu.", "Eier drüber, stocken lassen."],
    timeMinutes: 30, motivation: "normal", diet: ["fleisch"],
  },
  {
    id: 87, name: "Nudel-Auflauf mit Schinken", description: "Überbackene Nudeln.",
    ingredients: ["nudeln", "schinken", "käse", "sahne", "eier", "salz"],
    steps: ["Nudeln kochen.", "Sahne-Ei-Mischung machen.", "Alles in Form, Käse drüber.", "180°C, 25 Min backen."],
    timeMinutes: 40, motivation: "normal", diet: ["fleisch"],
  },
  {
    id: 88, name: "Steak mit Bratkartoffeln", description: "Saftiges Steak.",
    ingredients: ["rindfleisch", "kartoffeln", "butter", "knoblauch", "rosmarin", "salz", "pfeffer"],
    steps: ["Kartoffeln braten.", "Steak bei hoher Hitze braten.", "5 Min ruhen lassen."],
    timeMinutes: 40, motivation: "motiviert", diet: ["fleisch"],
  },
  {
    id: 89, name: "Maultaschen", description: "Schwäbische Maultaschen.",
    ingredients: ["maultaschen", "zwiebel", "butter", "eier", "salz"],
    steps: ["Maultaschen schneiden.", "In Butter mit Zwiebeln braten.", "Optional Eier drüber."],
    timeMinutes: 15, motivation: "faul", diet: ["fleisch"],
  },
  {
    id: 90, name: "Pulled Pork Sandwich", description: "Zartes, gezupftes Schweinefleisch.",
    ingredients: ["schweinefleisch", "burgerbrötchen", "paprikapulver", "knoblauch", "ketchup", "essig", "zucker"],
    steps: ["Fleisch würzen.", "120°C, 4-5 Stunden schmoren.", "Zerzupfen.", "BBQ-Sauce machen.", "Auf Brötchen servieren."],
    timeMinutes: 300, motivation: "motiviert", diet: ["fleisch"],
  },

  // ===== FISCH =====
  {
    id: 91, name: "Fischstäbchen mit Kartoffelpüree", description: "Kindheitsklassiker.",
    ingredients: ["fischstäbchen", "kartoffeln", "butter", "milch", "erbsen"],
    steps: ["Fischstäbchen backen.", "Kartoffeln stampfen mit Butter und Milch.", "Erbsen kochen.", "Zusammen servieren."],
    timeMinutes: 20, motivation: "faul", diet: ["fisch"],
  },
  {
    id: 92, name: "Lachs mit Reis und Brokkoli", description: "Gesund und ausgewogen.",
    ingredients: ["lachs", "reis", "brokkoli", "sojasauce", "zitrone", "olivenöl"],
    steps: ["Reis kochen.", "Lachs braten.", "Brokkoli dünsten.", "Mit Zitrone und Sojasauce servieren."],
    timeMinutes: 25, motivation: "normal", diet: ["fisch"],
  },
  {
    id: 93, name: "Thunfisch-Nudelsalat", description: "Kalter Nudelsalat zum Mitnehmen.",
    ingredients: ["nudeln", "thunfisch", "mais", "gurke", "mayo", "salz"],
    steps: ["Nudeln kochen, abkühlen.", "Thunfisch, Mais, Gurke dazu.", "Mit Mayo anmachen."],
    timeMinutes: 15, motivation: "faul", diet: ["fisch"],
  },
  {
    id: 94, name: "Garnelen-Pasta", description: "Spaghetti mit Knoblauch-Garnelen.",
    ingredients: ["spaghetti", "garnelen", "knoblauch", "chiliflocken", "olivenöl", "petersilie", "zitrone"],
    steps: ["Spaghetti kochen.", "Knoblauch anbraten.", "Garnelen und Chili dazu.", "Pasta untermischen.", "Petersilie und Zitrone."],
    timeMinutes: 20, motivation: "normal", diet: ["fisch"],
  },
  {
    id: 95, name: "Fish and Chips", description: "Britischer Klassiker.",
    ingredients: ["fischfilet", "mehl", "bier", "kartoffeln", "salz", "öl", "zitrone"],
    steps: ["Pommes frittieren.", "Bierteig machen.", "Fisch panieren und frittieren.", "Mit Zitrone servieren."],
    timeMinutes: 35, motivation: "motiviert", diet: ["fisch"],
  },
  {
    id: 96, name: "Poke Bowl", description: "Hawaiianische Schüssel mit rohem Lachs.",
    ingredients: ["reis", "lachs", "avocado", "gurke", "sojasauce", "sesamöl", "nori"],
    steps: ["Sushireis kochen.", "Lachs würfeln.", "Gemüse schneiden.", "Anrichten mit Sojasauce und Sesamöl."],
    timeMinutes: 25, motivation: "normal", diet: ["fisch"],
  },
  {
    id: 97, name: "Lachsfilet im Ofen", description: "Zarter Lachs mit Kräuterkruste.",
    ingredients: ["lachs", "semmelbrösel", "knoblauch", "petersilie", "zitrone", "olivenöl"],
    steps: ["Kruste mischen.", "Auf den Lachs drücken.", "200°C, 15-18 Min backen."],
    timeMinutes: 25, motivation: "normal", diet: ["fisch"],
  },
  {
    id: 98, name: "Thunfisch-Sandwich", description: "Klassisches Sandwich.",
    ingredients: ["brot", "thunfisch", "mayo", "salat", "gurke", "zwiebel"],
    steps: ["Thunfisch mit Mayo mischen.", "Brot belegen.", "Fertig."],
    timeMinutes: 10, motivation: "faul", diet: ["fisch"],
  },
  {
    id: 99, name: "Fisch-Tacos", description: "Mexikanische Tacos mit Fisch.",
    ingredients: ["fischfilet", "tortilla", "salat", "limette", "joghurt", "koriander", "paprikapulver"],
    steps: ["Fisch würzen und braten.", "Tortillas erwärmen.", "Sauce mixen.", "Tacos füllen."],
    timeMinutes: 20, motivation: "normal", diet: ["fisch"],
  },
  {
    id: 100, name: "Muscheln in Weißweinsauce", description: "Frische Muscheln in Weißwein.",
    ingredients: ["muscheln", "weißwein", "knoblauch", "butter", "petersilie", "brot"],
    steps: ["Knoblauch in Butter anbraten.", "Weißwein dazu.", "Muscheln 5 Min dämpfen.", "Mit Brot servieren."],
    timeMinutes: 20, motivation: "normal", diet: ["fisch"],
  },
];

// Generierte Rezepte importieren und hinzufügen (10.000+)
import { generateRecipes } from "./recipeGenerator";

// Frühstücks-Bezeichnungen für automatische Erkennung
const BREAKFAST_KEYWORDS = [
  "toast", "oat", "müsli", "omelett", "smoothie", "pancake", "porridge",
  "granola", "crêpe", "frühstück", "brunch", "overnight", "rührei",
  "joghurt", "shakshuka", "bagel", "croissant", "waffel",
];

// Snack/Dessert-Bezeichnungen
const SNACK_KEYWORDS = [
  "snack", "dessert", "kuchen", "muffin", "brownie", "cookie", "keks",
  "pudding", "eis", "mousse", "tiramisu", "panna cotta", "crumble",
  "riegel", "energy ball", "nachtisch", "süß",
];

function isBreakfastRecipe(recipe: Omit<Recipe, "mealType">): boolean {
  const n = recipe.name.toLowerCase();
  if (BREAKFAST_KEYWORDS.some((kw) => n.includes(kw))) return true;
  if (recipe.timeMinutes <= 10 && recipe.ingredients.some((i) =>
    ["eier", "brot", "haferflocken", "joghurt", "müsli", "banane"].includes(i)
  )) return true;
  return false;
}

function isSnackRecipe(recipe: Omit<Recipe, "mealType">): boolean {
  const n = recipe.name.toLowerCase();
  return SNACK_KEYWORDS.some((kw) => n.includes(kw));
}

function detectMealType(recipe: Omit<Recipe, "mealType">): MealType {
  if (isSnackRecipe(recipe)) return "snack";
  if (isBreakfastRecipe(recipe)) return "frühstück";
  return "hauptgericht";
}

// mealType zu handmade Rezepten hinzufügen
const handmadeWithMealType: Recipe[] = handmadeRecipes.map((r) => ({
  ...r,
  mealType: detectMealType(r),
}));

const generatedRecipes = generateRecipes(10000, 101);
const allRecipes: Recipe[] = [...handmadeWithMealType, ...generatedRecipes];

export default allRecipes;
