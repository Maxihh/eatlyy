// 📖 Rezept-Detailansicht: Favoriten, Portionsrechner, Einkaufsliste

import React, { useRef, useEffect, useState, useCallback } from "react";
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Animated,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { Recipe } from "../data/recipes";
import { COLORS } from "../theme/colors";
import { INGREDIENTS_DB } from "../data/ingredients";
import { useApp } from "../context/AppContext";

type RootStackParamList = {
  RecipeDetail: { recipe: Recipe };
};

type DetailProps = {
  navigation: NativeStackNavigationProp<any>;
  route: RouteProp<RootStackParamList, "RecipeDetail">;
};

export default function RecipeDetailScreen({ navigation, route }: DetailProps) {
  const { recipe } = route.params;
  const { logCalories, isFavorite, toggleFavorite, generateShoppingList } = useApp();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [logged, setLogged] = useState(false);
  const [currentServings, setCurrentServings] = useState(recipe.servings || 2);
  const [shoppingAdded, setShoppingAdded] = useState(false);

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, []);

  const handleLogCalories = () => {
    logCalories(recipe);
    setLogged(true);
    setTimeout(() => setLogged(false), 3000);
  };

  const handleToggleFavorite = () => {
    toggleFavorite(recipe.id);
  };

  const handleAddToShoppingList = () => {
    generateShoppingList(recipe, currentServings);
    setShoppingAdded(true);
    setTimeout(() => setShoppingAdded(false), 3000);
  };

  const portionMultiplier = recipe.servings ? currentServings / recipe.servings : 1;

  const scaleAmount = (amount: string): string => {
    if (portionMultiplier === 1) return amount;
    const match = amount.match(/^([\d.,/½¼¾]+)\s*(.*)/);
    if (!match) return amount;
    let num = parseFloat(match[1].replace(",", ".").replace("½", "0.5").replace("¼", "0.25").replace("¾", "0.75"));
    if (isNaN(num)) return amount;
    num = Math.round(num * portionMultiplier * 10) / 10;
    const numStr = num % 1 === 0 ? num.toString() : num.toFixed(1);
    return `${numStr} ${match[2]}`.trim();
  };

  const scaledCalories = recipe.calories ? Math.round(recipe.calories * portionMultiplier) : 0;

  const motivationEmoji = recipe.motivation === "faul" ? "😴" : recipe.motivation === "normal" ? "🙂" : "💪";
  const dietLabels: Record<string, string> = {
    vegan: "🌱 Vegan", vegetarisch: "🥬 Vegetarisch", fleisch: "🥩 Fleisch",
    fisch: "🐟 Fisch", "geflügel": "🍗 Geflügel",
  };

  const getEmoji = (name: string): string => {
    const entry = INGREDIENTS_DB.find((i) => i.name === name.toLowerCase());
    return entry?.emoji || "•";
  };

  const favorite = isFavorite(recipe.id);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Animated.View style={{ opacity: fadeAnim }}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()} activeOpacity={0.7}>
            <Text style={styles.backButtonText}>← Zurück</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.favButton} onPress={handleToggleFavorite} activeOpacity={0.7}>
            <Text style={styles.favButtonText}>{favorite ? "❤️" : "🤍"}</Text>
          </TouchableOpacity>
        </View>

        {/* Titel & Beschreibung */}
        <Text style={styles.recipeName}>{recipe.name}</Text>
        <Text style={styles.description}>{recipe.description}</Text>

        {/* Badges */}
        <View style={styles.badges}>
          <View style={[styles.badge, styles.mealBadge]}>
            <Text style={styles.badgeText}>
              {recipe.mealType === "frühstück" ? "🥐 Frühstück" : recipe.mealType === "snack" ? "🍪 Snack & Dessert" : "🍽️ Hauptgericht"}
            </Text>
          </View>
          <View style={styles.badge}><Text style={styles.badgeText}>⏱ {recipe.timeMinutes} Min</Text></View>
          <View style={styles.badge}><Text style={styles.badgeText}>{motivationEmoji} {recipe.motivation}</Text></View>
          {recipe.calories && (
            <View style={styles.badge}><Text style={styles.badgeText}>🔥 ~{recipe.calories} kcal</Text></View>
          )}
          {recipe.difficulty && (
            <View style={styles.badge}><Text style={styles.badgeText}>📊 {recipe.difficulty}</Text></View>
          )}
        </View>

        {/* Diät-Tags */}
        <View style={styles.dietTags}>
          {recipe.diet?.map((tag) => (
            <View key={tag} style={styles.dietTag}>
              <Text style={styles.dietTagText}>{dietLabels[tag] || tag}</Text>
            </View>
          ))}
        </View>

        {/* 🔢 Portionsrechner */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔢 Portionen</Text>
          <View style={styles.portionRow}>
            <TouchableOpacity
              style={styles.portionBtn}
              onPress={() => setCurrentServings((p) => Math.max(1, p - 1))}
            >
              <Text style={styles.portionBtnText}>−</Text>
            </TouchableOpacity>
            <View style={styles.portionDisplay}>
              <Text style={styles.portionNumber}>{currentServings}</Text>
              <Text style={styles.portionLabel}>Portionen</Text>
            </View>
            <TouchableOpacity
              style={styles.portionBtn}
              onPress={() => setCurrentServings((p) => Math.min(20, p + 1))}
            >
              <Text style={styles.portionBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Benötigte Küchengeräte */}
        {recipe.tools && recipe.tools.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🔧 Benötigte Küchengeräte</Text>
            <View style={styles.toolsGrid}>
              {recipe.tools.map((tool, i) => (
                <View key={i} style={styles.toolChip}>
                  <Text style={styles.toolText}>{tool}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Zutaten mit genauen Mengen */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            🛒 Zutaten (für {currentServings} Portionen)
          </Text>
          <View style={styles.ingredientCard}>
            {recipe.ingredientDetails && recipe.ingredientDetails.length > 0 ? (
              recipe.ingredientDetails.map((detail, i) => (
                <View key={i} style={[styles.ingredientRow, i < recipe.ingredientDetails!.length - 1 && styles.ingredientBorder]}>
                  <Text style={styles.ingredientEmoji}>{getEmoji(detail.name)}</Text>
                  <Text style={styles.ingredientName}>{detail.name}</Text>
                  <Text style={styles.ingredientAmount}>{scaleAmount(detail.amount)}</Text>
                </View>
              ))
            ) : (
              recipe.ingredients.map((ing, i) => (
                <View key={i} style={[styles.ingredientRow, i < recipe.ingredients.length - 1 && styles.ingredientBorder]}>
                  <Text style={styles.ingredientEmoji}>{getEmoji(ing)}</Text>
                  <Text style={styles.ingredientName}>{ing.charAt(0).toUpperCase() + ing.slice(1)}</Text>
                  <Text style={styles.ingredientAmount}>nach Bedarf</Text>
                </View>
              ))
            )}
          </View>

          {/* Einkaufsliste Button */}
          <TouchableOpacity
            style={[styles.shoppingBtn, shoppingAdded && styles.shoppingBtnDone]}
            onPress={handleAddToShoppingList}
            activeOpacity={0.8}
          >
            <Text style={styles.shoppingBtnText}>
              {shoppingAdded ? "✅ Zur Einkaufsliste hinzugefügt!" : "🛍️ Fehlende Zutaten zur Einkaufsliste"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Schritt-für-Schritt Anleitung mit Timer */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>👨‍🍳 Schritt-für-Schritt Anleitung</Text>
          {recipe.steps.map((step, i) => (
            <View key={i} style={styles.stepCard}>
              <View style={styles.stepHeader}>
                <View style={styles.stepNumberCircle}>
                  <Text style={styles.stepNumberText}>{i + 1}</Text>
                </View>
                <Text style={styles.stepLabel}>Schritt {i + 1} von {recipe.steps.length}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>

        {/* Tipps */}
        {recipe.tips && recipe.tips.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>💡 Profi-Tipps</Text>
            <View style={styles.tipsCard}>
              {recipe.tips.map((tip, i) => (
                <View key={i} style={styles.tipRow}>
                  <Text style={styles.tipBullet}>💡</Text>
                  <Text style={styles.tipText}>{tip}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Nährwerte Übersicht */}
        {recipe.calories && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📊 Nährwert-Schätzung ({currentServings} Portionen)</Text>
            <View style={styles.nutritionCard}>
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>~{scaledCalories}</Text>
                <Text style={styles.nutritionLabel}>kcal gesamt</Text>
              </View>
              <View style={styles.nutritionDivider} />
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>~{Math.round(scaledCalories * 0.04)}</Text>
                <Text style={styles.nutritionLabel}>g Protein</Text>
              </View>
              <View style={styles.nutritionDivider} />
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>~{Math.round(scaledCalories * 0.12)}</Text>
                <Text style={styles.nutritionLabel}>g Kohlenh.</Text>
              </View>
              <View style={styles.nutritionDivider} />
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>~{Math.round(scaledCalories * 0.04)}</Text>
                <Text style={styles.nutritionLabel}>g Fett</Text>
              </View>
            </View>
          </View>
        )}

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <TouchableOpacity
            style={[styles.logButton, logged && styles.logButtonDone]}
            onPress={handleLogCalories}
            activeOpacity={0.8}
          >
            <Text style={styles.logButtonText}>
              {logged ? "✅ Kalorien getrackt!" : `🍽️ Gegessen – ${recipe.calories || 0} kcal tracken`}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.weekPlanButton}
            onPress={() => navigation.navigate("WeekPlan", { recipe })}
            activeOpacity={0.8}
          >
            <Text style={styles.weekPlanButtonText}>📅 Zum Wochenplan hinzufügen</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.homeButton} onPress={() => navigation.navigate("Home")} activeOpacity={0.8}>
            <Text style={styles.homeButtonText}>🏠 Zurück zum Start</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 20, paddingTop: 50, paddingBottom: 40 },

  topBar: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20,
  },
  backButton: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12,
    borderWidth: 1, borderColor: COLORS.border,
  },
  backButtonText: { fontSize: 15, fontWeight: "700", color: COLORS.text },
  favButton: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12,
    borderWidth: 1, borderColor: COLORS.border,
  },
  favButtonText: { fontSize: 22 },

  recipeName: { fontSize: 28, fontWeight: "900", color: COLORS.text, marginBottom: 8 },
  description: { fontSize: 16, color: COLORS.textSecondary, lineHeight: 24, marginBottom: 16 },

  badges: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 10 },
  badge: {
    backgroundColor: COLORS.surfaceLight, paddingHorizontal: 12,
    paddingVertical: 6, borderRadius: 12,
  },
  mealBadge: { backgroundColor: COLORS.orangeMuted },
  badgeText: { fontSize: 13, color: COLORS.textSecondary, fontWeight: "600" },

  dietTags: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 24 },
  dietTag: {
    backgroundColor: COLORS.accentMuted, paddingHorizontal: 14,
    paddingVertical: 6, borderRadius: 12,
  },
  dietTagText: { fontSize: 13, color: COLORS.accentLight, fontWeight: "700" },

  section: { marginBottom: 28 },
  sectionTitle: { fontSize: 18, fontWeight: "800", color: COLORS.text, marginBottom: 14 },

  // Portionsrechner
  portionRow: {
    flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 16,
  },
  portionBtn: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.surface,
    alignItems: "center", justifyContent: "center",
    borderWidth: 2, borderColor: COLORS.accent,
  },
  portionBtnText: { fontSize: 24, fontWeight: "800", color: COLORS.accent },
  portionDisplay: { alignItems: "center", minWidth: 80 },
  portionNumber: { fontSize: 36, fontWeight: "900", color: COLORS.text },
  portionLabel: { fontSize: 12, color: COLORS.textMuted, fontWeight: "600" },

  // Tools
  toolsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  toolChip: {
    backgroundColor: COLORS.surface, paddingHorizontal: 14,
    paddingVertical: 8, borderRadius: 10,
    borderWidth: 1, borderColor: COLORS.border,
  },
  toolText: { fontSize: 14, color: COLORS.text, fontWeight: "600" },

  // Ingredients
  ingredientCard: {
    backgroundColor: COLORS.surface, borderRadius: 16,
    padding: 4, borderWidth: 1, borderColor: COLORS.border,
  },
  ingredientRow: {
    flexDirection: "row", alignItems: "center",
    paddingVertical: 14, paddingHorizontal: 16,
  },
  ingredientBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  ingredientEmoji: { fontSize: 20, marginRight: 12, width: 28, textAlign: "center" },
  ingredientName: { flex: 1, fontSize: 15, color: COLORS.text, fontWeight: "600" },
  ingredientAmount: {
    fontSize: 14, color: COLORS.orange, fontWeight: "700",
    textAlign: "right", minWidth: 80,
  },

  // Shopping Button
  shoppingBtn: {
    backgroundColor: COLORS.blueMuted, paddingVertical: 14,
    borderRadius: 12, alignItems: "center", marginTop: 12,
    borderWidth: 1, borderColor: COLORS.blue,
  },
  shoppingBtnDone: { backgroundColor: COLORS.accentMuted, borderColor: COLORS.accent },
  shoppingBtnText: { fontSize: 15, fontWeight: "700", color: COLORS.text },

  // Steps
  stepCard: {
    backgroundColor: COLORS.surface, borderRadius: 14,
    padding: 18, marginBottom: 12,
    borderWidth: 1, borderColor: COLORS.border,
  },
  stepHeader: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  stepNumberCircle: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: COLORS.accent, alignItems: "center",
    justifyContent: "center", marginRight: 10,
  },
  stepNumberText: { fontSize: 15, fontWeight: "800", color: COLORS.white },
  stepLabel: { fontSize: 12, color: COLORS.textMuted, fontWeight: "600" },
  stepText: { fontSize: 15, color: COLORS.text, lineHeight: 24 },

  // Tips
  tipsCard: {
    backgroundColor: COLORS.surface, borderRadius: 14,
    padding: 18, borderWidth: 1, borderColor: COLORS.orangeMuted,
  },
  tipRow: { flexDirection: "row", alignItems: "flex-start", marginBottom: 10 },
  tipBullet: { fontSize: 16, marginRight: 10, marginTop: 1 },
  tipText: { flex: 1, fontSize: 14, color: COLORS.text, lineHeight: 22 },

  // Nutrition
  nutritionCard: {
    backgroundColor: COLORS.surface, borderRadius: 14,
    padding: 20, flexDirection: "row", alignItems: "center",
    justifyContent: "space-around",
    borderWidth: 1, borderColor: COLORS.border,
  },
  nutritionItem: { alignItems: "center" },
  nutritionValue: { fontSize: 20, fontWeight: "800", color: COLORS.accent },
  nutritionLabel: { fontSize: 11, color: COLORS.textMuted, marginTop: 2, fontWeight: "600" },
  nutritionDivider: { width: 1, height: 36, backgroundColor: COLORS.border },

  // Bottom
  bottomActions: { marginTop: 8, gap: 12, paddingBottom: 20 },
  logButton: {
    backgroundColor: COLORS.orange, paddingVertical: 18,
    borderRadius: 14, alignItems: "center",
  },
  logButtonDone: { backgroundColor: COLORS.accent },
  logButtonText: { fontSize: 17, fontWeight: "700", color: COLORS.white },
  weekPlanButton: {
    backgroundColor: COLORS.blueMuted, paddingVertical: 16,
    borderRadius: 14, alignItems: "center",
    borderWidth: 1, borderColor: COLORS.blue,
  },
  weekPlanButtonText: { fontSize: 17, fontWeight: "700", color: COLORS.text },
  homeButton: {
    backgroundColor: COLORS.surface, paddingVertical: 16,
    borderRadius: 14, alignItems: "center",
    borderWidth: 1, borderColor: COLORS.border,
  },
  homeButtonText: { fontSize: 17, fontWeight: "700", color: COLORS.textSecondary },
});
