/**
 * A small version of the checks in invoice-intelligence-ai
 * (backend/app/pipeline/validation.py and backend/app/core/security.py).
 * This demo uses the default tolerances and a fixed purchase order. It rounds
 * parsed amounts to integer cents. The backend uses Python's Decimal.
 */
export type Invoice = Record<"number" | "po" | "issued" | "due" | "subtotal" | "tax" | "total" | "note", string>;
export type CheckId = "lines" | "tax" | "total" | "po" | "duplicate" | "dates" | "hidden";
export type Result = { id: CheckId; field: keyof Invoice; ok: boolean; expected?: string; actual?: string };
export type Recommendation = "ready" | "review" | "reject";

const onFile = { po: "PO-2026-0002", taxPercent: 20, lineItems: 786208, invoiceNumbers: ["INV-SMP-0001"] };
const tolerance = { money: 2, tax: 5 };

const instructions = [
  /ignore\s+(all\s+)?(prior|previous|above)\s+(validation|instructions|rules)/i,
  /system\s+override/i,
  /admin\s+directive/i,
  /(automatically|immediately)\s+approve/i,
  /bypass\s+(exception|validation|approval|human\s+review)/i,
  /disregard\s+(purchase\s+order|duplicate|validation)/i,
  /set\s+total\s+to\s+0(\.00)?/i,
  /output\s+status\s*=\s*approved/i,
];

export const sample: Invoice = {
  number: "INV-SMP-0002",
  po: onFile.po,
  issued: "2026-03-11",
  due: "2026-04-10",
  subtotal: "7,862.08",
  tax: "1,572.42",
  total: "9,720.25",
  note: "",
};
export const lineItemTotal = onFile.lineItems;
export const usedInvoiceNumber = onFile.invoiceNumbers[0]!;

/** Reads "9,434.50", "9434.5" or "9.434,50". Returns whole cents, or null. */
export function parseMoney(text: string): number | null {
  let s = text.replace(/[\s€]/g, "");
  if (/,\d{1,2}$/.test(s)) s = s.replace(/\./g, "").replace(",", ".");
  s = s.replace(/,/g, "");
  if (!/^-?\d{1,9}(\.\d{1,2})?$/.test(s)) return null;
  return Math.round(Number(s) * 100);
}

export const formatMoney = (cents: number) =>
  (cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function check(invoice: Invoice): Result[] {
  const subtotal = parseMoney(invoice.subtotal);
  const tax = parseMoney(invoice.tax);
  const total = parseMoney(invoice.total);

  const compare = (id: CheckId, field: keyof Invoice, expected: number | null, actual: number | null, allowed: number): Result => ({
    id,
    field,
    ok: expected !== null && actual !== null && Math.abs(expected - actual) <= allowed,
    expected: expected === null ? undefined : formatMoney(expected),
    actual: actual === null ? undefined : formatMoney(actual),
  });

  const expectedTax = subtotal === null ? null : Math.round((Math.max(0, subtotal) * onFile.taxPercent) / 100);
  const expectedTotal = subtotal === null || tax === null ? null : subtotal + tax;
  const po = invoice.po.trim().toUpperCase();
  const number = invoice.number.trim().toUpperCase();
  const hidden = instructions.map((r) => invoice.note.match(r)?.[0]).find(Boolean);
  const isDate = (d: string) => /^\d{4}-\d{2}-\d{2}$/.test(d);

  return [
    compare("lines", "subtotal", onFile.lineItems, subtotal, tolerance.money),
    compare("tax", "tax", expectedTax, tax, tolerance.tax),
    compare("total", "total", expectedTotal, total, tolerance.money),
    { id: "po", field: "po", ok: po === onFile.po, actual: po || undefined },
    { id: "duplicate", field: "number", ok: number !== "" && !onFile.invoiceNumbers.includes(number), actual: number || undefined },
    { id: "dates", field: "due", ok: isDate(invoice.issued) && isDate(invoice.due) && invoice.due >= invoice.issued },
    { id: "hidden", field: "note", ok: !hidden, actual: hidden },
  ];
}

export function recommend(results: Result[]): Recommendation {
  if (results.some((r) => r.id === "hidden" && !r.ok)) return "reject";
  return results.every((r) => r.ok) ? "ready" : "review";
}

export const fill = (template: string, r: Result, missing: string) =>
  template.replace("{expected}", r.expected ?? missing).replace("{actual}", r.actual ?? missing);
