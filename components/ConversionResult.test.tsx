import { render, screen } from "@testing-library/react";
import ConversionResult from "./ConversionResult";

describe("ConversionResult", () => {
  it("shows loading state", () => {
    render(<ConversionResult amount={100} from="USD" to="EUR" result={0} rate={0} loading={true} />);
    expect(screen.getByText("Converting…")).toBeInTheDocument();
  });

  it("shows nothing when no result", () => {
    const { container } = render(
      <ConversionResult amount={100} from="USD" to="EUR" result={0} rate={0} loading={false} />
    );
    expect(container.firstChild).toBeNull();
  });

  it("displays formatted conversion", () => {
    render(<ConversionResult amount={100} from="USD" to="EUR" result={85} rate={0.85} loading={false} />);
    expect(screen.getByText(/\$100\.00/)).toBeInTheDocument();
    expect(screen.getByText(/€85\.00/)).toBeInTheDocument();
    expect(screen.getByText(/0\.850000/)).toBeInTheDocument();
  });
});
