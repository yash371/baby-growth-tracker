import { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { memo, useState } from "react";
import { Button, Platform } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

export interface DatePickerValues {
  value: any;
  mode?: "date";
  display?:
    | "default"
    | "compact"
    | "inline"
    | "spinner"
    | "clock"
    | "calendar"
    | undefined;
  onChnage: (date: Date) => void;
  maximumDate?: Date;
  displatDate: string;
  showPicker: boolean;
  setShowPicker: (v: boolean) => void;
}

const DatePicker = memo(function DatePicker({
  value,
  mode = "date",
  display = "default",
  maximumDate,
  onChnage,
  displatDate,
  showPicker = false,
  setShowPicker,
}: DatePickerValues) {
  const onChangeDate = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (Platform.OS === "android") {
      setShowPicker(false);
    }
    if (selectedDate) {
      onChnage(selectedDate);
    }
  };

  return (
    <>
      <Button
        color={"#ea0f0fff"}
        title={`Select Date (${displatDate})`}
        onPress={() => setShowPicker(true)}
      />
      {showPicker && (
        <DateTimePicker
          value={value}
          mode={mode}
          display={display}
          onChange={onChangeDate}
          maximumDate={maximumDate} // no future dates allowed
        />
      )}
    </>
  );
});

export default DatePicker;
