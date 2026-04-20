import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { COLORS } from "../theme/colors";

interface ChipProps {
  label: string;
  onRemove: () => void;
}

export default function Chip({ label, onRemove }: ChipProps) {
  return (
    <TouchableOpacity style={styles.chip} onPress={onRemove} activeOpacity={0.7}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.remove}>✕</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.accentMuted,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: COLORS.accentLight,
    fontWeight: "600",
    marginRight: 6,
  },
  remove: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: "bold",
  },
});
