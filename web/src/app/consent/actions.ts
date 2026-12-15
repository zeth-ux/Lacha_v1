"use server";

import { redirect } from "next/navigation";
import { ACTIVE_DIALECT } from "@/config/dialect";
import {
  AGE_RANGES,
  CONSENT_VERSION,
  GENDERS,
  NICKNAME_MAX,
} from "@/config/consent";
import { createClient } from "@/lib/supabase/server";

export type ConsentState = { error: string | null };

// Returns the trimmed value if it is one of the allowed values, else null.
function pick(value: FormDataEntryValue | null, allowed: readonly string[]) {
  const text = typeof value === "string" ? value.trim() : "";
  return allowed.includes(text) ? text : null;
}

export async function saveConsent(
  _prev: ConsentState,
  formData: FormData,
): Promise<ConsentState> {
  const supabase = await createClient();

  // Server Actions are public endpoints: always re-check the session here.
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims.sub;
  if (!userId) {
    return { error: "Sesi mu doh tamat. Balik ke laman utama dan tekan Jom mulo." };
  }

  const consentTraining = formData.get("consent_training") === "on";
  const consentAge = formData.get("consent_age") === "on";
  if (!consentTraining || !consentAge) {
    return { error: "Tolong tanda dua kotak wajib dulu sebelum mulo rakam." };
  }

  const rawNickname = formData.get("nickname");
  const nickname =
    typeof rawNickname === "string" && rawNickname.trim()
      ? rawNickname.trim().slice(0, NICKNAME_MAX)
      : null;

  const { error } = await supabase.from("profiles").upsert({
    id: userId,
    dialect: ACTIVE_DIALECT.id,
    consent_training: true,
    consent_age_confirmed: true,
    consent_public_dataset: formData.get("consent_public") === "on",
    consent_version: CONSENT_VERSION,
    consented_at: new Date().toISOString(),
    nickname,
    district: pick(formData.get("district"), ACTIVE_DIALECT.districts),
    age_range: pick(
      formData.get("age_range"),
      AGE_RANGES.map((a) => a.value),
    ),
    gender: pick(
      formData.get("gender"),
      GENDERS.map((g) => g.value),
    ),
  });

  if (error) {
    return { error: "Tak leh simpan lagi. Cuba sekali lagi." };
  }

  redirect("/rakam");
}
