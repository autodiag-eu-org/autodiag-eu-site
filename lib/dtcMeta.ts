/**
 * Métadonnées communes des fiches de codes (24/12/2026).
 * CODES_UPDATED : date de la dernière relecture de data/dtc/dtc_codes.json, affichée et déclarée à Google.
 * isManufacturerCode : plages réservées aux constructeurs par SAE J2012 / ISO 15031-6
 * (2e caractère 1 ou 3 : P1xxx, P3xxx, B1xxx, B3xxx, C1xxx, C3xxx, U1xxx, U3xxx).
 */
export const CODES_UPDATED = "2026-12-24";

export function isManufacturerCode(code: string): boolean {
  const c = code.toUpperCase();
  return /^[PBCU][13]/.test(c);
}
