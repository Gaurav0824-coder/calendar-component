import type { Meta, StoryObj } from "@storybook/react";
import { CalendarView } from "./CalendarView";
import { sampleEvents } from "../../data/sampleEvents";

const meta: Meta<typeof CalendarView> = {
  title: "Calendar/CalendarView",
  component: CalendarView,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type Story = StoryObj<typeof CalendarView>;

export const Default: Story = {
  args: {
    events: sampleEvents,
  },
};

export const EmptyState: Story = {
  args: {
    events: [],
  },
};

export const ManyEvents: Story = {
  args: {
    events: Array.from({ length: 30 }).map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + (i % 10));
      const start = new Date(d);
      start.setHours(8 + (i % 8), 0, 0, 0);
      const end = new Date(start);
      end.setHours(start.getHours() + 1);

      return {
        id: String(i + 1),
        title: `Event ${i + 1}`,
        start,
        end,
        color: ["#3b82f6", "#ec4899", "#22c55e"][i % 3],
        category: "Generated",
      };
    }),
  },
};

export const WeekViewStory: Story = {
  args: {
    events: sampleEvents,
    initialView: "week",
  },
};
