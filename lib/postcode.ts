/** Keeps only digits, capped at the 4 used by Australian postcodes. */
export function cleanPostcode(value: string): string {
  return value.replace(/\D/g, "").slice(0, 4);
}

export function isValidPostcode(value: string): boolean {
  return /^\d{4}$/.test(value);
}
