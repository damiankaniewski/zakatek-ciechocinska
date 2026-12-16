"use client";
import { FaDownload } from "react-icons/fa6";
import { FaInfoCircle, FaSort, FaSortDown, FaSortUp } from "react-icons/fa";
import { useEffect, useMemo, useState } from "react";
import {
  Apartment,
  fetchApartments,
  formatPrice,
  getStatusText,
} from "@/lib/apartments";

// Przycisk "Szczegóły oferty" (karta mieszkania PDF) – na razie ukryty
const SHOW_OFFER_DETAILS = false;

// Karty mieszkań: public/kartyMieszkań/karta_domu<id>.pdf, np. karta_domu1.pdf
// (pole `karta` z API, jeśli jest, nadpisuje domyślną ścieżkę)
const cardUrl = (apt: Apartment) =>
  apt.karta ?? `/kartyMieszkań/karta_domu${apt.id}.pdf`;

const statusStyle = (status: number) =>
  status === 0
    ? "bg-red-50 text-red-700 ring-red-200"
    : status === 1
      ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
      : status === 3
        ? "bg-ink/5 text-mist ring-ink/10"
        : "bg-amber-50 text-amber-700 ring-amber-200";

type SortKey = "pietro" | "pokoje" | "metraz" | "cena" | "cenam2";
type SortDir = "asc" | "desc";

const SORT_LABELS: Record<SortKey, string> = {
  pietro: "Piętro",
  pokoje: "Pokoje",
  metraz: "Metraż",
  cena: "Cena",
  cenam2: "Cena / m²",
};

const floorLabel = (pietro?: number) =>
  pietro === undefined ? "—" : pietro === 0 ? "Parter" : String(pietro);

const toNumber = (v: number | string | undefined) =>
  Number(
    String(v ?? "")
      .replace(/\s/g, "")
      .replace(",", "."),
  );

const priceHidden = (apt: Apartment) => apt.status === 0 || apt.status === 3;

// Wartość do sortowania; null = brak (np. ukryta cena) – zawsze na końcu
const sortValue = (apt: Apartment, key: SortKey): number | null => {
  if ((key === "cena" || key === "cenam2") && priceHidden(apt)) return null;
  const n =
    key === "pietro"
      ? apt.pietro
      : key === "pokoje"
        ? Number(apt.pokoje)
        : key === "metraz"
          ? Number(apt.metraz)
          : toNumber(apt[key]);
  return n === undefined || Number.isNaN(n) ? null : n;
};

const extras = [
  { label: "Miejsce postojowe w hali garażowej", price: "60 000 zł" },
  { label: "Miejsce postojowe zewnętrzne", price: "20 000 zł" },
  { label: "Komórka lokatorska", price: "15 000 zł" },
];

function StatusBadge({ status }: { status: number }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyle(status)}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {getStatusText(status)}
    </span>
  );
}

function PriceHistory({ apt }: { apt: Apartment }) {
  return (
    <span className="group relative inline-flex">
      <FaInfoCircle
        className="h-3.5 w-3.5 cursor-pointer text-mist/70 hover:text-oak"
        aria-label="Historia cen"
        tabIndex={0}
      />
      <span className="invisible absolute right-full top-1/2 z-30 mr-3 w-60 -translate-y-1/2 rounded-2xl bg-ink p-4 text-left text-xs font-normal text-white opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <span className="block text-white/60">Najniższa cena z 30 dni</span>
        <span className="mb-3 block font-semibold">{apt.cena30 || "—"} zł</span>
        <span className="block text-white/60">Historia cen</span>
        {apt.price_history && apt.price_history.length > 0 ? (
          apt.price_history.map((entry, id) => (
            <span key={id} className="block font-semibold">
              {new Date(entry.date).toLocaleDateString("pl-PL", {
                timeZone: "Europe/Warsaw",
              })} –{" "}
              {formatPrice(entry.cena)} zł
            </span>
          ))
        ) : (
          <span className="block font-semibold">Brak historii cen</span>
        )}
      </span>
    </span>
  );
}

function Price({ apt }: { apt: Apartment }) {
  if (apt.status === 0 || apt.status === 3) {
    return <span className="text-mist">—</span>;
  }
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span className="font-semibold">{apt.cena} zł</span>
      <PriceHistory apt={apt} />
    </span>
  );
}

