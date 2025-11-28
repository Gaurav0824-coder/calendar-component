import { useCallback, useState } from "react";
import type { CalendarEvent } from "../types/calendar.types";

interface UseEventManagerOptions {
  initialEvents?: CalendarEvent[];
  onEventAdd?: (event: CalendarEvent) => void;
  onEventUpdate?: (event: CalendarEvent) => void;
  onEventDelete?: (id: string) => void;
}

export const useEventManager = ({
  initialEvents = [],
  onEventAdd,
  onEventUpdate,
  onEventDelete,
}: UseEventManagerOptions) => {
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);

  const addEvent = useCallback(
    (input: Omit<CalendarEvent, "id">) => {
      const event: CalendarEvent = { ...input, id: crypto.randomUUID() };
      setEvents((prev) => [...prev, event]);
      onEventAdd?.(event);
    },
    [onEventAdd]
  );

  const updateEvent = useCallback(
    (updated: CalendarEvent) => {
      setEvents((prev) =>
        prev.map((ev) => (ev.id === updated.id ? updated : ev))
      );
      onEventUpdate?.(updated);
    },
    [onEventUpdate]
  );

  const deleteEvent = useCallback(
    (id: string) => {
      setEvents((prev) => prev.filter((ev) => ev.id !== id));
      onEventDelete?.(id);
    },
    [onEventDelete]
  );

  return { events, addEvent, updateEvent, deleteEvent };
};
