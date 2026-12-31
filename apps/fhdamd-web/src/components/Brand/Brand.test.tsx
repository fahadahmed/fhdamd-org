import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { LogoMark, BrandWordmark } from "./Brand";

describe("LogoMark", () => {
  it("is hidden from assistive technology and never dimmed", () => {
    const { container } = render(<LogoMark />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg?.style.opacity).toBe("");
  });

  it("takes the on-deep colour in the inverse variant", () => {
    const { container } = render(<LogoMark variant="inverse" />);
    expect(container.querySelector("svg")?.style.color).toBe("var(--th-on-deep)");
  });

  it("respects a custom height", () => {
    const { container } = render(<LogoMark height={40} />);
    expect(container.querySelector("svg")).toHaveAttribute("height", "40");
  });
});

describe("BrandWordmark", () => {
  it("renders the fhdamd label alongside the logo mark", () => {
    const { container } = render(<BrandWordmark />);
    expect(screen.getByText("fhdamd")).toBeInTheDocument();
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("uses the on-deep tokens for the word and mark in the inverse variant", () => {
    render(<BrandWordmark variant="inverse" />);
    expect(screen.getByText("fhdamd").style.color).toBe("var(--th-on-deep-2)");
    expect(screen.getByText("fhdamd").parentElement?.style.color).toBe("var(--th-on-deep)");
  });
});
