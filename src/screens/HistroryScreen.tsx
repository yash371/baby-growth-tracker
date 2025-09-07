import { Alert, Button, FlatList, StyleSheet, Text, View } from "react-native";
import { useMeasurements } from "../hooks/useMeasurements";
import { round1 } from "../utils/conversion";
import { useFocusEffect } from "@react-navigation/native";

export default function HistroryScreen({ navigation }: any) {
  const { sortedByDateDesc, remove, getMeasurementStore } = useMeasurements();

  const onDelete = (id: string) => {
    Alert.alert("Delete", "Are you sure?", [
      { text: "Cancel" },
      { text: "Delete", style: "destructive", onPress: () => remove(id) },
    ]);
  };

  useFocusEffect(() => {
    getMeasurementStore();
  });

  const onEdit = (item: any) => {
    navigation.navigate("Add", {
      editMode: true,
      measurement: item,
    });
  };

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Text style={styles.date}>{item.date}</Text>
      <Text>Weight: {round1(item.weightKg)} kg</Text>
      <Text>Height: {round1(item.heightCm)} cm</Text>
      <Text>Head: {round1(item.headCm)} cm</Text>
      {typeof item.weightPercentile === "number" && (
        <Text>Weight Percentile: {round1(item.weightPercentile)}%</Text>
      )}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 8,
        }}
      >
        <Button title="Edit" onPress={() => onEdit(item)} />
        <Button
          title="Delete"
          color="#b00020"
          onPress={() => onDelete(item.id)}
        />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {sortedByDateDesc.length === 0 ? (
        <Text>No measurements yet.</Text>
      ) : (
        <FlatList
          data={sortedByDateDesc}
          keyExtractor={(x) => x.id}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  card: { borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 12 },
  date: { fontWeight: "700", marginBottom: 6 },
});
