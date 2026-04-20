// 🧪 Rezept-Generator: Erzeugt 10.000+ realistische Rezepte
// aus echten Zutaten, Küchen, Kochmethoden und Kombinationen

import { Recipe, DietTag, IngredientDetail, MealType } from "./recipes";

// ========== BAUSTEINE ==========

interface DishTemplate {
  name: string;
  baseIngredients: string[];
  method: string[];
  timeRange: [number, number];
  diet: DietTag[];
  motivation: "faul" | "normal" | "motiviert";
}

// --- Küchen ---
const CUISINES = [
  "Italienisch", "Mexikanisch", "Japanisch", "Indisch", "Thai",
  "Griechisch", "Türkisch", "Koreanisch", "Vietnamesisch", "Französisch",
  "Spanisch", "Amerikanisch", "Marokkanisch", "Libanesisch", "Deutsch",
  "Chinesisch", "Indonesisch", "Brasilianisch", "Äthiopisch", "Karibisch",
];

// --- Proteine ---
const PROTEINS = {
  vegan: [
    { name: "tofu", label: "Tofu" },
    { name: "tempeh", label: "Tempeh" },
    { name: "kichererbsen", label: "Kichererbsen" },
    { name: "linsen", label: "Linsen" },
    { name: "bohnen", label: "Bohnen" },
    { name: "edamame", label: "Edamame" },
    { name: "seitan", label: "Seitan" },
    { name: "rote linsen", label: "Rote Linsen" },
    { name: "schwarze bohnen", label: "Schwarze Bohnen" },
    { name: "kidneybohnen", label: "Kidneybohnen" },
    { name: "weiße bohnen", label: "Weiße Bohnen" },
    { name: "erdnüsse", label: "Erdnüsse" },
    { name: "cashews", label: "Cashews" },
  ],
  vegetarisch: [
    { name: "eier", label: "Eier" },
    { name: "mozzarella", label: "Mozzarella" },
    { name: "feta", label: "Feta" },
    { name: "halloumi", label: "Halloumi" },
    { name: "ricotta", label: "Ricotta" },
    { name: "parmesan", label: "Parmesan" },
    { name: "gouda", label: "Gouda" },
    { name: "cheddar", label: "Cheddar" },
    { name: "paneer", label: "Paneer" },
    { name: "quark", label: "Quark" },
    { name: "joghurt", label: "Joghurt" },
  ],
  geflügel: [
    { name: "hähnchen", label: "Hähnchen" },
    { name: "hähnchenbrust", label: "Hähnchenbrust" },
    { name: "hähnchenschenkel", label: "Hähnchenschenkel" },
    { name: "putenbrust", label: "Putenbrust" },
    { name: "truthahn", label: "Truthahn" },
    { name: "ente", label: "Ente" },
  ],
  fleisch: [
    { name: "hackfleisch", label: "Hackfleisch" },
    { name: "rindfleisch", label: "Rindfleisch" },
    { name: "schweinefleisch", label: "Schweinefleisch" },
    { name: "speck", label: "Speck" },
    { name: "schinken", label: "Schinken" },
    { name: "salami", label: "Salami" },
    { name: "lamm", label: "Lamm" },
    { name: "bratwurst", label: "Bratwurst" },
    { name: "rinderhack", label: "Rinderhack" },
  ],
  fisch: [
    { name: "lachs", label: "Lachs" },
    { name: "thunfisch", label: "Thunfisch" },
    { name: "garnelen", label: "Garnelen" },
    { name: "kabeljau", label: "Kabeljau" },
    { name: "forelle", label: "Forelle" },
    { name: "pangasius", label: "Pangasius" },
    { name: "tintenfisch", label: "Tintenfisch" },
    { name: "muscheln", label: "Muscheln" },
    { name: "sardinen", label: "Sardinen" },
    { name: "dorade", label: "Dorade" },
  ],
};

// --- Gemüse ---
const VEGETABLES = [
  "tomaten", "paprika", "zwiebel", "knoblauch", "karotten", "zucchini",
  "brokkoli", "spinat", "pilze", "mais", "erbsen", "gurke", "aubergine",
  "blumenkohl", "grüne bohnen", "sellerie", "lauch", "fenchel",
  "süßkartoffel", "kürbis", "rote bete", "rosenkohl", "mangold",
  "pak choi", "bambussprossen", "sojasprossen", "frühlingszwiebeln",
  "radieschen", "avocado", "artischocken", "okra", "chinakohl",
];

