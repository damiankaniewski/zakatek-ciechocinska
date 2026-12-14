import Header from "@/components/Header";
import HomeSection from "@/components/HomeSection";
import Investment from "@/components/Investment";
import Profits from "@/components/Profits";
import Apartments from "@/components/Apartments";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="w-full overflow-x-hidden">
      <Header />
      <main>
        <HomeSection />
        <Investment />
        <Profits />
        <Apartments />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
