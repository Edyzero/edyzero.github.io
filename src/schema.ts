/**
 * Structured data (schema.org). One record describes Edy, with one address, and every page points to it.
 * Only state what a visitor can also read on the page.
 */
import { href, site, type Lang, type PageKey } from "./site";
import { t } from "./i18n";

export const url = (path: string) => new URL(path, site.url).href;
const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

/** A short pointer to the full record on the home page. */
export const author = { "@type": "Person", "@id": personId, name: site.name, url: `${site.url}/` };

const person = (lang: Lang) => ({
  ...author,
  /** The title Edy holds at the employer in worksFor. The headline role is not a job title there. */
  jobTitle: t(lang).resume.jobs[0]!.role,
  description: t(lang).bio,
  address: { "@type": "PostalAddress", addressLocality: "Columbus", addressRegion: "OH", addressCountry: "US" },
  knowsLanguage: ["en", "es"],
  knowsAbout: t(lang).topics,
  worksFor: { "@type": "Organization", name: "JPMorganChase" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Arizona" },
  sameAs: [site.linkedin, site.github],
});

const website = { "@type": "WebSite", "@id": websiteId, name: site.name, url: `${site.url}/`, inLanguage: ["en", "es"], publisher: { "@id": personId } };

const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export const homeSchema = (lang: Lang) =>
  graph(website, {
    "@type": "ProfilePage",
    url: url(href(lang, "home")),
    name: t(lang).meta.homeTitle,
    inLanguage: lang,
    isPartOf: { "@id": websiteId },
    mainEntity: person(lang),
  });

export const projectSchema = (lang: Lang, page: PageKey, project: { name: string; description: string; repository: string; languages: string[] }) =>
  graph({
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.description,
    url: url(href(lang, page)),
    inLanguage: lang,
    codeRepository: project.repository,
    programmingLanguage: project.languages,
    author,
  });

export const guideSchema = (lang: Lang, path: string, guide: { title: string; description: string; published: Date; updated?: Date }) =>
  graph({
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    url: url(path),
    mainEntityOfPage: url(path),
    image: url(lang === "es" ? "/og-es.png" : "/og.png"),
    inLanguage: lang,
    datePublished: guide.published.toISOString().slice(0, 10),
    dateModified: (guide.updated ?? guide.published).toISOString().slice(0, 10),
    isPartOf: { "@id": websiteId },
    author,
    publisher: author,
  });
