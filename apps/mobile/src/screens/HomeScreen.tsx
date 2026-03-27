import { View, Text, Pressable } from "react-native";

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, backgroundColor: "#fff7ed", padding: 20, gap: 16 }}>
      <Text style={{ color: "#ea580c", fontSize: 12, fontWeight: "700" }}>Namaste Fit</Text>
      <Text style={{ fontSize: 28, fontWeight: "700", color: "#1e293b" }}>Daily Health Coach</Text>
      <Text style={{ color: "#475569" }}>
        Track roti, katori, and plate portions with AI-powered Indian nutrition insights.
      </Text>

      <View style={{ backgroundColor: "white", borderRadius: 14, padding: 16, gap: 8 }}>
        <Text style={{ fontWeight: "700" }}>Today</Text>
        <Text>Calories: 1450 / 2000 kcal</Text>
        <Text>Water: 1.8 / 3.0 L</Text>
        <Text>Sleep: 7h 20m</Text>
      </View>

      <Pressable
        onPress={() => navigation.navigate("MealLog")}
        style={{ backgroundColor: "#f97316", borderRadius: 12, padding: 14 }}
      >
        <Text style={{ color: "white", textAlign: "center", fontWeight: "700" }}>Log Meal</Text>
      </Pressable>
    </View>
  );
}
