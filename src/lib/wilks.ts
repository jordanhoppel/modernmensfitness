// Wilks points (the original Wilks formula, not Wilks 2). Coefficients and bodyweight limits are from the
// OpenPowerlifting source (crates/coefficients/src/wilks.rs). OpenPowerlifting releases that code under a
// permissive licence that requires the copyright notice to be kept: Copyright (c) 2020 The OpenPowerlifting Project.

export type Sex = 'M' | 'F';

// Wilks writes the polynomial as a + b*x + c*x^2 + d*x^3 + e*x^4 + f*x^5.
const COEFFICIENTS = {
  M: { a: -216.0475144, b: 16.2606339, c: -0.002388645, d: -0.00113732, e: 7.01863e-6, f: -1.291e-8, min: 40, max: 201.9 },
  F: { a: 594.31747775582, b: -27.23842536447, c: 0.82112226871, d: -0.00930733913, e: 0.00004731582, f: -0.00000009054, min: 26.51, max: 154.53 },
} as const;

export const bodyweightLimits = (sex: Sex) => ({ min: COEFFICIENTS[sex].min, max: COEFFICIENTS[sex].max });
export const isClamped = (bodyweightKg: number, sex: Sex) => {
  const { min, max } = bodyweightLimits(sex);
  return bodyweightKg < min || bodyweightKg > max;
};

export const wilksCoefficient = (bodyweightKg: number, sex: Sex): number => {
  const k = COEFFICIENTS[sex];
  const x = Math.min(Math.max(bodyweightKg, k.min), k.max);
  return 500 / (k.a + k.b * x + k.c * x ** 2 + k.d * x ** 3 + k.e * x ** 4 + k.f * x ** 5);
};

export const wilks = (totalKg: number, bodyweightKg: number, sex: Sex): number => totalKg * wilksCoefficient(bodyweightKg, sex);
export const totalForWilks = (score: number, bodyweightKg: number, sex: Sex): number => score / wilksCoefficient(bodyweightKg, sex);
