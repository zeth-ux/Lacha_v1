"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ACTIVE_DIALECT } from "@/config/dialect";
import {
  AGE_RANGES,
  CONSENT_VERSION,
  GENDERS,
  NICKNAME_MAX,
} from "@/config/consent";

export type ConsentState = { error: string | null };

// Return the value only if it is one of the allowed options, else null.
function pick(value: FormDataEntryValue | null, allowed: readonly string[]) {
  return typeof value === "string" && allowed.includes(value) ? value : null;
}

export async function saveConsent(
  _prev: ConsentState,
  formData: FormData,
): Promise<ConsentState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Sesi tak jumpo. Balik laman utama, tekan Jom mulo." };
  }

  // The two required boxes are checked on the server too, not only in the browser.
  if (formData.get("age") !== "on" || formData.get("training") !== "on") {
    return { error: "Mu kena tanda dua kotak wajib dulu." };
  }

  const nickname =
    String(formData.get("nickname") ?? "").trim().slice(0, NICKNAME_MAX) || null;

  const { error } = await supabase.from("profiles").upsert({
    id: user.id,
    dialect: ACTIVE_DIALECT.id,
    consent_version: CONSENT_VERSION,
    consent_training: true,
    consent_public_dataset: formData.get("public_dataset") === "on",
    consent_commercial: formData.get("commercial") === "on",
    age_confirmed: true,
    nickname,
    district: pick(formData.get("district"), ACTIVE_DIALECT.districts),
    age_range: pick(formData.get("age_range"), AGE_RANGES.map((a) => a.value)),
    gender: pick(formData.get("gender"), GENDERS.map((g) => g.value)),
    consented_at: new Date().toISOString(),
  });

  if (error) {
    return { error: "Tak leh simpan. Cuba sekali lagi." };
  }

  redirect("/rakam");
}
