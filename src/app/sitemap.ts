import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(), // data builda
      images: [
        absoluteUrl("/ciechocinska_front.webp"),
        absoluteUrl("/ciechocinska_ogrod.webp"),
      ],
    },
  ];
}