// --- Kohlenhydrate ---
const CARBS = [
  { name: "spaghetti", label: "Spaghetti" },
  { name: "penne", label: "Penne" },
  { name: "fusilli", label: "Fusilli" },
  { name: "tagliatelle", label: "Tagliatelle" },
  { name: "reis", label: "Reis" },
  { name: "basmatireis", label: "Basmatireis" },
  { name: "jasminreis", label: "Jasminreis" },
  { name: "risottoreis", label: "Risottoreis" },
  { name: "nudeln", label: "Nudeln" },
  { name: "reisnudeln", label: "Reisnudeln" },
  { name: "udon-nudeln", label: "Udon-Nudeln" },
  { name: "glasnudeln", label: "Glasnudeln" },
  { name: "couscous", label: "Couscous" },
  { name: "bulgur", label: "Bulgur" },
  { name: "quinoa", label: "Quinoa" },
  { name: "polenta", label: "Polenta" },
  { name: "kartoffeln", label: "Kartoffeln" },
  { name: "süßkartoffel", label: "Süßkartoffel" },
  { name: "brot", label: "Brot" },
  { name: "tortilla", label: "Tortilla" },
  { name: "fladenbrot", label: "Fladenbrot" },
  { name: "gnocchi", label: "Gnocchi" },
  { name: "spätzle", label: "Spätzle" },
  { name: "haferflocken", label: "Haferflocken" },
];

// --- Saucen / Basen ---
const SAUCES = [
  { name: "tomatensauce", ingredients: ["tomaten", "knoblauch", "olivenöl", "basilikum"], label: "Tomatensauce" },
  { name: "currysauce", ingredients: ["currypulver", "kokosmilch", "knoblauch", "ingwer"], label: "Curry-Sauce" },
  { name: "sahnesauce", ingredients: ["sahne", "butter", "salz"], label: "Sahnesauce" },
  { name: "pestosauce", ingredients: ["basilikum", "pinienkerne", "olivenöl", "knoblauch"], label: "Pesto" },
  { name: "sojasauce_base", ingredients: ["sojasauce", "sesamöl", "knoblauch", "ingwer"], label: "Soja-Sauce" },
  { name: "erdnusssauce", ingredients: ["erdnussbutter", "sojasauce", "limette", "chiliflocken"], label: "Erdnuss-Sauce" },
  { name: "teriyakisauce", ingredients: ["sojasauce", "honig", "knoblauch", "ingwer"], label: "Teriyaki-Sauce" },
  { name: "tzatziki", ingredients: ["joghurt", "gurke", "knoblauch", "zitrone"], label: "Tzatziki" },
  { name: "bechamel", ingredients: ["butter", "mehl", "milch", "salz"], label: "Béchamel" },
  { name: "chimichurri", ingredients: ["petersilie", "knoblauch", "olivenöl", "essig"], label: "Chimichurri" },
  { name: "guacamole_sauce", ingredients: ["avocado", "limette", "salz", "koriander"], label: "Guacamole" },
  { name: "miso", ingredients: ["misopaste", "sesamöl", "ingwer", "frühlingszwiebeln"], label: "Miso-Sauce" },
  { name: "harissa", ingredients: ["paprika", "knoblauch", "kreuzkümmel", "olivenöl", "chiliflocken"], label: "Harissa" },
  { name: "kokossauce", ingredients: ["kokosmilch", "currypulver", "knoblauch", "limette"], label: "Kokos-Sauce" },
  { name: "salsa", ingredients: ["tomaten", "zwiebel", "koriander", "limette", "chiliflocken"], label: "Salsa" },
  { name: "aioli", ingredients: ["knoblauch", "olivenöl", "zitrone", "salz"], label: "Aioli" },
];

