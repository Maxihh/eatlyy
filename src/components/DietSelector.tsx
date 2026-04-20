import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS } from "../theme/colors";
import { DietFilter } from "../utils/recipeFilter";

const OPTIONS: { value: DietFilter; label: string; emoji: string }[] = [
  { value: "vegetarisch", label: "Vegetarisch", emoji: "🥬" },
  { value: "vegan", label: "Vegan", emoji: "🌱" },
  { value: "kein_fleisch", label: "Kein Fleisch", emoji: "🚫🥩" },
  { value: "kein_fisch", label: "Kein Fisch", emoji: "🚫🐟" },
  { value: "kein_geflügel", label: "Kein Geflügel", emoji: "🚫🍗" },
];

interface DietSelectorProps {
  selected: DietFilter[];
  onToggle: (filter: DietFilter) => void;
}

export default function DietSelector({ selected, onToggle }: DietSelectorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🥗 Ernährung</Text>
      <View style={styles.options}>
        {OPTIONS.map((opt) => {
          const isActive = selected.includes(opt.value);
          return (
            <TouchableOpacity
              key={opt.value}
              style={[styles.option, isActive && styles.optionActive]}
              onPress={() => onToggle(opt.value)}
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
  container: { marginBottom: 24 },
  title: { fontSize: 16, fontWeight: "700", color: COLORS.text, marginBottom: 12 },
  options: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  option: {
    flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 10,
    borderRadius: 24, backgroundColor: COLORS.surface, borderWidth: 2, borderColor: COLORS.surface, gap: 4,
  },
  optionActive: { backgroundColor: COLORS.accentMuted, borderColor: COLORS.accent },
  emoji: { fontSize: 14 },
  label: { fontSize: 13, fontWeight: "600", color: COLORS.textSecondary },
  labelActive: { color: COLORS.accentLight },
});
