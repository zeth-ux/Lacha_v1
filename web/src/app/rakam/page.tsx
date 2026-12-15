import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";

// Placeholder: the Rakam (record) screen (UI_DESIGN.md screen 3) is the next feature.
// It already enforces the consent gate, so the real recorder can build on it.
export default function RakamPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-6 px-6 py-12 text-center">
      <Suspense fallback={<p className="text-foreground/60">Jap...</p>}>
        <ConsentGate />
      </Suspense>
      <Link href="/" className="text-batik-red underline">
        Balik ke laman utama
      </Link>
    </main>
  );
}

async function ConsentGate() {
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims.sub;
  if (!userId) {
    redirect("/");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("consent_training, nickname")
    .eq("id", userId)
    .maybeSingle();

  // CLAUDE.md rule 4: no recording without stored consent.
  if (!profile?.consent_training) {
    redirect("/consent");
  }

  return (
    <>
      <h1 className="text-3xl font-extrabold">
        Terima kasih{profile.nickname ? `, ${profile.nickname}` : ""}! 🙏
      </h1>
      <p className="text-foreground/70">
        Persetujuan mu doh disimpan. Skrin rakam akan datang tak lama lagi.
      </p>
    </>
  );
}
