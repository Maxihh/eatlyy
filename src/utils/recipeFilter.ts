// 🔍 Rezept-Filter-Logik
// Filtert Rezepte nach Zutaten, Zeit, Motivation und Ernährung
// Gibt ALLE passenden Rezepte zurück, sortiert nach Relevanz

import recipes, { Recipe, DietTag, MealType } from "../data/recipes";

export interface FilterOptions {
  ingredients: string[];
  maxTime: number;
  motivation: "faul" | "normal" | "motiviert";
  dietFilters: DietFilter[];
  allergyFilters: AllergyFilter[];
  mealType?: MealType;
}

// Ernährungsfilter-Typen
export type DietFilter =
  | "vegetarisch"
  | "vegan"
  | "kein_fleisch"
  | "kein_fisch"
  | "kein_geflügel";

// Allergie-Filter-Typen
export type AllergyFilter =
  | "glutenfrei"
  | "laktosefrei"
  | "nussfrei"
  | "eifrei"
  | "sojafrei";

// Zutaten die Allergene enthalten
const GLUTEN_INGREDIENTS = [
  "mehl", "spaghetti", "penne", "fusilli", "tagliatelle", "nudeln", "brot",
  "tortilla", "fladenbrot", "gnocchi", "spätzle", "couscous", "bulgur",
  "paniermehl", "semmel", "toast", "udon-nudeln", "seitan", "baguette",
  "croissant", "bagel", "waffel", "crêpe", "pancake", "muffin", "brownie",
  "cookie", "keks", "kuchen", "pizza",
];

const LACTOSE_INGREDIENTS = [
  "milch", "sahne", "butter", "käse", "mozzarella", "feta", "halloumi",
  "ricotta", "parmesan", "gouda", "cheddar", "paneer", "quark", "joghurt",
  "mascarpone", "schmand", "crème fraîche", "frischkäse",
];

const NUT_INGREDIENTS = [
  "erdnüsse", "cashews", "mandeln", "walnüsse", "haselnüsse", "pinienkerne",
  "erdnussbutter", "mandelmus", "nüsse", "pecannüsse", "macadamia",
  "pistazien", "tahini",
];

const EGG_INGREDIENTS = ["eier", "ei", "eigelb", "eiweiß"];

const SOY_INGREDIENTS = [
  "sojasauce", "tofu", "tempeh", "edamame", "misopaste", "sojamilch",
  "sojasprossen",
];

function normalize(str: string): string {
  return str.toLowerCase().trim();
}

/**
 * Berechnet wie viele Zutaten des Users im Rezept vorkommen.
 * Gibt die Anzahl der Matches zurück.
 */
function countMatches(
  userIngredients: string[],
  recipeIngredients: string[]
): number {
  const normalizedUser = userIngredients.map(normalize);
  const normalizedRecipe = recipeIngredients.map(normalize);

  return normalizedRecipe.filter((ri) =>
    normalizedUser.some((ui) => ri.includes(ui) || ui.includes(ri))
  ).length;
}

/**
 * Prüft ob ein Rezept die Ernährungsfilter erfüllt.
 */
function matchesDietFilters(recipe: Recipe, filters: DietFilter[]): boolean {
  for (const filter of filters) {
    switch (filter) {
      case "vegetarisch":
        if (!recipe.diet.includes("vegetarisch") && !recipe.diet.includes("vegan")) return false;
        break;
      case "vegan":
        if (!recipe.diet.includes("vegan")) return false;
        break;
      case "kein_fleisch":
        if (recipe.diet.includes("fleisch") || recipe.diet.includes("geflügel")) return false;
        break;
      case "kein_fisch":
        if (recipe.diet.includes("fisch")) return false;
        break;
      case "kein_geflügel":
        if (recipe.diet.includes("geflügel")) return false;
        break;
    }
  }
  return true;
}

/**
 * Prüft ob ein Rezept die Allergie-Filter erfüllt.
 */
function matchesAllergyFilters(recipe: Recipe, filters: AllergyFilter[]): boolean {
  if (filters.length === 0) return true;
  const ings = recipe.ingredients.map((i) => i.toLowerCase());
  for (const filter of filters) {
    switch (filter) {
      case "glutenfrei":
        if (ings.some((i) => GLUTEN_INGREDIENTS.some((g) => i.includes(g) || g.includes(i)))) return false;
        break;
      case "laktosefrei":
        if (ings.some((i) => LACTOSE_INGREDIENTS.some((l) => i.includes(l) || l.includes(i)))) return false;
        break;
      case "nussfrei":
        if (ings.some((i) => NUT_INGREDIENTS.some((n) => i.includes(n) || n.includes(i)))) return false;
        break;
      case "eifrei":
        if (ings.some((i) => EGG_INGREDIENTS.some((e) => i.includes(e) || e.includes(i)))) return false;
        break;
      case "sojafrei":
        if (ings.some((i) => SOY_INGREDIENTS.some((s) => i.includes(s) || s.includes(i)))) return false;
        break;
    }
  }
  return true;
}

const MOTIVATION_LEVELS = { faul: 1, normal: 2, motiviert: 3 };

/**
 * Findet ALLE passenden Rezepte, sortiert nach Relevanz.
 * Motivation-Logik: "motiviert" sieht ALLE Rezepte, "normal" sieht faul+normal, "faul" nur faul.
 */
export function findRecipes(options: FilterOptions): Recipe[] {
  const { ingredients, maxTime, motivation, dietFilters, allergyFilters, mealType } = options;
  const userLevel = MOTIVATION_LEVELS[motivation];

  // Alle Rezepte filtern
  const scored = recipes
    .filter((recipe) => {
      // Mahlzeit-Filter
      if (mealType && recipe.mealType !== mealType) return false;
      // Zeit-Filter
      if (recipe.timeMinutes > maxTime) return false;
      // Motivation-Filter: Zeige alle Rezepte BIS zum gewählten Level
      const recipeLevel = MOTIVATION_LEVELS[recipe.motivation];
      if (recipeLevel > userLevel) return false;
      // Ernährungs-Filter
      if (!matchesDietFilters(recipe, dietFilters)) return false;
      // Allergie-Filter
      if (!matchesAllergyFilters(recipe, allergyFilters)) return false;
      return true;
    })
    .map((recipe) => ({
      recipe,
      matches: countMatches(ingredients, recipe.ingredients),
      score: countMatches(ingredients, recipe.ingredients) / recipe.ingredients.length,
    }))
    // Mindestens 1 Zutat muss passen
    .filter((item) => item.matches >= 1)
    // Nach Score (Anteil gematchter Zutaten), dann nach Anzahl Matches sortieren
    .sort((a, b) => b.score - a.score || b.matches - a.matches);

  return scored.map((item) => item.recipe);
}

/**
 * Gibt EIN zufälliges passendes Rezept zurück (für Kompatibilität).
 */
export function findRecipe(options: FilterOptions): Recipe | null {
  const results = findRecipes(options);
  if (results.length === 0) return null;
  return results[Math.floor(Math.random() * Math.min(results.length, 5))];
}
