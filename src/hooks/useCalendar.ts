import { useCallback, useState } from "react";
import type { CalendarViewMode } from "../types/calendar.types";
import { addMonths, addWeeks, subMonths, subWeeks } from "../utils/date.utils";

interface CalendarState {
  currentDate: Date;
  view: CalendarViewMode;
  selectedDate: Date | null;
}

export const useCalendar = (
  initialDate: Date = new Date(),
  initialView: CalendarViewMode = "month"
) => {
  const [state, setState] = useState<CalendarState>({
    currentDate: initialDate,
    view: initialView,
    selectedDate: null,
  });

  const setView = useCallback((view: CalendarViewMode) => {
    setState((prev) => ({ ...prev, view }));
  }, []);

  const setSelectedDate = useCallback((date: Date | null) => {
    setState((prev) => ({ ...prev, selectedDate: date }));
  }, []);

  const goToToday = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentDate: new Date(),
      selectedDate: null,
    }));
  }, []);

  const goToNext = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentDate:
        prev.view === "month"
          ? addMonths(prev.currentDate, 1)
          : addWeeks(prev.currentDate, 1),
    }));
  }, []);

  const goToPrevious = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentDate:
        prev.view === "month"
          ? subMonths(prev.currentDate, 1)
          : subWeeks(prev.currentDate, 1),
    }));
  }, []);

  return {
    state,
    setView,
    setSelectedDate,
    goToToday,
    goToNext,
    goToPrevious,
  };
};