// --- Kochmethoden ---
const COOKING_METHODS = [
  { method: "Pfanne", steps: ["In der Pfanne bei mittlerer Hitze anbraten.", "Regelmäßig wenden.", "Bis zur gewünschten Bräunung garen."], time: 0 },
  { method: "Ofen", steps: ["Ofen auf 200°C vorheizen.", "Auf einem Backblech verteilen.", "Im Ofen backen bis es goldbraun ist."], time: 10 },
  { method: "Topf", steps: ["In einem großen Topf erhitzen.", "Unter Rühren köcheln lassen.", "Bis alles gar ist."], time: 5 },
  { method: "Wok", steps: ["Wok stark erhitzen.", "Alles unter schnellem Rühren anbraten.", "Sofort servieren."], time: -5 },
  { method: "Grill", steps: ["Grill auf hohe Hitze vorheizen.", "Direkt über der Hitze grillen.", "Regelmäßig wenden."], time: 5 },
  { method: "Dampf", steps: ["Wasser in einem Dämpfer aufkochen.", "Zutaten in den Dämpfeinsatz legen.", "Zugedeckt dämpfen."], time: 0 },
];

// --- Gewürze & Extras ---
const SPICE_SETS: Record<string, string[]> = {
  italienisch: ["basilikum", "oregano", "olivenöl", "salz", "pfeffer"],
  asiatisch: ["sojasauce", "sesamöl", "ingwer", "knoblauch"],
  mexikanisch: ["kreuzkümmel", "chiliflocken", "koriander", "limette"],
  indisch: ["currypulver", "kurkuma", "kreuzkümmel", "ingwer", "knoblauch"],
  griechisch: ["oregano", "olivenöl", "zitrone", "knoblauch"],
  orientalisch: ["kreuzkümmel", "zimt", "koriander", "kurkuma"],
  thai: ["zitronengras", "ingwer", "kokosmilch", "limette", "chiliflocken"],
  deutsch: ["salz", "pfeffer", "petersilie", "muskatnuss"],
  französisch: ["butter", "estragon", "schalotten", "weißwein"],
  universal: ["salz", "pfeffer", "olivenöl"],
};

// --- Dish-Typen (was wird gekocht) ---
const DISH_TYPES = [
  { type: "Pfanne", template: "{protein} {carb}-Pfanne {style}", desc: "{style2} {protein} mit {carb} und {veg} aus der Pfanne.", meal: "hauptgericht" as MealType },
  { type: "Bowl", template: "{style} {protein}-Bowl mit {carb}", desc: "Bunte Bowl mit {protein}, {carb} und frischem {veg}.", meal: "hauptgericht" as MealType },
  { type: "Curry", template: "{style} {protein}-Curry", desc: "Aromatisches {style2} Curry mit {protein} und {veg}.", meal: "hauptgericht" as MealType },
  { type: "Salat", template: "{style} {protein}-Salat mit {veg}", desc: "Frischer Salat mit {protein}, {veg} und {carb}.", meal: "hauptgericht" as MealType },
  { type: "Suppe", template: "{style} {protein}-{veg}-Suppe", desc: "Wärmende Suppe mit {protein} und {veg}.", meal: "hauptgericht" as MealType },
  { type: "Wrap", template: "{style} {protein}-Wrap", desc: "{protein} im Wrap mit {veg} und {sauce}.", meal: "hauptgericht" as MealType },
  { type: "Auflauf", template: "{style} {protein}-{carb}-Auflauf", desc: "Überbackener Auflauf mit {protein}, {carb} und {veg}.", meal: "hauptgericht" as MealType },
  { type: "Pasta", template: "{carb} mit {protein} {style}", desc: "{style2} {carb} mit {protein} und {sauce}.", meal: "hauptgericht" as MealType },
  { type: "Eintopf", template: "{style} {protein}-Eintopf mit {veg}", desc: "Herzhafter Eintopf mit {protein} und {veg}.", meal: "hauptgericht" as MealType },
  { type: "Tacos", template: "{style} {protein}-Tacos", desc: "Knusprige Tacos mit {protein}, {veg} und {sauce}.", meal: "hauptgericht" as MealType },
  { type: "Burger", template: "{style} {protein}-Burger", desc: "Saftiger Burger mit {protein} und {veg}.", meal: "hauptgericht" as MealType },
  { type: "Risotto", template: "{style} {protein}-Risotto mit {veg}", desc: "Cremiges Risotto mit {protein} und {veg}.", meal: "hauptgericht" as MealType },
  { type: "Stir-Fry", template: "{style} {protein}-Stir-Fry mit {veg}", desc: "Knackiges Wok-Gericht mit {protein} und {veg}.", meal: "hauptgericht" as MealType },
  { type: "Toast", template: "{style} {protein}-Toast", desc: "Getoastetes Brot mit {protein}, {veg} und {sauce}.", meal: "hauptgericht" as MealType },
  { type: "Gratin", template: "{style} {protein}-{veg}-Gratin", desc: "Im Ofen überbacken mit {protein} und {veg}.", meal: "hauptgericht" as MealType },
  { type: "Sandwich", template: "{style} {protein}-Sandwich mit {veg}", desc: "Belegtes Sandwich mit {protein} und frischem {veg}.", meal: "hauptgericht" as MealType },
  { type: "Omelett", template: "{style} {protein}-Omelett", desc: "Fluffiges Omelett mit {protein} und {veg}.", meal: "hauptgericht" as MealType },
  { type: "Beilage", template: "{style} {veg} mit {sauce}", desc: "{style2} {veg} mit {sauce} als Beilage oder Hauptgericht.", meal: "hauptgericht" as MealType },
];

