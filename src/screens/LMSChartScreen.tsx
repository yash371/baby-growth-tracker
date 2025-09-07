import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { getProfile } from "../storage/storage";
import lmsData from "../data/whoWeightLMS.json";
import { calculateZScore, zToPercentile } from "../utils/lmsUtils";
import { useMeasurements } from "../hooks/useMeasurements";
import { useFocusEffect } from "@react-navigation/native";

export default function LMSChartScreen() {
  const [data, setData] = useState<any[]>([]);
  const { sortedByDateAsc, getMeasurementStore } = useMeasurements();

  useEffect(() => {
    (async () => {
      const profile = await getProfile();
      const gender = profile?.gender ?? "male";

      const newData = sortedByDateAsc.map((m: any) => {
        const ageKey = findClosestAgeKey(m.ageInDays, gender);
        const { L, M, S } = (lmsData as any)[gender][ageKey];
        const z = calculateZScore(m.weightKg, L, M, S);
        const percentile = zToPercentile(z);
        return { ...m, zScore: z.toFixed(2), percentile };
      });

      setData(newData);
    })();
  }, [sortedByDateAsc]);

  useFocusEffect(() => {
    getMeasurementStore();
  });

  const findClosestAgeKey = (ageInDays: number, gender: string) => {
    const keys = Object.keys((lmsData as any)[gender]).map(Number);
    return keys.reduce((prev, curr) =>
      Math.abs(curr - ageInDays) < Math.abs(prev - ageInDays) ? curr : prev
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>LMS-Based Growth Analysis</Text>
      {data.length ? (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text>Date: {item.date}</Text>
              <Text>Weight: {item.weightKg} kg</Text>
              <Text>Z-Score: {item.zScore}</Text>
              <Text>Percentile: {item.percentile}%</Text>
            </View>
          )}
        />
      ) : (
        <Text>No measurements yet</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 12 },
  card: {
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#f9f9f9",
    borderRadius: 6,
  },
});
