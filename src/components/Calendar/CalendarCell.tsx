import React, { memo } from "react";
import { clsx } from "clsx";
import type { CalendarEvent } from "../../types/calendar.types";
import { format, isSameMonth, isToday } from "../../utils/date.utils";

interface CalendarCellProps {
  date: Date;
  currentMonth: Date;
  events: CalendarEvent[];
  isSelected: boolean;
  onDayClick: (date: Date) => void;
  onEventClick: (event: CalendarEvent) => void;
}

export const CalendarCell: React.FC<CalendarCellProps> = memo(
  ({ date, currentMonth, events, isSelected, onDayClick, onEventClick }) => {
    const dayLabel = format(date, "d");
    const today = isToday(date);
    const inCurrentMonth = isSameMonth(date, currentMonth);

    const handleKeyDown: React.KeyboardEventHandler<HTMLDivElement> = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onDayClick(date);
      }
    };

    return (
      <div
        role="button"
        tabIndex={0}
        aria-label={`${format(date, "EEEE, MMMM d")}, ${events.length} events`}
        onClick={() => onDayClick(date)}
        onKeyDown={handleKeyDown}
        className={clsx(
          "min-h-[96px] border border-muted-100 p-1.5 flex flex-col rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-muted-50",
          !inCurrentMonth && "bg-muted-50 text-muted-400",
          today && "border-primary-400",
          isSelected &&
            "ring-2 ring-primary-500 ring-offset-2 ring-offset-muted-50"
        )}
      >
        <div className="flex items-center justify-between mb-1">
          <span
            className={clsx(
              "inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold",
              today ? "bg-primary-600 text-white" : "text-muted-700"
            )}
          >
            {dayLabel}
          </span>
        </div>
        <div className="space-y-0.5 flex-1 overflow-hidden">
          {events.slice(0, 3).map((event) => (
            <button
              key={event.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEventClick(event);
              }}
              className="w-full truncate rounded-lg px-1.5 py-0.5 text-[11px] text-left"
              style={{ backgroundColor: `${event.color ?? "#e5e7eb"}33` }}
            >
              <span
                className="mr-1 inline-block h-2 w-2 rounded-full align-middle"
                style={{ backgroundColor: event.color ?? "#6b7280" }}
              />
              <span className="align-middle">{event.title}</span>
            </button>
          ))}
          {events.length > 3 && (
            <span className="block text-[11px] text-muted-500 truncate">
              +{events.length - 3} more
            </span>
          )}
        </div>
      </div>
    );
  }
);

CalendarCell.displayName = "CalendarCell";
