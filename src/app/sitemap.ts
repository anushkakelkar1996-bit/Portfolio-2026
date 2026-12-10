import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const PATHS = ["/", "/work/hcp-funding", "/work/gofundme", "/work/therapize", "/play", "/no-word-for-it", "/1-bit"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((p) => ({ url: `${site.url}${p}` }));
}
