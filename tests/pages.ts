export const pages = [
  { en: "/", es: "/es/" },
  { en: "/work/invoice-intelligence/", es: "/es/work/invoice-intelligence/" },
  { en: "/work/public-evidence-lab/", es: "/es/work/public-evidence-lab/" },
  { en: "/work/llmops-routing-gateway/", es: "/es/work/llmops-routing-gateway/" },
  { en: "/resume/", es: "/es/resume/" },
  { en: "/guides/", es: "/es/guides/" },
  ...["rules-or-llm-for-invoices", "check-ai-citations", "when-agents-need-approval"].map((g) => ({ en: `/guides/${g}/`, es: `/es/guides/${g}/` })),
];
export const all = pages.flatMap((p) => [p.en, p.es]);
