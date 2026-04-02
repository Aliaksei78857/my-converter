import { getHistory, addHistory, clearHistory } from "./storage";
import { HistoryEntry } from "@/types";

const makeEntry = (id: string): HistoryEntry => ({
  id,
  amount: 100,
  from: "USD",
  to: "EUR",
  result: 85,
  rate: 0.85,
  timestamp: Date.now(),
});

beforeEach(() => localStorage.clear());

describe("storage", () => {
  it("returns empty array when no history", () => {
    expect(getHistory()).toEqual([]);
  });

  it("adds and retrieves history", () => {
    addHistory(makeEntry("1"));
    expect(getHistory()).toHaveLength(1);
  });

  it("limits history to 10 entries", () => {
    for (let i = 0; i < 12; i++) addHistory(makeEntry(String(i)));
    expect(getHistory()).toHaveLength(10);
  });

  it("newest entry is first", () => {
    addHistory(makeEntry("old"));
    addHistory(makeEntry("new"));
    expect(getHistory()[0].id).toBe("new");
  });

  it("clears history", () => {
    addHistory(makeEntry("1"));
    clearHistory();
    expect(getHistory()).toEqual([]);
  });
});
