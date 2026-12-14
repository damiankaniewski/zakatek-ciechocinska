"use client";
import { useState } from "react";
import Image from "next/image";
import { FaEnvelope, FaPhone } from "react-icons/fa";
import { FaArrowRight, FaLocationDot } from "react-icons/fa6";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    privacyPolicy: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmissionTime, setLastSubmissionTime] = useState<number | null>(
    null,
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement;
    const { name, value } = target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        target.type === "checkbox"
          ? (target as HTMLInputElement).checked
          : value,
    }));
  };

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();

    if (isSubmitting) return; // Prevent double submission
    setIsSubmitting(true);

    const now = Date.now();
    if (lastSubmissionTime && now - lastSubmissionTime < 60000) {
      alert(
        "Wiadomość została już wysłana. Poczekaj przed wysłaniem kolejnej.",
      );
      setIsSubmitting(false);
      return;
    }

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.message ||
      !formData.privacyPolicy
    ) {
      alert("Proszę wypełnić wszystkie pola!");
      setIsSubmitting(false);
      return;
    }

    const body = {
      email: process.env.NEXT_PUBLIC_MAIL_TO ?? "iwona@n20.pl",
      subject: `Zakątek Ciechocińska - Wiadomość od: ${formData.name}`,
      message: `Imię i nazwisko: ${formData.name}\nEmail: ${formData.email}\nTelefon: ${formData.phone}\n\n${formData.message}`,
    };

    try {
      const response = await fetch(
        process.env.NEXT_PUBLIC_MAIL_API ??
          "https://jc5vg6se5e.execute-api.eu-north-1.amazonaws.com/dev/send-mail",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key":
              process.env.NEXT_PUBLIC_MAIL_API_KEY ??
              "_just-a'test\"key,or>is<it?",
          },
          body: JSON.stringify(body),
        },
      );
      if (response.ok) {
        alert("Wiadomość została wysłana pomyślnie!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
          privacyPolicy: false,
        });
        setLastSubmissionTime(now);
      } else {
        throw new Error("Błąd podczas wysyłania wiadomości");
      }
    } catch {
      alert("Nie udało się wysłać wiadomości. Spróbuj ponownie.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const label =
    "mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-mist";

  return (
    <section id="contact" className="scroll-mt-20 py-24 lg:py-32">
      <div className="container-x">
        <div className="max-w-3xl" data-aos="fade-up">
          <p className="eyebrow">04 — Kontakt</p>
          <h2 className="section-title mt-6">
            Porozmawiajmy o <em className="text-oak">Twoim</em> nowym adresie.
          </h2>
          <p className="mt-6 text-lg text-mist">
            Masz pytania albo chcesz poznać szczegóły inwestycji? Napisz lub
            zadzwoń – chętnie wszystko opowiemy.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Opiekun oferty */}
          <aside
            className="flex flex-col overflow-hidden rounded-3xl bg-forest text-white lg:col-span-5"
            data-aos="fade-right"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#5a5656] sm:aspect-[16/10] lg:aspect-[4/3]">
              <Image
                src="/iwona_nagacz.webp"
                alt="Iwona Nagacz – N20 Nieruchomości"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[50%_18%]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest via-forest/40 to-transparent p-6 pt-20">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E3C9A0]">
                  Twój opiekun oferty
                </p>
                <p className="mt-1 font-serif text-3xl">Iwona Nagacz</p>
                <p className="text-sm text-white/70">
                  Specjalista ds. Nieruchomości · N20 Nieruchomości
                </p>
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6 sm:p-8">
              <a
                href="tel:+48790557503"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 p-4 transition hover:bg-white/5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-oak">
                  <FaPhone className="h-4 w-4" />
                </span>
                <span className="text-lg">+48 790 557 503</span>
                <FaArrowRight className="ml-auto h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
              </a>
              <a
                href="mailto:iwona@n20.pl"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 p-4 transition hover:bg-white/5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-oak">
                  <FaEnvelope className="h-4 w-4" />
                </span>
                <span className="text-lg">iwona@n20.pl</span>
                <FaArrowRight className="ml-auto h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
              </a>
              <a
                href="https://www.n20.pl/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-6"
              >
                <Image
                  src="/n20logo.png"
                  alt="N20 Nieruchomości"
                  width={212}
                  height={144}
                  className="h-14 w-auto opacity-90"
                />
              </a>
            </div>
          </aside>

          {/* Formularz */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-3xl bg-white p-6 shadow-[0_20px_60px_-30px_rgba(28,31,29,0.3)] sm:p-10 lg:col-span-7"
            data-aos="fade-left"
          >
            <div>
              <label htmlFor="name" className={label}>
                Imię i nazwisko
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                autoComplete="name"
                className="field"
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className={label}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="phone" className={label}>
                  Telefon
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  autoComplete="tel"
                  className="field"
                />
              </div>
            </div>
            <div className="flex flex-1 flex-col">
              <label htmlFor="message" className={label}>
                Treść wiadomości
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Np. interesuje mnie mieszkanie 3-pokojowe na parterze…"
                className="field min-h-[140px] flex-1 resize-none"
              />
            </div>

            <label
              htmlFor="privacyPolicy"
              className="flex cursor-pointer items-start gap-3 text-sm text-mist"
            >
              <input
                type="checkbox"
                id="privacyPolicy"
                name="privacyPolicy"
                checked={formData.privacyPolicy}
                onChange={handleChange}
                required
                className="mt-0.5 h-4 w-4 accent-[#26332B]"
              />
              <span>
                Zgadzam się z{" "}
                <a
                  href="https://www.n20.pl/polityka-prywatnosci"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-ink"
                >
                  polityką prywatności
                </a>
              </span>
            </label>

            <button
              type="submit"
              className="btn-dark w-full !py-4 disabled:opacity-60"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Wysyłanie…" : "Wyślij wiadomość"}
              {!isSubmitting && <FaArrowRight className="h-3.5 w-3.5" />}
            </button>
          </form>
        </div>

        <div
          className="relative mt-6 overflow-hidden rounded-3xl bg-white shadow-[0_20px_60px_-30px_rgba(28,31,29,0.3)]"
          data-aos="fade-up"
        >
          {/* Mapa tylko od tabletu wzwyż – na telefonie osadzona mapa Google jest za ciasna */}
          <iframe
            src="https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sCiechoci%C5%84ska,+Krak%C3%B3w!6i15"
            title="Mapa – ul. Ciechocińska, Kraków"
            loading="lazy"
            className="hidden h-[420px] w-full border-0 md:block"
          />
          <div className="flex flex-col gap-5 p-6 sm:p-8 md:hidden">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sand text-oak-dark">
                <FaLocationDot className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-mist">
                  Lokalizacja inwestycji
                </p>
                <p className="mt-1 font-serif text-2xl">ul. Ciechocińska</p>
                <p className="text-sm text-mist">
                  Jugowice, Łagiewniki-Borek Fałęcki, Kraków
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Ciechoci%C5%84ska%2C+Krak%C3%B3w"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dark flex-1 !px-5 !py-3"
              >
                Wyznacz trasę
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Ciechoci%C5%84ska%2C+Krak%C3%B3w"
                target="_blank"
                rel="noopener noreferrer"
                className="btn flex-1 border border-ink/15 !px-5 !py-3 text-ink hover:border-ink"
              >
                Otwórz mapę
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
