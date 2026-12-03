// IPF GL points (also called GOODLIFT points). Parameters are from the OpenPowerlifting source
// (crates/coefficients/src/goodlift.rs). OpenPowerlifting releases that code under a permissive licence that
// requires the copyright notice to be kept: Copyright (c) 2020 The OpenPowerlifting Project.
// points = total * 100 / (A - B * e^(-C * bodyweight)), only defined from 35 kg bodyweight.

export type Sex = 'M' | 'F';
export type Gear = 'classic' | 'equipped';
export type Event = 'full' | 'bench';

const PARAMS: Record<Event, Record<Gear, Record<Sex, [number, number, number]>>> = {
  full: {
    classic: { M: [1199.72839, 1025.18162, 0.00921], F: [610.32796, 1045.59282, 0.03048] },
    equipped: { M: [1236.25115, 1449.21864, 0.01644], F: [758.63878, 949.31382, 0.02435] },
  },
  bench: {
    classic: { M: [320.98041, 281.40258, 0.01008], F: [142.40398, 442.52671, 0.04724] },
    equipped: { M: [381.22073, 733.79378, 0.02398], F: [221.82209, 357.00377, 0.02937] },
  },
};

export const MIN_BODYWEIGHT_KG = 35;
export const isBelowMinimum = (bodyweightKg: number) => bodyweightKg < MIN_BODYWEIGHT_KG;

export const ipfGlCoefficient = (bodyweightKg: number, sex: Sex, gear: Gear, event: Event): number => {
  if (bodyweightKg < MIN_BODYWEIGHT_KG) return 0;
  const [a, b, c] = PARAMS[event][gear][sex];
  const denominator = a - b * Math.exp(-c * bodyweightKg);
  return denominator === 0 ? 0 : Math.max(0, 100 / denominator);
};

export const ipfGl = (totalKg: number, bodyweightKg: number, sex: Sex, gear: Gear, event: Event): number =>
  totalKg * ipfGlCoefficient(bodyweightKg, sex, gear, event);
export const totalForIpfGl = (score: number, bodyweightKg: number, sex: Sex, gear: Gear, event: Event): number => {
  const k = ipfGlCoefficient(bodyweightKg, sex, gear, event);
  return k === 0 ? 0 : score / k;
};
