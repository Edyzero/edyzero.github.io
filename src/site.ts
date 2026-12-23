/** Facts used in more than one place. Change them here only. */
export const site = {
  name: "Edy De Rosas",
  url: "https://edyzero.com",
  email: "edyzero@gmail.com",
  github: "https://github.com/Edyzero",
  linkedin: "https://www.linkedin.com/in/edyderosas/",
  resumePdf: "/Edy-De-Rosas-Resume.pdf",
  strataRepo: "https://github.com/Edyzero/llmops-routing-gateway",
  invoiceRepo: "https://github.com/Edyzero/invoice-intelligence-ai",
  evidenceRepo: "https://github.com/Edyzero/public-evidence-lab",
  veritasRepo: "https://github.com/Edyzero/veritas-rag-workbench",
} as const;

export type Lang = "en" | "es";

/** Page paths without the language prefix. */
export const paths = {
  home: "/",
  invoice: "/work/invoice-intelligence/",
  strata: "/work/llmops-routing-gateway/",
  evidence: "/work/public-evidence-lab/",
  resume: "/resume/",
  guides: "/guides/",
} as const;

export type PageKey = keyof typeof paths;

/** Adds the language prefix to a path. */
export const localize = (lang: Lang, path: string) => `${lang === "es" ? "/es" : ""}${path}`;

export const href = (lang: Lang, page: PageKey, hash = "") => localize(lang, paths[page]) + hash;
