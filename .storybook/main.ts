import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: [], // 👈 no addons for now
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
};

export default config;
