// 🍳 eatly – App-Einstiegspunkt
// Navigation + Context Provider

import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AppProvider } from "./src/context/AppContext";
import HomeScreen from "./src/screens/HomeScreen";
import ResultScreen from "./src/screens/ResultScreen";
import RecipeDetailScreen from "./src/screens/RecipeDetailScreen";
import CameraScanScreen from "./src/screens/CameraScanScreen";
import CalorieTrackerScreen from "./src/screens/CalorieTrackerScreen";
import FavoritesScreen from "./src/screens/FavoritesScreen";
import ShoppingListScreen from "./src/screens/ShoppingListScreen";
import WeekPlanScreen from "./src/screens/WeekPlanScreen";
import { Recipe } from "./src/data/recipes";

export type RootStackParamList = {
  Home: undefined;
  Result: undefined;
  RecipeDetail: { recipe: Recipe };
  CameraScan: undefined;
  CalorieTracker: undefined;
  Favorites: undefined;
  ShoppingList: undefined;
  WeekPlan: { recipe?: Recipe };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerShown: false,
            animation: "slide_from_right",
            contentStyle: { backgroundColor: "#1A1A1D" },
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Result" component={ResultScreen} />
          <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
          <Stack.Screen name="CameraScan" component={CameraScanScreen} />
          <Stack.Screen name="CalorieTracker" component={CalorieTrackerScreen} />
          <Stack.Screen name="Favorites" component={FavoritesScreen} />
          <Stack.Screen name="ShoppingList" component={ShoppingListScreen} />
          <Stack.Screen name="WeekPlan" component={WeekPlanScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}
