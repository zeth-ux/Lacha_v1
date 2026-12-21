"use client";

import { useActionState } from "react";
import { saveConsent, type ConsentState } from "./actions";
import { ACTIVE_DIALECT } from "@/config/dialect";
import { AGE_RANGES, GENDERS, NICKNAME_MAX } from "@/config/consent";

const initial: ConsentState = { error: null };

const field =
  "h-12 w-full rounded-xl border border-batik-gold/40 bg-background px-3 text-base";

export function ConsentForm() {
  const [state, action, pending] = useActionState(saveConsent, initial);

  return (
    <form action={action} className="flex w-full flex-col gap-6 text-left">
      <fieldset className="flex flex-col gap-4">
        <legend className="mb-1 text-lg font-bold">Persetujuan</legend>

        <label className="flex items-start gap-3">
          <input type="checkbox" name="age" required className="mt-1 h-5 w-5 accent-batik-red" />
          <span className="text-sm">
            Saya umur 18 tahun ke atas, atau ada kebenaran ibu bapa/penjaga.{" "}
            <b>(wajib)</b>
          </span>
        </label>

        <label className="flex items-start gap-3">
          <input type="checkbox" name="training" required className="mt-1 h-5 w-5 accent-batik-red" />
          <span className="text-sm">
            Saya setuju rakaman suara saya digunakan untuk melatih dan menilai
            model AI {ACTIVE_DIALECT.name}, dan model itu boleh dikongsi secara
            awam. Saya boleh padam rakaman saya bila-bila masa. <b>(wajib)</b>
          </span>
        </label>

        <label className="flex items-start gap-3">
          <input type="checkbox" name="public_dataset" className="mt-1 h-5 w-5 accent-batik-red" />
          <span className="text-sm">
            Saya setuju rakaman saya (yang telah disahkan) boleh dimasukkan
            dalam dataset terbuka untuk penyelidik. <i>(pilihan)</i>
          </span>
        </label>

        <label className="flex items-start gap-3">
          <input type="checkbox" name="commercial" className="mt-1 h-5 w-5 accent-batik-red" />
          <span className="text-sm">
            Saya setuju data ini boleh digunakan untuk tujuan komersial pada masa
            depan. <i>(pilihan, draf: semak sebelum launch)</i>
          </span>
        </label>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1 text-lg font-bold">Pasal mu (semua pilihan)</legend>

        <input
          name="nickname"
          maxLength={NICKNAME_MAX}
          placeholder="Nama panggilan"
          className={field}
        />
        <select name="district" defaultValue="" className={field}>
          <option value="">Daerah</option>
          {ACTIVE_DIALECT.districts.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        <select name="age_range" defaultValue="" className={field}>
          <option value="">Umur</option>
          {AGE_RANGES.map((a) => (
            <option key={a.value} value={a.value}>{a.label}</option>
          ))}
        </select>
        <select name="gender" defaultValue="" className={field}>
          <option value="">Jantina</option>
          {GENDERS.map((g) => (
            <option key={g.value} value={g.value}>{g.label}</option>
          ))}
        </select>
      </fieldset>

      {state.error && (
        <p role="alert" className="text-sm text-batik-red">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="h-16 w-full rounded-full bg-batik-red text-xl font-bold text-white shadow-lg transition active:scale-95 disabled:opacity-60"
      >
        {pending ? "Jap..." : "Setuju"}
      </button>
    </form>
  );
}