function DetailsLink({ apt }: { apt: Apartment }) {
  if (!SHOW_OFFER_DETAILS || apt.status === 0 || apt.status === 3) return null;
  return (
    <a
      className="inline-flex items-center gap-2 text-sm font-semibold text-oak-dark hover:text-ink"
      href={cardUrl(apt)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaDownload className="h-3.5 w-3.5" />
      Szczegóły oferty
    </a>
  );
}

export default function Apartments({
  initialApartments,
}: {
  initialApartments: Apartment[];
}) {
  const [apartments, setApartments] = useState<Apartment[]>(initialApartments);
  const [loading, setLoading] = useState(initialApartments.length === 0);
  const [error, setError] = useState(false);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir } | null>(null);

  const toggleSort = (key: SortKey) =>
    setSort((prev) =>
      prev?.key !== key
        ? { key, dir: "asc" }
        : prev.dir === "asc"
          ? { key, dir: "desc" }
          : null,
    );

  useEffect(() => {
    fetchApartments()
      .then(setApartments)
      .catch((err) => {
        console.error("Błąd podczas pobierania danych: ", err);
        setApartments([]); // nie pokazujemy cen z builda, gdy nie da się ich potwierdzić
        setError(true);
      })
      .finally(() => setLoading(false));
  }, []);

  const visible = useMemo(() => {
    const list = apartments.filter((a) => !onlyAvailable || a.status === 1);
    if (!sort) return list;
    const mul = sort.dir === "asc" ? 1 : -1;
    return [...list].sort((a, b) => {
      const va = sortValue(a, sort.key);
      const vb = sortValue(b, sort.key);
      if (va === null && vb === null) return 0;
      if (va === null) return 1;
      if (vb === null) return -1;
      return (va - vb) * mul;
    });
  }, [apartments, onlyAvailable, sort]);

  const sortHeader = (k: SortKey) => {
    const active = sort?.key === k;
    const Icon = !active ? FaSort : sort.dir === "asc" ? FaSortUp : FaSortDown;
    return (
      <th
        key={k}
        className="px-4 py-4 font-semibold"
        aria-sort={
          active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"
        }
      >
        <button
          type="button"
          onClick={() => toggleSort(k)}
          className={`inline-flex items-center gap-1.5 uppercase tracking-[0.15em] transition-colors hover:text-ink ${
            active ? "text-ink" : ""
          }`}
        >
          {SORT_LABELS[k]}
          <Icon className={`h-3 w-3 ${active ? "text-oak" : "text-mist/50"}`} />
        </button>
      </th>
    );
  };

  const availableCount = apartments.filter((a) => a.status === 1).length;

  return (
    <section id="apartments" className="scroll-mt-20 bg-sand py-24 lg:py-32">
      <div className="container-x">
        <div
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          data-aos="fade-up"
        >
          <div>
            <p className="eyebrow">03 — Mieszkania</p>
            <h2 className="section-title mt-6">
              Wybierz <em className="text-oak">swoje</em> mieszkanie.
            </h2>
          </div>
          {apartments.length > 0 && (
            <p className="text-mist">
              <span className="font-serif text-4xl text-ink">
                {availableCount}
              </span>{" "}
              z {apartments.length} mieszkań dostępnych
            </p>
          )}
        </div>

        <div
          className="mt-12 flex flex-wrap items-center justify-between gap-4"
          data-aos="fade-up"
        >
          <label className="inline-flex items-center gap-3 text-sm font-medium lg:hidden">
            Sortuj
            <select
              value={sort ? `${sort.key}:${sort.dir}` : ""}
              onChange={(e) => {
                const [key, dir] = e.target.value.split(":");
                setSort(
                  key ? { key: key as SortKey, dir: dir as SortDir } : null,
                );
              }}
              className="rounded-full border-0 bg-white px-4 py-2 text-sm shadow-sm outline-none focus:ring-2 focus:ring-oak"
            >
              <option value="">Domyślnie</option>
              {(Object.keys(SORT_LABELS) as SortKey[]).flatMap((k) => [
                <option key={`${k}:asc`} value={`${k}:asc`}>
                  {SORT_LABELS[k]} rosnąco
                </option>,
                <option key={`${k}:desc`} value={`${k}:desc`}>
                  {SORT_LABELS[k]} malejąco
                </option>,
              ])}
            </select>
          </label>
          <span className="hidden text-sm text-mist lg:block">
            Kliknij nagłówek kolumny, aby posortować.
          </span>
          <label className="inline-flex cursor-pointer select-none items-center gap-3 text-sm font-medium">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="peer sr-only"
            />
            <span className="relative h-6 w-11 rounded-full bg-ink/15 transition after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition peer-checked:bg-forest peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-oak" />
            Tylko dostępne
          </label>
        </div>

        <div
          className="mt-6 overflow-hidden rounded-3xl bg-white shadow-[0_20px_60px_-30px_rgba(28,31,29,0.3)]"
          data-aos="fade-up"
        >
          {error && (
            <p className="px-6 py-16 text-center text-mist">
              Nie udało się pobrać listy mieszkań. Spróbuj odświeżyć stronę lub
              skontaktuj się z nami.
            </p>
          )}
          {loading && !error && (
            <p className="px-6 py-16 text-center text-mist">
              Wczytywanie mieszkań…
            </p>
          )}
          {!loading && !error && visible.length === 0 && (
            <p className="px-6 py-16 text-center text-mist">
              Brak mieszkań spełniających kryteria.
            </p>
          )}

          {visible.length > 0 && (
            <>
              {/* Desktop: tabela */}
              <div className="hidden lg:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white text-xs uppercase tracking-[0.15em] text-mist">
                    <tr className="border-b border-ink/10">
                      <th className="px-6 py-4 font-semibold">Lokal</th>
                      {sortHeader("pietro")}
                      {sortHeader("pokoje")}
                      {sortHeader("metraz")}
                      {sortHeader("cena")}
                      {sortHeader("cenam2")}
                      <th className="px-6 py-4 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map((apt) => (
                      <tr
                        key={apt.id}
                        id={`apartment-${apt.numer}`}
                        className={`border-b border-ink/5 transition-colors last:border-0 hover:bg-linen ${
                          apt.status === 0 || apt.status === 3
                            ? "text-mist"
                            : ""
                        }`}
                      >
                        <td className="px-6 py-4">
                          <span className="font-serif text-lg text-ink">
                            {apt.numer}
                          </span>
                          <div>
                            <DetailsLink apt={apt} />
                          </div>
                        </td>
                        <td className="px-4 py-4">{floorLabel(apt.pietro)}</td>
                        <td className="px-4 py-4">{apt.pokoje}</td>
                        <td className="px-4 py-4 whitespace-nowrap">
                          {String(apt.metraz).replace(".", ",")} m²
                        </td>
                        <td className="px-4 py-4">
                          <Price apt={apt} />
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap">
                          {apt.status === 0 || apt.status === 3
                            ? "—"
                            : `${apt.cenam2} zł`}
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={apt.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile / tablet: karty */}
              <div className="grid divide-y divide-ink/5 sm:grid-cols-2 sm:divide-y-0 lg:hidden">
                {visible.map((apt) => (
                  <div
                    key={apt.id}
                    id={`apartment-m-${apt.numer}`}
                    className="p-6 sm:border-b sm:border-ink/5 sm:odd:border-r"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-serif text-2xl">{apt.numer}</p>
                        <p className="text-xs uppercase tracking-[0.15em] text-mist">
                          Piętro: {floorLabel(apt.pietro)}
                        </p>
                      </div>
                      <StatusBadge status={apt.status} />
                    </div>
                    {apt.status !== 3 && (
                      <dl className="mt-5 grid grid-cols-2 gap-y-3 text-sm">
                        <dt className="text-mist">Metraż</dt>
                        <dd className="text-right font-medium">
                          {String(apt.metraz).replace(".", ",")} m²
                        </dd>
                        <dt className="text-mist">Pokoje</dt>
                        <dd className="text-right font-medium">{apt.pokoje}</dd>
                        {apt.status !== 0 && (
                          <>
                            <dt className="text-mist">Cena</dt>
                            <dd className="text-right">
                              <Price apt={apt} />
                            </dd>
                            <dt className="text-mist">Cena / m²</dt>
                            <dd className="text-right font-medium">
                              {apt.cenam2} zł
                            </dd>
                          </>
                        )}
                      </dl>
                    )}
                    <div className="mt-4">
                      <DetailsLink apt={apt} />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div
          className="mt-8 grid gap-6 rounded-3xl border border-ink/10 p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
          data-aos="fade-up"
        >
          <div className="lg:col-span-4">
            <h3 className="font-serif text-2xl">Miejsca postojowe i komórki</h3>
            <p className="mt-2 text-sm text-mist">
              Do mieszkań przynależą miejsca postojowe oraz komórki lokatorskie
              – zakup obowiązkowy.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {extras.map((e) => (
              <li key={e.label} className="rounded-2xl bg-white/70 p-5">
                <p className="text-xs uppercase tracking-[0.12em] text-mist">
                  {e.label}
                </p>
                <p className="mt-2 font-serif text-2xl">{e.price}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
