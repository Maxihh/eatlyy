import React, { useState, useMemo } from "react";
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, KeyboardAvoidingView, Platform,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useApp } from "../context/AppContext";
import Chip from "../components/Chip";
import TimeSelector from "../components/TimeSelector";
import MotivationSelector from "../components/MotivationSelector";
import DietSelector from "../components/DietSelector";
import AllergySelector from "../components/AllergySelector";
import MealTypeSelector from "../components/MealTypeSelector";
import { COLORS } from "../theme/colors";
import { searchIngredients, POPULAR_INGREDIENTS, INGREDIENTS_DB } from "../data/ingredients";

type HomeScreenProps = { navigation: NativeStackNavigationProp<any> };

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const {
    ingredients, maxTime, motivation, dietFilters, allergyFilters, mealType,
    addIngredient, removeIngredient, setMaxTime, setMotivation,
    toggleDietFilter, toggleAllergyFilter, setMealType, searchRecipes, getTodayCalories,
    favorites, shoppingList,
  } = useApp();

  const [inputValue, setInputValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Autocomplete-Vorschläge
  const suggestions = useMemo(() => {
    if (inputValue.trim().length < 1) return [];
    return searchIngredients(inputValue, 12).filter(
      (s) => !ingredients.includes(s.name)
    );
  }, [inputValue, ingredients]);

  const handleInputChange = (text: string) => {
    setInputValue(text);
    setShowSuggestions(text.trim().length > 0);
  };

  const handleAddIngredient = () => {
    if (inputValue.trim()) {
      addIngredient(inputValue);
      setInputValue("");
      setShowSuggestions(false);
    }
  };

  const handleSelectSuggestion = (name: string) => {
    addIngredient(name);
    setInputValue("");
    setShowSuggestions(false);
  };

  const handleSearch = () => {
    searchRecipes();
    navigation.navigate("Result");
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>🍳 eatly</Text>
          <Text style={styles.subtitle}>Was soll ich heute kochen?</Text>
          <Text style={styles.recipeCount}>10.100+ Rezepte · {INGREDIENTS_DB.length}+ Zutaten</Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.scanButton}
            onPress={() => navigation.navigate("CameraScan")}
            activeOpacity={0.8}
          >
            <Text style={styles.scanButtonEmoji}>📸</Text>
            <View style={styles.scanButtonTextWrap}>
              <Text style={styles.scanButtonTitle}>Kühlschrank scannen</Text>
              <Text style={styles.scanButtonSub}>KI erkennt deine Zutaten</Text>
            </View>
            <Text style={styles.scanButtonArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.calorieButton}
            onPress={() => navigation.navigate("CalorieTracker")}
            activeOpacity={0.8}
          >
            <Text style={styles.calorieButtonEmoji}>📊</Text>
            <View style={styles.scanButtonTextWrap}>
              <Text style={styles.scanButtonTitle}>Kalorien-Tracker</Text>
              <Text style={styles.scanButtonSub}>Heute: {getTodayCalories()} kcal</Text>
            </View>
            <Text style={styles.scanButtonArrow}>→</Text>
          </TouchableOpacity>

          <View style={styles.quickActionsRow}>
            <TouchableOpacity
              style={styles.miniAction}
              onPress={() => navigation.navigate("Favorites")}
              activeOpacity={0.8}
            >
              <Text style={styles.miniActionEmoji}>⭐</Text>
              <Text style={styles.miniActionText}>Favoriten</Text>
              <Text style={styles.miniActionCount}>{favorites.length}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.miniAction}
              onPress={() => navigation.navigate("ShoppingList")}
              activeOpacity={0.8}
            >
              <Text style={styles.miniActionEmoji}>🛍️</Text>
              <Text style={styles.miniActionText}>Einkaufsliste</Text>
              <Text style={styles.miniActionCount}>{shoppingList.filter(i => !i.checked).length}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.miniAction}
              onPress={() => navigation.navigate("WeekPlan", {})}
              activeOpacity={0.8}
            >
              <Text style={styles.miniActionEmoji}>📅</Text>
              <Text style={styles.miniActionText}>Wochenplan</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Zutaten-Eingabe */}
        <Text style={styles.sectionTitle}>🛒 Was hast du da?</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Zutat suchen..."
            placeholderTextColor={COLORS.textMuted}
            value={inputValue}
            onChangeText={handleInputChange}
            onSubmitEditing={handleAddIngredient}
            returnKeyType="done"
            autoCapitalize="none"
          />
          <TouchableOpacity
            style={[styles.addButton, !inputValue.trim() && styles.addButtonDisabled]}
            onPress={handleAddIngredient}
            disabled={!inputValue.trim()}
            activeOpacity={0.7}
          >
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Autocomplete-Vorschläge */}
        {showSuggestions && suggestions.length > 0 && (
          <View style={styles.suggestionsContainer}>
            {suggestions.map((item) => (
              <TouchableOpacity
                key={item.name}
                style={styles.suggestionItem}
                onPress={() => handleSelectSuggestion(item.name)}
                activeOpacity={0.7}
              >
                <Text style={styles.suggestionEmoji}>{item.emoji}</Text>
                <View style={styles.suggestionTextWrap}>
                  <Text style={styles.suggestionName}>{item.label}</Text>
                  <Text style={styles.suggestionCategory}>{item.category}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Kein Treffer */}
        {showSuggestions && inputValue.trim().length > 0 && suggestions.length === 0 && (
          <View style={styles.noResultHint}>
            <Text style={styles.noResultText}>
              Kein Vorschlag – drücke + um "{inputValue.trim()}" hinzuzufügen
            </Text>
          </View>
        )}

        {/* Schnelle Auswahl */}
        <Text style={styles.quickTitle}>⚡ Schnellauswahl</Text>
        <View style={styles.quickIngredients}>
          {POPULAR_INGREDIENTS.map((item) => {
            const isAdded = ingredients.includes(item.name);
            return (
              <TouchableOpacity
                key={item.name}
                style={[styles.quickChip, isAdded && styles.quickChipActive]}
                onPress={() => isAdded ? removeIngredient(item.name) : addIngredient(item.name)}
                activeOpacity={0.7}
              >
                <Text style={[styles.quickChipText, isAdded && styles.quickChipTextActive]}>
                  {item.emoji} {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Ausgewählt */}
        {ingredients.length > 0 && (
          <View style={styles.selectedIngredients}>
            <Text style={styles.selectedTitle}>Ausgewählt ({ingredients.length}):</Text>
            <View style={styles.chipRow}>
              {ingredients.map((ing) => {
                const entry = INGREDIENTS_DB.find((i) => i.name === ing);
                return (
                  <Chip key={ing} label={entry ? `${entry.emoji} ${entry.label}` : ing} onRemove={() => removeIngredient(ing)} />
                );
              })}
            </View>
          </View>
        )}

        <MealTypeSelector selected={mealType} onSelect={setMealType} />
        <TimeSelector selected={maxTime} onSelect={setMaxTime} />
        <MotivationSelector selected={motivation} onSelect={setMotivation} />
        <DietSelector selected={dietFilters} onToggle={toggleDietFilter} />
        <AllergySelector selected={allergyFilters} onToggle={toggleAllergyFilter} />

        {/* Such-Button */}
        <TouchableOpacity
          style={[styles.searchButton, ingredients.length === 0 && styles.searchButtonDisabled]}
          onPress={handleSearch}
          disabled={ingredients.length === 0}
          activeOpacity={0.8}
        >
          <Text style={styles.searchButtonText}>🍽️ Was soll ich kochen?</Text>
        </TouchableOpacity>

        {ingredients.length === 0 && (
          <Text style={styles.hint}>Füge mindestens eine Zutat hinzu!</Text>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scrollView: { flex: 1 },
  content: { padding: 20, paddingTop: 60, paddingBottom: 40 },
  header: { marginBottom: 32 },
  logo: { fontSize: 36, fontWeight: "800", color: COLORS.text },
  subtitle: { fontSize: 16, color: COLORS.textSecondary, marginTop: 4 },
  recipeCount: { fontSize: 12, color: COLORS.textMuted, marginTop: 4 },

  // Quick Actions
  quickActions: { gap: 10, marginBottom: 24 },
  scanButton: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: COLORS.surface, borderRadius: 16,
    padding: 16, borderWidth: 1, borderColor: COLORS.accent,
  },
  calorieButton: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: COLORS.surface, borderRadius: 16,
    padding: 16, borderWidth: 1, borderColor: COLORS.orange,
  },
  scanButtonEmoji: { fontSize: 28, marginRight: 14 },
  calorieButtonEmoji: { fontSize: 28, marginRight: 14 },
  scanButtonTextWrap: { flex: 1 },
  scanButtonTitle: { fontSize: 15, fontWeight: "700", color: COLORS.text },
  scanButtonSub: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  scanButtonArrow: { fontSize: 22, color: COLORS.accent, fontWeight: "bold" },

  quickActionsRow: { flexDirection: "row", gap: 10 },
  miniAction: {
    flex: 1, backgroundColor: COLORS.surface, borderRadius: 14,
    padding: 14, alignItems: "center", borderWidth: 1, borderColor: COLORS.border,
  },
  miniActionEmoji: { fontSize: 22, marginBottom: 4 },
  miniActionText: { fontSize: 11, fontWeight: "700", color: COLORS.textSecondary },
  miniActionCount: { fontSize: 11, fontWeight: "800", color: COLORS.accent, marginTop: 2 },

  sectionTitle: { fontSize: 16, fontWeight: "700", color: COLORS.text, marginBottom: 12 },
  inputRow: { flexDirection: "row", gap: 10, marginBottom: 4 },
  input: {
    flex: 1, backgroundColor: COLORS.surface, borderRadius: 14,
    paddingHorizontal: 16, paddingVertical: 14, fontSize: 16,
    borderWidth: 1, borderColor: COLORS.border, color: COLORS.text,
  },
  addButton: {
    width: 50, backgroundColor: COLORS.accent, borderRadius: 14,
    alignItems: "center", justifyContent: "center",
  },
  addButtonDisabled: { backgroundColor: COLORS.accentMuted },
  addButtonText: { fontSize: 24, color: COLORS.white, fontWeight: "bold" },

  // Autocomplete
  suggestionsContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
    overflow: "hidden",
  },
  suggestionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  suggestionEmoji: { fontSize: 18, marginRight: 10 },
  suggestionTextWrap: { flex: 1 },
  suggestionName: { fontSize: 15, color: COLORS.text, fontWeight: "600" },
  suggestionCategory: { fontSize: 11, color: COLORS.textMuted, marginTop: 1 },
  noResultHint: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  noResultText: { fontSize: 13, color: COLORS.textMuted, fontStyle: "italic" },

  quickTitle: { fontSize: 14, fontWeight: "600", color: COLORS.textSecondary, marginBottom: 8, marginTop: 8 },
  quickIngredients: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 20 },
  quickChip: {
    paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20,
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border,
  },
  quickChipActive: { backgroundColor: COLORS.accentMuted, borderColor: COLORS.accent },
  quickChipText: { fontSize: 13, color: COLORS.textSecondary, fontWeight: "600" },
  quickChipTextActive: { color: COLORS.accentLight },
  selectedIngredients: { marginBottom: 24 },
  selectedTitle: { fontSize: 13, color: COLORS.textSecondary, marginBottom: 8, fontWeight: "600" },
  chipRow: { flexDirection: "row", flexWrap: "wrap" },
  searchButton: {
    backgroundColor: COLORS.accent, paddingVertical: 18,
    borderRadius: 16, alignItems: "center",
  },
  searchButtonDisabled: { backgroundColor: COLORS.accentMuted },
  searchButtonText: { fontSize: 18, fontWeight: "700", color: COLORS.white },
  hint: { textAlign: "center", color: COLORS.textMuted, fontSize: 13, marginTop: 12 },
});
