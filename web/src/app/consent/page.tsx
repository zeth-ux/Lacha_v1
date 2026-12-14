import Link from "next/link";

// Placeholder: the consent screen (UI_DESIGN.md screen 2) is the next feature.
export default function ConsentPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-6 px-6 py-12 text-center">
      <h1 className="text-2xl font-bold">Skrin persetujuan</h1>
      <p className="text-foreground/70">Coming next. Mu doh masuk, jange risau.</p>
      <Link href="/" className="text-batik-red underline">
        Balik ke laman utama
      </Link>
    </main>
  );
}
