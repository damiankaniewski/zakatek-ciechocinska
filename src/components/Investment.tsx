import Image from "next/image";
import { FaArrowRight } from "react-icons/fa6";

const features = [
  {
    title: "Nowoczesna architektura",
    text: "Dwupiętrowy budynek wielorodzinny złożony z dwóch części – A i B. Jasne elewacje i drewniane lamele nadają mu ciepły, przyjazny charakter.",
  },
  {
    title: "Garaż i komórki lokatorskie",
    text: "Miejsca postojowe w hali garażowej pod budynkiem oraz komórki lokatorskie na rowery, opony i sezonowe rzeczy.",
  },
  {
    title: "Przemyślane części wspólne",
    text: "Każda część budynku ma wygodny hol i klatkę schodową. Teren jest ogrodzony, a wjazd prowadzi przez bramę.",
  },
  {
    title: "Ogródki i duże balkony",
    text: "Mieszkania na parterze od strony ogrodu mają własne ogródki, a te na piętrach przestronne balkony wzdłuż elewacji.",
  },
];

const timeline = [
  { when: "2026", what: "Rozpoczęcie budowy" },
  { when: "IV kw. 2027", what: "Planowane zakończenie budowy" },
];

const distances = [
  { place: "Szkoła podstawowa, ul. Judyma", dist: "< 1 km" },
  { place: "Pętla tramwajowo-autobusowa Borek Fałęcki", dist: "1,6 km" },
  { place: "Centrum Handlowe Zakopianka", dist: "1,6 km" },
  { place: "Park Maćka i Doroty na Klinach", dist: "1,6 km" },
  { place: "Tereny rekreacyjne nad Wilgą", dist: "w okolicy" },
  { place: "Park Zdrojowy w Swoszowicach", dist: "w okolicy" },
];

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Ciechoci%C5%84ska%2C+Krak%C3%B3w";

export default function Investment() {
  return (
    <>
      <section id="investment" className="scroll-mt-20 py-24 lg:py-36">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7" data-aos="fade-up">
              <p className="eyebrow">01 — O inwestycji</p>
              <h2 className="section-title mt-6">
                Kameralny adres <em className="text-oak">w zieleni</em>{" "}
                południowego Krakowa.
              </h2>
            </div>
            <div
              className="self-end text-lg leading-relaxed text-mist lg:col-span-5"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              <p>
                Zakątek Ciechocińska to 23 mieszkania o powierzchni od 29 do 88
                m² – dla singli, par, rodzin z dziećmi i inwestorów.
                Funkcjonalne układy, dwustronne doświetlenie i stan deweloperski
                z ogrzewaniem gazowym.
              </p>
            </div>
          </div>

          <div
            className="relative mt-16 overflow-hidden rounded-[28px] lg:mt-24"
            data-aos="fade-up"
          >
            <Image
              src="/ciechocinska_front.webp"
              alt="Zakątek Ciechocińska – wizualizacja budynku od frontu, Kraków Jugowice"
              width={1920}
              height={1073}
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="aspect-[4/3] w-full object-cover sm:aspect-[16/8]"
            />
            <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-4 bg-gradient-to-t from-ink/80 to-transparent p-6 pt-24 text-white sm:flex-row sm:items-end sm:justify-between sm:p-10">
              <p className="max-w-md font-serif text-2xl font-light leading-snug sm:text-3xl">
                Jasne elewacje, drewno i dużo zieleni.
              </p>
              <div className="flex gap-8">
                {timeline.map((t) => (
                  <div key={t.when}>
                    <p className="font-serif text-2xl">{t.when}</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-white/70">
                      {t.what}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-x-12 border-t border-ink/10 sm:grid-cols-2 lg:mt-24">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="flex gap-6 border-b border-ink/10 py-8 lg:py-10"
                data-aos="fade-up"
                data-aos-delay={(i % 2) * 120}
              >
                <span className="font-serif text-sm text-oak">0{i + 1}</span>
                <div>
                  <h3 className="font-serif text-2xl font-normal">{f.title}</h3>
                  <p className="mt-3 leading-relaxed text-mist">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand py-24 lg:py-32">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div
            className="relative overflow-hidden rounded-[28px]"
            data-aos="fade-right"
          >
            <Image
              src="/ciechocinska_ogrod.webp"
              alt="Ogródki i duże balkony mieszkań w Zakątku Ciechocińska"
              width={1920}
              height={1073}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/5] w-full object-cover object-[60%_50%]"
            />
          </div>
          <div data-aos="fade-left">
            <p className="eyebrow">Komfort na co dzień</p>
            <h2 className="section-title mt-6">
              Dodatkowy pokój <em className="text-oak">pod gołym niebem</em>.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-mist">
              Przestronne balkony pomieszczą stolik, leżak i donice z zielenią.
              Na parterze czekają prywatne ogródki – miejsce na poranną kawę i
              odpoczynek na świeżym powietrzu.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-mist">
              Ogrodzony teren, brama wjazdowa i garaż podziemny dbają o
              bezpieczeństwo, a kameralna skala budynku sprzyja dobrym relacjom
              sąsiedzkim.
            </p>
          </div>
        </div>
      </section>

      <section
        id="location"
        className="scroll-mt-20 bg-forest py-24 text-white lg:py-32"
      >
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5" data-aos="fade-up">
            <p className="eyebrow !text-[#E3C9A0]">Lokalizacja</p>
            <h2 className="section-title mt-6">
              Cisza Jugowic, <em className="text-[#E3C9A0]">miasto</em> na
              wyciągnięcie ręki.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              Ulica Ciechocińska w dzielnicy Łagiewniki-Borek Fałęcki. Wokół
              sklepy, przedszkola, przychodnie i apteki. Bliskość ul.
              Zakopiańskiej, południowej obwodnicy i autostrady A4 to szybki
              wyjazd z miasta i dojazd na lotnisko w Balicach.
            </p>
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-10"
            >
              Zobacz na mapie <FaArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <ul className="lg:col-span-7" data-aos="fade-up" data-aos-delay="150">
            {distances.map((d) => (
              <li
                key={d.place}
                className="flex items-baseline justify-between gap-6 border-b border-white/15 py-5 first:border-t"
              >
                <span className="text-base sm:text-lg">{d.place}</span>
                <span className="shrink-0 font-serif text-xl text-[#E3C9A0] sm:text-2xl">
                  {d.dist}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
