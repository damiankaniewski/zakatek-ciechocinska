import type { Metadata } from "next";
import "./globals.css";
import "aos/dist/aos.css";
import AosInit from "@/components/AosInit";

export const metadata: Metadata = {
  title: "Zakątek Ciechocińska",
  description:
    "Nowe mieszkania przy ul. Ciechocińskiej w Krakowie – kameralny, 2-piętrowy budynek z garażem podziemnym, dużymi balkonami i ogródkami. Spokojna okolica blisko Borku Fałęckiego.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <body>
        <AosInit />
        {children}
      </body>
    </html>
  );
}
