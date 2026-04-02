import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CurrencySelect from "./CurrencySelect";

describe("CurrencySelect", () => {
  it("renders all 10 currencies", () => {
    render(<CurrencySelect value="USD" label="From" onChange={jest.fn()} />);
    expect(screen.getAllByRole("option")).toHaveLength(10);
  });

  it("has correct selected value", () => {
    render(<CurrencySelect value="EUR" label="From" onChange={jest.fn()} />);
    expect(screen.getByLabelText("From")).toHaveValue("EUR");
  });

  it("calls onChange on selection", async () => {
    const onChange = jest.fn();
    render(<CurrencySelect value="USD" label="From" onChange={onChange} />);
    await userEvent.selectOptions(screen.getByLabelText("From"), "GBP");
    expect(onChange).toHaveBeenCalledWith("GBP");
  });

  it("renders currency codes as option labels", () => {
    render(<CurrencySelect value="USD" label="From" onChange={jest.fn()} />);
    expect(screen.getByRole("option", { name: "USD" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "EUR" })).toBeInTheDocument();
  });
});
