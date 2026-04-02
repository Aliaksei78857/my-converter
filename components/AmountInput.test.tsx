import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AmountInput from "./AmountInput";

describe("AmountInput", () => {
  it("renders input with value", () => {
    render(<AmountInput value="100" error={null} onChange={jest.fn()} />);
    expect(screen.getByLabelText("Amount")).toHaveValue("100");
  });

  it("shows error message", () => {
    render(<AmountInput value="" error="Required" onChange={jest.fn()} />);
    expect(screen.getByText("Required")).toBeInTheDocument();
  });

  it("calls onChange on input", async () => {
    const onChange = jest.fn();
    render(<AmountInput value="" error={null} onChange={onChange} />);
    await userEvent.type(screen.getByLabelText("Amount"), "5");
    expect(onChange).toHaveBeenCalledWith("5");
  });
});
