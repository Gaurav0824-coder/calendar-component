import type { CalendarEvent } from "../types/calendar.types";

const today = new Date();

const createEvent = (
  id: string,
  title: string,
  dayOffset: number,
  startHour: number,
  durationHours: number,
  color: string,
  category: string
): CalendarEvent => {
  const d = new Date(today);
  d.setDate(d.getDate() + dayOffset);
  const start = new Date(d);
  start.setHours(startHour, 0, 0, 0);
  const end = new Date(start);
  end.setHours(startHour + durationHours);

  return {
    id,
    title,
    start,
    end,
    color,
    category,
  };
};

export const sampleEvents: CalendarEvent[] = [
  createEvent("1", "Daily Standup", 0, 10, 1, "#3b82f6", "Meeting"),
  createEvent("2", "Design Review", 1, 14, 2, "#ec4899", "Review"),
  createEvent("3", "Deep Work Block", 2, 9, 3, "#22c55e", "Focus"),
  createEvent("4", "1:1 with Lead", -1, 16, 1, "#f97316", "1:1"),
  createEvent("5", "Product Sync", 3, 11, 1, "#a855f7", "Sync"),
];
