import { http, HttpResponse } from "msw";

export const mockRates = {
  USD: 1,
  EUR: 0.85,
  GBP: 0.73,
  JPY: 149.5,
  AUD: 1.53,
  CAD: 1.36,
  CHF: 0.88,
  CNY: 7.24,
  INR: 83.12,
  MXN: 17.15,
};

export const handlers = [
  http.get("/api/rates", () =>
    HttpResponse.json({
      success: true,
      data: { base: "USD", rates: mockRates, timestamp: Date.now() },
    })
  ),
];
