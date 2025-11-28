// src/types/calendar.types.ts

export type CalendarViewMode = "month" | "week";

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  start: Date;
  end: Date;
  color?: string;
  category?: string;
}

export interface CalendarViewProps {
  events?: CalendarEvent[];
  initialDate?: Date;
  initialView?: CalendarViewMode;
  onEventAdd?: (event: CalendarEvent) => void;
  onEventUpdate?: (event: CalendarEvent) => void;
  onEventDelete?: (id: string) => void;
}
