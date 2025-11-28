import React, { useMemo } from "react";
import type { CalendarEvent } from "../../types/calendar.types";
import { getMonthGrid } from "../../utils/date.utils";
import { getEventsForDay } from "../../utils/event.utils";
import { CalendarCell } from "./CalendarCell";

interface MonthViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  selectedDate: Date | null;
  onDayClick: (date: Date) => void;
  onEventClick: (event: CalendarEvent) => void;
}

const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const MonthView: React.FC<MonthViewProps> = ({
  currentDate,
  events,
  selectedDate,
  onDayClick,
  onEventClick,
}) => {
  const days = useMemo(() => getMonthGrid(currentDate), [currentDate]);

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-7 gap-2 text-xs font-medium text-muted-500">
        {weekdayLabels.map((label) => (
          <div key={label} className="text-center">
            {label}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2 text-xs">
        {days.map((date) => (
          <CalendarCell
            key={date.toISOString()}
            date={date}
            currentMonth={currentDate}
            events={getEventsForDay(events, date)}
            isSelected={
              !!selectedDate &&
              date.toDateString() === selectedDate.toDateString()
            }
            onDayClick={onDayClick}
            onEventClick={onEventClick}
          />
        ))}
      </div>
    </div>
  );
};
