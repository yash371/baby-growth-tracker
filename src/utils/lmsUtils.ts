export function calculateZScore(
  x: number,
  L: number,
  M: number,
  S: number
): number {
  if (L === 0) {
    return Math.log(x / M) / S;
  }
  return (Math.pow(x / M, L) - 1) / (L * S);
}

export function zToPercentile(z: number): number {
  const phi = (1.0 + erf(z / Math.sqrt(2))) / 2.0;
  return Math.round(phi * 100 * 10) / 10; // Round to 1 decimal
}

function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  const a1 = 0.254829592,
    a2 = -0.284496736,
    a3 = 1.421413741,
    a4 = -1.453152027,
    a5 = 1.061405429;
  const y =
    1 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return sign * y;
}
