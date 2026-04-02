import { convertCurrency, formatCurrency, validateAmount } from "./currency";
import { ExchangeRates } from "@/types";

const rates: ExchangeRates = {
  base: "USD",
  rates: { USD: 1, EUR: 0.85, GBP: 0.73, JPY: 149.5 },
  timestamp: Date.now(),
};

describe("convertCurrency", () => {
  it("converts USD to EUR", () => {
    const { result, rate } = convertCurrency(100, "USD", "EUR", rates);
    expect(result).toBe(85);
    expect(rate).toBeCloseTo(0.85);
  });

  it("converts EUR to JPY", () => {
    const { result } = convertCurrency(1, "EUR", "JPY", rates);
    expect(result).toBeCloseTo(175.88, 1);
  });

  it("returns same amount for same currency", () => {
    const { result } = convertCurrency(50, "USD", "USD", rates);
    expect(result).toBe(50);
  });
});

describe("formatCurrency", () => {
  it("formats USD", () => {
    expect(formatCurrency(1234.5, "USD")).toBe("$1,234.50");
  });

  it("formats EUR", () => {
    expect(formatCurrency(99, "EUR")).toContain("99.00");
  });
});

describe("validateAmount", () => {
  it("returns error for empty string", () => {
    expect(validateAmount("")).toBe("Please enter an amount");
  });

  it("returns error for non-numeric", () => {
    expect(validateAmount("abc")).toBe("Please enter a valid number");
  });

  it("returns error for zero", () => {
    expect(validateAmount("0")).toBe("Amount must be greater than zero");
  });

  it("returns error for negative", () => {
    expect(validateAmount("-5")).toBe("Amount must be greater than zero");
  });

  it("returns error for too large", () => {
    expect(validateAmount("9999999999")).toBe("Amount is too large");
  });

  it("returns null for valid amount", () => {
    expect(validateAmount("100")).toBeNull();
  });
});
