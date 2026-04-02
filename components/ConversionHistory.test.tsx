import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ConversionHistory from "./ConversionHistory";
import { HistoryEntry } from "@/types";

const entries: HistoryEntry[] = [
  { id: "1", amount: 100, from: "USD", to: "EUR", result: 85, rate: 0.85, timestamp: Date.now() },
  { id: "2", amount: 50, from: "GBP", to: "JPY", result: 10237.5, rate: 204.75, timestamp: Date.now() },
];

describe("ConversionHistory", () => {
  it("renders nothing when history is empty", () => {
    const { container } = render(<ConversionHistory history={[]} onReload={jest.fn()} onClear={jest.fn()} />);
    expect(container.firstChild).toBeNull();
  });

  it("toggles visibility", async () => {
    const user = userEvent.setup();
    render(<ConversionHistory history={entries} onReload={jest.fn()} onClear={jest.fn()} />);
    expect(screen.queryByText(/\$100\.00/)).not.toBeInTheDocument();

    await act(async () => { await user.click(screen.getByText("Show")); });
    expect(screen.getByText(/\$100\.00/)).toBeInTheDocument();

    await act(async () => { await user.click(screen.getByText("Hide")); });
    expect(screen.queryByText(/\$100\.00/)).not.toBeInTheDocument();
  });

  it("calls onReload when clicking entry", async () => {
    const user = userEvent.setup();
    const onReload = jest.fn();
    render(<ConversionHistory history={entries} onReload={onReload} onClear={jest.fn()} />);

    await act(async () => { await user.click(screen.getByText("Show")); });
    await act(async () => { await user.click(screen.getByText(/\$100\.00/)); });
    expect(onReload).toHaveBeenCalledWith(entries[0]);
  });

  it("calls onClear", async () => {
    const user = userEvent.setup();
    const onClear = jest.fn();
    render(<ConversionHistory history={entries} onReload={jest.fn()} onClear={onClear} />);
    await user.click(screen.getByText("Clear"));
    expect(onClear).toHaveBeenCalledTimes(1);
  });
});
