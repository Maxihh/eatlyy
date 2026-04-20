import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS } from "../theme/colors";

type Motivation = "faul" | "normal" | "motiviert";
const OPTIONS: { value: Motivation; label: string; emoji: string }[] = [
  { value: "faul", label: "Faul", emoji: "😴" },
  { value: "normal", label: "Normal", emoji: "🙂" },
  { value: "motiviert", label: "Motiviert", emoji: "💪" },
];

interface MotivationSelectorProps {
  selected: Motivation;
  onSelect: (m: Motivation) => void;
}

export default function MotivationSelector({ selected, onSelect }: MotivationSelectorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>💪 Wie motiviert bist du?</Text>
      <View style={styles.options}>
        {OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.value}
            style={[styles.option, selected === opt.value && styles.optionSelected]}
            onPress={() => onSelect(opt.value)}
            activeOpacity={0.7}
          >
            <Text style={styles.emoji}>{opt.emoji}</Text>
            <Text style={[styles.label, selected === opt.value && styles.labelSelected]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 24 },
  title: { fontSize: 16, fontWeight: "700", color: COLORS.text, marginBottom: 12 },
  options: { flexDirection: "row", gap: 10 },
  option: {
    flex: 1, alignItems: "center", paddingVertical: 16, borderRadius: 16,
    backgroundColor: COLORS.surface, borderWidth: 2, borderColor: COLORS.surface,
  },
  optionSelected: { backgroundColor: COLORS.blueMuted, borderColor: COLORS.blue },
  emoji: { fontSize: 28, marginBottom: 4 },
  label: { fontSize: 13, fontWeight: "600", color: COLORS.textSecondary },
  labelSelected: { color: COLORS.blue },
});
