import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ACTIVE_DIALECT } from "@/config/dialect";
import { createClient } from "@/lib/supabase/server";
import { ConsentForm } from "./consent-form";

// Consent screen (UI_DESIGN.md screen 2). Nobody records before this is saved
// (CLAUDE.md rule 4).
// The text is static, so it is prerendered; only the session check runs per request.
export default function ConsentPage() {
  const { name } = ACTIVE_DIALECT;

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-8 px-6 py-10">
      <Suspense fallback={null}>
        <RequireSession />
      </Suspense>

      <header className="flex flex-col gap-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-batik-gold">
          Sebelum mulo
        </p>
        <h1 className="text-3xl font-extrabold leading-tight">
          Suara mu, kebenaran mu 🤝
        </h1>
        <p className="text-foreground/70">
          Rakaman mu akan diguna untuk latih AI supaya pehe {name}. Baca
          sikit, tanda kotak, lepas tu kito mulo.
        </p>
      </header>

      <section
        aria-label="Apa jadi dengan suara mu"
        className="rounded-2xl border border-batik-gold/30 bg-batik-gold/10 p-5 text-sm leading-relaxed"
      >
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>
            Klip suara dan apa yang mu taip disimpan dan diguna untuk latih
            model AI pengecaman suara {name}.
          </li>
          <li>
            Kami tak minta nama sebenar, emel atau nombor telefon. Mu dikenal
            hanya dengan ID rawak pada peranti ni.
          </li>
          <li>Mu boleh padam klip mu bila-bila masa.</li>
          <li>
            Klip hanya dikongsi secara awam (sebagai dataset terbuka) kalau mu
            tanda kotak pilihan di bawah.
          </li>
        </ul>
      </section>

      <ConsentForm />
    </main>
  );
}

// No anonymous session yet: send them to Home to tap "Jom mulo!".
async function RequireSession() {
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims?.claims.sub) {
    redirect("/");
  }
  return null;
}
