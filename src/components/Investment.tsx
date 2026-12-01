"use client";
import Image from "next/image";

export default function Investment() {
  return (
    <section
      id="investment"
      className="w-full h-full flex flex-col items-center bg-grey relative scroll-mt-20"
    >
      <div>
        <p className="text-3xl sm:text-4xl lg:text-6xl text-green4 pt-10 font-bold text-center break-words max-w-full">
          O INWESTYCJI
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-center p-2 sm:px-10 gap-2 relative max-w-[1722px]">
        <div className="bg-green2 rounded-lg overflow-hidden shadow-lg flex flex-col md:flex-row w-full lg:w-4/5">
          <div className="p-6 sm:p-8 lg:w-5/6 text-white" data-aos="fade-right">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
              Kameralny budynek przy ul. Ciechocińskiej
            </h2>

            <div className="mb-4 sm:mb-6">
              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                Nowoczesna architektura
              </h3>
              <p className="text-base sm:text-lg">
                Zakątek Ciechocińska to nowoczesny, dwupiętrowy budynek
                wielorodzinny złożony z dwóch części – A i B. Łącznie
                23 mieszkania o powierzchni od 29 do blisko 89 m², z jasnymi
                elewacjami i drewnianymi akcentami, które nadają budynkowi
                ciepły, przyjazny charakter.
              </p>
            </div>

            <div className="mb-4 sm:mb-6">
              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                Garaż podziemny i komórki lokatorskie
              </h3>
              <p className="text-base sm:text-lg">
                Pod budynkiem znajduje się garaż podziemny, a do mieszkań można
                dokupić komórki lokatorskie. Nie musisz szukać miejsca do
                parkowania ani zastanawiać się, gdzie przechowywać rowery czy
                sezonowe rzeczy.
              </p>
            </div>

            <div className="mb-4 sm:mb-6">
              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                Przemyślane części wspólne
              </h3>
              <p className="text-base sm:text-lg">
                Każda część budynku ma wygodny hol i klatkę schodową. Teren
                jest ogrodzony, a wjazd prowadzi przez bramę, więc mieszkańcy
                mają spokój i prywatność.
              </p>
            </div>

            <div className="mb-4 sm:mb-6">
              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                Ogródki na parterze
              </h3>
              <p className="text-base sm:text-lg">
                Mieszkania na parterze od strony ogrodu mają własne ogródki,
                a te na piętrach duże balkony. To miejsce na poranną kawę,
                rośliny i odpoczynek na świeżym powietrzu.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-center p-2 sm:px-10 sm:pb-10 gap-2 relative max-w-[1722px]">
        <div className="max-lg:hidden max-w-[551px] relative md:absolute md:w-3/10 lg:-left-0 lg:ml-32 flex justify-center items-center -mt-20 md:mt-0">
          <Image
            src="/ciechocinska_ogrod.jpg"
            alt="Ogródki i balkony od strony zieleni"
            className="rounded-lg shadow-lg w-full h-auto"
            width={2400}
            height={1341}
            data-aos="fade-right"
          />
        </div>
        <div className="lg:hidden relative flex justify-center items-center overflow-hidden">
          <Image
            data-aos="fade-right"
            src="/ciechocinska_ogrod.jpg"
            alt="Ogródki i balkony od strony zieleni"
            sizes="100vw"
            className="rounded-lg shadow-lg w-full h-full"
            width={2400}
            height={1341}
          />
        </div>
        <div className="bg-green2 rounded-lg overflow-hidden shadow-lg flex flex-col md:flex-row w-full lg:w-4/5 justify-end ">
          <div className="p-6 sm:p-8 lg:w-3/5 text-white" data-aos="fade-left">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 ">
              Komfort, który widać na co dzień
            </h2>

            <div className="mb-4 sm:mb-6">
              <h3 className="text-lg sm:text-xl font-semibold mb-2 ">
                Duże balkony
              </h3>
              <p className="text-base sm:text-lg ">
                Przestronne balkony biegnące wzdłuż elewacji pomieszczą stolik,
                leżak i donice z zielenią. Zyskujesz w ten sposób dodatkowy
                pokój pod gołym niebem.
              </p>
            </div>

            <div className="mb-4 sm:mb-6">
              <h3 className="text-lg sm:text-xl font-semibold mb-2 ">
                Bezpieczeństwo i spokój
              </h3>
              <p className="text-base sm:text-lg ">
                Ogrodzony teren, brama wjazdowa i garaż podziemny dbają
                o bezpieczeństwo mieszkańców i ich samochodów, a kameralna
                skala budynku sprzyja dobrym relacjom sąsiedzkim.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-center pt-4 p-2 sm:px-10 gap-2 relative max-w-[1722px] overflow-hidden">
        <div className="bg-green2 rounded-lg overflow-hidden shadow-lg flex flex-col md:flex-row w-full lg:w-4/5">
          <div className="p-6 sm:p-8 lg:w-full text-white" data-aos="fade-right">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
              Lokalizacja, która ułatwia życie
            </h2>
            <p className="text-base sm:text-lg mb-4 sm:mb-6">
              Budynek stoi przy ul. Ciechocińskiej w krakowskim Borku Fałęckim,
              w spokojnej i zielonej okolicy. Jest tu cicho, a dojazd do centrum
              i wyjazd z miasta zajmują niewiele czasu.
            </p>
            <div className="mb-4 sm:mb-6">
              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                Świetna komunikacja
              </h3>
              <p className="text-base sm:text-lg mb-4 sm:mb-6">
                W pobliżu znajduje się pętla tramwajowo-autobusowa Borek
                Fałęcki z dogodnymi połączeniami z centrum Krakowa. Niedaleko
                jest też zjazd na autostradę A4, który ułatwia podróże w dalsze
                kierunki.
              </p>
            </div>
            <div className="mb-4 sm:mb-6">
              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                Wszystko w zasięgu ręki
              </h3>
              <p className="text-base sm:text-lg">
                Centrum Handlowe Zakopianka, liczne sklepy i punkty usługowe
                są tuż obok. Zielone tereny wokół sprzyjają spacerom i
                aktywnemu wypoczynkowi.
              </p>
            </div>
            <div className="flex justify-center">
              <button
                className="bg-green4 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-md hover:bg-green1 transition"
                onClick={() =>
                  window.open(
                    "https://www.google.com/maps/search/?api=1&query=Ciechoci%C5%84ska%2C+Krak%C3%B3w",
                    "_blank"
                  )
                }
              >
                Zobacz na mapie
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
