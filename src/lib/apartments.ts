export type PriceHistoryEntry = { date: string; cena: number | string };

export type ApiApartment = {
  id: string | number;
  numer: string;
  budynek?: string;
  pietro?: number;
  metraz: number;
  pokoje: number;
  cena: number | string;
  cena30?: number | string;
  dostepnosc: number; // 0 sprzedane, 1 dostępne, 2 zarezerwowane, 3 niedostępne
  price_history?: PriceHistoryEntry[];
  karta?: string; // opcjonalny URL karty PDF
};

export type Apartment = Omit<ApiApartment, "cena" | "cena30"> & {
  status: number;
  cena: string;
  cena30: string;
  cenam2: string;
};

export const formatPrice = (price: number | string): string => {
  const num = Number(String(price).replace(/\s/g, "").replace(",", "."));
  if (Number.isNaN(num)) return String(price);
  return num
    .toFixed(2)
    .replace(".", ",")
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
};

export const getStatusText = (status: number) => {
  switch (status) {
    case 0:
      return "Sprzedane";
    case 1:
      return "Dostępne";
    case 2:
      return "Zarezerwowane";
    case 3:
      return "Niedostępne";
    default:
      return "Nieznany";
  }
};

export const floorName = (pietro?: number) =>
  pietro === undefined ? "" : pietro === 0 ? "Parter" : `Piętro ${pietro}`;

// Numer w formacie "M<piętro><budynek>.<nr>", np. M1B.3
const parseNumer = (numer: string) => {
  const m = /^M(\d)([AB])/i.exec(numer);
  return m ? { pietro: Number(m[1]), budynek: m[2].toUpperCase() } : {};
};

export const normalize = (raw: ApiApartment): Apartment => {
  const parsed = parseNumer(raw.numer);
  const cena = Number(raw.cena);
  return {
    ...raw,
    budynek: raw.budynek ?? parsed.budynek,
    pietro: raw.pietro ?? parsed.pietro,
    status: Number(raw.dostepnosc),
    cena: raw.cena ? formatPrice(raw.cena) : "",
    cena30: raw.cena30 ? formatPrice(raw.cena30) : "",
    cenam2:
      cena && raw.metraz ? formatPrice(cena / Number(raw.metraz)) : "Brak danych",
  };
};

export async function fetchApartments(): Promise<Apartment[]> {
  const url = process.env.NEXT_PUBLIC_APARTMENTS_API;
  let items: ApiApartment[];

  if (url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    // API Gateway (proxy lub nie) – akceptujemy { body: [...] }, { body: "[...]" } lub [...]
    const body = Array.isArray(data) ? data : data.body;
    items = typeof body === "string" ? JSON.parse(body) : body;
  } else if (process.env.NODE_ENV === "development") {
    // Lokalny podgląd bez skonfigurowanego API – dane z cennika z 24.11.2026
    items = (await import("@/data/apartments.seed.json")).default;
  } else {
    throw new Error("Brak NEXT_PUBLIC_APARTMENTS_API");
  }

  return items
    .sort((a, b) => Number(a.id) - Number(b.id))
    .map(normalize);
}
