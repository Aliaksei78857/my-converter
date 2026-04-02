import { NextResponse } from "next/server";
import https from "https";

const SOURCES = [
  "https://open.er-api.com/v6/latest/USD",
  "https://api.exchangerate-api.com/v4/latest/USD",
  "https://api.exchangerate.host/latest?base=USD",
];

function httpGet(url: string, timeoutMs = 10000): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { rejectUnauthorized: false }, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        try { resolve(JSON.parse(data)); }
        catch { reject(new Error("Invalid JSON")); }
      });
    });
    req.on("error", reject);
    req.setTimeout(timeoutMs, () => { req.destroy(); reject(new Error("Timeout")); });
  });
}

function extractRates(data: Record<string, unknown>): Record<string, number> | null {
  const rates = (data.rates ?? data.conversion_rates) as Record<string, number> | undefined;
  return rates ?? null;
}

export const revalidate = 3600;

export async function GET() {
  for (const url of SOURCES) {
    try {
      const data = await httpGet(url);
      const rates = extractRates(data);
      if (rates) {
        return NextResponse.json({
          success: true,
          data: { base: "USD", rates, timestamp: Date.now() },
        });
      }
    } catch {
      // try next source
    }
  }

  return NextResponse.json(
    { success: false, error: "All exchange rate sources are unavailable" },
    { status: 503 }
  );
}
