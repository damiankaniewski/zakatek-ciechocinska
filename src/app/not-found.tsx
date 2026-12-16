import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nie znaleziono strony | Zakątek Ciechocińska",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center bg-forest px-5 text-center text-white">
      <p className="eyebrow !text-[#E3C9A0]">Błąd 404</p>
      <h1 className="section-title mt-6">Nie ma takiej strony.</h1>
      <p className="mt-6 text-white/70">
        Adres mógł się zmienić. Wszystkie informacje o inwestycji są na stronie
        głównej.
      </p>
      <Link href="/" className="btn-primary mt-10">
        Wróć na stronę główną
      </Link>
    </main>
  );
}
