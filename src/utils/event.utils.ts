import type { CalendarEvent } from "../types/calendar.types";
import {
  differenceInMinutes,
  isSameDay,
  minutesFromDayStart,
} from "./date.utils";

export const getEventsForDay = (
  events: CalendarEvent[],
  date: Date
): CalendarEvent[] => events.filter((event) => isSameDay(event.start, date));

export const getEventsForWeek = (
  events: CalendarEvent[],
  weekDays: Date[]
): CalendarEvent[] => {
  const daySet = new Set(weekDays.map((d) => d.toDateString()));
  return events.filter((event) => daySet.has(event.start.toDateString()));
};

export const getEventDurationMinutes = (event: CalendarEvent): number =>
  Math.max(15, differenceInMinutes(event.end, event.start));

export interface PositionedEvent extends CalendarEvent {
  top: number; // minutes from 00:00
  height: number; // duration in minutes
  column: number;
  columnCount: number;
}

export const computeWeekLayout = (
  events: CalendarEvent[]
): PositionedEvent[] => {
  const byDay = new Map<string, CalendarEvent[]>();

  for (const ev of events) {
    const key = ev.start.toDateString();
    if (!byDay.has(key)) byDay.set(key, []);
    byDay.get(key)!.push(ev);
  }

  const positioned: PositionedEvent[] = [];

  byDay.forEach((dayEvents) => {
    dayEvents.sort((a, b) => a.start.getTime() - b.start.getTime());
    const columns: CalendarEvent[][] = [];

    for (const ev of dayEvents) {
      let placed = false;
      for (const col of columns) {
        const last = col[col.length - 1];
        if (last.end <= ev.start) {
          col.push(ev);
          placed = true;
          break;
        }
      }
      if (!placed) {
        columns.push([ev]);
      }
    }

    const columnCount = columns.length;

    columns.forEach((col, colIndex) => {
      col.forEach((ev) => {
        const top = minutesFromDayStart(ev.start);
        const height = getEventDurationMinutes(ev);

        positioned.push({
          ...ev,
          top,
          height,
          column: colIndex,
          columnCount,
        });
      });
    });
  });

  return positioned;
};
