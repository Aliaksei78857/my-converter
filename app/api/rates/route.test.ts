/**
 * @jest-environment node
 */
import { GET } from "./route";
import https from "https";
import { EventEmitter } from "events";

jest.mock("https");
const mockedHttps = https as jest.Mocked<typeof https>;

function mockResponse(data: Record<string, unknown>) {
  const res = new EventEmitter();
  const req = new EventEmitter() as EventEmitter & { setTimeout: jest.Mock; destroy: jest.Mock };
  req.setTimeout = jest.fn().mockReturnThis();
  req.destroy = jest.fn();

  mockedHttps.get.mockImplementationOnce((_url, _opts, cb) => {
    (cb as (res: EventEmitter) => void)(res);
    process.nextTick(() => {
      res.emit("data", JSON.stringify(data));
      res.emit("end");
    });
    return req as never;
  });
}

function mockError(error: Error) {
  const req = new EventEmitter() as EventEmitter & { setTimeout: jest.Mock; destroy: jest.Mock };
  req.setTimeout = jest.fn().mockReturnThis();
  req.destroy = jest.fn();

  mockedHttps.get.mockImplementationOnce(() => {
    process.nextTick(() => req.emit("error", error));
    return req as never;
  });
}

beforeEach(() => jest.resetAllMocks());

describe("GET /api/rates", () => {
  it("returns rates from first successful source", async () => {
    mockResponse({ rates: { USD: 1, EUR: 0.85 } });

    const res = await GET();
    const body = await res.json();

    expect(body.success).toBe(true);
    expect(body.data.rates.EUR).toBe(0.85);
  });

  it("falls back to next source on failure", async () => {
    mockError(new Error("fail"));
    mockResponse({ rates: { USD: 1, GBP: 0.73 } });

    const res = await GET();
    const body = await res.json();

    expect(body.success).toBe(true);
    expect(body.data.rates.GBP).toBe(0.73);
    expect(mockedHttps.get).toHaveBeenCalledTimes(2);
  });

  it("returns 503 when all sources fail", async () => {
    mockError(new Error("fail"));
    mockError(new Error("fail"));
    mockError(new Error("fail"));

    const res = await GET();
    const body = await res.json();

    expect(res.status).toBe(503);
    expect(body.success).toBe(false);
  });
});