// --- Frühstücks-Typen ---
const BREAKFAST_TYPES = [
  { type: "Porridge", template: "{style} Porridge mit {veg}", desc: "Warmes Porridge mit frischen Toppings.", meal: "frühstück" as MealType },
  { type: "Smoothie Bowl", template: "{style} Smoothie Bowl", desc: "Cremige Smoothie Bowl mit Frucht-Toppings.", meal: "frühstück" as MealType },
  { type: "Frühstücks-Bowl", template: "{style} Frühstücks-Bowl mit {protein}", desc: "Nährende Frühstücks-Bowl mit {protein} und {veg}.", meal: "frühstück" as MealType },
  { type: "Pancakes", template: "{style} {protein}-Pancakes", desc: "Fluffige Pancakes mit {veg} und {sauce}.", meal: "frühstück" as MealType },
  { type: "Müsli", template: "{style} Müsli mit {veg}", desc: "Knuspriges Müsli mit frischen Früchten.", meal: "frühstück" as MealType },
  { type: "Overnight Oats", template: "{style} Overnight Oats", desc: "Über Nacht eingeweichte Haferflocken mit {veg}.", meal: "frühstück" as MealType },
  { type: "Rührei", template: "{style} Rührei mit {veg}", desc: "Cremiges Rührei mit {veg} und {protein}.", meal: "frühstück" as MealType },
  { type: "Frühstücks-Wrap", template: "{style} Frühstücks-Wrap mit {protein}", desc: "Gefüllter Wrap mit {protein} und {veg} zum Frühstück.", meal: "frühstück" as MealType },
  { type: "Granola", template: "{style} Granola mit {veg}", desc: "Selbstgemachte Granola mit {veg}.", meal: "frühstück" as MealType },
  { type: "Frühstücks-Toast", template: "{style} {protein}-Frühstücks-Toast", desc: "Knuspriger Toast mit {protein} und {veg}.", meal: "frühstück" as MealType },
  { type: "Açaí Bowl", template: "{style} Açaí Bowl", desc: "Fruchtige Açaí Bowl mit Toppings.", meal: "frühstück" as MealType },
  { type: "Waffeln", template: "{style} Waffeln mit {veg}", desc: "Goldbraune Waffeln mit {veg} und {sauce}.", meal: "frühstück" as MealType },
  { type: "Shakshuka", template: "{style} Shakshuka mit {veg}", desc: "Eier in würziger Tomatensauce mit {veg}.", meal: "frühstück" as MealType },
  { type: "Bagel", template: "{style} {protein}-Bagel", desc: "Belegter Bagel mit {protein} und {veg}.", meal: "frühstück" as MealType },
  { type: "Crêpes", template: "{style} Crêpes mit {veg}", desc: "Dünne Crêpes mit {veg} und {sauce}.", meal: "frühstück" as MealType },
];

