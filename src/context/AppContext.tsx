// 🧠 App-Context: Verwaltet den globalen State der App

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Recipe, MealType } from "../data/recipes";
import allRecipes from "../data/recipes";
import { findRecipes, DietFilter, AllergyFilter } from "../utils/recipeFilter";

type Motivation = "faul" | "normal" | "motiviert";

// Kalorien-Eintrag
export interface CalorieEntry {
  id: string;
  recipeId: number;
  recipeName: string;
  calories: number;
  mealType: MealType;
  date: string; // YYYY-MM-DD
  timestamp: number;
}

// Wochenplan-Eintrag
export interface WeekPlanEntry {
  date: string;         // YYYY-MM-DD
  slot: MealType;       // frühstück | hauptgericht | snack
  recipe: Recipe;
}

// Einkaufsliste-Eintrag
export interface ShoppingItem {
  name: string;
  amount?: string;
  checked: boolean;
  recipeId?: number;
}

interface AppContextType {
  ingredients: string[];
  maxTime: number;
  motivation: Motivation;
  dietFilters: DietFilter[];
  allergyFilters: AllergyFilter[];
  mealType: MealType;
  results: Recipe[];
  hasSearched: boolean;
  calorieEntries: CalorieEntry[];
  // Favoriten
  favorites: number[];
  toggleFavorite: (recipeId: number) => void;
  isFavorite: (recipeId: number) => boolean;
  getFavoriteRecipes: () => Recipe[];
  // Wochenplan
  weekPlan: WeekPlanEntry[];
  addToWeekPlan: (date: string, slot: MealType, recipe: Recipe) => void;
  removeFromWeekPlan: (date: string, slot: MealType) => void;
  getWeekPlan: (date: string) => WeekPlanEntry[];
  // Einkaufsliste
  shoppingList: ShoppingItem[];
  addToShoppingList: (items: ShoppingItem[]) => void;
  toggleShoppingItem: (name: string) => void;
  removeShoppingItem: (name: string) => void;
  clearShoppingList: () => void;
  generateShoppingList: (recipe: Recipe, servings: number) => void;
  // Bestehende
  addIngredient: (ingredient: string) => void;
  removeIngredient: (ingredient: string) => void;
  setMaxTime: (time: number) => void;
  setMotivation: (motivation: Motivation) => void;
  toggleDietFilter: (filter: DietFilter) => void;
  toggleAllergyFilter: (filter: AllergyFilter) => void;
  setMealType: (mealType: MealType) => void;
  searchRecipes: () => void;
  reset: () => void;
  logCalories: (recipe: Recipe) => void;
  removeCalorieEntry: (id: string) => void;
  getTodayCalories: () => number;
  getWeekCalories: () => { day: string; calories: number }[];
  getMonthCalories: () => { day: number; calories: number }[];
  getTodayEntries: () => CalorieEntry[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = "eatly_last_ingredients";
const CALORIES_KEY = "eatly_calorie_log";
const FAVORITES_KEY = "eatly_favorites";
const WEEKPLAN_KEY = "eatly_weekplan";
const SHOPPING_KEY = "eatly_shopping";
const ALLERGIES_KEY = "eatly_allergies";

function getDateStr(date: Date = new Date()): string {
  return date.toISOString().split("T")[0];
}

function getWeekDates(): string[] {
  const dates: string[] = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    dates.push(getDateStr(d));
  }
  return dates;
}

const WEEKDAYS = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];

