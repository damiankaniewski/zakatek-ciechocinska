# Zakątek Ciechocińska – strona inwestycji

Strona wizytówka budynku wielorodzinnego przy ul. Ciechocińskiej (Kraków, Borek Fałęcki).
Struktura i wygląd są wzorowane na `przebieczany-website`. Stack: Next.js 16, Tailwind CSS 3, AOS i react-icons.

## Uruchomienie lokalne

```bash
npm install
cp .env.example .env.local   # uzupełnij NEXT_PUBLIC_APARTMENTS_API
npm run dev                  # http://localhost:3000
```

Jeśli w trybie `dev` zmienna `NEXT_PUBLIC_APARTMENTS_API` jest pusta, lista mieszkań ładuje się
z `src/data/apartments.seed.json` (dane z cennika z 24.11.2026). W buildzie produkcyjnym API jest wymagane.

## Zmienne środowiskowe

| Zmienna | Opis |
|---|---|
| `GOOGLE_SITE_VERIFICATION` | opcjonalny kod weryfikacyjny Google Search Console |
| `NEXT_PUBLIC_APARTMENTS_API` | GET, zwraca `{ body: [...] }`, `{ body: "<json>" }` albo `[...]` |
| `NEXT_PUBLIC_MAIL_API` | POST `{ email, subject, message }`, czyli endpoint send-mail |
| `NEXT_PUBLIC_MAIL_API_KEY` | nagłówek `x-api-key` |
| `NEXT_PUBLIC_MAIL_TO` | odbiorca wiadomości z formularza |

Format pojedynczego mieszkania (taki jak w `apartments.seed.json`, który można zaimportować do DynamoDB):

```json
{ "id": "1", "numer": "M0A.1", "budynek": "A", "pietro": 0, "metraz": 29.5, "pokoje": 2,
  "cena": 412375.49, "cena30": 412375.49, "dostepnosc": 1,
  "price_history": [{ "date": "2026-11-24", "cena": 412375.49 }] }
```

`dostepnosc`: 0 – sprzedane, 1 – dostępne, 2 – zarezerwowane, 3 – niedostępne.
Pola `budynek` i `pietro` są opcjonalne. Gdy ich brakuje, są odczytywane z numeru (`M<piętro><budynek>.<nr>`).

## Build i deploy (S3 + CloudFront)

```bash
npm run build        # statyczny eksport do folderu out/
npm start            # podgląd zbudowanej wersji (npx serve out)
aws s3 sync out/ s3://<bucket> --delete
aws cloudfront create-invalidation --distribution-id <id> --paths "/*"
```

Zmienne `NEXT_PUBLIC_*` są wkompilowywane w kod podczas `npm run build`, dlatego muszą być ustawione przed buildem.

## SEO

- Tytuł, opis i domena: `src/lib/site.ts`. Dane strukturalne (schema.org): `src/components/JsonLd.tsx`.
- `robots.txt`, `sitemap.xml` i `manifest.webmanifest` generują się podczas builda z plików w `src/app/`.
- Podgląd linku (Facebook, WhatsApp): `src/app/opengraph-image.jpg`, 1200×630.
- Lista mieszkań jest wpisywana do HTML podczas builda, a w przeglądarce odświeżana z API. Po zmianie cen warto
  zbudować i wgrać stronę ponownie (`prebuild` czyści cache Next.js, żeby build nie użył starych cen).
- W CloudFront ustaw stronę błędu dla 403 i 404 na `/404.html` z kodem odpowiedzi 404.
- Oryginały grafik (JPG) są w `assets/`, na stronie używane są wersje WebP z `public/`.

## Karty mieszkań (rzuty PDF)

Przycisk „Szczegóły oferty” przy każdym mieszkaniu otwiera `/kartyMieszkań/karta_domu<id>.pdf`,
gdzie `<id>` to pole `id` z API. Pliki wrzucasz do `public/kartyMieszkań/`:

| Plik | Mieszkanie |
|---|---|
| `karta_domu1.pdf` | M0A.1 |
| `karta_domu2.pdf` | M0A.2 |
| `karta_domu3.pdf` | M0A.3 |
| `karta_domu4.pdf` | M0A.4 |
| `karta_domu5.pdf` | M1A.1 |
| `karta_domu6.pdf` | M1A.2 |
| `karta_domu7.pdf` | M1A.3 |
| `karta_domu8.pdf` | M1A.4 |
| `karta_domu9.pdf` | M2A.1 |
| `karta_domu10.pdf` | M2A.2 |
| `karta_domu11.pdf` | M2A.3 |
| `karta_domu12.pdf` | M0B.1 |
| `karta_domu13.pdf` | M0B.2 |
| `karta_domu14.pdf` | M0B.3 |
| `karta_domu15.pdf` | M0B.4 |
| `karta_domu16.pdf` | M1B.1 |
| `karta_domu17.pdf` | M1B.2 |
| `karta_domu18.pdf` | M1B.3 |
| `karta_domu19.pdf` | M1B.4 |
| `karta_domu20.pdf` | M2B.1 |
| `karta_domu21.pdf` | M2B.2 |
| `karta_domu22.pdf` | M2B.3 |
| `karta_domu23.pdf` | M2B.4 |
Opcjonalne pole `karta` w API nadpisuje tę ścieżkę.

## Aktualizacja cennika

Podmień `public/cennik/cennik_ciechocinska.pdf`. Przycisk „Cennik (PDF)” jest w sekcji Mieszkania.
