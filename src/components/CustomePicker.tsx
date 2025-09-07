import { Picker } from "@react-native-picker/picker";
import { StyleSheet, View } from "react-native";

interface itemValue {
  label: string;
  value: any;
}

export interface CustomePickerValues {
  selectedValue: any;
  onValueChnage: (itemValue: any, itemIndex: number) => void;
  items: Array<itemValue>;
}

export default function CustomePicker({
  selectedValue,
  onValueChnage,
  items = [],
}: CustomePickerValues) {
  return (
    <View style={styles.pickerWrapper}>
      <Picker selectedValue={selectedValue} onValueChange={onValueChnage}>
        {items.map((x: itemValue) => (
          <Picker.Item key={x.value} label={x.label} value={x.value} />
        ))}
      </Picker>
    </View>
  );
}

const styles = StyleSheet.create({
  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#0a0a0aff",
    borderRadius: 6,
    marginBottom: 12,
    overflow: "hidden",
  },
});
