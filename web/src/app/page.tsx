import { StartButton } from "@/components/start-button";
import { ACTIVE_DIALECT } from "@/config/dialect";

// Home screen (UI_DESIGN.md screen 1).
// Clip count is 0 until the clips table exists; it will come from Supabase then.
const clipCount = 0;

export default function Home() {
  const { state, name, clipGoal } = ACTIVE_DIALECT;
  const percent = Math.min(100, Math.round((clipCount / clipGoal) * 100));

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-between gap-10 px-6 py-12 text-center">
      <header className="flex flex-col items-center gap-3 pt-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-batik-gold">
          Lacha
        </p>
        <h1 className="text-4xl font-extrabold leading-tight">
          Tolong AI pehe {name} 🔊
        </h1>
        <p className="text-base text-foreground/70">
          Help AI understand {name}. Rakam suara mu, dengar orang lain, dan
          ajar AI pertama yang faham {name}.
        </p>
      </header>

      <section aria-label="Progress" className="w-full">
        <div className="mb-2 flex justify-between text-sm">
          <span className="font-medium">
            {state}: {clipCount.toLocaleString("ms-MY")} klip
          </span>
          <span className="text-foreground/60">
            Sasaran {clipGoal.toLocaleString("ms-MY")}
          </span>
        </div>
        <div
          className="h-3 w-full overflow-hidden rounded-full bg-batik-gold/20"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={clipGoal}
          aria-valuenow={clipCount}
        >
          <div
            className="h-full rounded-full bg-batik-gold"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="mt-3 text-sm text-foreground/60">
          Papan markah daerah akan datang. Kota Bharu vs Pasir Mas vs Tumpat 🔥
        </p>
      </section>

      <div className="flex w-full flex-col items-center gap-4 pb-6">
        <StartButton />
        <p className="text-xs text-foreground/50">
          Tak perlu daftar. Suara mu hanya diguna untuk latih AI, dengan
          kebenaran mu.
        </p>
      </div>
    </main>
  );
}
