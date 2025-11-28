import type {
  CalendarEvent,
  CalendarViewMode,
} from "../../types/calendar.types";

export interface InternalCalendarViewProps {
  events?: CalendarEvent[];
  initialDate?: Date;
  initialView?: CalendarViewMode;
}
