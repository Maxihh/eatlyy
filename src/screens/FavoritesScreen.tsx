// ⭐ Favoriten-Screen: Gespeicherte Lieblingsrezepte

import React, { useRef, useEffect } from "react";
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet, Animated,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useApp } from "../context/AppContext";
import { Recipe } from "../data/recipes";
import { COLORS } from "../theme/colors";

type FavoritesScreenProps = { navigation: NativeStackNavigationProp<any> };

function FavoriteCard({ recipe, index, onPress, onRemove }: {
  recipe: Recipe; index: number; onPress: () => void; onRemove: () => void;
}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, delay: index * 60, useNativeDriver: true }).start();
  }, []);

  const dietLabels: Record<string, string> = {
    vegan: "🌱", vegetarisch: "🥬", fleisch: "🥩", fisch: "🐟", "geflügel": "🍗",
  };

  return (
    <Animated.View style={{ opacity: fadeAnim }}>
      <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
        <View style={styles.cardHeader}>
          <View style={styles.cardBadges}>
            {recipe.diet?.map((tag) => (
              <Text key={tag} style={styles.cardDiet}>{dietLabels[tag]}</Text>
            ))}
          </View>
          <TouchableOpacity onPress={onRemove} activeOpacity={0.7}>
            <Text style={styles.removeBtn}>❤️</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.cardName}>{recipe.name}</Text>
        <Text style={styles.cardDesc} numberOfLines={2}>{recipe.description}</Text>
        <View style={styles.cardMeta}>
          <Text style={styles.cardMetaText}>
            {recipe.mealType === "frühstück" ? "🥐" : recipe.mealType === "snack" ? "🍪" : "🍽️"}
            {" "}{recipe.mealType === "frühstück" ? "Frühstück" : recipe.mealType === "snack" ? "Snack" : "Hauptgericht"}
          </Text>
          <Text style={styles.cardMetaText}>⏱ {recipe.timeMinutes} Min</Text>
          {recipe.calories && <Text style={styles.cardMetaText}>🔥 {recipe.calories} kcal</Text>}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function FavoritesScreen({ navigation }: FavoritesScreenProps) {
  const { getFavoriteRecipes, toggleFavorite } = useApp();
  const favoriteRecipes = getFavoriteRecipes();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()} activeOpacity={0.7}>
        <Text style={styles.backButtonText}>← Zurück</Text>
      </TouchableOpacity>

      <Text style={styles.title}>⭐ Meine Favoriten</Text>
      <Text style={styles.subtitle}>{favoriteRecipes.length} gespeicherte Rezepte</Text>

      {favoriteRecipes.length > 0 ? (
        favoriteRecipes.map((recipe, index) => (
          <FavoriteCard
            key={recipe.id}
            recipe={recipe}
            index={index}
            onPress={() => navigation.navigate("RecipeDetail", { recipe })}
            onRemove={() => toggleFavorite(recipe.id)}
          />
        ))
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>⭐</Text>
          <Text style={styles.emptyTitle}>Noch keine Favoriten</Text>
          <Text style={styles.emptyText}>
            Tippe auf das 🤍 in einem Rezept, um es als Favorit zu speichern!
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 20, paddingTop: 50, paddingBottom: 40 },
  backButton: {
    alignSelf: "flex-start", backgroundColor: COLORS.surface,
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12,
    borderWidth: 1, borderColor: COLORS.border, marginBottom: 20,
  },
  backButtonText: { fontSize: 15, fontWeight: "700", color: COLORS.text },
  title: { fontSize: 26, fontWeight: "800", color: COLORS.text, marginBottom: 4 },
  subtitle: { fontSize: 14, color: COLORS.textSecondary, marginBottom: 24 },
  card: {
    backgroundColor: COLORS.surface, borderRadius: 18, padding: 18,
    marginBottom: 14, borderWidth: 1, borderColor: COLORS.border,
  },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
  cardBadges: { flexDirection: "row", gap: 4 },
  cardDiet: { fontSize: 16 },
  removeBtn: { fontSize: 22 },
  cardName: { fontSize: 20, fontWeight: "800", color: COLORS.text, marginBottom: 4 },
  cardDesc: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 19, marginBottom: 10 },
  cardMeta: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  cardMetaText: { fontSize: 12, fontWeight: "600", color: COLORS.textMuted },
  emptyContainer: { flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 80 },
  emptyEmoji: { fontSize: 72, marginBottom: 20 },
  emptyTitle: { fontSize: 24, fontWeight: "800", color: COLORS.text, marginBottom: 12 },
  emptyText: { fontSize: 14, color: COLORS.textSecondary, textAlign: "center", lineHeight: 22, paddingHorizontal: 20 },
});
