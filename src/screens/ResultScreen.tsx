import React, { useEffect, useRef } from "react";
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet, Animated,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useApp } from "../context/AppContext";
import { Recipe } from "../data/recipes";
import { COLORS } from "../theme/colors";

type ResultScreenProps = { navigation: NativeStackNavigationProp<any> };

// Mini-Karte für Rezept-Vorschau (klickbar)
function RecipePreviewCard({ recipe, index, onPress, isFav, onToggleFav }: {
  recipe: Recipe; index: number; onPress: () => void; isFav: boolean; onToggleFav: () => void;
}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, delay: index * 60, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 400, delay: index * 60, useNativeDriver: true }),
    ]).start();
  }, []);

  const motivationEmoji = recipe.motivation === "faul" ? "😴" : recipe.motivation === "normal" ? "🙂" : "💪";
  const dietLabels: Record<string, string> = {
    vegan: "🌱", vegetarisch: "🥬", fleisch: "🥩", fisch: "🐟", "geflügel": "🍗",
  };

  const matchCount = recipe.ingredients.length;

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
      <TouchableOpacity style={styles.previewCard} onPress={onPress} activeOpacity={0.7}>
        <View style={styles.previewHeader}>
          <Text style={styles.previewIndex}>#{index + 1}</Text>
          <View style={styles.previewBadges}>
            {recipe.diet?.map((tag) => (
              <Text key={tag} style={styles.previewDiet}>{dietLabels[tag]}</Text>
            ))}
          </View>
          <TouchableOpacity onPress={onToggleFav} activeOpacity={0.7} style={styles.previewFav}>
            <Text style={styles.previewFavText}>{isFav ? "❤️" : "🤍"}</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.previewName}>{recipe.name}</Text>
        <Text style={styles.previewDesc} numberOfLines={2}>{recipe.description}</Text>
        <View style={styles.previewMeta}>
          <Text style={styles.previewMetaText}>
            {recipe.mealType === "frühstück" ? "🥐 Frühstück" : recipe.mealType === "snack" ? "🍪 Snack" : "🍽️ Hauptgericht"}
          </Text>
          <Text style={styles.previewMetaText}>⏱ {recipe.timeMinutes} Min</Text>
          <Text style={styles.previewMetaText}>{motivationEmoji} {recipe.motivation}</Text>
          {recipe.calories && <Text style={styles.previewMetaText}>🔥 {recipe.calories} kcal</Text>}
        </View>
        <View style={styles.previewAction}>
          <Text style={styles.previewActionText}>Rezept ansehen →</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function ResultScreen({ navigation }: ResultScreenProps) {
  const { results, hasSearched, searchRecipes, reset, isFavorite, toggleFavorite } = useApp();
  const bounceAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (results.length === 0 && hasSearched) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(bounceAnim, { toValue: -10, duration: 500, useNativeDriver: true }),
          Animated.timing(bounceAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
        ])
      ).start();
    }
  }, [results, hasSearched]);

  const handleGoHome = () => {
    reset();
    navigation.navigate("Home");
  };

  const openRecipe = (recipe: Recipe) => {
    navigation.navigate("RecipeDetail", { recipe });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {/* 🏠 Home Button */}
      <TouchableOpacity style={styles.homeButton} onPress={handleGoHome} activeOpacity={0.7}>
        <Text style={styles.homeButtonText}>🏠 Home</Text>
      </TouchableOpacity>

      {results.length > 0 ? (
        <>
          <Text style={styles.title}>
            {results.length} {results.length === 1 ? "Rezept" : "Rezepte"} gefunden 🎉
          </Text>
          <Text style={styles.subtitle}>Tippe auf ein Rezept für die komplette Anleitung!</Text>

          {results.map((recipe, index) => (
            <RecipePreviewCard
              key={recipe.id}
              recipe={recipe}
              index={index}
              onPress={() => openRecipe(recipe)}
              isFav={isFavorite(recipe.id)}
              onToggleFav={() => toggleFavorite(recipe.id)}
            />
          ))}

          <View style={styles.actions}>
            <TouchableOpacity style={styles.newButton} onPress={searchRecipes} activeOpacity={0.8}>
              <Text style={styles.newButtonText}>🔄 Nochmal suchen</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.backButton} onPress={handleGoHome} activeOpacity={0.8}>
              <Text style={styles.backButtonText}>🏠 Zurück zum Start</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Animated.Text style={[styles.emptyEmoji, { transform: [{ translateY: bounceAnim }] }]}>
            🤷‍♂️
          </Animated.Text>
          <Text style={styles.emptyTitle}>Hmm, nichts gefunden!</Text>
          <Text style={styles.emptyText}>
            Mit deinen Zutaten und Einstellungen konnten wir leider keine passenden Gerichte finden.
            Versuch es mit anderen Zutaten, mehr Zeit oder einer anderen Motivation!
          </Text>
          <TouchableOpacity style={styles.retryButton} onPress={handleGoHome} activeOpacity={0.8}>
            <Text style={styles.retryButtonText}>🔙 Einstellungen ändern</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 20, paddingTop: 50, paddingBottom: 40 },
  homeButton: {
    alignSelf: "flex-start", backgroundColor: COLORS.surface,
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12,
    borderWidth: 1, borderColor: COLORS.border, marginBottom: 20,
  },
  homeButtonText: { fontSize: 15, fontWeight: "700", color: COLORS.text },
  title: { fontSize: 26, fontWeight: "800", color: COLORS.text, marginBottom: 4 },
  subtitle: { fontSize: 14, color: COLORS.textSecondary, marginBottom: 24 },

  // Preview Cards
  previewCard: {
    backgroundColor: COLORS.surface, borderRadius: 18, padding: 18,
    marginBottom: 14, borderWidth: 1, borderColor: COLORS.border,
  },
  previewHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
  previewIndex: { fontSize: 12, fontWeight: "700", color: COLORS.textMuted },
  previewBadges: { flexDirection: "row", gap: 4 },
  previewDiet: { fontSize: 16 },
  previewFav: { marginLeft: 8, padding: 2 },
  previewFavText: { fontSize: 18 },
  previewName: { fontSize: 20, fontWeight: "800", color: COLORS.text, marginBottom: 4 },
  previewDesc: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 19, marginBottom: 10 },
  previewMeta: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 12 },
  previewMetaText: { fontSize: 12, fontWeight: "600", color: COLORS.textMuted },
  previewAction: {
    borderTopWidth: 1, borderTopColor: COLORS.border,
    paddingTop: 12, alignItems: "center",
  },
  previewActionText: { fontSize: 15, fontWeight: "700", color: COLORS.accent },

  actions: { marginTop: 24, gap: 12 },
  newButton: {
    backgroundColor: COLORS.accent, paddingVertical: 16,
    borderRadius: 14, alignItems: "center",
  },
  newButtonText: { fontSize: 17, fontWeight: "700", color: COLORS.white },
  backButton: {
    backgroundColor: COLORS.surface, paddingVertical: 16,
    borderRadius: 14, alignItems: "center", borderWidth: 1, borderColor: COLORS.border,
  },
  backButtonText: { fontSize: 17, fontWeight: "700", color: COLORS.textSecondary },
  emptyContainer: { flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 60 },
  emptyEmoji: { fontSize: 72, marginBottom: 20 },
  emptyTitle: { fontSize: 24, fontWeight: "800", color: COLORS.text, marginBottom: 12 },
  emptyText: {
    fontSize: 14, color: COLORS.textSecondary, textAlign: "center",
    lineHeight: 22, paddingHorizontal: 20, marginBottom: 32,
  },
  retryButton: {
    backgroundColor: COLORS.orange, paddingVertical: 16,
    paddingHorizontal: 32, borderRadius: 14,
  },
  retryButtonText: { fontSize: 17, fontWeight: "700", color: COLORS.white },
});
