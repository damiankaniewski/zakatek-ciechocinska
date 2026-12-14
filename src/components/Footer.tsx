import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const nav = [
  { href: "#investment", label: "Inwestycja" },
  { href: "#profits", label: "Atuty" },
  { href: "#apartments", label: "Mieszkania" },
  { href: "#location", label: "Lokalizacja" },
  { href: "#contact", label: "Kontakt" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/60">
            Zakątek
          </p>
          <p className="font-serif text-4xl font-light">Ciechocińska</p>
          <p className="mt-4 max-w-sm text-sm text-white/60">
            Kameralna inwestycja przy ul. Ciechocińskiej w Krakowie-Jugowicach.
            Zakończenie budowy planowane na IV kwartał 2027 roku.
          </p>
        </div>

        <nav className="flex flex-col gap-3 text-sm md:col-span-3">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-white/70 transition hover:text-white"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-6 md:col-span-4">
          <Link
            href="https://www.n20.pl/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/n20logo.png"
              alt="N20 Nieruchomości"
              width={212}
              height={144}
              className="h-14 w-auto"
            />
          </Link>
          <div className="flex gap-3">
            <Link
              href="https://www.facebook.com/N20RealEstate"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:border-oak hover:bg-oak"
            >
              <FaFacebookF className="h-4 w-4" />
            </Link>
            <Link
              href="https://www.instagram.com/n20_nieruchomosci"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:border-oak hover:bg-oak"
            >
              <FaInstagram className="h-4 w-4" />
            </Link>
          </div>
          <Link
            href="https://www.n20.pl/polityka-prywatnosci"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white/60 underline-offset-4 hover:text-white hover:underline"
          >
            Polityka prywatności
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/40 md:flex-row">
          <p>2026 Policrafts ©</p>
          <p>Realizacja witryny: Damian Kaniewski</p>
        </div>
      </div>
    </footer>
  );
}
