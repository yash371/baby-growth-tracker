import { useCallback, useEffect, useMemo, useState } from "react";
import { GrowthMeasurement } from "../models/GrowthMeasurement";
import { getMeasurement, saveMeasurements } from "../storage/storage";
import { useFocusEffect } from "@react-navigation/native";
import { Alert } from "react-native";

export function useMeasurements() {
  const [items, setItems] = useState<GrowthMeasurement[]>([]);
  const [loading, setLoading] = useState(true);

  // useFocusEffect(() => {
  //   (async () => {
  //     const data = await getMeasurement();
  //     setItems(data);
  //     setLoading(false);
  //   })();
  // });

  const getMeasurementStore = useCallback(async () => {
    let isActive = true;
    const fetchData = async () => {
      const data = await getMeasurement();
      if (isActive) {
        setItems(data);
        setLoading(false);
      }
    };
    fetchData();
    return () => {
      isActive = false;
    };
  }, []);

  const add = useCallback(
    async (m: GrowthMeasurement) => {
      // Check if an entry for the same date already exists
      const exists = items.some((item) => item.date === m.date);

      if (exists) {
        Alert.alert(
          "Duplicate Entry",
          `A measurement for ${m.date} already exists.`
        );
        return; // Stop adding
      }
      const next = [...items, m];
      setItems(next);
      await saveMeasurements(next);
      Alert.alert("Saved", "Measurement added.");
    },
    [items]
  );

  const update = useCallback(
    async (m: GrowthMeasurement) => {
      // Check if another entry with same date & metric exists (exclude current ID)
      const exists = items.some(
        (item) => item.id !== m.id && item.date === m.date
      );

      if (exists) {
        Alert.alert(
          "Duplicate Entry",
          `A measurement for ${m.date} already exists.`
        );
        return; // Stop updating
      }
      const next = items.map((x) => (x.id === m.id ? m : x));
      setItems(next);
      await saveMeasurements(next);
      Alert.alert("Saved", "Measurement updated.");
    },
    [items]
  );

  const remove = useCallback(
    async (id: string) => {
      const next = items.filter((x) => x.id !== id);
      setItems(next);
      await saveMeasurements(next);
    },
    [items]
  );

  const sortedByDateAsc = useMemo(
    () =>
      [...items].sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      ),
    [items]
  );
  const sortedByDateDesc = useMemo(
    () =>
      [...items].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      ),
    [items]
  );

  return {
    items,
    loading,
    add,
    update,
    remove,
    sortedByDateAsc,
    sortedByDateDesc,
    getMeasurementStore,
  };
}
