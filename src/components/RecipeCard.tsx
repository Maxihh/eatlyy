import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { Recipe } from "../data/recipes";
import { COLORS } from "../theme/colors";

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    fadeAnim.setValue(0);
    slideAnim.setValue(20);
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
    ]).start();
  }, [recipe]);

  const motivationEmoji = recipe.motivation === "faul" ? "😴" : recipe.motivation === "normal" ? "🙂" : "💪";

  const dietLabels: Record<string, string> = {
    vegan: "🌱 Vegan", vegetarisch: "🥬 Veggie", fleisch: "🥩 Fleisch",
    fisch: "🐟 Fisch", "geflügel": "🍗 Geflügel",
  };

  return (
    <Animated.View style={[styles.card, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
      <Text style={styles.name}>{recipe.name}</Text>
      <View style={styles.badges}>
        <View style={styles.badge}><Text style={styles.badgeText}>⏱ {recipe.timeMinutes} Min</Text></View>
        <View style={styles.badge}><Text style={styles.badgeText}>{motivationEmoji} {recipe.motivation}</Text></View>
        {recipe.diet?.map((tag) => (
          <View key={tag} style={[styles.badge, styles.dietBadge]}>
            <Text style={styles.badgeText}>{dietLabels[tag] || tag}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.description}>{recipe.description}</Text>

      <Text style={styles.sectionTitle}>🛒 Zutaten</Text>
      {recipe.ingredients.map((ing, i) => (
        <View key={i} style={styles.ingredientRow}>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.ingredientText}>{ing.charAt(0).toUpperCase() + ing.slice(1)}</Text>
        </View>
      ))}

      <Text style={styles.sectionTitle}>👨‍🍳 Anleitung</Text>
      {recipe.steps.map((step, i) => (
        <View key={i} style={styles.stepRow}>
          <View style={styles.stepNumber}><Text style={styles.stepNumberText}>{i + 1}</Text></View>
          <Text style={styles.stepText}>{step}</Text>
        </View>
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface, borderRadius: 20, padding: 22,
    borderWidth: 1, borderColor: COLORS.border,
  },
  name: { fontSize: 24, fontWeight: "800", color: COLORS.text, marginBottom: 8 },
  badges: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 14 },
  badge: { backgroundColor: COLORS.surfaceLight, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  dietBadge: { backgroundColor: COLORS.accentMuted },
  badgeText: { fontSize: 12, color: COLORS.textSecondary, fontWeight: "600" },
  description: { fontSize: 14, color: COLORS.textSecondary, lineHeight: 21, marginBottom: 18 },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: COLORS.text, marginBottom: 10, marginTop: 6 },
  ingredientRow: { flexDirection: "row", alignItems: "center", marginBottom: 4, paddingLeft: 4 },
  bullet: { fontSize: 14, color: COLORS.accent, marginRight: 10, fontWeight: "bold" },
  ingredientText: { fontSize: 14, color: COLORS.text },
  stepRow: { flexDirection: "row", alignItems: "flex-start", marginBottom: 12, paddingLeft: 4 },
  stepNumber: {
    width: 24, height: 24, borderRadius: 12, backgroundColor: COLORS.accent,
    alignItems: "center", justifyContent: "center", marginRight: 12, marginTop: 1,
  },
  stepNumberText: { color: COLORS.white, fontSize: 12, fontWeight: "bold" },
  stepText: { fontSize: 14, color: COLORS.text, lineHeight: 21, flex: 1 },
});
