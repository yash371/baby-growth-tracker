import { Alert, ScrollView, StyleSheet, Text } from "react-native";
import MeasurementForm, {
  MeasurementFormValues,
} from "../components/MeasurementForm";
import { useMeasurements } from "../hooks/useMeasurements";
import { getProfile } from "../storage/storage";
import { inToCm, lbToKg, round2 } from "../utils/conversion";
import { ageInDays } from "../utils/calculateAge";
import { getWeightPercentile } from "../utils/percentiles";
import uuid from "react-native-uuid";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useMemo, useState } from "react";

export default function MeasurementScreen({ route, navigation }: any) {
  const { add, update } = useMeasurements();
  const editMode = route.params?.editMode || false;
  const existing = route.params?.measurement;

  const handleAdd = async (v: MeasurementFormValues) => {
    const profile = await getProfile();
    if (!profile)
      return Alert.alert(
        "Profile required",
        "Please fill the Profile tab first."
      );

    const weightKg =
      v.units === "imperial"
        ? round2(lbToKg(parseFloat(v.weight)))
        : parseFloat(v.weight);
    const heightCm =
      v.units === "imperial"
        ? round2(inToCm(parseFloat(v.height)))
        : parseFloat(v.height);
    const headCm =
      v.units === "imperial"
        ? round2(inToCm(parseFloat(v.head)))
        : parseFloat(v.head);

    const ageDays = ageInDays(profile.birthDate, v.date);
    const weightPct = getWeightPercentile(ageDays, weightKg, profile.gender);

    if (editMode && existing) {
      await update({
        id: existing.id,
        date: v.date,
        ageInDays: ageDays,
        weightKg,
        heightCm,
        headCm,
        weightPercentile: weightPct,
      });
      navigation.setParams({ editMode: false, measurement: undefined });
    } else {
      await add({
        id: uuid.v4(),
        date: v.date,
        ageInDays: ageDays,
        weightKg,
        heightCm,
        headCm,
        weightPercentile: weightPct,
      });
      navigation.setParams({ editMode: false, measurement: undefined });
    }
    navigation.navigate("History");
  };

  useFocusEffect(
    useCallback(() => {
      return () => {
        navigation.setParams({ editMode: false, measurement: undefined });
      };
    }, [navigation])
  );

  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const dateProps = useMemo(
    () => ({ date, setDate, showPicker, setShowPicker }),
    [date, showPicker]
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <MeasurementForm
        onSubmit={handleAdd}
        dateProps={dateProps}
        defaultValues={
          existing
            ? {
                date: existing.date,
                weight: String(existing.weightKg),
                height: String(existing.heightCm),
                head: String(existing.headCm),
                units: "metric", // or from existing if you store it
              }
            : undefined
        }
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({ container: { padding: 16 } });
