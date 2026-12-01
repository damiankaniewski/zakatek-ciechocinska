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

export default function Profits() {
  const profitItems = [
    {
      icon: <MdBalcony className="text-green4 text-5xl" />,
      title: "Duże balkony",
      description:
        "Przestronne balkony to dodatkowa przestrzeń do odpoczynku na świeżym powietrzu.",
    },
    {
      icon: <FaCar className="text-green4 text-5xl" />,
      title: "Garaż podziemny",
      description:
        "Miejsca postojowe w hali garażowej pod budynkiem, chronione przed deszczem i śniegiem.",
    },
    {
      icon: <FaShieldAlt className="text-green4 text-5xl" />,
      title: "Ogrodzony teren",
      description:
        "Zamknięte osiedle z bramą wjazdową zapewnia bezpieczeństwo i prywatność mieszkańców.",
    },
    {
      icon: <FaSeedling className="text-green4 text-5xl" />,
      title: "Ogródki na parterze",
      description:
        "Mieszkania na parterze od strony ogrodu mają własne, zielone ogródki.",
    },
    {
      icon: <FaBoxOpen className="text-green4 text-5xl" />,
      title: "Komórki lokatorskie",
      description:
        "Dodatkowe miejsce do przechowywania rowerów, opon czy sezonowych rzeczy.",
    },
    {
      icon: <FaTree className="text-green4 text-5xl" />,
      title: "Spokojna okolica",
      description:
        "Zielone tereny i ciche sąsiedztwo, a jednocześnie blisko do miejskiej infrastruktury.",
    },
    {
      icon: <FaBus className="text-green4 text-5xl" />,
      title: "Komunikacja",
      description:
        "Pętla tramwajowo-autobusowa Borek Fałęcki w pobliżu i szybki dojazd do autostrady A4.",
    },
    {
      icon: <FaShoppingBag className="text-green4 text-5xl" />,
      title: "Sklepy i usługi",
      description:
        "CH Zakopianka oraz liczne sklepy i punkty usługowe w niedalekiej odległości.",
    },
  ];
  return (
    <section
      id="profits"
      className="w-full h-full flex flex-col items-center bg-grey relative scroll-mt-20"
    >
      <div>
        <p className="text-3xl sm:text-4xl lg:text-6xl text-green4 pt-10 font-bold break-words max-w-full">
          PROFITY
        </p>
      </div>
      <div className="flex w-full h-full flex-col p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {profitItems.map((item, index) => (
            <div
              key={index}
              className="w-full flex flex-col text-green4 justify-center items-center px-4 space-y-3 max-md:pt-5"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="max-md:h-full h-20 flex justify-center items-center">
                {item.icon}
              </div>
              <div className="max-md:h-full h-12 lg:h-16 flex justify-center items-center">
                <p className="font-semibold text-lg xl:text-xl text-center">
                  {item.title}
                </p>
              </div>
              <div className="max-md:h-full h-16 lg:h-28 xl:h-24 flex justify-center items-center">
                <p className="text-base xl:text-lg text-center">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
