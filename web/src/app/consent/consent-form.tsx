"use client";

import { useActionState } from "react";
import { AGE_RANGES, GENDERS, NICKNAME_MAX } from "@/config/consent";
import { ACTIVE_DIALECT } from "@/config/dialect";
import { saveConsent, type ConsentState } from "./actions";

const initialState: ConsentState = { error: null };

const selectClass =
  "h-12 w-full rounded-xl border border-foreground/20 bg-background px-3 text-base";

export function ConsentForm() {
  const [state, formAction, pending] = useActionState(saveConsent, initialState);
  const { districts } = ACTIVE_DIALECT;

  return (
    <form action={formAction} className="flex flex-col gap-8">
      <fieldset className="flex flex-col gap-4">
        <legend className="mb-2 text-lg font-bold">Persetujuan</legend>

        <Checkbox name="consent_training" required>
          <strong>Wajib.</strong> Saya setuju suara dan teks saya diguna untuk
          latih dan kongsi model AI ini.
        </Checkbox>

        <Checkbox name="consent_age" required>
          <strong>Wajib.</strong> Saya berumur 18 tahun ke atas, atau ada
          kebenaran ibu bapa.
        </Checkbox>

        <Checkbox name="consent_public">
          <strong>Pilihan.</strong> Boleh kongsi klip saya dalam dataset
          terbuka (contoh: Hugging Face) supaya orang lain pun boleh buat
          kajian.
        </Checkbox>
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-1 text-lg font-bold">Pasal mu (pilihan)</legend>
        <p className="-mt-2 text-sm text-foreground/60">
          Semua ni tak wajib. Ia bantu AI belajar loghat dari daerah dan umur
          yang lain-lain.
        </p>

        <label className="flex flex-col gap-1 text-sm font-medium">
          Nama glamer
          <input
            type="text"
            name="nickname"
            maxLength={NICKNAME_MAX}
            autoComplete="nickname"
            placeholder="Contoh: AdikKB"
            className={selectClass}
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium">
          Daerah
          <select name="district" defaultValue="" className={selectClass}>
            <option value="">Pilih daerah</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1 text-sm font-medium">
            Umur
            <select name="age_range" defaultValue="" className={selectClass}>
              <option value="">Pilih</option>
              {AGE_RANGES.map((a) => (
                <option key={a.value} value={a.value}>
                  {a.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium">
            Jantina
            <select name="gender" defaultValue="" className={selectClass}>
              <option value="">Pilih</option>
              {GENDERS.map((g) => (
                <option key={g.value} value={g.value}>
                  {g.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </fieldset>

      <div className="flex flex-col items-center gap-3 pb-6">
        {state.error && (
          <p role="alert" className="text-center text-sm text-batik-red">
            {state.error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="h-16 w-full max-w-xs rounded-full bg-batik-red text-xl font-bold text-white shadow-lg transition active:scale-95 disabled:opacity-60"
        >
          {pending ? "Jap..." : "Setuju, jom rakam!"}
        </button>
      </div>
    </form>
  );
}

function Checkbox({
  name,
  required,
  children,
}: {
  name: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex items-start gap-3 rounded-xl border border-foreground/15 p-4 text-sm leading-relaxed">
      <input
        type="checkbox"
        name={name}
        required={required}
        className="mt-0.5 h-6 w-6 shrink-0 accent-batik-red"
      />
      <span>{children}</span>
    </label>
  );
}
