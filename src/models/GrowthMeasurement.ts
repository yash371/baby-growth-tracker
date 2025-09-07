export interface GrowthMeasurement {
  id: string;
  date: string;
  ageInDays: number;
  weightKg: number;
  heightCm: number;
  headCm: number;
  weightPercentile?: number;
  heightPercentile?: number;
  headPercentile?: number;
}
