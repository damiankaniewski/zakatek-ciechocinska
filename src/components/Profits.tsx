import {
  FaTree,
  FaCar,
  FaShieldAlt,
  FaBoxOpen,
  FaSeedling,
  FaShoppingBag,
  FaBus,
} from "react-icons/fa";
import { MdBalcony } from "react-icons/md";

const profitItems = [
  {
    icon: MdBalcony,
    title: "Duże balkony",
    description:
      "Przestronne balkony to dodatkowa przestrzeń do odpoczynku na świeżym powietrzu.",
  },
  {
    icon: FaCar,
    title: "Garaż podziemny",
    description:
      "Miejsca postojowe w hali garażowej pod budynkiem, chronione przed deszczem i śniegiem.",
  },
  {
    icon: FaShieldAlt,
    title: "Ogrodzony teren",
    description:
      "Brama wjazdowa i ogrodzenie zapewniają bezpieczeństwo i prywatność mieszkańców.",
  },
  {
    icon: FaSeedling,
    title: "Ogródki na parterze",
    description:
      "Mieszkania na parterze od strony ogrodu mają własne, zielone ogródki.",
  },
  {
    icon: FaBoxOpen,
    title: "Komórki lokatorskie",
    description:
      "Dodatkowe miejsce do przechowywania rowerów, opon czy sezonowych rzeczy.",
  },
  {
    icon: FaTree,
    title: "Spokojna okolica",
    description:
      "Zielone tereny i ciche sąsiedztwo, a jednocześnie blisko do miejskiej infrastruktury.",
  },
  {
    icon: FaBus,
    title: "Komunikacja",
    description:
      "Pętla tramwajowo-autobusowa Borek Fałęcki ok. 1,6 km i szybki dojazd do Zakopiańskiej, obwodnicy oraz A4.",
  },
  {
    icon: FaShoppingBag,
    title: "Sklepy i usługi",
    description:
      "Sklepy, przedszkola, przychodnie i apteki w okolicy, szkoła podstawowa niespełna 1 km od budynku.",
  },
];

export default function Profits() {
  return (
    <section id="profits" className="scroll-mt-20 py-24 lg:py-32">
      <div className="container-x">
        <div
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          data-aos="fade-up"
        >
          <div>
            <p className="eyebrow">02 — Atuty</p>
            <h2 className="section-title mt-6 max-w-2xl">
              Wszystko, czego potrzeba <em className="text-oak">na co dzień</em>
              .
            </h2>
          </div>
          <p className="max-w-sm text-mist">
            Kameralna skala, zieleń wokół i praktyczne udogodnienia – bez
            kompromisów w wygodzie życia w mieście.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profitItems.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className="group flex flex-col rounded-3xl border border-ink/5 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(28,31,29,0.25)]"
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 80}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand text-oak-dark transition-colors duration-300 group-hover:bg-forest group-hover:text-white">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-8 font-serif text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
