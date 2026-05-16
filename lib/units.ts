/** Particle-size style unit conversions (exact arithmetic, not sieve-specific). */

export const MICRONS_PER_MM = 1000;
export const MICRONS_PER_INCH = 25400;

export function micronToMm(microns: number): number {
  return microns / MICRONS_PER_MM;
}

export function mmToMicron(mm: number): number {
  return mm * MICRONS_PER_MM;
}

export function micronToInch(microns: number): number {
  return microns / MICRONS_PER_INCH;
}

export function inchToMicron(inches: number): number {
  return inches * MICRONS_PER_INCH;
}

export function mmToInch(mm: number): number {
  return mm / 25.4;
}

export function inchToMm(inches: number): number {
  return inches * 25.4;
}
