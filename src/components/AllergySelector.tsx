import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS } from "../theme/colors";
import { AllergyFilter } from "../utils/recipeFilter";

const OPTIONS: { value: AllergyFilter; label: string; emoji: string }[] = [
  { value: "glutenfrei", label: "Glutenfrei", emoji: "🌾" },
  { value: "laktosefrei", label: "Laktosefrei", emoji: "🥛" },
  { value: "nussfrei", label: "Nussfrei", emoji: "🥜" },
  { value: "eifrei", label: "Eifrei", emoji: "🥚" },
  { value: "sojafrei", label: "Sojafrei", emoji: "🫘" },
];

interface AllergySelectorProps {
  selected: AllergyFilter[];
  onToggle: (filter: AllergyFilter) => void;
}

export default function AllergySelector({ selected, onToggle }: AllergySelectorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚠️ Allergien & Unverträglichkeiten</Text>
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
  optionActive: { borderColor: COLORS.danger, backgroundColor: "#3D2020" },
  emoji: { fontSize: 16 },
  label: { fontSize: 13, fontWeight: "700", color: COLORS.textSecondary },
  labelActive: { color: COLORS.danger },
});
