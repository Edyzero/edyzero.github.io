import { getCollection } from "astro:content";
import { localize, paths, type Lang } from "./site";

/** Guides in one language, in reading order. */
export async function guides(lang: Lang) {
  const entries = await getCollection("guides", (e) => e.id.startsWith(`${lang}/`));
  return entries
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => {
      const slug = entry.id.split("/")[1]!;
      const path = `${paths.guides}${slug}/`;
      return { slug, path, href: localize(lang, path), entry, ...entry.data };
    });
}

export type Guide = Awaited<ReturnType<typeof guides>>[number];
