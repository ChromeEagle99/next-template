import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Header from "./Header";

const meta = {
  title: "Layout/Header",
  component: Header,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    currentPath: {
      control: "text",
      description: "Override path for Storybook/tests",
    },
  },
  args: {
    currentPath: "/",
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Home: Story = {
  args: { currentPath: "/" },
};

export const About: Story = {
  args: { currentPath: "/about" },
};

export const Contact: Story = {
  args: { currentPath: "/contact" },
};
