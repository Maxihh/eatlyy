// 📅 Wochenplan: Mahlzeiten für die Woche planen

import React, { useState, useMemo } from "react";
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { useApp, WeekPlanEntry } from "../context/AppContext";
import { Recipe, MealType } from "../data/recipes";
import { COLORS } from "../theme/colors";

type WeekPlanScreenProps = {
  navigation: NativeStackNavigationProp<any>;
  route: RouteProp<{ WeekPlan: { recipe?: Recipe } }, "WeekPlan">;
};

const WEEKDAYS_FULL = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
const MEAL_SLOTS: { value: MealType; label: string; emoji: string }[] = [
  { value: "frühstück", label: "Frühstück", emoji: "🥐" },
  { value: "hauptgericht", label: "Hauptgericht", emoji: "🍽️" },
  { value: "snack", label: "Snack", emoji: "🍪" },
];

function getWeekDates(): { date: string; dayName: string; isToday: boolean }[] {
  const dates: { date: string; dayName: string; isToday: boolean }[] = [];
  const now = new Date();
  const dayOfWeek = now.getDay();
  // Start from Monday
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((dayOfWeek + 6) % 7));

  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const dateStr = d.toISOString().split("T")[0];
    const todayStr = now.toISOString().split("T")[0];
    dates.push({
      date: dateStr,
      dayName: WEEKDAYS_FULL[d.getDay()],
      isToday: dateStr === todayStr,
    });
  }
  return dates;
}

