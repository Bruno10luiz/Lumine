import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://luminevet.com.br/", lastModified: new Date() },
    {
      url: "https://luminevet.com.br/politica-de-privacidade",
      lastModified: new Date(),
    },
  ];
}
