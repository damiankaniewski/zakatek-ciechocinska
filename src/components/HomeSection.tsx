import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

const stats = [
  { value: "23", label: "mieszkania" },
  { value: "29–88 m²", label: "metraże" },
  { value: "IV kw. 2027", label: "zakończenie budowy" },
  { value: "Jugowice", label: "Kraków" },
];

export default function HomeSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden text-white"
    >
      <div
        className="absolute inset-0 scale-105 bg-render1_mobile bg-cover bg-center md:bg-render1"
      />
      {/* Przyciemnienie pod tekstem: od dołu (mobile) i od lewej (desktop) */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/75 to-ink/45 md:from-ink/90 md:via-ink/40 md:to-ink/20" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-ink/80 via-ink/45 to-transparent md:block" />

      <div className="container-x relative z-10 pb-8 pt-32 sm:pb-10 sm:pt-40 lg:pb-14">
        {/* Nadtytuł jest częścią h1, żeby nagłówek strony mówił, co i gdzie sprzedajemy */}
        <h1>
          <span
            className="eyebrow !text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.5)] before:!bg-white/60"
            data-aos="fade-up"
          >
            <span>
              <span className="hidden sm:inline">Nowe mieszkania · </span>
              ul. Ciechocińska, Kraków
            </span>
          </span>{" "}
          <span
            className="mt-6 block max-w-4xl font-serif text-[44px] font-light leading-[1.02] tracking-tight [text-shadow:0_2px_24px_rgba(0,0,0,0.45)] sm:text-6xl lg:text-[88px]"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            Zamieszkaj tak,
            <br />
            <em className="font-normal text-[#EED8B4]">jak zawsze chciałeś.</em>
          </span>
        </h1>
        <p
          className="mt-6 max-w-xl text-base text-white/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.6)] sm:text-lg"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          Kameralny budynek w zielonej części południowego Krakowa. Ogródki,
          duże balkony i garaż podziemny, a do centrum blisko.
        </p>
        <div
          className="mt-8 flex flex-wrap gap-3 sm:mt-9"
          data-aos="fade-up"
          data-aos-delay="450"
        >
          <Link href="#apartments" className="btn-primary">
            Zobacz mieszkania <FaArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="#contact" className="btn-ghost">
            Skontaktuj się
          </Link>
        </div>

        <dl
          className="mt-10 grid grid-cols-2 gap-y-5 border-t border-white/20 pt-5 sm:mt-14 sm:pt-6 md:grid-cols-4"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          {stats.map((s) => (
            <div key={s.label} className="pr-4">
              <dt className="font-serif text-xl font-light sm:text-3xl">
                {s.value}
              </dt>
              <dd className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/60 sm:text-xs">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
