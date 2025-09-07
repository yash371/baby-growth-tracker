import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { getProfile } from "../storage/storage";
import whoLMS from "../data/whoWeightLMS.json";
import { calculateZScore } from "../utils/lmsUtils";
import { useMeasurements } from "../hooks/useMeasurements";
import { useFocusEffect } from "@react-navigation/native";

const screenWidth = Dimensions.get("window").width;

export default function LMSZScoreChartScreen() {
  const [zData, setZData] = useState<{
    labels: string[];
    data: number[];
  } | null>(null);
  const { sortedByDateAsc, getMeasurementStore } = useMeasurements();

  useEffect(() => {
    (async () => {
      const profile = await getProfile();
      const gender = profile?.gender ?? "male";
      const ages = sortedByDateAsc.map((m) => {
        // match closest age key
        const keys = Object.keys((whoLMS as any)[gender]).map(Number);
        const closest = keys.reduce((a, b) =>
          Math.abs(a - m.ageInDays) < Math.abs(b - m.ageInDays) ? a : b
        );
        return { m, ageKey: String(closest) };
      });

      const sorted = ages.sort((a, b) => a.m.ageInDays - b.m.ageInDays);

      const labels = sorted.map((x) => `${Math.round(x.m.ageInDays / 30)}m`);
      const data = sorted.map((x) => {
        const { L, M, S } = (whoLMS as any)[gender][x.ageKey];
        return parseFloat(calculateZScore(x.m.weightKg, L, M, S).toFixed(2));
      });

      setZData({ labels, data });
    })();
  }, [sortedByDateAsc]);

  useFocusEffect(() => {
    getMeasurementStore();
  });

  if (!zData || !zData.data.length) {
    return (
      <View style={styles.container}>
        <Text>No Z-score data yet.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container} horizontal>
      <View>
        <Text style={styles.title}>Z-Scores (Weight-for-Age)</Text>
        <LineChart
          data={{
            labels: zData.labels,
            datasets: [
              { data: zData.data, color: () => "#000", strokeWidth: 2 },
            ],
            legend: ["Z-Score"],
          }}
          width={Math.max(screenWidth, zData.labels.length * 60)}
          height={320}
          yAxisLabel=""
          yAxisSuffix=""
          chartConfig={{
            backgroundGradientFrom: "#fff",
            backgroundGradientTo: "#fff",
            decimalPlaces: 2,
            color: () => "#333",
            labelColor: () => "#666",
          }}
          bezier
          style={{ borderRadius: 8 }}
        />
        <Text style={styles.note}>
          Z-score: Normal range is between –2 and +2
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  note: { marginTop: 8, fontStyle: "italic", color: "#555" },
});
