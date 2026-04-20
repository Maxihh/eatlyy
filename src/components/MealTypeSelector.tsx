// 🍳🍽️ Mahlzeit-Auswahl: Frühstück oder Hauptgericht

import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MealType } from "../data/recipes";
import { COLORS } from "../theme/colors";

interface MealTypeSelectorProps {
  selected: MealType;
  onSelect: (mealType: MealType) => void;
}

const OPTIONS: { value: MealType; label: string; emoji: string }[] = [
  { value: "frühstück", label: "Frühstück", emoji: "🥐" },
  { value: "hauptgericht", label: "Richtiges Essen", emoji: "🍽️" },
  { value: "snack", label: "Snack & Dessert", emoji: "🍪" },
];

export default function MealTypeSelector({ selected, onSelect }: MealTypeSelectorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍴 Was möchtest du?</Text>
      <View style={styles.row}>
        {OPTIONS.map((opt) => {
          const isActive = selected === opt.value;
          return (
            <TouchableOpacity
              key={opt.value}
              style={[styles.option, isActive && styles.optionActive]}
              onPress={() => onSelect(opt.value)}
              activeOpacity={0.7}
            >
              <Text style={styles.emoji}>{opt.emoji}</Text>
              <Text style={[styles.label, isActive && styles.labelActive]}>{opt.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  title: { fontSize: 16, fontWeight: "700", color: COLORS.text, marginBottom: 10 },
  row: { flexDirection: "row", gap: 10 },
  option: {
    flex: 1, alignItems: "center", paddingVertical: 16,
    borderRadius: 14, backgroundColor: COLORS.surface,
    borderWidth: 2, borderColor: COLORS.border,
  },
  optionActive: { borderColor: COLORS.orange, backgroundColor: COLORS.orangeMuted },
  emoji: { fontSize: 28, marginBottom: 6 },
  label: { fontSize: 14, fontWeight: "700", color: COLORS.textSecondary },
  labelActive: { color: COLORS.orange },
});
