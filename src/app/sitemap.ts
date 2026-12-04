import { MetadataRoute } from "next";
import { baseUrl } from "../lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl.href,
      priority: 1.0,
    },
  ];
}
