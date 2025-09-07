import who from "../data/whoWeightForAge.json";
//Given an ageInDays & weightKg
export function getWeightPercentile(
  ageInDays: number,
  weightKg: number,
  gender: "male" | "female"
): number {
  const table = (who as any)[gender] as Record<string, Record<string, number>>;
  const ageKeys = Object.keys(table)
    .map(Number)
    .sort((a, b) => a - b);
  const lowerAge = ageKeys.reduce(
    (acc, a) => (a <= ageInDays ? a : acc),
    ageKeys[0]
  );
  const upperAge =
    ageKeys.find((a) => a >= ageInDays) ?? ageKeys[ageKeys.length - 1];

  const percAt = (age: number) =>
    interpolatePercentileFromCurve(table[String(age)], weightKg);

  if (lowerAge === upperAge) return percAt(lowerAge);

  const lp = percAt(lowerAge);
  const up = percAt(upperAge);
  const t = (ageInDays - lowerAge) / (upperAge - lowerAge);
  return lp + (up - lp) * t;
}

function interpolatePercentileFromCurve(
  percentiles: Record<string, number>,
  value: number
): number {
  const keys = Object.keys(percentiles)
    .map(Number)
    .sort((a, b) => a - b);
  // Below min → return min percentile
  if (value <= percentiles[String(keys[0])]) return keys[0];
  // Above max → return 100 capped at 99.9 visually
  if (value >= percentiles[String(keys[keys.length - 1])]) return 100;

  for (let i = 0; i < keys.length - 1; i++) {
    const k1 = keys[i],
      k2 = keys[i + 1];
    const v1 = percentiles[String(k1)];
    const v2 = percentiles[String(k2)];
    if (value >= v1 && value <= v2) {
      const t = (value - v1) / (v2 - v1);
      return k1 + (k2 - k1) * t;
    }
  }
  return 100;
}
