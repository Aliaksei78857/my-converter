import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SwapButton from "./SwapButton";

describe("SwapButton", () => {
  it("renders swap button", () => {
    render(<SwapButton onClick={jest.fn()} />);
    expect(screen.getByLabelText("Swap currencies")).toBeInTheDocument();
  });

  it("calls onClick", async () => {
    const onClick = jest.fn();
    render(<SwapButton onClick={onClick} />);
    await userEvent.click(screen.getByLabelText("Swap currencies"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
