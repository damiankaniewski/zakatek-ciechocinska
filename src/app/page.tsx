import { preload } from "react-dom";
import Header from "@/components/Header";
import HomeSection from "@/components/HomeSection";
import Investment from "@/components/Investment";
import Profits from "@/components/Profits";
import Apartments from "@/components/Apartments";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { type Apartment, fetchApartments } from "@/lib/apartments";

// Lista z momentu builda trafia do HTML (dla wyszukiwarek); przeglądarka i tak
// pobiera potem aktualne dane. Lambda bywa wolna przy zimnym starcie, stąd ponowienia.
async function getInitialApartments(): Promise<Apartment[]> {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      return await fetchApartments();
    } catch (err) {
      console.warn(`Pobieranie mieszkań, próba ${attempt}/3:`, err);
    }
  }
  console.warn("Strona zostanie zbudowana bez listy mieszkań w HTML.");
  return [];
}

export default async function Home() {
  const apartments = await getInitialApartments();

  // Tło hero jest w CSS, więc bez preloadu przeglądarka odkrywa je późno (LCP)
  preload("/ciechocinska_front_mobile.webp", {
    as: "image",
    fetchPriority: "high",
    media: "(max-width: 767.98px)",
  });
  preload("/ciechocinska_front.webp", {
    as: "image",
    fetchPriority: "high",
    media: "(min-width: 768px)",
  });

  return (
    <div className="w-full overflow-x-hidden">
      <JsonLd />
      <Header />
      <main>
        <HomeSection />
        <Investment />
        <Profits />
        <Apartments initialApartments={apartments} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
