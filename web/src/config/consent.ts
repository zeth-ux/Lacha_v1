// Consent settings shared by the consent screen and its server action.
// Bump CONSENT_VERSION whenever the consent wording changes, so every profile
// row records which wording that person agreed to.
// TODO before launch: decide the commercial-use wording (PRD open question).
export const CONSENT_VERSION = "2026-12-15-draft";

export const AGE_RANGES = [
  { value: "under_18", label: "Bawah 18" },
  { value: "18_24", label: "18 - 24" },
  { value: "25_34", label: "25 - 34" },
  { value: "35_44", label: "35 - 44" },
  { value: "45_54", label: "45 - 54" },
  { value: "55_plus", label: "55 ke atas" },
] as const;

export const GENDERS = [
  { value: "lelaki", label: "Lelaki" },
  { value: "perempuan", label: "Perempuan" },
  { value: "tak_nak_cakap", label: "Tak nak cakap" },
] as const;

export const NICKNAME_MAX = 30;
