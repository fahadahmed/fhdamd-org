import type { Meta, StoryObj } from "@storybook/react-vite";
import { DeviceFrame } from "./DeviceFrame";
import type { DeviceType } from "./DeviceFrame";

/** A flat placeholder "screenshot" in the Threads colours. */
const placeholder = (label: string, w: number, h: number) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#EFF4F0"/><rect width="${w}" height="${h / 7}" fill="#0C4767"/><text x="${w / 2}" y="${h / 2}" font-family="sans-serif" font-size="${w / 12}" fill="#0A3A53" text-anchor="middle">${label}</text></svg>`,
  )}`;

const SIZES: Record<DeviceType, [number, number]> = {
  phone: [393, 852],
  duo: [673, 952],
  ipad: [1194, 834],
  mac: [1280, 800],
  watch: [208, 248],
  widget: [364, 170],
};

const screenFor = (type: DeviceType) => (
  <img src={placeholder(type, ...SIZES[type])} alt={`A placeholder ${type} screen`} />
);

const meta = {
  title: "Threads/Layout/DeviceFrame",
  component: DeviceFrame,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  argTypes: {
    type: { control: "select", options: ["phone", "duo", "ipad", "mac", "watch", "widget"] },
  },
  args: { type: "phone", children: screenFor("phone") },
} satisfies Meta<typeof DeviceFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The frame fills its container, so width is set by the wrapper, not by the frame. */
const at = (width: number) => (Story: () => React.ReactElement) => (
  <div style={{ inlineSize: width, maxInlineSize: "100%" }}>
    <Story />
  </div>
);

export const Phone: Story = { decorators: [at(240)] };
export const PhoneOpen: Story = { name: "Phone, open (Duo)", args: { type: "duo", children: screenFor("duo") }, decorators: [at(360)] };
export const Tablet: Story = { args: { type: "ipad", children: screenFor("ipad") }, decorators: [at(520)] };
export const Laptop: Story = { args: { type: "mac", children: screenFor("mac") }, decorators: [at(560)] };
export const Watch: Story = { args: { type: "watch", children: screenFor("watch") }, decorators: [at(140)] };
export const Widget: Story = { args: { type: "widget", children: screenFor("widget") }, decorators: [at(320)] };

export const WithBadge: Story = {
  name: "With a badge",
  args: { badge: "Coming soon" },
  decorators: [(Story) => <div style={{ inlineSize: 240, paddingBlockStart: 24 }}><Story /></div>],
};

export const OtherBezelColour: Story = { args: { bezel: "#c9b8a6" }, decorators: [at(240)] };

/** Scaling with the container, not the viewport: the same frame at three widths. */
export const Responsive: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: 24 }}>
      {[96, 180, 300].map((w) => (
        <div key={w} style={{ inlineSize: w, maxInlineSize: "100%" }}>
          <DeviceFrame {...args} />
        </div>
      ))}
    </div>
  ),
};

/** On a narrow frame the badge stays on one line and hangs wider than the device, so it never covers the screen. */
export const NarrowWithLongBadge: Story = {
  args: { type: "watch", children: screenFor("watch"), badge: "Coming in a later update" },
  decorators: [(Story) => <div style={{ inlineSize: 110, paddingBlockStart: 32 }}><Story /></div>],
  play: async ({ canvasElement }) => {
    const badge = canvasElement.querySelector<HTMLElement>("[data-device] > span");
    if (!badge) throw new Error("no badge");
    const { height } = badge.getBoundingClientRect();
    // One line of 12px text plus 14px of padding is about 26px; two lines would be about 38px.
    if (height > 30) throw new Error(`the badge wrapped (${Math.round(height)}px tall)`);
  },
};

// Browser check (runs in the Storybook test project): no frame may be wider than its container.
// (A badge is deliberately excluded: it may hang wider than a narrow device.)
export const NoOverflow: Story = {
  name: "No overflow at any width",
  render: () => (
    <div style={{ display: "grid", gap: 24, paddingBlockStart: 32 }}>
      {(["phone", "duo", "ipad", "mac", "watch", "widget"] as DeviceType[]).map((type) => (
        <div key={type} data-testid={`wrap-${type}`} style={{ inlineSize: 100, overflow: "visible" }}>
          <DeviceFrame type={type}>
            {screenFor(type)}
          </DeviceFrame>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const wrap of canvasElement.querySelectorAll<HTMLElement>("[data-testid^=wrap-]")) {
      const box = wrap.getBoundingClientRect();
      for (const el of wrap.querySelectorAll<HTMLElement>("*")) {
        const r = el.getBoundingClientRect();
        if (r.width > box.width + 1 || r.left < box.left - 1 - box.width * 0.06)
          throw new Error(`${wrap.dataset.testid}: <${el.tagName.toLowerCase()}> ${Math.round(r.width)}px in a ${Math.round(box.width)}px container`);
      }
    }
  },
};
