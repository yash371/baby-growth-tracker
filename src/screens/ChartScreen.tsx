import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Button,
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LineChart } from "react-native-chart-kit";
import { useMeasurements } from "../hooks/useMeasurements";
import { getProfile } from "../storage/storage";
import who from "../data/whoWeightForAge.json";
import { useFocusEffect } from "@react-navigation/native";
import Svg, { Rect, Text as TextSVG } from "react-native-svg";

const screenWidth = Dimensions.get("window").width;

export default function ChartScreen() {
  const { sortedByDateAsc, getMeasurementStore } = useMeasurements();
  const [computed, setComputed] = useState<{
    labels: string[];
    datasets: any[];
    legend: string[];
    babyPoints: { index: number; item: any }[];
    babyData: any[];
  }>({
    labels: [],
    datasets: [],
    legend: [],
    babyPoints: [],
    babyData: [],
  });

  const [selectedPoint, setSelectedPoint] = useState<any>(null);

  useEffect(() => {
    const start = performance.now();
    (async () => {
      const p = await getProfile();
      const gender = p?.gender ?? "male";

      const table = (who as any)[gender] as Record<
        string,
        Record<string, number>
      >;
      const ages = Object.keys(table)
        .map(Number)
        .sort((a, b) => a - b);
      const labels = ages.map((d) => String(Math.round(d / 30))); // Months

      const bands = ["3", "10", "25", "50", "75", "90", "97"];
      const ds = bands.map(() => ({
        data: [] as number[],
        color: () => "#bd1313ff",
        strokeWidth: 1,
        withDots: false,
      }));

      const safeValue = (val: any) => (isNaN(val) ? null : val);

      ages.forEach((a) => {
        const row = table[String(a)];
        bands.forEach((b, i) => ds[i].data.push(safeValue(row[b])));
      });

      // Align baby series
      const labelToIndex = new Map(labels.map((l, idx) => [l, idx]));
      const baby = new Array(labels.length).fill(null);
      const babyPoints: { index: number; item: any }[] = [];
      const babyData: any[] = [];
      sortedByDateAsc.forEach((m) => {
        const mo = String(Math.round(m.ageInDays / 30));
        const idx = labelToIndex.get(mo);
        if (idx != null) {
          const value = m.weightKg;
          baby[idx] = isNaN(value) ? null : value; // ✅ convert NaN to null
          babyData[idx] = {
            date: m.date,
            weight: value,
            ageMonths: Math.floor(m.ageInDays / 30),
            ageDays: m.ageInDays % 30,
          };
          babyPoints.push({ index: idx, item: m });
        }
      });

      ds.push({
        data: baby,
        color: () => "#000000ff",
        strokeWidth: 3,
        withDots: true,
      });

      setComputed({
        labels,
        datasets: ds,
        legend: ["P3", "P10", "P25", "P50", "P75", "P90", "P97", "Baby"],
        babyPoints,
        babyData,
      });
      // Measure after next paint
      if (!hasMeasured.current) {
        requestAnimationFrame(() => {
          const end = performance.now();
          setRenderTime(end - start);
          hasMeasured.current = true; // ✅ measure only once
        });
      }
    })();
  }, [sortedByDateAsc]);

  useFocusEffect(() => {
    getMeasurementStore();
  });

  // this now not working becauese onDataPoint not working properly
  const handleDataPointClick = (data: any) => {
    const { datasetIndex, index } = data;

    // Baby dataset is always last (index = datasets.length - 1)
    if (datasetIndex === computed.datasets.length - 1) {
      const info = computed.babyData[index];
      if (info) {
        Alert.alert(
          "Measurement Details",
          `Date: ${info.date}\nAge: ${info.ageMonths} months ${info.ageDays} days\nWeight: ${info.weight} kg`
        );
      }
    }
  };

  const formatAge = (days: number) => {
    const months = Math.floor(days / 30.44);
    const remainingDays = Math.floor(days % 30.44);
    return `${months}m ${remainingDays}d`;
  };

  let [tooltipPos, setTooltipPos] = useState({
    x: 0,
    y: 0,
    visible: false,
    value: 0,
  });

  const [renderTime, setRenderTime] = useState<number | null>(null);
  const hasMeasured = useRef(false);

  return (
    <ScrollView contentContainerStyle={styles.container} horizontal>
      <View>
        <Text style={styles.title}>Weight-for-Age (kg) — WHO</Text>
        {computed.datasets.length ? (
          <LineChart
            data={{
              labels: computed.labels,
              datasets: computed.datasets,
              legend: computed.legend,
            }}
            width={Math.max(screenWidth, 900)}
            height={420}
            xAxisLabel="m"
            yAxisSuffix=" kg"
            chartConfig={{
              backgroundGradientFrom: "#f9f9f4ff",
              backgroundGradientTo: "#e87c09ff",
              decimalPlaces: 1,
              color: () => "#0b8aa4ff",
              labelColor: () => "#555555",
              propsForDots: { r: "5" },
            }}
            bezier={false}
            withShadow={false}
            withDots={true}
            withScrollableDot={false}
            style={{ borderRadius: 8 }}
            decorator={() => {
              return tooltipPos.visible ? (
                <View>
                  <Svg>
                    <Rect
                      x={tooltipPos.x - 15}
                      y={tooltipPos.y + 10}
                      width="40"
                      height="30"
                      fill="black"
                    />
                    <TextSVG
                      x={tooltipPos.x + 5}
                      y={tooltipPos.y + 30}
                      fill="white"
                      fontSize="16"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {tooltipPos.value}
                    </TextSVG>
                  </Svg>
                </View>
              ) : null;
            }}
            onDataPointClick={(param) => {
              console.log("test working");
            }}
            // onDataPointClick={(data) => {
            //   let isSamePoint =
            //     tooltipPos.x === data.x && tooltipPos.y === data.y;

            //   isSamePoint
            //     ? setTooltipPos((previousState) => {
            //         return {
            //           ...previousState,
            //           value: data.value,
            //           visible: !previousState.visible,
            //         };
            //       })
            //     : setTooltipPos({
            //         x: data.x,
            //         value: data.value,
            //         y: data.y,
            //         visible: true,
            //       });
            // }}

            // onDataPointClick={({ index, value }) => {
            //   const babyPoint = computed.babyPoints.find(
            //     (p) => p.index === index
            //   );
            //   if (babyPoint) {
            //     setSelectedPoint({
            //       date: babyPoint.item.date,
            //       weight: value,
            //       age: formatAge(babyPoint.item.ageInDays),
            //       percentile: babyPoint.item.weightPercentile,
            //     });
            //   }
            // }}
          />
        ) : (
          <Text>No data yet</Text>
        )}
        {renderTime && (
          <Text style={{ marginTop: 10, color: "#444" }}>
            Seed {sortedByDateAsc.length} entries: first chart paint{" "}
            {renderTime.toFixed(0)}ms on simulator; interactions remain
            responsive.
          </Text>
        )}
        {/* Modal for details */}
        <Modal
          visible={!!selectedPoint}
          transparent
          animationType="slide"
          onRequestClose={() => setSelectedPoint(null)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              {selectedPoint && (
                <>
                  <Text style={styles.modalTitle}>Measurement Details</Text>
                  <Text>Date: {selectedPoint.date}</Text>
                  <Text>Age: {selectedPoint.age}</Text>
                  <Text>Weight: {selectedPoint.weight} kg</Text>
                  <Text>Percentile: {selectedPoint.percentile}%</Text>
                  <Button
                    title="Close"
                    onPress={() => setSelectedPoint(null)}
                  />
                </>
              )}
            </View>
          </View>
        </Modal>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 16, fontWeight: "700", marginBottom: 8 },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 16,
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
});