export default function WeekPlanScreen({ navigation, route }: WeekPlanScreenProps) {
  const recipeToAdd = route.params?.recipe;
  const { weekPlan, addToWeekPlan, removeFromWeekPlan, getWeekPlan } = useApp();
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<MealType | null>(null);

  const weekDates = useMemo(() => getWeekDates(), []);

  const handleAddRecipe = (date: string, slot: MealType) => {
    if (recipeToAdd) {
      addToWeekPlan(date, slot, recipeToAdd);
      setSelectedDate(null);
      setSelectedSlot(null);
    }
  };

  const handleRemove = (date: string, slot: MealType) => {
    removeFromWeekPlan(date, slot);
  };

  const getEntry = (date: string, slot: MealType): WeekPlanEntry | undefined => {
    return weekPlan.find((e) => e.date === date && e.slot === slot);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()} activeOpacity={0.7}>
        <Text style={styles.backButtonText}>← Zurück</Text>
      </TouchableOpacity>

      <Text style={styles.title}>📅 Wochenplan</Text>
      {recipeToAdd && (
        <View style={styles.addingBanner}>
          <Text style={styles.addingText}>
            Tippe auf einen freien Slot, um "{recipeToAdd.name}" hinzuzufügen
          </Text>
        </View>
      )}

      {weekDates.map((day) => {
        const dayEntries = weekPlan.filter((e) => e.date === day.date);
        return (
          <View key={day.date} style={[styles.dayCard, day.isToday && styles.dayCardToday]}>
            <View style={styles.dayHeader}>
              <Text style={[styles.dayName, day.isToday && styles.dayNameToday]}>
                {day.dayName}
              </Text>
              {day.isToday && (
                <View style={styles.todayBadge}>
                  <Text style={styles.todayBadgeText}>Heute</Text>
                </View>
              )}
              <Text style={styles.dayDate}>{day.date.split("-").reverse().join(".")}</Text>
            </View>

            {MEAL_SLOTS.map((slot) => {
              const entry = getEntry(day.date, slot.value);
              return (
                <View key={slot.value} style={styles.slotRow}>
                  <Text style={styles.slotEmoji}>{slot.emoji}</Text>
                  <View style={styles.slotContent}>
                    <Text style={styles.slotLabel}>{slot.label}</Text>
                    {entry ? (
                      <TouchableOpacity
                        style={styles.slotRecipe}
                        onPress={() => navigation.navigate("RecipeDetail", { recipe: entry.recipe })}
                        activeOpacity={0.7}
                      >
                        <Text style={styles.slotRecipeName}>{entry.recipe.name}</Text>
                        <View style={styles.slotRecipeMeta}>
                          <Text style={styles.slotRecipeMetaText}>⏱ {entry.recipe.timeMinutes} Min</Text>
                          {entry.recipe.calories && (
                            <Text style={styles.slotRecipeMetaText}>🔥 {entry.recipe.calories} kcal</Text>
                          )}
                        </View>
                      </TouchableOpacity>
                    ) : recipeToAdd ? (
                      <TouchableOpacity
                        style={styles.addSlotBtn}
                        onPress={() => handleAddRecipe(day.date, slot.value)}
                        activeOpacity={0.7}
                      >
                        <Text style={styles.addSlotText}>+ Hier einplanen</Text>
                      </TouchableOpacity>
                    ) : (
                      <Text style={styles.emptySlot}>—</Text>
                    )}
                  </View>
                  {entry && (
                    <TouchableOpacity
                      style={styles.removeSlotBtn}
                      onPress={() => handleRemove(day.date, slot.value)}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.removeSlotText}>✕</Text>
                    </TouchableOpacity>
                  )}
                </View>
              );
            })}
          </View>
        );
      })}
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
  title: { fontSize: 26, fontWeight: "800", color: COLORS.text, marginBottom: 16 },

  addingBanner: {
    backgroundColor: COLORS.accentMuted, borderRadius: 12, padding: 14,
    marginBottom: 20, borderWidth: 1, borderColor: COLORS.accent,
  },
  addingText: { fontSize: 14, color: COLORS.accentLight, fontWeight: "600", textAlign: "center" },

  dayCard: {
    backgroundColor: COLORS.surface, borderRadius: 18, padding: 16,
    marginBottom: 14, borderWidth: 1, borderColor: COLORS.border,
  },
  dayCardToday: { borderColor: COLORS.accent },
  dayHeader: {
    flexDirection: "row", alignItems: "center", marginBottom: 14,
  },
  dayName: { fontSize: 18, fontWeight: "800", color: COLORS.text, flex: 1 },
  dayNameToday: { color: COLORS.accent },
  todayBadge: {
    backgroundColor: COLORS.accentMuted, paddingHorizontal: 10,
    paddingVertical: 3, borderRadius: 8, marginRight: 8,
  },
  todayBadgeText: { fontSize: 11, fontWeight: "700", color: COLORS.accent },
  dayDate: { fontSize: 12, color: COLORS.textMuted, fontWeight: "600" },

  slotRow: {
    flexDirection: "row", alignItems: "center", paddingVertical: 10,
    borderTopWidth: 1, borderTopColor: COLORS.border,
  },
  slotEmoji: { fontSize: 20, marginRight: 12, width: 28, textAlign: "center" },
  slotContent: { flex: 1 },
  slotLabel: { fontSize: 11, fontWeight: "600", color: COLORS.textMuted, marginBottom: 4 },
  slotRecipe: {
    backgroundColor: COLORS.surfaceLight, borderRadius: 10, padding: 10,
  },
  slotRecipeName: { fontSize: 14, fontWeight: "700", color: COLORS.text },
  slotRecipeMeta: { flexDirection: "row", gap: 8, marginTop: 4 },
  slotRecipeMetaText: { fontSize: 11, color: COLORS.textMuted, fontWeight: "600" },
  addSlotBtn: {
    backgroundColor: COLORS.accentMuted, borderRadius: 10, padding: 10,
    borderWidth: 1, borderColor: COLORS.accent, borderStyle: "dashed",
  },
  addSlotText: { fontSize: 13, fontWeight: "700", color: COLORS.accent, textAlign: "center" },
  emptySlot: { fontSize: 14, color: COLORS.textMuted },
  removeSlotBtn: {
    width: 28, height: 28, borderRadius: 14, backgroundColor: COLORS.surfaceLight,
    alignItems: "center", justifyContent: "center", marginLeft: 8,
  },
  removeSlotText: { fontSize: 12, fontWeight: "800", color: COLORS.danger },
});
