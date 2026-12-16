// Wspólne dane strony używane w metadanych, robots.txt, sitemap.xml i JSON-LD.

export const SITE_URL = "https://zakatekciechocinska.com";
export const SITE_NAME = "Zakątek Ciechocińska";
export const SITE_TITLE =
  "Nowe mieszkania Kraków Jugowice | Zakątek Ciechocińska";
export const SITE_DESCRIPTION =
  "Nowe mieszkania 29–88 m² przy ul. Ciechocińskiej w Krakowie. Ogródki, duże balkony, garaż podziemny. Sprawdź ceny i dostępność lokali.";

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;
