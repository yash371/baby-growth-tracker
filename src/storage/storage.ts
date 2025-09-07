import AsyncStorage from "@react-native-async-storage/async-storage";
import { BabyProfile } from "../models/BabyProfile";
import { GrowthMeasurement } from "../models/GrowthMeasurement";

const NS = "growth";
const SCHEMA_VERSION = 1;

const keys = {
  meta: `${NS}/meta`,
  profile: `${NS}/v${SCHEMA_VERSION}/profile`,
  measurements: `${NS}/v${SCHEMA_VERSION}/measurements`,
};

type Meta = { schemaVersion: number };

export async function initStroage() {
  try {
    const row = await AsyncStorage.getItem(keys.meta);
    if (!row) {
      const meta: Meta = { schemaVersion: SCHEMA_VERSION };
      await AsyncStorage.setItem(keys.meta, JSON.stringify(meta));
    } else {
      const meta: Meta = JSON.parse(row);
      if (meta.schemaVersion !== SCHEMA_VERSION) {
        await AsyncStorage.multiRemove([keys.profile, keys.measurements]);
        await AsyncStorage.setItem(
          keys.meta,
          JSON.stringify({ schemaVersion: SCHEMA_VERSION })
        );
      }
    }
  } catch (error) {
    await resetAll();
  }
}

export async function resetAll() {
  await AsyncStorage.multiRemove([keys.meta, keys.profile, keys.measurements]);
}

export async function saveProfile(profile: BabyProfile) {
  await AsyncStorage.setItem(keys.profile, JSON.stringify(profile));
}

export async function getProfile(): Promise<BabyProfile | null> {
  const raw = await AsyncStorage.getItem(keys.profile);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as BabyProfile;
  } catch {
    return null;
  }
}

export async function saveMeasurements(ms: GrowthMeasurement[]) {
  await AsyncStorage.setItem(keys.measurements, JSON.stringify(ms));
}

export async function getMeasurement(): Promise<GrowthMeasurement[]> {
  const row = await AsyncStorage.getItem(keys.measurements);
  if (!row) return [];
  try {
    // console.log("DATA", row);
    return JSON.parse(row) as GrowthMeasurement[];
  } catch {
    return [];
  }
}
