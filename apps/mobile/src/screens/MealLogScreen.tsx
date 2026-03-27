import { useMemo, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";

const foods = [
  { name: "Roti", calories: 120, portion: "1 roti" },
  { name: "Dal Tadka", calories: 180, portion: "1 katori" },
  { name: "Idli", calories: 58, portion: "1 idli" },
  { name: "Poha", calories: 250, portion: "1 plate" },
  { name: "Vada Pav", calories: 290, portion: "1 piece" },
  { name: "Veg Biryani", calories: 380, portion: "1 plate" },
  { name: "Masala Chai", calories: 120, portion: "1 cup" },
];

export default function MealLogScreen() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<typeof foods>([]);

  const filtered = useMemo(() => {
    if (!query.trim()) return foods;
    return foods.filter((f) => f.name.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: "white" }}>
      <Text style={{ fontSize: 24, fontWeight: "700", marginBottom: 8 }}>Meal Log</Text>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search food"
        style={{ borderWidth: 1, borderColor: "#e2e8f0", borderRadius: 10, padding: 10, marginBottom: 12 }}
      />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => setSelected((prev) => [...prev, item])}
            style={{
              borderWidth: 1,
              borderColor: "#fed7aa",
              borderRadius: 12,
              padding: 12,
              marginBottom: 8,
            }}
          >
            <Text style={{ fontWeight: "700" }}>{item.name}</Text>
            <Text style={{ color: "#64748b" }}>{item.portion}</Text>
          </Pressable>
        )}
      />
      <View style={{ paddingVertical: 12 }}>
        <Text style={{ fontWeight: "700" }}>
          Total Calories: {selected.reduce((acc, item) => acc + item.calories, 0)} kcal
        </Text>
      </View>
    </View>
  );
}
