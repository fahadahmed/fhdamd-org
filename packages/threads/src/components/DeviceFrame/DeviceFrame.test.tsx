import { render, screen } from "@testing-library/react";
import { DEVICE_ASPECT, DeviceFrame, deviceAspect } from "./DeviceFrame";
import type { DeviceType } from "./DeviceFrame";

const TYPES: DeviceType[] = ["phone", "duo", "ipad", "mac", "watch", "widget"];

describe("deviceAspect", () => {
  it("has a ratio for every device except the widget, which sizes to its image", () => {
    for (const type of TYPES.filter((t) => t !== "widget")) expect(DEVICE_ASPECT[type]).toMatch(/^\d+ \/ \d+$/);
    expect(DEVICE_ASPECT.widget).toBeNull();
  });

  it("lets a caller override the ratio", () => {
    expect(deviceAspect("ipad", "1180 / 820")).toBe("1180 / 820");
    expect(deviceAspect("ipad")).toBe("1194 / 834");
  });
});

describe("DeviceFrame", () => {
  it("renders the screen content and keeps its alt text", () => {
    render(
      <DeviceFrame type="phone">
        <img src="/s.png" alt="Today list with three tasks" />
      </DeviceFrame>,
    );
    expect(screen.getByRole("img", { name: "Today list with three tasks" })).toBeInTheDocument();
  });

  it("marks the device type for styling and tests", () => {
    for (const type of TYPES) {
      const { container, unmount } = render(
        <DeviceFrame type={type}>
          <img src="/s.png" alt="" />
        </DeviceFrame>,
      );
      expect(container.firstElementChild).toHaveAttribute("data-device", type);
      unmount();
    }
  });

  it("sets the screen ratio, bezel and image position as custom properties", () => {
    const { container } = render(
      <DeviceFrame type="phone" bezel="#000" position="50% 20%">
        <img src="/s.png" alt="" />
      </DeviceFrame>,
    );
    const el = container.firstElementChild as HTMLElement;
    expect(el.style.getPropertyValue("--th-device-ratio")).toBe("393 / 852");
    expect(el.style.getPropertyValue("--th-device-bezel")).toBe("#000");
    expect(el.style.getPropertyValue("--th-device-position")).toBe("50% 20%");
  });

  it("uses an aspect override and leaves the bezel to the stylesheet when none is given", () => {
    const { container } = render(
      <DeviceFrame type="ipad" aspect="1180 / 820">
        <img src="/s.png" alt="" />
      </DeviceFrame>,
    );
    const el = container.firstElementChild as HTMLElement;
    expect(el.style.getPropertyValue("--th-device-ratio")).toBe("1180 / 820");
    expect(el.style.getPropertyValue("--th-device-bezel")).toBe("");
  });

  it("hides the laptop base from assistive technology", () => {
    const { container } = render(
      <DeviceFrame type="mac">
        <img src="/s.png" alt="" />
      </DeviceFrame>,
    );
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });

  it("renders a widget as its bare image with no ratio", () => {
    const { container } = render(
      <DeviceFrame type="widget">
        <img src="/w.png" alt="Today widget" />
      </DeviceFrame>,
    );
    expect((container.firstElementChild as HTMLElement).style.getPropertyValue("--th-device-ratio")).toBe("");
    expect(screen.getByRole("img", { name: "Today widget" })).toBeInTheDocument();
  });

  it("shows a badge as readable text and passes other props through", () => {
    const { container } = render(
      <DeviceFrame type="watch" badge="Coming soon" id="watch-frame" className="extra">
        <img src="/s.png" alt="" />
      </DeviceFrame>,
    );
    expect(screen.getByText("Coming soon")).toBeInTheDocument();
    const el = container.firstElementChild as HTMLElement;
    expect(el).toHaveAttribute("id", "watch-frame");
    expect(el.className).toContain("extra");
  });

  it("shows no badge by default", () => {
    render(
      <DeviceFrame type="phone">
        <img src="/s.png" alt="" />
      </DeviceFrame>,
    );
    expect(screen.queryByText(/coming/i)).not.toBeInTheDocument();
  });
});
