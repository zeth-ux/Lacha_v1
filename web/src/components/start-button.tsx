"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

// One tap to start, no login form. If the visitor has no session yet we
// create an anonymous Supabase user. The session lives in a cookie on this
// device, which gives us the "anonymous device ID" from the PRD as auth.uid().
export function StartButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleStart() {
    setLoading(true);
    setError(null);
    const supabase = createClient();

    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      const { error } = await supabase.auth.signInAnonymously();
      if (error) {
        setError("Tak leh mulo lagi. Cuba sekali lagi.");
        setLoading(false);
        return;
      }
    }

    router.push("/consent");
  }

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <button
        type="button"
        onClick={handleStart}
        disabled={loading}
        className="h-16 w-full max-w-xs rounded-full bg-batik-red text-xl font-bold text-white shadow-lg transition active:scale-95 disabled:opacity-60"
      >
        {loading ? "Jap..." : "Jom mulo!"}
      </button>
      {error && (
        <p role="alert" className="text-sm text-batik-red">
          {error}
        </p>
      )}
    </div>
  );
}
