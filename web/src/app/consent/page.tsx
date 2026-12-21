import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ConsentForm } from "./consent-form";

export default async function ConsentPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // No session yet: send them back to tap Start.
  if (!user) redirect("/");

  // Already agreed on this device: skip ahead.
  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();
  if (profile) redirect("/rakam");

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-6 py-10">
      <h1 className="text-center text-3xl font-extrabold">Sebelum mulo 🔊</h1>
      <p className="text-center text-sm text-foreground/70">
        Suara mu data peribadi. Baca dan setuju dulu sebelum rakam.
      </p>
      <ConsentForm />
    </main>
  );
}