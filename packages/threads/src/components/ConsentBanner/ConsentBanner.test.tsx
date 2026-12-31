import { render, screen } from "@testing-library/react";
import { ConsentBanner } from "./ConsentBanner";

const actions = [
  { label: "Decline", "data-consent": "decline" },
  { label: "Accept", "data-consent": "accept" },
];

describe("ConsentBanner", () => {
  it("is a region named by its heading", () => {
    render(
      <ConsentBanner title="Cookies on this site" actions={actions}>
        We count visits.
      </ConsentBanner>,
    );
    expect(screen.getByRole("region", { name: "Cookies on this site" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Cookies on this site" })).toBeInTheDocument();
  });

  it("renders the body, including links", () => {
    render(
      <ConsentBanner title="Cookies" actions={actions}>
        We count visits. <a href="/privacy">Details</a>
      </ConsentBanner>,
    );
    expect(screen.getByRole("link", { name: "Details" })).toHaveAttribute("href", "/privacy");
  });

  it("renders every action as a button of the same kind, in order", () => {
    render(
      <ConsentBanner title="Cookies" actions={actions}>
        Body
      </ConsentBanner>,
    );
    const buttons = screen.getAllByRole("button");
    expect(buttons.map((b) => b.textContent)).toEqual(["Decline", "Accept"]);
    for (const button of buttons) expect(button).toHaveAttribute("type", "button");
    expect(buttons[0].className).toBe(buttons[1].className);
  });

  it("passes data attributes and handlers through to the buttons", () => {
    const onClick = vi.fn();
    render(
      <ConsentBanner title="Cookies" actions={[{ label: "Accept", "data-consent": "accept", onClick }]}>
        Body
      </ConsentBanner>,
    );
    const button = screen.getByRole("button", { name: "Accept" });
    expect(button).toHaveAttribute("data-consent", "accept");
    button.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("can be hidden with the hidden attribute and keeps extra props", () => {
    const { container } = render(
      <ConsentBanner title="Cookies" actions={actions} hidden id="consent-banner">
        Body
      </ConsentBanner>,
    );
    const el = container.querySelector("section");
    expect(el).toHaveAttribute("hidden");
    expect(el).toHaveAttribute("id", "consent-banner");
  });
});
