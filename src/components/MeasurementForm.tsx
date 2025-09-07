import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import DatePicker from "./DatePicker";
import CustomePicker from "./CustomePicker";

type Units = "metric" | "imperial";

export interface MeasurementFormValues {
  date: string;
  weight: string;
  height: string;
  head: string;
  units: Units;
}

interface datePropsValue {
  date: Date;
  setDate: (d: Date) => void;
  showPicker: boolean;
  setShowPicker: (b: boolean) => void;
}

const MeasurementForm = ({
  onSubmit,
  defaultValues,
  dateProps = {
    date: new Date(),
    showPicker: false,
    setDate: () => {},
    setShowPicker: () => {},
  },
}: {
  onSubmit: (v: MeasurementFormValues) => void;
  defaultValues?: Partial<MeasurementFormValues>;
  dateProps?: datePropsValue;
}) => {
  const { control, handleSubmit, watch, reset } =
    useForm<MeasurementFormValues>({
      defaultValues: {
        date: new Date().toISOString().substring(0, 10),
        weight: "",
        head: "",
        height: "",
        units: "metric",
      },
    });

  useEffect(() => {
    if (defaultValues) {
      reset({
        date: defaultValues.date || new Date().toISOString().substring(0, 10),
        weight: defaultValues.weight || "",
        head: defaultValues.head || "",
        height: defaultValues.height || "",
        units: defaultValues.units || "metric",
      });
    } else {
      reset({
        date: new Date().toISOString().substring(0, 10),
        weight: "",
        head: "",
        height: "",
        units: "metric",
      });
    }
  }, [JSON.stringify(defaultValues), reset]);

  const units = watch("units");

  const submit = (v: MeasurementFormValues) => {
    if (!v.weight || !v.head || !v.height) {
      return Alert.alert("Validation", "Please fill in all fields.");
    }
    onSubmit(v);
    reset();
  };

  return (
    <View>
      <Text>Date</Text>
      <Controller
        control={control}
        name="date"
        render={({ field: { value, onChange } }) => (
          <DatePicker
            displatDate={value}
            value={value ? new Date(value) : new Date()}
            onChnage={(d) => onChange(d.toISOString().substring(0, 10))}
            setShowPicker={dateProps.setShowPicker}
            showPicker={dateProps.showPicker}
            maximumDate={new Date()}
          />
        )}
      />
      <Text>Units (metric/imperial)</Text>
      <Controller
        control={control}
        name="units"
        render={({ field: { value, onChange } }) => (
          <CustomePicker
            selectedValue={value}
            onValueChnage={(t) => {
              onChange(t === "imperial" ? "imperial" : "metric");
            }}
            items={[
              { label: "Metric", value: "metric" },
              { label: "Imperial", value: "imperial" },
            ]}
          />
        )}
      />

      <Text>Weight {units === "metric" ? "(kg)" : "(lb)"}</Text>
      <Controller
        control={control}
        name="weight"
        render={({ field: { value, onChange } }) => (
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={onChange}
            keyboardType="numeric"
          />
        )}
      />

      <Text>Height/Length {units === "metric" ? "(cm)" : "(in)"}</Text>
      <Controller
        control={control}
        name="height"
        render={({ field: { value, onChange } }) => (
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={onChange}
            keyboardType="numeric"
          />
        )}
      />

      <Text>Head Circumference {units === "metric" ? "(cm)" : "(in)"}</Text>
      <Controller
        control={control}
        name="head"
        render={({ field: { value, onChange } }) => (
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={onChange}
            keyboardType="numeric"
          />
        )}
      />

      <Button title="Save Measurement" onPress={handleSubmit(submit)} />
    </View>
  );
};

const styles = StyleSheet.create({
  input: { borderWidth: 1, padding: 8, marginBottom: 12, borderRadius: 6 },
});

export default React.memo(MeasurementForm);
