import { useEffect, useState } from "react";
import { BabyProfile } from "../models/BabyProfile";
import uuid from "react-native-uuid";
import { getProfile, saveProfile } from "../storage/storage";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import DatePicker from "../components/DatePicker";
import CustomePicker from "../components/CustomePicker";

export default function ProfileScreen() {
  const [profile, setProfile] = useState<BabyProfile>({
    id: uuid.v4(),
    name: "",
    birthDate: new Date().toISOString().substring(0, 10),
    gender: "male",
  });

  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  useEffect(() => {
    (async () => {
      const p = await getProfile();
      if (p) {
        setProfile(p);
        if (p.birthDate) {
          setDate(new Date(p.birthDate));
        }
      }
    })();
  }, []);

  const onSave = async () => {
    if (!profile.name.trim())
      return Alert.alert("Validation", "Name is required");
    await saveProfile(profile);
    Alert.alert("Saved", "Profile saved.");
  };

  const onChangeDate = (selectedDate: Date) => {
    setDate(selectedDate);
    setProfile({
      ...profile,
      birthDate: selectedDate.toISOString().substring(0, 10),
    });
  };

  return (
    <View style={styles.container}>
      <Text>Name</Text>
      <TextInput
        style={styles.input}
        value={profile.name}
        onChangeText={(t) => setProfile({ ...profile, name: t })}
      />
      <Text>Birth Date</Text>
      <DatePicker
        displatDate={profile.birthDate}
        value={date}
        onChnage={onChangeDate}
        maximumDate={new Date()}
        setShowPicker={setShowPicker}
        showPicker={showPicker}
      />
      <Text>Gender</Text>
      <CustomePicker
        selectedValue={profile.gender}
        onValueChnage={(itemValue) =>
          setProfile({ ...profile, gender: itemValue as "male" | "female" })
        }
        items={[
          { label: "Male", value: "male" },
          { label: "Female", value: "female" },
        ]}
      />
      <Button title="Save Profile" onPress={onSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  input: { borderWidth: 1, padding: 8, marginBottom: 12, borderRadius: 6 },
});