// --- Snack/Dessert-Typen ---
const SNACK_TYPES = [
  { type: "Energy Balls", template: "{style} Energy Balls mit {protein}", desc: "Gesunde Energy Balls mit {protein} und {veg}.", meal: "snack" as MealType },
  { type: "Muffins", template: "{style} {veg}-Muffins", desc: "Saftige Muffins mit {veg} und {sauce}.", meal: "snack" as MealType },
  { type: "Brownies", template: "{style} {protein}-Brownies", desc: "Fudgy Brownies mit {protein}.", meal: "snack" as MealType },
  { type: "Pudding", template: "{style} {veg}-Pudding", desc: "Cremiger Pudding mit {veg}.", meal: "snack" as MealType },
  { type: "Mousse", template: "{style} {veg}-Mousse", desc: "Luftige Mousse mit {veg}.", meal: "snack" as MealType },
  { type: "Riegel", template: "{style} {protein}-Riegel", desc: "Knusprige Riegel mit {protein} und {veg}.", meal: "snack" as MealType },
  { type: "Crumble", template: "{style} {veg}-Crumble", desc: "Warmer Crumble mit {veg} und Streuseln.", meal: "snack" as MealType },
  { type: "Smoothie", template: "{style} {veg}-Smoothie", desc: "Fruchtiger Smoothie mit {veg}.", meal: "snack" as MealType },
  { type: "Cookies", template: "{style} {protein}-Cookies", desc: "Knusprige Cookies mit {protein}.", meal: "snack" as MealType },
  { type: "Nachtisch-Bowl", template: "{style} Dessert-Bowl mit {veg}", desc: "Süße Bowl mit {veg} und {sauce}.", meal: "snack" as MealType },
];

// ========== GENERATOR ==========

// Einfacher, deterministischer Pseudo-Zufallsgenerator (Seed-basiert)
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xFFFFFFFF;
    return (s >>> 0) / 0xFFFFFFFF;
  };
}

function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}

