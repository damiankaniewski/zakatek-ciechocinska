"use client";
import Image from "next/image";
import { FaDownload } from "react-icons/fa6";
import { FaInfoCircle } from "react-icons/fa";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Apartment,
  fetchApartments,
  floorName,
  formatPrice,
  getStatusText,
} from "@/lib/apartments";

const PRICE_LIST_PDF = "/cennik/cennik_ciechocinska.pdf";

// Karty mieszkań: public/kartyMieszkań/karta_domu<id>.pdf, np. karta_domu1.pdf
// (pole `karta` z API, jeśli jest, nadpisuje domyślną ścieżkę)
const cardUrl = (apt: Apartment) =>
  apt.karta ?? `/kartyMieszkań/karta_domu${apt.id}.pdf`;

const statusColor = (status: number) =>
  status === 0
    ? "text-red-500"
    : status === 1
    ? "text-green-500"
    : status === 3
    ? "text-gray-500"
    : "text-yellow-500";

export default function Apartments() {
  const listRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [error, setError] = useState(false);
  const [building, setBuilding] = useState<"ALL" | "A" | "B">("ALL");

  useEffect(() => {
    fetchApartments()
      .then(setApartments)
      .catch((err) => {
        console.error("Błąd podczas pobierania danych: ", err);
        setError(true);
      });
  }, []);

  const visible = useMemo(
    () =>
      building === "ALL"
        ? apartments
        : apartments.filter((a) => a.budynek === building),
    [apartments, building]
  );

  useEffect(() => {
    if (!imageRef.current || !listRef.current) return;

    const updateHeight = () => {
      if (window.innerWidth >= 768) {
        listRef.current!.style.height = imageRef.current!.clientHeight + "px";
      } else {
        listRef.current!.style.height = "auto";
      }
    };
    updateHeight();

    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(imageRef.current);
    window.addEventListener("resize", updateHeight);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, [visible]);

  return (
    <section
      id="apartments"
      className="w-full flex flex-col items-center justify-between bg-grey relative scroll-mt-20"
    >
      <div className="w-full text-center pt-10 lg:py-10">
        <p className="text-3xl sm:text-4xl lg:text-6xl text-green4 font-bold break-words max-w-full">
          MIESZKANIA
        </p>
      </div>

      <div className="w-full px-6 lg:px-10 pt-6 lg:pt-0 flex flex-wrap justify-center md:justify-end gap-3">
        {(["ALL", "A", "B"] as const).map((b) => (
          <button
            key={b}
            onClick={() => setBuilding(b)}
            className={`px-5 py-2 rounded-xl font-bold transition-all duration-200 ${
              building === b
                ? "bg-green3 text-white"
                : "bg-white text-green3 hover:bg-green1 hover:text-white"
            }`}
          >
            {b === "ALL" ? "Wszystkie" : `Budynek ${b}`}
          </button>
        ))}
        <a
          href={PRICE_LIST_PDF}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2 rounded-xl font-bold bg-green2 text-white flex items-center gap-2 hover:bg-green3 transition-all duration-200"
        >
          <FaDownload className="w-4 h-4" />
          Cennik (PDF)
        </a>
      </div>

      <div className="w-full px-6 lg:px-10 py-10 flex items-start gap-10 md:h-auto">
        <div className="w-full flex justify-center md:justify-start items-start relative flex-col md:flex-row gap-6">
          <div ref={imageRef} className="max-md:hidden w-2/5 h-[80vh] shrink-0 relative">
            <Image
              src="/ciechocinska_bok.jpg"
              alt="Budynek Zakątek Ciechocińska"
              sizes="40vw"
              className="rounded-lg shadow-lg w-full h-full object-cover object-[30%_50%]"
              width={2400}
              height={1341}
              data-aos="fade-down"
            />
          </div>
          <div className="md:hidden w-full relative">
            <Image
              src="/ciechocinska_bok.jpg"
              alt="Budynek Zakątek Ciechocińska"
              sizes="100vw"
              className="rounded-lg shadow-lg w-full h-auto"
              width={2400}
              height={1341}
              data-aos="fade-down"
            />
          </div>
          <div
            ref={listRef}
            className="w-full flex justify-center items-start overflow-y-auto"
            data-aos="fade-up"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 w-full content-start pr-1">
              {error && (
                <p className="text-green4 font-bold text-center py-10">
                  Nie udało się pobrać listy mieszkań. Spróbuj odświeżyć stronę
                  lub pobierz cennik PDF.
                </p>
              )}
              {visible.map((apt) => (
                <div
                  key={apt.id}
                  id={`apartment-${apt.numer}`}
                  className="flex flex-col bg-white p-4 rounded-lg shadow-md space-y-4"
                >
                  <div>
                    <div className="flex flex-row flex-wrap gap-x-4 items-baseline">
                      <p className="text-green4 text-xl font-semibold">
                        Mieszkanie {apt.numer}
                      </p>
                      <span
                        className={`${statusColor(apt.status)} font-semibold`}
                      >
                        {getStatusText(apt.status)}
                      </span>
                      <span className="text-gray-500 text-sm">
                        Budynek {apt.budynek} · {floorName(apt.pietro)}
                      </span>
                    </div>
                    <div className={apt.status === 3 ? "hidden" : undefined}>
                      <div className="flex flex-row gap-4">
                        <p className="text-gray-600">
                          Metraż: {String(apt.metraz).replace(".", ",")} m²
                        </p>
                        <p className="text-gray-600">Pokoje: {apt.pokoje}</p>
                      </div>
                      {apt.status !== 0 && (
                        <>
                          <div className="flex flex-row flex-wrap items-center gap-x-4">
                            <div className="flex flex-row items-center gap-2 whitespace-nowrap">
                            <p className="text-gray-600 font-bold">
                              Cena: {apt.cena} zł
                            </p>
                            <div className="flex flex-row gap-1 group relative whitespace-normal">
                              <FaInfoCircle className="text-gray-600 cursor-pointer" />
                              <div className="absolute left-0 top-full mt-2 hidden group-hover:block bg-gray-200 rounded-lg shadow-lg p-4 z-50 w-64">
                                <div className="text-gray-600 font-bold block mb-2">
                                  <p>Najniższa cena z 30 dni:</p>
                                  <p className="ml-1">{apt.cena30} zł</p>
                                </div>
                                <p className="text-gray-600 font-bold mb-2">
                                  Historia cen:
                                </p>
                                {apt.price_history &&
                                apt.price_history.length > 0 ? (
                                  <ul className="text-gray-600 font-bold gap-2 ml-1">
                                    {apt.price_history.map((entry, id) => (
                                      <li key={id}>
                                        {new Date(entry.date).toLocaleDateString(
                                          "pl-PL"
                                        )}{" "}
                                        - {formatPrice(entry.cena)} zł
                                      </li>
                                    ))}
                                  </ul>
                                ) : (
                                  <p className="text-gray-600 font-bold gap-2 ml-1">
                                    Brak historii cen
                                  </p>
                                )}
                              </div>
                            </div>
                            </div>
                            <p className="text-gray-600 font-bold whitespace-nowrap">
                              Cena za m²: {apt.cenam2} zł
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                    <div
                      className={
                        apt.status === 3 || apt.status === 0
                          ? "hidden"
                          : "mt-4 w-full"
                      }
                    >
                      <a
                        className="w-full bg-green2 p-4 rounded-xl text-white flex justify-center items-center gap-2 hover:bg-green3 transition-all duration-200"
                        href={cardUrl(apt)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaDownload className="w-5 h-5" />
                        <span className="text-base">Szczegóły oferty</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
