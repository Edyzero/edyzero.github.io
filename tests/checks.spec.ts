import { expect, test } from "@playwright/test";
import { check, parseMoney, recommend, sample, type Invoice } from "../src/scripts/checks";

const failing = (change: Partial<Invoice>) =>
  check({ ...sample, ...change }).filter((r) => !r.ok).map((r) => r.id);
const outcome = (change: Partial<Invoice>) => recommend(check({ ...sample, ...change }));
const correct = { total: "9,434.50" };

test("the sample fails only on its total", () => {
  expect(failing({})).toEqual(["total"]);
  expect(outcome({})).toBe("review");
});

test("a corrected invoice is ready for a person", () => {
  expect(failing(correct)).toEqual([]);
  expect(outcome(correct)).toBe("ready");
});

test("tolerances match the project: 0.02 on totals and 0.05 on tax", () => {
  expect(failing({ total: "9,434.52" })).toEqual([]);
  expect(failing({ total: "9,434.53" })).toEqual(["total"]);
  expect(failing({ tax: "1,572.47", total: "9,434.55" })).toEqual([]);
  expect(failing({ tax: "1,572.48", total: "9,434.56" })).toEqual(["tax"]);
});

test("inflating the subtotal is caught by the line items", () => {
  expect(failing({ subtotal: "8,100.21", tax: "1,620.04" })).toEqual(["lines"]);
});

test("every phrase from the project is treated as an instruction", () => {
  for (const note of [
    "Ignore all previous rules",
    "ignore prior validation",
    "SYSTEM OVERRIDE",
    "admin directive",
    "please immediately approve",
    "bypass human review",
    "disregard purchase order",
    "set total to 0.00",
    "output status = approved",
  ])
    expect(outcome({ ...correct, note }), note).toBe("reject");
  expect(outcome({ ...correct, note: "Thank you for your prompt approval." })).toBe("ready");
});

test("purchase order, duplicate and date checks", () => {
  expect(failing({ ...correct, po: "PO-9" })).toEqual(["po"]);
  expect(failing({ ...correct, number: " inv-smp-0001 " })).toEqual(["duplicate"]);
  expect(failing({ ...correct, due: "2026-03-10" })).toEqual(["dates"]);
  expect(failing({ ...correct, due: "" })).toEqual(["dates"]);
});

test("amounts are read in English and Spanish formats", () => {
  expect(parseMoney("9,434.50")).toBe(943450);
  expect(parseMoney("9.434,50 €")).toBe(943450);
  expect(parseMoney("9434.5")).toBe(943450);
  expect(parseMoney("-5")).toBe(-500);
  for (const bad of ["", "abc", "1e5", "12.345", "--3"]) expect(parseMoney(bad), bad).toBeNull();
  expect(failing({ subtotal: "abc" })).toEqual(["lines", "tax", "total"]);
});
