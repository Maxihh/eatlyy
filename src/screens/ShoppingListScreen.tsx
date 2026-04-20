// 🛍️ Einkaufsliste: Fehlende Zutaten sammeln und abhaken

import React from "react";
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useApp } from "../context/AppContext";
import { COLORS } from "../theme/colors";
import { INGREDIENTS_DB } from "../data/ingredients";

type ShoppingListScreenProps = { navigation: NativeStackNavigationProp<any> };

export default function ShoppingListScreen({ navigation }: ShoppingListScreenProps) {
  const { shoppingList, toggleShoppingItem, removeShoppingItem, clearShoppingList } = useApp();

  const unchecked = shoppingList.filter((i) => !i.checked);
  const checked = shoppingList.filter((i) => i.checked);

  const getEmoji = (name: string): string => {
    const entry = INGREDIENTS_DB.find((i) => i.name === name.toLowerCase());
    return entry?.emoji || "🛒";
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()} activeOpacity={0.7}>
        <Text style={styles.backButtonText}>← Zurück</Text>
      </TouchableOpacity>

      <Text style={styles.title}>🛍️ Einkaufsliste</Text>
      <Text style={styles.subtitle}>
        {unchecked.length} Zutaten noch zu besorgen
      </Text>

      {shoppingList.length > 0 ? (
        <>
          {/* Noch zu kaufen */}
          {unchecked.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Noch zu besorgen</Text>
              {unchecked.map((item) => (
                <TouchableOpacity
                  key={item.name}
                  style={styles.itemRow}
                  onPress={() => toggleShoppingItem(item.name)}
                  activeOpacity={0.7}
                >
                  <View style={styles.checkbox}>
                    <Text style={styles.checkboxText}></Text>
                  </View>
                  <Text style={styles.itemEmoji}>{getEmoji(item.name)}</Text>
                  <View style={styles.itemTextWrap}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    {item.amount && <Text style={styles.itemAmount}>{item.amount}</Text>}
                  </View>
                  <TouchableOpacity onPress={() => removeShoppingItem(item.name)} activeOpacity={0.7}>
                    <Text style={styles.removeBtn}>✕</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Abgehakt */}
          {checked.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>✅ Erledigt ({checked.length})</Text>
              {checked.map((item) => (
                <TouchableOpacity
                  key={item.name}
                  style={[styles.itemRow, styles.itemRowChecked]}
                  onPress={() => toggleShoppingItem(item.name)}
                  activeOpacity={0.7}
                >
                  <View style={[styles.checkbox, styles.checkboxChecked]}>
                    <Text style={styles.checkboxTextChecked}>✓</Text>
                  </View>
                  <Text style={styles.itemEmoji}>{getEmoji(item.name)}</Text>
                  <View style={styles.itemTextWrap}>
                    <Text style={[styles.itemName, styles.itemNameChecked]}>{item.name}</Text>
                    {item.amount && <Text style={[styles.itemAmount, styles.itemAmountChecked]}>{item.amount}</Text>}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Clear Button */}
          <TouchableOpacity style={styles.clearButton} onPress={clearShoppingList} activeOpacity={0.8}>
            <Text style={styles.clearButtonText}>🗑️ Liste leeren</Text>
          </TouchableOpacity>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>🛒</Text>
          <Text style={styles.emptyTitle}>Liste ist leer</Text>
          <Text style={styles.emptyText}>
            Öffne ein Rezept und tippe auf "Fehlende Zutaten zur Einkaufsliste"
            um automatisch eine Einkaufsliste zu erstellen!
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

  section: { marginBottom: 28 },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: COLORS.textSecondary, marginBottom: 12 },

  itemRow: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: COLORS.surface, borderRadius: 14, padding: 14,
    marginBottom: 8, borderWidth: 1, borderColor: COLORS.border,
  },
  itemRowChecked: { opacity: 0.6 },
  checkbox: {
    width: 28, height: 28, borderRadius: 14,
    borderWidth: 2, borderColor: COLORS.accent,
    alignItems: "center", justifyContent: "center", marginRight: 12,
  },
  checkboxChecked: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  checkboxText: { fontSize: 12, color: COLORS.accent },
  checkboxTextChecked: { fontSize: 14, fontWeight: "800", color: COLORS.white },
  itemEmoji: { fontSize: 20, marginRight: 10 },
  itemTextWrap: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: "600", color: COLORS.text },
  itemNameChecked: { textDecorationLine: "line-through", color: COLORS.textMuted },
  itemAmount: { fontSize: 12, color: COLORS.orange, fontWeight: "600", marginTop: 2 },
  itemAmountChecked: { color: COLORS.textMuted },
  removeBtn: { fontSize: 16, color: COLORS.textMuted, padding: 4 },

  clearButton: {
    backgroundColor: COLORS.surface, paddingVertical: 16,
    borderRadius: 14, alignItems: "center",
    borderWidth: 1, borderColor: COLORS.danger,
  },
  clearButtonText: { fontSize: 17, fontWeight: "700", color: COLORS.danger },

  emptyContainer: { flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 80 },
  emptyEmoji: { fontSize: 72, marginBottom: 20 },
  emptyTitle: { fontSize: 24, fontWeight: "800", color: COLORS.text, marginBottom: 12 },
  emptyText: {
    fontSize: 14, color: COLORS.textSecondary, textAlign: "center",
    lineHeight: 22, paddingHorizontal: 20,
  },
});
