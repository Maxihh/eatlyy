import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS } from "../theme/colors";

const TIME_OPTIONS = [10, 20, 30, 45, 60];

interface TimeSelectorProps {
  selected: number;
  onSelect: (time: number) => void;
}

export default function TimeSelector({ selected, onSelect }: TimeSelectorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>⏱️ Wie viel Zeit hast du?</Text>
      <View style={styles.options}>
        {TIME_OPTIONS.map((time) => (
          <TouchableOpacity
            key={time}
            style={[styles.option, selected === time && styles.optionSelected]}
            onPress={() => onSelect(time)}
            activeOpacity={0.7}
          >
            <Text style={[styles.optionText, selected === time && styles.optionTextSelected]}>
              {time} Min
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
  options: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  option: {
    paddingHorizontal: 18, paddingVertical: 10, borderRadius: 24,
    backgroundColor: COLORS.surface, borderWidth: 2, borderColor: COLORS.surface,
  },
  optionSelected: { backgroundColor: COLORS.orangeMuted, borderColor: COLORS.orange },
  optionText: { fontSize: 14, fontWeight: "600", color: COLORS.textSecondary },
  optionTextSelected: { color: COLORS.orange },
});
