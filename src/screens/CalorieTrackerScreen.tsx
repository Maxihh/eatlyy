// 📊 Kalorien-Tracker: Tages-, Wochen- und Monatsübersicht

import React, { useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useApp, CalorieEntry } from "../context/AppContext";
import { COLORS } from "../theme/colors";

type TrackerProps = { navigation: NativeStackNavigationProp<any> };

type TabType = "heute" | "woche" | "monat";

const DAILY_GOAL = 2000; // kcal Tagesziel

export default function CalorieTrackerScreen({ navigation }: TrackerProps) {
  const {
    getTodayCalories, getWeekCalories, getMonthCalories,
    getTodayEntries, removeCalorieEntry,
  } = useApp();

  const [tab, setTab] = useState<TabType>("heute");

  const todayCalories = getTodayCalories();
  const todayEntries = getTodayEntries();
  const weekData = getWeekCalories();
  const monthData = getMonthCalories();

  const weekTotal = weekData.reduce((s, d) => s + d.calories, 0);
  const monthTotal = monthData.reduce((s, d) => s + d.calories, 0);
  const monthDaysWithData = monthData.filter((d) => d.calories > 0).length;

  // Fortschritts-Prozent
  const todayPercent = Math.min(100, Math.round((todayCalories / DAILY_GOAL) * 100));

  // Max Wert für Wochenbalken
  const weekMax = Math.max(DAILY_GOAL, ...weekData.map((d) => d.calories));

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {/* Zurück */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()} activeOpacity={0.7}>
        <Text style={styles.backButtonText}>← Zurück</Text>
      </TouchableOpacity>

      <Text style={styles.title}>📊 Kalorien-Tracker</Text>

      {/* Tabs */}
      <View style={styles.tabs}>
        {(["heute", "woche", "monat"] as TabType[]).map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, tab === t && styles.tabActive]}
            onPress={() => setTab(t)}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t === "heute" ? "Heute" : t === "woche" ? "Woche" : "Monat"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ===== HEUTE ===== */}
      {tab === "heute" && (
        <View>
          {/* Kreisanzeige */}
          <View style={styles.todayCard}>
            <View style={styles.circleWrap}>
              <View style={styles.circleOuter}>
                <View style={[styles.circleProgress, {
                  height: `${todayPercent}%`,
                  backgroundColor: todayPercent > 100 ? COLORS.danger : COLORS.accent,
                }]} />
                <View style={styles.circleInner}>
                  <Text style={styles.circleValue}>{todayCalories}</Text>
                  <Text style={styles.circleUnit}>kcal</Text>
                </View>
              </View>
            </View>
            <Text style={styles.goalText}>
              {todayCalories < DAILY_GOAL
                ? `Noch ${DAILY_GOAL - todayCalories} kcal bis zum Tagesziel`
                : `${todayCalories - DAILY_GOAL} kcal über dem Tagesziel`
              }
            </Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, {
                width: `${Math.min(todayPercent, 100)}%`,
                backgroundColor: todayPercent > 100 ? COLORS.danger : COLORS.accent,
              }]} />
            </View>
            <Text style={styles.progressLabel}>{todayPercent}% von {DAILY_GOAL} kcal</Text>
          </View>

          {/* Heutige Einträge */}
          <Text style={styles.sectionTitle}>🍽️ Heutige Mahlzeiten</Text>
          {todayEntries.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyEmoji}>🍽️</Text>
              <Text style={styles.emptyText}>Noch nichts gegessen heute!</Text>
              <Text style={styles.emptySubtext}>Koch etwas und tippe "Gegessen" im Rezept.</Text>
            </View>
          ) : (
            todayEntries.map((entry) => (
              <View key={entry.id} style={styles.entryCard}>
                <View style={styles.entryLeft}>
                  <Text style={styles.entryType}>
                    {entry.mealType === "frühstück" ? "🥐" : "🍽️"}
                  </Text>
                  <View>
                    <Text style={styles.entryName} numberOfLines={1}>{entry.recipeName}</Text>
                    <Text style={styles.entryTime}>
                      {new Date(entry.timestamp).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}
                    </Text>
                  </View>
                </View>
                <View style={styles.entryRight}>
                  <Text style={styles.entryCalories}>{entry.calories} kcal</Text>
                  <TouchableOpacity onPress={() => removeCalorieEntry(entry.id)} activeOpacity={0.6}>
                    <Text style={styles.entryRemove}>✕</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>
      )}

      {/* ===== WOCHE ===== */}
      {tab === "woche" && (
        <View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>{weekTotal}</Text>
            <Text style={styles.summaryLabel}>kcal diese Woche</Text>
            <Text style={styles.summaryAvg}>
              ∅ {weekTotal > 0 ? Math.round(weekTotal / 7) : 0} kcal / Tag
            </Text>
          </View>

          {/* Balkendiagramm */}
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>Letzte 7 Tage</Text>
            <View style={styles.barChart}>
              {weekData.map((item, i) => {
                const height = weekMax > 0 ? Math.max(4, (item.calories / weekMax) * 120) : 4;
                const isToday = i === weekData.length - 1;
                return (
                  <View key={i} style={styles.barColumn}>
                    <Text style={styles.barValue}>
                      {item.calories > 0 ? item.calories : ""}
                    </Text>
                    <View style={[
                      styles.bar,
                      { height },
                      isToday && styles.barToday,
                      item.calories === 0 && styles.barEmpty,
                    ]} />
                    <Text style={[styles.barLabel, isToday && styles.barLabelToday]}>
                      {item.day}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>

          {/* Ziel-Vergleich */}
          <View style={styles.goalCard}>
            <View style={styles.goalRow}>
              <Text style={styles.goalLabel}>Wochenziel</Text>
              <Text style={styles.goalValue}>{DAILY_GOAL * 7} kcal</Text>
            </View>
            <View style={styles.goalRow}>
              <Text style={styles.goalLabel}>Gegessen</Text>
              <Text style={[styles.goalValue, weekTotal > DAILY_GOAL * 7 && styles.goalOver]}>
                {weekTotal} kcal
              </Text>
            </View>
            <View style={styles.goalRow}>
              <Text style={styles.goalLabel}>Differenz</Text>
              <Text style={[styles.goalValue, {
                color: weekTotal <= DAILY_GOAL * 7 ? COLORS.accent : COLORS.danger,
              }]}>
                {weekTotal <= DAILY_GOAL * 7 ? "-" : "+"}{Math.abs(DAILY_GOAL * 7 - weekTotal)} kcal
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* ===== MONAT ===== */}
      {tab === "monat" && (
        <View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>{monthTotal}</Text>
            <Text style={styles.summaryLabel}>kcal diesen Monat</Text>
            <Text style={styles.summaryAvg}>
              ∅ {monthDaysWithData > 0 ? Math.round(monthTotal / monthDaysWithData) : 0} kcal / Tag
              ({monthDaysWithData} Tage getrackt)
            </Text>
          </View>

          {/* Monats-Grid */}
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>
              {new Date().toLocaleDateString("de-DE", { month: "long", year: "numeric" })}
            </Text>
            <View style={styles.monthGrid}>
              {monthData.map((item) => {
                const intensity = item.calories > 0
                  ? Math.min(1, item.calories / DAILY_GOAL)
                  : 0;
                const isToday = item.day === new Date().getDate();
                return (
                  <View
                    key={item.day}
                    style={[
                      styles.monthCell,
                      {
                        backgroundColor: intensity > 0
                          ? `rgba(107, 143, 113, ${0.2 + intensity * 0.8})`
                          : COLORS.surface,
                      },
                      isToday && styles.monthCellToday,
                    ]}
                  >
                    <Text style={[styles.monthDay, isToday && styles.monthDayToday]}>
                      {item.day}
                    </Text>
                    {item.calories > 0 && (
                      <Text style={styles.monthCal}>{item.calories}</Text>
                    )}
                  </View>
                );
              })}
            </View>
          </View>

          {/* Monatsziel */}
          <View style={styles.goalCard}>
            <View style={styles.goalRow}>
              <Text style={styles.goalLabel}>Monatsziel (30 Tage)</Text>
              <Text style={styles.goalValue}>{DAILY_GOAL * 30} kcal</Text>
            </View>
            <View style={styles.goalRow}>
              <Text style={styles.goalLabel}>Bisher gegessen</Text>
              <Text style={styles.goalValue}>{monthTotal} kcal</Text>
            </View>
          </View>
        </View>
      )}

      {/* Home Button */}
      <TouchableOpacity
        style={styles.homeButton}
        onPress={() => navigation.navigate("Home")}
        activeOpacity={0.8}
      >
        <Text style={styles.homeButtonText}>🏠 Zurück zum Start</Text>
      </TouchableOpacity>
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

  title: { fontSize: 28, fontWeight: "900", color: COLORS.text, marginBottom: 20 },

  // Tabs
  tabs: { flexDirection: "row", gap: 8, marginBottom: 24 },
  tab: {
    flex: 1, paddingVertical: 12, borderRadius: 12,
    backgroundColor: COLORS.surface, alignItems: "center",
    borderWidth: 1, borderColor: COLORS.border,
  },
  tabActive: { backgroundColor: COLORS.accentMuted, borderColor: COLORS.accent },
  tabText: { fontSize: 15, fontWeight: "700", color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.accentLight },

  // Today
  todayCard: {
    backgroundColor: COLORS.surface, borderRadius: 20, padding: 24,
    alignItems: "center", marginBottom: 24,
    borderWidth: 1, borderColor: COLORS.border,
  },
  circleWrap: { marginBottom: 16 },
  circleOuter: {
    width: 140, height: 140, borderRadius: 70,
    backgroundColor: COLORS.surfaceLight, overflow: "hidden",
    justifyContent: "flex-end", alignItems: "center",
  },
  circleProgress: {
    width: "100%", position: "absolute", bottom: 0,
    borderTopLeftRadius: 8, borderTopRightRadius: 8,
  },
  circleInner: {
    position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
    alignItems: "center", justifyContent: "center",
  },
  circleValue: { fontSize: 32, fontWeight: "900", color: COLORS.text },
  circleUnit: { fontSize: 14, color: COLORS.textMuted, fontWeight: "600" },
  goalText: { fontSize: 14, color: COLORS.textSecondary, marginBottom: 12 },
  progressBar: {
    width: "100%", height: 8, borderRadius: 4,
    backgroundColor: COLORS.surfaceLight, overflow: "hidden",
  },
  progressFill: { height: "100%", borderRadius: 4 },
  progressLabel: { fontSize: 12, color: COLORS.textMuted, marginTop: 6 },

  // Sections
  sectionTitle: { fontSize: 18, fontWeight: "800", color: COLORS.text, marginBottom: 12 },

  // Empty
  emptyCard: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: 32,
    alignItems: "center", borderWidth: 1, borderColor: COLORS.border,
  },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 16, fontWeight: "700", color: COLORS.text },
  emptySubtext: { fontSize: 13, color: COLORS.textMuted, marginTop: 4, textAlign: "center" },

  // Entries
  entryCard: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    backgroundColor: COLORS.surface, borderRadius: 14, padding: 14,
    marginBottom: 8, borderWidth: 1, borderColor: COLORS.border,
  },
  entryLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
  entryType: { fontSize: 24, marginRight: 12 },
  entryName: { fontSize: 14, fontWeight: "700", color: COLORS.text, maxWidth: 180 },
  entryTime: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  entryRight: { flexDirection: "row", alignItems: "center", gap: 12 },
  entryCalories: { fontSize: 15, fontWeight: "800", color: COLORS.orange },
  entryRemove: { fontSize: 16, color: COLORS.danger, fontWeight: "bold", padding: 4 },

  // Summary
  summaryCard: {
    backgroundColor: COLORS.surface, borderRadius: 20, padding: 24,
    alignItems: "center", marginBottom: 20,
    borderWidth: 1, borderColor: COLORS.border,
  },
  summaryValue: { fontSize: 40, fontWeight: "900", color: COLORS.text },
  summaryLabel: { fontSize: 15, color: COLORS.textSecondary, marginTop: 4 },
  summaryAvg: { fontSize: 13, color: COLORS.textMuted, marginTop: 8 },

  // Bar Chart
  chartCard: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: 20,
    marginBottom: 20, borderWidth: 1, borderColor: COLORS.border,
  },
  chartTitle: { fontSize: 16, fontWeight: "700", color: COLORS.text, marginBottom: 16 },
  barChart: { flexDirection: "row", justifyContent: "space-around", alignItems: "flex-end", height: 160 },
  barColumn: { alignItems: "center", flex: 1 },
  barValue: { fontSize: 10, color: COLORS.textMuted, marginBottom: 4, fontWeight: "600" },
  bar: {
    width: 28, borderRadius: 6, backgroundColor: COLORS.accent,
    minHeight: 4,
  },
  barToday: { backgroundColor: COLORS.orange },
  barEmpty: { backgroundColor: COLORS.surfaceLight },
  barLabel: { fontSize: 12, color: COLORS.textMuted, marginTop: 6, fontWeight: "600" },
  barLabelToday: { color: COLORS.orange, fontWeight: "800" },

  // Goal
  goalCard: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: 18,
    marginBottom: 20, borderWidth: 1, borderColor: COLORS.border,
  },
  goalRow: {
    flexDirection: "row", justifyContent: "space-between",
    paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  goalLabel: { fontSize: 14, color: COLORS.textSecondary },
  goalValue: { fontSize: 14, fontWeight: "700", color: COLORS.text },
  goalOver: { color: COLORS.danger },

  // Month Grid
  monthGrid: { flexDirection: "row", flexWrap: "wrap", gap: 4 },
  monthCell: {
    width: 40, height: 44, borderRadius: 8,
    alignItems: "center", justifyContent: "center",
  },
  monthCellToday: { borderWidth: 2, borderColor: COLORS.orange },
  monthDay: { fontSize: 11, fontWeight: "700", color: COLORS.textSecondary },
  monthDayToday: { color: COLORS.orange },
  monthCal: { fontSize: 8, color: COLORS.text, fontWeight: "600" },

  // Home
  homeButton: {
    backgroundColor: COLORS.surface, paddingVertical: 16,
    borderRadius: 14, alignItems: "center",
    borderWidth: 1, borderColor: COLORS.border, marginTop: 8,
  },
  homeButtonText: { fontSize: 17, fontWeight: "700", color: COLORS.textSecondary },
});