function pickN<T>(arr: T[], n: number, rand: () => number): T[] {
  const shuffled = [...arr].sort(() => rand() - 0.5);
  return shuffled.slice(0, Math.min(n, arr.length));
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function generateRecipes(count: number, startId: number): Recipe[] {
  const recipes: Recipe[] = [];
  const rand = seededRandom(42);
  const usedNames = new Set<string>();

  const allProteins = [
    ...PROTEINS.vegan.map(p => ({ ...p, diet: ["vegan", "vegetarisch"] as DietTag[] })),
    ...PROTEINS.vegetarisch.map(p => ({ ...p, diet: ["vegetarisch"] as DietTag[] })),
    ...PROTEINS.geflügel.map(p => ({ ...p, diet: ["fleisch", "geflügel"] as DietTag[] })),
    ...PROTEINS.fleisch.map(p => ({ ...p, diet: ["fleisch"] as DietTag[] })),
    ...PROTEINS.fisch.map(p => ({ ...p, diet: ["fisch"] as DietTag[] })),
  ];

  const spiceKeys = Object.keys(SPICE_SETS);
  const motivations: ("faul" | "normal" | "motiviert")[] = ["faul", "normal", "motiviert"];

  for (let i = 0; i < count; i++) {
    const protein = pick(allProteins, rand);
    const veg1 = pick(VEGETABLES, rand);
    let veg2 = pick(VEGETABLES, rand);
    while (veg2 === veg1) veg2 = pick(VEGETABLES, rand);
    const carb = pick(CARBS, rand);
    const sauce = pick(SAUCES, rand);

    // Ca. 20% Frühstück, 15% Snacks, 65% Hauptgericht
    const typeRoll = rand();
    const isBreakfast = typeRoll < 0.20;
    const isSnack = !isBreakfast && typeRoll < 0.35;
    const dish = isBreakfast ? pick(BREAKFAST_TYPES, rand) : isSnack ? pick(SNACK_TYPES, rand) : pick(DISH_TYPES, rand);
    const mealType = dish.meal;

    const cuisine = pick(CUISINES, rand);
    const spiceKey = pick(spiceKeys, rand);
    const spices = SPICE_SETS[spiceKey];
    const cookMethod = pick(COOKING_METHODS, rand);
    const motivation = pick(motivations, rand);

    // Zeit berechnen
    const baseTime = motivation === "faul" ? 10 : motivation === "normal" ? 25 : 45;
    const timeVariation = Math.floor(rand() * 15) - 5;
    const time = Math.max(5, Math.min(120, baseTime + timeVariation + cookMethod.time));

    // Name generieren
    let name = dish.template
      .replace("{protein}", capitalize(protein.label))
      .replace("{carb}", capitalize(carb.label))
      .replace("{veg}", capitalize(veg1))
      .replace("{style}", cuisine)
      .replace("{sauce}", sauce.label);

    // Duplikate vermeiden
    if (usedNames.has(name)) {
      name += ` mit ${capitalize(veg2)}`;
    }
    if (usedNames.has(name)) {
      name += ` (${cookMethod.method})`;
    }
    usedNames.add(name);

    // Beschreibung
    const desc = dish.desc
      .replace(/{protein}/g, protein.label)
      .replace(/{carb}/g, carb.label)
      .replace(/{veg}/g, veg1)
      .replace(/{style}/g, cuisine)
      .replace(/{style2}/g, cuisine + "e" + (cuisine.endsWith("sch") ? "s" : "r"))
      .replace(/{sauce}/g, sauce.label);

    // Zutaten zusammenstellen
    const ingredients = [
      protein.name,
      carb.name,
      veg1,
      veg2,
      ...sauce.ingredients.slice(0, 2),
      ...pickN(spices, 2, rand),
    ];
    // Duplikate entfernen
    const uniqueIngredients = [...new Set(ingredients)];

    // Mengenangaben generieren
    const PROTEIN_AMOUNTS = ["200g", "250g", "300g", "150g", "400g"];
    const VEG_AMOUNTS = ["1 mittelgroße", "2 kleine", "150g", "200g", "1 große", "½"];
    const CARB_AMOUNTS = ["200g", "250g", "300g", "150g", "2 Portionen"];
    const SPICE_AMOUNTS = ["1 TL", "½ TL", "1 Prise", "2 TL", "nach Geschmack"];
    const SAUCE_AMOUNTS = ["2 EL", "3 EL", "100ml", "50ml", "1 EL"];

    const ingredientDetails: IngredientDetail[] = uniqueIngredients.map((ing, idx) => {
      let amount: string;
      if (idx === 0) amount = pick(PROTEIN_AMOUNTS, rand);
      else if (idx === 1) amount = pick(CARB_AMOUNTS, rand);
      else if (idx <= 3) amount = pick(VEG_AMOUNTS, rand);
      else if (idx <= 5) amount = pick(SAUCE_AMOUNTS, rand);
      else amount = pick(SPICE_AMOUNTS, rand);
      return { name: capitalize(ing), amount };
    });

    // Küchengeräte
    const TOOL_MAP: Record<string, string[]> = {
      Pfanne: ["Pfanne", "Pfannenwender", "Messer", "Schneidebrett"],
      Ofen: ["Backblech", "Backpapier", "Messer", "Schneidebrett", "Ofen"],
      Topf: ["Großer Topf", "Kochlöffel", "Messer", "Schneidebrett"],
      Wok: ["Wok", "Wokwender", "Messer", "Schneidebrett"],
      Grill: ["Grillrost", "Grillzange", "Messer", "Schneidebrett"],
      Dampf: ["Dämpfeinsatz", "Topf mit Deckel", "Messer", "Schneidebrett"],
    };
    const tools = TOOL_MAP[cookMethod.method] || ["Pfanne", "Messer", "Schneidebrett"];

    // Kalorien schätzen
    const mealReduction = mealType === "frühstück" ? -150 : mealType === "snack" ? -200 : 0;
    const baseCalories = protein.diet.includes("vegan") ? 350 : protein.diet.includes("fisch") ? 420 : 500;
    const calorieVariation = Math.floor(rand() * 200) - 50;
    const calories = Math.max(100, baseCalories + calorieVariation + mealReduction);

    const difficultyMap: Record<string, string> = { faul: "einfach", normal: "mittel", motiviert: "anspruchsvoll" };

    // Schritte generieren
    const steps = [
      `${capitalize(uniqueIngredients[0])} vorbereiten und in mundgerechte Stücke schneiden.`,
      `${capitalize(veg1)} und ${veg2} waschen und klein schneiden.`,
      ...cookMethod.steps,
      `${sauce.label} dazugeben und gut vermengen.`,
      `Mit ${pickN(spices, 2, rand).join(" und ")} abschmecken.`,
      `Auf einem Teller anrichten und servieren.`,
    ];

    recipes.push({
      id: startId + i,
      name,
      description: desc,
      ingredients: uniqueIngredients,
      ingredientDetails,
      steps,
      timeMinutes: time,
      motivation,
      diet: protein.diet,
      mealType,
      servings: Math.floor(rand() * 3) + 2,
      tools,
      calories,
      difficulty: difficultyMap[motivation] || "mittel",
      tips: [
        `Passt hervorragend zu ${pick(CUISINES, rand).toLowerCase()}en Beilagen.`,
        `Reste halten im Kühlschrank 2-3 Tage.`,
      ],
    });
  }

  return recipes;
}