/** Skaliert Mengenangaben wie "200g", "2 EL", "1 Dose" mit einem Multiplikator */
function scaleAmount(amount: string, multiplier: number): string {
  if (multiplier === 1) return amount;
  const match = amount.match(/^([\d.,/½¼¾]+)\s*(.*)/);
  if (!match) return amount;
  let num = parseFloat(match[1].replace(",", ".").replace("½", "0.5").replace("¼", "0.25").replace("¾", "0.75"));
  if (isNaN(num)) return amount;
  num = Math.round(num * multiplier * 10) / 10;
  const numStr = num % 1 === 0 ? num.toString() : num.toFixed(1);
  return `${numStr} ${match[2]}`.trim();
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [maxTime, setMaxTime] = useState<number>(30);
  const [motivation, setMotivation] = useState<Motivation>("normal");
  const [dietFilters, setDietFilters] = useState<DietFilter[]>([]);
  const [allergyFilters, setAllergyFilters] = useState<AllergyFilter[]>([]);
  const [mealType, setMealType] = useState<MealType>("hauptgericht");
  const [results, setResults] = useState<Recipe[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [calorieEntries, setCalorieEntries] = useState<CalorieEntry[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [weekPlan, setWeekPlan] = useState<WeekPlanEntry[]>([]);
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>([]);

  // Daten laden
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
      if (stored) {
        try { const parsed = JSON.parse(stored); if (Array.isArray(parsed)) setIngredients(parsed); } catch { /* ignore */ }
      }
    });
    AsyncStorage.getItem(CALORIES_KEY).then((stored) => {
      if (stored) {
        try { const parsed = JSON.parse(stored); if (Array.isArray(parsed)) setCalorieEntries(parsed); } catch { /* ignore */ }
      }
    });
    AsyncStorage.getItem(FAVORITES_KEY).then((stored) => {
      if (stored) {
        try { const parsed = JSON.parse(stored); if (Array.isArray(parsed)) setFavorites(parsed); } catch { /* ignore */ }
      }
    });
    AsyncStorage.getItem(WEEKPLAN_KEY).then((stored) => {
      if (stored) {
        try { const parsed = JSON.parse(stored); if (Array.isArray(parsed)) setWeekPlan(parsed); } catch { /* ignore */ }
      }
    });
    AsyncStorage.getItem(SHOPPING_KEY).then((stored) => {
      if (stored) {
        try { const parsed = JSON.parse(stored); if (Array.isArray(parsed)) setShoppingList(parsed); } catch { /* ignore */ }
      }
    });
    AsyncStorage.getItem(ALLERGIES_KEY).then((stored) => {
      if (stored) {
        try { const parsed = JSON.parse(stored); if (Array.isArray(parsed)) setAllergyFilters(parsed); } catch { /* ignore */ }
      }
    });
  }, []);

  // Zutaten speichern
  useEffect(() => {
    if (ingredients.length > 0) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(ingredients));
    }
  }, [ingredients]);

  // Kalorien speichern
  useEffect(() => {
    AsyncStorage.setItem(CALORIES_KEY, JSON.stringify(calorieEntries));
  }, [calorieEntries]);

  // Favoriten speichern
  useEffect(() => {
    AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  // Wochenplan speichern
  useEffect(() => {
    AsyncStorage.setItem(WEEKPLAN_KEY, JSON.stringify(weekPlan));
  }, [weekPlan]);

  // Einkaufsliste speichern
  useEffect(() => {
    AsyncStorage.setItem(SHOPPING_KEY, JSON.stringify(shoppingList));
  }, [shoppingList]);

  // Allergien speichern
  useEffect(() => {
    AsyncStorage.setItem(ALLERGIES_KEY, JSON.stringify(allergyFilters));
  }, [allergyFilters]);

  const addIngredient = (ingredient: string) => {
    const trimmed = ingredient.trim().toLowerCase();
    if (trimmed && !ingredients.includes(trimmed)) {
      setIngredients((prev) => [...prev, trimmed]);
    }
  };

  const removeIngredient = (ingredient: string) => {
    setIngredients((prev) => prev.filter((i) => i !== ingredient));
  };

  const toggleDietFilter = (filter: DietFilter) => {
    setDietFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  const toggleAllergyFilter = (filter: AllergyFilter) => {
    setAllergyFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  const searchRecipes = () => {
    const found = findRecipes({ ingredients, maxTime, motivation, dietFilters, allergyFilters, mealType });
    setResults(found);
    setHasSearched(true);
  };

  const reset = () => {
    setResults([]);
    setHasSearched(false);
  };

  // Kalorien-Tracking
  const logCalories = (recipe: Recipe) => {
    const entry: CalorieEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      recipeId: recipe.id,
      recipeName: recipe.name,
      calories: recipe.calories || 0,
      mealType: recipe.mealType,
      date: getDateStr(),
      timestamp: Date.now(),
    };
    setCalorieEntries((prev) => [...prev, entry]);
  };

  const removeCalorieEntry = (id: string) => {
    setCalorieEntries((prev) => prev.filter((e) => e.id !== id));
  };

  // ===== Favoriten =====
  const toggleFavorite = (recipeId: number) => {
    setFavorites((prev) =>
      prev.includes(recipeId)
        ? prev.filter((id) => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  const isFavorite = useCallback(
    (recipeId: number) => favorites.includes(recipeId),
    [favorites]
  );

  const getFavoriteRecipes = useCallback((): Recipe[] => {
    return allRecipes.filter((r) => favorites.includes(r.id));
  }, [favorites]);

  // ===== Wochenplan =====
  const addToWeekPlan = (date: string, slot: MealType, recipe: Recipe) => {
    setWeekPlan((prev) => {
      const filtered = prev.filter((e) => !(e.date === date && e.slot === slot));
      return [...filtered, { date, slot, recipe }];
    });
  };

  const removeFromWeekPlan = (date: string, slot: MealType) => {
    setWeekPlan((prev) => prev.filter((e) => !(e.date === date && e.slot === slot)));
  };

  const getWeekPlanForDate = (date: string): WeekPlanEntry[] => {
    return weekPlan.filter((e) => e.date === date);
  };

  // ===== Einkaufsliste =====
  const addToShoppingList = (items: ShoppingItem[]) => {
    setShoppingList((prev) => {
      const newList = [...prev];
      for (const item of items) {
        if (!newList.some((i) => i.name.toLowerCase() === item.name.toLowerCase())) {
          newList.push(item);
        }
      }
      return newList;
    });
  };

  const toggleShoppingItem = (name: string) => {
    setShoppingList((prev) =>
      prev.map((item) => item.name === name ? { ...item, checked: !item.checked } : item)
    );
  };

  const removeShoppingItem = (name: string) => {
    setShoppingList((prev) => prev.filter((item) => item.name !== name));
  };

  const clearShoppingList = () => setShoppingList([]);

  const generateShoppingList = (recipe: Recipe, servings: number) => {
    const multiplier = recipe.servings ? servings / recipe.servings : 1;
    const items: ShoppingItem[] = [];

    if (recipe.ingredientDetails && recipe.ingredientDetails.length > 0) {
      for (const detail of recipe.ingredientDetails) {
        // Mengen mit Multiplikator anpassen
        const adjustedAmount = scaleAmount(detail.amount, multiplier);
        if (!ingredients.includes(detail.name.toLowerCase())) {
          items.push({ name: detail.name, amount: adjustedAmount, checked: false, recipeId: recipe.id });
        }
      }
    } else {
      for (const ing of recipe.ingredients) {
        if (!ingredients.includes(ing.toLowerCase())) {
          items.push({ name: ing.charAt(0).toUpperCase() + ing.slice(1), checked: false, recipeId: recipe.id });
        }
      }
    }
    addToShoppingList(items);
  };

  const getTodayCalories = (): number => {
    const today = getDateStr();
    return calorieEntries.filter((e) => e.date === today).reduce((sum, e) => sum + e.calories, 0);
  };

  const getTodayEntries = (): CalorieEntry[] => {
    const today = getDateStr();
    return calorieEntries.filter((e) => e.date === today).sort((a, b) => b.timestamp - a.timestamp);
  };

  const getWeekCalories = (): { day: string; calories: number }[] => {
    const weekDates = getWeekDates();
    return weekDates.map((dateStr) => {
      const dayDate = new Date(dateStr + "T12:00:00");
      const dayCalories = calorieEntries.filter((e) => e.date === dateStr).reduce((sum, e) => sum + e.calories, 0);
      return { day: WEEKDAYS[dayDate.getDay()], calories: dayCalories };
    });
  };

  const getMonthCalories = (): { day: number; calories: number }[] => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const result: { day: number; calories: number }[] = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const dayCalories = calorieEntries.filter((e) => e.date === dateStr).reduce((sum, e) => sum + e.calories, 0);
      result.push({ day: d, calories: dayCalories });
    }
    return result;
  };

  return (
    <AppContext.Provider
      value={{
        ingredients, maxTime, motivation, dietFilters, allergyFilters, mealType,
        results, hasSearched, calorieEntries,
        favorites, toggleFavorite, isFavorite, getFavoriteRecipes,
        weekPlan, addToWeekPlan, removeFromWeekPlan, getWeekPlan: getWeekPlanForDate,
        shoppingList, addToShoppingList, toggleShoppingItem, removeShoppingItem, clearShoppingList, generateShoppingList,
        addIngredient, removeIngredient, setMaxTime, setMotivation,
        toggleDietFilter, toggleAllergyFilter, setMealType, searchRecipes, reset,
        logCalories, removeCalorieEntry,
        getTodayCalories, getWeekCalories, getMonthCalories, getTodayEntries,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
