import type { Meta, StoryObj } from "@storybook/react-vite";
import { ConsentBanner } from "./ConsentBanner";

const meta = {
  title: "Threads/Feedback/ConsentBanner",
  component: ConsentBanner,
  parameters: {
    layout: "fullscreen",
    docs: { story: { inline: false, iframeHeight: 320 } },
  },
  tags: ["autodocs"],
  args: {
    title: "Cookies on this site",
    children: (
      <p>
        We use Google Analytics to count visits to this website. It sets cookies, so it only runs if you accept.{" "}
        <a href="/privacy">Details</a>
      </p>
    ),
    actions: [{ label: "Decline" }, { label: "Accept" }],
  },
} satisfies Meta<typeof ConsentBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Equal weight on purpose: neither answer is the highlighted one. */
export const Default: Story = {};

export const ThreeChoices: Story = {
  args: { actions: [{ label: "Decline" }, { label: "Essential only" }, { label: "Accept all" }] },
};

export const LongText: Story = {
  args: {
    children: (
      <p>
        We use Google Analytics to count visits to this website and to see which pages people read. It sets cookies,
        so it only runs if you accept. Declining changes nothing else about the site, and you can change your mind
        at any time from the footer. <a href="/privacy">Details</a>
      </p>
    ),
  },
};
