/**
 * Invoice benchmark, copied from reports/evaluation.json in invoice-intelligence-ai.
 * 100 frozen synthetic invoices. Rules are version 1; the model is Llama 3.2, run locally.
 */
export const f1 = {
  all: { rules: 94.0, model: 88.9 },
  newLayout: { rules: 84.5, model: 89.9 },
} as const;

export type Row = { key: string; rules: string; model: string; best: "rules" | "model" | null };

export const benchmark: Row[] = [
  { key: "f1All", rules: "94.0%", model: "88.9%", best: "rules" },
  { key: "f1New", rules: "84.5%", model: "89.9%", best: "model" },
  { key: "moneyNew", rules: "67.6%", model: "83.8%", best: "model" },
  { key: "recall", rules: "98.1%", model: "98.1%", best: null },
  { key: "precision", rules: "72.9%", model: "59.3%", best: "rules" },
  { key: "falseApproval", rules: "1", model: "1", best: null },
  { key: "latency", rules: "16 ms", model: "1,213 ms", best: "rules" },
];
